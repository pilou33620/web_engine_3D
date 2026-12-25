// Vérifie les merveilles (src/ville/merveilles.js) sur la vraie carte : qui a droit à quoi, le terrain, les quatre étapes, la course, les effets, les catastrophes, la sauvegarde, les IA.
//   node tests/ville/merveilles.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import { tracerEaux } from '../../src/archipel/fleuves.js';
import * as S from '../../src/ville/simulation.js';
import { endommager } from '../../src/ville/gestion.js';
import { mois, placeIA, aLaMerveille } from '../../src/ville/merveilles.js';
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
  const c = place(m, j, 'louvre'); assert.ok(c); assert.match(S.peutConstruire(m, j, 'phare', c), /Seulement à Bayonne/); assert.match(S.peutConstruire(m, j, 'iter', c), /Fusion/);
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
  const [m, j] = monde('Lyon'), a = m.iles[id('Marseille')]; a.tresor = 1e6; a.ia = false; // (Marseille : menée à la main)
  const q = fonder(m, j, 'millau'), p = fonder(m, a, 'millau'); nourrir(m, j); nourrir(m, a);
  Object.assign(q, { etape: 4, mois: 2, paye: 140000 }); Object.assign(p, { etape: 2, mois: 5, paye: 56000 });
  const c = S.course(m, 'millau'); assert.deepEqual(c.chantiers.map(x => x.ile), [j.id, a.id]); const t = a.tresor, bouchons = j._t.congestion;
  etape(m, 2); assert.equal(q.etat, 'actif'); assert.equal(a.tresor - t, 28000); assert.equal(S.merveilleDe(a), undefined); assert.equal(S.course(m, 'millau').gagnant.ile, j.id);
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
console.log('merveilles : ok');
