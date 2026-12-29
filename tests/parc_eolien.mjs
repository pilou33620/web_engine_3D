// Le parc d'éoliennes : aucun champ n'en touche un autre, ni un chemin, ni la ferme, ni le poste. node tests/parc_eolien.mjs
import assert from 'node:assert/strict';
import { CHAMPS, CHEMINS, FERME, POSTE } from '../src/modeles/centrales.js';
import { disque, rect, touche } from '../src/modeles/quartiers/villes_plan.js';
const [x, z] = FERME, [px, pz, ry] = POSTE, L = [...CHAMPS.map(([P, nom], i) => [`champ ${i} (${nom})`, P]), ...CHEMINS.map((P, i) => [`chemin ${i}`, P]), ['ferme', disque(x + 0.03, z, 0.07)], ['poste', rect(px, pz, 0.205, 0.155, ry)]];
for (const [n, P] of L.slice(0, CHAMPS.length)) { assert.ok(P.length > 2, n + ' vide'); for (const [k, Q] of L) if (k !== n) assert.ok(!touche(P, Q), `${n} touche ${k}`); }
console.log('OK  parc éolien');
