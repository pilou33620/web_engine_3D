// Vérifie les merveilles (src/ville/merveilles.js) sur la vraie carte : qui a droit à quoi, le terrain, les quatre étapes, la course, les effets, les catastrophes, la sauvegarde, les IA.
//   node tests/ville/merveilles.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import { tracerEaux } from '../../src/archipel/fleuves.js';
import * as S from '../../src/ville/simulation.js';
import { endommager } from '../../src/ville/gestion.js';
import { mois, placeIA, aLaMerveille } from '../../src/ville/merveilles.js';
import { raccordIA } from '../../src/ville/ia/urbaniste.js';
const grid = carteArchipel({ terrasses: true }); tracerEaux(grid);
const fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, id = (n) => carte.iles.findIndex(i => i.nom === n);
const monde = (ville, options) => { const m = S.creerMonde(carte, id(ville), 7, options), j = m.iles[m.joueur]; j.tresor = 1e6; return [m, j]; };
const place = (m, ile, type) => m.carte.iles[ile.id].cases.find(c => !S.peutConstruire(m, ile, type, c));
/** Bâtit au bout d'une route, et donne de quoi nourrir le chantier. */
const fonder = (m, ile, type) => { const p = placeIA(m, ile, type); assert.ok(p, `${type} : une case à portée de route`); for (const c of p.route) assert.equal(S.poserRoute(m, ile, c), ''); assert.equal(S.construire(m, ile, type, p.c), ''); return S.merveilleDe(ile); };
const nourrir = (m, ile) => { for (const type of ['energie', 'energie', 'energie', 'industrie', 'industrie', 'industrie']) { const c = m.carte.iles[ile.id].cases.find(c => C[c].v.some(n => ile._t.serv.has(n)) && !S.peutConstruire(m, ile, type, c)); assert.equal(S.construire(m, ile, type, c), ''); Object.assign(ile.quartiers.at(-1), { etat: 'actif', mois: 0, niveau: 3 }); S.calculer(m, ile); } ile.pop = 6000; S.calculer(m, ile); };
const etape = (m, n = 9) => { for (let k = 0; k < n; k++) { m.mois++; mois(m); for (const i of m.iles) S.calculer(m, i); } };

{ // 1. à chacun la sienne, les uniques pour tous ; ITER demande la fusion ; une seule par île
  const [m, j] = monde('Paris');
  assert.deepEqual(S.possibles(j), ['louvre', 'millau', 'iter']); assert.deepEqual(S.possibles(m.iles[id('Lyon')]), ['millau', 'iter']);
  const c = place(m, j, 'louvre'); assert.ok(c); assert.match(S.peutConstruire(m, j, 'phare', c), /Seulement à Bayonne/); assert.match(S.peutConstruire(m, j, 'iter', carte.iles[j.id].cases.find(c => C[c].sol && C[c].cote)), /Fusion/);
  fonder(m, j, 'louvre'); assert.match(S.peutConstruire(m, j, 'millau', place(m, m.iles[id('Paris')], 'residentiel')), /Une seule merveille/);
}
{ // 2. le pont du Gard : sur une vraie rivière de Montpellier, entre deux rives ; le phare : sur la côte
  const [m, j] = monde('Montpellier'), l = carte.iles[j.id].cases.filter(c => !S.peutConstruire(m, j, 'pontdugard', c));
  assert.ok(l.length >= 4, `${l.length} cases de rivière`); for (const c of l) assert.ok(C[c].fleuve && C[c].v.filter(n => C[n].fleuve).length === 2 && C[c].v.every(n => !C[n].mer));
  assert.match(S.peutConstruire(m, j, 'pontdugard', carte.iles[j.id].cases.find(c => C[c].sol)), /fleuve/);
  const [b, k] = monde('Bayonne'); assert.ok(C[place(b, k, 'phare')].cote);
}
{ // 3. quatre étapes : l'argent à chacune, l'électricité et les biens chaque mois, sinon le chantier attend ; trois ans en tout ; l'eau de toute l'île
  const [m, j] = monde('Montpellier'), avant = j.tresor, q = fonder(m, j, 'pontdugard');
  etape(m, 3); assert.equal(q.mois, 9, 'rien pour le chantier : il attend'); assert.match(S.manqueTxt(q), /électricité/);
  nourrir(m, j); const biens = j.bilan.biens.conso; let n = 0; assert.deepEqual(q._manque, []); assert.ok(biens >= 4);
  for (let e = 1; e <= 4; e++) { assert.equal(q.etape, e); etape(m, 8); assert.equal(q.mois, 1); assert.match(S.poursuivre(m, j), /encore 1 mois/); etape(m, 1); n += 9; if (e < 4) { const t = j.tresor; assert.equal(S.poursuivre(m, j), ''); assert.equal(t - j.tresor, S.coutEtape('pontdugard', e + 1)); } }
  assert.equal(q.etat, 'actif'); assert.equal(n, 36); assert.equal(q.paye, 80000); assert.ok(avant - j.tresor >= 80000);
  assert.ok(j.ratio.eau >= 1.09, 'toute l’eau de l’île'); assert.ok(m.merveilles.some(f => f.type === 'pontdugard' && f.ile === j.id));
  // une catastrophe l'endommage au plus, et l'arrête le temps des réparations
  m.evenements = []; for (let k = 0; k < 30; k++) endommager(m, () => 0, () => {}, j, q, 'seisme', 1); assert.equal(q.etat, 'actif'); assert.ok(q.degats > 0); S.calculer(m, j); assert.ok(j.ratio.eau < 1);
  const r = S.charger(S.sauver(m), carte); assert.equal(r.merveilles.length, 1); assert.equal(S.merveilleDe(r.iles[j.id]).type, 'pontdugard');
}
{ // 4. la course : le premier garde l'unique, l'autre récupère la moitié ; plus personne ne peut la bâtir
  const [m, j] = monde('Lyon'), a = m.iles[id('Toulouse')]; a.tresor = 1e6; a.ia = false; // (Toulouse : menée à la main)
  const q = fonder(m, j, 'millau'), p = fonder(m, a, 'millau'); nourrir(m, j); nourrir(m, a);
  Object.assign(q, { etape: 4, mois: 2, paye: 140000 }); Object.assign(p, { etape: 2, mois: 5, paye: 56000 });
  const c = S.course(m, 'millau'); assert.deepEqual(c.chantiers.map(x => x.ile), [j.id, a.id]); const t = a.tresor, bouchons = j._t.congestion;
  etape(m, 2); assert.equal(q.etat, 'actif'); assert.equal(a.tresor - t, 28000); assert.equal(S.merveilleDe(a), undefined); assert.equal(S.course(m, 'millau').gagnant.ile, j.id);
  assert.ok(a.routes.includes(p.c), 'un pont ordinaire reste sur la rivière'); assert.equal(raccordIA(m, a), null, 'personne n’est coupé du centre');
  a.routes.splice(a.routes.indexOf(p.c), 1); S.changer(m); S.calculer(m, a); const bord = C[p.c].v.find(n => a._t.serv.has(n)), au = C[p.c].v.find(n => !C[n].fleuve && C[n].ile === a.id && !a._t.serv.has(n) && S.dist(C[n], C[bord]) > 1 && !S.peutConstruire(m, a, 'residentiel', n));
  if (au !== undefined || assert.fail('pas d’autre rive')) { a.quartiers.push({ ...a.quartiers[0], c: au, type: 'residentiel' }); S.changer(m); S.calculer(m, a); assert.ok(!a._t.serv.has(au)); const r = raccordIA(m, a); assert.ok(r?.length && r.length <= 6); for (const c of r) assert.equal(S.poserRoute(m, a, c), ''); S.calculer(m, a); assert.ok(a._t.serv.has(au), 'la vieille coupure est raccrochée'); a.quartiers.pop(); for (const c of r) a.routes.splice(a.routes.indexOf(c), 1); S.changer(m); S.calculer(m, a); }
  assert.match(S.peutConstruire(m, a, 'millau', p.c), /Déjà achevée par Lyon/); assert.ok(j._t.congestion < bouchons * 0.65, 'bouchons −40 %');
}
{ // 5. le phare : ferries moitié prix
  const [m, j] = monde('Bayonne'), prix = S.coutFerry(m, j.id, 0), q = fonder(m, j, 'phare'); assert.equal(S.coutFerry(m, 0, j.id), prix); q.etat = 'actif'; S.calculer(m, j);
  assert.ok(aLaMerveille(j, 'phare')); assert.equal(S.coutFerry(m, 0, j.id), Math.round(prix / 2));
}
{ // 6. une vieille sauvegarde (sans merveilles), et les îles de l'IA : riches, elles ouvrent des chantiers à leur mesure
  const [m] = monde('Lyon'); m.joueur = null; for (const i of m.iles) { i.ia = true; i.pop = 30000; i.tresor = 4e5; } delete m.merveilles; m.mois = 100;
  const r = S.charger(S.sauver(m), carte); for (const i of r.iles) i.finances = { impots: 9000 }; for (let k = 0; k < 40; k++) { r.mois++; mois(r); }
  const l = r.iles.map(i => S.merveilleDe(i)).filter(Boolean); assert.ok(l.length >= 3 && r.iles.every(i => i.quartiers.filter(q => S.MERVEILLES[q.type]).length <= 1), `${l.length} chantiers`);
}
{ // 7. à chacune son emplacement : Millau sur une rivière (aucune à Marseille), l'observatoire contre une montagne et loin du centre, le Louvre au cœur de Paris, ITER au bord de l'eau
  const lieux = (ville, type) => { const [m, j] = monde(ville); j.techs.push('fusion'); return [m, j, carte.iles[j.id].cases.filter(c => !S.peutConstruire(m, j, type, c))]; }, loin = (j, c) => S.dist(C[c], C[j.quartiers[0].c]);
  for (const v of carte.iles) { const [, , l] = lieux(v.nom, 'millau'); v.nom === 'Marseille' ? assert.equal(l.length, 0) : assert.ok(l.length >= 5 && l.every(c => C[c].fleuve), `Millau : ${l.length} cases à ${v.nom}`); assert.ok(lieux(v.nom, 'iter')[2].length > 20, `ITER à ${v.nom}`); }
  const [m, j] = lieux('Marseille', 'millau'); assert.match(S.refusMerveille(m, j, 'millau'), /Pas de rivière/); assert.equal(placeIA(m, j, 'millau'), null);
  const [mi, ji, li] = lieux('Marseille', 'iter'); assert.ok(li.every(c => C[c].cote || C[c].bordFleuve)); assert.match(S.peutConstruire(mi, ji, 'iter', carte.iles[ji.id].cases.find(c => C[c].sol && !C[c].cote && !C[c].bordFleuve)), /bord de l’eau/);
  const [, jl, ll] = lieux('Paris', 'louvre'); assert.ok(ll.length >= 8 && ll.every(c => loin(jl, c) <= 2));
  const [mo, jo, lo] = lieux('Nice', 'observatoire'); assert.ok(lo.length >= 8 && lo.every(c => loin(jo, c) >= 4 && C[c].v.some(n => grid.cells[n].h > 0.5 || grid.cells[n].mont)), `${lo.length} cases en hauteur`); assert.ok(fonder(mo, jo, 'observatoire'));
}
{ // 8. le viaduc relie les deux rives : une route arrive à un bout, la ville continue à l'autre ; pas par les côtés
  const [m, j] = monde('Lyon'), q = fonder(m, j, 'millau'), serv = S.desservis(m, j), v = C[q.c].v, bouts = v.filter(n => j.routes.includes(n) && serv.has(n)), k = v.indexOf(bouts[0]); assert.ok(serv.has(q.c)); assert.equal(bouts.length, 2); assert.equal(v.indexOf(bouts[1]) - k, 3); assert.ok(S.viaducRelie(m, q)); j.routes.splice(j.routes.indexOf(bouts[1]), 1); S.changer(m); assert.ok(!S.viaducRelie(m, q)); j.routes.push(bouts[1]); S.changer(m);
  const cote = [k + 1, k + 2].map(i => v[i]).find(n => !C[n].fleuve && !C[n].v.some(x => x !== q.c && serv.has(x))); if (cote != null) { assert.equal(S.poserRoute(m, j, cote), ''); assert.ok(!S.desservis(m, j).has(cote), 'pas de route par le côté du viaduc'); }
}
{ // 9. l'IA de Paris garde une case du centre pour le Louvre
  const [m] = monde('Lyon'); for (let k = 0; k < 48; k++) S.avancer(m); const p = m.iles[id('Paris')]; p.tresor = 1e6; assert.ok(p.quartiers.length > 8 && placeIA(m, p, 'louvre'), `${p.quartiers.length} quartiers à Paris`);
}
console.log('merveilles : ok');
