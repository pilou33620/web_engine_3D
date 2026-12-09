// Le relief en terrasses de l'archipel (carteArchipel({ terrasses: true })) : plusieurs paliers nets, les mêmes cases de terre, d'eau, de côte
// et de massif, la même terre constructible pour le jeu (0 ≤ h ≤ 0,5, hors massif et fleuve), et pas de falaise de plus d'un palier entre
// terres constructibles (de deux au pied d'un massif, de quatre dans le massif). Sans l'option, la carte ne change pas. Sans navigateur.
//   node tests/terrasses.mjs
import { carteArchipel, PALIERS, PALIER } from '../src/archipel/carte.js';

const a = carteArchipel(), b = carteArchipel({ terrasses: true }), fautes = [];
const sol = (g) => { const f = new Set(g.chains.flat()); return g.cells.map(c => c.h >= 0 && c.h <= 0.5 && !c.mont && !f.has(c.i)); };
const sa = sol(a), sb = sol(b), e = 1e-6;
a.cells.forEach((c, i) => {
  const d = b.cells[i];
  if ((c.h < 0) !== (d.h < 0) || c.coast !== d.coast || !!c.mont !== !!d.mont || c.owner !== d.owner || sa[i] !== sb[i] || (c.h < 0 && c.h !== d.h)) fautes.push(`case ${i} changée`);
  if (d.h >= 0 && !d.mont && !PALIERS.includes(d.h)) fautes.push(`case ${i} hors palier : ${d.h}`);
});
const niveaux = new Set(b.cells.filter(c => c.h >= 0 && !c.mont).map(c => c.h)), parNiveau = PALIERS.map(h => b.cells.filter(c => c.h === h && !c.mont).length);
if (niveaux.size < 3 || parNiveau.some(n => n < 50)) fautes.push(`paliers trop peu marqués : ${parNiveau}`);
let pire = { sol: 0, mont: 0 };
for (const c of b.cells) for (const n of c.n) if (n && c.h >= 0 && n.h >= 0) {
  const k = Math.abs(c.h - n.h) / PALIER, lim = c.mont && n.mont ? 4 : c.mont || n.mont ? 2 : 1;
  if (k > lim + e) fautes.push(`falaise de ${k.toFixed(1)} paliers entre ${c.i} et ${n.i}`);
  if (!c.mont && !n.mont) pire.sol = Math.max(pire.sol, k); else pire.mont = Math.max(pire.mont, k);
}
if (!b.terrasses || a.terrasses) fautes.push('marque g.terrasses');
const ref = carteArchipel(); if (a.cells.some((c, i) => c.h !== ref.cells[i].h)) fautes.push('la carte sans option n’est pas stable');
console.log(fautes.length ? 'ÉCHEC' : 'OK ', `terrasses : paliers ${PALIERS.join(' / ')} → ${parNiveau.join(' / ')} cases ; plus grand écart entre voisines : ${pire.sol.toFixed(1)} palier (terre), ${pire.mont.toFixed(1)} (massif)`, fautes.slice(0, 5).join(' | '));
process.exit(fautes.length ? 1 : 0);
