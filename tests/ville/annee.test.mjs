// La pêche, la sécheresse, le caractère des quartiers, les missions spatiales et le journal de l'année (option « vie »).   node tests/ville/annee.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Sech from '../../src/ville/secheresse.js';
import * as Car from '../../src/ville/caractere.js';
import * as Esp from '../../src/ville/espace.js';
import * as An from '../../src/ville/annee.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, rien = () => {};
/** Une ville posée à la main autour du centre ; un type suivi de « ! » se pose sur la côte. */
function ville(types, monde = {}) {
  const m = S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', vie: true, ...monde }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [...vu]; j.tresor = 1e6;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); }
  if (!types.includes('energie')) types = [...types, 'energie'];
  types.forEach((t, k) => j.quartiers.push({ type: t, c: file[k + 1], niveau: t === 'energie' ? 3 : 2, etat: 'actif', specs: [], bon: 0, malus: 0 })); j.pop = 5000; m._occ = null; S.calculer(m, j); return { m, j, q: (t) => j.quartiers.find(q => q.type === t) };
}
{ // la pêche : dix bateaux vident la mer en deux ans, quatre la laissent revivre et rapportent davantage à la longue
  const { m, j, q } = ville(['port', 'residentiel']), p = q('port'); p.niveau = 3; assert.match(S.reglerPeche(m, j, q('residentiel').c, 2), /port/); assert.match(S.reglerPeche(m, j, p.c, 11), /10 bateaux au plus/); assert.match(S.reglerPeche(m, j, p.c, 1.5), /Inconnu/);
  const faim = j.bilan.alimentation.prod; assert.equal(S.reglerPeche(m, j, p.c, 10), ''); assert.ok(j.bilan.alimentation.prod > faim + 10); assert.ok(S.prevoirPeche(j, 10) < 0.25 && S.prevoirPeche(j, 4) > 0.55);
  const dits = [], { mois } = await import('../../src/ville/peche.js'), an = (n) => { for (let k = 0; k < n; k++) mois(j, t => dits.push(t)); }; an(24); assert.ok(S.poisson(j) < 0.3, `${S.poisson(j)}`); assert.match(dits.at(-1), /vides/); S.calculer(m, j); const vide = j.bilan.alimentation.prod;
  S.reglerPeche(m, j, p.c, 4); an(36); assert.ok(S.poisson(j) > 0.45); assert.match(dits.at(-1), /revenus/); assert.equal(dits.length, 2); S.calculer(m, j); assert.ok(j.bilan.alimentation.prod > vide); S.reglerPeche(m, j, p.c, 0); an(60); assert.equal(j.poisson, undefined, 'les bancs sont refaits');
}
{ // la sécheresse : moins d'eau au château d'eau, les piscines boivent ; chaque restriction en rend autant qu'annoncé, et coûte ce qu'elle dit ; tout se lève avec la pluie
  const { m, j, q } = ville(['aqueduc', 'agricole', 'parc', 'residentiel', 'residentiel', 'energie', 'energie', 'energie']), dits = [], S0 = () => j.bilan.eau.solde, avant = S0(), jour = () => Sech.mois(m, j, t => dits.push(t), () => S.calculer(m, j)); assert.match(S.restreindre(m, j, 'champs', true), /Pas de sécheresse/);
  jour(); assert.equal(j.secheresse, undefined); j.evts.canicule = 1; m.mois = 6; jour(); assert.equal(j.secheresse, 9); assert.ok(S0() < avant - 30); assert.equal(m.evenements.at(-1).type, 'secheresse');
  for (const id in S.RESTRICTIONS) { const s = S0(), rend = S.eauRendue(j, id); assert.ok(rend > 0, id); assert.equal(S.restreindre(m, j, id, true), ''); assert.ok(Math.abs(S0() - s - rend) <= 2, `${id} : ${S0() - s} / ${rend}`); assert.ok(Math.abs(S.eauRendue(j, id) - rend) <= 1, id); }
  const a = S.valeurs(q('agricole'), j).prod.alimentation; S.restreindre(m, j, 'champs', false); assert.ok(S.valeurs(q('agricole'), j).prod.alimentation > a * 2); delete j.evts.canicule; m.mois = 8; jour(); assert.ok(j.secheresse); m.mois = 9; jour(); assert.ok(!j.secheresse && !j.restrictions); assert.match(dits.at(-1), /pluie/); S.calculer(m, j); assert.ok(S0() >= avant - 1);
}
{ // le caractère : un an près d'une usine en lofts, et le quartier devient artiste ; un an sans elle, il le perd ; un campus et des bars font un quartier étudiant
  const { m, j, q } = ville(['residentiel', 'industrie', 'commerce']), r = q('residentiel'), u = q('industrie'), dits = [], an = (n) => { for (let k = 0; k < n; k++) Car.mois(m, j, (t) => dits.push(t)); }; an(24); assert.equal(r.caractere, undefined);
  u.usine = 'concert'; u.type = 'theatre'; an(11); assert.equal(r.caractere, undefined); assert.deepEqual(r.ambiance, { id: 'artiste', n: 11 }); const t = j._t.attrait; an(1); assert.equal(r.caractere, 'artiste'); assert.match(dits[0], /artiste/); S.calculer(m, j); assert.ok(j._t.attrait > t);
  delete u.usine; u.type = 'industrie'; an(6); u.usine = 'lofts'; an(1); assert.equal(r.ambiance, undefined, 'l’usine revenue : il reste artiste'); delete u.usine; an(12); assert.equal(r.caractere, undefined);
  u.type = 'campus'; an(12); assert.equal(r.caractere, undefined, 'un campus sans soirées ne suffit pas'); q('commerce').nuit = true; an(12); assert.equal(r.caractere, 'etudiant'); assert.ok(S.raisonsEtudiants(m, j).some(([n]) => /étudiant/.test(n)));
}
{ // l'espace : trois mois de préparation, puis le satellite sert ; des essais coûtent plus cher et ratent moins ; un échec abîme le pas de tir
  const { m, j, q } = ville(['residentiel']); assert.match(S.preparerMission(m, j, 'meteo'), /spatioport/); q('residentiel').type = 'spatioport'; S.calculer(m, j); assert.match(S.preparerMission(m, j, 'lune'), /Inconnu/); assert.ok(S.risqueMission(j, 'meteo', true) < S.risqueMission(j, 'meteo') / 2 && S.coutMission('meteo', true) > S.coutMission('meteo'));
  const t = j.tresor, dits = [], mois = (n) => { for (let k = 0; k < n; k++) { m.mois++; j.finances = {}; Esp.mois(m, j, x => dits.push(x)); } }; assert.equal(S.preparerMission(m, j, 'telecom'), ''); assert.equal(j.tresor, t - S.coutMission('telecom')); assert.match(S.preparerMission(m, j, 'meteo'), /déjà/); j.espace.mission.risque = 0;
  mois(2); assert.ok(j.espace.mission); m.meteo = 'tempete'; mois(3); assert.ok(j.espace.mission, 'pas de tir dans la tempête'); m.meteo = 'clair'; mois(1); assert.ok(S.enOrbite(m, j, 'telecom')); assert.equal(m.evenements.at(-1).ok, true); assert.equal(j.finances.espace, S.MISSIONS_ESPACE.telecom.mensuel); mois(60); assert.ok(!S.enOrbite(m, j, 'telecom')); assert.match(dits.at(-1), /fin de service/);
  S.preparerMission(m, j, 'equipage', true); j.espace.mission.risque = 1; mois(5); assert.ok(!S.enOrbite(m, j, 'equipage')); assert.equal(q('spatioport').degats, Esp.ESPACE.degats); assert.match(dits.at(-1), /sain et sauf/); assert.match(S.preparerMission(m, j, 'meteo'), /réparer/);
  delete q('spatioport').degats; S.preparerMission(m, j, 'telescope'); j.espace.mission.risque = 0; const r = j.bonus.recherche || 0; mois(3); S.calculer(m, j); assert.ok(Math.abs(j.bonus.recherche - r - 0.3) < 1e-9);
}
{ // le journal : ce qui a changé en un an, la meilleure et la pire décision, jugées en les défaisant ; juger ne touche pas à la partie
  const { m, j, q } = ville(['residentiel', 'residentiel', 'commerce', 'industrie', 'dechets', 'aqueduc', 'energie', 'energie', 'energie', 'parc']); j.pop = 4800; An.mois(m, j); assert.equal(j.debutAn.pop, 4800); const libre = m.carte.iles[0].cases.find(c => C[c].sol && C[c].v.some(n => S.quartierEn(m, n)?.q) && !S.quartierEn(m, c));
  j.quartiers.push({ type: 'theatre', c: libre, niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }); S.changer(m); j.taux = 20; j.especes = ['loutre']; q('commerce').arret = 'tram'; j.pop = 8200; m.mois = 12; S.calculer(m, j);
  const D = An.decisions(j.debutAn, j); assert.deepEqual(D.map(d => d.texte), ['Quartier culturel : construire ce quartier', 'Ouvrir des stations de tram', 'Monter les impôts de 9 à 20 %'].map((t, k) => (k === 2 ? D[2].texte : t))); const avant = S.sauver(m), J = An.juger(m, j, D); assert.equal(S.sauver(m), avant); assert.ok(J[0].note > 0, JSON.stringify(J[0])); assert.ok(J[2].bonheur < -10 && J[2].argent > 0, JSON.stringify(J[2]));
  An.mois(m, j); const P = j.annees[0]; assert.equal(P.an, 0); assert.equal(P.apres.pop, 8200); assert.ok(['le tram arrive', 'la loutre revient', 'la ville passe 5 000 habitants'].every(t => P.faits.some(f => f.texte.replace(/\s/g, ' ') === t)), JSON.stringify(P.faits)); assert.ok(P.mieux && P.pire && P.mieux.note > 0 && P.pire.note < 0); assert.equal(m.evenements.at(-1).type, 'annee'); assert.equal(j.debutAn.pop, 8200);
  m.mois = 18; An.mois(m, j); assert.equal(j.annees.length, 1); m.mois = 24; An.mois(m, j); assert.equal(j.annees.length, 2); assert.equal(j.annees[1].mieux, null);
}
{ // une vraie partie, trente ans : une page par an, tout se sauvegarde ; sans l'option, rien
  const m = S.creerMonde(carte, 0, 5, { vie: true, stades: true }), j = m.iles[0]; for (let k = 0; k < 40; k++) S.avancer(m); assert.equal(j.annees.length, 3); assert.equal(S.sauver(S.charger(S.sauver(m), carte)), S.sauver(m)); assert.ok(m.iles.some(i => i.poisson < 1), 'les IA pêchent');
  const n = S.creerMonde(carte, 0, 5, {}); for (let k = 0; k < 14; k++) S.avancer(n); assert.ok(!n.iles[0].annees && !n.iles[0].debutAn && n.iles.every(i => i.poisson == null));
}
{ // une mine démolie dans l'année : le journal la juge encore (il se souvient de ce qu'elle sortait), et un relevé d'avant cette règle ne bloque pas le mois
  const { m, j, q } = ville(['residentiel', 'industrie', 'mine']), x = q('mine'); Object.assign(x, { res: 'fer', reste: 60, garde: 0 }); j.routes = C.filter(k => k.sol && k.ile === 0 && !j.quartiers.some(q => q.c === k.i)).map(k => k.i); S.changer(m); S.calculer(m, j); const A = An.releve(m, j); assert.equal(S.demolir(m, j, x.c), '');
  const lu = (R) => An.juger(m, j, An.decisions(R, j)).find(d => d.type === 'mine'); assert.ok(lu(A).argent < 0, 'elle rapportait'); delete A.quartiers.find(q => q.type === 'mine').res; assert.equal(lu(A), undefined);
}
console.log('pêche, sécheresse, caractère, espace, journal : ok');
