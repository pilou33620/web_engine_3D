// ─────────────────────────────────────────────────────────────
//  Banc d'essai des spécialités (specialites.html?famille=industrie) : pour chaque quartier de base de la famille, une rangée :
//  le quartier seul, chaque spécialité seule, puis chaque paire. Sans construction : modules de src/ par importmap (tests/specialites.mjs).
//  ?dense : le mode dense (STYLE.quartiers) ; ?niveau=1|2|3 : le niveau posé (3 par défaut).
//  window.voir(k) : vue rapprochée du k-ième quartier posé ; window.specialites : { poses, attendus, liste: [noms] }.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { rectGrid } from '../engine/hex.js';
import { Terrain } from '../engine/Terrain.js';
import { Buildings, CATALOG } from '../engine/Buildings.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { LightPools } from '../engine/Lights.js';
import { FAMILLES, SPECIALITES, typeSpecialise } from '../engine/Specialites.js';
import { STYLE } from '../engine/models.js';

const params = new URLSearchParams(location.search), famille = params.get('famille');
if (params.has('dense')) STYLE.quartiers = 'dense'; // (specialites.html?dense : les quartiers en îlots serrés, avant de créer Buildings)
const bases = famille ? FAMILLES[famille] || [] : Object.values(FAMILLES).flat();
const rangees = bases.map(b => { const l = (SPECIALITES[b] || []).map(x => x.id), t = [[]]; l.forEach(a => t.push([a])); l.forEach((a, i) => l.slice(i + 1).forEach(c => t.push([a, c]))); return t.map(ids => typeSpecialise(b, ids)); });
const L = Math.max(...rangees.map(r => r.length), 1) * 2 + 2, H = rangees.length * 2 + 2;
const e = new Engine(document.getElementById('app'), { quality: params.get('qualite') || 'haute' });
e.weather = e.add(new Weather(e)); e.ambiance = e.add(new Ambiance(e)); e.ambiance.setHour?.(Number(params.get('heure') || 11));
e.terrain = e.add(new Terrain(e)); e.buildings = e.add(new Buildings(e)); e.particles = e.add(new Particles(e)); e.lights = e.add(new LightPools(e));
e.buildings.setPlotStyle('herbe'); e.post.dofEnabled = false; e.post.build();
const grid = rectGrid(L, H, 'specialites'); for (const c of grid.cells) c.h = 0.05;
e.grid = grid; e.terrain.build(grid);
const poses = [], noms = document.getElementById('noms');
rangees.forEach((r, j) => r.forEach((type, i) => {
  const c = grid.cells[(1 + j * 2) * L + 1 + i * 2]; c.coast = true;
  if (!CATALOG[type]) return;
  const it = e.buildings.add(c, type, { force: true, rot: 0, animate: false, variant: Math.min(5, Math.max(0, Number(params.get('niveau') || 3) - 1)) });
  if (it) { const el = document.createElement('div'); el.className = 'nom'; el.textContent = CATALOG[type].name.replace(/^.*? · /, '') || type; noms.appendChild(el); poses.push({ c, el, type }); }
}));
const P = new THREE.Vector3();
e.on('frame', () => { for (const p of poses) { P.set(p.c.x, 0.9, p.c.z).project(e.camera); p.el.style.display = P.z < 1 ? '' : 'none'; p.el.style.transform = `translate(-50%,-100%) translate(${(P.x * .5 + .5) * innerWidth}px,${(-P.y * .5 + .5) * innerHeight}px)`; } });
const tout = () => { const c = grid.cells[Math.floor(grid.cells.length / 2)]; e.rig.focus(c.x, c.z, Math.max(L, H) * 1.6); };
window.voir = (k) => { const p = poses[k]; if (p) e.rig.focus(p.c.x, p.c.z, 3.2); else tout(); };
tout(); e.start();
window.hexa = e;
window.specialites = { poses: poses.length, attendus: rangees.flat().length, liste: poses.map(p => p.type) };
