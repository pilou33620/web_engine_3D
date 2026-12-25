// La gestion des transports (src/ville/transports.js) sur la vraie carte : lignes, fréquences, billet, avenues, camions, parkings relais, et les îles de l'IA.
//   node tests/ville/transports.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** L'île 0 : une rue droite depuis le centre, un quartier de chaque genre le long, deux stations de tram et un arrêt de bus. */
function ville() {
  const m = S.creerMonde(carte, 0, 7), i = m.iles[0], centre = i.quartiers[0].c; i.tresor = 1e6;
  const rue = [centre]; while (rue.length < 8) { const n = C[rue.at(-1)].v.filter(n => C[n].ile === 0 && C[n].sol && !rue.includes(n)).sort((a, b) => S.dist(C[b], C[centre]) - S.dist(C[a], C[centre]))[0]; assert.ok(n != null, 'une rue de 7 cases'); rue.push(n); }
  i.routes.push(...rue.slice(1));
  const bord = (k) => C[rue[k]].v.find(n => C[n].ile === 0 && C[n].sol && !rue.includes(n) && !i.quartiers.some(q => q.c === n)), poser = (type, k, niveau = 2) => { const c = bord(k); i.quartiers.push({ type, c, niveau, etat: 'actif', specs: [], bon: 0, malus: 0 }); return i.quartiers.at(-1); };
  const Q = { log: poser('residentiel', 1), log2: poser('residentiel', 5), usine: poser('industrie', 1), usine2: poser('industrie', 6), commerce: poser('commerce', 3), pole: poser('transports', 4), energie: poser('energie', 6), eau: poser('aqueduc', 5) };
  i.quartiers[0].arret = 'tram'; Q.log2.arret = 'tram'; Q.usine2.arret = 'bus'; i.pop = 5000; S.changer(m); for (const x of m.iles) S.calculer(m, x); return { m, i, Q, rue };
}
const net = (i) => i._t.lignes.recettes - i._t.lignes.frais, essai = (f) => { const v = ville(); f(v); S.calculer(v.m, v.i); return v.i; };

// 1. tout « normal » : ni recette ni frais de plus au budget, les lignes se partagent l'entretien ; une vieille sauvegarde se charge
{
  const { m, i, Q } = ville(), L = i._t.lignes; assert.ok(L.length >= 3 && L.some(l => l.genre === 'tram') && L.some(l => l.genre === 'bus'));
  for (const l of L) assert.ok(l.taux >= 0 && l.taux <= 1 && l.freq === 'normale' && Number.isFinite(l.solde), JSON.stringify(l));
  assert.equal(net(i), 0, 'le billet normal paie les chauffeurs'); assert.ok(L.recettes > 0);
  assert.ok(Math.abs(L.reduce((s, l) => s + l.solde, 0) + 70 * 2 + 15) < 1e-6, 'à elles toutes, l’entretien des arrêts');
  const vieux = JSON.parse(S.sauver(m)); for (const x of vieux.iles) { delete x.transports; delete x.avenues; } const v = S.charger(JSON.stringify(vieux), carte), a = v.iles[0];
  assert.equal(a._t.congestion, i._t.congestion); assert.equal(a._t.transport, i._t.transport); S.avancer(v); assert.equal(a.finances.billets + a.finances.lignes, 0);
}
// 2. les fréquences : plus de places et de frais, moins de bouchons ; et l'inverse
{
  const n = ville().i, regle = (f) => essai(({ m, i }) => { for (const l of [...i._t.lignes]) assert.equal(S.reglerFrequence(m, i, l.cle, f), ''); }), r = regle('rare'), p = regle('renforcee');
  assert.ok(p._t.congestion < n._t.congestion && n._t.congestion < r._t.congestion); assert.ok(p._t.lignes.frais > n._t.lignes.frais && n._t.lignes.frais > r._t.lignes.frais);
  const { m, i } = ville(), k = i._t.lignes[0].cle; S.reglerFrequence(m, i, k, 'rare'); const s = S.charger(S.sauver(m), carte).iles[0]; assert.equal(s._t.lignes.find(l => l.cle === k).freq, 'rare', 'sauvegardée');
  S.reglerFrequence(m, i, k, 'normale'); assert.deepEqual(i.transports.freq, {}); assert.match(S.reglerFrequence(m, i, 'bus:1|2', 'rare'), /ligne/); assert.match(S.reglerFrequence(m, i, k, 'x'), /inconnue/);
}
// 3. le billet : gratuit, moins de voitures et d'argent, des habitants contents ; cher, le contraire ; sans aucune ligne, il ne change rien
{
  const v = Object.fromEntries(Object.keys(S.BILLETS).map(b => [b, essai(({ m, i }) => S.reglerBillet(m, i, b))])), { gratuit, reduit, normal, cher } = v;
  assert.ok(gratuit._t.congestion < reduit._t.congestion && reduit._t.congestion < normal._t.congestion && normal._t.congestion < cher._t.congestion);
  assert.ok(net(gratuit) < net(reduit) && net(reduit) < 0 && net(cher) > 0); assert.ok(gratuit._opinion.cible >= normal._opinion.cible && cher._opinion.cible < normal._opinion.cible);
  const sans = (b) => essai(({ m, i }) => { for (const q of i.quartiers) delete q.arret; S.reglerBillet(m, i, b); }), a = sans('gratuit'), z = sans('normal'); assert.equal(a._t.congestion, z._t.congestion); assert.equal(a._opinion.cible, z._opinion.cible);
}
// 4. une avenue : plus de capacité, d'entretien et de bruit, une rue deux fois plus fluide ; démolie, elle n'est plus une avenue
{
  const { m, i, Q, rue } = ville(), t = i._t, c = rue[1], charge = S.chargeRoutes(m, i).get(c), bruit = Q.log.recu.bruit || 0, tresor = i.tresor;
  assert.match(S.elargir(m, i, Q.log.c), /route/); assert.equal(S.elargir(m, i, c), ''); assert.match(S.elargir(m, i, c), /Déjà/);
  assert.equal(tresor - i.tresor, S.AVENUE.cout); assert.equal(i._t.transport - t.transport, S.AVENUE.transport); assert.equal(i._t.entretien - t.entretien, S.AVENUE.entretien);
  assert.equal(Q.log.recu.bruit - bruit, S.AVENUE.bruit); assert.ok(S.chargeRoutes(m, i).get(c) < charge * 0.55);
  i.tresor = 10; assert.match(S.elargir(m, i, rue[2]), /argent/); S.demolir(m, i, c); assert.deepEqual(i.avenues, []); assert.equal(Q.log.recu.bruit || 0, bruit);
}
// 5. les camions : la nuit, moins de gêne partout et des usines ralenties ; jamais au centre, plus aucun camion autour de lui
{
  const regle = (r) => { const v = ville(); assert.equal(S.reglerCamions(v.m, v.i, r), ''); return v; }, p = regle('partout'), n = regle('nuit'), c = regle('centre');
  assert.ok(n.i._t.trafic < p.i._t.trafic && c.i._t.trafic < p.i._t.trafic); assert.ok(n.i._t.prod.biens < p.i._t.prod.biens && c.i._t.prod.biens < p.i._t.prod.biens);
  { const T = (v) => v.Q.log.recu.trafic || 0; assert.ok(T(c) < T(n) && T(n) < T(p), `près du centre : ${T(c)}, ${T(n)}, ${T(p)}`); } assert.equal(c.Q.usine2.recu.trafic, p.Q.usine2.recu.trafic, 'loin du centre : rien ne change');
}
// 6. le parking relais : une gare ou un pôle seulement ; de la capacité et moins de voitures autour
{
  const { m, i, Q } = ville(), t = i._t, x = Q.log2.recu.trafic || 0; assert.match(S.poserRelais(m, i, Q.log.c), /gare/); assert.equal(S.poserRelais(m, i, Q.pole.c), ''); assert.match(S.poserRelais(m, i, Q.pole.c), /Déjà/);
  assert.equal(i._t.transport - t.transport, S.RELAIS.transport * 2); assert.ok((Q.log2.recu.trafic || 0) < x); assert.equal(S.retirerRelais(m, i, Q.pole.c), ''); assert.equal(i._t.transport, t.transport);
}
// 7. les îles de l'IA règlent leurs transports, sobrement : quelques réglages par an, au plus
{
  const m = S.creerMonde(carte, null, 1); let n = 0; const vus = new Set(); for (let k = 0; k < 120; k++) { const av = m.iles.map(i => JSON.stringify([i.transports, i.avenues])); S.avancer(m); m.iles.forEach((i, j) => { if (JSON.stringify([i.transports, i.avenues]) !== av[j]) { n++; vus.add(i.id); } }); }
  assert.ok(vus.size >= 4, `${vus.size} îles ont réglé leurs transports`); assert.ok(n < 12 * 10 * 2, `${n} réglages en dix ans`);
}
console.log('OK  transports');
