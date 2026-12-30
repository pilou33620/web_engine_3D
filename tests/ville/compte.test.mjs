// Le compte de chaque quartier (compteQuartier) : la somme des quartiers redonne le bilan de l'île.   node tests/ville/compte.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
const g = carteArchipel(), fl = new Set(g.chains.flat()), carte = S.carteDepuisGrille(g, ILES, c => fl.has(c.i)), m = S.creerMonde(carte, null, 3, { vie: true, militaire: true, catastrophes: 'frequentes' }), vues = new Set();
for (let k = 1; k <= 96; k++) {
  S.avancer(m); if (k % 8) continue;
  for (const ile of m.iles) {
    S.calculer(m, ile); const L = ile.quartiers.map(q => S.compteQuartier(m, ile, q)), somme = (f) => L.reduce((s, r) => s + f(r), 0), pres = (a, b, n, quoi) => assert.ok(Math.abs(a - b) <= n, `${ile.nom}, mois ${k}, ${quoi} : ${a} au lieu de ${b}`), N = L.length;
    for (const r in ile._t.prod) if (r !== 'elec' && r !== 'eau') pres(somme(x => x.prod[r] || 0), ile._t.prod[r], 1, 'produit ' + r); // (le réacteur et l'aqueduc des merveilles s'ajoutent au courant et à l'eau de la ville)
    pres(somme(x => x.habitants), ile._t.logement ? ile.pop : 0, N, 'habitants'); pres(somme(x => x.tenus), ile._t.emplois * ile._t.occupationEmplois, N, 'emplois tenus'); pres(somme(x => x.touristes), ile._t.hotel ? ile.touristes : 0, N, 'touristes');
    for (const x of L) { assert.equal(x.total, x.impots + x.ventes + x.tourisme - x.entretien); for (const v of [x.impots, x.ventes, x.entretien, ...Object.values(x.prod)]) assert.ok(v >= 0 && Number.isFinite(v)); for (const [c] of x.ecarts) vues.add(c); if (Object.keys(x.prod).length) for (const r in x.max) pres(x.max[r] + x.ecarts.reduce((s, [, k, y]) => s + (k === r ? y : 0), 0), x.prod[r] || 0, 3, 'écarts ' + r); }
  }
}
for (const c of ['temps', 'reseau', 'travailleurs']) assert.ok(vues.has(c), `aucun écart par ${c}`);
{ // un quartier en chantier ne fait rien, mais coûte
  const d = (q) => q.etat === 'actif' && q.type === 'industrie', ile = m.iles.find(i => i.quartiers.some(d)), q = ile.quartiers.find(d); q.etat = 'chantier'; S.calculer(m, ile); const r = S.compteQuartier(m, ile, q); assert.deepEqual([r.prod, r.tenus, r.impots], [{}, 0, 0]); assert.ok(r.max.biens > 0);
}
console.log('compte : tout va bien', [...vues].join(' '));
