// Vérifie les secours (src/ville/secours.js) et les feux de forêt (feux.js) sur la vraie carte.
//   node tests/ville/secours.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as G from '../../src/ville/gestion.js';
import * as Sec from '../../src/ville/secours.js';
import * as F from '../../src/ville/feux.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const nu = () => { const m = S.creerMonde(carte, 0, 7), i = m.iles[0]; i.pop = 10000; i.tresor = 1e5; i.bonheur = 60; m.interventions = []; m.feux = []; m.brulees = {}; m.meteo = 'clair'; return { m, i, j: [], N: null }; };
const monde = (types = []) => { const w = nu(); w.N = (t, g, ile) => { if (ile === 0) w.j.push(t); }; for (const [t, n, f] of types) poser(w, t, n, f); S.calculer(w.m, w.i); return w; };
/** Pose un quartier en service sur la case libre la plus proche du centre qui convient. */
function poser({ m, i }, type, niveau = 1, f = () => true) {
  const c = carte.iles[0].cases.filter(c => C[c].sol && !i.quartiers.some(q => q.c === c) && f(C[c])).sort((a, b) => S.dist(C[a], C[i.quartiers[0].c]) - S.dist(C[b], C[i.quartiers[0].c]))[0];
  const q = { type, c, niveau, etat: 'actif', specs: [], bon: 0, malus: 0 }; i.quartiers.push(q); m._occ = null; return q;
}
const frapper = ({ m, i, N }, q, type = 'seisme', mois = 4) => { q.degats = mois; m.evenements = [{ type, ile: 0, c: q.c }]; G.blesses(m, N, i, type === 'seisme' ? 1 : 0, type); Sec.secourir(m, i, N); };

// 1. secouru : réparé plus vite, moins de bonheur perdu, moins de victimes, un trajet pour l'image ; l'exercice fait mieux ; personne : le journal le dit
{
  const essai = (types, f) => { const w = monde([['residentiel', 1], ...types]); f?.(w); const q = w.i.quartiers[1]; frapper(w, q); return { ...w, q }; };
  const sans = essai([]), avec = essai([['securite', 1]]), fort = essai([['securite', 1]], ({ m, i }) => assert.equal(Sec.exercice(m, i), ''));
  assert.equal(sans.q.degats, 4); assert.equal(avec.q.degats, 2); assert.equal(fort.q.degats, 1);
  assert.ok(avec.i.bonheur > sans.i.bonheur && avec.i.pop > sans.i.pop && sans.i.pop < 10000); assert.ok(avec.m.interventions.length === 1 && avec.m.interventions[0].helico != null && !sans.m.interventions.length);
  assert.match(sans.j.join('|'), /Aucune équipe/); assert.match(avec.j.join('|'), /Secours après le séisme : 1 quartier sur 1, réparation 2 mois plus vite/);
  assert.equal(fort.i.tresor, 1e5 - Sec.coutExercice(fort.i) , 'l’exercice se paie'); assert.match(Sec.exercice(fort.m, fort.i), /déjà/); fort.m.mois += 12; assert.ok(!Sec.entraine(fort.m, fort.i));
  assert.match(Sec.exercice(sans.m, sans.i), /caserne/); assert.ok(Sec.couverture(fort.m, fort.i, fort.q.c) > 0.9);
}
// 2. l'évacuation d'une crue annoncée : à l'arrêt ce mois-là, dix fois moins de victimes, moins de bonheur perdu ; les évacués rentrent le mois suivant
{
  const essai = (oui) => {
    const w = monde([['commerce', 1, c => c.bordFleuve]]), { m, i, N } = w, q = i.quartiers[1]; m.alertes = [{ type: 'crue', mois: 1, iles: [0] }];
    if (oui) { assert.equal(Sec.evacuer(m, i, 'crue', true), ''); assert.ok(Sec.evacue(m.alertes[0], i)); } assert.match(Sec.evacuer(m, i, 'eruption', true), /alerte/);
    m.mois = 1; Sec.debut(m, N); assert.equal(!!q.evacue, oui); S.calculer(m, i); const impots = i._t.impotsEnt; q.degats = 3; m.evenements = [{ type: 'crue', ile: 0, c: q.c }]; Sec.secourir(m, i, N);
    const b = i.bonheur, morts = 10000 - i.pop; m.alertes = []; m.mois = 2; Sec.debut(m, N); assert.ok(!q.evacue); return { b, morts, impots };
  };
  const reste = essai(false), part = essai(true); assert.ok(part.b > reste.b + 1 && part.morts * 8 < reste.morts, JSON.stringify({ reste, part })); assert.ok(part.impots < reste.impots, 'le quartier évacué ne rapporte rien');
}
// 3. un incendie : la caserne sauve souvent le quartier ; sans elle, la ruine reste
{
  const sauves = (types) => { let n = 0; for (let g = 1; g <= 60; g++) { const w = monde([['residentiel', 1], ...types]), q = w.i.quartiers[1]; w.m.aleaSecours = { alea: g * 7919 }; q.etat = 'ruine'; w.m.evenements = [{ type: 'incendie', ile: 0, c: q.c }]; Sec.secourir(w.m, w.i, w.N); n += q.etat === 'actif'; } return n; };
  const avec = sauves([['securite', 1]]); assert.ok(avec > 20 && avec < 50, `${avec} sauvés sur 60`); assert.equal(sauves([]), 0);
}
// 4. l'entraide : une île amie sinistrée seulement, une fois ; relation en hausse, secours réduits chez soi, deux mois de réparation gagnés
{
  const { m, i, N } = monde([['securite', 1]]), b = m.iles[1], q = { type: 'residentiel', c: carte.iles[1].cases.find(c => C[c].sol && c !== b.quartiers[0].c), niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0, degats: 3 }; b.quartiers.push(q); m._occ = null; m.rel[S.cle(0, 1)] = 40;
  assert.match(Sec.raisonAide(m, i, b), /besoin/); b.sinistre = { mois: m.mois }; const x = Sec.couverture(m, i, i.quartiers[1].c); assert.deepEqual(Sec.amisSinistres(m, i), [b]);
  assert.equal(S.aider(m, i, b), ''); assert.equal(q.degats, 1); assert.equal(S.relation(m, 0, 1), 52); assert.equal(Sec.couverture(m, i, i.quartiers[1].c), x / 2); assert.match(Sec.raisonAide(m, i, b), /Déjà/);
  b.sinistre = { mois: m.mois }; assert.match(Sec.raisonAide(m, i, b), /déjà partie/); m.mois += 2; b.sinistre = { mois: m.mois }; m.rel[S.cle(0, 1)] = 5; assert.match(Sec.raisonAide(m, i, b), /amie/);
}
// 5. la carte des risques : le bord du fleuve et la forêt sont dangereux, une digue l'efface
{
  const { m, i } = monde(), fleuve = carte.iles[0].cases.find(c => C[c].bordFleuve && !C[c].cote && C[c].sol && !C[c].foret && !C[c].v.some(n => C[n].foret));
  if (fleuve != null) { assert.ok(Sec.danger(m, i, fleuve) >= 0.7); i.quartiers.push({ type: 'residentiel', c: fleuve, niveau: 2, etat: 'actif', specs: ['digue'] }); assert.ok(Sec.danger(m, i, fleuve) < 0.7); }
  assert.ok(F.forets(m, i).every(c => Sec.danger(m, i, c) >= 0.4) && F.forets(m, i).length > 4);
}
// 6. les feux de forêt : il avance, brûle et finit ; plutôt sous le vent ; la caserne l'arrête plus tôt ; la pluie l'éteint ; jamais avec « Aucune »
{
  const suite = (g, types, vent) => { const w = monde(types), { m, i, N } = w; m.mois = 5; m.vent = { angle: vent ?? Math.PI / 2, force: 0.9 }; let x = g * 7919; const A = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
    const l = F.forets(m, i), c0 = l.sort((a, b) => S.dist(C[a], C[i.quartiers[0].c]) - S.dist(C[b], C[i.quartiers[0].c])).find(c => C[c].v.filter(n => C[n].foret).length >= 4); F.allumer(m, N, i, c0);
    let n = 0; while (m.feux.some(f => f.ile === 0) && n++ < 9) { m.mois = 8; m.feux[0].debut = 8 - n; m.evenements = []; F.feux(m, A, N); } return { m, n, c0, brulees: Object.keys(m.brulees).map(Number).filter(c => C[c].ile === 0) }; };
  let sans = 0, avec = 0, est = 0; for (let g = 1; g <= 40; g++) { const a = suite(g, []), b = suite(g, [['securite', 2]]); sans += a.brulees.length; avec += b.brulees.length; assert.ok(a.n <= 5); for (const c of a.brulees) est += Math.sign(Math.round((C[c].x - C[a.c0].x) * 10)); }
  assert.ok(sans > 60 && avec < sans * 0.75, `cases brûlées : ${sans} sans caserne, ${avec} avec`); assert.ok(est > 5, `sous le vent (est) : ${est}`);
  const w = monde(); w.m.mois = 6; F.allumer(w.m, w.N, w.i, F.forets(w.m, w.i)[0]); w.m.meteo = 'pluie'; F.feux(w.m, () => 0.5, w.N); assert.ok(!w.m.feux.length && /pluie/.test(w.j.join('|')) && Object.keys(w.m.brulees).length === 1);
  const nes = (cat, meteo) => { const { m, N } = monde(); m.catastrophes = cat; m.meteo = meteo; m.mois = 6; let x = 5; for (let k = 0; k < 300; k++) { m.feux = []; m.brulees = {}; F.feux(m, () => { x = (x * 16807) % 2147483647; return x / 2147483647; }, N); x += m.feux.length; w.n = (w.n || 0) + m.feux.length; } const n = w.n; w.n = 0; return n; };
  assert.equal(nes('aucune', 'canicule'), 0); const c = nes('normales', 'canicule'), d = nes('normales', 'clair'); assert.ok(c > 2 * d && d > 0, `feux : ${c} en canicule, ${d} sinon`);
}
// 7. une vieille sauvegarde, dix ans : tout tourne, les IA s'entraînent, évacuent et s'entraident ; la sauvegarde garde l'état
{
  let m = S.creerMonde(carte, 0, 3, { catastrophes: 'frequentes' }), ex = 0, aide = 0, evac = 0, feu = 0, secours = 0;
  for (let k = 0; k < 120; k++) { S.avancer(m); ex += m.iles.some(i => i.ia && Sec.entraine(m, i)); aide += m.interventions.filter(x => x.aide != null).length; secours += m.interventions.length; evac += m.iles.some(i => i.quartiers.some(q => q.evacue)); feu += m.evenements.some(x => x.type === 'feu' && x.zone); }
  assert.ok(ex > 40 && aide > 0 && evac > 0 && feu > 0 && secours > 20, JSON.stringify({ ex, aide, evac, feu, secours })); console.log(JSON.stringify({ ex, aide, evac, feu, secours }));
  const t = JSON.parse(S.sauver(m)); for (const k of ['feux', 'brulees', 'interventions', 'aleaSecours']) delete t[k]; m = S.charger(JSON.stringify(t), carte); S.avancer(m); assert.ok(Array.isArray(m.feux) && Array.isArray(m.interventions));
}
console.log('secours : équipes, évacuation, incendies, entraide, risques, feux de forêt, IA — OK');
