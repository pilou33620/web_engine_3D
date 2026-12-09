// ─────────────────────────────────────────────────────────────
//  Banc d'essai de la pollution (pollution.html) : une petite côte avec quartiers modernes, forêt, rivière et mer.
//  window.appliquer() : pollution d'air, d'eau et de sol variée et vent vers l'est ; window.vider() ; window.vue(nom) : 'tout' | 'pres'.
//  window.pollutionPrete : { poses, attendus }. Sans construction : modules de src/ par importmap (tests/pollution.mjs).
// ─────────────────────────────────────────────────────────────
import { Engine } from '../engine/Engine.js';
import { rectGrid } from '../engine/hex.js';
import { Terrain } from '../engine/Terrain.js';
import { Vegetation } from '../engine/Vegetation.js';
import { Buildings, CATALOG } from '../engine/Buildings.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { Rivers } from '../engine/Rivers.js';
import { Pollution } from '../engine/Pollution.js';
import '../engine/Quartiers.js'; // (inscrit les quartiers modernes au catalogue)

const params = new URLSearchParams(location.search), L = 16, H = 12;
const e = new Engine(document.getElementById('app'), { quality: params.get('qualite') || 'haute', contenu: 'quartiers' });
e.weather = e.add(new Weather(e)); e.ambiance = e.add(new Ambiance(e)); e.ambiance.setHour?.(Number(params.get('heure') || 11));
e.terrain = e.add(new Terrain(e)); e.vegetation = new Vegetation(e); e.buildings = e.add(new Buildings(e)); e.particles = e.add(new Particles(e));
e.rivers = e.add(new Rivers(e)); e.pollution = e.add(new Pollution(e));
e.buildings.setPlotStyle('herbe'); e.post.dofEnabled = false; e.post.build();
const grid = rectGrid(L, H, 'pollution'), at = (col, row) => grid.cells[row * L + col];
for (const c of grid.cells) {
  if (c.col >= 11) { c.h = c.col >= 13 ? -0.9 : -0.3; c.biome = c.col >= 13 ? 'deep' : 'shallow'; } // la mer à l'est
  else { c.h = 0.05; c.biome = c.row >= 7 && c.col <= 6 ? 'forest' : 'grass'; }
}
const fleuve = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(col => at(col, 5).i); // une rivière d'ouest en est jusqu'à la mer
e.grid = grid; e.terrain.build(grid); e.rivers.build([fleuve]);
const QUARTIERS = [[3, 2, 'moderne_q_industrie'], [5, 3, 'moderne_q_energie'], [7, 2, 'moderne_q_epuration'], [9, 3, 'moderne_q_dechets'], [4, 8, 'moderne_q_industrie']];
let poses = 0;
for (const [col, row, type] of QUARTIERS) if (CATALOG[type] && e.buildings.add(at(col, row), type, { force: true, rot: 0, animate: false })) poses++;
e.vegetation.populate(grid, 'pollution');

// Air sale autour des usines (décroît avec la distance), eau sale en aval et sur la côte, sol pollué au sud-ouest et dans la forêt
const etat = () => grid.cells.map(c => {
  const d = Math.min(...QUARTIERS.map(([col, row]) => Math.hypot(c.col - col, c.row - row)));
  const air = Math.max(0, 1 - d / 3.2);
  const eau = (c.h < 0 || fleuve.includes(c.i)) ? Math.max(0, 1 - Math.abs(c.row - 5) / 5) * (c.col >= 13 ? 0.6 : 1) : 0;
  const sol = c.h >= 0 ? Math.max(0, 1 - Math.hypot(c.col - 5, c.row - 7.5) / 3.5) : 0;
  return { i: c.i, air, eau, sol };
}).filter(p => p.air || p.eau || p.sol);
window.appliquer = () => { e.pollution.set(etat()); e.pollution.vent(Math.PI / 2, 0.8); return e.pollution.group.children.length; };
window.vider = () => { e.pollution.vider(); return e.pollution.group.children.length; };
window.vue = (nom) => { e.rig.tilt = e.rig.goalTilt = nom === 'pres' ? 0.55 : 0; if (nom === 'pres') e.rig.focus(at(7, 4).x, at(7, 4).z, 11); else e.rig.focus(grid.cx, grid.cz, 26); };
window.vue('tout'); e.start();
window.hexa = e;
window.pollutionPrete = { poses, attendus: QUARTIERS.length };
