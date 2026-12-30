// Le trafic par carrefour et les feux intelligents, les logements isolés, les toits, les lignes aériennes, et « pourquoi ça baisse ? ».   node tests/ville/suite.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, maj = (m, j) => { S.changer(m); S.calculer(m, j); };
/** Une ville posée à la main autour du centre de l'île 0 : [type, combien de cases plus loin dans la liste], les autres cases proches en rues. */
function ville(types, pop = 6000) {
  const m = S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', vie: true }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6; j.quartiers.length = 1;
  for (let k = 0; k < file.length && libres.length < 90; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  types.forEach((type, k) => j.quartiers.push({ type, c: libres[6 + k * 2], niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0 })); j.routes = libres.slice(0, 24).filter(c => !j.quartiers.some(q => q.c === c)); j.pop = pop; m.meteo = 'clair'; maj(m, j); return { m, j, libres, q: (t) => j.quartiers.find(q => q.type === t) };
}
{ // le trafic : les trajets passent par les rues entre les logements et les emplois ; un carrefour bouché se débouche avec des feux ou une avenue ; sans l'option, rien ne change
  const { m, j } = ville(['residentiel', 'commerce', 'residentiel', 'industrie', 'commerce', 'residentiel', 'industrie', 'residentiel'], 40000); for (const q of j.quartiers) q.niveau = 3; maj(m, j); const F = j._t.rues.flux, B = S.ruesBouchees(j);
  assert.ok([...F.values()].some(f => f.n > 0)); assert.ok(B.length && B[0].part > 1, 'une grosse ville bouche ses rues'); assert.ok(B.every((f, k) => !k || f.part <= B[k - 1].part)); assert.ok(S.attenteRue(B[0]) > 0);
  const x = B.find(f => f.carrefour), avant = j._t.congestion, or = j.tresor; assert.ok(x, 'un carrefour'); assert.equal(S.poserFeux(m, j, x.c), ''); assert.equal(j.tresor, or - S.FEUX.cout); assert.equal(S.poserFeux(m, j, x.c), 'Déjà des feux intelligents');
  const y = j._t.rues.flux.get(x.c); assert.ok(y.feux && y.part < x.part, `on passe mieux : ${x.part} → ${y.part}`); assert.ok(S.attenteRue(y) < S.attenteRue(x), `on attend moins : ${S.attenteRue(x)} → ${S.attenteRue(y)}`); assert.ok(j._t.congestion <= avant); assert.ok(S.charger(S.sauver(m), carte).iles[0].feux.includes(x.c));
  assert.equal(S.retirerFeux(m, j, x.c), ''); assert.equal(j._t.rues.flux.get(x.c).part, x.part); assert.equal(S.elargir(m, j, x.c), ''); assert.ok(j._t.rues.flux.get(x.c).part < x.part, 'une avenue aussi');
  { // les heures de pointe : bouché à 8 h, vide la nuit ; les conducteurs malins : une rue bouchée à côté d'une rue libre lui laisse du monde, sans perdre personne en route
    const f = S.ruesBouchees(j)[0], H = S.heuresBouchees(f); assert.ok(H.includes(8) && !H.includes(3) && S.remplie(f, 3) < S.remplie(f, 14) && S.remplie(f, 14) < S.remplie(f, 8)); assert.equal(f.part, S.remplie(f, 8)); assert.ok(S.chargeRoutes(m, j, 3).get(f.c) < S.chargeRoutes(m, j, 8).get(f.c));
    assert.ok(j._t.rues.detours > 0.01, `détours : ${j._t.rues.detours}`); const pop = j.pop, n = (p) => { j.pop = p; maj(m, j); return j._t.rues.detours; }; assert.equal(n(1000), 0, 'sans bouchon, personne ne se détourne'); n(pop); }
  assert.match(S.refusFeux(m, j, j.quartiers[1].c), /route/); const seule = j.routes.find(c => !S.carrefour(m, j, c)); if (seule != null) assert.match(S.refusFeux(m, j, seule), /carrefour/);
  const c = [...j._t.rues.flux].sort((p, q) => q[1].n - p[1].n)[0][0], n = j._t.rues.flux.get(c).n; j.pop = 100; maj(m, j); assert.ok(j._t.rues.flux.get(c).n < n / 10, 'une ville vide ne roule pas');
  delete m.vie; maj(m, j); assert.equal(j._t.rues, undefined);
}
{ // les logements isolés : un tiers de courant en moins l'hiver, rien l'été ; des loyers un peu plus hauts
  const { m, j, q } = ville(['residentiel', 'commerce', 'energie']), r = q('residentiel'), elec = () => { maj(m, j); return j._t.V.get(r).conso.elec; }; m.mois = 0; const hiver = elec(); m.mois = 6; const ete = elec(), or = j.tresor; assert.ok(hiver > ete);
  assert.equal(S.isoler(m, j, r.c), ''); assert.equal(or - j.tresor, S.ISOLER.cout * 2); m.mois = 0; assert.ok(Math.abs(elec() / hiver - 0.67) < 1e-9); m.mois = 6; assert.equal(elec(), ete); assert.equal(S.isoler(m, j, r.c), 'Déjà fait'); assert.match(S.isoler(m, j, q('commerce').c), /logements/);
  j.tresor = 0; delete r.isole; assert.match(S.isoler(m, j, r.c), /argent/);
}
{ // les toits : des potagers nourrissent et rafraîchissent, des terrasses attirent et font du bruit ; on en change, on les vide
  const { m, j, q } = ville(['residentiel', 'commerce', 'energie']), r = q('residentiel'), vin = j.bilan.alimentation.prod, chaud = r._chaud, attrait = j._t.attrait, bruit = r.recu.bruit || 0;
  assert.equal(S.amenagerToit(m, j, r.c, 'potager'), ''); assert.ok(j.bilan.alimentation.prod > vin); assert.ok(r._chaud < chaud || chaud === 0); assert.equal(S.amenagerToit(m, j, r.c, 'potager'), 'Déjà fait');
  assert.equal(S.amenagerToit(m, j, r.c, 'terrasse'), ''); assert.equal(j.bilan.alimentation.prod, vin); assert.ok(j._t.attrait > attrait && r.recu.bruit > bruit); assert.equal(S.amenagerToit(m, j, r.c), ''); assert.equal(j._t.attrait, attrait); assert.match(S.amenagerToit(m, j, q('energie').c, 'potager'), /Seulement/);
}
{ // les vols : il faut un aéroport ; ceux de vacances l'été, ceux d'affaires toute l'année et pour les deux îles ; une île fâchée refuse
  const { m, j } = ville(['residentiel', 'commerce', 'energie', 'divertissement']), b = m.iles[4]; assert.match(S.ouvrirVol(m, j, 4, 'affaires'), /aéroport/); j.quartiers.push({ type: 'aerodrome', c: j.routes.pop(), niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }); maj(m, j); b.pop = 5000;
  m.rel['0|4'] = -60; assert.match(S.ouvrirVol(m, j, 4, 'affaires'), /refuse/); m.rel['0|4'] = 20; assert.equal(S.ouvrirVol(m, j, 4, 'affaires'), ''); assert.equal(S.ouvrirVol(m, j, 4, 'vacances'), 'Vous y volez déjà'); assert.equal(S.recetteVol(m, j, j.vols[0]), 100);
  assert.equal(S.ouvrirVol(m, j, 2, 'vacances'), ''); assert.match(S.ouvrirVol(m, j, 3, 'affaires'), /trop petit/); m.mois = 0; assert.equal(S.auSol(m, j, j.vols[1]), 'hors saison'); assert.equal(S.auSol(m, j, j.vols[0]), ''); assert.equal(S.envieVol(m, j, m.iles[2]), 1); m.mois = 6; assert.equal(S.envieVol(m, j, m.iles[2]), 3); assert.equal(S.envieVol(m, m.iles[2], j), 3);
  S.avancer(m); assert.ok(j.finances.vols != null && b.finances.vols > 0, 'les deux îles y gagnent'); assert.equal(S.charger(S.sauver(m), carte).iles[0].vols.length, 2); assert.equal(S.fermerVol(m, j, 2), ''); assert.equal(j.vols.length, 1);
}
{ // pourquoi : les causes font l'écart ; les impôts qui montent sont nommés les premiers
  const { m, j } = ville(['residentiel', 'commerce', 'energie', 'aqueduc', 'dechets', 'parc']); assert.equal(S.pourquoi(m, 'bonheur'), null); for (let k = 0; k < 8; k++) S.avancer(m); const avant = j.bonheur; j.taux = 22; for (let k = 0; k < 3; k++) S.avancer(m);
  const p = S.pourquoi(m, 'bonheur'); assert.ok(p.d < 0 && Math.abs(p.d - (j.bonheur - avant)) < 0.11); assert.equal(p.causes[0].k, 'impots'); assert.ok(Math.abs(p.causes.reduce((s, c) => s + c.d, 0) - p.d) < 0.8, 'les causes font l’écart'); assert.equal(S.pourquoi(m, 'tresor').causes[0].k, 'impots');
  for (const k of ['pop', 'elec', 'eau', 'dechets', 'trafic', 'touristes']) { const x = S.pourquoi(m, k); assert.ok(x && Number.isFinite(x.d) && x.causes.every(c => c.nom && Number.isFinite(c.d)), k); } assert.ok(m.suivi.length <= 4);
}
{ // les îles de l'IA s'en servent aussi
  const m = S.creerMonde(carte, 0, 5, { catastrophes: 'aucune', vie: true }), vus = new Set(); for (let k = 0; k < 170 && vus.size < 5; k++) { S.avancer(m); for (const i of m.iles) if (i.ia) { if (i.feux?.length) vus.add('feux'); if (i.vols?.length) vus.add('vols'); for (const q of i.quartiers) { if (q.isole) vus.add('isole'); if (q.toit) vus.add(q.toit); } } }
  assert.deepEqual([...vus].sort(), ['feux', 'isole', 'potager', 'terrasse', 'vols'], 'il en manque');
}
console.log('OK trafic, isolation, toits, vols, pourquoi');
