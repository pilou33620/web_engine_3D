// L'archipel qui vit (option « vie ») : le climat, le conseil, les choix difficiles, la ville la nuit, le retour des animaux, les étudiants. Sans l'option, rien ne change ; une partie d'avant
// les adopte ; tout se sauvegarde.   node tests/ville/archipel.test.mjs
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as Cl from '../../src/ville/climat.js';
import * as K from '../../src/ville/conseil.js';
import * as X from '../../src/ville/choix.js';
import * as F from '../../src/ville/faune.js';
import * as Lit from '../../src/ville/littoral.js';
import * as Et from '../../src/ville/etudiants.js';
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i)), C = carte.cases, rien = () => {};
/** Une ville posée à la main autour du centre. */
function ville(types) {
  const m = S.creerMonde(carte, 0, 3, { catastrophes: 'aucune', vie: true }), j = m.iles[0], vu = new Set([j.quartiers[0].c]), file = [...vu]; j.tresor = 1e6;
  for (let k = 0; k < file.length; k++) for (const n of C[file[k]].v) if (C[n].sol && C[n].ile === 0 && !vu.has(n)) { vu.add(n); file.push(n); }
  if (!types.includes('energie')) types = [...types, 'energie']; // (sans courant, toute la ville s'éteindrait)
  types.forEach((t, k) => j.quartiers.push({ type: t, c: file[k + 1], niveau: t === 'energie' ? 3 : 2, etat: 'actif', specs: [], bon: 0, malus: 0 })); j.pop = 5000; m._occ = null; S.calculer(m, j); return { m, j };
}
{ // sans l'option : rien ; une partie d'avant l'adopte ; tout se sauvegarde
  const m = S.creerMonde(carte, 0, 3, {}); S.avancer(m); assert.equal(m.climat, undefined); assert.equal(m.conseil, undefined); assert.equal(m.iles[1].etudiants, undefined);
  const n = S.charger(S.sauver(m), carte, { vie: true }); for (let k = 0; k < 3; k++) S.avancer(n); assert.ok(n.climat && n.conseil && n.iles[1].especes); assert.equal(S.sauver(S.charger(S.sauver(n), carte)), S.sauver(n));
}
{ // le climat : trente ans de charbon le réchauffent, des îles propres le calment ; il multiplie les catastrophes et maigrit les récoltes
  const m = { iles: [{ co2: 600 }, { co2: 600 }] }, dits = [], N = (t) => dits.push(t); for (let k = 0; k < 360; k++) Cl.mois(m, N); const chaud = m.climat.deg; assert.ok(chaud > 2 && chaud < 4, `${chaud}`);
  assert.ok(Cl.frequence(m) > 1.8 && Cl.recoltes(m) < 0.9); assert.ok(dits.length >= 2 && dits.length <= 3, dits.join('\n')); for (const i of m.iles) i.co2 = 60; for (let k = 0; k < 360; k++) Cl.mois(m, N); assert.ok(m.climat.deg < chaud / 2); assert.match(dits.at(-1), /se calme/); assert.equal(Cl.bilan(m).parts.length, 2);
}
{ // le conseil : voter, convaincre une île amie (deux au plus), la règle agit puis expire
  const { m, j } = ville(['industrie']), v = { id: 'taxe_charbon', fin: 1, voix: {}, gagnees: [], humeur: {} }; m.conseil = { regles: {}, vote: v, caisse: 0, passes: [] }; m.iles.forEach(i => { i.co2 = i.id ? 10 : 100; if (i.id) m.rel[S.cle(0, i.id)] = 30; });
  assert.match(K.peutConvaincre(m, 1), /Votez/); assert.equal(K.voterRegle(m, -1), ''); assert.equal(K.convaincre(m, 1), ''); assert.equal(S.relation(m, 0, 1), 30 - K.CONSEIL.faveur); assert.equal(K.convaincre(m, 2), ''); assert.match(K.peutConvaincre(m, 3), /au plus/); assert.match(K.voterRegle(m, 1), /suivent/);
  m.rel[S.cle(0, 4)] = 0; v.gagnees.length = 1; assert.match(K.peutConvaincre(m, 4), /Relations/); m.mois = 1; K.mois(m); const p = m.conseil.passes[0]; assert.equal(p.pour + p.contre, m.iles.length); assert.equal(p.voix[1], -1, 'l’île convaincue suit'); assert.equal(m.conseil.vote, null);
  m.conseil.regles = { taxe_charbon: 40 }; const t = j.tresor; j.finances = {}; for (const i of m.iles) i.finances ??= {}; K.mois(m); assert.ok(j.finances.conseil < -1000 && j.tresor < t); assert.ok(m.iles[1].finances.conseil > 0); assert.ok(Math.abs(m.iles.reduce((s, i) => s + i.finances.conseil, 0)) <= m.iles.length, 'la taxe est rendue'); assert.equal(K.co2(m), 0.85);
  m.mois = 40; K.mois(m); assert.ok(!K.regle(m, 'taxe_charbon') && K.co2(m) === 1);
}
{ // le fonds d'entraide : l'île sinistrée est remboursée, une fois
  const { m, j } = ville(['residentiel']); m.conseil = { regles: { entraide: 99 }, vote: null, caisse: 50000, passes: [] }; for (const i of m.iles) i.finances = {}; j.quartiers[1].degats = 3; K.mois(m); assert.ok(j.finances.conseil > 0); K.mois(m); assert.ok(j.finances.conseil < 0);
}
{ // chaque carte se lit, et chaque réponse s'applique ; la fumée de l'usine pèse sur son quartier, puis s'en va
  for (const [id, X0] of Object.entries(X.CHOIX)) { assert.ok(X0.reponses.length >= 2 && X0.reponses.length <= 3, id); X0.reponses.forEach((R, r) => { assert.ok(R.nom && R.dit && R.effet, id); const { m, j } = ville(['industrie', 'reserve', 'port', 'campus', 'commerce']), c = X0.ou(j)[0]?.c; assert.ok(c != null, id); j.choix = { id, c, fin: 9 }; assert.equal(S.choisir(m, j, r), ''); assert.ok(!j.choix && Number.isFinite(j.tresor) && Number.isFinite(j._t.emplois)); }); }
  const { m, j } = ville(['industrie', 'residentiel']), q = j.quartiers[1], avant = S.valeurs(q, j); j.choix = { id: 'usine', c: q.c, fin: 9 }; const e = j._t.emplois; S.choisir(m, j, 0); assert.equal(j._t.emplois, e + 400); assert.ok(S.valeurs(q, j).voisinage.pollution[0] > avant.voisinage.pollution[0]); assert.equal(j.rebonds.length, 1); assert.equal(S.suitesDe(j)[0].reponse, 'Accepter');
  j.finances = {}; const t = j.tresor; X.mois(m, j); assert.equal(j.tresor, t + 350); m.mois = 200; j.prochainChoix = 999; j.finances = {}; X.mois(m, j); assert.ok(!j.suites?.some(s => !s.rebond)); S.calculer(m, j); assert.equal(j._t.emplois, e);
  j.choix = { id: 'promoteur', c: q.c, fin: 999 }; j.tresor = 10; assert.match(S.choisir(m, j, 1), /argent/); assert.match(S.choisir(m, j, 7), /Aucun/); m.mois = 999; X.mois(m, j); assert.ok(!j.choix, 'sans réponse : la dernière s’applique');
  const n = ville(['industrie', 'commerce']); n.j.pop = 5000; for (let k = 0; k < 40 && !n.j.choix; k++) { n.m.mois++; n.j.finances = {}; X.mois(n.m, n.j); } assert.ok(n.j.choix, 'une carte finit par arriver');
}
{ // la nuit : plus de recettes et de visiteurs, du bruit pour les voisins et des vols ; le couvre-feu ferme tout
  const { m, j } = ville(['commerce', 'residentiel']), [, c, r] = j.quartiers, t = [j._t.impotsEnt, j._t.attrait, r.cadre]; assert.match(S.ouvrirNuit(m, j, r.c), /Seulement/); assert.equal(S.genesNuit(m, j, c.c), 1); assert.equal(S.ouvrirNuit(m, j, c.c), ''); assert.match(S.ouvrirNuit(m, j, c.c), /Déjà/);
  assert.ok(j._t.impotsEnt > t[0] && j._t.attrait > t[1] && r.cadre < t[2]); assert.ok(S.causesDelits(j, c).some(([n]) => n === 'Ouvert la nuit')); assert.ok(S.attraitEtudiants(j, () => '') > 0); j.lois.push('couvre_feu'); assert.ok(!S.nuitEn(j)(c)); j.lois.length = 0; assert.equal(S.fermerNuit(m, j, c.c), ''); assert.ok(Math.abs(r.cadre - t[2]) < 1e-9);
}
{ // les animaux : trois réserves reliées dans le noir ramènent le lynx en un an, une lumière le chasse en deux
  const { m, j } = ville(['reserve', 'reserve', 'reserve']); for (const q of j.quartiers.slice(1)) q.recu.lumiere = 0; const dits = [], N = (t) => dits.push(t), an = (n) => { for (let k = 0; k < n; k++) F.mois(m, j, N); };
  an(11); assert.ok(!j.especes.includes('lynx')); an(1); assert.ok(j.especes.includes('lynx')); assert.ok(F.visibles(m).some(a => a.espece === 'lynx' && C[a.c].ile === 0)); S.calculer(m, j); assert.ok(j.bonus.bonheur >= F.FAUNE.bonheur && j.bonus.tourisme > 0);
  j.quartiers.length = 2; an(23); assert.ok(j.especes.includes('lynx')); an(1); assert.ok(!j.especes.includes('lynx')); assert.match(dits.at(-1), /quitté/); assert.equal(F.suivi(m, j).length, Object.keys(F.ESPECES).length);
}
{ // les étudiants : loyers bas et tram les attirent, trop cher ils vont chez le voisin ; l'été, des diplômés restent
  const { m, j } = ville(['campus', 'residentiel', 'residentiel']), b = m.iles[1]; b.quartiers.push({ ...j.quartiers[1], c: C[b.quartiers[0].c].v.find(n => C[n].sol) }); m._occ = null; S.calculer(m, b); for (const i of m.iles) i.pop = 5000; const L = (i) => () => (i === j ? 'tram' : ''); j._t.vie.loyer = 80; b._t.vie.loyer = 170; j.bonheur = b.bonheur = 60;
  for (let k = 0; k < 40; k++) { m.mois = 1; Et.mois(m, L, rien); } assert.ok(j.etudiants > 2 * b.etudiants, `${j.etudiants} / ${b.etudiants}`); const avant = j.etudiants; j._t.vie.loyer = 200; for (let k = 0; k < 40; k++) Et.mois(m, () => () => '', rien); assert.ok(j.etudiants < avant);
  const r = Et.recherche(j); m.mois = 6; Et.mois(m, L, rien); assert.ok(j.talents > 0 && Et.recherche(j) > r); assert.ok(Et.raisons(j, () => '').some(([n]) => /trop chers/.test(n)));
}
{ // les besoins d'un quartier (conditions) : ce que la fiche affiche est la règle qui le fait grandir ou l'abandonne
  const { m, j } = ville(['residentiel', 'commerce', 'energie']), [centre, r, c, en] = j.quartiers, L = (q) => S.conditions(j, q), K = (q, id) => L(q).find(x => x.id === id); j.ratio.elec = 0.5;
  assert.ok(!K(r, 'elec').ok && !K(r, 'elec').grave, 'épargné par la coupure : il ne grandit plus, mais reste habité'); r.eteint = true; assert.ok(K(r, 'elec').grave && !K(r, 'elec').ok); delete r.eteint; j.ratio.elec = 0.8; assert.ok(!K(r, 'elec').ok && !K(r, 'elec').grave); assert.ok(!K(r, 'ecole').ok && !K(r, 'superieur').ok, 'niveau 2 : l’école et le campus'); assert.ok(K(c, 'travailleurs') && !K(c, 'ecole'));
  r.niveau = 3; assert.deepEqual(L(r).map(x => x.id), ['route', 'elec', 'eau', 'cadre', 'bonheur']); assert.ok(K(r, 'elec').ok, 'au niveau 3 : ne pas tomber sous 60 %'); assert.deepEqual(L(en).map(x => x.id), ['route']);
  en.c = C.findIndex(x => x.sol && x.ile === 5); S.calculer(m, j); assert.ok(K(en, 'route').grave, 'pas relié : il finira à l’abandon'); assert.ok(L(centre).every(x => x.id === 'etape'));
}
{ // la mer monte : à +2 °C les quartiers les plus entourés d'eau, puis les autres ; surélever, une digue ou laisser à la mer
  const { m, j } = ville(['residentiel', 'residentiel', 'residentiel']), bas = m.carte.iles[0].cases.filter(c => C[c].sol && S.seuilMer(m, c) === 2), haut = m.carte.iles[0].cases.find(c => C[c].sol && S.seuilMer(m, c) === 3), [, a, b, d] = j.quartiers, dits = [], N = (t) => dits.push(t); assert.ok(bas.length >= 2 && haut != null);
  a.c = bas[0]; b.c = bas.find(c => !C[c].v.includes(a.c) && c !== a.c); d.c = haut; m._occ = null; m.climat = { stock: 0, deg: 1.6, dit: 1 }; Lit.mois(m, j, N); assert.ok(!a.inonde); assert.deepEqual(S.menacesMer(m, j).map(x => x.q).sort((x, y) => x.c - y.c), [a, b].sort((x, y) => x.c - y.c), 'annoncé un demi-degré avant');
  const sec = S.valeurs(a, j).logement; m.climat.deg = 2.1; Lit.mois(m, j, N); Lit.mois(m, j, N); assert.ok(a.inonde === 2 && b.inonde === 2 && !d.inonde); assert.equal(dits.length, 1); assert.equal(S.valeurs(a, j).logement, sec / 2); assert.ok(S.conditions(j, a).some(c => c.id === 'mer' && !c.ok));
  assert.match(S.laisserMer(m, j, d.c), /gagné/); assert.equal(S.surelever(m, j, a.c), ''); assert.ok(a.sureleve && !a.inonde && a.etat === 'chantier'); assert.match(S.surelever(m, j, a.c), /Déjà/); Lit.mois(m, j, N); assert.ok(!a.inonde);
  b.inonde ??= 1; const t0 = j.tresor; assert.equal(S.endiguer(m, j, b.c), ''); assert.ok(b.digue && !b.inonde && j.tresor <= t0 - S.LITTORAL.digue); Lit.mois(m, j, N); assert.ok(!b.inonde, 'au sec derrière la digue'); assert.match(S.endiguer(m, j, b.c), /Déjà/); delete b.digue; j.tresor = t0; b.inonde = 1; S.calculer(m, j);
  assert.equal(S.laisserMer(m, j, b.c), ''); assert.ok(b.type === 'marais' && j.humeurs.length === 1); assert.match(S.demolir(m, j, b.c), /mer/); assert.match(S.peutConstruire(m, j, 'residentiel', b.c), /occupée/); b.etat = 'ruine'; Lit.mois(m, j, N); assert.equal(b.etat, 'actif'); assert.ok(!b.inonde);
  m.climat.deg = 3.1; Lit.mois(m, j, N); assert.equal(d.inonde, 1); d.specs = ['digue']; d.etat = 'actif'; Lit.mois(m, j, N); assert.ok(!d.inonde, 'la digue protège'); m.climat.deg = 0; j.tresor = 0; a.sureleve = false; assert.match(S.surelever(m, j, a.c), /service|argent/);
}
{ // les coupures : le manque éteint des quartiers, pas toute la ville ; l'usine d'abord, l'hôpital en dernier, sauf si le joueur en décide autrement
  const { m, j } = ville(['energie', 'industrie', 'commerce', 'hopital', 'residentiel', 'aqueduc']), [, en, u, c, h, r, eau] = j.quartiers, noirs = () => j.quartiers.filter(q => q.eteint); en.niveau = 3; u.niveau = c.niveau = h.niveau = r.niveau = 1; S.calculer(m, j); assert.ok(j.ratio.elec > 1 && !noirs().length); const emplois = j._t.V.get(u).emplois;
  en.niveau = 2; S.calculer(m, j); assert.ok(j.ratio.elec < 1); assert.deepEqual(noirs(), [u]); assert.equal(j._t.V.get(u).emplois, emplois * S.COUPURES.emplois); assert.equal(j._t.V.get(u).prod.biens, undefined); const doux = j.ratio.elec; S.calculer(m, j); assert.equal(j.ratio.elec, doux, 'le vrai manque reste affiché'); assert.deepEqual(noirs(), [u]);
  assert.equal(S.reglerCourant(m, j, u.c, 'dernier'), ''); assert.ok(!u.eteint && (c.eteint || r.eteint) && !h.eteint); assert.equal(S.reglerCourant(m, j, h.c, 'premier'), ''); assert.ok(h.eteint); assert.ok(!r._eq.hopital, 'l’hôpital éteint ne soigne plus'); S.reglerCourant(m, j, h.c, ''); S.reglerCourant(m, j, u.c, ''); assert.match(S.reglerCourant(m, j, u.c, 'x'), /Inconnu/);
  en.etat = 'ruine'; S.calculer(m, j); assert.ok(!eau.eteint && r.eteint && h.eteint && !j.quartiers[0].eteint); const J0 = m.journal.length; S.avancer(m); assert.ok(m.journal.some(x => /🔌/.test(x.texte)) && m.journal.length > J0); en.etat = 'actif'; en.niveau = 3; h.niveau = 1; S.calculer(m, j); assert.equal(noirs().length, 0);
}
{ // une vieille usine devient des lofts ou un musée, sol dépollué ; une usine neuve, non
  const { m, j } = ville(['industrie', 'industrie', 'residentiel']), [, a, b] = j.quartiers; assert.match(S.transformer(m, j, a.c, 'lofts'), /abandon/); a.etat = 'friche'; b.age = 400; S.environnement(m).sol[a.c] = 0.6;
  const t = j.tresor; assert.equal(S.transformer(m, j, a.c, 'lofts'), ''); assert.ok(a.type === 'residentiel' && a.usine === 'lofts' && a.etat === 'chantier' && a.ages && j.tresor === t - S.USINES.lofts.cout); assert.equal(S.environnement(m).sol[a.c], undefined); assert.equal(S.transformer(m, j, b.c, 'musee'), '');
  for (let k = 0; k < 3; k++) S.avancer(m); a.etat = b.etat = 'actif'; S.calculer(m, j); assert.ok(j._t.V.get(b).voisinage.education && j._t.V.get(b).attrait > 15); assert.match(S.transformer(m, j, b.c, 'concert'), /abandon/); assert.equal(S.sauver(S.charger(S.sauver(m), carte)), S.sauver(m));
}
{ // la régate : en juillet et août, là où il y a une plage ou un port
  const { m, j } = ville(['tourisme']); m.mois = 5; assert.ok(!S.regate(m, j)); m.mois = 6; assert.ok(S.regate(m, j)); S.calculer(m, j); assert.ok(j.bonus.tourisme >= 0.2); j.quartiers[1].inonde = 1; assert.ok(!S.regate(m, j));
}
console.log('OK archipel : climat, conseil, choix, nuit, animaux, étudiants, mer, coupures, usines, régate');
