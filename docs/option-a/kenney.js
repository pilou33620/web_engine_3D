// ─────────────────────────────────────────────────────────────
//  Prototype « option A moderne » : les îlots des quartiers modernes (mode dense) remplis de modèles Kenney (CC0) au lieu des façades
//  procédurales. Chargé avant js/jeu.js (index.html?kenney) ; ne change que les lots de remplissage, les gratte-ciels natifs, le château
//  d'eau, et ajoute un cargo à quai au port. Le sol, les chaussées, les arbres, les voitures et les passants restent ceux du moteur.
//  Chaque .glb devient une Geo du moteur (couleurs de sommet lues dans l'atlas colormap à l'UV) : même matériau, même BatchedMesh.
// ─────────────────────────────────────────────────────────────
import * as THREE from './graphismes/three/three.module.js';
import { GLTFLoader } from './graphismes/three/examples/jsm/loaders/GLTFLoader.js';
import { Geo, MODELS, nouveauModele } from './graphismes/engine/models.js';
import { FACADES, SURCHARGE, OUTILS } from './graphismes/engine/Quartiers.js';
import { EAU } from './graphismes/engine/InstallationsEau.js';
import { ENERGIE } from './graphismes/engine/InstallationsEnergie.js';

const { incruster, Y0 } = OUTILS;
const L = (pre, ...n) => n.map(x => pre + x);
const az = (pre, a, b, suf = '') => Array.from({ length: b.charCodeAt(0) - a.charCodeAt(0) + 1 }, (_, i) => pre + String.fromCharCode(a.charCodeAt(0) + i) + suf);
const SUB = 'city-kit-suburban/', COM = 'city-kit-commercial/', IND = 'city-kit-industrial/', TRN = 'train-kit/', EAUX = 'watercraft-pack/';
/** Les familles de modèles par genre d'îlot. */
export const LISTES = {
  maisons: az(SUB + 'building-type-', 'a', 'u'),
  barres: L(COM + 'building-', 'a', 'b', 'c', 'd', 'f', 'g', 'h', 'i'),
  tours: az(COM + 'building-skyscraper-', 'a', 'e'),
  grands: L(COM + 'building-', 'j', 'l', 'm', 'n'),
  commerces: L(COM + 'building-', 'e', 'k', 'a', 'c', 'f', 'g'),
  auvents: L(COM + 'detail-', 'awning', 'awning-wide'),
  parasols: L(COM + 'detail-', 'parasol-a', 'parasol-b'),
  usines: az(IND + 'building-', 'a', 't'),
  cheminees: L(IND + 'chimney-', 'basic', 'medium', 'small'),
  cuves: L(IND + 'detail-', 'tank', 'tank-large'),
  conteneurs: L(IND + 'shipping-container-', 'a', 'b', 'c'),
  solaire: L(IND + 'solar-panel-', 'landscape-group', 'portrait-group'),
  eoliennes: [IND + 'windmill'],
  chateau: [IND + 'water-tower'],
  cargo: L(EAUX + 'cargo-container-', 'a', 'b', 'c'),
  minerai: L(EAUX + 'cargo-pile-', 'a', 'b'),
  navires: L(EAUX + 'ship-cargo-', 'a', 'b'),
  rails: [TRN + 'track'],
  trains: L(TRN + 'train-', 'electric-city-a', 'diesel-a', 'carriage-container-red', 'carriage-box'),
  clotures: [SUB + 'fence-low'],
  // (pièces des assemblages : campus, services, déchets, loisirs, camp, bâtiments publics, bâtiments principaux)
  bas: L(COM + 'building-', 'a', 'c', 'd', 'e'),
  publics: L(COM + 'building-', 'j', 'k', 'e'),
  hangars: L(IND + 'building-', 'b', 'c', 'd'),
  arbres: L(SUB + 'tree-', 'large', 'small'),
  bacs: [SUB + 'planter'],
  marquises: L(COM + 'detail-', 'overhang', 'overhang-wide'),
  lampes: L('city-kit-roads/light-', 'curved', 'square'),
  poteaux: L('city-kit-roads/electricity-pole', '', '-wide'),
  mats: L('city-kit-roads/', 'electricity-pole-single', 'traffic-light'),
  bennes: ['city-kit-roads/dumpster'],
  barrieres: ['city-kit-roads/construction-barrier'],
  trams: L(TRN + 'train-tram-', 'modern', 'classic'),
};
export const K = {}; // nom → { geo, w, d, h, tris }
const choix = (rng, l) => K[l[Math.floor(rng() * l.length)]];

/** L'atlas colormap d'un kit en pixels (RGBA), pour lire la couleur à l'UV. */
const atlas = {};
async function pixels(kit) {
  return atlas[kit] ||= (async () => {
    const im = await createImageBitmap(await (await fetch(`./kenney/${kit}/Textures/colormap.png`)).blob());
    const c = new OffscreenCanvas(im.width, im.height).getContext('2d'); c.drawImage(im, 0, 0);
    return { w: im.width, h: im.height, d: c.getImageData(0, 0, im.width, im.height).data };
  })();
}

/** Un .glb → Geo (sommets dans le repère du modèle, posé au sol, centré en x, z) ; couleur = atlas(uv) × couleur du matériau. */
async function convertir(loader, nom) {
  const kit = nom.split('/')[0], [g, px] = await Promise.all([loader.loadAsync(`./kenney/${nom}.glb`), pixels(kit)]);
  const geo = new Geo(), hsl = {}, c = new THREE.Color(), v = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
  g.scene.updateMatrixWorld(true);
  g.scene.traverse(o => {
    if (!o.isMesh) return;
    const b = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, P = b.attributes.position, N = b.attributes.normal, U = b.attributes.uv;
    const mc = o.material.color || new THREE.Color(1, 1, 1), miroir = o.matrixWorld.determinant() < 0; nm.getNormalMatrix(o.matrixWorld);
    for (let j = 0; j < P.count; j++) {
      const i = miroir ? j - j % 3 + [0, 2, 1][j % 3] : j; // (un nœud en miroir, échelle -1 : faces retournées sinon)
      v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); geo.pos.push(v.x, v.y, v.z);
      n.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); geo.nor.push(n.x, n.y, n.z);
      if (U) { // (glTF : v vers le bas, pas de flipY)
        const x = Math.min(px.w - 1, Math.floor((U.getX(i) % 1 + 1) % 1 * px.w)), y = Math.min(px.h - 1, Math.floor((U.getY(i) % 1 + 1) % 1 * px.h)), k = (y * px.w + x) * 4;
        c.setRGB(px.d[k] / 255, px.d[k + 1] / 255, px.d[k + 2] / 255, THREE.SRGBColorSpace).multiply(mc);
      } else c.copy(mc);
      c.getHSL(hsl); if (hsl.s < 0.3) c.setHSL(hsl.h, hsl.s * 0.35, hsl.l); // (les gris lavande des kits, neutralisés : ils juraient avec les sols gris chaud ; les couleurs vives restent)
      geo.col.push(c.r, c.g, c.b);
    }
  });
  const bb = new THREE.Box3().setFromArray(geo.pos), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
  for (let i = 0; i < geo.pos.length; i += 3) { geo.pos[i] -= cx; geo.pos[i + 1] -= bb.min.y; geo.pos[i + 2] -= cz; }
  K[nom] = { geo, w: bb.max.x - bb.min.x, d: bb.max.z - bb.min.z, h: bb.max.y - bb.min.y, tris: geo.pos.length / 9 };
}

/** Pose le modèle k dans le lot de repère T (façade +z locale) en (lx, lz), à la taille s (ou ajusté à w × d), tourné de ry en plus. */
function poserK(m, T, k, { w, d, s, lx = 0, lz = 0, ry = 0, y = 0 }) {
  if (!k) return 0;
  const tourne = Math.abs(Math.sin(ry)) > 0.5, kw = tourne ? k.d : k.w, kd = tourne ? k.w : k.d;
  s ??= Math.min(w / kw, d / kd);
  if (HMAX) s = Math.min(s, HMAX / k.h);
  const p = T(lx, lz);
  incruster(m, { body: k.geo, height: k.h }, p.x, p.z, s, p.ry + ry, p.y + y);
  return s;
}

// ── Les îlots, genre par genre (même signature que FACADES : m, T, w, d, h, rng) ──
const NOUVEAU = {
  res(m, T, w, d, h, rng) { // des maisons de banlieue (et leur clôture au fond), quelques immeubles bas en ville
    if (h < 0.1 || rng() < 0.6) {
      const s = poserK(m, T, choix(rng, LISTES.maisons), { w: w * 0.92, d: d * 0.8, lz: d * 0.08 });
      const c = K[LISTES.clotures[0]]; poserK(m, T, c, { s: Math.min(w / c.w, s), lz: -d / 2 + c.d * s / 2 });
      return;
    }
    poserK(m, T, choix(rng, LISTES.barres), { w: w * 0.95, d: d * 0.95 });
  },
  tour(m, T, w, d, h, rng) { // gratte-ciels, ou grands immeubles quand le lot est bas
    const k = choix(rng, h > 0.2 ? LISTES.tours : LISTES.grands);
    poserK(m, T, k, { w, d, s: Math.min(w / k.w, d / k.d, h * 1.25 / k.h) }); // (pas plus haut que la tour prévue)
  },
  com(m, T, w, d, h, rng) { // immeubles commerciaux, auvent sur la rue, parasols devant
    const k = choix(rng, LISTES.commerces), s = poserK(m, T, k, { w, d: d * 0.85, lz: -d * 0.075 });
    const a = choix(rng, LISTES.auvents), front = -d * 0.075 + k.d * s / 2;
    if (rng() < 0.7) poserK(m, T, a, { s, lz: front - 0.1 * s + a.d * s / 2 }); // (l'auvent part de z = 0,1 dans son modèle)
    if (rng() < 0.4) for (const lx of [-w * 0.3, w * 0.3]) poserK(m, T, choix(rng, LISTES.parasols), { s: s * 0.8, lx, lz: d / 2 - 0.004 });
  },
  ind(m, T, w, d, h, rng) { // halle industrielle ; à côté, cheminée, cuve ou conteneurs
    const r = rng();
    if (r < 0.62) return void poserK(m, T, choix(rng, LISTES.usines), { w, d });
    const s = poserK(m, T, choix(rng, LISTES.usines), { w: w * 0.66, d, lx: -w * 0.17 });
    const lx = w * 0.34;
    if (r < 0.75) { const k = choix(rng, LISTES.cheminees), ss = Math.min(w * 0.3 / k.w, s * 1.2); poserK(m, T, k, { s: ss, lx }); const p = T(lx, 0, k.h * ss); m.emitters.push({ x: p.x, y: p.y + 0.01, z: p.z, type: 'smoke_q', rate: 0.5 }); }
    else if (r < 0.88) poserK(m, T, choix(rng, LISTES.cuves), { w: w * 0.3, d: d * 0.6, lx });
    else for (const lz of [-d * 0.22, d * 0.22]) poserK(m, T, choix(rng, LISTES.conteneurs), { w: w * 0.3, d: d * 0.42, lx, lz, ry: Math.PI / 2 });
  },
  nrj(m, T, w, d, h, rng) { // panneaux solaires, éoliennes, cuves
    const r = rng();
    if (r < 0.5) poserK(m, T, choix(rng, LISTES.solaire), { w: w * 0.95, d: d * 0.95 });
    else if (r < 0.8) for (const lx of [-w * 0.25, w * 0.25]) { const k = K[LISTES.eoliennes[0]]; poserK(m, T, k, { s: Math.min(w * 0.45 / k.d, 0.13), lx, ry: Math.PI / 2 }); }
    else poserK(m, T, choix(rng, LISTES.cuves), { w: w * 0.8, d: d * 0.8 });
  },
  eau(m, T, w, d, h, rng) { // cuves et réservoirs, parfois un château d'eau
    if (rng() < 0.12) { const k = K[LISTES.chateau[0]]; poserK(m, T, k, { s: Math.min(d * 0.8 / k.d, 0.09) }); return; }
    for (const lx of [-w * 0.24, w * 0.24]) poserK(m, T, choix(rng, LISTES.cuves), { w: w * 0.45, d: d * 0.8, lx });
  },
  port(m, T, w, d, h, rng) { // piles de conteneurs, ou un entrepôt de quai
    if (rng() < 0.4) return void poserK(m, T, K[IND + 'building-' + (rng() < 0.5 ? 'c' : 'd')], { w, d });
    for (const lx of [-w * 0.25, w * 0.25]) poserK(m, T, choix(rng, rng() < 0.5 ? LISTES.cargo : LISTES.conteneurs), { w: w * 0.47, d: d * 0.9, lx, ry: rng() < 0.5 ? 0 : Math.PI / 2 });
  },
  transport(m, T, w, d, h, rng) { // une voie ferrée et un train à quai (sinon : le dépôt de bus procédural)
    if (rng() < 0.5) return ORIG.transport(m, T, w, d, h, rng);
    const r = K[LISTES.rails[0]], s = d * 0.5 / r.w;
    for (let lx = -w / 2 + r.d * s / 2; lx <= w / 2 - r.d * s / 2 + 1e-6; lx += r.d * s) poserK(m, T, r, { s, lx, ry: Math.PI / 2 });
    poserK(m, T, choix(rng, LISTES.trains), { s, ry: Math.PI / 2, y: 0.36 * s }); // (les roues descendent à -0,36)
  },
  campus(m, T, w, d, h, rng) { // facultés basses au fond, pelouse et arbres devant
    const s = poserK(m, T, choix(rng, LISTES.bas), { w: w * 0.9, d: d * 0.62, lz: -d * 0.19 });
    for (const lx of [-w * 0.32, w * 0.32]) poserK(m, T, choix(rng, LISTES.arbres), { s: s * 1.1, lx, lz: d * 0.32 });
  },
  sante(m, T, w, d, h, rng) { // grand immeuble, marquise d'entrée, places de parking (les voitures du moteur)
    const k = choix(rng, LISTES.grands), s = poserK(m, T, k, { w, d: d * 0.75, lz: -d * 0.125, }), mq = K[LISTES.marquises[1]];
    poserK(m, T, mq, { s: Math.min(s, w * 0.6 / mq.w), lz: -d * 0.125 + k.d * s / 2 - 0.1 * s + mq.d * s / 2 });
  },
  secu(m, T, w, d, h, rng) { // remise à grandes portes (casernes), mât radio ou feux
    const s = poserK(m, T, choix(rng, LISTES.hangars), { w: w * 0.72, d, lx: -w * 0.14 });
    poserK(m, T, choix(rng, LISTES.mats), { s: s * 1.4, lx: w * 0.38, lz: d * 0.3 });
  },
  dechets(m, T, w, d, h, rng) { // halle de tri ; à côté, bennes, conteneurs, cheminée d'incinérateur ou cuve
    const s = poserK(m, T, choix(rng, LISTES.usines), { w: w * 0.6, d, lx: -w * 0.2 }), lx = w * 0.32, r = rng();
    if (r < 0.35) for (const lz of [-d * 0.25, d * 0.2]) poserK(m, T, K[LISTES.bennes[0]], { w: w * 0.3, d: d * 0.4, lx, lz });
    else if (r < 0.6) for (const lz of [-d * 0.22, d * 0.22]) poserK(m, T, choix(rng, LISTES.conteneurs), { w: w * 0.32, d: d * 0.42, lx, lz, ry: Math.PI / 2 });
    else if (r < 0.8) { const k = choix(rng, LISTES.cheminees), ss = Math.min(w * 0.3 / k.w, s * 1.3); poserK(m, T, k, { s: ss, lx }); const p = T(lx, 0, k.h * ss); m.emitters.push({ x: p.x, y: p.y + 0.01, z: p.z, type: 'smoke_q', rate: 0.5 }); }
    else poserK(m, T, choix(rng, LISTES.cuves), { w: w * 0.32, d: d * 0.6, lx });
  },
  loisir(m, T, w, d, h, rng) { // une petite place : kiosque à marquise, parasols, bacs plantés, arbres
    const mq = choix(rng, LISTES.marquises), s = poserK(m, T, mq, { w: w * 0.6, d: d * 0.5, lz: -d * 0.2 });
    for (const lx of [-w * 0.3, 0, w * 0.3]) poserK(m, T, choix(rng, LISTES.parasols), { s: s * 0.9, lx, lz: d * 0.22 });
    for (const lx of [-w * 0.42, w * 0.42]) poserK(m, T, rng() < 0.5 ? K[LISTES.bacs[0]] : choix(rng, LISTES.arbres), { s: s * 0.9, lx, lz: -d * 0.3 });
  },
  camp(m, T, w, d, h, rng) { // hangar, ou conteneurs alignés derrière des barrières
    if (rng() < 0.5) return void poserK(m, T, choix(rng, LISTES.hangars), { w, d });
    for (const lx of [-w * 0.25, w * 0.25]) poserK(m, T, K[IND + 'shipping-container-c'], { w: w * 0.42, d: d * 0.6, lx, lz: -d * 0.1, ry: Math.PI / 2 });
    const b = K[LISTES.barrieres[0]]; poserK(m, T, b, { s: w * 0.3 / b.w, lz: d * 0.36 });
  },
  civique(m, T, w, d, h, rng) { // bâtiment public large, bacs plantés et lampadaires devant
    const s = poserK(m, T, choix(rng, LISTES.publics), { w, d: d * 0.78, lz: -d * 0.11 });
    for (const lx of [-w * 0.36, w * 0.36]) poserK(m, T, K[LISTES.bacs[0]], { s: s * 0.8, lx, lz: d * 0.4 });
  },
};
const ORIG = { ...FACADES };

// ── Les bâtiments principaux (couronne, sujet du milieu) : un assemblage dans l'emprise du modèle procédural qu'il remplace ──
let HMAX = 0; // (un assemblage de modèle ne dépasse pas la hauteur du modèle qu'il remplace)
const R0 = (lx = 0, lz = 0, y = 0) => ({ x: lx, y, z: lz, ry: 0 }); // (le repère d'un modèle : posé au sol, façade +z)
function usineK(o = {}) {
  return (m, T, w, d, h, rng) => {
    const s = poserK(m, T, choix(rng, o.hall || LISTES.usines), { w: w * 0.66, d, lx: -w * 0.17 }), lx = w * 0.33;
    if (o.chem) { const k = choix(rng, LISTES.cheminees), ss = Math.min(w * 0.3 / k.w, s * 1.6); poserK(m, T, k, { s: ss, lx, lz: -d * 0.25 }); m.emitters.push({ x: lx, y: k.h * ss + 0.02, z: -d * 0.25, type: 'smoke', rate: 1 }); }
    if (o.cuves) for (const lz of o.chem ? [d * 0.22] : [-d * 0.24, d * 0.24]) poserK(m, T, choix(rng, LISTES.cuves), { w: w * 0.3, d: d * 0.45, lx, lz });
    if (o.cont) for (const lz of [-d * 0.24, d * 0.24]) poserK(m, T, choix(rng, o.cont), { w: w * 0.3, d: d * 0.45, lx, lz, ry: Math.PI / 2 });
  };
}
const RECETTES = {
  'MODELS.usine': usineK({ chem: true, cuves: true }), 'MODELS.chimie': usineK({ cuves: true }), 'MODELS.raffinerie': usineK({ chem: true, cuves: true }),
  'MODELS.composants': usineK({ cont: LISTES.conteneurs }), 'MODELS.cartes': usineK({ cont: LISTES.conteneurs }), 'MODELS.industrie_usine': usineK({ chem: true }),
  'MODELS.serre': usineK({ hall: LISTES.hangars }),
  'ENERGIE.industriel': usineK({ chem: true }), 'ENERGIE.charbon': usineK({ chem: true, cont: LISTES.minerai }), 'ENERGIE.gaz': usineK({ chem: true, cuves: true }), 'ENERGIE.tac': usineK({ chem: true }),
  'EAU.incin': usineK({ chem: true, cont: LISTES.bennes }), 'EAU.metha': usineK({ cuves: true }), 'EAU.potab': usineK({ cuves: true }), 'EAU.pompage': usineK({ cuves: true }), 'EAU.dessal': usineK({ cuves: true }),
  'EAU.tri': usineK({ cont: LISTES.bennes }), 'EAU.decheterie': usineK({ cont: LISTES.conteneurs }), 'EAU.compost': usineK({ cont: LISTES.bennes }), 'EAU.decharge': usineK({ cont: LISTES.minerai }),
  'EAU.garage': usineK({ hall: LISTES.hangars }), 'EAU.quai': usineK({ hall: LISTES.hangars, cont: LISTES.conteneurs }),
  'EAU.reservoir': (m, T, w, d, h, rng) => { for (const lx of [-w * 0.25, w * 0.25]) poserK(m, T, K[IND + 'detail-tank-large'], { w: w * 0.48, d, lx }); },
  'EAU.chateau': (m, T, w, d) => { const k = K[LISTES.chateau[0]]; poserK(m, T, k, { s: Math.min(w, d) * 1.1 / k.w }); },
  'ENERGIE.poste': (m, T, w, d, h, rng) => { // poste électrique : portiques en grille, un bâtiment technique
    const k = K[LISTES.poteaux[1]], s = Math.min(w * 0.25 / k.w, d * 0.25 / k.d);
    for (const lx of [-w * 0.3, 0]) for (const lz of [-d * 0.3, 0, d * 0.3]) poserK(m, T, k, { s, lx, lz });
    poserK(m, T, choix(rng, LISTES.hangars), { w: w * 0.3, d: d * 0.4, lx: w * 0.33 });
  },
  'ENERGIE.hopital': (m, T, w, d, h, rng) => { NOUVEAU.sante(m, T, w, d * 0.8, h, rng); for (const lx of [-w * 0.42, w * 0.42]) poserK(m, T, choix(rng, LISTES.arbres), { s: w * 0.12, lx, lz: d * 0.4 }); },
  'MODELS.labo': (m, T, w, d, h, rng) => NOUVEAU.campus(m, T, w, d, h, rng),
  'MODELS.immeubles': (m, T, w, d, h, rng) => { for (const lx of [-w / 3, 0, w / 3]) poserK(m, T, choix(rng, LISTES.barres), { w: w * 0.31, d: d * 0.8, lx }); },
  'MODELS.antennes': (m, T, w, d, h, rng) => { const k = K[LISTES.poteaux[0]]; for (const [lx, lz] of [[-w * 0.25, -d * 0.2], [w * 0.25, -d * 0.2], [0, d * 0.25]]) poserK(m, T, k, { s: Math.min(w, d) * 0.9 / k.h, lx, lz }); },
  'MODELS.industrie_caserne': (m, T, w, d, h, rng) => { poserK(m, T, choix(rng, LISTES.hangars), { w: w * 0.62, d: d * 0.9, lx: -w * 0.18 }); for (const lz of [-d * 0.25, d * 0.25]) poserK(m, T, K[IND + 'shipping-container-c'], { w: w * 0.3, d: d * 0.4, lx: w * 0.33, lz, ry: Math.PI / 2 }); },
  'MODELS.industrie_palais': (m, T, w, d, h, rng) => NOUVEAU.civique(m, T, w, d, h, rng), 'MODELS.industrie_hotel': (m, T, w, d, h, rng) => NOUVEAU.civique(m, T, w, d, h, rng),
  'MODELS.industrie_theatre': (m, T, w, d, h, rng) => NOUVEAU.com(m, T, w, d, h, rng),
  'MODELS.industrie_jardin': (m, T, w, d, h, rng) => NOUVEAU.loisir(m, T, w, d, h, rng), 'MODELS.industrie_statue': (m, T, w, d, h, rng) => NOUVEAU.loisir(m, T, w, d, h, rng),
};
/** L'emprise (largeur, profondeur, centrée) d'un modèle procédural, sans son socle. */
function dims(o) { let x = 0.1, z = 0.1; const p = o.body.pos; for (let i = 0; i < p.length; i += 3) if (p[i + 1] > 0.036) { x = Math.max(x, Math.abs(p[i])); z = Math.max(z, Math.abs(p[i + 2])); } return [2 * x * 0.9, 2 * z * 0.9]; }

/** Installe les modèles : charge les .glb (en parallèle), puis remplace les îlots, les gratte-ciels natifs, le château d'eau. */
export async function installer() {
  const t0 = performance.now(), loader = new GLTFLoader(), noms = [...new Set(Object.values(LISTES).flat())];
  await Promise.all(noms.map(n => convertir(loader, n)));
  Object.assign(FACADES, NOUVEAU);
  SURCHARGE.natif = (m, nom, x, z, ry, rng, k, grand) => { // les tours vitrées de la démo → gratte-ciels Kenney
    if (nom !== 'gratteciel') return false;
    const kk = choix(rng, LISTES.tours), H = grand ? 0.6 + rng() * 0.25 : 0.45 + rng() * 0.15, s = Math.min(0.17 / kk.w, H / kk.h);
    incruster(m, { body: kk.geo, height: kk.h }, x, z, s, ry, Y0); return true;
  };
  const TABLES = { MODELS, ENERGIE, EAU };
  for (const [cle, f] of Object.entries(RECETTES)) {
    const [t, nom] = cle.split('.'), orig = TABLES[t][nom];
    if (!orig) { console.warn('[kenney] modèle absent', cle); continue; }
    TABLES[t][nom] = (rng, ...a) => { const o = orig(rng, ...a), [w, d] = dims(o), m = nouveauModele(); HMAX = o.height * 1.15; try { f(m, R0, w, d, o.height, rng); } finally { HMAX = 0; } return m; };
  }
  const port = MODELS.moderne_q_port; // un cargo à quai, dans l'eau devant le port (+z)
  MODELS.moderne_q_port = (rng, v, liens) => { const m = port(rng, v, liens), k = K[LISTES.navires[v % 2]]; if (v <= 2) incruster(m, { body: k.geo, height: k.h }, -0.18, 0.74, 0.17 / k.w, Math.PI / 2, Y0 - 0.02); return m; };
  const tris = noms.reduce((a, n) => a + K[n].tris, 0);
  return `[kenney] ${noms.length} modèles, ${tris} triangles au total, ${Math.round(performance.now() - t0)} ms`;
}
