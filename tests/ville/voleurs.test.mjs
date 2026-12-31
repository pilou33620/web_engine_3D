// Les voleurs : un cambriolage le mois où la délinquance est haute, arrêté si un commissariat est proche ; ses suites tombent le mois d'après.   node tests/ville/voleurs.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Vlr from '../../src/ville/voleurs.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const m = S.creerMonde(carte, 0, 3, { vie: true, catastrophes: 'aucune' }), j = m.iles[0], c0 = j.quartiers[0].c, libres = carte.iles[0].cases.filter(c => C[c].sol && !S.quartierEn(m, c)).sort((a, b) => S.dist(C[a], C[c0]) - S.dist(C[b], C[c0]) || a - b);
const Q = (type, c, x = {}) => { const q = { type, c, niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0, ...x }; j.quartiers.push(q); return q; }, pres = libres.find(c => S.dist(C[c], C[libres[0]]) === 3), loin = libres.at(-1), victime = Q('commerce', libres[0], { delits: 60 });
assert.ok(S.dist(C[loin], C[victime.c]) > 8); S.changer(m); S.calculer(m, j);
assert.deepEqual(S.policePour(m, j, victime.c), { de: null, chance: 0 }, 'sans police, jamais'); const poste = Q('securite', loin); assert.equal(S.policePour(m, j, victime.c).chance, 0, 'trop loin'); poste.c = pres;
S.changer(m); S.calculer(m, j); assert.deepEqual(S.policePour(m, j, victime.c), { de: null, chance: 0 }, 'sans route, elle ne part pas'); { const vus = new Map([[c0, null]]), file = [c0]; for (const c of file) for (const n of C[c].v) if (!vus.has(n) && (n === pres || (C[n].sol && !S.quartierEn(m, n)))) { vus.set(n, c); file.push(n); } for (let c = vus.get(pres); c !== c0; c = vus.get(c)) j.routes.push(c); } S.changer(m); S.calculer(m, j);
const p = S.policePour(m, j, victime.c); assert.ok(p.de === pres && p.chance > 0.6, `${p.chance}`);
{ poste.enneige = true; assert.ok(S.policePour(m, j, victime.c).chance < p.chance, 'la neige'); delete poste.enneige; j.budget = { ...j.budget, securite: 0.5 }; assert.ok(S.policePour(m, j, victime.c).chance < p.chance, 'le budget'); delete j.budget.securite; j.lois = ['police_proximite']; assert.ok(S.policePour(m, j, victime.c).chance > p.chance); j.lois = ['couvre_feu']; const r = S.risqueVol(j, victime); j.lois = []; assert.ok(r > 0 && r < S.risqueVol(j, victime) / 2, 'le couvre-feu'); }
assert.equal(S.risqueVol(j, { ...victime, delits: 10 }), 0); assert.equal(S.risqueVol(j, { ...victime, etat: 'ruine' }), 0);
{ // un vol se prépare, rien n'est dit ; le mois d'après seulement, ses suites (une seule fois)
  const notes = [], jouer = () => Vlr.mois(m, (t, g, i) => i === 0 && notes.push([t, g])); m.iles.length = 1; let arretes = 0, fuites = 0;
  for (let k = 0; k < 900; k++) { victime.delits = 60; const avant = j.casses?.[0]; notes.length = 0; delete j.humeurs; jouer(); assert.ok(!j.casses || j.casses.length === 1); assert.equal(notes.length, avant ? 1 : 0); assert.equal(j.casseHier, avant); if (!avant) continue; if (avant.arrete) { arretes++; assert.ok(victime.delits < 60 && notes[0][1] === 'bon' && !j.humeurs); } else { fuites++; assert.ok(victime.delits > 60 && notes[0][1] === 'mal' && j.humeurs[0].x < 0); } assert.ok(!/undefined|null/.test(notes[0][0]), notes[0][0]); }
  assert.ok(arretes > fuites && fuites > 0, `${arretes} arrêtés, ${fuites} échappés`); j.casses = [{ c: victime.c, de: null, arrete: false }]; j.quartiers.splice(j.quartiers.indexOf(victime), 1); notes.length = 0; jouer(); assert.equal(notes.length, 0, 'quartier démoli : rien'); assert.ok(!j.casseHier);
}
{ // les vols d'avion gardent leurs lignes, la sauvegarde garde le cambriolage, et les habitants en parlent
  j.quartiers.push(victime); j.casses = [{ c: victime.c, de: pres, arrete: true }]; const s = S.charger(S.sauver(m), carte).iles[0]; assert.deepEqual(s.casses, j.casses); j.casseHier = { c: victime.c, de: null, arrete: false }; S.calculer(m, j); assert.ok(S.messages(m, j, {}).some(x => x.id === 'vol' && x.c === victime.c)); j.casseHier.arrete = true; assert.ok(!S.messages(m, j, {}).some(x => x.id === 'vol'));
}
console.log('OK voleurs');
