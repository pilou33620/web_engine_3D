// La carte de la Gironde : chaque ville à sa place, chaque cours d'eau rejoint la mer ou un plus gros, et la case d'un lieu se retrouve.
import assert from 'node:assert/strict';
import { carteGironde, caseGironde, VILLES_GIRONDE, LIEUX_GIRONDE } from '../src/gironde/carte.js';
const g = carteGironde(), C = g.cells, ou = {};
assert.equal(C.length, 46 * 62); assert.equal(VILLES_GIRONDE.length, 52);
for (const v of VILLES_GIRONDE) { ou[v.nom] = C[v.cases[0][0]]; assert.equal(v.cases[0][1], 'centre', v.nom); for (const [i, q] of v.cases) { assert.ok(C[i].h >= 0 && C[i].sol !== '.', v.nom + ' est sur la terre'); assert.ok(q, v.nom + ' : quartier inconnu'); } }
assert.equal(new Set(VILLES_GIRONDE.flatMap(v => v.cases.map(([i]) => i))).size, VILLES_GIRONDE.reduce((n, v) => n + v.cases.length, 0), 'une case, un quartier');
assert.ok(ou.Arcachon.x < ou.Bordeaux.x && ou.Libourne.x > ou.Bordeaux.x && ou.Langon.z > ou.Bordeaux.z && ou['Lesparre-Médoc'].z < ou.Bordeaux.z, 'le nord en haut, l’océan à gauche');
const avant = new Set(); for (const ch of g.chains) { const fin = ch.at(-1); assert.ok(C[fin].h < 0 || avant.has(fin), ch.nom + ' n’arrive nulle part'); ch.slice(1).forEach((i, k) => assert.ok(C[ch[k]].n.includes(C[i]), ch.nom + ' saute une case')); for (const i of ch) avant.add(i); }
for (const c of C) assert.equal(caseGironde(g, c.lat, c.lon), c); assert.equal(caseGironde(g, 48.85, 2.35), null);
for (const [nom, lat, lon] of LIEUX_GIRONDE) assert.ok(caseGironde(g, lat, lon), nom);
console.log('OK  gironde :', g.chains.map(c => c.nom).join(', '));
