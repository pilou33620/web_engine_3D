// Le gros orage : les rues inondées, la boue à nettoyer, les citernes et les bassins ; les arbres qui grandissent.   node tests/ville/pluie.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Plu from '../../src/ville/pluie.js';
import * as Arb from '../../src/ville/arbres.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, P = S.PLUIE;
/** Une ville posée à la main autour du centre de l'île 0, seule au monde. */
function ville(types, catastrophes = 'normales') {
  const m = S.creerMonde(carte, 0, 3, { catastrophes, vie: true }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6; j.quartiers.length = 1; m.iles.length = 1;
  for (let k = 0; k < file.length && libres.length < 90; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  types.forEach((type, k) => j.quartiers.push({ type, c: libres[k * 2], niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 })); j.routes = libres.slice(0, 40).filter(c => !j.quartiers.some(q => q.c === c)); j.pop = 4000; m.meteo = 'clair'; S.changer(m); S.calculer(m, j); return { m, j, libres };
}
const dits = [], N = (t, g) => dits.push(`${g} ${t}`), passer = (m) => { m.evenements = []; m.meteo = 'clair'; Plu.mois(m, N); S.changer(m); S.calculer(m, m.iles[0]); }, orage = (m) => { m.alertes = [{ type: 'orage', mois: m.mois, iles: [0] }]; m.evenements = []; m.meteo = 'clair'; Plu.mois(m, N); S.changer(m); S.calculer(m, m.iles[0]); };
P.chance = P.chance.map(() => 0); // (seulement les orages de ce test ; remis plus bas)
{ // un mois sous l'eau, puis la boue : les équipes dans l'ordre choisi, une équipe payée finit plus vite
  const { m, j } = ville(['residentiel', 'commerce', 'residentiel', 'hopital', 'residentiel', 'industrie', 'commerce', 'residentiel', 'aqueduc']); let k = 0; do { for (const q of j.quartiers) { delete q.boue; delete q.degats; } orage(m); } while (j.quartiers.filter(q => q.boue).length < 3 && k++ < 80);
  const B = j.quartiers.filter(q => q.boue); assert.ok(B.length >= 3 && B.every(q => q.trempe && q.boue === P.boue && q.type !== 'aqueduc' && q.type !== 'centre')); assert.equal(m.meteo, 'orage'); assert.match(dits.at(-1), /^mal ⛈️/); assert.equal(m.evenements.filter(e => e.type === 'rueinondee').length, B.length);
  assert.ok(j.quartiers.every(q => q.etat === 'actif'), 'des dégâts, jamais une ruine'); assert.equal(S.nettoyerBoue(m, j, B[0].c), 'Il faut d’abord que l’eau s’en aille'); const mouille = j._t.V.get(B[0]).impots;
  passer(m); assert.ok(B.every(q => !q.trempe && q.boue === 3)); assert.ok(j._t.V.get(B[0]).impots > mouille, 'de la boue : moins grave que de l’eau'); assert.equal(S.equipesBoue(j), 1);
  assert.equal(S.reglerNettoyage(m, j, 'logements'), ''); const L = S.quartiersSales(m, j), dernier = L.at(-1), or = j.tresor; assert.equal(S.nettoyerBoue(m, j, dernier.c), ''); assert.equal(j.tresor, or - P.equipe); assert.equal(S.nettoyerBoue(m, j, dernier.c), 'Ce sera propre le mois prochain');
  passer(m); assert.ok(!dernier.boue, 'payée : propre tout de suite'); assert.equal(L[0].boue, 1, 'l’équipe est passée'); assert.equal(L[1].boue, 2, 'ailleurs, on se débrouille'); assert.ok(S.charger(S.sauver({ ...m, carte: undefined }), { ...carte, iles: carte.iles.slice(0, 1) }).iles[0].quartiers.some(q => q.boue), 'gardé par la sauvegarde');
  passer(m); passer(m); assert.ok(j.quartiers.every(q => !q.boue), 'tout finit par être propre');
}
{ // une citerne, un bassin, des égouts entretenus : moins de risque ; l'eau gardée aide pendant la sécheresse
  const { m, j } = ville(['residentiel', 'bassin', 'commerce']), [, a, b, c] = j.quartiers, r = () => S.risqueOrage(m, j, a), eau = () => j.bilan.eau.prod; assert.equal(S.risqueOrage(m, j, b), 0); assert.equal(S.bassinDe(m, j, a.c), b); const r0 = r(); b.niveau = 3; assert.ok(r() < r0); b.niveau = 1;
  const or = j.tresor; assert.equal(S.poserCiterne(m, j, a.c), ''); assert.equal(j.tresor, or - P.citerne.cout); assert.ok(r() < r0 - 0.1); assert.equal(S.poserCiterne(m, j, a.c), 'Déjà là'); const r1 = S.risqueOrage(m, j, c); assert.equal(S.curerEgouts(m, j), ''); assert.ok(S.risqueOrage(m, j, c) < r1); assert.equal(S.curerEgouts(m, j), 'Déjà faits');
  m.mois += P.curage.mois; assert.equal(S.risqueOrage(m, j, c), r1, 'un an plus tard, à refaire'); assert.equal(S.reservePluie(j), P.citerne.eau + P.bassin.eau);
  j.secheresse = m.mois + 3; S.calculer(m, j); const sec = eau(); delete j.secheresse; m.meteo = 'pluie'; Plu.mois(m, N); m.meteo = 'pluie'; Plu.mois(m, N); assert.equal(j.pluie, 1); j.secheresse = m.mois + 3; S.calculer(m, j); assert.ok(eau() - sec >= P.bassin.eau, `${eau() - sec} 💧`); for (let k = 0; k < 3; k++) passer(m); S.calculer(m, j); assert.ok(eau() - sec < 1, 'trois mois, puis vides');
}
{ // sans catastrophes, jamais ; annoncé une fois sur deux, toujours avec le satellite
  const { m, j } = ville(['residentiel'], 'aucune'); orage(m); assert.equal(m.evenements.length, 0); assert.equal(m.alertes.length, 0);
  P.chance = P.chance.map(() => 1); m.catastrophes = 'normales'; const compte = () => { let a = 0; for (let k = 0; k < 40; k++) { m.alertes = []; m.evenements = []; m.meteo = 'clair'; Plu.mois(m, N); if (m.alertes.length) { a++; assert.ok(!m.evenements.some(e => e.type === 'orage')); assert.ok(S.alerteOrage(m, j)); } else assert.ok(m.evenements.some(e => e.type === 'orage')); } return a; };
  const n = compte(); assert.ok(n > 8 && n < 32, `${n} sur 40`); j.espace = { orbite: { meteo: m.mois + 99 } }; assert.equal(compte(), 40);
}
{ // les arbres : petits, puis grands ; de l'ombre et des visiteurs
  const { m, j } = ville(['residentiel', 'reserve', 'commerce']), [, a, b] = j.quartiers; S.calculer(m, j); const v0 = S.valeurs(b, j).attrait, c0 = a._chaud; for (let k = 0; k < 360; k++) Arb.mois(m, j, N); assert.equal(S.tailleArbres(b), 1); assert.match(dits.at(-1), /^bon 🌳 Réserve/); S.calculer(m, j); assert.ok(S.valeurs(b, j).attrait > v0 * 1.3); assert.ok(a._chaud <= Math.max(0, c0 - 1), `${c0} → ${a._chaud}`); a.etat = 'ruine'; Arb.mois(m, j, N); assert.equal(S.tailleArbres(a), 0);
}
P.chance = [0, 0, 0.05, 0.09, 0.09, 0.14, 0.16, 0.16, 0.12, 0.09, 0.05, 0];
{ // les îles voisines aussi se protègent
  const m = S.creerMonde(carte, 0, 11, { catastrophes: 'frequentes', vie: true, stades: true }), vus = {}, plus = (k) => { vus[k] = (vus[k] || 0) + 1; }; for (let k = 0; k < 90; k++) { S.avancer(m); for (const e of m.evenements) if (['orage', 'rueinondee', 'nettoye'].includes(e.type)) plus(e.type); for (const i of m.iles) if (i.ia && i.curage === m.mois + P.curage.mois) plus('égouts'); }
  for (const i of m.iles) if (i.ia) for (const q of i.quartiers) { if (q.citerne) plus('citerne'); if (q.type === 'bassin') plus('bassin'); }
  console.log(`   (îles voisines, ${m.mois} mois : ${Object.entries(vus).map(x => x.join(' ')).join(', ')})`); for (const k of ['orage', 'rueinondee', 'nettoye', 'égouts', 'citerne', 'bassin']) assert.ok(vus[k], k);
}
console.log('✓ gros orages, boue, citernes et bassins, arbres qui grandissent');
