// Le mode militaire (src/ville/militaire.js) : 30 ans de spectateur en difficile (guerres, missions navales, menaces repoussées, défenses
// qui tirent, robotique, aucune île anéantie) ; sans l'option, aucune trace du mode militaire et la même partie pour la même graine
// (plus de comparaison au code d'avant le mode militaire : les IA des îles ont été réécrites) ; le joueur (base, recrutement, défenses,
// guerre, mission, paix) ; la sauvegarde ; la vue du rendu.
//   node tests/ville/militaire.test.mjs [mois]
import assert from 'assert/strict';
import { carteArchipel, ILES } from '../../src/archipel/carte.js';
import * as S from '../../src/ville/simulation.js';
import * as P from '../../src/ville/politique.js';
const MOIS = Number(process.argv[2] || 360);
const grid = carteArchipel(), fl = new Set(grid.chains.flat()), carte = S.carteDepuisGrille(grid, ILES, c => fl.has(c.i));

// ── sans l'option : rien du mode militaire dans le monde ni la sauvegarde
{
  const jouer = (Sim) => { const m = Sim.creerMonde(carte, 2, 42, { catastrophes: 'frequentes', difficulte: 'difficile' }); for (let k = 0; k < 120; k++) Sim.avancer(m); return Sim.sauver(m); };
  const nouveau = jouer(S);
  assert.ok(!/militaire|armee|guerres/.test(nouveau.replace(/"prio":\{[^}]*\}/g, '')), 'sans l’option : aucune trace du mode militaire dans la sauvegarde');
  assert.equal(nouveau, jouer(S), 'sans l’option : même graine, même partie');
  const j = {}; P.normaliser(j); assert.match(P.voter(j, 'pacifisme'), /mode militaire/, 'pas de loi de défense hors du mode militaire');
}

// ── 30 ans de spectateur en difficile
const m = S.creerMonde(carte, null, 42, { difficulte: 'difficile', catastrophes: 'normales', militaire: true });
assert.equal(m.militaire, true);
const techsMil = (i) => i.techs.filter(t => ['robots_fantassins', 'grands_robots', 'drones_aeriens', 'drones_navals'].includes(t));
let vues = 0, combats = 0, missionsVues = new Set();
for (let k = 0; k < MOIS; k++) {
  S.avancer(m);
  const v = S.vueMilitaire(m, (id) => 0x111111 * (id + 1));
  combats += v.combats.length; for (const x of v.missions) missionsVues.add(x.type);
  if (k % 30 === 0 || v.combats.length) { verifierVue(v); vues++; }
}
const A = m.annales;
for (const i of m.iles) for (const x of [i.pop, i.tresor, i.bonheur, i.opinion, i.armee.puissance]) assert.ok(Number.isFinite(x), `${i.nom} : nombre fini`);
assert.ok(A.guerres >= 1, 'au moins une guerre ' + JSON.stringify(A));
assert.ok(A.navales >= 1, 'au moins une mission navale ' + JSON.stringify(A));
assert.ok(A.repoussees >= 1, 'au moins une menace repoussée ' + JSON.stringify(A));
assert.ok(A.tirs >= 1, 'des défenses ont tiré ' + JSON.stringify(A));
assert.ok(m.iles.some(i => techsMil(i).length), 'des technologies robotiques découvertes');
assert.ok(m.iles.some(i => i.armee.unites.some(u => ['robot_fantassin', 'grand_robot', 'drone_aerien', 'drone_naval'].includes(u.modele))), 'des unités robotiques recrutées');
assert.ok(m.iles.filter(i => i.armee.base).length >= 8 && m.iles.some(i => i.armee.base?.niveau === 5), 'les IA bâtissent leur base jusqu’au niveau 5');
assert.ok(m.iles.filter(i => i.armee.defenses.length).length >= 6, 'les IA posent des défenses');
assert.ok(m.iles.every(i => i.pop > 1500 && i.quartiers.length > 5 && i.quartiers.filter(q => q.etat === 'ruine').length < i.quartiers.length / 4), 'aucune île anéantie : ' + m.iles.map(i => `${i.nom} ${i.pop}`).join(', '));
assert.ok(combats >= 10 && ['defense', 'menace'].every(t => missionsVues.has(t)), `des combats (${combats}) et des missions (${[...missionsVues]})`);
// un raid au moins en six parties de 20 ans (deux parties sur trois en ont un : une seule dépend trop du hasard)
assert.ok([1, 2, 3, 4, 5, 6].some(s => { const n = S.creerMonde(carte, null, s, { militaire: true }); for (let k = 0; k < 240; k++) { S.avancer(n); if (n.missions.some(x => x.type === 'raid')) return true; } return false; }), 'des raids');
assert.ok(m.journal.every(x => 'ile' in x), 'chaque nouvelle dit son île');
// la sauvegarde se relit, et la suite est la même
const copie = S.charger(S.sauver(m), carte);
assert.deepEqual(copie.annales, m.annales); assert.equal(copie.militaire, true);
for (let k = 0; k < 6; k++) { S.avancer(m); S.avancer(copie); }
assert.equal(S.sauver(copie), S.sauver(m), 'la sauvegarde rejoue la même suite');
console.log(`militaire ${MOIS} mois : ${JSON.stringify(A)} ; ${combats} combats, missions ${[...missionsVues].join(', ')} ; robotique : ${m.iles.filter(i => techsMil(i).length).map(i => i.nom).join(', ')}`);

// ── la difficulté : faciles pacifiques (pas de guerre déclarée), en normal le joueur passif attaqué vers les mois 60 à 100
{
  const f = S.creerMonde(carte, null, 7, { difficulte: 'facile', militaire: true }); for (let k = 0; k < 120; k++) S.avancer(f);
  assert.equal(f.annales.guerres, 0, 'facile : aucune guerre');
  // le Conquérant avec une base mais rien pour traverser la mer : il cherche de quoi frapper (techIA et voeuxIA lisent ce besoin)
  const w = S.creerMonde(carte, 0, 3, { militaire: true }), q = w.iles.find(i => i.dirigeant?.cle === 'conquerant');
  q.quartiers.push({ type: 'militaire', c: w.carte.iles[q.id].cases.find(c => w.carte.cases[c].sol && !S.quartierEn(w, c)), niveau: 1, etat: 'actif', specs: [], bon: 0, malus: 0 }); S.changer(w);
  S.avancer(w); assert.ok(q.etatMajor.besoin, 'le Conquérant prépare de quoi frapper au-delà de la mer');
  // normal, joueur passif : jamais de guerre avant le mois 60 ; la moitié du temps au moins, une IA lui en déclare une avant le mois 100 (six parties : une seule dépend trop du hasard)
  const debuts = [1, 2, 4, 5, 6, 7].map(s => { const n = S.creerMonde(carte, 2, s, { militaire: true }); let g = null; while (n.mois < 100 && !g) { S.avancer(n); g = n.guerres.find(x => x.b === 2 && n.iles[x.a].ia); } return g?.debut; });
  assert.ok(debuts.every(d => d == null || d >= 60) && debuts.filter(Boolean).length >= 3, `normal : première guerre d’une IA au joueur passif vers les mois 60 à 100 (mois ${debuts})`);
}

// ── le joueur : base, recrutement, défenses, guerre, mission, paix
{
  const j = S.creerMonde(carte, 8, 5, { militaire: true }), moi = j.iles[8], C = j.carte.cases;
  const libre = (f = () => true) => { for (const q of [...moi.quartiers].reverse()) for (const n of C[q.c].v) if (C[n].ile === moi.id && C[n].sol && !S.quartierEn(j, n) && f(C[n])) return n; };
  moi.tresor = 400000;
  assert.match(S.recruter(j, moi, 'fantassin'), /base/);
  for (const t of ['energie', 'aqueduc', 'residentiel', 'residentiel', 'commerce']) assert.equal(S.construire(j, moi, t, libre()), '', t);
  assert.equal(S.construire(j, moi, 'militaire', libre()), ''); assert.match(S.construire(j, moi, 'militaire', libre()), /Un seul/);
  for (let k = 0; k < 4; k++) S.avancer(j);
  const base = S.baseDe(moi); assert.equal(base.etat, 'actif');
  { // le camp : seulement avec une base ; deux unités de plus par niveau, une fois en service
    const seul = { ...moi, quartiers: moi.quartiers.filter(q => q !== base) }, c = carte.cases.find(x => !S.peutConstruire(j, moi, 'camp', x.i)).i, avant = S.maxUnites(moi);
    assert.match(S.peutConstruire(j, seul, 'camp', c), /base militaire/); assert.equal(avant, 3 + 2 * base.niveau);
    const camp = { type: 'camp', c, niveau: 2, etat: 'chantier', mois: 1, specs: [], bon: 0, malus: 0 }; moi.quartiers.push(camp); assert.equal(S.maxUnites(moi), avant);
    camp.etat = 'actif'; assert.equal(S.maxUnites(moi), avant + 4); moi.quartiers.pop();
  }
  const grandir = () => { moi.pop = Math.max(moi.pop, 9000); S.calculer(j, moi); }; // (des habitants pour les équipages)
  grandir(); const pop = moi._t.actifsPop;
  assert.equal(S.recruter(j, moi, 'fantassin'), ''); assert.equal(moi.armee.unites.length, 1);
  assert.ok(moi._t.actifsPop < pop, 'l’infanterie prend des actifs');
  assert.match(S.recruter(j, moi, 'blinde'), /niveau 2|Recherche/);
  moi.techs.push('motorisation', 'marine', 'aeronautique', 'artillerie');
  assert.equal(S.ameliorer(j, moi, base.c), ''); S.avancer(j); S.avancer(j);
  assert.equal(S.ameliorer(j, moi, base.c), ''); S.avancer(j); S.avancer(j); assert.equal(base.niveau, 3);
  assert.match(S.ameliorer(j, moi, base.c), /radar/i, 'niveau 4 : il faut le radar');
  grandir(); for (const u of ['blinde', 'chasseur', 'fantassin']) assert.equal(S.recruter(j, moi, u), '', u);
  const port = libre(c => c.cote) ?? C.find(c => c.ile === 8 && !S.peutConstruire(j, moi, 'port', c.i)).i; assert.equal(S.construire(j, moi, 'port', port), ''); for (let k = 0; k < 3; k++) S.avancer(j);
  grandir(); assert.equal(S.recruter(j, moi, 'transport'), ''); assert.equal(S.recruter(j, moi, 'fregate'), '');
  // les armes choisies par le joueur : leur technologie, puis leur niveau de base, puis le recrutement
  for (const [u, niveau, tech] of [['chien', 3, 'electronique_mil'], ['lancemissiles', 3, 'missiles'], ['sousmarin', 3, 'sous_marins'], ['essaim', 4, 'essaims'], ['charem', 4, 'canon_electromagnetique'], ['porteavions', 4, 'aeronavale']]) {
    const avant = { techs: moi.techs, unites: moi.armee.unites, n: base.niveau, tresor: moi.tresor };
    moi.armee.unites = []; base.niveau = 5; assert.match(S.recruter(j, moi, u), /Recherche/, u); moi.techs = [...moi.techs, tech];
    base.niveau = niveau - 1; assert.match(S.recruter(j, moi, u), new RegExp(`niveau ${niveau}`), u);
    base.niveau = niveau; assert.equal(S.recruter(j, moi, u), '', u); assert.equal(moi.armee.unites[0].modele, u); verifierVue(S.vueMilitaire(j, []));
    Object.assign(moi, { techs: avant.techs, tresor: avant.tresor }); moi.armee.unites = avant.unites; base.niveau = avant.n;
  }
  { const x = JSON.parse(S.sauver(j)); x.iles[moi.id].armee.unites[0].modele = 'araignee'; // une partie enregistrée avec l'unité retirée du jeu
    const y = S.charger(JSON.stringify(x), j.carte); assert.equal(y.iles[moi.id].armee.unites[0].modele, 'blinde_moderne'); S.avancer(y); }
  // les défenses : sur une case libre, portée selon la recherche, amélioration, l'antinavire sur la côte
  const cd = libre(c => !c.cote); assert.equal(S.poserDefense(j, moi, 'antiaerien', cd), ''); assert.equal(S.quartierEn(j, cd).defense.type, 'antiaerien');
  assert.match(S.peutPoserDefense(j, moi, 'antinavire', cd), /occupée/); assert.match(S.peutPoserDefense(j, moi, 'antinavire', libre(c => !c.cote)), /côte/);
  assert.equal(S.porteeDefense(moi), 2, 'portée : 1 + artillerie');
  assert.equal(S.ameliorerDefense(j, moi, cd), ''); assert.equal(S.defenseEn(moi, cd).niveau, 2);
  assert.match(S.construire(j, moi, 'parc', cd), /occupée/);
  // la guerre, une mission (transport obligatoire pour l'infanterie), la paix
  const cible = j.iles.find(i => i.id !== 8 && i.id !== 9 && i.quartiers.some(q => q.type === 'port')) || j.iles[3];
  const fant = moi.armee.unites.filter(u => u.modele === 'fantassin').map(u => u.id), tr = moi.armee.unites.find(u => u.modele === 'transport').id;
  assert.match(S.peutLancer(j, moi, 'raid', cible.id, fant), /guerre/);
  assert.equal(S.declarerGuerre(j, moi, cible.id), ''); assert.ok(S.enGuerre(j, 8, cible.id));
  assert.ok(!j.contrats.some(c => [c.de, c.vers].includes(8) && [c.de, c.vers].includes(cible.id)) && S.transport(j, 8, cible.id, 'elec').raison, 'la guerre coupe le commerce');
  assert.match(S.peutLancer(j, moi, 'raid', cible.id, [...fant, moi.armee.unites.find(u => u.modele === 'blinde').id, moi.armee.unites.find(u => u.modele === 'chasseur').id]), /transport/);
  assert.equal(S.lancerMission(j, moi, 'raid', cible.id, [...fant, tr]), '');
  const mi = j.missions.find(x => x.camp === 8), phases = [];
  for (let k = 0; k < 10 && j.missions.includes(mi); k++) { S.avancer(j); phases.push(mi.phase); }
  assert.ok(phases.includes('combat') && phases.includes('retour') && !j.missions.includes(mi), 'la mission avance : ' + phases.join(' → '));
  assert.ok(moi.armee.unites.every(u => u.ou !== 'mission' || j.missions.some(x => x.id === u.mission)), 'les unités rentrent');
  assert.ok(j.journal.some(x => /Raid sur/.test(x.texte)), 'le journal raconte le raid');
  assert.ok(moi.evts.guerre, 'la guerre pèse sur l’opinion');
  assert.equal(P.voter(moi, 'budget_defense'), ''); S.calculer(j, moi);
  const r = S.faireLaPaix(j, moi, cible.id); for (let k = 0; k < 30 && r && S.enGuerre(j, 8, cible.id); k++) { S.avancer(j); S.faireLaPaix(j, moi, cible.id); }
  assert.ok(!S.enGuerre(j, 8, cible.id), 'la paix finit par se signer');
  assert.match(S.peutDeclarer(j, 8, cible.id), /Trêve/);
  assert.ok(S.classement(j).length === 12 && moi.armee.puissance > 0);
  verifierVue(S.vueMilitaire(j, []));
  console.log(`joueur : raid ${phases.join(' → ')}, puissance ${moi.armee.puissance}, entretien ${S.entretienArmee(moi)} €/mois`);
}

// ── les cas limites : clés héritées, doublons, alliée, paix au mois 0, cible démolie, capitulation au journal, menace sans île côtière
{
  const j = S.creerMonde(carte, 8, 5, { militaire: true }), moi = j.iles[8], C = j.carte.cases, X = 3, B = j.iles[X];
  const libre = (ile, f = () => true) => j.carte.iles[ile.id].cases.find(c => C[c].sol && f(C[c]) && !S.quartierEn(j, c));
  const poser = (ile, type, f) => { ile.quartiers.push({ type, c: libre(ile, f), niveau: type === 'militaire' ? 5 : 1, etat: 'actif', specs: [], bon: 0, malus: 0 }); S.changer(j); };
  for (const i of [moi, B]) { poser(i, 'port', c => c.cote); i.pop = 9000; }
  poser(moi, 'militaire'); for (let k = 0; k < 4; k++) poser(B, 'residentiel');
  moi.techs.push('marine', 'motorisation'); moi.tresor = 1e6; S.calculer(j, moi);
  for (const u of ['blinde', 'blinde', 'blinde', 'transport', 'fregate', 'fregate', 'fregate']) assert.equal(S.recruter(j, moi, u), '', u);
  const ids = (f) => moi.armee.unites.filter(f).map(u => u.id), sol = ids(u => u.modele !== 'fregate'), flotte = ids(u => u.modele === 'fregate');
  assert.match(S.recruter(j, moi, 'toString'), /inconnue/); assert.match(S.poserDefense(j, moi, 'constructor', libre(moi)), /inconnue/); assert.match(S.peutLancer(j, moi, 'toString', X, sol), /inconnue/);
  (j.alliances ??= []).push(S.cle(8, X)); assert.match(S.peutDeclarer(j, 8, X), /Alliée/); j.alliances.pop();
  j.guerres.push({ a: 8, b: X, debut: 0, paix: 0 }); assert.ok(!S.enGuerre(j, 8, X), 'une paix signée au mois 0 est une paix'); j.guerres.pop();
  assert.equal(S.declarerGuerre(j, moi, X), '');
  assert.match(S.peutLancer(j, moi, 'conquete', X, [sol[0], sol[0], sol[0], sol[3]]), /Choisissez/, 'une unité citée deux fois');
  assert.equal(S.lancerMission(j, moi, 'conquete', X, sol), ''); assert.equal(S.lancerMission(j, moi, 'blocus', X, flotte), '');
  const vise = j.missions.find(x => x.type === 'conquete').vers; assert.equal(S.demolir(j, B, vise), ''); B.routes.push(vise); S.changer(j); // (une route : l'IA ne rebâtit pas dessus)
  for (let k = 0; k < 8 && !j.missions.some(x => x.type === 'blocus' && x.tenu); k++) S.avancer(j);
  assert.ok(!j.journal.some(x => /Conquête sur .*succès/.test(x.texte)), 'la conquête d’un quartier démoli rentre sans succès');
  assert.equal(S.demolir(j, B, B.quartiers.find(q => q.type === 'port').c), ''); S.avancer(j);
  assert.ok(!S.bloque(j, X), 'le blocus d’un port démoli est levé');
  for (let k = 0; k < 12 && j.missions.some(x => x.camp === 8); k++) S.avancer(j);
  B.quartiers.slice(1, 3).forEach(q => { q.occupe = { par: 8 }; }); B.armee.unites = []; B.armee.defenses = []; // (deux quartiers pris, plus d'armée : le centre-ville)
  assert.equal(S.lancerMission(j, moi, 'conquete', X, sol), '');
  for (let k = 0; k < 8 && !B.vassal; k++) S.avancer(j);
  assert.ok(j.journal.some(x => /capitule : elle vous verse/.test(x.texte)), 'la capitulation au journal du joueur');
  const d = S.creerMonde(carte, 2, 6 * 7919, { militaire: true, difficulte: 'difficile', catastrophes: 'normales' }); for (let k = 0; k < 30; k++) S.avancer(d); // (mois 29 : une menace sans île côtière)
}

/** La vue respecte le contrat (CONTRAT.md : les champs, leurs types et leurs valeurs). */
function verifierVue(v) {
  assert.deepEqual(Object.keys(v).sort(), ['bases', 'combats', 'defenses', 'defile', 'degats', 'epaves', 'missions', 'ports', 'unites'].sort());
  const cell = (c) => Number.isInteger(c) && c >= 0 && c < carte.cases.length, coul = (c) => Number.isInteger(c) && c >= 0 && c <= 0xffffff;
  for (const b of v.bases) assert.ok(Number.isInteger(b.ile) && cell(b.cell) && b.niveau >= 1 && b.niveau <= 5 && coul(b.couleur) && b.cotes.every(cell) && (b.niveau >= 4 || !b.cotes.length), JSON.stringify(b));
  for (const p of v.ports) assert.ok(cell(p.cell) && coul(p.couleur));
  const modeles = new Set([...Object.keys(S.UNITES), 'pirate', 'envahisseur', 'envahisseur_avion']), AM = ['blindage', 'radar', 'missiles', 'camouflage', 'moteur', 'portee'];
  for (const u of v.unites) assert.ok(/^[up]\d+$/.test(u.id) && ['infanterie', 'vehicule', 'aviation', 'navire'].includes(u.type) && modeles.has(u.modele) && u.n >= 1 && u.n <= 6 && u.ameliorations.every(a => AM.includes(a)) && coul(u.couleur) && ['base', 'port', 'mission'].includes(u.ou), JSON.stringify(u));
  const ids = new Set(v.unites.map(u => u.id));
  for (const x of v.missions) assert.ok(/^m\d+$/.test(x.id) && x.camp >= -1 && ['raid', 'conquete', 'blocus', 'bombardement', 'escorte', 'transport', 'defense', 'menace'].includes(x.type) && cell(x.de) && cell(x.vers) && ['aller', 'combat', 'retour'].includes(x.phase) && x.t >= 0 && x.t <= 1 && x.unites.every(id => ids.has(id)), JSON.stringify(x));
  for (const k of v.combats) assert.ok(cell(k.cell) && k.intensite > 0 && k.intensite <= 1 && k.armes.length && k.armes.every(a => ['balles', 'obus', 'missiles', 'bombes'].includes(a)) && k.de.every(cell), JSON.stringify(k));
  assert.ok(v.degats.every(cell) && v.epaves.every(cell) && typeof v.defile === 'boolean');
  for (const d of v.defenses) assert.ok(/^d\d+$/.test(d.id) && cell(d.cell) && Object.keys(S.DEFENSES).includes(d.type) && d.niveau >= 1 && d.niveau <= 3 && d.portee >= 1 && d.portee <= 4 && typeof d.robot === 'boolean' && d.ameliorations.every(a => AM.includes(a)) && coul(d.couleur) && (d.cible === null || cell(d.cible)), JSON.stringify(d));
}
