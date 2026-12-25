// Vérifie les courbes (historique.js), les grands événements (grands_evenements.js) et les maires de quartier (maires.js) sur la vraie carte.
//   node tests/ville/idees.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as H from '../../src/ville/historique.js';
import * as Gd from '../../src/ville/grands_evenements.js';
import * as Ma from '../../src/ville/maires.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const monde = (joueur = 0) => S.creerMonde(carte, joueur, 7, { catastrophes: 'aucune' });
/** Pose un quartier en service près du centre (sans les règles de terrain : elles ont leurs tests). */
const poser = (m, i, type, niveau = 1) => { const c = C[i.quartiers[0].c].v.find(n => C[n].sol && !S.quartierEn(m, n)), q = { type, c, niveau, etat: 'actif', specs: [], bon: 0, malus: 0 }; i.quartiers.push(q); S.changer(m); S.calculer(m, i); return q; };

// 1. l'historique : mensuel, puis de plus en plus espacé ; cent ans tiennent en peu de place ; les repères sont là, sans doublon
{
  const m = monde(), i = m.iles[0]; let n = 0;
  for (m.mois = 1; m.mois <= 1200; m.mois++) { i.pop = m.mois * 10; i.tresor = -m.mois * 1000; m.evenements = m.mois % 50 ? [] : [{ type: 'seisme', ile: 0 }, { type: 'seisme', ile: 0 }, { type: 'canicule', ile: 0 }]; H.relever(m); n = Math.max(n, m.histo.mois.length); }
  m.mois--; const t = m.histo.mois, P = H.serie(m, 0, 'pop');
  assert.ok(n <= 115, `${n} dates au plus`); assert.ok(JSON.stringify(m.histo).length < 45000, `${JSON.stringify(m.histo).length} caractères pour 100 ans`);
  assert.equal(t[0], 1); assert.equal(t.at(-1), 1200); assert.ok(t.at(-1) - t.at(-24) === 23, 'les deux dernières années mois par mois'); assert.ok(t.every((x, k) => !k || x > t[k - 1]));
  t.forEach((x, k) => assert.equal(P[k], x * 10)); assert.equal(H.serie(m, 0, 'tresor').at(-1), -1200000);
  assert.equal(m.histo.marques[0].length, 24); assert.deepEqual(m.histo.marques[0].at(-1), [1200, 'seisme']); assert.ok(m.histo.marques[0].every(([, x]) => x === 'seisme'));
  assert.deepEqual(S.charger(S.sauver(m), carte).histo, m.histo);
}
// 2. les Jeux : candidature du joueur, vote, préparation, fête prête (recettes, touristes, opinion, prestige) ou ratée
const jusquA = (m, mois) => { while (m.mois < mois) { m.mois++; for (const i of m.iles) { i.finances = {}; i.evts = {}; } Gd.mois(m); } };
const jeux = (pret) => {
  const m = monde(), i = m.iles[0]; i.tresor = 50000; m.mois = 34; assert.match(Gd.candidater(m, i), /Pas de candidature/);
  for (const x of m.iles) if (x !== i) { x.pop = 100; } // (aucune rivale)
  jusquA(m, 35); assert.equal(m.grand.type, 'jeux'); assert.deepEqual(m.grand.candidats, []); assert.equal(Gd.candidater(m, i), ''); assert.equal(i.tresor, 47000); assert.match(Gd.candidater(m, i), /déjà/);
  jusquA(m, 41); assert.equal(m.grand.phase, 'preparation'); assert.equal(m.grand.hote, 0); assert.equal(i.tresor, 55000);
  assert.ok(Gd.exigences(i, 'jeux').slice(0, 2).every(e => !e.ok)); if (pret) { poser(m, i, 'divertissement', 2); poser(m, i, 'tourisme', 2); }
  const rel = S.relation(m, 0, 1), tr = i.tresor, a = m.iles.map(() => 100); jusquA(m, 65); Gd.elan(m, a);
  assert.equal(m.mois % 12, 5, 'la fête commence en juin'); assert.equal(m.grand.phase, 'fete'); assert.equal(m.grand.pret, pret); assert.ok(pret ? i.evts.jeux && i.finances.grand > 0 && i.tresor > tr && a[0] === 240 : i.evts.fiasco && i.tresor === tr && a[0] === 120); assert.equal(a[1], 100);
  jusquA(m, 68); assert.ok(!m.grand); assert.deepEqual(m.palmares, [{ type: 'jeux', mois: 65, ile: 0, pret }]); assert.equal(Math.sign(S.relation(m, 0, 1) - rel), pret ? 1 : -1);
  const b = [100, ...a.slice(1)]; Gd.elan(m, b); assert.equal(Math.round(b[0]), pret ? 115 : 85);
  jusquA(m, 131); assert.equal(m.grand.type, 'expo', 'huit ans plus tard, l’Exposition'); jusquA(m, 137); assert.ok(!m.grand, 'sans candidate : pas d’Exposition'); return m;
};
jeux(true); jeux(false);
// 3. les IA candidatent et s'y préparent ; un vote ne va jamais à soi-même ; rien ne bloque sans joueur
{
  let hotes = 0, prets = 0;
  for (const g of [1, 2, 3]) { const m = S.creerMonde(carte, null, g, { catastrophes: 'aucune' }); while (m.mois < 69) S.avancer(m); hotes += m.palmares?.length || 0; prets += m.palmares?.filter(p => p.pret).length || 0; }
  assert.ok(hotes >= 2, `${hotes} fêtes sur 3 parties`); console.log(`  ${hotes} fêtes en 3 parties d'IA, ${prets} prêtes à temps`);
}
// 4. les maires : rien par défaut ; l'enveloppe est tenue ; réparations d'abord ; le caractère décide ; remercié, il ne fait plus rien
{
  const m = monde(), i = m.iles[0]; i.tresor = 1e6; const q = poser(m, i, 'campus'), e = poser(m, i, 'energie'), mois = (n) => { while (n--) Ma.mois(m); };
  mois(12); assert.ok(!q.maire && q.niveau === 1 && !q.specs.length, 'sans maire, rien ne bouge'); assert.ok(Ma.nommer(i, i.quartiers[0].c, 'savant'), 'pas de maire au centre-ville'); assert.ok(Ma.nommer(i, q.c, 'inconnu'));
  assert.equal(Ma.nommer(i, q.c, 'batisseur'), ''); q.degats = 3; const r = S.coutReparation(q); let t = i.tresor;
  mois(1); assert.ok(!q.degats, 'il répare d’abord'); assert.equal(t - i.tresor, r); assert.match(m.journal[0].texte, /Maire de quartier \(Campus\) : réparations/);
  const c = S.coutAmelioration(q); let n = 0; while (q.niveau === 1 && n < 20) { mois(1); n++; } assert.equal(n, Math.ceil((c + r) / 1000) - 1, 'il attend que son enveloppe suffise'); assert.ok(q.maire.reste >= 0);
  q.etat = 'actif'; t = i.tresor = 2000; mois(24); assert.equal(i.tresor, t, 'jamais sous la réserve'); assert.equal(q.maire.reste, 12000, 'l’enveloppe gardée est bornée'); assert.equal(Ma.reglerMaire(i, q.c, 99999), ''); assert.equal(q.maire.max, Ma.ENVELOPPE.max);
  assert.equal(Ma.remercier(i, q.c), ''); i.tresor = 1e6; mois(24); assert.equal(i.tresor, 1e6); assert.ok(!q.maire);
  e.niveau = 2; S.calculer(m, i); Ma.nommer(i, e.c, 'ecologiste'); const p = Ma.projet(m, i, e); assert.ok(p && !/thermique|charbon|gaz/i.test(p.texte), p?.texte); assert.ok(!('_conseil' in i) || i._conseil === undefined);
}
console.log('idees : courbes, grands événements et maires, tout va bien');
