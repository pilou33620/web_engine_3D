// La vie des quartiers (option « vie ») : âges, délinquance, loyers, filières, usure, demandes ; le cours des ressources ; les rues piétonnes. Sans l'option, rien ne change ; une partie d'avant
// l'adopte ; les IA s'en sortent.   node tests/ville/vie.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as V from '../../src/ville/vie.js';
import * as Co from '../../src/ville/cours.js';
import { RES } from '../../src/ville/donnees.js';
const MOIS = Number(process.argv[2] || 120);
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const monde = (o) => S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', ...o });
/** Une ville posée à la main autour du centre : les quartiers types, reliés de proche en proche. */
function ville(types, o = { vie: true }) {
  const m = monde(o), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [...vu]; j.tresor = 1e7;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); }
  types.forEach((t, k) => j.quartiers.push({ type: t, c: file[k + 1], niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0 }));
  const pris = j.quartiers.map(q => q.c), loin = file.filter(c => !pris.includes(c) && C[c].v.some(v => pris.includes(v)) && !C[c].v.includes(pris[1])).slice(0, 2); for (const c of loin) j.quartiers.push({ type: 'energie', c, niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0 }); // (du courant pour tous, à l'écart du premier quartier)
  if (o.vie) V.reprendre(j); j.pop = 5000; S.occupation(m).clear?.(); m._occ = null; S.calculer(m, j); return { m, j };
}
const mois = (m, j, n) => { for (let k = 0; k < n; k++) V.mois(m, j, { dist: S.dist, pres: () => '', noter() {} }); S.calculer(m, j); };

{ // sans l'option : rien de tout cela, et la même partie qu'avec une vieille sauvegarde ; puis elle l'adopte
  const m = monde(), j = m.iles[0]; assert.equal(m.vie, undefined); assert.equal(j._t.vie, undefined); assert.equal(j.quartiers[0].ages, undefined);
  const s = S.sauver(m), n = S.charger(s, carte, { vie: true }).iles[0]; assert.equal(n.quartiers[0].loyer, 100); assert.ok(n._t.vie); assert.equal(n.tresor, j.tresor); assert.equal(S.charger(s, carte).vie, undefined);
}
{ // les âges : un quartier neuf attire des familles, et vieillit ; l'agrandir le rajeunit
  const { m, j } = ville(['residentiel', 'residentiel']), q = j.quartiers[1]; delete q.ages; mois(m, j, 1); assert.ok(q.ages[0] > 0.33 && q.ages[2] < 0.09);
  const sansSoin = j._t.vie.sansSoin; mois(m, j, 360); assert.ok(q.ages[2] > 0.2, `trente ans après : ${q.ages}`); assert.ok(Math.abs(q.ages.reduce((a, b) => a + b) - 1) < 1e-3); assert.ok(j._t.vie.sansSoin > sansSoin * 1.3); // (le centre, déjà mûr, pèse dans la moyenne)
  assert.ok(S.alertesVie(j).some(([k]) => k === 'aines')); const a = q.ages[2]; V.rajeunir(q); assert.ok(q.ages[2] < a && q.ages[0] > 0.2);
  const h = ville(['residentiel', 'residentiel', 'hopital']).j; assert.equal(h._t.vie.sansSoin, 0); assert.ok(V.bonheur(h._t.vie, 5000) > V.bonheur(j._t.vie, 5000));
}
{ // la délinquance : le chômage la fait monter, la police et l'école la font baisser ; les commerces y perdent
  const sans = ville(['residentiel', 'residentiel', 'residentiel', 'commerce']); sans.j.pop = 9000; S.calculer(sans.m, sans.j); mois(sans.m, sans.j, 24);
  const avec = ville(['residentiel', 'residentiel', 'residentiel', 'commerce', 'securite']); avec.j.quartiers[1].specs = ['ecole']; avec.j.pop = 9000; S.calculer(avec.m, avec.j); mois(avec.m, avec.j, 24);
  const [a, b] = [sans, avec].map(x => x.j.quartiers[1].delits); assert.ok(a > 50 && b < a - 20, `${a} sans police, ${b} avec`); assert.ok(V.ventes(sans.j.quartiers[4], sans.j) < V.ventes(avec.j.quartiers[4], sans.j)); assert.ok(S.alertesVie(sans.j).some(([k]) => k === 'delits'));
  assert.ok(S.causesDelits(sans.j, sans.j.quartiers[1]).some(([n, x]) => n === 'Chômage' && x > 20));
}
{ // les loyers : un parc et le tram les font monter ; trop chers, les modestes partent, sauf logements sociaux
  const beau = ville(['residentiel', 'parc', 'parc']).j, dur = ville(['residentiel', 'industrie', 'industrie']).j, l = (j, t) => V.loyerVise(j, j.quartiers[1], 1, t); assert.ok(l(beau, 'tram') > l(beau, '') && l(beau, '') > l(dur, '') + 20);
  const q = { ...beau.quartiers[1], loyer: 200 }, x = S.valeurs({ ...q, loyer: 100 }, beau).logement; assert.equal(S.valeurs(q, beau).logement, x * 0.8); assert.ok(V.loyerVise(beau, { ...q, specs: ['social'], cadre: 40 }, 1, 'tram') < 100);
  assert.ok(V.revenus({ loyer: 140 }) > 1.1);
}
{ const { m, j } = ville(['residentiel']); j.routes = []; S.calculer(m, j); assert.ok(j._t.congestion < 10); } // (sans une rue : bouchée, pas « 668800 % »)
{ // les filières : la ferme nourrit l'usine, l'usine les commerces ; un maillon absent vide les rayons
  const F = (t) => ville(t).j._t.vie.filieres.alimentation, tout = F(['agricole', 'agricole', 'agricole', 'industrie']), sansUsine = F(['agricole', 'agricole', 'agricole']), sansFerme = F(['industrie']);
  // (en janvier : trois fermes pour 5 000 habitants)
  assert.ok(tout.rayon > 0.5, JSON.stringify(tout)); assert.equal(sansUsine.rayon, 0); assert.equal(sansFerme.rayon, 0); assert.ok(sansUsine.ferme > 0.5 && sansFerme.usine > 0.5);
  const { m, j } = ville(['agricole', 'agricole', 'industrie', 'commerce']), q = j.quartiers[4]; mois(m, j, 12); const plein = V.ventes(q, j); j.rayons = 0; assert.ok(plein > V.ventes(q, j) + 0.1);
}
{ // les rues piétonnes : au milieu des commerces ; recettes et calme à côté, moins de place pour les voitures, plus de camions un peu plus loin
  const { m, j } = ville(['commerce', 'residentiel', 'residentiel', 'industrie', 'residentiel', 'residentiel']), c0 = j.quartiers[0].c, c = C[c0].v.concat(j.quartiers.flatMap(q => C[q.c].v)).find(n => C[n].sol && C[n].ile === 0 && !S.quartierEn(m, n) && C[n].v.includes(j.quartiers[1].c));
  assert.match(S.peutPietonniser(m, j, c), /route/); assert.equal(S.poserRoute(m, j, c), ''); const t = j._t, avant = [t.impotsEnt, t.transport, t.attrait], tr = j.tresor;
  assert.equal(S.pietonniser(m, j, c), ''); assert.equal(j.tresor, tr - S.PIETONNE.cout); assert.ok(j._t.impotsEnt > avant[0]); assert.ok(j._t.transport < avant[1]); assert.equal(j._t.attrait, avant[2] + S.PIETONNE.attrait);
  assert.equal(S.chargeRoutes(m, j).get(c), 0); assert.match(S.peutElargir(m, j, c), /piétonne/); assert.match(S.peutPietonniser(m, j, c), /Déjà/); assert.ok(j._t.serv.has(c), 'elle relie toujours');
  assert.deepEqual(S.charger(S.sauver(m), carte).iles[0].pietonnes, [c]); assert.equal(S.rouvrir(m, j, c), ''); assert.ok(Math.abs(j._t.impotsEnt - avant[0]) < 1e-6);
}
{ // l'usure : rien avant 25 ans, puis loyers, impôts et cadre en baisse ; une rénovation remet à neuf ; une partie d'avant a des âges variés
  const { m, j } = ville(['residentiel', 'commerce', 'residentiel']), [, r, c] = j.quartiers, vals = (q) => S.valeurs(q, j), neuf = [V.loyerVise(j, r, 1, ''), vals(c).impots, vals(r).entretien]; r.age = c.age = 300; S.calculer(m, j);
  assert.deepEqual([V.loyerVise(j, r, 1, ''), vals(c).impots, vals(r).entretien], neuf); assert.match(S.renover(m, j, r.c), /Pas besoin/); const cadre = r.cadre; r.age = c.age = 480; S.calculer(m, j);
  assert.ok(V.loyerVise(j, r, 1, '') < neuf[0] - 25 && vals(c).impots < neuf[1] * 0.8 && vals(r).entretien > neuf[2] * 1.2); assert.ok(Math.abs(r.cadre - cadre + 6) < 0.01); assert.ok(S.alertesVie(j).some(([k, t]) => k === 'usure' && t.startsWith('2 quartiers')));
  j.tresor = 10; assert.match(S.renover(m, j, r.c), /argent/); j.tresor = 1e6; assert.equal(S.renover(m, j, r.c), ''); assert.equal(j.tresor, 1e6 - S.coutRenovation(r)); assert.equal(r.etat, 'chantier'); S.avancer(m); assert.equal(r.etat, 'actif'); assert.equal(r.age, 0); assert.equal(S.usure(j.quartiers[0]), 0);
  delete r.age; delete c.age; mois(m, j, 1); assert.ok(r.age <= 240 && c.age <= 240 && r.age !== c.age);
}
{ // les demandes : promettre puis tenir parole réjouit, trahir fâche, refuser fait bouder un peu ; seulement chez le joueur
  const pas = (m, j, n = 1, ligne = '') => { for (let k = 0; k < n; k++) { m.mois++; V.mois(m, j, { dist: S.dist, pres: () => ligne, noter() {}, possible: (s) => s === 'transport' }); } }, b = (j) => V.bonheur(j._t.vie, 0, j);
  const { m, j } = ville(['residentiel', 'residentiel']); pas(m, j, 4); assert.equal(j.demande.sujet, 'transport'); assert.equal(b(j), 0); assert.ok(S.alertesVie(j).some(([k]) => k === 'demande')); const copie = S.sauver(m);
  assert.equal(S.repondre(m, j, true), ''); assert.match(S.repondre(m, j, false), /Aucune/); assert.equal(b(j), 1); pas(m, j, 1, 'bus'); assert.equal(j.demande, undefined); assert.equal(b(j), 4); pas(m, j, S.DEMANDES.duree, 'bus'); assert.equal(b(j), 0); assert.equal(j.humeurs, undefined);
  const refaire = () => { const n = S.charger(copie, carte), i = n.iles[0]; return { m: n, j: i }; }, x = refaire(); S.repondre(x.m, x.j, true); pas(x.m, x.j, S.DEMANDES.delai); assert.equal(b(x.j), -4); const y = refaire(); S.repondre(y.m, y.j, false); assert.equal(b(y.j), -2); assert.equal(y.j.demande, undefined);
  const z = refaire(); pas(z.m, z.j, S.DEMANDES.reponse); assert.equal(b(z.j), -2); const d = refaire(); d.j.quartiers.splice(d.j.quartiers.findIndex(q => q.c === d.j.demande.c), 1); pas(d.m, d.j); assert.equal(d.j.demande, undefined); assert.equal(b(d.j), 0);
  const ia = ville(['residentiel', 'residentiel']); ia.m.joueur = 1; pas(ia.m, ia.j, 12); assert.equal(ia.j.demande, undefined);
}
{ // le cours des ressources : une mauvaise récolte fait monter le prix, puis on s'y habitue ; borné ; sans l'option, les prix de base
  const base = RES.alimentation.prix, m = monde({ vie: true }), v = (p, c) => { for (const i of m.iles) i.bilan.alimentation = { prod: p, conso: c }; }, pas = (n) => { for (let k = 0; k < n; k++) { m.mois++; Co.mois(m, () => 0.9, () => {}); } };
  assert.equal(S.prix(monde(), 'alimentation'), base); assert.equal(S.prix(m, 'alimentation'), base); v(100, 100); pas(12); assert.ok(Math.abs(S.facteur(m, 'alimentation') - 1) < 0.01);
  v(50, 100); pas(5); const cher = S.facteur(m, 'alimentation'); assert.ok(cher > 1.3, String(cher)); assert.ok(S.tendance(m, 'alimentation') > 0.2); pas(150); assert.ok(S.facteur(m, 'alimentation') < cher - 0.2); assert.ok(S.facteur(m, 'alimentation') > 1.02);
  v(500, 100); pas(6); assert.ok(S.facteur(m, 'alimentation') >= S.COURS.min && S.facteur(m, 'alimentation') < 0.75); assert.equal(S.prix(S.charger(S.sauver(m), carte), 'alimentation'), S.prix(m, 'alimentation'));
  const dits = []; m.choc = null; m.mois = 20; const h = [0.01, 0.2, 0.1, 0.5, 0.5]; Co.mois(m, () => h.shift() ?? 0.9, (t) => dits.push(t)); assert.match(dits[0], /réclame/); const r = m.choc.res, f = S.facteur(m, r); pas(4); assert.ok(S.facteur(m, r) > f); pas(12); assert.equal(m.choc, null);
}
{ // les IA : dix ans, sans faillite, des quartiers riches et d'autres non
  const m = S.creerMonde(carte, null, 1, { stades: true, militaire: true, vie: true }); for (let k = 0; k < MOIS; k++) S.avancer(m);
  const B = m.iles.map(i => i._t.vie), moy = (f) => B.reduce((s, b) => s + f(b), 0) / B.length, L = m.iles.flatMap(i => i.quartiers.filter(q => q.loyer).map(q => q.loyer)); console.log(`délits ${moy(b => b.delits).toFixed(0)}, loyer ${moy(b => b.loyer).toFixed(0)}, retraités ${(100 * moy(b => b.ages[2])).toFixed(0)} %, rayons ${moy(b => b.filieres.rayon).toFixed(2)}, ${m.iles.reduce((s, i) => s + (i.pietonnes || []).length, 0)} rues piétonnes`);
  assert.ok(!m.iles.some(i => i.faillite), 'aucune faillite'); assert.ok(moy(b => b.delits) < 40); assert.ok(moy(b => b.loyer) > 85 && moy(b => b.loyer) < 150);
  if (MOIS >= 120) { assert.ok(Math.min(...L) < 80 && Math.max(...L) > V.LOYER.cher); assert.ok(m.iles.some(i => i.pietonnes?.length)); }
}
console.log('OK');
