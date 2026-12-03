// ─────────────────────────────────────────────────────────────
//  Peuplement automatique de la carte de démonstration :
//  villes faites de quartiers (Quartiers.js) reliées par des routes, train,
//  port et cargos, spatioport, ponts, montgolfières, voiliers.
// ─────────────────────────────────────────────────────────────
import { hexDistance, DIRS } from './hex.js';
import { makeBridge, CATALOG } from './Buildings.js';

/** L'ordre dans lequel une ville reçoit ses quartiers (ceux que l'époque n'a pas sont sautés ; le port se pose à part, sur la côte). */
export const PLAN_VILLE = ['centre', 'residentiel', 'commerce', 'gouvernement', 'culte', 'residentiel', 'industrie', 'theatre', 'campus', 'divertissement', 'aqueduc', 'residentiel', 'camp', 'diplomatique', 'parc', 'canal'];
/** Pose n quartiers de l'époque autour du centre T, de proche en proche : chacun touche une rue ou un quartier déjà posé, de plain-pied
 *  (les rues d'un quartier sortent au milieu de ses bords : elles se raccordent ainsi aux routes et aux quartiers voisins).
 *  libre(c) : les cases permises ; R : jusqu'où chercher ; port : un quartier du port en plus si la côte est à portée ; debut : où commencer dans PLAN_VILLE (1 : le centre est déjà posé). Rend les quartiers posés. */
export function poserQuartiers(engine, T, epoque, n, rng, { libre = () => true, R = 4, port = true, debut = 0 } = {}) {
  const { grid, buildings: B } = engine, poses = [], id = q => `${epoque}_q_${q}`;
  const dedans = c => c.h >= 0 && c.h < 0.5 && !c.lava && c.biome !== 'marsh' && libre(c);
  const accroche = (c, dh = 0.05) => c.n.some(v => v && (v.road || poses.some(it => it.cell === v)) && Math.abs(v.h - c.h) < dh);
  const zone = grid.within(T, R).sort((a, b) => hexDistance(a, T) - hexDistance(b, T) + (rng() - 0.5) * 0.8);
  const poser = (type, pred = () => true, dh) => { const c = zone.find(c => dedans(c) && pred(c) && B.canPlace(c, type) && accroche(c, dh)); const it = c && B.add(c, type, { animate: false, rng }); if (it) poses.push(it); return it; };
  if (port && CATALOG[id('port')]) poser(id('port'), c => c.coast, 0.32); // d'abord : la côte est rare (la plage est souvent une marche plus bas que la rue)
  for (const q of PLAN_VILLE.slice(debut)) { if (poses.length >= n) break; if (CATALOG[id(q)]) poser(id(q)); }
  return poses;
}

export function populateDemo(engine, rng) {
  const { grid, buildings: B, roads, rails, power, vehicles: V } = engine;
  const land = grid.cells.filter(c => c.h >= 0 && !c.lava);
  const free = (c) => c && c.h >= 0 && !c.lava && !c.building && !c.road && !c.rail;
  const low = (c) => c.h < 0.5;
  const near = (center, dMin, dMax, pred) => grid.within(center, dMax)
    .filter(c => hexDistance(c, center) >= dMin && pred(c))
    .sort((a, b) => hexDistance(a, center) - hexDistance(b, center) + (rng() - 0.5) * 1.5);
  const waterDist = (c) => { for (let r = 1; r <= 4; r++) if (grid.within(c, r).some(n => n.h < 0 && n.biome !== 'marsh')) return r; return 5; };

  // ── 1. Villes
  const cand = land.filter(c => low(c) && ['grass', 'meadow', 'forest', 'savanna', 'beach', 'jungle'].includes(c.biome) && c.temp > 0.36 && c.temp < 0.8)
    .map(c => ({ c, s: grid.within(c, 2).filter(n => n.h >= 0 && low(n) && n.biome !== 'marsh').length - waterDist(c) * 1.2 + rng() * 3 }))
    .sort((a, b) => b.s - a.s);
  const towns = [];
  for (const { c } of cand) { if (towns.every(t => hexDistance(t, c) >= 11)) towns.push(c); if (towns.length === 3) break; }

  const roadCost = (a, b) => {
    if (b.h < 0 || b.lava || (b.building && b !== goalRef)) return Infinity;
    if (Math.abs(a.h - b.h) > 0.3) return Infinity;
    return b.road ? 0.4 : low(b) ? 1 : 2.5;
  };
  let goalRef = null;
  const roadPath = (a, b) => { goalRef = b; const p = grid.path(a, b, roadCost); if (p) for (const c of p) { c.road = true; } return p; };

  towns.forEach((T, k) => {
    const R = k === 0 ? 3 : 2;
    // Axes principaux de la ville
    const dirs = [0, 2, 4].map(d => (d + k) % 6);
    T.road = true;
    for (const d of dirs) {
      let cur = T;
      for (let s = 0; s < R + 1; s++) {
        const nx = cur.n[d]; if (!nx || nx.h < 0 || nx.lava || Math.abs(nx.h - cur.h) > 0.3) break;
        nx.road = true; cur = nx;
      }
    }
    poserQuartiers(engine, T, 'moderne', k === 0 ? 10 : k === 1 ? 6 : 4, rng); // la ville : quelques quartiers le long de ses rues
  });
  // Routes entre les villes
  for (let i = 1; i < towns.length; i++) roadPath(towns[i - 1], towns[i]);

  const big = towns[0] || land[Math.floor(land.length / 2)];
  const place = (center, dMin, dMax, type, pred = () => true) => {
    const c = near(center, dMin, dMax, x => free(x) && B.canPlace(x, type) && pred(x))[0];
    return c ? B.add(c, type, { animate: false, rng }) : null;
  };

  // ── 2. Train entre les deux premières villes
  if (towns.length >= 2) {
    const s = near(towns[0], 4, 6, c => free(c) && low(c))[0], g = near(towns[1], 3, 5, c => free(c) && low(c))[0];
    if (s && g) {
      const p = grid.path(s, g, (a, b) => (b.h < 0 || b.lava || b.building || Math.abs(a.h - b.h) > 0.15 || (a.road && b.road)) ? Infinity : b.road ? 6 : 1); // (une route se traverse, elle ne se longe pas)
      if (p && p.length > 5) { const line = rails.add(p); V.addTrain(line, 4); }
    }
  }

  // ── 3. Quartiers à l'écart des villes : zone industrielle, aérodrome, réserve
  place(big, 4, 7, 'moderne_q_industrie', low); place(towns[1] || big, 3, 6, 'moderne_q_aerodrome', low);
  place(towns[2] || big, 3, 7, 'moderne_q_reserve', c => low(c) && /forest|jungle|meadow|grass/.test(c.biome));

  // ── 6. Port + cargos
  // Le port doit donner sur une vraie étendue d'eau (pas une mare) pour que les cargos naviguent
  const openWater = (c) => {
    const start = c.n.find(n => n && n.h < -0.3); if (!start) return 0;
    const seen = new Set([start.i]), q = [start];
    while (q.length && seen.size < 90) { const x = q.shift(); for (const n of x.n) if (n && n.h < -0.2 && n.biome !== 'marsh' && !seen.has(n.i)) { seen.add(n.i); q.push(n); } }
    return seen.size;
  };
  const portCell = near(big, 1, 9, c => free(c) && c.coast && low(c) && c.n.some(n => n && n.h < -0.3) && openWater(c) >= 90)[0]
    || near(big, 1, 6, c => free(c) && c.coast && low(c) && c.n.some(n => n && n.h < -0.3))[0];
  if (portCell) {
    B.add(portCell, 'moderne_q_port', { animate: false, rng });
    const sea = portCell.n.find(n => n && n.h < -0.3);
    // Eau accessible depuis le port (parcours en largeur), puis routes vers le large
    const seen = new Map([[sea.i, 0]]), queue = [sea], wet = (c) => c && c.h < -0.2 && c.biome !== 'marsh';
    while (queue.length) { const c = queue.shift(); for (const n of c.n) if (wet(n) && !seen.has(n.i)) { seen.set(n.i, seen.get(c.i) + 1); queue.push(n); } }
    const maxD = Math.max(...seen.values()), dMin = Math.min(8, Math.max(3, Math.floor(maxD * 0.6)));
    const far = grid.cells.filter(c => seen.has(c.i) && seen.get(c.i) >= dMin && seen.get(c.i) < 26).sort((a, b) => (b.h < -0.8) - (a.h < -0.8) || rng() - 0.5);
    let ships = 0;
    for (const f of far.slice(0, 30)) {
      const p = grid.path(sea, f, (a, b) => wet(b) ? (b.h < -0.5 ? 1 : 1.6) : Infinity);
      if (p && p.length > 3) { V.addShip(p, 'cargo'); for (const c of p) for (const n of [c, ...c.n]) if (n) n.chenal = true; if (++ships >= 2) break; } // (chenal : pas de pont ici)
    }
  }
  // ── 7. Spatioport (zone chaude, plate)
  const space = land.filter(c => free(c) && low(c) && c.temp > 0.6 && towns.every(t => hexDistance(t, c) > 5) && grid.within(c, 1).every(n => n.h >= 0 && Math.abs(n.h - c.h) < 0.01)).sort(() => rng() - 0.5)[0];
  if (space) B.add(space, 'moderne_q_spatioport', { animate: false, rng });

  // ── 8. Pont au-dessus d'un bras de mer
  let bridge = null;
  for (const a of land.filter(c => c.h < 0.6 && !c.building).sort((x, y) => hexDistance(x, big) - hexDistance(y, big))) {
    for (let d = 0; d < 6 && !bridge; d++) {
      let cur = a, k = 0, chenal = false;
      while (cur.n[d] && cur.n[d].h < 0 && cur.n[d].biome !== 'marsh' && k < 4) { cur = cur.n[d]; k++; chenal ||= !!cur.chenal; }
      const b = cur.n[d];
      // jamais sur le passage d'un cargo, ni dans le rectangle que couvre l'ouvrage (un pont en biais déborde de ses cases)
      const M = 1.3, pres = (c) => c.chenal && c.x > Math.min(a.x, b.x) - M && c.x < Math.max(a.x, b.x) + M && c.z > Math.min(a.z, b.z) - M && c.z < Math.max(a.z, b.z) + M;
      if (k >= 2 && !chenal && b && b.h >= 0 && b.h < 0.6 && !b.building && Math.abs(b.h - a.h) < 0.2 && !grid.cells.some(pres)) bridge = [a, b];
    }
    if (bridge) break;
  }
  engine.bridge = bridge; // (ses deux culées, pour qui veut savoir où il est)
  if (bridge) { for (const c of bridge) c.reserve = true; engine.props.add(makeBridge(bridge[0], bridge[1], B.bodyMat)); }

  // ── 9. Véhicules et décor mobile
  roads.rebuild();
  V.addCars(16, rng);
  const shallow = grid.cells.filter(c => c.h < 0 && c.h > -0.8 && c.biome !== 'marsh' && !c.ice).sort(() => rng() - 0.5);
  // (un voilier tourne en rond : son cercle doit tenir tout entier sur l'eau)
  const large = (c, r) => grid.within(c, r).length === 1 + 3 * r * (r + 1) && grid.within(c, r).every(n => n.h < 0 && n.biome !== 'marsh');
  let voiliers = 0;
  for (const c of shallow) { if (voiliers >= 6) break; const r = large(c, 2) ? 0.8 + rng() * 1.2 : large(c, 1) ? 0.8 : 0; if (r) { V.addBoat(c.x, c.z, r); voiliers++; } }
  for (let i = 0; i < 6; i++) { const c = rng.pick(land); V.addBalloon(c.x, c.z, 4 + rng() * 4); }
  power.rebuild();
  return { towns };
}
