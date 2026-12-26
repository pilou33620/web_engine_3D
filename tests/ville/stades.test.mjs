// Les sept étapes de la ville (option « stades ») : ce qu'elles ferment et ouvrent, la prime, le centre-ville qui grandit, jamais de retour en
// arrière ; sans l'option, rien ne change ; une partie d'avant les adopte ; les IA y arrivent.   node tests/ville/stades.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import { TYPES } from '../../src/ville/donnees.js';
const MOIS = Number(process.argv[2] || 120);
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const monde = (o) => S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', ...o }), place = (m, type) => carte.iles[0].cases.find(c => C[c].sol && !S.quartierEn(m, c) && (!TYPES[type].cote || C[c].cote));

// tout quartier s'ouvre à une étape, au plus tard la dernière ; les seuils et les primes montent
for (const t of Object.keys(TYPES)) assert.ok(S.stadeDe(t) >= 1 && S.stadeDe(t) <= 7);
for (let i = 1; i < 7; i++) for (const k of ['pop', 'prime', 'niveau']) assert.ok(S.STADES[i][k] >= S.STADES[i - 1][k], k);
assert.deepEqual([S.STADES[0], S.STADES[6]].map(s => [s.centre.logement, s.centre.emplois]), [[1200, 900], [6000, 4500]]);

{ // le hameau : un campus attend, une centrale non ; le centre apporte son rang
  const m = monde({ stades: true }), j = m.iles[0], q = j.quartiers[0]; j.tresor = 1e6;
  assert.match(S.peutConstruire(m, j, 'campus', place(m, 'campus')), /Bourg : 3.000 habitants/); assert.equal(S.construire(m, j, 'energie', place(m, 'energie')), '');
  assert.equal(S.valeurs(q).logement, 1200); assert.match(S.peutPoserArret(m, j, q.c, 'tram'), /Petite ville/);
  const e = j.quartiers[1]; e.etat = 'actif'; assert.match(S.ameliorer(m, j, e.c), /Bourg/);
  // les habitants arrivent : une étape par mois, la prime, l'annonce
  j.pop = 7000; const avant = j.tresor; m.evenements = []; S.avancer(m);
  assert.equal(j.stade, 2); assert.equal(j.finances.prime, 5000); assert.ok(m.evenements.some(x => x.type === 'stade' && x.ile === 0 && x.stade === 2)); assert.ok(j.tresor > avant - 5000);
  j.pop = 7000; S.avancer(m); assert.equal(j.stade, 3); assert.equal(q.niveau, 2); assert.equal(S.valeurs(q).emplois, 1700); assert.equal(S.peutConstruire(m, j, 'campus', place(m, 'campus')), '');
  j.pop = 100; S.avancer(m); assert.equal(j.stade, 3, 'jamais de retour en arrière'); assert.equal(j.finances.prime, 0);
  assert.equal(S.charger(S.sauver(m), carte, { stades: true }).iles[0].stade, 3, 'la sauvegarde garde l’étape');
}
{ // sans l'option : comme avant ; puis cette partie adopte les étapes sans rien perdre
  const m = monde(), j = m.iles[0]; j.tresor = 1e6; assert.equal(j.stade, undefined); assert.equal(S.valeurs(j.quartiers[0]).logement, 800);
  assert.equal(S.construire(m, j, 'hopital', place(m, 'hopital')), ''); const s = S.sauver(m), n = S.charger(s, carte, { stades: true });
  assert.equal(n.iles[0].stade, 4, 'un hôpital bâti : petite ville'); assert.equal(n.iles[1].stade, 1); assert.equal(n.iles[0].tresor, j.tresor); assert.equal(S.charger(s, carte).iles[0].stade, undefined);
  assert.equal(S.charger(S.sauver(monde({ stades: false })), carte, { stades: true }).iles[0].stade, undefined, 'une partie libre le reste');
}
{ // les IA montent les étapes, sans faillite
  const m = S.creerMonde(carte, null, 1, { stades: true, militaire: true }), vu = m.iles.map(() => [0]); const t0 = Date.now();
  for (let k = 0; k < MOIS; k++) { S.avancer(m); for (const i of m.iles) vu[i.id][i.stade - 1] ??= m.mois; }
  for (const i of m.iles) console.log(`${i.nom} (${i.dirigeant.cle}) ${i.pop} hab. ☺${Math.round(i.bonheur)} ${Math.round(i.tresor)} € étapes ${vu[i.id].join(' ')} · base ${i.quartiers.some(q => q.type === 'militaire')}`);
  console.log(`${Math.round(m.iles.reduce((s, i) => s + i.pop, 0) / 12)} hab. en moyenne, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  assert.ok(!m.iles.some(i => i.faillite), 'aucune faillite');
  if (MOIS >= 120) { assert.ok(m.iles.every(i => i.stade >= 4), 'toutes au moins petites villes'); assert.ok(m.iles.some(i => i.stade === 7), 'une métropole en dix ans'); }
}
console.log('OK étapes');
