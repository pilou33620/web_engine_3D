// Les mines, les centrales à part et leurs pylônes, les vagues, les rues en travaux et les métiers.   node tests/ville/mines.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Gis from '../../src/ville/gisements.js';
import * as Rue from '../../src/ville/chantiers.js';
import * as Met from '../../src/ville/metiers.js';
import { TYPES } from '../../src/ville/donnees.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Une ville posée à la main, de proche en proche, autour du centre de l'île id. */
function ville(types, id = 0, vie = true) {
  const m = S.creerMonde(carte, id, 3, { catastrophes: 'aucune', vie }), j = m.iles[id], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === id && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  const L = libres.filter(c => !C[c].cote && !C[c].bordFleuve); types.forEach((t, k) => j.quartiers.push({ type: t, c: L[k], niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0 }));
  j.routes = libres.filter(c => !j.quartiers.some(q => q.c === c)); j.pop = 9000; m._occ = null; m.meteo = 'clair'; S.calculer(m, j); return { m, j, q: (t) => j.quartiers.find(q => q.type === t) };
}
const rien = () => {}, elec = (j, q) => j._t.V.get(q).prod.elec || 0;
{ // les centrales : à part, branchées sur le quartier électrique ; collées, sans pylône
  const { m, j, q } = ville(['energie', 'industrie']); const e = q('energie'), b0 = () => j.quartiers.find(q => q.type === 'thermique' && q.ligne), libre = (d) => carte.iles[0].cases.find(c => C[c].sol && S.dist(C[c], C[e.c]) === d && !S.quartierEn(m, c));
  j.routes = j.routes.filter(c => S.dist(C[c], C[j.quartiers[0].c]) < 2); S.changer(m); S.calculer(m, j); const pres = libre(1), loin = libre(4); let av = j.tresor;
  assert.equal(S.construire(m, j, 'thermique', pres), ''); assert.equal(av - j.tresor, 4000); av = j.tresor; const T = S.cheminLigne(m, j, loin); assert.equal(S.construire(m, j, 'thermique', loin), ''); assert.ok(T.length >= 3 && T.length < 6); assert.equal(av - j.tresor, 4000 + T.length * S.COURANT.pylone); for (const x of j.quartiers) x.etat = 'actif'; S.calculer(m, j);
  assert.deepEqual(S.lignesElec(m, j), [[loin, ...T, e.c]], 'une ligne pour la plus loin seulement'); const [a, b] = [pres, loin].map(c => j.quartiers.find(q => q.c === c)); assert.ok(j._t.serv.has(loin), 'une ligne suffit : pas besoin de rue'); assert.equal(elec(j, a), 50); assert.ok(elec(j, b) < 50 && elec(j, b) > 47);
  // sous la ligne : des champs et des rues seulement, et rien sur les cases des deux postes ; elle garde son tracé
  j.routes = j.routes.filter(c => !T.includes(c)); S.changer(m); S.calculer(m, j); const fil = T[1]; C[fil].fertile = C[T[0]].fertile = true; for (const t of ['residentiel', 'solaire', 'parc']) assert.match(S.peutConstruire(m, j, t, fil), /Sous une ligne/); assert.match(S.peutConstruire(m, j, 'agricole', T[0]), /poste électrique/); assert.equal(S.peutConstruire(m, j, 'agricole', fil), ''); assert.equal(S.poserRoute(m, j, T[0]), '');
  assert.equal(S.construire(m, j, 'agricole', fil), ''); assert.deepEqual(b0().ligne, T); assert.deepEqual(S.lignesElec(S.charger(S.sauver(m), carte), S.charger(S.sauver(m), carte).iles[0]), S.lignesElec(m, j)); assert.equal(S.demolir(m, j, fil), '');
  { const mur = C[loin].v.filter(c => !T.includes(c) && !S.quartierEn(m, c) && C[c].ile === 0); j.quartiers.push({ type: 'parc', c: T[0], niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }); j.routes = j.routes.filter(c => c !== T[0]); S.changer(m); S.calculer(m, j); const N = b0().ligne; assert.ok(!N.includes(T[0]) && mur.includes(N[0]), 'un quartier déjà là : elle le contourne');
    for (const c of mur) j.quartiers.push({ type: 'parc', c, niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }); const k = j.quartiers.findIndex(q => q.c === loin), [q0] = j.quartiers.splice(k, 1); S.changer(m); S.calculer(m, j); if (C[loin].v.every(c => S.quartierEn(m, c))) assert.match(S.peutConstruire(m, j, 'solaire', loin), /Aucun passage/); j.quartiers.splice(k, 0, q0); j.quartiers = j.quartiers.filter(q => q.type !== 'parc'); S.changer(m); S.calculer(m, j); }
  // les places : au-delà, le courant est perdu ; les technologies en ajoutent
  a.niveau = b.niveau = 3; e.niveau = 1; S.calculer(m, j); assert.equal(j._courant.places, 100); assert.ok(j._courant.perdu > 150 && Math.round(elec(j, a) + elec(j, b)) === 100); e.niveau = 3; e.specs = ['intelligent', 'supra']; S.calculer(m, j); assert.equal(j._courant.places, 1120); assert.equal(Math.round(elec(j, b)), 150, 'plus rien ne se perd en route');
  e.etat = 'ruine'; S.calculer(m, j); assert.ok(j._t.prod.elec < 30, 'sans quartier électrique, plus de courant'); assert.match(S.peutConstruire(m, j, 'solaire', libre(2)), /quartier électrique/);
  // les anciennes centrales marchent encore, mais ne se bâtissent plus dedans
  e.etat = 'actif'; e.specs = ['thermique']; S.calculer(m, j); assert.equal(elec(j, e), 110); e.specs = []; j.techs.push('ecologie', 'energie_av', 'informatique', 'fusion'); const ids = S.choixSpecialites(m, j, e.c).map(x => x.s.id); assert.deepEqual(ids.sort(), ['batteries', 'hydrogene', 'intelligent', 'supra']);
  assert.equal(S.choixSpecialites(m, j, e.c).find(x => x.s.id === 'batteries').cout, 9000); j.stocks = { lithium: 25 }; assert.equal(S.choixSpecialites(m, j, e.c).find(x => x.s.id === 'batteries').cout, 4500); assert.equal(S.specialiser(m, j, e.c, 'batteries'), ''); assert.equal(j.stocks.lithium, 5);
}
{ // les vagues : en mer, près de la côte ; rien par temps calme ; les pêcheurs ont moins de place
  const { m, j, q } = ville(['energie']), c = C.find(c => S.auLarge(m, j, c.i) && c.v.some(i => C[i].ile === 0 && C[i].cote && C[i].sol)).i; assert.match(S.peutConstruire(m, j, 'vagues', j.routes[0]), /En mer/); assert.equal(S.construire(m, j, 'vagues', c), ''); const v = q('vagues'); v.etat = 'actif'; m.vent = { angle: 0, force: 0.2 }; m.meteo = 'clair'; S.calculer(m, j); assert.equal(elec(j, v), 0); m.vent.force = 0.9; m.meteo = 'tempete'; S.calculer(m, j); assert.ok(elec(j, v) > 60);
  const p = { type: 'port', c: carte.iles[0].cases.find(i => C[i].cote && S.dist(C[i], C[c]) <= 3 && !j.quartiers.some(q => q.c === i)), niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0 }; j.quartiers.push(p); S.changer(m); S.calculer(m, j); assert.equal(S.placesPeche(p), 6);
}
{ // les mines : le sous-sol visible, vendre ou garder, la fonderie, les prix, la fin
  const { m, j, q } = ville(['industrie', 'energie']); for (const i of m.iles) { const L = Object.keys(m.sousSol).filter(c => C[c].ile === i.id); assert.ok(L.length >= 3, i.nom); assert.ok(L.every(c => C[c].sol && S.MATIERES[m.sousSol[c]])); } assert.ok(new Set(Object.values(m.sousSol)).size === 7, 'les sept matières');
  const c = +Object.keys(m.sousSol).find(c => C[c].ile === 0 && !S.quartierEn(m, +c)) || j.routes.find(c => m.sousSol[c]), autre = carte.iles[0].cases.find(c => C[c].sol && !S.quartierEn(m, c) && !m.sousSol[c]); j.routes = j.routes.filter(x => x !== c); S.changer(m); if (autre != null) assert.match(S.peutConstruire(m, j, 'mine', autre), /Pas de gisement/); m.sousSol[c] = 'fer';
  assert.equal(S.construire(m, j, 'mine', c), ''); const k = q('mine'); k.etat = 'actif'; S.calculer(m, j); j._t.serv.add(c); assert.equal(k.res, 'fer'); assert.equal(S.venteMine(m, k), 144); assert.equal(S.refusFonderie(j, k), 'Mine de niveau 2 nécessaire'); k.niveau = 2; assert.equal(S.fondre(m, j, c), ''); assert.equal(S.venteMine(m, k), 864, 'l’acier : trois fois plus cher');
  assert.equal(S.reglerMine(m, j, c, 0.5), ''); j._t.serv.add(c); assert.equal(S.venteMine(m, k), 432); const biens = j._t.V.get(q('industrie')).prod.biens, r = Gis.mois(m, j, rien); assert.equal(r.ventes, 432); assert.equal(j.servis.fer, 1); assert.equal(j.stocks.fer, 6); S.calculer(m, j); assert.ok(j._t.V.get(q('industrie')).prod.biens > biens * 1.14, 'le fer gardé aide les usines');
  m.metaux = { fer: [1, 1.5] }; assert.equal(S.prixMetal(m, 'fer'), 18); k.garde = 1; j.stocks.fer = 199; j._t.serv.add(c); assert.ok(Gis.mois(m, j, rien).ventes > 0, 'l’entrepôt plein : le reste est vendu');
  k.reste = 1; j._t.serv.add(c); const dit = []; Gis.mois(m, j, (t) => dit.push(t)); assert.ok(k.vide && /est vide/.test(dit[0])); S.calculer(m, j); assert.equal(j._t.V.get(k).emplois, 0); assert.equal(S.ameliorer(m, j, c), 'La mine est vide'); assert.equal(S.finirMine(m, j, c, 'lac'), ''); assert.equal(k.type, 'lac'); assert.ok(!m.sousSol[c] && !k.res); assert.ok(TYPES.lac.voisinage.nature);
}
{ // une centrale brûle ce qu'on lui garde ; sinon le combustible s'achète, plus cher
  const { m, j } = ville(['energie', 'thermique', 'nucleaire']); assert.equal(Gis.mois(m, j, rien).achats, Math.round((15 * 8 + 3 * 90) * 1.25)); j.stocks = { charbon: 10, petrole: 9, uranium: 3 }; assert.equal(Gis.mois(m, j, rien).achats, 0); assert.deepEqual(j.stocks, { petrole: 4 });
  j.smog = 1; j.freins = ['charbon']; S.calculer(m, j); const t = j.quartiers.find(q => q.type === 'thermique'); assert.equal(elec(j, t), 0, 'l’air pollué : la centrale éteinte'); assert.equal(S.besoinsMines(j).thermique, 0); assert.equal(S.boucleDe(t), 'chaleur');
}
// Le choix des autres îles suit le temps : du soleil l'été, du vent l'hiver
{ const ile = (solaire, eolien, plus) => ({ _courant: { places: 400, brut: 0 }, _t: { conso: { elec: 100 } }, _meteo: { solaire, eolien }, _houle: 0, quartiers: [], ...plus }), choix = (i, ...T) => S.choixElec(i, (t) => T.includes(t), true);
  assert.equal(choix(ile(1.2, 0.8), 'solaire', 'eolien'), 'solaire'); assert.equal(choix(ile(0.7, 1), 'solaire', 'eolien'), 'eolien');
  assert.equal(choix(ile(1, 1, { _houle: 2 }), 'solaire', 'vagues'), 'vagues'); assert.equal(choix(ile(1, 1), 'solaire', 'vagues'), 'solaire'); assert.equal(choix(ile(1, 1, { _volcan: true }), 'solaire', 'geothermie'), 'geothermie');
  assert.equal(choix(ile(1.2, 1, { quartiers: [{ type: 'solaire' }] }), 'solaire', 'geothermie'), 'geothermie', 'jamais tout sur la même sorte'); }
{ // les rues : l'usure, la rue fermée, la nuit deux fois plus vite mais le bruit
  const { m, j, q } = ville(['residentiel', 'commerce']), log = q('residentiel'), rue = C[log.c].v.find(c => j.routes.includes(c)); j.usures = Object.fromEntries(j.routes.map(c => [c, 0.2])); const plein = j._t.transport; assert.match(S.refusRue(j, rue), /bon état/); j.usures[rue] = 1; S.calculer(m, j); assert.equal(Math.round(plein - j._t.transport), 175); const calme = log.recu.bruit || 0;
  assert.equal(S.reglerVoirie(m, j, 'main'), ''); Rue.mois(m, j, rien); assert.ok(!j.chantiers, 'à la main : la ville attend le joueur'); assert.equal(S.refaireRue(m, j, rue, true), ''); assert.equal(j.chantiers[rue], 1); assert.equal(log.recu.bruit, calme + 3, 'les voisins réveillés'); assert.equal(Math.round(plein - j._t.transport), 350); assert.ok(j._t.serv.has(log.c), 'personne n’est coupé de la ville');
  Rue.mois(m, j, rien); assert.ok(!j.chantiers && !j.veilles && j.usures[rue] < 0.05, 'une rue neuve'); S.reglerVoirie(m, j, 'jour'); j.usures[rue] = 1.2; const paye = Rue.mois(m, j, rien); assert.equal(paye, 250); assert.equal(j.chantiers[rue], 2);
}
{ // les métiers : sans soignants l'hôpital à moitié, sans ingénieurs l'usine de pointe ; le campus choisit
  const { m, j, q } = ville(['hopital', 'industrie', 'campus', 'energie', 'energie', 'energie', 'energie', 'aqueduc']), sante = () => j._t.V.get(q('hopital')).voisinage.sante[0]; j.metiers = { soignants: 200, ingenieurs: 200, professeurs: 200 }; S.calculer(m, j); const plein = sante(), biens = j._t.V.get(q('industrie')).prod.biens; j.metiers = { soignants: 0, ingenieurs: 0, professeurs: 0 }; S.calculer(m, j); assert.equal(S.effectifs(j).soignants.part, 40 / 120, 'les premiers viennent du continent'); assert.ok(sante() < plein * 0.67 && sante() > plein / 2); assert.equal(j._t.V.get(q('industrie')).prod.biens, biens, 'une seule usine de pointe : assez d’ingénieurs'); q('industrie').niveau = 3;
  assert.equal(S.reglerFiliere(m, j, q('industrie').c, 'soignants'), 'Seulement dans un campus'); assert.equal(S.reglerFiliere(m, j, q('campus').c, 'soignants'), ''); const dit = []; Met.mois(j, (t) => dit.push(t)); assert.ok(j.metiers.soignants > 7 && j.metiers.ingenieurs < 1); assert.ok(/soignants/.test(dit[0]) && j.penurie.length === 1); for (let k = 0; k < 40; k++) Met.mois(j, rien); S.calculer(m, j); assert.equal(sante(), plein);
}
{ // sans l'option : rien de tout cela ; avec, une partie d'avant l'adopte, et une sauvegarde se recharge à l'identique
  const { m, j } = ville(['energie'], 0, false); assert.ok(!m.sousSol); assert.equal(S.peutConstruire(m, j, 'solaire', j.routes[0]), 'Inconnu'); assert.ok(S.choixSpecialites(m, j, j.quartiers[1].c).some(x => x.s.id === 'thermique') && !S.choixSpecialites(m, j, j.quartiers[1].c).some(x => x.s.id === 'supra'));
  const n = S.charger(S.sauver(m), carte, { vie: true }); assert.ok(Object.keys(n.sousSol).length > 40 && Object.keys(n.sousSol).every(c => !S.quartierEn(n, +c)?.q)); const p = S.creerMonde(carte, null, 5, { vie: true, stades: true }); for (let k = 0; k < 90; k++) S.avancer(p); assert.equal(S.sauver(S.charger(S.sauver(p), carte)), S.sauver(p));
  const types = new Set(p.iles.flatMap(i => i.quartiers.map(q => q.type))); assert.ok(['thermique', 'mine', 'vagues', 'geothermie'].every(t => types.has(t)), 'les îles ont toutes les sortes de centrales, et des mines'); assert.ok(p.iles.flatMap(i => i.quartiers).filter(q => q.type === 'vagues').every(q => carte.cases[q.c].v.filter(v => carte.cases[v].mer).length >= 3), 'les machines à vagues en mer ouverte');
}
console.log('mines, électricité, vagues, rues en travaux, métiers : ok');
