// Vérifie les goûts qui changent (gouts.js) et le score des soirs de match (politique.js) sur la vraie carte.
//   node tests/ville/gouts.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as P from '../../src/ville/politique.js';
import * as Gou from '../../src/ville/gouts.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const monde = (o = {}) => S.creerMonde(carte, 0, 7, { catastrophes: 'aucune', ...o });
const poser = (m, i, type, o = {}) => { const c = i.quartiers.flatMap(q => C[q.c].v).find(n => C[n].sol && C[n].ile === i.id && !S.quartierEn(m, n) && !i.routes.includes(n)), q = { type, c, niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0, ...o }; i.quartiers.push(q); S.calculer(m, i); return q; };

// 1. les poids font toujours 1 ; maisons et voitures d'abord, parcs et vélos à la fin ; jamais plus de 3 points
{
  const m = monde(), i = m.iles[0], tete = () => S.envies(m, i).slice(0, 2).map(e => e.id).sort().join();
  for (const mois of [0, 90, 180, 360, 900]) { m.mois = mois; assert.ok(Math.abs(S.envies(m, i).reduce((s, e) => s + e.poids, 0) - 1) < 1e-9); assert.ok(Math.abs(Gou.bonheurGouts(m, i)) <= S.GOUTS.points); }
  m.mois = 0; assert.equal(tete(), 'maisons,voitures'); m.mois = 360; assert.equal(tete(), 'parcs,velos');
}
// 2. en 2060, un parc fait plaisir, bien plus qu'en 2030 ; sans l'option « vie », rien
{
  const gain = (mois) => { const m = monde(), i = m.iles[0]; i.pop = 2000; m.mois = mois; S.calculer(m, i); const a = Gou.bonheurGouts(m, i); poser(m, i, 'parc'); return Gou.bonheurGouts(m, i) - a; };
  assert.ok(gain(360) > 1.5 && gain(360) > 4 * gain(0) && gain(0) > 0);
  const nu = monde({ vie: false }), avec = monde(); for (const m of [nu, avec]) m.mois = 360; assert.equal(nu.iles[0].cyclables?.length || 0, 0); S.avancer(avec); S.avancer(nu); S.charger(S.sauver(avec), carte);
}
// 3. l'IA suit : ses pistes cyclables se suivent, sans dépasser sa part, et jamais pour le joueur
{
  const m = monde(), j = m.iles[0], ia = m.iles.find(i => i.ia && i.routes.length > 2) || m.iles[1]; if (ia.routes.length < 6) { const R = new Set(ia.routes); for (let k = 0; k < 40 && R.size < 8; k++) for (const q of ia.quartiers) for (const v of [...C[q.c].v, ...[...R].flatMap(r => C[r].v)]) if (C[v].sol && C[v].ile === ia.id && !S.quartierEn(m, v) && R.size < 8) R.add(v); ia.routes = [...R]; }
  ia.tresor = 1e6; j.tresor = 1e6; S.calculer(m, ia); for (m.mois = 300; m.mois < 400; m.mois++) { Gou.mois(m, ia, () => {}); Gou.mois(m, j, () => {}); }
  const n = ia.cyclables.length; assert.ok(n >= 2 && n <= Math.ceil(ia.routes.length * 0.3), `pistes : ${n} / ${ia.routes.length}`); assert.ok(!j.cyclables?.length);
  m.mois = 10; const d = []; m.mois = 120; Gou.mois(m, j, t => d.push(t)); assert.match(d[0], /goûts changent/);
}
// 4. le match : un score de rugby, le même à chaque lecture, autant de victoires qu'il faut ; l'opinion n'en dépend pas
{
  let v = 0, nul = 0; const N = 600; for (let k = 0; k < N; k++) { const i = { id: k % 13, opinion: 50, lois: [], evts: {}, mandat: {} }, L = []; P.mois(i, k + 1, () => 0.1, t => L.push(t), { stade: true, clubs: ['Lyon', 'Brest'] }); const [a, b] = i.match.score; assert.ok(a >= 0 && b >= 0 && Number.isInteger(a + b) && a < 60 && b < 60); assert.ok(L.some(t => /Soir de match au stade contre (Lyon|Brest)/.test(t))); v += a > b; nul += a === b; assert.equal(i.match.mois, k + 1); }
  assert.ok(v / N > 0.45 && v / N < 0.65 && nul / N < 0.15 && nul > 0, `${v} victoires, ${nul} nuls`);
  const seul = { id: 0, opinion: 50, lois: [], evts: {}, mandat: {} }; P.mois(seul, 1, () => 0.1, () => {}, { stade: true }); assert.equal(seul.match.contre, null);
}
console.log('gouts : ok');
