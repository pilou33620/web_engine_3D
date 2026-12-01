// ─────────────────────────────────────────────────────────────
//  Époques passées : les bâtiments et les armées de web_engine (Gaule, Rome, 1700, 1750, 1789, 1816)
//  convertis au rendu de ce moteur. Les modèles sont ceux de src/anciens/ (copies de web_engine/lib/rendu) :
//  ici on verse leurs pièces dans le format de models.js (facettes plates, fenêtres qui s'allument la nuit,
//  pièces animées, fumées) et on les inscrit au catalogue. Les époques modernes de web_engine ne sont pas reprises.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { MODELS, Geo } from './models.js';
import { CATALOG, CATEGORIES } from './Buildings.js';
import { hexDistance } from './hex.js';
import { U } from './shared.js';
import { maillageBatiment, maillageArmee, maillageTroupe, brasBarriere, PIECES_EMPIRE, QUARTIER } from '../anciens/modeles.js';
import { animationsAncien } from '../anciens/animations.js';
import { maillageAgent, TYPES_AGENT } from '../anciens/agents.js';
import { tour, piege, ennemi, ERES, STYLES, ROLES, PIEGES, GENRES } from '../anciens/defense.js';
import { CONT } from '../anciens/toon.js';
import { climat } from '../anciens/vie.js';
import { ANT, ANTIQUES } from '../anciens/antiques.js';
import { lot } from '../anciens/toon.js';
import { batimentsDe, antiquesDe } from './Empire.js';

/** Les bâtiments d'une époque redessinés pour ce moteur (Empire.js) : ils remplacent le modèle de web_engine, ruines exceptées. */
const REFAITS = Object.fromEntries(['ancien', 'lumieres', 'empire', 'industrie'].map(ep => [ep, batimentsDe(ep)]));
REFAITS.gaulois = antiquesDe('gaulois'); REFAITS.romain = antiquesDe('romain');
const refait = (cle, ep) => REFAITS[ep]?.[cle];

/** Les époques, dans l'ordre du temps. palier : l'allure de l'armée (uniformes, armes). */
export const EPOQUES = [
  { id: 'gaulois', an: '−52', nom: 'Gaule' },
  { id: 'romain', an: '50', nom: 'Rome' },
  { id: 'ancien', an: '1700', nom: 'Ancien Régime', palier: 1 },
  { id: 'lumieres', an: '1750', nom: 'Siècle des Lumières', palier: 2 },
  { id: 'empire', an: '1789', nom: 'Révolution et Empire', palier: 3 },
  { id: 'industrie', an: '1816', nom: 'Révolution industrielle', palier: 5 },
  { id: 'moderne', an: '2000', nom: 'Moderne' },
];
/** Les types du catalogue d'une époque. */
export const typesDe = (epoque) => Object.keys(CATALOG).filter(id => (CATALOG[id].epoque || 'moderne') === epoque && !CATALOG[id].hidden);

/** La saison des bâtiments de 1700 à 1816 (champs, vignes, arbres, jardins) : 0 hiver, 1 printemps, 2 été, 3 automne. */
let SAISON = 2;
const ANCIEN = {}; // type du catalogue → [clé de web_engine, époque] : les bâtiments de 1700 à 1816, qu'on peut teinter
/** Le type d'un bâtiment de 1700 à 1816 aux couleurs d'un royaume (toits, drapeaux, gens) : inscrit au catalogue à la première
 *  demande (caché), puis le même. Les autres types sont rendus tels quels. */
export function teinter(engine, type, couleur) {
  const a = ANCIEN[type];
  if (!a || !couleur || couleur === ROY) return type;
  const id = `${type}~${couleur}`;
  if (!CATALOG[id]) { const R = refait(a[0], a[1]); inscrire(id, { ...CATALOG[type], hidden: true }, R ? (rng, v = 0) => R(rng, v, couleur) : (rng, v = 4) => ancien(a[0], a[1], v + 1, false, couleur)); engine.buildings.models[id] = new Array(CATALOG[id].variants || 1); }
  return id;
}
export function setSaison(engine, s) { SAISON = climat.saison = s; engine.buildings.resetModels(); }

Object.assign(CATEGORIES, { habitat: 'Habitat', ressources: 'Ressources', artisanat: 'Artisanat', commerce: 'Commerce', services: 'Services', militaire: 'Militaire', admin: 'Expansion', batiments: 'Bâtiments', armee: 'Armée', agents: 'Agents', defense: 'Défense' });

const S = 0.1; // une case de web_engine vaut 10 ; ici un hexagone a un rayon de 1
const ROY = '#2f5fa8', VITRE = new THREE.Color(0x3a4652), LAMPE = new THREE.Color(0xffe2a8);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3(), _r = new THREE.Matrix4();
const M = () => ({ body: new Geo(), win: new Geo(), neon: new Geo(), parts: [], emitters: [], height: 0.3, roofs: [] });

/** Verse une géométrie de web_engine (non indexée, couleurs par sommet) dans le modèle, à l'échelle : facettes plates ; les vitres vont dans win. */
function verse(m, g, mat = null, vitres = true, s = S, teinte = null) {
  const P = g.attributes.position.array, C = g.attributes.color?.array || (teinte = teinte || new THREE.Color(0x888888), null);
  for (let i = 0; i < P.length; i += 9) {
    _a.fromArray(P, i); _b.fromArray(P, i + 3); _c.fromArray(P, i + 6);
    if (mat) { _a.applyMatrix4(mat); _b.applyMatrix4(mat); _c.applyMatrix4(mat); }
    _a.multiplyScalar(s); _b.multiplyScalar(s); _c.multiplyScalar(s);
    _n.subVectors(_b, _a).cross(_c.clone().sub(_a)).normalize();
    const vitre = vitres && C && Math.abs(C[i] - VITRE.r) + Math.abs(C[i + 1] - VITRE.g) + Math.abs(C[i + 2] - VITRE.b) < 1e-3;
    const G = vitre ? m.win : m.body;
    G.pos.push(_a.x, _a.y, _a.z, _b.x, _b.y, _b.z, _c.x, _c.y, _c.z);
    for (let k = 0; k < 3; k++) { G.nor.push(_n.x, _n.y, _n.z); if (vitre) G.col.push(LAMPE.r, LAMPE.g, LAMPE.b); else if (C) G.col.push(C[i + k * 3], C[i + k * 3 + 1], C[i + k * 3 + 2]); else G.col.push(teinte.r, teinte.g, teinte.b); }
    m.height = Math.max(m.height, _a.y, _b.y, _c.y);
  }
}

/** Verse tout un groupe de web_engine (tour, ennemi, agent… déjà à l'échelle du plateau), figé dans sa pose de repos. */
function verseGroupe(m, groupe) {
  groupe.updateMatrixWorld(true);
  groupe.traverse(o => { if (o.isMesh && o.material.visible && !o.material.transparent && !o.isInstancedMesh) verse(m, o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, o.matrixWorld, false, 1, o.material.vertexColors ? null : o.material.map ? new THREE.Color(ROY) : o.material.color); }); // (un drapeau à texture prend la couleur du royaume)
  return m;
}

// ── Pièces animées
let ailes = null;
/** Les ailes du moulin (celles de monde.js) : quatre bras de bois et leurs toiles. */
function geoAiles() {
  if (ailes) return ailes;
  const g = new Geo();
  for (let j = 0; j < 4; j++) { g.box(0.05, 0.44, 0.014, 0x8b5a2b, { rz: j * Math.PI / 2 }); g.box(0.16, 0.012, 0.006, 0xe9dcc0, { x: -Math.sin(j * Math.PI / 2) * 0.3, y: Math.cos(j * Math.PI / 2) * 0.3, z: 0.01, rz: j * Math.PI / 2 }); }
  return ailes = g.build();
}
let faisceau = null;
/** Les deux faisceaux du phare : des cônes pâles, visibles la nuit. */
const FAISCEAU = () => faisceau ||= new Geo().cone(0.05, 1.2, 6, 0xfff2b0, { rz: Math.PI / 2, x: 1.2 }).cone(0.05, 1.2, 6, 0xfff2b0, { rz: -Math.PI / 2, x: -1.2 }).build();
/** Un drapeau qui bat au vent autour de sa hampe (k : taille). */
function drapeau(m, x, y, z, couleur = ROY, k = 1) {
  const geo = new Geo().box(0.22 * k, 0.13 * k, 0.006, couleur, { x: 0.11 * k, y: -0.065 * k }).build();
  m.parts.push({ id: 'drapeau', geo, pivot: [x, y, z], move: (t, o) => o.makeRotationY(Math.sin(t * 2.2) * 0.4).setPosition(x, y, z) });
}
const rot = (axe, a) => axe === 'x' ? _r.makeRotationX(a) : axe === 'z' ? _r.makeRotationZ(a) : _r.makeRotationY(a);
/** Le mouvement d'une pièce de web_engine (piece() de modernes.js, joué là-bas par animer()) : (t, matrice) → matrice locale. */
function mouvement(p) {
  const [x, y, z] = p.pos.map(v => v * S), ax = 'xyz'.indexOf(p.axe), f = t => Math.sin(t * p.v + p.ph);
  const en = (o, d, dy = 0) => { const q = [x, y + dy, z]; q[ax] += d * S; return o.makeTranslation(q[0], q[1], q[2]); };
  switch (p.a) {
    case 'oscille': return (t, o) => o.makeTranslation(x, y, z).multiply(rot(p.axe, f(t) * p.amp));
    case 'glisse': return (t, o) => en(o, f(t) * p.amp);
    case 'marche': return (t, o) => en(o, f(t) * p.amp, Math.abs(Math.sin(t * 6)) * 0.3 * S);
    case 'coule': return (t, o) => en(o, (((t * p.v + p.ph) % 1) - 0.5) * 2 * p.amp);
    case 'pulse': return (t, o) => { const k = 1 + f(t) * p.amp; return o.makeScale(k, k, k).setPosition(x, y, z); };
    case 'chemin': {
      const c = p.axe, ry = []; let dernier = 0;
      for (let k = 0; k < 2; k++) c.forEach((A, i) => { const B = c[(i + 1) % c.length]; if (B[0] !== A[0] || B[2] !== A[2]) dernier = Math.atan2(A[2] - B[2], B[0] - A[0]); ry[i] = dernier; });
      return (t, o) => {
        const u = ((t * p.v + p.ph) % 1) * c.length, i = Math.min(c.length - 1, u | 0), k = u - i, A = c[i], B = c[(i + 1) % c.length];
        if (A[3] === 0) return o.makeScale(0, 0, 0);
        return o.makeRotationY(ry[i]).setPosition((A[0] + (B[0] - A[0]) * k) * S, (A[1] + (B[1] - A[1]) * k) * S, (A[2] + (B[2] - A[2]) * k) * S);
      };
    }
    case 'rare': { const j = p.pos[0] * 1.7 + p.pos[2] * 2.3; return (t, o) => (t * p.v + p.ph) % 1 < p.amp ? o.makeRotationY(Math.sin(t * 9 + j) * 0.6).setPosition(x, y + Math.abs(Math.sin(t * 12 + j)) * 0.3 * S, z) : o.makeScale(0, 0, 0); }
    default: return (t, o) => f(t) > 0 ? o.makeTranslation(x, y, z) : o.makeScale(0, 0, 0); // clignote
  }
}

/** Ajoute au modèle les pièces mobiles déclarées par piece() (web_engine) : chacune garde son mouvement. */
function pieces(m, liste) {
  for (const p of liste) {
    const P = lot(), pm = M(); p.dessin(P);
    for (const g of P.g) verse(pm, g, null, false);
    if (pm.body.empty) continue;
    const pivot = p.pos.map(v => v * S); m.height = Math.max(m.height, pivot[1] + pm.height);
    m.parts.push(p.a === 'tourne' ? { id: p.a, geo: pm.body.build(), pivot, axis: p.axe, speed: p.v } : { id: p.a, geo: pm.body.build(), pivot, move: mouvement(p) });
  }
}

// ── Les modèles
/** Un bâtiment de 1700 à 1816 (modeles.js), dans le style de son époque. */
function ancien(cle, epoque, niveau, ruine = false, couleur = ROY) {
  const r = maillageBatiment({ cle, epoque, couleur, niveau, saison: SAISON, ruine }), m = M();
  verse(m, r.mesh.children[0].geometry);
  for (const a of r.anim) {
    const [x, y, z] = a.pos.map(v => v * S);
    if (a.type === 'fumee') m.emitters.push({ x, y, z, type: a.noire ? 'dark' : 'smoke', rate: 1.5 });
    else if (a.type === 'cheminee') m.emitters.push({ x, y, z, type: 'exhaust', rate: 1.2 });
    else if (a.type === 'ailes') m.parts.push({ id: 'ailes', geo: geoAiles(), pivot: [x, y, z], axis: 'z', speed: 'windfast' });
    else if (a.type === 'drapeau') drapeau(m, x, y, z, a.couleur);
    else if (a.type === 'barriere') { // le bras de la douane s'ouvre au passage de la charrette (même cycle que animations.js)
      const b = M(), B = PIECES_EMPIRE.barriere; verse(b, brasBarriere(a.couleur).children[0].geometry, null, false);
      m.parts.push({ id: 'barriere', geo: b.body.build(), pivot: [x, y, z], move: (t, o) => o.makeRotationY(-Math.PI / 2 * (1 - B.ouverte((t % B.T) / B.T))).setPosition(x, y, z) });
    } else if (a.type === 'phare') { // la lanterne s'allume la nuit ; après 1700, deux faisceaux tournent
      m.win.ball(0.045, 0xfff2b0, { x, y, z }, 1);
      if (a.faisceau !== false) m.parts.push({ id: 'faisceau', geo: FAISCEAU(), glow: true, pivot: [x, y, z], move: (t, o) => U.uNight.value > 0.35 ? o.makeRotationY(t * 0.8).setPosition(x, y, z) : o.makeScale(0, 0, 0) });
    }
  }
  if (ruine) m.emitters.push({ x: 0, y: 0.15, z: 0, type: 'smoke', rate: 0.8 }); // les ruines fument encore
  else if (!QUARTIER.has(cle)) { const P = { pieces: [], fum: [] }; animationsAncien(cle, epoque, r.boites, couleur)(lot(), P); pieces(m, P.pieces); } // la vie du bâtiment (celle des maisons, tavernes, marchés… vient de quartiers.js, près du regard)
  return m;
}
/** L'armée d'un royaume, à l'allure de son époque. */
function armee(palier) {
  const m = M();
  verse(m, maillageArmee(ROY, palier).children[0].geometry);
  drapeau(m, -0.04, 0.395 + 0.04, 0.01, ROY, 0.73);
  return m;
}
/** Un modèle de l'Antiquité (antiques.js) : ses pièces mobiles gardent leur mouvement. */
function antique(cle) {
  const L = lot(), ex = { fum: [], rotors: [], courant: [], pieces: [], reflets: [], feux: [] }, m = M();
  ANT[cle](L, ex);
  for (const g of L.g) verse(m, g);
  for (const [x, y, z, vapeur] of ex.fum) m.emitters.push({ x: x * S, y: y * S, z: z * S, type: 'exhaust', rate: vapeur ? 2 : 1.2 });
  pieces(m, ex.pieces);
  return m;
}

/** La version incendiée d'un bâtiment redessiné : le même modèle, noirci, le haut effondré, sans lumières ni animations, qui fume encore. */
function ruine(m) {
  const H = m.height * 0.55, P = m.body.pos, C = m.body.col, N = m.body.nor, g = new Geo();
  for (let i = 0; i < P.length; i += 9) {
    const y = (P[i + 1] + P[i + 4] + P[i + 7]) / 3, h = Math.sin(P[i] * 37 + P[i + 2] * 53) * 0.5 + 0.5; // (bord d'effondrement irrégulier)
    if (y > H * (0.6 + 0.6 * h) && y > 0.04) continue;
    const k = 0.28 + 0.3 * Math.max(0, 1 - y / H) + 0.1 * h;
    for (let j = 0; j < 9; j++) { g.pos.push(P[i + j]); g.nor.push(N[i + j]); g.col.push(C[i + j] * k * (j % 3 === 2 ? 0.9 : 1)); }
  }
  m.body = g; m.win = new Geo(); m.neon = new Geo(); m.parts = []; m.roofs = []; m.height = H;
  m.emitters = [{ x: 0, y: 0.12, z: 0, type: 'smoke', rate: 0.8 }, { x: 0.2, y: 0.08, z: -0.2, type: 'dark', rate: 0.4 }];
  return m;
}

// ── Le catalogue
// [clé, nom, catégorie, habitants] : les 56 bâtiments des règles de web_royaumes, puis ceux que modeles.js dessine en plus
const ANCIENS = [
  ['cabane', 'Chaumière', 'habitat', 80], ['maison', 'Maison à colombages', 'habitat', 160], ['maison_pierre', 'Maison de pierre', 'habitat', 280], ['hotel_particulier', 'Hôtel particulier', 'habitat', 450], ['immeuble', 'Immeuble ouvrier', 'habitat', 800],
  ['bucheron', 'Bûcheron', 'ressources'], ['forestier', 'Garde forestier', 'ressources'], ['carriere', 'Carrière', 'ressources'], ['ferme', 'Ferme céréalière', 'ressources'], ['champ_patates', 'Champ de pommes de terre', 'ressources'],
  ['pecheur', 'Pêcheur', 'ressources'], ['chasseur', 'Pavillon de chasse', 'ressources'], ['bergerie', 'Bergerie', 'ressources'], ['vignoble', 'Vignoble', 'ressources'], ['mine_fer', 'Mine de fer', 'ressources'], ['mine_charbon', 'Houillère', 'ressources'], ['mine_or', 'Mine d’or', 'ressources'],
  ['plantation_sucre', 'Plantation de sucre', 'ressources'], ['plantation_tabac', 'Plantation de tabac', 'ressources'], ['plantation_cafe', 'Plantation de café', 'ressources'], ['plantation_coton', 'Plantation de coton', 'ressources'],
  ['plantation_the', 'Plantation de thé', 'ressources'], ['plantation_epices', 'Plantation d’épices', 'ressources'], ['plantation_indigo', 'Plantation d’indigo', 'ressources'],
  ['scierie', 'Scierie', 'artisanat'], ['moulin', 'Moulin à vent', 'artisanat'], ['boulangerie', 'Boulangerie', 'artisanat'], ['brasserie', 'Brasserie', 'artisanat'], ['fonderie', 'Fonderie', 'artisanat'], ['haut_fourneau', 'Haut fourneau au coke', 'artisanat'],
  ['forge', 'Forge', 'artisanat'], ['armurerie', 'Manufacture d’armes', 'artisanat'], ['tisserand', 'Atelier de tissage', 'artisanat'], ['manufacture', 'Manufacture royale', 'artisanat'], ['filature', 'Filature mécanique', 'artisanat'], ['usine', 'Usine à vapeur', 'artisanat'],
  ['entrepot', 'Entrepôt', 'commerce'], ['grenier', 'Grenier à grain', 'commerce'], ['marche', 'Halle du marché', 'commerce'], ['comptoir', 'Comptoir de commerce', 'commerce'], ['port', 'Port', 'commerce'], ['banque', 'Banque', 'commerce'], ['gare', 'Gare', 'commerce'],
  ['douane', 'Douane', 'commerce'], ['phare', 'Phare', 'commerce'], ['chantier_naval', 'Chantier naval', 'commerce'], ['cale_seche', 'Cale sèche', 'commerce'],
  ['puits', 'Puits', 'services'], ['taverne', 'Taverne', 'services'], ['eglise', 'Église', 'services'], ['jardin', 'Jardin à la française', 'services'], ['ecole', 'Petite école', 'services'], ['fontaine', 'Fontaine', 'services'], ['statue', 'Statue équestre', 'services'],
  ['academie', 'Académie des sciences', 'services'], ['theatre', 'Théâtre', 'services'], ['hopital', 'Hôtel-Dieu', 'services'], ['cathedrale', 'Cathédrale', 'services'], ['universite', 'Université', 'services'], ['seminaire', 'Séminaire', 'services'], ['palais', 'Palais royal', 'services'],
  ['caserne', 'Caserne', 'militaire'], ['haras', 'Haras', 'militaire'], ['arsenal', 'Arsenal', 'militaire'], ['tour', 'Tour de guet', 'militaire'], ['ecole_militaire', 'École militaire', 'militaire'], ['remparts', 'Bastions Vauban', 'militaire'], ['citadelle', 'Citadelle étoilée', 'militaire'],
  ['colonie', 'Colonie', 'admin'], ['hotel', 'Hôtel de ville', 'admin'],
];
// Les régiments en tenue propre de web_engine 2.35 : [clé, nom, arme, tenue] (figés dans leur pose de repos, comme l'armée)
const REGIMENTS = [
  ['garde_pied', 'Garde à pied', { inf: 1 }, { inf: 'garde' }], ['garde_cheval', 'Garde à cheval', { cav: 1 }, { cav: 'garde' }],
  ['highlanders', 'Highlanders', { inf: 1 }, { inf: 'highlander' }], ['janissaires', 'Janissaires', { inf: 1 }, { inf: 'janissaire' }],
  ['cipayes', 'Cipayes', { inf: 1 }, { inf: 'turban' }], ['guerriers', 'Guerriers des Bois', { inf: 1 }, { inf: 'guerrier' }],
  ['uhlans', 'Uhlans', { cav: 1 }, { cav: 'uhlan' }], ['hussards_ailes', 'Hussards ailés', { cav: 1 }, { cav: 'aile' }], ['cosaques', 'Cosaques', { cav: 1 }, { cav: 'cosaque' }],
  ['sipahis', 'Sipahis', { cav: 1 }, { cav: 'turban' }], ['cavaliers_plaines', 'Cavaliers des Plaines', { cav: 1 }, { cav: 'guerrier' }], ['fuseens', 'Fuséens de Mysore', { art: 1 }, { art: 'fusees' }],
];
const COTE = new Set(['port', 'pecheur', 'phare', 'chantier_naval', 'cale_seche', 'pecheurs']);
const AGRICOLE = /^(ferme|champ_patates|bergerie|vignoble|plantation_.*|villa)$/, SEUL = /^(bucheron|forestier|carriere|chasseur|mine_.*|pecheur|pecheurs)$/;
/** Famille de raccord (Liaisons.js) : les exploitations agricoles ensemble, les exploitations isolées à part, le reste d'après la catégorie. */
const lien = cle => (AGRICOLE.test(cle) ? { lien: 'champ' } : SEUL.test(cle) ? { lien: null } : {});
const inscrire = (id, def, modele) => { CATALOG[id] = { energy: 0, ...def }; MODELS[id] = modele; };

/** Le tower defense de web_engine (defense.js) : tours (trois niveaux), pièges et ennemis de l'ère, figés dans leur pose de repos. */
function defense(ep, ere) {
  const E = ERES.find(e => e.cle === ere), N = STYLES[E.style];
  for (const role of ROLES) inscrire(`${ep}_tour_${role}`, { name: N.tours[role][0], cat: 'defense', epoque: ep, variants: 3 }, (rng, v = 0) => verseGroupe(M(), tour(role, ere, v + 1).groupe));
  PIEGES.forEach((role, k) => inscrire(`${ep}_piege_${role}`, { name: N.pieges[k], cat: 'defense', epoque: ep }, () => verseGroupe(M(), piege(role, ere).groupe)));
  for (const genre of GENRES) inscrire(`${ep}_ennemi_${genre}`, { name: N.ennemis[genre], cat: 'defense', epoque: ep }, () => verseGroupe(M(), ennemi(genre, ere).groupe));
}
for (const { id: ep, palier } of EPOQUES) {
  if (!palier) continue;
  for (const [cle, name, cat, pop] of ANCIENS) {
    // l'hôtel de ville a cinq niveaux : autant de variantes
    const R = refait(cle, ep);
    // refait : quatre variantes (cinq niveaux pour l'hôtel de ville), le côté de l'eau en +z ; la vie des quartiers de web_engine, calée sur ses propres volumes, ne s'y accroche pas
    if (R) inscrire(`${ep}_${cle}`, { name, cat, pop, epoque: ep, refait: true, ...lien(cle), ...(COTE.has(cle) && { rule: 'coast', quai: 0 }), variants: cle === 'hotel' ? 5 : 4 }, (rng, v = 0) => R(rng, v, ROY));
    else inscrire(`${ep}_${cle}`, { name, cat, pop, epoque: ep, ...lien(cle), ...(COTE.has(cle) && { rule: 'coast', quai: Math.PI / 2 }), ...(cle === 'hotel' && { variants: 5 }), ...(/^plantation_/.test(cle) && { variants: 3 }) }, (rng, v = 4) => ancien(cle, ep, v + 1)); ANCIEN[`${ep}_${cle}`] = [cle, ep]; // (variante = niveau : mairie de 1 à 5, plantation de 1 à 3)
    inscrire(`${ep}_${cle}_ruine`, { name: `${name} (incendié)`, cat, epoque: ep, hidden: true, ...lien(cle) }, R ? (rng) => ruine(R(rng, 0, ROY)) : () => ancien(cle, ep, 5, true));
  }
  inscrire(`${ep}_armee`, { name: 'Armée', cat: 'militaire', epoque: ep }, () => armee(palier));
  for (const [cle, name, armes, genres] of REGIMENTS) inscrire(`${ep}_armee_${cle}`, { name, cat: 'militaire', epoque: ep }, () => verseGroupe(M(), maillageTroupe({ couleur: ROY, palier, armes, genres })));
  const NOMS = { espion: 'Espion', gentilhomme: 'Gentilhomme', pretre: 'Prêtre', diplomate: 'Diplomate' };
  for (const type of TYPES_AGENT) inscrire(`${ep}_agent_${type}`, { name: NOMS[type], cat: 'agents', epoque: ep }, () => verseGroupe(M(), maillageAgent({ type, couleur: ROY, epoque: ep })));
  defense(ep, ep);
}
for (const { cle, nom, groupe } of ANTIQUES) {
  const ep = groupe.includes('aul') ? 'gaulois' : 'romain';
  const R = refait(cle, ep); // (chef et forum : cinq niveaux, comme l'hôtel de ville)
  inscrire(`${ep}_${cle}`, { name: nom.replace(/ \(.*/, ''), cat: groupe.startsWith('Arm') ? 'armee' : 'batiments', epoque: ep, ...lien(cle), ...(COTE.has(cle) && { rule: 'coast', quai: R ? 0 : Math.PI / 2 }), ...(R && { refait: true, variants: /^(chef|forum)$/.test(cle) ? 5 : 4 }) }, R ? (rng, v = 0) => R(rng, v, ROY) : () => antique(cle));
}
defense('gaulois', 'antiquite'); defense('romain', 'antiquite');

/** Peuple la carte pour une époque passée : une capitale où chaque bâtiment de l'époque est posé une fois, ses chemins, ses armées,
 *  puis le monde vivant (engine.anciens) : remparts, fort assiégé, flottes, espion, agents, tours de défense. */
export function populateEpoque(engine, rng, epoque) {
  const { grid, buildings: B, roads } = engine;
  const plat = c => c && c.h >= 0 && c.h < 0.5 && !c.lava && c.biome !== 'marsh';
  // la capitale : en terrain ouvert (les falaises alentour cachent la ville), avec une côte à portée (port, pêcheurs)
  let T = null, mieux = -Infinity;
  for (const c of grid.cells) {
    if (!plat(c)) continue;
    const w = grid.within(c, 5), s = w.filter(plat).length - 2 * w.filter(n => n.h >= 0.5).length + (w.some(n => n.coast && plat(n)) ? 12 : 0) + rng();
    if (s > mieux) { mieux = s; T = c; }
  }
  if (!T) return { towns: [] };
  const routes = [];
  for (const d of [0, 2, 4]) { const r = [T]; let cur = T; for (let s = 0; s < 5; s++) { const nx = cur.n[d]; if (!plat(nx) || Math.abs(nx.h - cur.h) > 0.3) break; nx.road = true; r.push(cur = nx); } routes.push(r); }
  const libres = grid.within(T, 12).filter(c => plat(c) && !c.road && c !== T).sort((a, b) => hexDistance(a, T) - hexDistance(b, T) + (rng() - 0.5));
  const prendre = pred => { const i = libres.findIndex(pred); return i >= 0 ? libres.splice(i, 1)[0] : null; };
  const ere = EPOQUES.find(x => x.id === epoque), types = typesDe(epoque).filter(id => !['defense', 'agents'].includes(CATALOG[id].cat));
  const mairie = types.find(id => /_(hotel|chef|forum)$/.test(id)), troupes = id => /armee/.test(CATALOG[id].cat + id);
  // les ouvrages du monde vivant d'abord : ils gardent leurs cases (et celles du camp de siège autour du fort)
  const defense = routes.slice().sort((a, b) => b.length - a.length)[0];
  for (const c of defense.slice(1)) for (const n of c.n) if (plat(n) && !n.road && n !== T && hexDistance(n, T) > 1) { n.reserve = true; }
  const fort = prendre(c => !c.reserve && hexDistance(c, T) >= 6 && c.n.every(plat));
  if (fort) for (const c of grid.within(fort, 3)) c.reserve = true;
  const agents = prendre(c => !c.reserve && hexDistance(c, T) === 2);
  if (agents) agents.reserve = true;
  const poser = (id, pred = () => true) => { const c = prendre(c => !c.reserve && pred(c) && B.canPlace(c, id)); if (c) B.add(c, id, { animate: false, rng }); return c; };
  if (mairie) B.add(T, mairie, { animate: false, rng, variant: 4 });
  const agricole = id => CATALOG[id].lien === 'champ';
  for (const id of types) if (id !== mairie && !troupes(id) && !agricole(id)) poser(id);
  // les exploitations agricoles : groupées en un terroir, au bord de la ville, pour que leurs champs se touchent
  const coeur = libres.find(c => !c.reserve && c.n.filter(n => libres.includes(n)).length >= 5) || libres[0];
  if (coeur) libres.sort((a, b) => hexDistance(a, coeur) - hexDistance(b, coeur));
  for (const id of types) if (agricole(id)) poser(id);
  libres.sort((a, b) => hexDistance(a, T) - hexDistance(b, T));
  for (const id of types) if (troupes(id)) poser(id, c => hexDistance(c, T) > 2); // les armées campent hors les murs
  // la mer devant la ville : trois mouillages, du plus proche au plus loin
  const eau = grid.within(T, 14).filter(c => c.h < -0.3 && c.n.every(n => n && n.h < 0)).sort((a, b) => hexDistance(a, T) - hexDistance(b, T));
  const mer = [eau[0], eau.find(c => hexDistance(c, eau[0]) >= 3), eau.find(c => hexDistance(c, eau[0]) >= 6)].filter(Boolean);
  const large = eau.filter(c => grid.within(c, 2).every(n => n.h < -0.3)).sort((a, b) => Math.abs(hexDistance(a, T) - 9) - Math.abs(hexDistance(b, T) - 9))[0]; // pleine mer, pour la bataille
  for (const c of grid.cells) c.reserve = false;
  engine.anciens?.poser({ epoque, palier: ere.palier, antique: !ere.palier, capitale: T, routes, fort, mer, large, agents, defense });
  roads.rebuild();
  return { towns: [T] };
}
