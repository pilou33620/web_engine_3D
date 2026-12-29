// La tempête qu'on voit venir, les champs inondables, les réserves de secours et l'usine qui veut partir.   node tests/ville/prevoir.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as G from '../../src/ville/gestion.js';
import * as Tem from '../../src/ville/tempete.js';
import * as Ino from '../../src/ville/inondables.js';
import * as Viv from '../../src/ville/vivres.js';
import * as Dep from '../../src/ville/depart.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Une ville posée à la main, de proche en proche, autour du centre de l'île id. ou : les cases permises. */
function ville(types, id = 0, ou = () => true, m = S.creerMonde(carte, id, 3, { catastrophes: 'aucune', vie: true })) {
  const j = m.iles[id], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6; j.quartiers.length = 1;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === id && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  const L = libres.filter(ou); types.forEach((t, k) => { const [type, plus] = [].concat(t); j.quartiers.push({ type, c: L[k], niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0, ...plus }); });
  j.routes = libres.filter(c => !j.quartiers.some(q => q.c === c)); j.pop = 9000; m._occ = null; m.mois = 6; m.meteo = 'clair'; S.calculer(m, j); return { m, j, q: (t) => j.quartiers.find(q => q.type === t) };
}
const maj = (m, j) => { S.changer(m); S.calculer(m, j); }, dits = [], N = (t, g) => dits.push(`${g} ${t}`);
{ // la tempête : trois préparatifs au plus, seulement une fois annoncée ; chacun évite son malheur, et le mois de la tempête aucun bateau ne passe
  const V = () => ville(['residentiel', 'port', 'campus', 'energie', 'tourisme'].map(t => (t === 'port' ? [t, { bateaux: 6 }] : t))), { m, j, q } = V(); assert.match(S.preparerTempete(m, j, 'ecoles', true), /annoncée/); m.alertes = [{ type: 'tempete', mois: m.mois + 1, iles: [0] }];
  assert.deepEqual(S.preparatifs(m, j), ['bateaux', 'ecoles', 'centrales'], 'aucun ferry : rien à arrêter'); m.ferries.push('0|1'); assert.deepEqual(S.preparatifs(m, j), ['bateaux', 'ferries', 'ecoles', 'centrales']); const t = j.tresor; for (const id of ['bateaux', 'centrales', 'ferries']) assert.equal(S.preparerTempete(m, j, id, true), ''); assert.equal(j.tresor, t - Tem.TEMPETE.renfort); assert.match(S.preparerTempete(m, j, 'ecoles', true), /3 préparatifs/);
  assert.equal(S.preparerTempete(m, j, 'centrales', false), ''); assert.equal(j.tresor, t, 'on change d’avis : remboursé'); assert.equal(S.preparerTempete(m, j, 'centrales', true), ''); assert.ok(Tem.abrite(j, q('port')) && !Tem.abrite(j, q('campus')));
  const elec = j.bilan.elec.prod, b = j.bonheur, pop = j.pop; Tem.frapper(m, j, N); maj(m, j); assert.ok(S.portsFermes(j) && !S.ferry(m, 0, 1)); assert.equal(j.bilan.elec.prod, elec); assert.equal(q('port').bateaux, 6); assert.equal(j.pop, pop); assert.equal(j.bonheur, b - Tem.TEMPETE.enfants); assert.match(dits.at(-1), /enfants blessés/); assert.ok(!j.abri);
  Tem.passer(m, N); maj(m, j); assert.ok(!j.tempete && !S.portsFermes(j));
  const w = V(); w.m.ferries.push('0|1'); Tem.frapper(w.m, w.j, N); maj(w.m, w.j); assert.equal(w.q('port').bateaux, 3); assert.ok(w.j.bilan.elec.prod < elec * 0.7 && w.j.pop < pop && w.j.bonheur < b - 7, `${w.j.bonheur}`); assert.match(dits.at(-1), /3 bateaux coulés.*ferry.*enfants.*lignes/);
}
{ // par la vraie météo : l'alerte arrive à son mois, la tempête bloque la mer ce mois-là seulement ; sans la vie des quartiers, rien ne change
  const { m, j } = ville(['residentiel', 'port', 'energie']); m.catastrophes = 'normales'; m.alertes = [{ type: 'tempete', mois: m.mois + 1, iles: [0] }]; S.avancer(m); assert.ok(j.tempete && S.coupee(m, j)); m.alertes = []; S.avancer(m); assert.ok(!j.tempete || m.meteo === 'tempete');
  const s = S.creerMonde(carte, 0, 3, { catastrophes: 'normales' }); s.alertes = [{ type: 'tempete', mois: s.mois + 1, iles: [0] }]; S.avancer(s); assert.ok(!s.iles[0].tempete);
}
const rive = C.find(c => c.sol && c.bordFleuve && c.ile != null).ile;
{ // le champ inondable : au bord du fleuve ; il boit la crue pour deux quartiers, les fermiers sont payés, puis la terre donne plus
  const { m, j, q } = ville(['agricole', 'residentiel', 'commerce', 'energie', 'energie', 'aqueduc'], rive, c => C[c].bordFleuve), f = q('agricole'); assert.match(S.inonder(m, j, q('commerce').c, true), /agricole/); const t = j.tresor; assert.equal(S.inonder(m, j, f.c, true), ''); assert.equal(j.tresor, t - Ino.INONDABLE.cout);
  const pres = S.sauvesCrue(m, j, f), bus = new Map(); assert.ok(pres.length); const dit = (x) => Ino.absorber(m, j, x, bus); assert.equal(dit(pres[0]), f); if (pres[1]) assert.equal(dit(pres[1]), f); assert.equal(dit(pres[0]), pres[1] ? null : f, 'deux quartiers par champ'); const avant = j.bilan.alimentation.prod; assert.equal(f.noye, 3); maj(m, j); assert.ok(j.bilan.alimentation.prod < avant);
  const u = j.tresor; Ino.dedommager(m, j, bus, N); assert.equal(j.tresor, u - Ino.INONDABLE.dedommage * f.niveau); assert.match(dits.at(-1), /^bon .*au sec/); for (let k = 0; k < 3; k++) Ino.mois(m, j, N); assert.ok(!f.noye && f.limon === m.mois + 12); maj(m, j); assert.ok(j.bilan.alimentation.prod > avant * 1.2); m.mois += 12; Ino.mois(m, j, N); assert.ok(!f.limon);
  f.noye = 3; j.tresor = 0; Ino.dedommager(m, j, new Map([[f, 1]]), N); assert.match(dits.at(-1), /furieux/); assert.ok(j.humeurs.some(h => h.x < 0));
}
{ // par la vraie crue : jamais un quartier noyé tant que les champs peuvent boire
  let bu = 0; for (let k = 1; k < 30; k++) { const { m, j } = ville([['agricole', { inondable: true }], 'residentiel', 'commerce'], rive, c => C[c].bordFleuve), D = j.quartiers[1]; m.alea = k * 7919; m.catastrophes = 'normales'; m.alertes = [{ type: 'crue', mois: 0, iles: [rive] }]; let n = k; G.evenements(m, () => (n = (n * 16807) % 2147483647) / 2147483647, () => {}); assert.ok(j.quartiers.slice(2).every(q => Ino.proteges(m, j, D).includes(q) ? q.etat === 'actif' && !q.degats : true)); if (D.noye) bu++; } assert.ok(bu > 5, `${bu}`);
}
{ // les réserves : l'entrepôt se remplit au prix du marché, nourrit la ville coupée ; vide, tout se paie le double et le bonheur baisse
  const { m, j } = ville(['residentiel', 'agricole', 'port', 'thermique', 'entrepot']); assert.equal(S.capaciteReserve(j, 'nourriture'), 120); let t = j.tresor; const du = Viv.frais(j); assert.ok(du > 0); Viv.mois(m, j, false, N); assert.equal(t - j.tresor, du); for (let k = 0; k < 4; k++) Viv.mois(m, j, false, N); assert.equal(S.reserveDe(j, 'nourriture'), 120); assert.equal(S.reserveDe(j, 'carburant'), 60); assert.equal(Viv.frais(j), 0);
  const mois = S.tenirReserve(j, 'nourriture'); assert.ok(mois > 2, `${mois}`); t = j.tresor; Viv.mois(m, j, true, N); assert.equal(j.tresor, t); assert.ok(!j.privations && S.reserveDe(j, 'nourriture') < 120); assert.match(dits.at(-1), /^bon /);
  j.pop = 2500; j.quartiers.push(...['commerce', 'aqueduc', 'dechets', 'parc', 'solaire', 'solaire'].map(type => ({ type, c: j.routes.pop(), niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0 }))); m._occ = null; maj(m, j); const b = S.attendu(m, j).bonheur, w = S.valeurs(j.quartiers[4], j).prod.elec; j.reserves = {}; Viv.mois(m, j, true, N); assert.ok(j.tresor < t); assert.equal(j.privations.nourriture, 1); assert.match(dits.at(-1), /double/); maj(m, j); assert.ok(S.attendu(m, j).bonheur < b - 8, `${b} ${S.attendu(m, j).bonheur}`); assert.ok(S.valeurs(j.quartiers[4], j).prod.elec < w);
  assert.equal(S.reglerReserve(m, j, 'nourriture', 0.5), ''); for (let k = 0; k < 9; k++) Viv.mois(m, j, false, N); assert.equal(S.reserveDe(j, 'nourriture'), 60); assert.ok(!j.privations); assert.match(S.reglerReserve(m, j, 'bois', 1), /Inconnu/);
}
{ // l'usine qui veut partir : mal traitée, elle s'agace, puis choisit l'île la plus douce ; un rabais ou des travaux la retiennent, sinon ses emplois traversent la mer
  const monde = () => { const v = ville(['residentiel', 'industrie', 'energie', 'energie', 'energie', 'aqueduc', 'dechets', 'commerce']); ville(['residentiel', 'industrie', 'energie', 'energie', 'energie', 'aqueduc', 'dechets', 'commerce'], 1, undefined, v.m); v.j.taux = 14; v.m.iles[1].taux = 6; v.j.prochainDepart = 0; maj(v.m, v.j); v.u = v.q('industrie'); for (let k = 0; k < 40 && !v.j.depart; k++) Dep.mois(v.m, v.j, () => 0, N); return v; };
  let { m, j, u } = monde(); assert.ok(j.depart && j.depart.c === u.c && j.depart.vers === 1, JSON.stringify(j.depart)); assert.equal(j.depart.raisons[0], 'impots'); assert.ok(j.depart.emplois > 100);
  const imp = S.valeurs(u, j).impots; assert.equal(S.repondreDepart(m, j, 'rabais'), ''); assert.ok(!j.depart && S.valeurs(u, j).impots < imp); assert.ok(!Dep.plaintes(j, u).impots); for (let k = 0; k < 60; k++) Dep.mois(m, j, () => 1, N); assert.ok(!u.rabais);
  ({ m, j, u } = monde()); u.age = 400; const biens = S.valeurs(u, j).prod.biens; assert.equal(S.repondreDepart(m, j, 'moderniser'), ''); assert.ok(u.etat === 'chantier' && u.age === 0 && S.valeurs(u, j).prod.biens > biens);
  ({ m, j, u } = monde()); const n = j.depart.emplois, h = m.iles[1].quartiers.find(q => q.type === 'industrie'), e = S.valeurs(h, m.iles[1]).emplois; m.mois = j.depart.fin; Dep.mois(m, j, () => 0, N); assert.ok(u.etat === 'friche' && u.partie && h.accueil === n); assert.equal(S.valeurs(h, m.iles[1]).emplois, e + n); assert.match(dits.at(-1), /Sans réponse/);
  for (let k = 0; k < 6; k++) S.avancer(m); assert.equal(u.etat === 'actif', false, 'ses murs ne se remplissent pas tout seuls'); assert.deepEqual(S.conditions(j, u), [], 'rien à réunir pour la rouvrir'); j.tresor = 1e6; assert.equal(S.transformer(m, j, u.c, 'lofts'), ''); assert.ok(!u.partie);
}
{ // les îles voisines aussi : en quelques années, elles se préparent, bâtissent des réserves et retiennent ou perdent des usines
  const m = S.creerMonde(carte, 0, 11, { catastrophes: 'frequentes', vie: true }), vus = new Set(); for (let k = 0; k < 170 && vus.size < 4; k++) { S.avancer(m); for (const i of m.iles) if (i.ia) { if (i.quartiers.some(q => q.type === 'entrepot')) vus.add('entrepot'); if (i.quartiers.some(q => q.inondable)) vus.add('champ'); if (i.tempete?.L.length) vus.add('tempete'); if (i.quartiers.some(q => q.rabais || q.moderne || q.partie || q.accueil)) vus.add('usine'); } }
  console.log(`   (îles voisines, ${m.mois} mois : ${[...vus].join(', ')})`); for (const x of ['entrepot', 'champ', 'tempete', 'usine']) assert.ok(vus.has(x), x);
}
console.log('✓ tempête, champs inondables, réserves, usine qui veut partir');
