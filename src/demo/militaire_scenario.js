// ─────────────────────────────────────────────────────────────
//  Le scénario de la maquette du mode militaire (militaire.html, militaire.js) : la préparation du monde et les étapes, sans rendu
//  (il se joue aussi sous Node). Tout passe par les règles du jeu (src/ville/simulation.js, militaire.js).
// ─────────────────────────────────────────────────────────────
import * as S from '../ville/simulation.js';
import { caseIA } from '../ville/ia/urbaniste.js';

const GRAINE = 5, ESSAIS = 20; // la première graine essayée, et combien (voir preparer)
const TECHS_MIL = ['instruction', 'motorisation', 'marine', 'camouflage', 'blindage', 'aeronautique', 'moteurs', 'artillerie', 'radar', 'infanterie_moderne', 'defense_cotiere',
  'missiles', 'blindes_modernes', 'electronique_mil', 'destroyers', 'chasseurs_modernes', 'robotique_mil', 'robots_fantassins', 'grands_robots'];
let carte, C;
/** Le monde en cours (lecture seule pour la page : charger() le remplace). */
export let m;
export const ile = (nom) => m.iles.find(i => i.nom === nom);
/** Le monde d'un instantané (S.sauver), au début de la première étape. */
export function charger(instantane) { m = S.charger(instantane, carte); pirates = null; reponsePaix = ''; return m; }

// ── La préparation : 48 mois d'IA sans armée, puis le mode militaire ; Marseille et Nice s'arment ─
const base = (i) => i.quartiers.find(q => q.type === 'militaire');
const port = (i) => i.quartiers.find(q => q.type === 'port');
let refuses = null; // pendant une répétition : le compte des refus, au lieu de la console
const refus = (r, quoi) => { if (r) { if (refuses != null) refuses++; else console.warn(`maquette militaire : ${quoi} refusé (${r})`); } return r; };
/** Un quartier là où l'IA le poserait (caseIA) ; sinon sur la case possible la plus proche de la ville, reliée par une route. */
function batir(i, type) {
  let c = caseIA(m, i, type);
  if (c == null) {
    const occ = S.occupation(m), file = [...S.desservis(m, i)], prec = new Map(file.map(x => [x, null]));
    for (let k = 0; k < file.length && c == null; k++) for (const n of C[file[k]].v) {
      if (prec.has(n) || C[n].ile !== i.id || occ.has(n) || !(C[n].sol || C[n].fleuve)) continue;
      prec.set(n, file[k]); if (!S.peutConstruire(m, i, type, n)) { c = n; break; } file.push(n);
    }
    for (let x = prec.get(c); x != null && !occ.has(x); x = prec.get(x)) refus(S.poserRoute(m, i, x), `route de ${i.nom}`);
  }
  return refus(S.construire(m, i, type, c), `${type} de ${i.nom}`);
}
const donner = (i, techs, tresor) => { for (const t of techs) if (!i.techs.includes(t)) i.techs.push(t); i.tresor += tresor; };
/** Une case libre pour la défense : à côté de la ville, au plus près du port (antinavire) ou de la base. */
function caseDefense(i, type) {
  const occ = S.occupation(m), ref = C[(type === 'antinavire' ? port(i) : base(i) || i.quartiers[0]).c];
  return carte.iles[i.id].cases.filter(c => !S.peutPoserDefense(m, i, type, c) && C[c].v.some(n => occ.get(n)?.ile === i)).sort((a, b) => S.dist(C[a], ref) - S.dist(C[b], ref))[0];
}
const poser = (i, type) => refus(S.poserDefense(m, i, type, caseDefense(i, type)), `défense ${type} de ${i.nom}`);
const recruter = (i, modeles) => { for (const k of modeles) refus(S.recruter(m, i, k), `${k} pour ${i.nom}`); };
const libres = (i, f) => i.armee.unites.filter(u => u.ou !== 'mission' && f(u)).map(u => u.id);
/** La carte du jeu (S.carteDepuisGrille) ; rend l'instantané du monde prêt (S.sauver), à la première graine où l'histoire va au bout.
 *  Pas de graine fixe : Math.exp, pow, sin… n'ont pas les mêmes derniers chiffres d'un navigateur à l'autre, et 48 mois d'IA suffisent
 *  pour qu'une même graine y donne deux mondes ; la carte et les règles changent aussi. */
export function preparer(c) {
  carte = c; C = c.cases;
  let premier;
  for (let g = GRAINE; g < GRAINE + ESSAIS; g++) {
    refuses = 0; const instantane = monter(g), bon = !refuses && repeter(instantane); refuses = null;
    if (bon) return instantane;
    premier ??= instantane;
  }
  console.warn(`maquette militaire : l’histoire ne va au bout avec aucune des ${ESSAIS} graines`); return premier;
}
/** Joue toute l'histoire sans rendu ; vrai si elle va au bout sans refus : deux quartiers pris, les seuls pirates du scénario repoussés, capitulation. */
function repeter(instantane) {
  charger(instantane);
  for (const E of ETAPES) {
    E.faire(); S.changer(m);
    for (let k = 0; k < E.mois; k++) { E.chaqueMois?.(k); S.avancer(m); }
    if (refuses) return false;
  }
  const a = m.annales; return a.conquetes >= 2 && a.repoussees === 1 && a.capitulations === 1 && L().vassal?.de === M().id;
}
function monter(graine) {
  m = S.creerMonde(carte, null, graine);
  for (let k = 0; k < 48; k++) S.avancer(m);
  m.militaire = true; m = S.charger(S.sauver(m), carte); // (charger : les champs du mode militaire)
  for (const i of m.iles) i.ia = false; // la mise en scène pilote toutes les îles
  const [M, N, L] = ['Marseille', 'Nice', 'Lyon'].map(ile);
  donner(M, TECHS_MIL, 250000); donner(N, TECHS_MIL.slice(0, 11), 250000); donner(L, [], 250000);
  for (const i of [M, N, L]) if (!port(i)) batir(i, 'port');
  batir(M, 'militaire'); batir(N, 'militaire');
  for (let k = 0; k < 8; k++) {
    for (const [i, n] of [[M, 5], [N, 3]]) { const b = base(i); if (b?.etat === 'actif' && b.niveau < n) refus(S.ameliorer(m, i, b.c), `base de ${i.nom}`); }
    S.avancer(m);
  }
  recruter(M, ['destroyer', 'destroyer', 'transport', 'transport', 'transport', 'transport', 'grand_robot', 'grand_robot', 'grand_robot', 'blinde_moderne', 'blinde_moderne', 'fantassin_moderne', 'fantassin_moderne']);
  recruter(N, ['fregate']); poser(N, 'antinavire'); poser(N, 'antinavire'); poser(M, 'antiaerien');
  return S.sauver(m);
}

// ── Les étapes ───────────────────────────────────────────────
// Chacune : frise (icône, mot), titre (la légende, une fonction : elle peut suivre l'état), faire() au début, chaqueMois(k) avant le
// k-ième mois, mois (à faire passer), garde (secondes à regarder après le dernier), vue : où regarder (cases, distance, inclinaison),
// suivre : le camp dont la caméra suit les missions (nom d'île ou −1), portées : les cercles de portée des défenses.
const L = () => ile('Lyon'), M = () => ile('Marseille'), N = () => ile('Nice');
const nomBase = (i) => ['', 'caserne', 'base de blindés', 'aérodrome', 'commandement', 'laboratoire'][base(i)?.niveau || 0];
let pirates = null, reponsePaix = '';
export const ETAPES = [
  { frise: ['🏗️', 'Base'], mois: 5, vue: () => ({ c: [base(L())?.c ?? L().quartiers[0].c], d: 16, tilt: 0.5 }),
    titre: () => base(L())?.etat === 'actif' ? `Lyon bâtit sa base militaire : ${nomBase(L())} (niveau ${base(L()).niveau})` : 'Lyon bâtit sa base militaire : le chantier',
    faire() { donner(L(), ['instruction', 'motorisation', 'marine', 'aeronautique', 'artillerie', 'radar'], 0); batir(L(), 'militaire'); },
    chaqueMois() { const b = base(L()); if (b?.etat === 'actif' && b.niveau < 3) refus(S.ameliorer(m, L(), b.c), 'base de Lyon'); } },
  { frise: ['🪖', 'Recrutement'], mois: 1, garde: 2, vue: () => ({ c: [base(L()).c, port(L()).c], d: 14, tilt: 0.45 }),
    titre: () => 'Lyon recrute deux escadres de frégates, deux escadrilles de chasseurs et des hélicoptères',
    faire() { recruter(L(), ['fregate', 'fregate', 'chasseur', 'chasseur', 'helico']); } },
  { frise: ['🛡️', 'Défenses'], mois: 1, garde: 4, portees: true, vue: () => ({ c: L().armee.defenses.map(d => d.c), d: 22, tilt: 0.75 }),
    titre: () => `Lyon pose ses défenses : batteries antinavires sur la côte, antiaérien, antichar, anti-infanterie (portée ${S.porteeDefense(L())} cases)`,
    faire() { for (const t of ['antinavire', 'antinavire', 'antiaerien', 'antichar', 'antiinfanterie']) poser(L(), t); } },
  { frise: ['⚔️', 'Guerre'], mois: 1, vue: () => ({ c: [L().quartiers[0].c, M().quartiers[0].c], d: 100, tilt: 0.9 }),
    titre: () => 'Marseille déclare la guerre à Lyon',
    faire() { refus(S.declarerGuerre(m, M(), L().id), 'guerre'); } },
  { frise: ['🕊️', 'Paix refusée'], mois: 0, garde: 6, vue: () => ({ c: [M().quartiers[0].c], d: 20, tilt: 0.55 }),
    titre: () => `Lyon propose la paix… ${reponsePaix || 'Marseille accepte'}`,
    faire() { const B = M(); B.opinion = Math.max(B.opinion, 60); B.ia = true; reponsePaix = S.faireLaPaix(m, L(), B.id); B.ia = false; } }, // (Marseille répond comme une île de l'IA ; derrière son maire : sous 40 d'opinion, elle accepterait)
  { frise: ['⚓', 'Blocus'], mois: 3, vue: () => ({ c: [port(L()).c], d: 18, tilt: 0.55 }), suivre: 'Marseille',
    titre: () => 'Marseille envoie ses destroyers : blocus du port de Lyon',
    faire() { refus(S.lancerMission(m, M(), 'blocus', L().id, libres(M(), u => u.modele === 'destroyer')), 'blocus'); } },
  { frise: ['⚡', 'Raid'], mois: 3, vue: () => ({ c: [M().quartiers[0].c], d: 18, tilt: 0.55 }), suivre: 'Lyon',
    titre: () => 'Lyon riposte : raid aérien de ses chasseurs sur Marseille',
    faire() { refus(S.lancerMission(m, L(), 'raid', M().id, libres(L(), u => u.modele === 'chasseur')), 'raid'); } },
  { frise: ['🚩', 'Conquête'], mois: 4, vue: () => ({ c: [L().quartiers[0].c], d: 18, tilt: 0.55 }), suivre: 'Marseille',
    titre: () => { const n = L().quartiers.filter(q => q.occupe).length; return `Marseille débarque ses troupes à Lyon${n ? ` : ${n} quartier${n > 1 ? 's' : ''} occupé${n > 1 ? 's' : ''} 🚩` : ''}`; },
    faire() { conquete(2, 4); }, chaqueMois(k) { if (k === 1) conquete(2, 3); } },
  { frise: ['🏴‍☠️', 'Pirates'], mois: 4, portees: true, vue: () => ({ c: [port(N()).c], d: 18, tilt: 0.55 }), suivre: -1,
    titre: () => m.annales.repoussees > pirates?.avant ? 'Nice repousse les pirates : ses batteries côtières et sa frégate ont tenu' : 'Des pirates attaquent Nice : ses batteries côtières ouvrent le feu', faire: menacePirate },
  { frise: ['🏳️', 'Capitulation'], mois: 3, vue: () => ({ c: [L().quartiers[0].c], d: 18, tilt: 0.55 }), suivre: 'Marseille',
    titre: () => L().vassal ? 'Lyon capitule devant Marseille : la paix, contre un tribut de 4 ans' : 'Lyon lance toutes ses forces sur Marseille ; Marseille marche sur le centre-ville de Lyon',
    faire() { refus(S.lancerMission(m, L(), 'bombardement', M().id, libres(L(), () => true)), 'bombardement');
      for (let n = libres(M(), u => u.modele === 'transport').length; n < 3; n++) recruter(M(), ['transport']); // (3 places chacun, pour 7 unités à terre : remplace les transports coulés)
      conquete(4, 9); } },
  { frise: ['💰', 'Tribut'], mois: 2, vue: () => ({ c: [L().quartiers[0].c, M().quartiers[0].c], d: 100, tilt: 0.9 }),
    titre: () => `Lyon verse son tribut à Marseille : ${Math.round(M().finances.tribut || 0).toLocaleString('fr-FR')} € ce mois-ci`, faire() {} },
];
/** Une conquête de Marseille sur Lyon : nt transports et ns unités de troupes ou véhicules. */
const conquete = (nt, ns) => refus(S.lancerMission(m, M(), 'conquete', L().id, [...libres(M(), u => u.modele === 'transport').slice(0, nt), ...libres(M(), u => u.type === 'infanterie' || u.type === 'vehicule').slice(0, ns)]), 'conquête');
/** Les pirates sur Nice : la mission de menace (camp −1) telle que la crée militaire.js, partie d'une case de mer au large du port. */
function menacePirate() {
  const B = N(), vers = port(B).c, vu = new Set([vers]), file = [[vers, 0]]; let de = vers;
  for (let k = 0; k < file.length; k++) { const [x, d] = file[k]; if (C[x].mer) de = x; if (d < 7) for (const n of C[x].v) if (!vu.has(n)) { vu.add(n); file.push([n, d + 1]); } }
  const forces = [0, 1].map(() => ({ id: 'p' + m.idc++, type: 'navire', modele: 'pirate', n: 3 }));
  pirates = { id: 'm' + m.idc++, camp: -1, type: 'menace', cible: B.id, unites: forces.map(x => x.id), forces, de, vers, phase: 'aller', t: 0, ecoule: 0, duree: { aller: 2, combat: 1, retour: 1 } };
  Object.defineProperty(pirates, 'avant', { value: m.annales.repoussees }); // (hors sauvegarde)
  m.missions.push(pirates); m.menaces.push({ id: pirates.id, type: 'pirates', ile: B.id, mission: pirates.id });
  S.noter(m, `🏴‍☠️ Des pirates approchent de ${B.nom} : arrivée dans 2 mois`, 'mal', B.id);
}

