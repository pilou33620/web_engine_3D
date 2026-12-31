// La ville à ses heures (l'école le matin), les accidents et leurs radars, les messages des habitants.   node tests/ville/heures.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Acc from '../../src/ville/accidents.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Une rue toute droite dans l'île 0 : des logements d'un côté, des emplois au bout. */
function ville(pop = 12000) {
  const m = S.creerMonde(carte, 0, 3, { vie: true, catastrophes: 'aucune' }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], L = [];
  for (let k = 0; k < file.length && L.length < 60; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); L.push(n); }
  j.tresor = 1e6; j.quartiers.length = 1; ['commerce', 'residentiel', 'residentiel', 'industrie', 'residentiel', 'residentiel', 'commerce', 'residentiel', 'energie', 'energie', 'energie', 'aqueduc', 'aqueduc'].forEach((type, k) => j.quartiers.push({ type, c: L[k * 4 + 3], niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0 }));
  j.routes = L.filter(c => !j.quartiers.some(q => q.c === c)); j.pop = pop; m.meteo = 'clair'; maj(m, j); return { m, j };
}
const maj = (m, j) => { S.changer(m); S.calculer(m, j); }, somme = (j, k) => [...j._t.rues.flux.values()].reduce((s, f) => s + f[k] * f.cap, 0);
{ // l'école : loin, les parents prennent la voiture à 8 h et à 16 h ; une par quartier, on y va à pied
  const { m, j } = ville(), R = j.quartiers.filter(q => q.type === 'residentiel'); assert.equal(somme(j, 'e'), 0, 'sans école, personne n’y va');
  R[0].specs = ['ecole']; maj(m, j); const une = somme(j, 'e'), [c, f] = [...j._t.rues.flux].sort((a, b) => b[1].e - a[1].e)[0]; assert.ok(une > 0 && S.partEcole(f) > 0.02, `${S.partEcole(f)}`);
  const sans = { ...f, e: 0 }; assert.ok(S.remplie(f, 8) > S.remplie(sans, 8) && S.remplie(f, 16) > S.remplie(sans, 16)); assert.equal(S.remplie(f, 12), S.remplie(sans, 12), 'à midi, rien'); assert.ok(c != null);
  for (const q of R) q.specs = ['ecole']; maj(m, j); assert.ok(somme(j, 'e') < une / 3, 'chacun son école : à pied (il ne reste que le centre)');
}
{ // les accidents : seulement là où c'est plein ; une voie bloquée, un mois ; le radar les évite
  const { m, j } = ville(40000), D = S.dangers(m, j), x = D[0]; assert.ok(x.risque > 0, 'une rue dangereuse'); assert.ok(D.every(d => j._t.rues.flux.get(d.c).part > S.ACCIDENTS.plein)); m.meteo = 'pluie'; assert.ok(S.risqueAccident(m, j, x.c) > x.risque, 'la pluie'); m.meteo = 'clair';
  const or = j.tresor, frais = j._t.entretien; assert.equal(S.poserRadar(m, j, x.c), ''); assert.equal(j.tresor, or - S.RADAR.cout); assert.ok(j._t.entretien > frais); assert.equal(S.poserRadar(m, j, x.c), 'Déjà un radar'); assert.ok(S.risqueAccident(m, j, x.c) < x.risque / 3); assert.deepEqual(S.charger(S.sauver(m), carte).iles[0].radars, [x.c]);
  assert.equal(S.retirerRadar(m, j, x.c), ''); assert.equal(S.risqueAccident(m, j, x.c), x.risque); assert.match(S.refusRadar(j, j.quartiers[0].c), /route/);
  const n = (k) => { let s = 0; for (let i = 0; i < 300; i++) { m.evenements = []; Acc.mois(m, () => {}); s += (j.accidents || []).length; assert.ok(m.evenements.every(e => e.type === 'collision')); } return s; }, avant = n(); for (const d of D) S.poserRadar(m, j, d.c); const apres = n(); assert.ok(avant > 10 && apres < avant / 2, `accidents : ${avant} → ${apres} avec des radars`);
  j.accidents = []; maj(m, j); const cap = j._t.rues.flux.get(x.c).cap; j.accidents = [x.c]; maj(m, j); assert.ok(j._t.rues.flux.get(x.c).cap < cap * 0.6, 'une voie de moins');
  const vus = {}, M = S.messages(m, j, vus); assert.ok(M.length && M.length <= 3 && M[0].id === 'accident' && M[0].c === x.c && !/[{}]|undefined/.test(M.map(k => k.texte + k.qui).join('')), JSON.stringify(M)); assert.ok(M.some(k => k.bon) && M.every(k => k.h >= 0 && k.h < 24)); assert.ok(!S.messages(m, j, vus).some(k => k.id === 'accident'), 'pas deux fois la même chose');
}
assert.deepEqual(S.messages({ vie: false, mois: 1 }, { id: 0 }), []);
console.log('OK école, accidents, radars, messages');
