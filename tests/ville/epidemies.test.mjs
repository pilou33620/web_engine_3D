// Vérifie les épidémies (src/ville/epidemies.js) et le calendrier des fêtes sur la vraie carte.
//   node tests/ville/epidemies.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as E from '../../src/ville/epidemies.js';
import { FETES } from '../../src/ville/politique.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Un monde avec une vague en cours sur l'île 0 (10 000 habitants) ; f(m, ile) prépare la suite. */
const monde = (f) => { const m = S.creerMonde(carte, 0, 7), i = m.iles[0]; i.pop = 10000; i.tresor = 1e6; m.epidemie = { nom: 'Grippe', r: 2.1, debut: 0, origine: 0 };
  for (const x of m.iles) x.epidemie = { taux: 0, immun: 0, morts: 0, pic: 0 }; i.epidemie.taux = 0.015; f?.(m, i); m._occ = null; for (const x of m.iles) S.calculer(m, x); return m; };
const hopital = (m, i, niveau) => i.quartiers.push({ type: 'hopital', c: C[i.quartiers[0].c].v.find(n => C[n].sol), niveau, etat: 'actif', specs: [], bon: 0, malus: 0 });
/** La vague jusqu'à sa fin sur l'île 0 (le module seul, population constante hors épidémie) : son état et sa durée. */
const vague = (f, liee = () => '') => { const m = monde(f), i = m.iles[0], e = i.epidemie, j = []; let n = 0, x = 1;
  const A = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  while (!e.fini && n++ < 60) E.epidemies(m, A, (t) => j.push(t), liee); return { m, e, n, j }; };

// 1. la vague monte, redescend et finit ; confiner, vacciner et soigner la réduisent ; au-delà des lits on meurt plus
{
  const sans = vague(), conf = vague((m, i) => { i.mesures.confinement = true; }), vac = vague((m, i) => { hopital(m, i, 1); i.mesures.vaccin = true; }), hop = vague((m, i) => hopital(m, i, 3));
  assert.ok(sans.e.fini && sans.n >= 5 && sans.n <= 16, `durée ${sans.n} mois`); assert.ok(sans.e.pic > 0.12 && sans.e.pic < 0.3, `pic ${sans.e.pic}`);
  for (const [k, x] of Object.entries({ conf, vac, hop })) assert.ok(x.e.fini && (k === 'hop' || x.e.pic < sans.e.pic) && x.e.morts < sans.e.morts, `${k} : pic ${x.e.pic}, ${x.e.morts} morts contre ${sans.e.morts}`);
  assert.ok(hop.e.morts < sans.e.morts / 2, 'l’hôpital divise les morts'); assert.ok(vac.m.iles[0].tresor < 1e6, 'le vaccin se paie');
  assert.match(sans.j.join('|'), /l’épidémie est finie/); assert.deepEqual(conf.m.iles[0].mesures, {}, 'les mesures sont levées à la fin');
}
// 2. elle voyage par les ferries ; les ports fermés l'arrêtent presque ; la vague finie, tout est effacé
{
  const touchees = (ferme) => { let n = 0; for (let g = 1; g <= 40; g++) { const m = monde((m, i) => { i.epidemie.taux = 0.15; if (ferme) i.mesures.ports = true; }); let x = g * 7919; const A = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
    E.epidemies(m, A, () => {}, () => 'ferry'); n += m.iles.filter(i => i.id && i.epidemie.taux).length; } return n; };
  const o = touchees(false), f = touchees(true); assert.ok(o > 120 && f < o / 4, `îles touchées : ${o} ports ouverts, ${f} fermés`);
  const m = monde((m, i) => { i.epidemie.taux = 0.001; }); m.iles[0].epidemie.taux = 0.001; E.epidemies(m, () => 0.99, () => {}, () => '');
  assert.ok(!m.epidemie && !m.iles[0].epidemie && m.finEpidemie === m.mois, 'vague finie');
}
// 3. ports fermés dans la simulation : ferry à l'arrêt, contrat par cargo suspendu puis repris, plus de touristes ; refus sans épidémie ou sans hôpital
{
  const m = monde(), [a, b] = m.iles; for (const i of [a, b]) i.quartiers.push({ type: 'port', c: carte.iles[i.id].cases.find(c => C[c].cote && C[c].sol), niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 });
  m.ferries.push(S.cle(0, 1)); m.contrats.push({ id: 1, de: 1, vers: 0, res: 'biens', qte: 5, prix: 10, mois: 9 }); m._occ = null; S.calculer(m, a);
  assert.ok(S.ferry(m, 0, 1) && a.bilan.biens.imp === 5);
  assert.match(S.mesure(m, a, 'vaccin', true), /hôpital/); assert.equal(S.mesure(m, a, 'ports', true), '');
  assert.ok(!S.ferry(m, 0, 1) && a.bilan.biens.imp === 0, 'cargo et ferry à l’arrêt'); assert.match(S.transport(m, 0, 1, 'biens').raison, /épidémie/); assert.equal(S.transport(m, 0, 1, 'elec').raison, '');
  S.avancer(m); assert.equal(m.contrats.find(c => c.id === 1)?.mois, 9, 'le contrat attend'); assert.equal(a.touristes, 0);
  const s = S.charger(S.sauver(m), carte); assert.ok(s.iles[0].mesures.ports && s.epidemie, 'sauvegardée');
  b.mesures = {}; assert.equal(S.mesure(m, a, 'ports', false), ''); S.avancer(m); assert.equal(m.contrats.find(c => c.id === 1)?.mois, 8, 'puis reprend');
  assert.match(S.mesure(S.creerMonde(carte, 0, 7), a, 'ports', true), /Pas d’épidémie/);
}
// 4. en partie : des vagues avec les catastrophes, aucune sans ; les fêtes de l'année, annulées par le confinement
{
  const partie = (catastrophes) => { const m = S.creerMonde(carte, null, 3, { catastrophes }); let n = 0, fetes = new Set(); for (let k = 0; k < 150; k++) { const v = !!m.epidemie; S.avancer(m); if (m.epidemie && !v) n++; for (const x in m.iles[0].evts) fetes.add(x); } return { n, fetes }; };
  const oui = partie('frequentes'), non = partie('aucune'); assert.ok(oui.n >= 1, 'au moins une vague en 12 ans'); assert.equal(non.n, 0);
  for (const [id] of Object.values(FETES)) assert.ok(non.fetes.has(id), id);
  const m = monde((m, i) => { i.mesures.confinement = true; i.epidemie.taux = 0.1; }); m.mois = 10; S.avancer(m); assert.ok(!m.iles[0].evts.noel && m.iles[1].evts.noel, 'pas de marché de Noël confiné');
}
console.log('OK  épidémies et fêtes');
