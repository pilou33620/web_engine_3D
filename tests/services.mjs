// Les quartiers des réseaux : chacun se dessine à ses trois niveaux, avec et sans annexes, et rien n'y en chevauche un autre. node tests/services.mjs
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createCatalogue } from '../src/modeles/quartiers/catalogue.js';
import { creerCentrales } from '../src/modeles/centrales.js';
import { ANNEXES, annexes, AVEC_ANNEXES, creerServices } from '../src/modeles/services.js';
import { CATALOG } from '../src/engine/Buildings.js';
import { typeSpecialise } from '../src/engine/Quartiers.js';
import { TYPES } from '../src/ville/donnees.js';
import { specialitesDe } from '../src/ville/specialites.js';

// la simulation de ville ne voit que des spécialités qui ont un prix : une annexe achetée sans prix fausserait l'argent d'une île
for (const id in TYPES) for (const s of specialitesDe(id)) assert.ok(s.cout > 0, `${id}~${s.id} : sans prix`);
assert.ok(CATALOG.moderne_q_barrage.fleuve > 0, 'le barrage ne se tourne plus vers son fleuve');

const cat = createCatalogue(THREE); Object.assign(cat.builders, creerCentrales(cat), creerServices(cat));
// (la centrale thermique d'origine a des pièces accolées : seules ses annexes comptent)
const A = Object.keys(ANNEXES), fautes = []; let vus = 0;
for (const id of AVEC_ANNEXES) for (let n = 1; n <= 3; n++) for (const S of [[], [A[n], A[n + 4]]]) for (const cotes of cat.builders[`${id}_n${n}`]?.riviere && id === 'fil' ? [[3, 0], [2, 0], [4, 0], [1, 5]] : [[3, 0]]) {
  const f = cat.builders[`${id}_n${n}`]; assert.ok(f, `${id}_n${n} : pas de dessin`); assert.ok(CATALOG[typeSpecialise(id, S)], `${id} ${S} : pas au catalogue`);
  const g = f(7, { includeBase: false, mer: false, cotes, ...(S.length && { annexes: annexes(id, S) }) }); vus++;
  for (const c of g.userData.conflits || []) if (id !== 'thermique' || c.includes('Annexe')) fautes.push(`${id}_n${n} ${S} ${cotes} : ${c}`);
}
if (fautes.length) console.log([...new Set(fautes)].join('\n'));
assert.equal(fautes.length, 0, fautes.length + ' chevauchements');
console.log(`OK  quartiers des réseaux (${vus} dessins)`);
