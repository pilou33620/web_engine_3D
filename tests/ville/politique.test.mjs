// La politique d'une île (src/ville/politique.js), sans rendu : registre des lois, coût, effets, opinion, élections gagnée et perdue, mandat bloqué.
//   node tests/ville/politique.test.mjs
import assert from 'assert/strict';
import * as P from '../../src/ville/politique.js';

// le registre : 4 familles, environ 4 lois chacune, chaque loi complète ; un jeu peut en ajouter
const L = Object.entries(P.LOIS);
for (const f of Object.keys(P.FAMILLES)) assert.ok(L.filter(([, l]) => l.famille === f).length >= 4, `famille ${f}`);
for (const [id, l] of L) {
  assert.ok(l.nom && l.icone && l.desc && l.cout >= 0 && P.FAMILLES[l.famille], id);
  for (const g of Object.keys(l.avis)) assert.ok(P.GENRES[g], `${id} : genre ${g}`);
  assert.ok(Object.values(l.avis).some(x => x > 0) && Object.values(l.avis).some(x => x < 0), `${id} plaît aux uns, déplaît aux autres`);
}
P.LOIS.essai = { famille: 'economie', nom: 'Essai', icone: '🧪', desc: '', cout: 100, bonus: { impots: 0.1 }, avis: { habitat: 20 } };

// voter, abroger, coût
const ile = {}; P.normaliser(ile);
assert.deepEqual([ile.lois, ile.opinion, ile.mandat.bloque], [[], 55, false]);
assert.equal(P.voter(ile, 'essai'), ''); assert.match(P.voter(ile, 'essai'), /Déjà/); assert.match(P.voter(ile, 'rien'), /inconnue/);
assert.equal(P.voter(ile, 'police_proximite'), '');
assert.equal(P.coutLois(ile.lois, 10000), 300, 'coût pour 10 000 habitants');
assert.equal(P.coutLois(ile.lois, 20000), 600, 'proportionnel à la population');
assert.equal(P.coutLoi('essai', 0), 30, 'au moins 30 %');
assert.equal(P.abroger(ile, 'essai'), ''); assert.match(P.abroger(ile, 'essai'), /Pas/);

// effets : bonus et voisinage de l'île, valeurs d'un quartier par genre ('*' : tous ; 'conso.dechets' : une ressource)
assert.deepEqual(P.effets(['essai', 'police_proximite', 'anti_catastrophes']), { bonus: { impots: 0.1, sante: 0.15 }, recu: { securite: 2 } });
const v = { emplois: 100, logement: 1000, prod: { biens: 10 }, conso: { elec: 10, dechets: 8 } };
P.ajuster(v, 'industrie', ['semaine_4_jours', 'subventions_industrie', 'tri_obligatoire']);
assert.equal(Math.round(v.emplois), 121, 'emplois +10 % (tous) puis +10 % (industrie)');
assert.equal(Math.round(v.prod.biens * 100), 1035, 'prod −10 % puis +15 %');
assert.deepEqual([v.conso.elec, v.conso.dechets], [10, 6], 'seuls les déchets baissent');
assert.equal(v.logement, 1000);

// l'opinion : services, impôts et lois, cadre de vie, événements ; par quartier et pour l'île
const bien = { chomage: 0, manques: {}, bouchons: 0, impots: 0, loisirs: 0.5, sinistres: 0, evts: {} };
const Q = [{ genre: 'habitat', cadre: 5, mer: true, poids: 3000 }, { genre: 'industrie', cadre: 0, poids: 1000 }];
const o = P.opinion([], bien, Q);
assert.deepEqual(o.quartiers, [72, 65]); assert.equal(o.cible, 70.3); assert.deepEqual(o.poids, { habitat: 3000, industrie: 1000 });
const mal = P.opinion([], { ...bien, chomage: 0.2, manques: { elec: 0.5 }, impots: 6, evts: { greve: 2, scandale: 1 } }, Q);
assert.ok(mal.cible < 35 && mal.causes.services < 0 && mal.causes.lois < 0 && mal.causes.evenements === -18, JSON.stringify(mal.causes));
const lois = P.opinion(['semaine_4_jours'], bien, Q);
assert.ok(lois.quartiers[0] > o.quartiers[0] && lois.quartiers[1] < o.quartiers[1], 'la loi plaît aux logements, déplaît à l’industrie');
assert.ok(P.popularite('semaine_4_jours', o.poids) > 0 && P.popularite('quotas_pollution', { industrie: 1 }) < 0);
assert.equal(P.opinion([], bien, []).cible, 65, 'sans quartier : les causes de l’île');

// le mois : lissage, fête en juillet, élection tous les 48 mois
const hasard = (x) => () => x, journal = [], N = (t, g) => journal.push([t, g]);
const j = {}; P.normaliser(j); j._opinion = { cible: 80 };
P.mois(j, 5, hasard(0.5), N); assert.equal(j.opinion, 61.3, 'un quart du chemin');
P.mois(j, 6, hasard(0.5), N); assert.ok(j.evts.fete && /Fête/.test(journal.at(-1)[0]), 'fête nationale');
assert.equal(P.avantElection(47), 1); assert.equal(P.avantElection(48), 48);
j.opinion = 70; P.mois(j, 48, hasard(0.5), N);
assert.equal(j.mandat.bloque, false); assert.match(journal.at(-1)[0], /réélu/);
// élection perdue : mandat bloqué, pas de nouvelle loi (abroger reste permis), jusqu'à l'élection suivante
j.opinion = 30; j._opinion = { cible: 30 }; P.mois(j, 96, hasard(0.5), N);
assert.deepEqual([j.mandat.bloque, j.mandat.score], [true, 30]); assert.match(journal.at(-1)[0], /battu.*bloqué/);
assert.match(P.voter(j, 'patrimoine'), /bloqué/);
j.opinion = 75; j._opinion = { cible: 75 }; P.mois(j, 144, hasard(0.5), N); assert.equal(j.mandat.bloque, false, 'réélu : débloqué');
assert.equal(P.voter(j, 'patrimoine'), '');

// l'IA : vote une loi populaire chez elle (riche), abroge la plus chère (dans le rouge), rien en mandat bloqué
const ia = {}; P.normaliser(ia); ia._opinion = { cible: 60, poids: { industrie: 5, habitat: 1 } };
P.mois(ia, 15, hasard(0.9), N, { ia: true, tresor: 50000, pop: 8000 });
assert.deepEqual(ia.lois, ['subventions_industrie'], 'une île industrielle subventionne son industrie');
P.mois(ia, 16, hasard(0.9), N, { ia: true, tresor: -100, pop: 8000 }); assert.deepEqual(ia.lois, [], 'dans le rouge : abrogée');
ia.mandat.bloque = true; P.mois(ia, 27, hasard(0.9), N, { ia: true, tresor: 50000, pop: 8000 }); assert.deepEqual(ia.lois, []);
delete P.LOIS.essai;
console.log(`politique : ${L.length} lois, opinion, élections, IA — OK`);
