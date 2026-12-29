// La chaleur en ville, le volcan, trop de touristes, les robots au travail, les batteries, les rats et les mines sous la mer.   node tests/ville/quotidien.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Rats from '../../src/ville/rats.js';
import * as Tou from '../../src/ville/touristes.js';
import * as Vie from '../../src/ville/vie.js';
import * as Faune from '../../src/ville/faune.js';
import * as An from '../../src/ville/annee.js';
import { voter } from '../../src/ville/politique.js';
import { frapper, volcanDe } from '../../src/ville/catastrophes.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Une ville posée à la main, de proche en proche, autour du centre (ou de la case depuis) de l'île id. */
function ville(types, id = 0, depuis = null) {
  const m = S.creerMonde(carte, id, 3, { catastrophes: 'aucune', vie: true }), j = m.iles[id], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === id && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  if (depuis != null) libres.sort((a, b) => S.dist(C[a], C[depuis]) - S.dist(C[b], C[depuis])); const terre = libres.filter(c => !C[c].cote && !C[c].bordFleuve), L = depuis == null ? terre : libres;
  types.forEach((t, k) => j.quartiers.push({ type: t, c: L[k], niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0 })); j.routes = libres.filter(c => !j.quartiers.some(q => q.c === c)); j.pop = 9000; m._occ = null; S.calculer(m, j); return { m, j, q: (t) => j.quartiers.find(q => q.type === t) };
}
const maj = (m, j) => { S.changer(m); S.calculer(m, j); };
{ // la chaleur : un quartier serré étouffe pendant la canicule seulement ; un parc à côté et des toits blancs le rafraîchissent ; elle ne fait jamais abandonner un quartier
  const { m, j, q } = ville(['residentiel', 'residentiel', 'commerce', 'commerce', 'energie', 'energie', 'energie']); m.mois = 1; maj(m, j); const L = S.etouffants(j), r = L[0]; assert.ok(r && r._chaud > S.CHALEUR.seuil, `${r?._chaud}`); const hiver = r.cadre, chaud = r._chaud, elec = j._t.V.get(r).conso.elec;
  j.evts.canicule = 1; maj(m, j); assert.ok(r.cadre < hiver - 1, `${hiver} ${r.cadre}`); assert.ok(j._t.V.get(r).conso.elec > elec * 1.2); const etouffe = r.cadre, t = j.tresor;
  assert.equal(S.blanchir(m, j, r.c), ''); assert.equal(j.tresor, t - 1500); assert.ok(Math.abs(chaud - r._chaud - S.CHALEUR.blanc) < 0.11 && r.cadre > etouffe); assert.match(S.blanchir(m, j, r.c), /Déjà/); assert.match(S.blanchir(m, j, q('energie').c), /logements/);
  const v = L.find(x => x !== r && x._chaud > 5) || r, avant = v._chaud, c = C[v.c].v.find(n => j.routes.includes(n)); j.routes = j.routes.filter(x => x !== c); j.quartiers.push({ type: 'reserve', c, niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0 }); maj(m, j); assert.ok(v._chaud < avant - 2, 'une réserve à côté rafraîchit');
  delete r.blanc; j.quartiers.pop(); const invivables = () => { maj(m, j); return j.quartiers.filter(x => x.cadre < -14).length; }; for (const pollue of [0, 6, 9, 12]) { for (const x of j.quartiers) x.specs = pollue && x.type === 'energie' ? ['thermique', 'thermique', 'thermique'].slice(0, pollue / 4 | 0) : []; j.evts.canicule = 0; const n = invivables(); j.evts.canicule = 1; assert.equal(invivables(), n, 'la chaleur ne fait jamais abandonner un quartier'); }
}
{ // le volcan : la géothermie partout, deux fois plus forte à son pied ; l'éruption l'abîme, et ses cendres nourrissent les champs pendant cinq ans
  const id = carte.iles.findIndex(i => i.volcans.length), v = carte.iles[id].volcans[0], { m, j, q } = ville(['energie', 'agricole', 'residentiel'], id, v), pres = q('energie'); assert.ok(S.duCratere(m, j, pres.c) <= S.VOLCAN.pied); q('agricole').niveau = 2; maj(m, j);
  j.techs.push('energie_av'); const refus = (c) => { const R = j.routes; j.routes = R.filter(x => x !== c); S.changer(m); const r = S.peutConstruire(m, j, 'geothermie', c); j.routes = R; S.changer(m); return r; }, pied = j.routes.find(c => S.duCratere(m, j, c) <= S.VOLCAN.pied), loin = j.routes.find(c => S.duCratere(m, j, c) > 4); assert.equal(refus(pied), ''); assert.equal(refus(loin), ''); assert.ok(!S.choixSpecialites(m, j, pres.c).some(x => x.s.id === 'geothermie'), 'une centrale à part, plus une spécialité');
  const e = j.bilan.elec.prod; j.routes = j.routes.filter(c => c !== pied); S.changer(m); assert.equal(S.construire(m, j, 'geothermie', pied), ''); const geo = q('geothermie'); geo.etat = 'actif'; maj(m, j); assert.ok(j.bilan.elec.prod > e + 60);
  const fort = j._t.V.get(geo).prod.elec; geo.c = loin; j.routes = j.routes.filter(c => c !== loin); maj(m, j); assert.ok(Math.abs(j._t.V.get(geo).prod.elec / fort - S.COURANT.forage) < 0.06, 'un forage profond, loin du volcan'); geo.c = pied; maj(m, j);
  const champ = q('agricole'), r0 = S.valeurs(champ, j).prod.alimentation, dits = []; frapper(m, () => 0.9, (t) => dits.push(t), 'eruption', j); assert.ok(pres.degats > 0); assert.ok(dits.some(t => /cendres/.test(t))); delete champ.degats; maj(m, j); assert.ok(Math.abs(S.valeurs(champ, j).prod.alimentation / r0 - 1.4) < 0.01); m.mois = j.cendres; maj(m, j); assert.ok(Math.abs(S.valeurs(champ, j).prod.alimentation / r0 - 1) < 0.01);
  assert.equal(volcanDe(m, 0), undefined); assert.equal(S.duCratere(m, m.iles[0], m.iles[0].quartiers[0].c), Infinity);
}
{ // trop de touristes : du bonheur en moins et des loyers en plus ; la taxe rapporte, les locations limitées soulagent
  const { m, j, q } = ville(['residentiel', 'commerce', 'energie']), dits = [], d = () => 0; j.touristes = 300; assert.equal(S.foule(j), 0); Tou.mois(j, t => dits.push(t)); assert.equal(dits.length, 0); const l0 = Vie.loyerVise(j, q('residentiel'), 2, '');
  j.touristes = 1700; assert.ok(S.foule(j) > 0.95); Tou.mois(j, t => dits.push(t)); assert.match(dits[0], /Trop de touristes/); const g = Tou.gene(j), l1 = Vie.loyerVise(j, q('residentiel'), 2, ''); assert.ok(g > 7 && l1 > l0 + 25);
  assert.equal(voter(j, 'locations_limitees'), ''); assert.ok(Tou.gene(j) < g / 2 && Vie.loyerVise(j, q('residentiel'), 2, '') < l1 - 10); assert.equal(S.taxeSejour(j), 0); assert.equal(voter(j, 'taxe_sejour'), ''); assert.equal(S.taxeSejour(j), 3400); j.touristes = 200; Tou.mois(j, t => dits.push(t)); assert.match(dits.at(-1), /respire/);
  const sans = S.creerMonde(carte, 0, 3, {}); assert.match(voter(sans.iles[0], 'taxe_sejour'), /vie des quartiers/);
}
{ // les robots : deux fois plus de biens, moins d'emplois ; sans formation les ouvriers se fâchent, avec elle ils deviennent qualifiés ; la taxe rapporte et freine
  const { m, j, q } = ville(['industrie', 'residentiel', 'energie', 'energie']), u = q('industrie'); assert.match(S.robotiser(m, j, u.c), /Recherche/); j.techs.push('automatisation'); assert.match(S.robotiser(m, j, q('residentiel').c), /industrielle/);
  const V = () => S.valeurs(u, j), a = V(), t = j.tresor; assert.equal(S.robotiser(m, j, u.c), ''); assert.equal(j.tresor, t - 15000); const b = V(); assert.ok(Math.abs(b.prod.biens / a.prod.biens - 2) < 0.01 && Math.abs(b.emplois / a.emplois - 0.6) < 0.01 && b.conso.elec > a.conso.elec); assert.equal(j.humeurs[0].x, -3); assert.match(S.robotiser(m, j, u.c), /Déjà/);
  assert.equal(voter(j, 'taxe_robots'), ''); assert.ok(V().prod.biens < b.prod.biens * 0.9); assert.equal(S.retirerRobots(m, j, u.c), ''); assert.equal(V().emplois, a.emplois); const n = j.humeurs.length, d = j.talents || 0; assert.equal(S.robotiser(m, j, u.c, true), ''); assert.equal(j.humeurs.length, n); assert.equal(j.talents, d + 360);
}
{ // les batteries : elles se remplissent du surplus, puis rendent le courant quand il en manque ; vides, plus rien
  const { m, j } = ville(['energie', 'energie', 'energie', 'residentiel']), e = j.quartiers.filter(q => q.type === 'energie'); e[0].specs = ['batteries']; maj(m, j); const plus = j.bilan.elec.prod - j.bilan.elec.conso; assert.ok(plus > 40); assert.ok(j._t.accus.entree > 0 && j._t.accus.sortie === 0);
  j.charge = 0; for (let k = 0; k < 12; k++) S.avancer(m); assert.ok(j.charge > 100 && j.charge <= S.STOCKAGE.cap, `${j.charge}`); const c = j.charge; for (const q of e) q.niveau = 1; e[0].niveau = 2; e.slice(1).forEach(q => { q.type = 'commerce'; q.niveau = 3; q.etat = 'actif'; }); maj(m, j);
  const manque = j.bilan.elec.conso - j.bilan.elec.prod; assert.ok(manque > 0, `${manque}`); assert.ok(j._t.accus.sortie > 0 && j.ratio.elec > j.bilan.elec.prod / j.bilan.elec.conso); assert.ok(j.quartiers.every(q => !q.eteint) || j._t.accus.sortie === c); j.charge = 0; maj(m, j); assert.equal(j._t.accus.sortie, 0); assert.ok(j.quartiers.some(q => q.eteint), 'vides : la coupure');
}
{ // les rats : trois mois de poubelles qui débordent, un quartier envahi, puis ses voisins ; le nettoyage le protège un an ; les déchets traités, ils partent
  const { m, j } = ville(['residentiel', 'residentiel', 'commerce', 'commerce', 'energie', 'energie', 'energie']), dits = [], mois = (n, r) => { for (let k = 0; k < n; k++) { m.mois++; j.ratio.dechets = r; Rats.mois(m, j, t => dits.push(t)); } }, envahis = () => j.quartiers.filter(q => q.rats);
  mois(2, 0.5); assert.equal(envahis().length, 0); mois(30, 0.5); assert.ok(envahis().length >= 2); assert.match(dits[0], /rats/); const q = envahis()[0]; j.ratio.dechets = 0.5; const v = S.valeurs(q, j); delete q.rats; const w = S.valeurs(q, j); assert.ok(v.impots < w.impots && v.bonheur < w.bonheur); q.rats = 1;
  assert.equal(S.deratiser(m, j, q.c), ''); assert.match(S.deratiser(m, j, q.c), /Pas de rats/); mois(10, 0.5); assert.ok(!q.rats, 'protégé un an'); mois(40, 1.5); assert.equal(envahis().length, 0); assert.match(dits.at(-1), /partis/); assert.equal(j.sacs, undefined);
}
{ // la mine sous la mer : de l'argent et de la recherche, moins de poissons, plus de dauphins ; le conseil peut l'arrêter
  const { m, j, q } = ville(['port', 'residentiel', 'energie', 'energie']), p = q('port'); assert.match(S.ouvrirMine(m, j, p.c), /Recherche/); j.techs.push('automatisation'); p.niveau = 1; assert.match(S.ouvrirMine(m, j, p.c), /niveau 2/); p.niveau = 3; maj(m, j); const r = j._t.recherche;
  assert.equal(S.ouvrirMine(m, j, p.c), ''); assert.ok(j._t.recherche >= r + 3); assert.ok(S.mineEnMarche(m, j)); assert.match(S.ouvrirMine(m, j, p.c), /Une seule/); assert.ok(S.prevoirPeche(j, 4) < 0.45, 'les poissons fuient'); assert.ok(Faune.ESPECES.dauphin.etapes(m, j).some(([t, ok]) => /mine/.test(t) && !ok));
  m.conseil = { regles: { fonds_marins: m.mois + 5 }, vote: null, caisse: 0, passes: [] }; maj(m, j); assert.ok(!S.mineEnMarche(m, j) && j._t.recherche < r + 1 && S.prevoirPeche(j, 4) > 0.45); assert.equal(S.fermerMine(m, j, p.c), ''); assert.match(S.ouvrirMine(m, j, p.c), /conseil/);
}
{ // le journal de l'année les raconte ; une vraie partie se sauvegarde à l'identique
  const { m, j, q } = ville(['industrie', 'residentiel', 'commerce', 'port', 'energie', 'energie']); j.techs.push('automatisation'); An.mois(m, j); S.robotiser(m, j, q('industrie').c); S.blanchir(m, j, q('residentiel').c); S.ouvrirMine(m, j, q('port').c); q('commerce').rats = 2; m.mois = 12;
  const D = An.decisions(j.debutAn, j).map(d => d.texte); assert.ok(['robots', 'toits en blanc', 'mine sous la mer'].every(t => D.some(x => x.includes(t))), D.join()); An.mois(m, j); const F = j.annees[0].faits.map(f => f.texte); assert.ok(['mine', 'rats', 'robots'].every(t => F.some(x => x.includes(t))), F.join());
  const p = S.creerMonde(carte, 0, 5, { vie: true, stades: true }); for (let k = 0; k < 30; k++) S.avancer(p); assert.equal(S.sauver(S.charger(S.sauver(p), carte)), S.sauver(p));
}
console.log('chaleur, volcan, touristes, robots, batteries, rats, mines : ok');
