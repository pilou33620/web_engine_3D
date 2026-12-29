// La foudre et les paratonnerres, les pistes cyclables, et l'effet d'un quartier avant de le bâtir.   node tests/ville/foudre.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Fou from '../../src/ville/foudre.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Une ville posée à la main autour du centre de l'île 0, les autres cases proches en rues. */
function ville(types, catastrophes = 'normales') {
  const m = S.creerMonde(carte, 0, 3, { catastrophes, vie: true }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6; j.quartiers.length = 1;
  for (let k = 0; k < file.length && libres.length < 90; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  types.forEach((type, k) => j.quartiers.push({ type, c: libres[k * 2], niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0 })); j.routes = libres.slice(0, 18).filter(c => !j.quartiers.some(q => q.c === c)); j.pop = 4000; m.meteo = 'clair'; S.changer(m); S.calculer(m, j); return { m, j, libres, q: (t) => j.quartiers.find(q => q.type === t) };
}
const maj = (m, j) => { S.changer(m); S.calculer(m, j); }, dits = [], N = (t, g) => dits.push(`${g} ${t}`), orage = (m) => { m.evenements = []; m.meteo = 'orage'; for (let k = 0; k < 60 && !m.evenements.some(e => e.ile === 0); k++) Fou.mois(m, N); return m.evenements.find(e => e.ile === 0); };
{ // un quartier touché est endommagé et se répare ; sous un paratonnerre, rien ; hors orage ou sans catastrophes, jamais
  let { m, j } = ville(['residentiel', 'commerce']); m.iles.length = 1; for (let k = 0; k < 50; k++) Fou.mois(m, N); assert.equal(m.evenements.length, 0, 'pas d’orage, pas de foudre');
  const e = orage(m), q = j.quartiers.find(q => q.c === e.c); assert.equal(e.type, 'foudre'); assert.ok(q.degats > 0 && q.etat === 'actif', 'des dégâts, jamais une ruine'); assert.match(dits.at(-1), /^mal Foudre : dégâts/); assert.equal(S.reparer(m, j, q.c), '');
  const p = S.meilleurParatonnerre(m, j), or = j.tresor, frais = j._t.entretien; assert.ok(p.quartiers >= 2); assert.equal(S.poserParatonnerre(m, j, p.c), ''); assert.equal(j.tresor, or - S.FOUDRE.cout); assert.ok(Math.abs(j._t.entretien - frais - S.FOUDRE.entretien) < 1e-9);
  assert.equal(S.poserParatonnerre(m, j, p.c), 'Déjà là'); assert.deepEqual(S.protectionFoudre(m, j), { quartiers: 2, abrites: 2, lignes: 0, lignesAbritees: 0 }); assert.equal(S.meilleurParatonnerre(m, j), null, 'tout est à l’abri');
  const f = orage(m); assert.ok(f.abri && f.c === p.c, 'l’éclair tombe sur le paratonnerre'); assert.ok(j.quartiers.every(q => !q.degats)); assert.match(dits.at(-1), /^bon/);
  j.quartiers.find(q => q.c === p.c).etat = 'ruine'; assert.equal(S.abriFoudre(m, j, p.c), undefined, 'en ruine, il ne protège plus');
  ({ m, j } = ville(['residentiel', 'commerce'], 'aucune')); assert.equal(orage(m), undefined, 'catastrophes coupées');
}
{ // la ligne d'une centrale : coupée un mois, ou sauvée
  const { m, j, libres, q } = ville(['energie']); m.iles.length = 1; const loin = libres.filter(c => !S.peutConstruire(m, j, 'thermique', c) && S.dist(C[c], C[q('energie').c]) >= 4)[0]; assert.equal(S.construire(m, j, 'thermique', loin), ''); const t = q('thermique'); t.etat = 'actif'; maj(m, j); assert.ok(t.ligne?.length >= 2); const elec = j.bilan.elec.prod; assert.ok(elec > 0);
  let e; for (let k = 0; k < 40 && !e?.ligne; k++) { for (const x of j.quartiers) delete x.degats; e = orage(m); } assert.ok(e.ligne && t.ligne.includes(e.c) && t.foudroye); maj(m, j); assert.ok(j.bilan.elec.prod < elec / 2, 'plus de courant'); assert.ok(S.charger(S.sauver(m), carte).iles[0].quartiers.some(q => q.foudroye), 'gardé par la sauvegarde');
  m.meteo = 'clair'; Fou.mois(m, N); assert.ok(!t.foudroye); maj(m, j); assert.equal(j.bilan.elec.prod, elec, 'le mois d’après, le courant revient');
}
{ // les pistes : moins de bouchons quand elles relient des logements à des emplois, un air plus propre à côté ; retirées, tout redevient comme avant
  const { m, j } = ville(['residentiel', 'commerce', 'residentiel', 'industrie', 'commerce', 'energie', 'fusion', 'aqueduc']), t0 = j._t, air = new Map(j.quartiers.map(q => [q.c, { ...q.recu }])), R = [...j.routes]; assert.equal(t0.velos, 0);
  assert.equal(S.peutCycler(m, j, j.quartiers[1].c), 'Il faut une route de votre île'); const or = j.tresor; for (const c of R) assert.equal(S.cycler(m, j, c), ''); assert.equal(j.tresor, or - R.length * S.CYCLABLE.cout); assert.equal(S.cycler(m, j, R[0]), 'Déjà une piste cyclable');
  const t = j._t; assert.ok(t.velos > 0 && t.congestion < t0.congestion, `bouchons ${t0.congestion} → ${t.congestion}`); assert.ok(t.transport < t0.transport, 'un peu moins de place pour les voitures'); assert.ok(Math.abs(t.entretien - t0.entretien - S.CYCLABLE.entretien * R.length) < 1e-9);
  assert.ok(j.quartiers.every(q => (q.recu.trafic || 0) <= (air.get(q.c).trafic || 0) && (q.recu.pollution || 0) <= (air.get(q.c).pollution || 0)) && j.quartiers.some(q => (q.recu.trafic || 0) < (air.get(q.c).trafic || 0)));
  const beau = t.velos; m.meteo = 'neige'; S.calculer(m, j); assert.ok(j._t.velos < beau / 2, 'peu de vélos sous la neige'); m.meteo = 'clair';
  assert.match(S.peutPietonniser(m, j, R[0]), /piste cyclable|à côté/); assert.deepEqual(S.charger(S.sauver(m), carte).iles[0].cyclables, R); assert.equal(S.demolir(m, j, R[0]), ''); assert.ok(!j.cyclables.includes(R[0]), 'la rue démolie n’a plus de piste');
  S.poserRoute(m, j, R[0]); for (const c of R.slice(1)) assert.equal(S.decycler(m, j, c), ''); assert.equal(j._t.congestion, t0.congestion); assert.equal(S.decycler(m, j, R[1]), 'Pas de piste cyclable ici');
}
{ // l'effet avant de bâtir : rien ne change pour de vrai, et il dit vrai
  const { m, j, libres, q } = ville(['residentiel', 'commerce', 'residentiel', 'energie', 'fusion', 'aqueduc']), avant = S.sauver(m), E = S.effets(m, j), ou = (t) => libres.find(c => !S.peutConstruire(m, j, t, c) && C[c].v.some(n => j._t.serv.has(n)) && S.dist(C[c], C[j.quartiers[1].c]) <= 2);
  const usine = E('industrie', ou('industrie')), eau = E('aqueduc', ou('aqueduc')), parc = E('reserve', ou('reserve')); assert.equal(S.sauver(m), avant, 'la ville n’a pas bougé');
  assert.ok(usine.relie && usine.emplois > 0 && usine.genes > 0 && usine.gene, JSON.stringify(usine)); assert.ok(eau.eau > 0 && eau.argent < 0); assert.ok(parc.aides > 0 && !parc.genes); assert.equal(E('louvre', libres[60]), null);
  const c = ou('aqueduc'), sol = j.bilan.eau.solde; S.construire(m, j, 'aqueduc', c); j.quartiers.at(-1).etat = 'actif'; maj(m, j); assert.ok(Math.abs(j.bilan.eau.solde - sol - eau.eau) <= 2, 'l’eau promise arrive');
}
{ // les îles voisines aussi se protègent et tracent des pistes
  const m = S.creerMonde(carte, 0, 11, { catastrophes: 'frequentes', vie: true }), vus = new Set(); for (let k = 0; k < 150 && vus.size < 3; k++) { S.avancer(m); for (const i of m.iles) if (i.ia) { if (i.quartiers.some(q => q.paratonnerre)) vus.add('paratonnerre'); if (i._t.velos) vus.add('piste'); if (m.evenements.some(e => e.type === 'foudre' && e.ile === i.id && e.abri)) vus.add('abri'); } }
  console.log(`   (îles voisines, ${m.mois} mois : ${[...vus].join(', ')})`); assert.equal(vus.size, 3);
}
console.log('✓ foudre et paratonnerres, pistes cyclables, effet avant de bâtir');
