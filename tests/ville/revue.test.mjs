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
console.log('revue des règles : ok');
