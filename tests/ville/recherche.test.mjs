// L'IA des spécialisations, de la recherche et des brevets (spécification des IA, § 4).   node tests/ville/recherche.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as D from '../../src/ville/ia/dirigeants.js';
import * as Sp from '../../src/ville/ia/specialisation.js';
import * as Env from '../../src/ville/environnement.js';
import { TYPES } from '../../src/ville/donnees.js';
import { specialitesDe } from '../../src/ville/specialites.js';
const MOIS = Number(process.argv[2] || 120);
const grid = carteArchipel(), fl = new Set(grid.chains.flat());
const carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
const monde = (g = 5) => { const m = S.creerMonde(carte, 0, g); D.attribuer(m); return m; };
const dirige = (m, ile, cle) => { ile.dirigeant = { cle, genes: { ...D.DIRIGEANTS[cle].genes } }; };
/** Pose un quartier en service, au niveau n, sur une case libre collée à la ville (côte si cote). */
function poser(m, ile, type, n = 2, specs = [], cote = false) {
  const c = carte.iles[ile.id].cases.find(i => C[i].sol && !S.quartierEn(m, i) && (cote ? C[i].cote : C[i].v.some(v => S.quartierEn(m, v)?.ile === ile))); // (le port : n'importe où sur la côte)
  ile.tresor += 50000; assert.equal(S.construire(m, ile, type, c), '', type); ile.tresor -= 50000;
  const q = ile.quartiers.at(-1); Object.assign(q, { niveau: n, etat: 'actif', specs }); S.changer(m); S.calculer(m, ile); return q;
}

// la recherche d'une Savante commence par informatique ou une technologie de son profil
{
  const m = monde();
  for (const ile of m.iles.filter(i => i.ia)) {
    dirige(m, ile, 'savante');
    const id = Sp.choixTechIA(m, ile), duProfil = Object.keys(TYPES).flatMap(specialitesDe).some(s => s.tech === id && s.profils?.includes(ile.profil));
    assert.ok(id === 'informatique' || duProfil, `${ile.nom} (${ile.profil}) : la Savante commence par ${id}`);
  }
}
// un logement bloqué au niveau 2 reçoit une école
{
  const m = monde(), ile = m.iles.find(i => i.ia); ile.tresor = 40000;
  const q = poser(m, ile, 'residentiel', 2);
  assert.equal(Sp.choixSpecialite(m, ile, q)[0].s.id, 'ecole', 'école notée en premier');
  Sp.specialisations(m, ile);
  assert.deepEqual(q.specs, ['ecole'], 'école posée');
}
// une île mal vue pour son CO₂ choisit du propre, électricité en manque ou non, quel que soit son dirigeant
for (const cle of D.CLES) {
  const m = monde(), ile = m.iles.find(i => i.profil === 'energie'); dirige(m, ile, cle); ile.tresor = 40000;
  const q = poser(m, ile, 'energie', 2);
  ile.malVue = true;
  assert.ok(Env.propre(Sp.choixSpecialite(m, ile, q)[0].s), `${cle} mal vu : du propre`);
  ile.ratio.elec = 0.8;
  assert.ok(Env.propre(Sp.choixSpecialite(m, ile, q)[0].s), `${cle} mal vu, électricité en manque : du propre`);
  ile.malVue = false;
  assert.equal(Sp.choixSpecialite(m, ile, q)[0].s.id, 'thermique', `${cle} : la plus productive quand l'électricité manque`);
}
// changer d'avis : une décharge inutile (déchets en surplus) est retirée après 12 mois, jamais par un Gardien
for (const cle of ['conquerant', 'gardien']) {
  const m = monde(), ile = m.iles.find(i => i.ia); dirige(m, ile, cle); ile.tresor = 40000;
  const q = poser(m, ile, 'dechets', 2, ['decharge']);
  for (let k = 0; k < 14; k++) { m.mois++; ile.bilan.dechets.solde = 300; Sp.specialisations(m, ile); ile.tresor = 40000; } // (déchets traités bien au-delà du besoin)
  if (cle === 'gardien') assert.deepEqual(q.specs, ['decharge'], 'le Gardien garde sa spécialité');
  else { assert.ok(!q.specs.includes('decharge'), 'le Conquérant retire la décharge'); assert.ok(ile.specIA.bannis[`${q.c}~decharge`] > m.mois, 'mémoire sauvegardée'); assert.ok(ile.pensees.some(p => /retirée/.test(p.texte))); }
}
// brevets : une Savante à court d'argent vend à une île amie qui en manque ; pas un Pionnier, ni à une île peu amie
for (const [cle, rel, vend] of [['savante', 30, true], ['marchand', 30, true], ['pionnier', 30, false], ['savante', 10, false]]) {
  const m = monde(), [a, b] = m.iles.filter(i => i.ia && carte.iles[i.id].cases.some(c => C[c].cote && C[c].sol));
  dirige(m, a, cle); poser(m, a, 'port', 1, [], true); poser(m, b, 'port', 1, [], true);
  m.rel[S.cle(a.id, b.id)] = rel; a.tresor = 5000; b.tresor = 60000;
  a.bilan.brevets.solde = 4; b.bilan.brevets.solde = -3;
  Sp.specialisations(m, a);
  assert.equal(m.contrats.some(c => c.de === a.id && c.vers === b.id && c.res === 'brevets'), vend, `${cle}, relation ${rel} : vente ${vend}`);
}
// déterminisme : deux parties de même graine sont identiques
{
  const jouer = () => { const m = monde(3); for (let k = 0; k < 24; k++) S.avancer(m); return S.sauver(m); };
  assert.equal(jouer(), jouer(), 'même graine, même partie');
}
// la Savante a le plus de technologies (moyenne par dirigeant, 3 graines × MOIS mois)
{
  const tot = {};
  for (const g of [1, 2, 3]) {
    const m = monde(g); for (let k = 0; k < MOIS; k++) S.avancer(m);
    for (const i of m.iles.filter(x => x.ia)) (tot[i.dirigeant.cle] ||= []).push(i.techs.length);
  }
  const moy = Object.fromEntries(Object.entries(tot).map(([c, l]) => [c, l.reduce((a, b) => a + b, 0) / l.length]));
  console.log('technologies par dirigeant :', Object.entries(moy).map(([c, x]) => `${c} ${x.toFixed(1)}`).join(', '));
  assert.ok(Object.values(moy).every(x => x <= moy.savante), 'la Savante a le plus de technologies');
}
console.log('recherche.test : ok');
