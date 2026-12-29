// Le grand froid, l'alerte à l'air pollué, les restes qui servent aux voisins et la course aux découvertes.   node tests/ville/hiver.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Froid from '../../src/ville/froid.js';
import * as Smog from '../../src/ville/smog.js';
import * as Dec from '../../src/ville/decouvertes.js';
import * as An from '../../src/ville/annee.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases;
/** Une ville posée à la main, de proche en proche, autour du centre de l'île id. */
function ville(types, id = 0, vie = true) {
  const m = S.creerMonde(carte, id, 3, { catastrophes: 'aucune', vie }), j = m.iles[id], vu = new Set([j.quartiers[0].c]), file = [j.quartiers[0].c], libres = []; j.tresor = 1e6;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === id && !vu.has(n)) { vu.add(n); file.push(n); libres.push(n); }
  const L = libres.filter(c => !C[c].cote && !C[c].bordFleuve); types.forEach((t, k) => j.quartiers.push({ type: t, c: L[k], niveau: 3, etat: 'actif', specs: [], bon: 0, malus: 0 }));
  j.routes = libres.filter(c => !j.quartiers.some(q => q.c === c)); j.pop = 9000; m._occ = null; m.meteo = 'clair'; S.calculer(m, j); return { m, j, q: (t) => j.quartiers.find(q => q.type === t) };
}
const maj = (m, j) => { S.changer(m); S.calculer(m, j); };
{ // le grand froid : des quartiers restent sous la neige, dans l'ordre choisi ; jamais l'eau ni le courant ; un chasse-neige de plus en dégage davantage ; tout fond avec le beau temps
  const { m, j, q } = ville([...Array(26).fill('residentiel'), ...Array(8).fill('commerce'), 'hopital', 'aqueduc', 'energie']), h = q('hopital'), dits = [], neige = () => j.quartiers.filter(x => x.enneige); assert.equal(neige().length, 0);
  m.meteo = 'neige'; maj(m, j); const n = neige().length; assert.ok(n > 0 && !h.enneige, `${n}`); assert.ok(neige().every(x => ['residentiel', 'commerce'].includes(x.type))); Froid.mois(m, j, t => dits.push(t)); assert.match(dits[0], /Grand froid/);
  const com = () => neige().filter(x => x.type === 'commerce').length; assert.equal(S.reglerNeige(m, j, 'logements'), ''); const a = com(); assert.equal(S.reglerNeige(m, j, 'travail'), ''); assert.ok(com() < a || a === 0); assert.match(S.reglerNeige(m, j, 'x'), /Inconnu/);
  const v = neige()[0], sale = S.valeurs(v, j); assert.equal(S.deneiger(m, j, v.c, true), ''); assert.ok(!v.enneige); const libre = S.valeurs(v, j); assert.ok(sale.impots < libre.impots && sale.bonheur < libre.bonheur); assert.match(S.deneiger(m, j, q('aqueduc').c, true), /Rien/);
  const k = neige().length, t = j.tresor; assert.equal(S.acheterEngin(m, j), ''); assert.equal(j.tresor, t - Froid.FROID.cout); assert.ok(neige().length < k || !k); m.meteo = 'clair'; maj(m, j); assert.equal(neige().length, 0); Froid.mois(m, j, t => dits.push(t)); assert.match(dits.at(-1), /fondu/);
  const sans = ville(Array(30).fill('residentiel'), 0, false); sans.m.meteo = 'neige'; maj(sans.m, sans.j); assert.ok(sans.j.quartiers.every(x => !x.enneige), 'sans la vie des quartiers, rien ne change');
}
{ // l'air pollué : sans vent, la fumée stagne ; arrêter les usines ou les centrales la dissipe et coûte ; le vent revenu, tout redémarre
  const { m, j, q } = ville(['residentiel', ...Array(4).fill('industrie'), ...Array(8).fill('energie')]), dits = [], dire = (t) => dits.push(t); q('energie').specs = ['thermique']; maj(m, j); const cadre = q('residentiel').cadre; assert.ok(j._fumee >= S.SMOG.seuil, `${j._fumee}`);
  m.vent = { angle: 0, force: 0.6 }; Smog.mois(m, j, dire); assert.ok(!j.smog); assert.match(S.freiner(m, j, 'usines', true), /alerte/); m.vent.force = 0.2; Smog.mois(m, j, dire); assert.equal(j.smog, 1); assert.match(dits[0], /fumée stagne/); maj(m, j); assert.ok(q('residentiel').cadre < cadre); const f = j._fumee, biens = j.bilan.biens.prod, elec = j.bilan.elec.prod;
  assert.equal(S.freiner(m, j, 'usines', true), ''); assert.ok(j._fumee < f && j.bilan.biens.prod < biens); assert.equal(S.freiner(m, j, 'charbon', true), ''); assert.ok(j.bilan.elec.prod < elec); const g = j._fumee; assert.equal(S.freiner(m, j, 'voitures', true), ''); assert.ok(j._fumee <= g); assert.equal(S.freiner(m, j, 'usines', false), ''); assert.deepEqual(j.freins, ['charbon', 'voitures']);
  m.vent.force = 0.8; Smog.mois(m, j, dire); assert.ok(!j.smog && !j.freins); assert.match(dits.at(-1), /vent est revenu/); maj(m, j); assert.equal(j.bilan.elec.prod, elec);
}
{ // rien ne se perd : l'usine chauffe ses voisins, la ferme donne du gaz, l'épuration arrose les champs ; éteints, ils ne donnent plus rien
  const { m, j, q } = ville(['industrie', 'residentiel', 'commerce', 'agricole', 'epuration', ...Array(5).fill('energie')]), r = q('residentiel'), u = q('industrie'), a = q('agricole'), elec = () => S.valeurs(r, j).conso.elec, e0 = elec();
  assert.match(S.ouvrirBoucle(m, j, r.c), /rien à donner/); assert.equal(S.ouvrirBoucle(m, j, u.c), ''); assert.ok(Math.abs(elec() / e0 - S.BOUCLE.chauffage) < 0.01, `${elec()} ${e0} ${r._chauffe} ${S.servisBoucle(m, j, u).length}`); assert.match(S.ouvrirBoucle(m, j, u.c), /Déjà/); u.etat = 'friche'; maj(m, j); assert.equal(elec(), e0); u.etat = 'actif'; maj(m, j);
  const v0 = S.valeurs(a, j), de = j.bilan.elec.prod; assert.equal(S.ouvrirBoucle(m, j, a.c), ''); assert.equal(S.valeurs(a, j).prod.elec, 18); assert.ok(j.bilan.elec.prod > de); assert.equal(S.ouvrirBoucle(m, j, q('epuration').c), ''); const v1 = S.valeurs(a, j); assert.ok(v1.conso.eau < v0.conso.eau * 0.4 && v1.prod.alimentation > v0.prod.alimentation);
  const T = S.tuyaux(m, j); assert.equal(T.length, 3); assert.ok(T.find(t => t.id === 'chaleur').vers.includes(r.c)); assert.equal(S.fermerBoucle(m, j, u.c), ''); assert.equal(elec(), e0);
}
{ // la course : la première île qui atteint la cible gagne ; elle vend sa découverte cinq ans, ou l'offre ; après, tout le monde en profite
  const { m, j } = ville(['campus', 'campus', 'campus', 'residentiel', 'energie', 'energie']), b = m.iles[1]; for (const i of m.iles) if (i !== j) S.calculer(m, i); assert.match(S.reglerEffort(m, j, 1), /Aucune/); m.mois = 60; m.evenements = []; Dec.mois(m); m.mois = m.science.suivante; Dec.mois(m); const c = S.courseScience(m); assert.ok(c && c.cible > 0);
  assert.match(S.reglerEffort(m, j, 0.3), /Inconnu/); assert.equal(S.reglerEffort(m, j, 1), ''); assert.equal(Dec.part(m, j), 1); for (const i of m.iles) if (i !== j) i.effort = 0; let k = 0; while (S.courseScience(m) && k++ < 40) { m.mois++; Dec.mois(m); } assert.ok(k >= 9 && k <= 17, `${k} mois`); const x = m.science.trouves[0]; assert.equal(x.ile, 0); assert.ok(S.profiteDecouverte(m, j, x) && !S.profiteDecouverte(m, b, x));
  b.tresor = 1e5; assert.equal(S.acheterLicence(m, b, x.id), ''); assert.match(S.acheterLicence(m, b, x.id), /Déjà/); assert.equal(S.recetteLicences(m, j), S.COURSE.licence); assert.equal(S.recetteLicences(m, b), -S.COURSE.licence); assert.ok(S.profiteDecouverte(m, b, x)); assert.equal(S.rendreLicence(m, b, x.id), ''); assert.equal(S.recetteLicences(m, j), 0);
  const amis = S.relation(m, 0, 1); for (let n = 0; n < 9; n++) { S.acheterLicence(m, b, x.id); S.rendreLicence(m, b, x.id); } assert.equal(S.relation(m, 0, 1), amis, 'acheter et rendre sans fin ne donne pas d’amis');
  const garde = m.mois; m.mois = x.fin; assert.ok(S.profiteDecouverte(m, b, x)); m.mois = garde; const am = S.relation(m, 0, 1); assert.match(S.offrirDecouverte(m, b, x.id), /Pas à vous/); assert.equal(S.offrirDecouverte(m, j, x.id), ''); assert.ok(S.relation(m, 0, 1) > am && S.profiteDecouverte(m, b, x) && S.recetteLicences(m, j) === 0);
}
{ // le journal de l'année ; les îles voisines s'en servent ; une vraie partie se sauvegarde à l'identique
  const { m, j, q } = ville(['industrie', 'residentiel', 'energie']); An.mois(m, j); S.ouvrirBoucle(m, j, q('industrie').c); assert.ok(An.decisions(j.debutAn, j).some(d => /chauffer les voisins/.test(d.texte)));
  const p = S.creerMonde(carte, 0, 5, { vie: true, stades: true }); for (let k = 0; k < 60; k++) S.avancer(p); assert.equal(S.sauver(S.charger(S.sauver(p), carte)), S.sauver(p)); assert.ok(p.iles.some(i => i.quartiers.some(q => q.boucle)), 'des îles récupèrent leurs restes');
}
console.log('grand froid, air pollué, rien ne se perd, course aux découvertes : ok');
