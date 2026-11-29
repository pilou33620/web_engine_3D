// ─────────────────────────────────────────────────────────────
//  Maquette de l'Aquitaine (Gironde, Landes, Lot-et-Garonne, Dordogne, Pyrénées-Atlantiques).
//  Les vraies côtes, fleuves, lacs, Pyrénées et villes, reportés de leurs longitudes et latitudes
//  sur la grille hexagonale : le nord est en z négatif, une case fait ≈ 5,5 km sur une grande carte.
//  Hors de la région (Charente, Limousin, Quercy, Gers, Espagne) le terrain existe mais reste sous le brouillard.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { HexGrid, hexDistance, hexRound } from './hex.js';
import { makeNoise2D, fbm, clamp, smoothstep } from './noise.js';
import { makeBridge } from './Buildings.js';

const LON0 = -0.17, LAT0 = 44.25, KX = 79.6, KY = 111.2; // km par degré à 44° N

// Contour de la région (lon, lat), dans le sens des aiguilles d'une montre depuis la pointe de Grave
const REGION = [
  [-1.07, 45.58], [-0.98, 45.50], [-0.85, 45.43], [-0.72, 45.35], [-0.60, 45.28], [-0.45, 45.20], [-0.25, 45.15], [-0.05, 45.12],
  [0.05, 45.25], [0.25, 45.45], [0.45, 45.62], [0.63, 45.72], [0.82, 45.62], [1.02, 45.60], [1.15, 45.45], [1.25, 45.35],
  [1.42, 45.15], [1.45, 44.95], [1.32, 44.75], [1.10, 44.60], [1.07, 44.40], [1.02, 44.25], [0.85, 44.10], [0.70, 43.98],
  [0.40, 43.98], [0.18, 44.05], [0.05, 43.90], [-0.05, 43.70], [-0.05, 43.45], [0.02, 43.25], [-0.10, 43.05], [-0.30, 42.85],
  [-0.55, 42.80], [-0.75, 42.93], [-1.00, 43.00], [-1.30, 43.10], [-1.38, 43.25], [-1.60, 43.27], [-1.78, 43.34],
  [-1.78, 43.37], [-1.66, 43.39], [-1.56, 43.48], [-1.52, 43.53], [-1.45, 43.65], [-1.36, 44.00], [-1.30, 44.20],
  [-1.26, 44.40], [-1.25, 44.65], [-1.20, 45.00], [-1.17, 45.20], [-1.13, 45.50],
];
// Côte atlantique (lat → lon du trait de côte), prolongée vers la Charente et l'Espagne
const COTE = [[46.2, -1.25], [45.8, -1.20], [45.62, -1.10], [45.5, -1.13], [45.2, -1.17], [45.0, -1.20], [44.65, -1.255], [44.55, -1.25],
  [44.4, -1.26], [44.2, -1.30], [44.0, -1.36], [43.8, -1.42], [43.65, -1.45], [43.52, -1.52], [43.48, -1.56], [43.39, -1.66], [43.37, -1.78], [43.30, -3.5], [42.0, -3.5]];
// Frontière espagnole (crête des Pyrénées), d'ouest en est
const FRONTIERE = [[-1.78, 43.34], [-1.60, 43.27], [-1.38, 43.25], [-1.30, 43.10], [-1.00, 43.00], [-0.75, 42.93], [-0.55, 42.80], [-0.30, 42.85], [0.0, 42.75], [0.6, 42.70], [1.5, 42.60]];
// Fleuves (parcourus case à case : un lit continu d'une case de large)
const FLEUVES = {
  Garonne: [[-0.56, 45.03], [-0.55, 44.85], [-0.32, 44.64], [-0.24, 44.55], [-0.04, 44.58], [0.165, 44.50], [0.34, 44.30], [0.62, 44.19], [0.80, 44.12], [1.0, 44.05], [1.3, 43.85], [1.45, 43.6]],
  Dordogne: [[-0.56, 45.03], [-0.45, 44.97], [-0.24, 44.91], [-0.04, 44.85], [0.22, 44.84], [0.48, 44.85], [0.74, 44.84], [0.90, 44.85], [1.17, 44.82], [1.47, 44.89], [1.9, 44.95]],
  Isle: [[-0.24, 44.91], [-0.13, 45.04], [0.36, 45.03], [0.72, 45.18], [0.95, 45.30], [1.2, 45.5]],
  Lot: [[0.34, 44.30], [0.70, 44.41], [0.97, 44.49], [1.2, 44.48], [1.6, 44.45]],
  Adour: [[-1.60, 43.53], [-1.47, 43.50], [-1.30, 43.55], [-1.05, 43.71], [-0.80, 43.75], [-0.57, 43.76], [-0.26, 43.70], [0.0, 43.55], [0.1, 43.2]],
  'Gave de Pau': [[-1.10, 43.55], [-0.77, 43.49], [-0.37, 43.29], [-0.05, 43.10]],
  Midouze: [[-0.95, 43.72], [-0.81, 43.83], [-0.50, 43.89]],
};
// Estuaire, bassin et lacs : [polyligne, largeur en km]
const EAUX = [
  [[[-1.10, 45.62], [-0.95, 45.48], [-0.80, 45.33], [-0.68, 45.17], [-0.58, 45.05]], 9, 'deep'], // estuaire de la Gironde
  [[[-1.25, 44.60], [-1.20, 44.66], [-1.12, 44.70], [-1.05, 44.68]], 7, 'shallow'],               // bassin d'Arcachon
  [[[-1.10, 45.22], [-1.09, 45.10]], 4, 'shallow'],                                               // lac d'Hourtin-Carcans
  [[[-1.18, 44.53], [-1.15, 44.45]], 5, 'shallow'],                                               // étang de Cazaux-Sanguinet
  [[[-1.22, 44.36], [-1.14, 44.33]], 4, 'shallow'],                                               // étang de Biscarrosse-Parentis
];
// Villes : nom, lon, lat, taille (3 métropole … 0 bourg)
export const VILLES = [
  ['Bordeaux', -0.60, 44.84, 3], ['Bayonne', -1.475, 43.49, 2], ['Pau', -0.37, 43.30, 2], ['Agen', 0.62, 44.20, 1], ['Périgueux', 0.72, 45.18, 1],
  ['Mont-de-Marsan', -0.50, 43.89, 1], ['Biarritz', -1.56, 43.47, 1], ['Arcachon', -1.17, 44.64, 1], ['Dax', -1.05, 43.71, 1], ['Bergerac', 0.48, 44.85, 1],
  ['Libourne', -0.24, 44.92, 0], ['Sarlat', 1.22, 44.89, 0], ['Villeneuve-sur-Lot', 0.70, 44.41, 0], ['Marmande', 0.165, 44.50, 0],
  ['Saint-Émilion', -0.155, 44.89, 0], ['Oloron', -0.61, 43.19, 0], ['Saint-Jean-de-Luz', -1.66, 43.39, 0], ['Lacanau', -1.08, 45.00, 0],
  ['Pauillac', -0.75, 45.20, 0], ['Langon', -0.24, 44.55, 0], ['Nontron', 0.66, 45.53, 0], ['Orthez', -0.77, 43.49, 0],
];
// Autoroutes : paires de villes reliées par la route
const ROUTES = [['Bordeaux', 'Arcachon'], ['Bordeaux', 'Libourne'], ['Libourne', 'Périgueux'], ['Bordeaux', 'Langon'], ['Langon', 'Marmande'], ['Marmande', 'Agen'],
  ['Langon', 'Mont-de-Marsan'], ['Mont-de-Marsan', 'Pau'], ['Bordeaux', 'Dax'], ['Dax', 'Bayonne'], ['Bayonne', 'Biarritz'], ['Biarritz', 'Saint-Jean-de-Luz'],
  ['Bayonne', 'Orthez'], ['Orthez', 'Pau'], ['Pau', 'Oloron'], ['Libourne', 'Bergerac'], ['Bergerac', 'Sarlat'], ['Agen', 'Villeneuve-sur-Lot'], ['Bordeaux', 'Pauillac'],
  ['Bordeaux', 'Lacanau'], ['Périgueux', 'Nontron'], ['Périgueux', 'Sarlat'], ['Libourne', 'Saint-Émilion']];
// Lieux nommés sur la maquette
const LIEUX = [['Dune du Pilat', -1.21, 44.59], ["Pic du Midi d'Ossau", -0.44, 42.86], ['Bassin d’Arcachon', -1.15, 44.69], ['Estuaire de la Gironde', -0.88, 45.40],
  ['Forêt des Landes', -0.85, 44.20], ['Périgord', 0.95, 45.05], ['Pays basque', -1.30, 43.30], ['Médoc', -0.95, 45.25], ['Océan Atlantique', -1.75, 44.40]];

// ── Géométrie
const inPoly = (x, y, P) => { let ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; };
const distSeg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
const km = ([lon, lat]) => [(lon - LON0) * KX, -(lat - LAT0) * KY];
const distKm = (p, L) => { let m = Infinity; for (let i = 0; i < L.length - 1; i++) m = Math.min(m, distSeg(p[0], p[1], ...L[i], ...L[i + 1])); return m; };
const coteLon = (lat) => { for (let i = 0; i < COTE.length - 1; i++) { const [a, la] = COTE[i], [b, lb] = COTE[i + 1]; if (lat <= a && lat >= b) return la + (lb - la) * (a - lat) / (a - b); } return -3.5; };

export function generateAquitaine(radius = 38) {
  const grid = new HexGrid(radius);
  const S = 120 / radius; // km par unité : la région tient dans la grille quelle que soit sa taille
  const lonlat = (c) => [LON0 + c.x * S / KX, LAT0 - c.z * S / KY];
  const toCell = (lon, lat) => grid.at((lon - LON0) * KX / S, -(lat - LAT0) * KY / S);
  const nH = makeNoise2D('aquitaine:h'), nM = makeNoise2D('aquitaine:m');
  const REG = REGION.map(km), EAUXkm = EAUX.map(([L, w, b]) => [L.map(km), w, b]), FRONTkm = FRONTIERE.map(km);

  for (const c of grid.cells) {
    const [lon, lat] = lonlat(c), p = [c.x * S, c.z * S];
    c.lon = lon; c.lat = lat;
    c.region = inPoly(p[0], p[1], REG);
    c.moist = clamp(0.6 + fbm(nM, lon * 3, lat * 3, 2) * 0.2, 0, 1);
    const mer = (coteLon(lat) - lon) * KX; // km au large de la côte (> 0 : en mer)
    if (mer > 0) {
      c.h = -Math.min(2.6, 0.3 + Math.round(mer / 18) * 0.15);
      c.biome = c.h > -0.5 ? 'shallow' : 'deep';
      c.temp = 0.55;
      continue;
    }
    // Relief : Pyrénées au sud (crête sur la frontière), collines du Périgord et de l'Agenais, plaine des Landes
    const dF = distKm(p, FRONTkm); // la crête suit la frontière, le versant espagnol redescend de même
    const massif = lon < -1.3 ? 0.4 : lon < -0.9 ? 0.4 + (lon + 1.3) * 1.5 : 1; // Pays basque bas, Béarn haut
    const montagne = Math.pow(clamp(1 - dF / 48, 0, 1), 1.4) * massif;
    let h = 0.14;
    if (montagne > 0.08) h = Math.max(0.14, montagne * 3.9 + nH(lon * 9, lat * 9) * 0.35);
    else {
      const landes = lon < -0.2 && lat < 44.75 && lat > 43.6; // plateau sableux, plat
      const coll = fbm(nH, lon * 4, lat * 4, 3) * 0.5 + 0.5 + (lon > 0.2 ? 0.15 : 0) + (lat > 45.2 && lon > 0.4 ? 0.2 : 0);
      if (!landes) h = 0.14 + Math.round(smoothstep(0.45, 0.95, coll) * 2) * 0.14;
    }
    if (h > 0.5) h = Math.max(0.56, Math.round(h / 0.28) * 0.28);
    c.h = h;
    c.temp = clamp(0.56 - Math.max(0, h - 0.5) * 0.09, 0, 1);
    // Biomes : pinède landaise, vignes et prés, forêts du Périgord, montagne
    if (h >= 3.0) c.biome = 'snow';
    else if (h >= 1.7) c.biome = 'rock';
    else if (h >= 0.8) c.biome = 'forest';
    else if (lon < -0.25 && lat < 44.85 && lat > 43.62) c.biome = 'pinede';
    else if (lon > 0.3 && lat > 44.7) c.biome = nM(lon * 6, lat * 6) > -0.1 ? 'forest' : 'meadow';
    else if (lat < 43.62) c.biome = 'meadow';
    else c.biome = nM(lon * 7, lat * 7) > 0.2 ? 'meadow' : 'grass';
  }
  // Estuaire, bassin d'Arcachon, lacs
  for (const c of grid.cells) {
    if (c.h < 0) continue;
    for (const [L, w, b] of EAUXkm) if (distKm([c.x * S, c.z * S], L) < Math.max(w / 2, S * 0.9)) { c.h = b === 'deep' ? -0.8 : -0.3; c.biome = b; }
  }
  // Fleuves : ligne hexagonale d'une case à la suivante, donc un lit continu d'une seule case de large
  for (const L of Object.values(FLEUVES)) for (let i = 0; i < L.length - 1; i++) {
    const a = toCell(...L[i]), b = toCell(...L[i + 1]); if (!a || !b) continue;
    const n = hexDistance(a, b);
    for (let k = 0; k <= n; k++) {
      const t = n ? k / n : 0, h = hexRound(a.q + (b.q - a.q) * t + 1e-6, a.r + (b.r - a.r) * t + 1e-6), c = grid.get(h.q, h.r);
      if (c && c.h >= 0) { c.h = -0.3; c.biome = 'shallow'; c.riviere = true; }
    }
  }
  // Côtes : plages et dunes le long de l'Atlantique, la dune du Pilat plus haute
  for (const c of grid.cells) c.coast = c.h >= 0 && c.n.some(n => n && n.h < 0);
  for (const c of grid.cells) {
    if (c.h < 0 || c.h > 0.3) continue;
    if (c.n.some(n => n && n.h < 0 && !n.riviere && (coteLon(n.lat) - n.lon) * KX > 0)) c.biome = 'beach';
  }
  const pilat = toCell(-1.21, 44.59);
  if (pilat && pilat.h >= 0) { pilat.h = 0.56; pilat.biome = 'beach'; }
  for (const c of grid.cells) c.coast = c.h >= 0 && c.n.some(n => n && n.h < 0);
  grid.volcano = null;
  grid.seed = 'aquitaine'; grid.shape = 'aquitaine';
  grid.toCell = toCell;
  grid.villes = VILLES.map(([nom, lon, lat, taille]) => {
    let c = toCell(lon, lat);
    const d = (n) => (n.lon - lon) ** 2 + (n.lat - lat) ** 2;
    if (c && c.h < 0) c = c.n.filter(n => n && n.h >= 0).sort((m, n) => d(m) - d(n))[0] || c; // une ville au bord d'un fleuve : sur sa rive
    return c && { nom, taille, cell: c };
  }).filter(Boolean);
  grid.lieux = LIEUX.map(([nom, lon, lat]) => ({ nom, cell: toCell(lon, lat) })).filter(l => l.cell);
  return grid;
}

/** Brouillard de guerre : seule la région (et sa côte) est dévoilée, le pourtour reste délavé. */
export function revealAquitaine(fow, grid) {
  if (!fow.explored) return;
  for (const c of grid.cells) if (c.region || c.h < 0 && !c.riviere && c.lat > 43.38 && c.lat < 45.6 && c.lon > -2.2) fow.explored[c.i] = 1;
  fow.dirty = true;
}

/** Peuple la maquette à l'époque moderne : villes, autoroutes et ponts, vignobles, vergers, centrale du Blayais, Lacq, phares. */
export function populateAquitaine(engine, rng) {
  const { grid, buildings: B, roads, vehicles: V } = engine;
  const free = (c) => c && c.h >= 0 && c.h < 1.2 && !c.building && !c.road;
  const ville = Object.fromEntries(grid.villes.map(v => [v.nom, v]));
  const at = (lon, lat) => grid.toCell(lon, lat);

  // ── Autoroutes : un fleuve se franchit sur un pont (une ou deux cases d'eau), jamais la mer ni l'estuaire
  let goal = null;
  const cost = (a, b) => {
    if (b.h < 0) return b.riviere ? 9 : Infinity;
    if (b.building && b !== goal || a.h >= 0 && Math.abs(a.h - b.h) > 0.3 || b.h > 1.2) return Infinity; // (au sortir d'un pont, la pente ne compte pas)
    return b.road ? 0.4 : 1;
  };
  for (const [x, y] of ROUTES) {
    const A = ville[x]?.cell, Z = ville[y]?.cell; if (!A || !Z) continue;
    goal = Z; const p = grid.path(A, Z, cost); if (!p) continue;
    for (let i = 0; i < p.length; i++) {
      if (p[i].h >= 0) { p[i].road = true; continue; }
      let j = i; while (j < p.length && p[j].h < 0) j++;
      const a = p[i - 1], b = p[j];
      if (a && b && j - i <= 2) engine.props.add(makeBridge(a, b, B.bodyMat));
      i = j - 1;
    }
  }
  // ── Villes par anneaux
  for (const { cell: T, taille } of grid.villes) {
    const R = [1, 1, 2, 3][taille];
    for (const c of grid.within(T, R)) {
      if (!free(c) || c.biome === 'beach' && c !== T) continue;
      const d = hexDistance(c, T);
      if (d === R && rng() < (taille ? 0.3 : 0.6)) continue;
      let type = 'maisons';
      if (taille === 3) type = d === 0 ? 'tours' : d === 1 ? 'immeubles' : d === 2 && rng() < 0.5 ? 'immeubles' : 'maisons';
      else if (taille >= 1 && d === 0) type = 'immeubles';
      else if (taille === 2 && d === 1 && rng() < 0.5) type = 'immeubles';
      B.add(c, type, { animate: false, rng });
    }
  }
  const place = (c, type, n = 1, rayon = 2) => {
    if (!c) return 0;
    let k = 0;
    for (const x of grid.within(c, rayon).sort((p, q) => hexDistance(p, c) - hexDistance(q, c) + (rng() - 0.5) * 0.8)) {
      if (k >= n) break;
      if (free(x) && x.biome !== 'beach' && B.canPlace(x, type)) { B.add(x, type, { animate: false, rng }); k++; }
    }
    return k;
  };
  // ── Vignobles : Médoc, Saint-Émilion, Graves et Sauternes, Entre-deux-Mers, Bergerac ; vergers de l'Agenais (pruneaux)
  for (const [lon, lat, n] of [[-0.82, 45.12, 5], [-0.15, 44.90, 6], [-0.38, 44.62, 5], [-0.30, 44.75, 4], [0.45, 44.80, 4], [-0.68, 45.25, 3]]) place(at(lon, lat), 'industrie_vignoble', n, 3);
  for (const [lon, lat, n] of [[0.55, 44.32, 6], [0.30, 44.40, 4]]) place(at(lon, lat), 'verger', n, 3);
  for (const [lon, lat, n] of [[0.15, 44.15, 5], [-0.25, 43.80, 4], [0.40, 44.05, 4]]) { place(at(lon, lat), 'ferme', 1, 2); place(at(lon, lat), 'champ', n, 3); }
  place(at(-0.80, 43.75), 'pivot', 3, 3); // maïs irrigué des Landes
  // ── Énergie et industrie
  place(at(-0.69, 45.26), 'centrale', 1, 2);           // centrale nucléaire du Blayais, sur l'estuaire
  place(at(-0.68, 44.73), 'solaire', 5, 2);            // parc solaire de Cestas
  place(at(-0.62, 43.41), 'chimie', 1, 2); place(at(-0.62, 43.41), 'raffinerie', 1, 2); // bassin de Lacq
  place(at(-0.66, 44.90), 'usine', 2, 2);              // Mérignac, aéronautique
  place(at(-0.64, 44.79), 'labo', 1, 1);               // campus de Pessac-Talence
  place(at(-0.62, 44.66), 'dome', 1, 2);               // laser Mégajoule, Le Barp
  place(at(-1.20, 44.45), 'antennes', 1, 2);           // Biscarrosse, essais de missiles
  place(at(-0.70, 44.80), 'meteo', 1, 2);
  place(at(-1.1, 43.80), 'eolienne', 3, 3);
  // ── Phares : pointe de Grave (face à Cordouan), cap Ferret, Biarritz ; ports de Bayonne et d'Arcachon
  for (const [lon, lat] of [[-1.07, 45.56], [-1.24, 44.65], [-1.55, 43.49]]) { const c = at(lon, lat); const p = c && grid.within(c, 2).find(x => free(x) && x.coast); if (p) B.add(p, 'phare', { animate: false, rng }); }
  for (const [lon, lat] of [[-1.47, 43.51], [-1.15, 44.65]]) { const c = at(lon, lat); const p = c && grid.within(c, 2).find(x => free(x) && x.coast && B.canPlace(x, 'port')); if (p) B.add(p, 'port', { animate: false, rng }); }

  roads.rebuild();
  V.addCars(20, rng);
  // Voiliers au large et sur le bassin, montgolfières au-dessus des vignes
  const ocean = grid.cells.filter(c => c.biome === 'shallow' && !c.riviere && grid.within(c, 1).every(n => n.h < 0)).sort(() => rng() - 0.5);
  for (const c of ocean.slice(0, 6)) V.addBoat(c.x, c.z, 0.8);
  for (const [lon, lat] of [[-0.15, 44.90], [-0.82, 45.12], [0.72, 45.10]]) { const c = at(lon, lat); if (c) V.addBalloon(c.x, c.z, 4 + rng() * 3); }
  return { towns: [ville.Bordeaux.cell] };
}

/** Noms des villes et des lieux, en étiquettes au-dessus de la maquette. */
export class Noms {
  constructor(engine, layer) { this.e = engine; this.layer = layer; this.els = []; this.v = new THREE.Vector3(); }
  set(grid) {
    for (const el of this.els) el.remove();
    this.list = grid.villes ? [...grid.villes, ...grid.lieux.map(l => ({ ...l, lieu: true }))] : [];
    this.els = this.list.map(v => {
      const el = document.createElement('div');
      el.className = 'tag nom' + (v.lieu ? ' lieu' : '') + (v.taille >= 2 ? ' grande' : '');
      el.textContent = v.nom;
      this.layer.appendChild(el);
      return el;
    });
  }
  update() {
    if (!this.els.length) return;
    const w = this.layer.clientWidth, h = this.layer.clientHeight, dist = this.e.rig.dist;
    this.list.forEach((v, i) => {
      const el = this.els[i];
      // les bourgs n'apparaissent que de près, les métropoles toujours
      const voir = v.lieu ? dist > 25 : v.taille >= 2 || (v.taille === 1 ? dist < 110 : dist < 55);
      this.v.set(v.cell.x, Math.max(0, v.cell.h) + (v.lieu ? 0.6 : 1.1), v.cell.z).project(this.e.camera);
      if (!voir || this.v.z > 1 || Math.abs(this.v.x) > 1.05 || Math.abs(this.v.y) > 1.05) { el.style.display = 'none'; return; }
      el.style.display = '';
      el.style.transform = `translate3d(${((this.v.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-this.v.y * 0.5 + 0.5) * h).toFixed(1)}px, 0) translate(-50%, -100%)`;
    });
  }
}
