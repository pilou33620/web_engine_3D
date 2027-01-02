// La campagne habitée : rien sans habitants, des hameaux et des moulins quand la ville grandit, et ils laissent la place dès qu'on bâtit.   node tests/ville/campagne.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import { mois } from '../../src/ville/campagne.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, K = S.CAMPAGNE;
const m = S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', vie: true }), avancer = (n) => { for (let k = 0; k < n; k++) { m.mois++; for (const i of m.iles) mois(m, i); } };
for (const i of m.iles) i.pop = 500; avancer(12); assert.ok(m.iles.every(i => !i.campagne?.length), 'un village n’a pas de hameaux');
for (const i of m.iles) i.pop = 60000; avancer(60);
for (const i of m.iles) {
  const L = i.campagne; assert.ok(L.length >= 3 && L.length <= K.max, `${i.nom} : ${L.length} lieux`); assert.ok(L.some(x => x.t === 'moulin') && L.some(x => x.t === 'hameau'), i.nom);
  for (const x of L) { const c = C[x.c]; assert.ok(c.sol && c.ile === i.id && !c.foret && !c.cote && !c.bordFleuve && !m.sousSol?.[x.c], i.nom); assert.ok(!i.quartiers.some(q => q.c === x.c || C[q.c].v.includes(x.c)), 'pas collé à un quartier'); }
}
const j = m.iles[0], [a, b] = j.campagne; assert.equal(S.maisonsHameau(m, { n: m.mois }), 3); assert.equal(S.maisonsHameau(m, { n: m.mois - 500 }), 6);
assert.deepEqual(S.charger(S.sauver(m), carte).iles[0].campagne, j.campagne, 'la sauvegarde les garde');
j.routes.push(a.c); j.quartiers.push({ type: 'parc', c: b.c, niveau: 1, etat: 'actif', specs: [] }); avancer(1); assert.ok(!j.campagne.some(x => x.c === a.c || x.c === b.c), 'ils laissent la place');
console.log('OK campagne');
