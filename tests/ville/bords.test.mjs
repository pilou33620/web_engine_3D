// La mer inutile du bord (bords.js) : la même partie sur la grande carte et sur la carte rognée ; une sauvegarde passe de l'une à l'autre sans rien perdre.   node tests/ville/bords.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import { rogner, renumeroter } from '../../src/ville/bords.js';
import * as S from '../../src/ville/simulation.js';
const jumelle = (coupe) => { const g = carteArchipel(); if (coupe) rogner(g, 12); const fl = new Set(g.chains.flat()); return { g, carte: S.carteDepuisGrille(g, ILES, c => fl.has(c.i)) }; };
const A = jumelle(false), B = jumelle(true), N = B.g.anciennes, terres = (g) => g.cells.filter(c => c.h >= 0);
{ // la carte : au moins un tiers de mer en moins, toutes les terres, d'un seul tenant, chacune à sa place
  const mer = ({ g }) => g.cells.length - terres(g).length; assert.equal(terres(B.g).length, terres(A.g).length); assert.ok(mer(B) < mer(A) * 0.67, `${mer(A)} → ${mer(B)}`);
  A.g.cells.forEach((c, i) => { if (N[i] < 0) return assert.ok(c.h < 0); const d = B.g.cells[N[i]]; assert.deepEqual([d.i, d.q, d.r, d.h, d.biome], [N[i], c.q, c.r, c.h, c.biome]); c.n.forEach((n, k) => assert.equal(d.n[k]?.i, n && N[n.i] >= 0 ? N[n.i] : undefined)); });
  const vu = new Set([B.g.cells[0]]); for (const c of vu) for (const n of c.n) if (n) vu.add(n); assert.equal(vu.size, B.g.cells.length);
  for (const c of B.g.cells) { assert.equal(B.g.at(c.x, c.z), c); assert.ok(Math.abs(c.x - B.g.cx) < B.g.extent && Math.abs(c.z - B.g.cz) < B.g.extent); } assert.ok(N.slice(0, 14).every(x => x < 0), 'un numéro d’île ne se confond pas avec une case');
}
for (const graine of [1, 2]) { // la même partie, mois après mois : même histoire, aux numéros de cases près ; chargée sur la carte rognée, elle continue pareil
  const o = { catastrophes: 'frequentes', militaire: true, vie: true, difficulte: 'difficile' }, a = S.creerMonde(A.carte, graine === 1 ? null : 3, graine, o), b = S.creerMonde(B.carte, graine === 1 ? null : 3, graine, o), trier = (m) => JSON.parse(S.sauver(m));
  for (let k = 0; k < 72; k++) { S.avancer(a); S.avancer(b); if (k % 12 === 11) assert.deepEqual(renumeroter(trier(a), B.carte), trier(b), `graine ${graine}, mois ${k + 1}`); }
  const c = S.charger(S.sauver(a), B.carte), d = S.charger(S.sauver(b), B.carte); for (let k = 0; k < 6; k++) { S.avancer(c); S.avancer(d); } assert.deepEqual(trier(c), trier(d)); assert.equal(S.sauver(S.charger(S.sauver(d), B.carte)), S.sauver(d));
}
console.log('bords : tout va bien');
