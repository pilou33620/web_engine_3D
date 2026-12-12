// Vérifie le Trésorier, la Gestion de crise et la difficulté des IA (src/ville/ia/tresorier.js, crise.js ; gestion.js DIFFICULTES).
//   node tests/ville/tresorier.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as G from '../../src/ville/gestion.js';
import { frapper } from '../../src/ville/catastrophes.js';
import * as D from '../../src/ville/donnees.js';
import { DIRIGEANTS, reserve, attribuer } from '../../src/ville/ia/dirigeants.js';
import * as T from '../../src/ville/ia/tresorier.js';
import * as K from '../../src/ville/ia/crise.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat());
const carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i));
const monde = (graine = 7, options) => S.creerMonde(carte, 0, graine, options);
const diriger = (ile, cle) => { ile.dirigeant = { cle, genes: { ...DIRIGEANTS[cle].genes } }; };
const proche = (a, b) => Math.abs(a - b) < 1e-6;

// 1. réserve, « riche », plafond et taux d'emprunt du Gardien et du Conquérant (tableau du § 5)
{
  const m = monde(), [g, c] = [m.iles[1], m.iles[2]]; diriger(g, 'gardien'); diriger(c, 'conquerant');
  for (const [ile, R, RI, P, tx] of [[g, 7200, 68500, 12500, 5.3], [c, 3000, 47500, 47500, 9.5]]) {
    assert.ok(proche(reserve(m, ile), R) && proche(T.riche(m, ile), RI) && proche(T.plafondIA(m, ile), P) && proche(T.tauxMax(m, ile), tx), `${ile.dirigeant.cle} : ${reserve(m, ile)} / ${T.riche(m, ile)} / ${T.plafondIA(m, ile)} / ${T.tauxMax(m, ile)}`);
  }
  // les 4 conditions : une petite île saine (un petit prêt en cours) ; le Gardien refuse un taux que le Conquérant accepte
  const pret = (id) => ({ id, montant: 5000, reste: 5000, taux: 5, mensualite: 95, mois: 60, debut: 0 });
  for (const ile of [g, c]) Object.assign(ile, { tresor: 9000, bonheur: 45, pop: 2000, finances: { impots: 1200 }, prets: [pret(ile.id)] });
  assert.match(T.refusEmprunt(m, c, 8000, 0.2), /ni urgent/, 'condition 1 : ni urgent ni rentable');
  assert.equal(T.refusEmprunt(m, c, 8000, 0.2, 300), '', 'condition 1 : rentable en moins de 36 mois');
  const tx = G.offreEmprunt(m, g, 7000, 60).taux; assert.ok(tx > 5.3 && tx <= 9.5, `taux ${tx} %`);
  assert.match(T.refusEmprunt(m, g, 8000, 1), /taux/, 'condition 4 : le Gardien refuse le taux'); assert.equal(T.refusEmprunt(m, c, 8000, 1), '', 'le Conquérant accepte');
  c.bonheur = 40; assert.match(T.refusEmprunt(m, c, 8000, 1), /bonheur/, 'condition 3 : bonheur ≥ 45'); c.bonheur = 45;
  c.finances.impots = 300; assert.match(T.refusEmprunt(m, c, 8000, 1), /mensualité/, 'condition 2 : mensualité < 25 % du revenu net'); c.finances.impots = 1200;
  g.pop = 20000; assert.match(T.refusEmprunt(m, g, 20000, 1), /plafond du dirigeant/, 'plafond du Gardien : 12 500 €'); g.pop = 2000;
  const avant = c.tresor; assert.ok(T.accepterEmprunt(m, c, 8000, 1) && c.tresor > avant && c.prets.length === 2, 'emprunt contracté');
  c.prets[1].reste = 30000; c.pop = 30000; assert.match(T.refusEmprunt(m, c, 8000, 1), /autre prêt/, 'condition 3 : aucun prêt de plus de la moitié du plafond');
  // remboursement anticipé : trésor > riche + 2 × capital (Gardien : 1,2 ×)
  c.prets = [c.prets[1]]; c.tresor = T.riche(m, c) + 1.5 * c.prets[0].reste; assert.ok(!T.choixTresorier(m, c).some(p => p.action === 'rembourser'));
  c.tresor = T.riche(m, c) + 2.1 * c.prets[0].reste; assert.ok(T.choixTresorier(m, c).some(p => p.action === 'rembourser'), 'Conquérant : dès 2 ×');
  g.prets = [{ ...c.prets[0], id: 99 }]; g.tresor = T.riche(m, g) + 1.5 * g.prets[0].reste; assert.ok(T.choixTresorier(m, g).some(p => p.action === 'rembourser'), 'Gardien : dès 1,2 ×');
  // risque (conseiller) : une phrase quand la dépense ferait plonger le trésor
  g.tresor = 10000; g.finances = { impots: -500 }; assert.match(T.risque(m, g, 6000), /sous 0 € dans [1-9] mois/); g.finances = { impots: 2000 }; assert.equal(T.risque(m, g, 1000), '');
  console.log('OK  réserve, riche, plafond, taux, 4 conditions, remboursement, risque');
}
// 2. grève : aucune hausse d'impôts ; réparations dans l'ordre (énergie avant les logements)
{
  const m = monde(), i = m.iles[3]; diriger(i, 'batisseuse'); S.avancer(m);
  Object.assign(i, { tresor: 100, bonheur: 60, taux: 10 }); i.evts.greve = 2;
  assert.ok(!T.choixTresorier(m, i).some(p => p.action === 'impots' && p.taux > 10), 'grève : pas de hausse');
  delete i.evts.greve; assert.equal(T.choixTresorier(m, i).find(p => p.action === 'impots')?.taux, 11, 'sous la réserve : +1 point');
  const C = carte.cases, libres = C.filter(c => c.ile === i.id && c.sol && !S.quartierEn(m, c.i));
  const res = { type: 'residentiel', c: libres[0].i, niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0, degats: 3 }, en = { ...res, type: 'energie', c: libres[1].i, niveau: 1 };
  i.quartiers.push(res, en); m._occ = null; S.calculer(m, i); i.tresor = 1e5;
  assert.deepEqual(T.choixTresorier(m, i).filter(p => p.action === 'reparer').map(p => p.c).slice(0, 2), [en.c, res.c], 'énergie réparée avant les logements');
  console.log('OK  grève, ordre des réparations');
}
// 3. 3 graines × 10 ans : aucune faillite, impôts entre 5 et 15 % et ±1 point par mois au plus ; choixTresorier ne modifie pas le monde
for (const graine of [1, 2, 3]) {
  const m = monde(graine); let pire = 0;
  for (let k = 0; k < 120; k++) {
    const avant = m.iles.map(i => i.taux); S.avancer(m);
    for (const i of m.iles.filter(i => i.ia)) { pire = Math.max(pire, Math.abs(i.taux - avant[i.id])); assert.ok(i.taux >= 5 && i.taux <= 15, `${i.nom} : impôts ${i.taux} %`); assert.ok(!G.enFaillite(i) && !i.faillite, `${i.nom} en faillite (graine ${graine})`); }
    if (k === 60) { const s = S.sauver(m), a = m.alea; for (const i of m.iles) { T.choixTresorier(m, i); T.risque(m, i, 5000); K.demandeAide(m, i); } assert.ok(S.sauver(m) === s && m.alea === a, 'choixTresorier ne modifie pas le monde'); }
  }
  assert.ok(pire <= 1, `impôts : ${pire} points en un mois`);
  const ia = m.iles.filter(i => i.ia);
  console.log(`OK  graine ${graine} : 10 ans sans faillite, pop IA ${Math.round(ia.reduce((s, i) => s + i.pop, 0) / ia.length)}, trésor min ${Math.round(Math.min(...ia.map(i => i.tresor)))} €`);
}
// 4. mode survie : une île mise à −22 000 € remonte sans faire faillite
{
  const m = monde(5); for (let k = 0; k < 36; k++) S.avancer(m);
  const f0 = D.FAILLITE; D.regler({ FAILLITE: -30000 }); // (le mode survie, calibré à −20 000 €, sous l'ancien seuil : la faillite du joueur est passée à −10 000 €)
  const i = m.iles.filter(x => x.ia).sort((a, b) => b.pop - a.pop)[0]; i.tresor = -22000; i.prets = [];
  const P = T.choixTresorier(m, i);
  assert.ok(P.filter(p => p.action === 'budget').every(p => p.valeur === 0.8 || p.valeur >= 1) && P.some(p => p.action === 'budget'), 'services à 80 %');
  assert.ok(i.taux === 13 || P.some(p => p.action === 'impots' && Math.abs(p.taux - 13) < Math.abs(i.taux - 13)), 'impôts vers 13 %');
  assert.equal(T.tresorier(m, i), true, 'aucune dépense non vitale'); assert.ok(i.pensees.some(p => /survie/.test(p.texte)));
  let min = i.tresor; for (let k = 0; k < 24; k++) { S.avancer(m); min = Math.min(min, i.tresor); assert.ok(!G.enFaillite(i), `survie : ${i.nom} en faillite (${i.tresor} €)`); }
  assert.ok(i.tresor > -15000, `survie efficace : ${Math.round(i.tresor)} € après 2 ans (au plus bas ${Math.round(min)} €)`); D.regler({ FAILLITE: f0 });
  console.log(`OK  survie : ${i.nom} de −22 000 € à ${Math.round(i.tresor)} € en 2 ans (au plus bas ${Math.round(min)} €)`);
}
// 5. le Gardien subit moins de dégâts qu'un Conquérant après les mêmes catastrophes (mêmes îles, même hasard)
{
  const part = (cle) => {
    let touches = 0, total = 0;
    for (const graine of [3, 4]) {
      const m = monde(graine, { catastrophes: 'aucune' }); for (const i of m.iles) if (i.ia) diriger(i, cle);
      for (let k = 0; k < 72; k++) S.avancer(m);
      for (const i of m.iles.filter(i => i.ia)) for (const type of ['seisme', 'tornade', 'razdemaree']) {
        let x = i.id * 97 + graine; const A = () => { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296; };
        const n = i.quartiers.filter(q => q.etat === 'actif' && q.type !== 'centre').length;
        touches += frapper(m, A, () => {}, type, i).length; total += n;
        for (const q of i.quartiers) { delete q.degats; if (q.etat === 'ruine') q.etat = 'actif'; } // (on remet l'île en état pour la suivante)
      }
    }
    return touches / total;
  };
  const g = part('gardien'), c = part('conquerant');
  assert.ok(g < c, `Gardien ${(g * 100).toFixed(1)} % de quartiers touchés, Conquérant ${(c * 100).toFixed(1)} %`);
  console.log(`OK  dégâts : Gardien ${(g * 100).toFixed(1)} % des quartiers touchés, Conquérant ${(c * 100).toFixed(1)} %`);
}
// 6. crise : menace, annonces (canicule un mois avant), demande d'aide (Marchand oui, Conquérant non)
{
  const m = monde(6), i = m.iles[4]; diriger(i, 'marchand'); S.avancer(m);
  m.alertes.push({ type: 'crue', mois: m.mois + 1, iles: [i.id] }); i.crises = [m.mois - 3];
  K.crise(m, i); assert.ok(proche(i._menace, 1.3), `menace ${i._menace}`);
  for (const j of m.iles) if (j !== i) m.rel[S.cle(i.id, j.id)] = 50;
  assert.equal(K.demandeAide(m, i)?.de, i.id, 'le Marchand demande toujours de l’aide');
  diriger(i, 'conquerant'); assert.equal(K.demandeAide(m, i), null, 'le Conquérant jamais');
  const mc = monde(9); let annoncee = 0, ok = 0;
  for (let k = 0; k < 120; k++) { const a = mc.alertes.some(x => x.type === 'canicule'); S.avancer(mc); if (mc.meteo === 'canicule') { annoncee++; if (a) ok++; } }
  assert.ok(annoncee > 0 && ok === annoncee, `canicules annoncées un mois avant (${ok}/${annoncee})`);
  console.log(`OK  crise : menace, aide, ${annoncee} canicules annoncées`);
}
// 7. difficulté : plus de trésor ni de rivalité bonus pour les IA, mêmes emprunts ; le joueur garde ses aides ; pause en facile
{
  const [f, n, d] = ['facile', 'normal', 'difficile'].map(x => monde(1, { difficulte: x }));
  for (const w of [f, n]) for (const i of w.iles.filter(i => i.ia)) { assert.equal(i.tresor, d.iles[i.id].tresor, 'trésor IA identique'); assert.equal(i.rivalite, d.iles[i.id].rivalite, 'rivalité identique'); }
  assert.ok(f.iles[0].tresor > n.iles[0].tresor && n.iles[0].tresor > d.iles[0].tresor, 'le joueur garde son trésor selon la difficulté');
  assert.equal(G.offreEmprunt(f, f.iles[2], 10000, 24).taux, G.offreEmprunt(d, d.iles[2], 10000, 24).taux, 'IA : même taux');
  assert.ok(G.plafondEmprunt(f, f.iles[0]) > G.plafondEmprunt(d, d.iles[0]), 'joueur : plafond selon la difficulté');
  for (const k of Object.keys(G.DIFFICULTES)) assert.ok(!('tresorIA' in G.DIFFICULTES[k]) && !('rivalite' in G.DIFFICULTES[k]) && !('pause' in G.DIFFICULTES[k]), k);
  attribuer(f); f.mois = 8; const i = f.iles[1]; i.tresor = 30000; assert.equal(T.tresorier(f, i), true, 'facile : un mois de pause sur 4');
  attribuer(n); n.mois = 8; n.iles[1].tresor = 30000; assert.equal(T.tresorier(n, n.iles[1]), false, 'normal : pas de pause');
  console.log('OK  difficulté sans bonus caché');
}
