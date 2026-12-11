// Vérifie le conseiller du joueur (src/ville/ia/conseiller.js) : au plus 3 conseils lisibles, sans rien changer au monde, selon le style.
//   node tests/ville/conseiller.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import { CLES, attribuer } from '../../src/ville/ia/dirigeants.js';
import { conseils } from '../../src/ville/ia/conseiller.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat());
const carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i));
const m = S.creerMonde(carte, 0, 7), j = m.iles[0];
attribuer(m); for (let k = 0; k < 6; k++) S.avancer(m);

// 1. le monde ne bouge pas (sauvegarde et graine identiques), 3 conseils au plus, chacun lisible
const avant = S.sauver(m), graine = m.alea;
for (const style of [...CLES, 'inconnu']) {
  const l = conseils(m, j, style);
  assert.ok(l.length >= 1 && l.length <= 3, `${style} : ${l.length} conseils`);
  for (const c of l) assert.ok(typeof c.texte === 'string' && c.texte && typeof c.raison === 'string' && c.raison.length > 10, `${style} : ${JSON.stringify(c)}`);
}
assert.equal(S.sauver(m), avant, 'le conseiller ne modifie pas le monde');
assert.equal(m.alea, graine, 'ni la graine');
assert.ok(!('_conseil' in j), 'le style est retiré de l’île');

// 2. une dépense que la prévision refuserait est signalée comme risquée
j.tresor = 500; const pauvre = conseils(m, j, 'gardien');
assert.ok(pauvre.some(c => c.risque), 'dépense risquée signalée : ' + JSON.stringify(pauvre));

// 3. une IA sans rien à bâtir : toujours au plus 3 conseils, le monde intact
const ia = m.iles.find(i => i.ia), av2 = S.sauver(m);
assert.ok(conseils(m, ia, 'marchand').length <= 3); assert.equal(S.sauver(m), av2);
console.log('OK  conseiller', JSON.stringify(conseils(m, j, 'marchand').map(c => c.texte)));
