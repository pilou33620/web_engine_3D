// Les bugs de règles trouvés à la revue de décembre 2026, rejoués.   node tests/ville/revue.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Vie from '../../src/ville/vie.js';
import * as Dep from '../../src/ville/depart.js';
import * as Gis from '../../src/ville/gisements.js';
import * as Viv from '../../src/ville/vivres.js';
import * as Pe from '../../src/ville/peche.js';
import * as Choix from '../../src/ville/choix.js';
import * as Tr from '../../src/ville/transports.js';
import * as Rue from '../../src/ville/chantiers.js';
import * as Env from '../../src/ville/environnement.js';
import * as Mil from '../../src/ville/militaire.js';
import { revenuNet } from '../../src/ville/ia/dirigeants.js';
import { notesCases } from '../../src/ville/ia/urbaniste.js';

import { TYPES } from '../../src/ville/donnees.js';
import { specialitesDe } from '../../src/ville/specialites.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, rien = () => {};
/** Une ville posée à la main autour du centre ; tout le reste de l'île est en routes. */
function ville(types, plus = {}) {
  const m = S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', vie: true, ...plus }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [...vu]; j.tresor = 1e6; j.quartiers.length = 1;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); }
  types.forEach((t, k) => { const [type, x] = [].concat(t); j.quartiers.push({ type, c: file[k + 1], niveau: 2, etat: 'actif', specs: [], bon: 0, malus: 0, ...x }); }); j.routes = file.slice(types.length + 1); j.pop = 5000; m.mois = 6; S.changer(m); S.calculer(m, j); return { m, j, q: (t) => j.quartiers.find(q => q.type === t) };
}
{ // les colères des îles voisines finissent aussi
  const { m } = ville([]), i = m.iles[1]; i.humeurs = [{ c: 0, x: -3, fin: m.mois }, { c: 0, x: -1, fin: m.mois + 9 }]; Vie.mois(m, i, { dist: S.dist, pres: () => '', noter: rien, possible: () => false }); assert.equal(i.humeurs.length, 1);
}
{ // l'usine qui part : des travaux ne la font pas oublier ; changée ou démolie, plus rien à répondre ; rebâtie après une ruine, elle vit comme une neuve
  const V = () => { const w = ville([['industrie', { age: 400 }], 'residentiel', 'energie']); w.u = w.q('industrie'); w.j.depart = { c: w.u.c, vers: 1, fin: w.m.mois + 3, emplois: 100, raisons: ['impots'] }; return w; };
  { const { m, j, u } = V(); u.etat = 'chantier'; Dep.mois(m, j, () => 1, rien); assert.ok(j.depart); assert.match(S.repondreDepart(m, j, 'moderniser'), /travaux/); u.etat = 'ruine'; assert.match(S.repondreDepart(m, j, 'laisser'), /./); assert.equal(u.etat, 'ruine'); u.partie = true; S.reconstruire(m, j, u.c); assert.ok(!u.partie); }
  { const { m, j, u } = V(); u.occupe = { par: 1 }; assert.match(S.transformer(m, j, u.c, 'lofts'), /ennemi/); delete u.occupe; assert.equal(S.transformer(m, j, u.c, 'lofts'), ''); assert.ok(!j.depart); assert.match(S.repondreDepart(m, j, 'laisser'), /Aucune usine/); }
  { const { m, j, u } = V(); assert.equal(S.demolir(m, j, u.c), ''); assert.ok(!j.depart); }
}
{ // une mine rasée puis rebâtie retrouve ce qu'il restait ; vide, son gisement a disparu
  const { m, j, q } = ville([['mine', { res: 'fer', reste: 40, garde: 0 }], 'industrie']), x = q('mine'), c = x.c; m.sousSol[c] = 'fer'; assert.equal(S.demolir(m, j, c), ''); assert.equal(S.construire(m, j, 'mine', c), ''); assert.equal(q('mine').reste, 40); q('mine').vide = true; S.demolir(m, j, c); assert.match(S.construire(m, j, 'mine', c), /gisement/);
}
{ // coupée du monde, le charbon des centrales n'est payé qu'une fois ; l'entrepôt ne dépense pas ce que l'île n'a pas, ni avant d'être bâti
  const { m, j, q } = ville(['thermique', 'entrepot', 'port']); j.reserves = { nourriture: 80, carburant: 40 }; Viv.mois(m, j, true, rien); assert.equal(Gis.mois(m, j, rien).achats, 0); Viv.mois(m, j, false, rien); assert.ok(Gis.mois(m, j, rien).achats > 0);
  j.reserves = {}; j.tresor = 100; const f = Viv.frais(j); Viv.mois(m, j, false, rien); assert.ok(f <= 100 && j.tresor >= -1, `${f} ${j.tresor}`); j.tresor = 1e5; q('entrepot').etat = 'chantier'; assert.equal(Viv.frais(j), 0);
}
{ // le mois de la tempête, personne ne pêche et les bancs se refont
  const { m, j, q } = ville([['port', { bateaux: 6 }], 'energie']); j.poisson = 0.8; j.tempete = { L: ['bateaux'] }; S.calculer(m, j); assert.equal(j.bilan.alimentation.prod, 0); Pe.mois(j, rien); assert.ok(j.poisson > 0.8);
}
{ // une suite s'arrête quand son quartier a changé
  const { m, j, q } = ville(['industrie']), id = Object.keys(Choix.CHOIX).find(k => Choix.CHOIX[k].reponses.some(r => r.effet.duree)), r = Choix.CHOIX[id].reponses.findIndex(r => r.effet.duree); j.prochainChoix = 1e9; j.choix = { id, c: q('industrie').c }; assert.equal(S.choisir(m, j, r), ''); Choix.mois(m, j); assert.equal(j.suites.length, 1); q('industrie').type = 'parc'; Choix.mois(m, j); assert.ok(!j.suites);
}
{ // routes, trains, nature : les refus oubliés
  const { m, j, q } = ville(['gare', ['gare', { etat: 'ruine' }], 'lac', 'residentiel']), [a, b] = j.quartiers.filter(q => q.type === 'gare'); assert.match(S.ouvrirTrain(m, j, a.c, b.c), /debout/); assert.match(S.ameliorer(m, j, q('lac').c), /nature/);
  const c = j.routes[0]; assert.equal(S.pietonniser(m, j, c), ''); assert.equal(Rue.perdu(j), 0); j.usure = { ...j.usure, [c]: 1e4 }; const p = Rue.perdu(j); assert.equal(p, 0); assert.equal(S.demolir(m, j, c), ''); Env.etat(m).depol[c] = 5; assert.match(S.poserRoute(m, j, c), /Dépollution/); delete Env.etat(m).depol[c]; assert.equal(S.poserRoute(m, j, c), ''); assert.ok(!Tr.pietonnes(j).includes(c));
}
{ // un quartier au voisinage invivable ne rouvre pas tant que le voisinage n'a pas changé
  const { m, j, q } = ville(['residentiel', ...Array(5).fill(['dechets', { niveau: 3 }]), ['energie', { niveau: 3 }], ['aqueduc', { niveau: 3 }]]), x = q('residentiel'), vu = []; for (let k = 0; k < 14; k++) { j.bonheur = 60; j.tresor = 1e6; S.avancer(m); vu.push(x.etat[0]); } assert.match(vu.join(''), /^a+f+$/);
}
{ // une matière première qui manque se voit au bilan : elle s'achète
  const sp = Object.keys(TYPES).flatMap(t => specialitesDe(t).map(s => [t, s])).find(([, s]) => s.effets?.besoin?.chimie), { j } = ville([[sp[0], { specs: [sp[1].id] }], 'residentiel'], { vie: false }); assert.equal(j.bilan.chimie.prod, 0); assert.ok(j.bilan.chimie.solde < 0);
}
{ // l'ennemi tient le quartier : on ne le rase ni ne l'agrandit ; en ruine, il ne paie plus
  const { m, j, q } = ville(['industrie', 'residentiel', 'energie'], { militaire: true }), x = q('industrie'); x.occupe = { par: 1 }; for (const r of [S.demolir(m, j, x.c), S.ameliorer(m, j, x.c)]) assert.match(r, /ennemi/); assert.ok(S.choixSpecialites(m, j, x.c).every(s => s.raison));
}
{ // les îles voisines : pas de logements où l'on vit trop mal ; le tribut compte dans leurs prévisions
  const libre = (L) => { const { m, j, q } = ville(['residentiel', ...L]), c = q('residentiel').c; j.quartiers.splice(1, 1); j.routes = j.routes.filter(r => S.dist(C[r], C[c]) > 2); S.changer(m); S.calculer(m, j); return notesCases(m, j, 'residentiel').some(x => x.c === c); }; assert.ok(libre([])); assert.ok(!libre([...Array(5).fill(['dechets', { niveau: 3 }]), ['energie', { niveau: 3 }], ['aqueduc', { niveau: 3 }]]));
  assert.equal(revenuNet({ finances: { impots: 100 }, tributAvant: -30 }), 70); assert.equal(revenuNet({ finances: { impots: 100, tribut: -20 }, tributAvant: -30 }), 80);
}
{ // la conquête : il faut des troupes debout pour tenir le quartier, et le premier arrivé le garde
  const { m, j } = ville(['militaire', 'port'], { militaire: true }), B = m.iles[1], but = B.quartiers.push({ type: 'commerce', c: C[B.quartiers[0].c].v.find(n => C[n].sol && C[n].ile === 1), niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }) && B.quartiers.at(-1); S.changer(m); S.calculer(m, B); assert.equal(S.declarerGuerre(m, j, 1), '');
  let prises = 0; for (let g = 1; g < 60; g++) {
    delete but.occupe; m.missions = []; m.alea = g * 7919; B.armee.defenses = [{ id: 'd', c: but.c, type: 'antiinfanterie', niveau: 1 }]; B.armee.unites = []; j.armee.unites = [['fantassin', 1], ['chasseur', 6]].map(([modele, n], k) => ({ id: 'u' + k, type: S.UNITES[modele].type, modele, n, ou: 'mission', mission: 'x' }));
    const mission = () => m.missions.push({ id: 'x', camp: 0, type: 'conquete', cible: 1, unites: ['u0', 'u1'], de: j.quartiers[1].c, vers: but.c, phase: 'combat', t: 0, ecoule: -1, duree: { aller: 0, combat: 1, retour: 1 } }), mois = () => Mil.mois(m, { A: () => S.alea(m), N: rien, modRel: rien, relation: () => 0, calculer: rien, libre: () => false, caseDefense: () => null }); mission(); mois();
    if (but.occupe) { prises++; assert.ok(j.armee.unites.some(u => u.type === 'infanterie'), `graine ${g}`); }
    if (g === 1) { but.occupe = { par: 2 }; m.missions = []; j.armee.unites = [{ id: 'u0', type: 'infanterie', modele: 'fantassin', n: 90, ou: 'mission', mission: 'x' }]; mission(); mois(); assert.equal(but.occupe.par, 2); }
  } assert.ok(prises > 5, `${prises} prises`);
}
{ // les machines à vagues : jamais au fond d'une baie
  let baies = 0; for (const n of [0, 1, 8]) { const m = S.creerMonde(carte, n, 3, { vie: true }), j = m.iles[n]; j.tresor = 1e6; for (const c of C) if (S.auLarge(m, j, c.i) && c.v.filter(i => C[i].mer).length < 3) { baies++; assert.match(S.peutConstruire(m, j, 'vagues', c.i), /./); } } assert.ok(baies);
}
{ // un blocus ferme le port aux ventes, comme la tempête
  const { m, j } = ville(['port', 'industrie', 'industrie'], { militaire: true, vie: false }), ventes = () => { m.mois--; m.alea = 5; S.avancer(m); return j.finances.ventes; }, copie = S.sauver(m), libre = ventes(); assert.ok(libre > 0);
  const n = S.charger(copie, carte), i = n.iles[0]; n.missions.push({ id: 'b', camp: 1, type: 'blocus', cible: 0, unites: [], de: 0, vers: i.quartiers[1].c, phase: 'combat', tenu: true, t: 0, ecoule: 0, duree: { aller: 0, combat: 9, retour: 1 } }); assert.ok(S.coupee(n, i)); n.mois--; n.alea = 5; S.avancer(n); assert.ok(i.finances.ventes < libre, `${i.finances.ventes} ${libre}`);
}
{ // un quartier occupé par l'ennemi refuse tous les travaux, le même une fois libéré les accepte
  const { m, j, q } = ville(['commerce', 'industrie', ['mine', { res: 'fer', reste: 50 }], 'residentiel', ['thermique', { niveau: 3 }]], { militaire: true }), occupe = (x, f) => { x.occupe = { par: 1 }; const r = f(); delete x.occupe; return r; }; j.techs.push('automatisation');
  const cote = { type: 'commerce', c: carte.iles[0].cases.find(c => C[c].sol && C[c].cote && j.routes.includes(c)), niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }; j.routes = j.routes.filter(c => c !== cote.c); j.quartiers.push(cote); S.changer(m); S.calculer(m, j);
  for (const [nom, x, f] of [['blanchir', q('residentiel'), S.blanchir], ['ouvrirNuit', q('commerce'), S.ouvrirNuit], ['robotiser', q('industrie'), S.robotiser], ['fondre', q('mine'), S.fondre], ['ouvrirBoucle', q('thermique'), S.ouvrirBoucle], ['surelever', cote, S.surelever]]) { assert.match(occupe(x, () => f(m, j, x.c)), /Occupé/, nom); assert.equal(f(m, j, x.c), '', nom); }
  const mine = q('mine'); mine.vide = true; assert.match(occupe(mine, () => S.finirMine(m, j, mine.c, 'lac')), /Occupé/);
}
{ // la sauvegarde ne garde pas le voisinage reçu (charger le refait), et un mois joué en morceaux est le même mois
  const { m, j } = ville(['residentiel', 'industrie', 'commerce', 'reserve', 'residentiel']), recu = (w) => w.iles.map(i => i.quartiers.map(q => q.recu)), texte = S.sauver(m), a = S.charger(texte, carte), b = S.charger(texte, carte); assert.ok(!texte.includes('"recu"') && Object.keys(j.quartiers[1].recu).length);
  for (const i of m.iles) S.calculer(m, i); assert.deepEqual(recu(a), recu(m)); let n = 0; for (let k = 0; k < 6; k++) { S.avancer(a); for (const _ of S.moisParEtapes(b)) n++; } assert.ok(n > 6 * 3 * m.iles.length); assert.equal(S.sauver(a), S.sauver(b)); assert.deepEqual(recu(a), recu(b));
}
{ // les lignes de bus gardées d'un calcul à l'autre suivent les rues : une rue démolie, le trajet change comme pour une ville neuve
  const { m, j } = ville(['residentiel', 'commerce', 'industrie', 'residentiel', 'commerce', 'residentiel', 'commerce', 'industrie']), Q = [...j.quartiers].sort((a, b) => a.c - b.c); Q[1].arret = Q.at(-1).arret = 'bus'; S.calculer(m, j); const avant = j._t.bus; assert.equal(avant.length, 1);
  const rue = avant[0].cases.find(c => j.routes.includes(c)) ?? j.routes[0]; assert.equal(S.demolir(m, j, rue), ''); const neuve = S.charger(S.sauver(m), carte); assert.deepEqual(j._t.bus, neuve.iles[0]._t.bus); assert.ok(!j._t.bus[0]?.cases.includes(rue));
}
console.log('revue des règles : ok');
