// ─────────────────────────────────────────────────────────────
//  Démo Hexa 3D : assemble les modules du moteur + interface (HUD, panneaux, construction).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine, QUALITY } from '../engine/Engine.js';
import { generateMap, SHAPES } from '../engine/MapGen.js';
import { Terrain } from '../engine/Terrain.js';
import { Vegetation } from '../engine/Vegetation.js';
import { Buildings, Roads, Rails, PowerLines, CATALOG, CATEGORIES, CONTENUS, genre } from '../engine/Buildings.js';
import { Ambiance, PRESETS, KEYS } from '../engine/Ambiance.js';
import { Weather, WEATHERS } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { Clouds } from '../engine/Clouds.js';
import { Vehicles } from '../engine/Vehicles.js';
import { Labels } from '../engine/Labels.js';
import { LightPools } from '../engine/Lights.js';
import { FogOfWar } from '../engine/FogOfWar.js';
import { Volcano } from '../engine/Volcano.js';
import { Catastrophes } from '../engine/Catastrophes.js';
import { Secours } from '../engine/Secours.js';
import { Nocturne } from '../engine/Nocturne.js';
import { Especes } from '../engine/Especes.js';
import { Littoral } from '../engine/Littoral.js';
import { Hiver } from '../engine/Hiver.js';
import { Prevoyance } from '../engine/Prevoyance.js';
import { Avions } from '../engine/Avions.js';
import { Carrefours } from '../engine/Carrefours.js';
import { Accidents } from '../engine/Accidents.js';
import { Police } from '../engine/Police.js';
import { Saisons } from '../engine/Saisons.js';
import { Reseaux } from '../engine/Reseaux.js';
import { Gisements } from '../engine/Gisements.js';
import { Houlomoteur } from '../engine/Houlomoteur.js';
import { Travaux } from '../engine/Travaux.js';
import { Ambiances } from '../engine/Ambiances.js';
import { Horizon } from '../engine/Horizon.js';
import { Diagnostic } from '../engine/Diagnostic.js';
import { Ambient } from '../engine/Ambient.js';
import { BuildTool } from '../engine/BuildTool.js';
import { populateDemo } from '../engine/Populate.js';
import { makeRng } from '../engine/noise.js';
import { BIOMES } from '../engine/biomes.js';
import { U } from '../engine/shared.js';
import { EPOQUES, EPOQUES_CHOIX, typesDe, populateEpoque, setSaison } from '../engine/Epoques.js';
const typesPalette = (ep) => typesDe(ep, e.contenu); // la palette suit le réglage du moteur : quartiers seuls, bâtiments seuls, ou les deux
import { Anciens } from '../engine/Anciens.js';
import { Liaisons, RUELLES } from '../engine/Liaisons.js';
import { QuartiersVie, EVENEMENTS } from '../engine/QuartiersVie.js';
import { STYLE } from '../engine/models.js';
import '../engine/Quartiers.js'; // les quartiers à la Civilization VI de chaque époque (catégorie « Quartiers »)
import { Rivers } from '../engine/Rivers.js';
import { carteArchipel, villesArchipel, nomsArchipel } from '../archipel/carte.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem('hexa3d:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hexa3d:' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
};

// ── Moteur et systèmes
const contenuVoulu = new URLSearchParams(location.search).get('contenu') || store.get('contenu', 'quartiers'); // ?contenu=quartiers|batiments|tous
STYLE.quartiers = new URLSearchParams(location.search).get('quartiers') === 'dense' ? 'dense' : 'normal'; // ?quartiers=dense : les quartiers modernes en îlots serrés (Quartiers.js)
const e = new Engine($('#app'), { quality: store.get('quality', 'haute'), contenu: CONTENUS[contenuVoulu] ? contenuVoulu : 'quartiers' });
e.weather = e.add(new Weather(e));
e.ambiance = e.add(new Ambiance(e));
e.ambiance.setShadowSize(e.q.shadow);
e.volcano = e.add(new Volcano(e));
e.terrain = e.add(new Terrain(e));
e.vegetation = new Vegetation(e);
e.buildings = e.add(new Buildings(e));
e.roads = new Roads(e, e.buildings.neonMat, e.buildings.winMat);
e.rails = new Rails(e);
e.power = e.add(new PowerLines(e, e.buildings.bodyMat));
e.vehicles = e.add(new Vehicles(e, e.buildings.bodyMat, e.buildings.winMat));
e.particles = e.add(new Particles(e));
e.catastrophes = e.add(new Catastrophes(e)); // éruption, tornade, vague (les jeux les déclenchent)
e.secours = e.add(new Secours(e)); // hélicoptère, sirène, feux de forêt
e.nocturne = e.add(new Nocturne(e)); e.ambiances = e.add(new Ambiances(e)); e.especes = e.add(new Especes(e)); e.littoral = e.add(new Littoral(e)); e.hiver = e.add(new Hiver(e)); e.prevoyance = e.add(new Prevoyance(e)); e.avions = e.add(new Avions(e)); e.carrefours = e.add(new Carrefours(e)); e.accidents = e.add(new Accidents(e)); e.police = e.add(new Police(e)); e.saisons = e.add(new Saisons(e)); e.gisements = e.add(new Gisements(e)); e.houlomoteur = e.add(new Houlomoteur(e)); e.travaux = e.add(new Travaux(e)); e.reseaux = e.add(new Reseaux(e)); // quartiers ouverts la nuit, animaux revenus
e.clouds = e.add(new Clouds(e));
e.props = new THREE.Group(); e.scene.add(e.props);
e.labels = e.add(new Labels(e, $('#tags')));
e.lights = e.add(new LightPools(e));
e.fow = e.add(new FogOfWar(e));
e.horizon = new Horizon(e);
e.ambient = e.add(new Ambient(e));
e.liaisons = e.add(new Liaisons(e)); // villes, champs, usines voisines raccordées en un seul ensemble
e.anciens = e.add(new Anciens(e)); // remparts, fort, flottes, agents, tours et événements des époques passées
e.quartiersVie = e.add(new QuartiersVie(e)); // événements, niveaux et états, vue « carte » des quartiers
const tool = new BuildTool(e);
window.hexa = e; window.genre = genre; // accès console pour expérimenter (genre(type) : quartier, batiment ou unite)
e.THREE = THREE;
e.weathers = WEATHERS; e.U = U;

e.buildings.setPlotStyle(store.get('plots', 'herbe'));
e.buildings.setHouseStyle(new URLSearchParams(location.search).get('maisons') || 'moderne'); // ?maisons=classique|villa|cube|patio|duplex|pente
// Époque : celle de l'adresse (?epoque=empire), sinon la dernière choisie
const voulue = new URLSearchParams(location.search).get('epoque') || store.get('epoque', 'moderne');
let epoque = EPOQUES.some(x => x.id === voulue) ? voulue : 'moderne';
// ?carte=archipel (ou le choix « Archipel » du panneau Carte) : la carte de test « France en archipel », en lecture seule (réglages et i/s, sans outils de construction)
const carteVoulue = new URLSearchParams(location.search).get('carte') || store.get('carte', 'ile'), ARCHIPEL = carteVoulue === 'archipel'; // (?carte=… dans l'adresse, sinon le dernier choix du panneau « Carte »)
if (ARCHIPEL) { document.body.classList.add('lecture'); e.rivers = e.add(new Rivers(e)); e.rig.maxDist = 520; nomsArchipel(e); }
e.rig.bulle(); // bulle d'orientation : tourner / incliner au doigt
const opts = { seed: store.get('seed', 'pilou'), radius: store.get('radius', 30), shape: new URLSearchParams(location.search).get('forme') || store.get('shape', 'ile'), populate: true }; // ?forme=plaine : carte de test peu montagneuse

function newMap() {
  $('#splash').classList.add('on');
  $('#info').classList.remove('on');
  setTimeout(() => {
    e.bridge = null; e.anciens.clear(); e.buildings.clear(); e.rails.clear(); e.power.clear(); e.vehicles.clear(); e.props.clear();
    const grid = ARCHIPEL ? carteArchipel({ terrasses: new URLSearchParams(location.search).has('terrasses') }) : generateMap(opts); // (?terrasses : l'archipel en relief à paliers)
    const passe = epoque !== 'moderne', ere = EPOQUES.find(x => x.id === epoque);
    STYLE.roads = passe ? 'terre' : 'goudron';
    $('#ere').textContent = `${ere.an} · ${ere.nom}`;
    e.grid = grid;
    e.terrain.build(grid);
    e.liaisons.dirty = true;
    let info = { towns: [] };
    if (ARCHIPEL) { e.rivers.build(grid.chains); info = villesArchipel(e, grid, epoque); }
    else if (opts.populate) info = passe ? populateEpoque(e, makeRng(opts.seed + ':' + epoque), epoque) : populateDemo(e, makeRng(opts.seed + ':demo'));
    else e.roads.rebuild();
    e.vegetation.populate(grid, opts.seed);
    e.clouds.layout(grid, opts.seed);
    e.horizon.build(grid, opts.seed);
    // Brouillard de guerre : on révèle autour de ce qui existe déjà
    e.fow.init(grid);
    for (const it of e.buildings.items.values()) e.fow.reveal(it.cell, it.type === 'eolienne' || it.type === 'phare' ? 2 : 3);
    for (const c of grid.cells) if (c.road || c.rail) e.fow.reveal(c, 2);
    for (const t of info.towns) e.fow.reveal(t, 6);
    if (!opts.populate) e.fow.reveal(grid.cells[Math.floor(grid.cells.length / 2)], 8);
    e.fow.setOn(!ARCHIPEL && store.get('fow', true));
    e.rig.bounds = grid.extent * 0.85;
    const f = info.towns[0] || grid.cells[0];
    if (ARCHIPEL) e.rig.focus(f.x, f.z + 2, 60); else if (passe) e.rig.focus(f.x, f.z + 1, 20); else e.rig.focus(f.x * 0.6, f.z * 0.6 + 4, 40);
    tool.undoStack = [];
    updateStats();
    $('#splash').classList.remove('on');
    $('#seed').value = opts.seed;
  }, 30);
}

// ── Miniatures 3D des bâtiments (rendues une fois au démarrage)
function thumbnails() {
  const size = 112, rt = new THREE.WebGLRenderTarget(size, size, { samples: 4 });
  rt.texture.colorSpace = THREE.SRGBColorSpace;
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xeaf2ff, 0x7a6a60, 2.2));
  const dl = new THREE.DirectionalLight(0xfff0dc, 2.8); dl.position.set(3, 5, 4); sc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const pix = new Uint8Array(size * size * 4), cv = document.createElement('canvas');
  cv.width = cv.height = size; const ctx = cv.getContext('2d'); const img = ctx.createImageData(size, size);
  const out = {};
  const r = e.renderer, prevTM = r.toneMapping;
  for (const id of typesPalette(epoque)) {
    const m = e.buildings.model(id, 0);
    if (!m._geo) e.buildings._ensure(id, 0, 0);
    const mats = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
    const g = new THREE.Group();
    g.add(new THREE.Mesh(m._geo.body, mats));
    if (m._geo.win) g.add(new THREE.Mesh(m._geo.win, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0.55, 0.62, 0.72) })));
    if (m._geo.neon) g.add(new THREE.Mesh(m._geo.neon, new THREE.MeshBasicMaterial({ vertexColors: true })));
    for (const p of m.parts) { const pm = new THREE.Mesh(p.geo, mats); if (p.move) { pm.matrixAutoUpdate = false; p.move(0, pm.matrix); } else pm.position.fromArray(p.pivot); g.add(pm); } // (move : la pièce se place elle-même)
    if (id === 'champ') { // miniature : épis de blé sur la parcelle
      const wg = e.vegetation.K.wheat.crown, wm = new THREE.MeshStandardMaterial({ vertexColors: true, color: 0xf2c24a, roughness: 0.8 });
      const im = new THREE.InstancedMesh(wg, wm, 80); let n = 0; const mt = new THREE.Matrix4();
      for (let r = -4; r <= 4; r++) for (let k = -5; k <= 5; k++) { const x = k * 0.15 + (r % 2 ? 0.075 : 0), z = r * 0.17; if (Math.abs(z) > 0.72 || Math.abs(x) > 0.78 - Math.abs(z) * 0.577) continue; if (n < 80) im.setMatrixAt(n++, mt.makeTranslation(x, 0.015, z)); }
      im.count = n; g.add(im);
    }
    if (m.rocket) { const rk = new THREE.Mesh(e.buildings.rocketGeo.body, mats); rk.position.set(0, 0.115, 0.05); g.add(rk); }
    g.rotation.y = -0.6;
    sc.add(g);
    const box = new THREE.Box3().setFromObject(g), ctr = box.getCenter(new THREE.Vector3()), rad = box.getSize(new THREE.Vector3()).length() * 0.5;
    cam.position.copy(ctr).add(new THREE.Vector3(0, rad * 1.1, rad * 2.6)); cam.lookAt(ctr);
    r.setRenderTarget(rt); r.setClearColor(0x000000, 0); r.clear(); r.render(sc, cam);
    r.readRenderTargetPixels(rt, 0, 0, size, size, pix);
    for (let y = 0; y < size; y++) img.data.set(pix.subarray((size - 1 - y) * size * 4, (size - y) * size * 4), y * size * 4);
    ctx.putImageData(img, 0, 0);
    out[id] = cv.toDataURL();
    sc.remove(g);
  }
  r.setRenderTarget(null); r.setClearColor(0x000000, 1); r.toneMapping = prevTM;
  rt.dispose();
  return out;
}

// ── Interface
const ICON = {
  explore: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="3.2"/>',
  build: '<path d="M4 20h16M6 20V10l6-5 6 5v10"/><path d="M10 20v-5h4v5"/>',
  road: '<path d="M8 3 5 21M16 3l3 18M12 4v3M12 10.5v3M12 17v3"/>',
  raise: '<path d="M4 20h16M7 20v-6h4v6M13 20V8h4v12"/><path d="m15 3 2 2-2 2" transform="rotate(-90 15 5)"/>',
  lower: '<path d="M4 20h16M7 20v-9h4v9M13 20v-3h4v3"/><path d="M15 6v6m-2.5-2.5L15 12l2.5-2.5"/>',
  trees: '<path d="M12 21v-5"/><path d="M12 3c3.5 0 6 2.6 6 6.2S15.5 16 12 16s-6-3.2-6-6.8S8.5 3 12 3z"/>',
  bulldoze: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
};
const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

function buildModebar() {
  const modes = [['explore', 'Explorer'], ['build', 'Bâtir'], ['road', 'Route'], ['raise', 'Monter'], ['lower', 'Creuser'], ['trees', 'Planter'], ['bulldoze', 'Démolir']];
  $('#modebar').innerHTML = modes.map(([id, n]) => `<button class="mb" data-mode="${id}" aria-pressed="${id === 'explore'}">${svg(ICON[id])}<span>${n}</span></button>`).join('')
    + `<span class="mb-sep"></span><button class="mb" id="undo" title="Annuler (Ctrl+Z)">${svg(ICON.undo)}<span>Annuler</span></button>`;
  $$('#modebar [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $('#undo').addEventListener('click', () => tool.undo());
}

let currentCat = 'energie', currentType = 'eolienne';
function setMode(mode) {
  if (ARCHIPEL) mode = 'explore';
  $$('#modebar [data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  $('#tray').classList.toggle('on', mode === 'build');
  tool.setMode(mode, mode === 'build' ? currentType : null);
  closePanels();
  const hints = { explore: 'Touchez une case pour l\'inspecter — la fusée décolle si on la touche', build: 'Choisissez un bâtiment puis touchez une case', road: 'Touchez des cases pour tracer ou effacer une route', raise: 'Touchez une case pour la monter d\'un cran', lower: 'Touchez une case pour la creuser', trees: 'Touchez une case pour planter des arbres', bulldoze: 'Touchez un bâtiment, une route ou des arbres' };
  toast(hints[mode]);
}

function buildTray(thumbs) {
  const types = typesPalette(epoque), cats = [...new Set(types.map(id => CATALOG[id].cat))];
  if (!types.includes(currentType)) { currentCat = cats[0]; currentType = types[0]; }
  $('#tray-tabs').innerHTML = cats.map(c => `<button class="tab" data-cat="${c}" aria-pressed="${c === currentCat}">${CATEGORIES[c]}</button>`).join('');
  const render = () => {
    $('#tray-items').innerHTML = types.filter(id => CATALOG[id].cat === currentCat).map(id => [id, CATALOG[id]]).map(([id, d]) => `
      <button class="item" data-type="${id}" aria-pressed="${id === currentType}">
        <img src="${thumbs[id]}" alt="" width="64" height="64">
        <span class="nm">${d.name}</span>
        <span class="en ${d.epoque ? 'none' : ''} ${d.energy < 0 ? 'neg' : d.energy === 0 ? 'zero' : ''}">${d.energy > 0 ? '+' : ''}${d.energy}<svg viewBox="0 0 24 24"><path d="M13.5 2 4 13.5h6.2L9 22l10-12.2h-6.4z"/></svg></span>
      </button>`).join('');
    $$('#tray-items .item').forEach(b => b.addEventListener('click', () => {
      currentType = b.dataset.type;
      $$('#tray-items .item').forEach(x => x.setAttribute('aria-pressed', x === b));
      tool.setMode('build', currentType);
    }));
  };
  $$('#tray-tabs .tab').forEach(t => t.addEventListener('click', () => {
    currentCat = t.dataset.cat;
    $$('#tray-tabs .tab').forEach(x => x.setAttribute('aria-pressed', x === t));
    currentType = types.find(id => CATALOG[id].cat === currentCat);
    render(); tool.setMode('build', currentType);
  }));
  render();
}

// Panneaux
function closePanels() { $$('.panel').forEach(p => p.classList.remove('on')); $$('[data-panel]').forEach(b => b.setAttribute('aria-expanded', 'false')); }
$$('[data-panel]').forEach(b => b.addEventListener('click', () => {
  const p = $('#panel-' + b.dataset.panel), open = !p.classList.contains('on');
  closePanels();
  if (open) { p.classList.add('on'); b.setAttribute('aria-expanded', 'true'); if (b.dataset.panel === 'ambiance') syncTime(); }
}));
$$('.panel .close').forEach(b => b.addEventListener('click', closePanels));

const seg = (el, items, cur, onPick) => {
  el.innerHTML = items.map(([id, n]) => `<button data-v="${id}" aria-pressed="${id === cur}">${n}</button>`).join('');
  el.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); onPick(b.dataset.v);
  }));
};

// Ambiance
function hexCss(h) { return '#' + h.toString(16).padStart(6, '0'); }
$('#presets').innerHTML = PRESETS.map(p => {
  const k = KEYS.reduce((best, key) => Math.abs(key.h - p.hour) < Math.abs(best.h - p.hour) ? key : best, KEYS[0]);
  return `<button class="preset" data-h="${p.hour}" style="--a:${hexCss(k.zen)};--b:${hexCss(k.hor)};--c:${hexCss(k.sun)}"><i></i><span>${p.name}</span></button>`;
}).join('');
$$('#presets .preset').forEach(b => b.addEventListener('click', () => { e.ambiance.setHour(+b.dataset.h); syncTime(); }));
const timeIn = $('#time');
timeIn.addEventListener('input', () => { e.ambiance.setHour(+timeIn.value); syncTime(); });
const speeds = [['0', 'Figé'], ['0.05', 'Lent'], ['0.15', 'Normal'], ['0.6', 'Rapide']];
seg($('#cycle'), speeds, String(store.get('cycle', '0')), (v) => { e.ambiance.speed = +v; store.set('cycle', v); });
e.ambiance.speed = +store.get('cycle', '0');
e.ambiance.setHour(store.get('hour', 17.3));
function fmtHour(h) { const H = Math.floor(h), M = Math.floor((h - H) * 60); return `${String(H).padStart(2, '0')}:${String(M).padStart(2, '0')}`; }
function syncTime() { timeIn.value = e.ambiance.hour; $('#time-out').textContent = fmtHour(e.ambiance.hour); }

// Météo
const WICON = {
  clair: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  nuageux: '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>',
  brume: '<path d="M4 9h16M3 13h14M6 17h14"/>',
  pluie: '<path d="M7 14h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
  orage: '<path d="M7 13h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 13z"/><path d="m12 13-2 4h3l-2 4"/>',
  neige: '<path d="M7 13h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 13z"/><path d="M8 17v.01M12 19v.01M16 17v.01M10 21v.01M14 21v.01"/>',
  grele: '<path d="M7 12h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 12z"/><circle cx="8" cy="16.5" r="1.1"/><circle cx="12.5" cy="18.5" r="1.1"/><circle cx="16" cy="15.5" r="1.1"/><circle cx="10" cy="21" r="1.1"/>',
  tempete: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
  blizzard: '<path d="M3 7h9a2.5 2.5 0 1 0-2.5-2.5M3 11h13"/><path d="M14 15v6M11.4 16.5l5.2 3M16.6 16.5l-5.2 3"/>',
  gel: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17"/><path d="m9.5 3.5 2.5 2 2.5-2M9.5 20.5l2.5-2 2.5 2"/>',
  sable: '<path d="M3 9c3-2 5 2 8 0s5-2 8 0M3 14c3-2 5 2 8 0s5-2 8 0M5 19c2-1.4 4 1.4 6 0"/><circle cx="18" cy="19" r="1"/>',
  canicule: '<path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/><path d="M18 4l1.5-1.5M19.5 8H21M18 12l1.5 1.5"/>',
};
$('#weathers').innerHTML = Object.entries(WEATHERS).map(([id, w]) => `<button class="wbtn" data-w="${id}" aria-pressed="${id === 'clair'}">${svg(WICON[id])}<span>${w.name}</span></button>`).join('');
$$('#weathers .wbtn').forEach(b => b.addEventListener('click', () => { e.weather.set(b.dataset.w); }));
e.on('weather', (id) => $$('#weathers .wbtn').forEach(x => x.setAttribute('aria-pressed', x.dataset.w === id)));
$('#wind').addEventListener('input', (ev) => { e.weather.windBase = +ev.target.value; });
$('#wauto').addEventListener('change', (ev) => { e.weather.auto = ev.target.checked; if (ev.target.checked) e.weather.nextChange = 1; });
$('#waurora').addEventListener('change', (ev) => { e.weather.aurora = ev.target.checked; });

// Carte
$('#seed').value = opts.seed;
$('#dice').addEventListener('click', () => { const w = ['ile', 'baie', 'cap', 'lagon', 'roc', 'dune', 'fjord', 'atoll', 'delta', 'mesa']; $('#seed').value = w[Math.floor(Math.random() * w.length)] + '-' + Math.floor(Math.random() * 999); });
seg($('#size'), [['22', 'Petite'], ['30', 'Moyenne'], ['38', 'Grande']], String(opts.radius), (v) => { opts.radius = +v; });
seg($('#shape'), Object.entries(SHAPES), opts.shape, (v) => { opts.shape = v; });
seg($('#epoque'), EPOQUES_CHOIX.map(x => [x.id, x.an]), epoque, (v) => {
  epoque = v; store.set('epoque', v); closePanels(); setMode('explore'); newMap();
  setTimeout(() => buildTray(thumbnails()), 80);
});
$$('#epoque button').forEach((b, i) => { b.title = EPOQUES_CHOIX[i].nom; });
if ($('#contenu')) seg($('#contenu'), Object.entries(CONTENUS), e.contenu, (v) => { e.contenu = v; store.set('contenu', v); closePanels(); setMode('explore'); newMap(); setTimeout(() => buildTray(thumbnails()), 80); });
if ($('#carte-type')) seg($('#carte-type'), [['ile', 'Île générée'], ['archipel', 'France en archipel']], ARCHIPEL ? 'archipel' : 'ile', (v) => { store.set('carte', v); if (location.search.includes('carte=')) location.replace(location.pathname); else location.reload(); }); // (on recharge : l'archipel a ses propres systèmes ; l'adresse l'emporterait sur le choix)
seg($('#saison'), [['0', 'Hiver'], ['1', 'Printemps'], ['2', 'Été'], ['3', 'Automne']], '2', (v) => { setSaison(e, +v); setTimeout(() => buildTray(thumbnails()), 30); });
// Événements de web_royaumes, joués sur la capitale (de 1700 à 1816)
function incendier(c) {
  const it = c.building; if (!it || !CATALOG[it.type + '_ruine']) return false;
  e.buildings.remove(c); e.buildings.add(c, it.type + '_ruine', { rot: it.rot, animate: false });
  return e.anciens.evenement('incendie', c);
}
// Scènes de marine de web_engine : la caméra se tourne vers la scène
seg($('#marine'), [['bataille', 'Bataille'], ['abordage', 'Abordage'], ['depart', 'Départ'], ['interception', 'Interception'], ['calme', 'Calme']], 'calme', (v) => {
  const c = e.anciens.marine(v);
  if (c) { e.rig.focus(c.x, c.z, v === 'bataille' ? 13 : 10); closePanels(); }
  toast(c ? 'Marine : ' + v : v === 'calme' ? 'Mer calme' : 'Pas de flotte ici (époques passées, carte avec la mer près de la ville)');
});
// Scènes de mission des agents (web_engine) : réussies, ou manquées si la case est cochée
const MISSION = { duel: 'Duel', sabotage: 'Sabotage', assassinat: 'Assassinat', espionnage: 'Espionnage', apaisement: 'Apaisement', diplomate: 'Diplomate reçu', pris: 'Agent pris', inciter: 'Inciter', voler_tech: 'Vol de technologie', universite: 'Université', denoncer: 'Dénoncer', expulsion: 'Expulsion' };
seg($('#missions'), Anciens.MISSIONS.map(t => [t, MISSION[t] || t]), '', (v) => {
  const ratee = $('#mission-ratee').checked, c = e.anciens.mission(v, !ratee);
  if (c) { e.rig.focus(c.x, c.z + 0.5, 5); closePanels(); }
  toast(c ? `Mission : ${MISSION[v] || v}${ratee ? ' (manquée)' : ''}` : 'Les missions se jouent aux époques passées');
});
const NOM_EVQ = { match: 'Match', marche: 'Marché', cortege: 'Cortège', lancement: 'Lancement' };
if ($('#evq')) seg($('#evq'), Object.keys(EVENEMENTS).map(k => [k, NOM_EVQ[k]]), '', (v) => { if (e.quartiersVie.evenement(v)) { const it = e.quartiersVie.quartiers(EVENEMENTS[v])[0]; closePanels(); e.rig.focus(it.cell.x, it.cell.z, 9); toast(NOM_EVQ[v]); } else toast('Aucun quartier pour cet événement'); });
$('#opt-bonus')?.addEventListener('change', (ev) => { e.liaisons.bonus = ev.target.checked; e.liaisons.dirty = true; });
$('#opt-croissance')?.addEventListener('change', (ev) => {
  const Q = e.quartiersVie; Q.croissance = ev.target.checked ? 20 : 0;
  if (ev.target.checked) for (const it of Q.quartiers()) if (it.variant <= 2) Q.etat(it.cell, 'niveau1'); // (on les voit grandir : un niveau toutes les 20 s)
});
// Bulle d'information au survol d'un quartier : nom, niveau ou état, bonus d'adjacence reçus
const NOM_ETAT = { chantier: 'en chantier', ruine: 'en ruine', friche: 'à l’abandon' }, NOM_BONUS = { science: 'science', production: 'production', or: 'or', foi: 'foi', culture: 'culture', agrement: 'agrément' };
e.on('hover', (p) => {
  const b = $('#bulle'), inf = e.quartiersVie.infos(e.pickCell(p.x, p.y));
  if (!inf) { b.hidden = true; return; }
  b.innerHTML = `<b>${inf.nom}</b><br><i>${inf.niveau ? 'Niveau ' + inf.niveau : NOM_ETAT[inf.etat]}${inf.chantier ? ' (encore ' + inf.chantier + ' s)' : ''}</i>`
    + (inf.bonus.length ? '<br>' + inf.bonus.map(x => `+ ${NOM_BONUS[x.genre]} (${x.de})`).join('<br>') : '');
  b.style.left = (p.x + 14) + 'px'; b.style.top = (p.y + 14) + 'px'; b.hidden = false;
});
$('#opt-carteq')?.addEventListener('change', (ev) => { e.quartiersVie.vueCarte = ev.target.checked; });
seg($('#evenements'), [['incendie', 'Incendie'], ['couronnement', 'Sacre'], ['fete', 'Fête'], ['revolte', 'Révolte'], ['epidemie', 'Épidémie'], ['calme', 'Calme']], 'calme', (v) => {
  const brulables = [...e.buildings.items.values()].filter(it => CATALOG[it.type + '_ruine'] && !/_hotel$/.test(it.type));
  const ok = v === 'incendie' ? brulables.length > 0 && incendier(brulables[Math.floor(Math.random() * brulables.length)].cell) : e.anciens.evenement(v);
  toast(ok ? 'Événement : ' + v : 'Les événements se jouent aux époques passées');
  if (ok) closePanels();
});
$('#populate').checked = true;
$('#populate').addEventListener('change', (ev) => { opts.populate = ev.target.checked; });
$('#generate').addEventListener('click', () => {
  opts.seed = $('#seed').value.trim() || 'pilou';
  store.set('seed', opts.seed); store.set('radius', opts.radius); store.set('shape', opts.shape);
  closePanels(); newMap();
});

// Réglages
seg($('#quality'), Object.entries(QUALITY).map(([id, q]) => [id, q.name]).reverse(), e.qualityId, (v) => { e.setQuality(v); store.set('quality', v); });
seg($('#plotstyle'), [['goudron', 'Goudron (nuit)'], ['herbe', 'Herbe (jour)']], store.get('plots', 'herbe'), (v) => {
  store.set('plots', v); e.buildings.setPlotStyle(v); e.roads.rebuild(); e.lights?.rebuild?.();
  setTimeout(() => buildTray(thumbnails()), 30);
});
STYLE.ruelles = new URLSearchParams(location.search).get('ruelles') || store.get('ruelles', 'hexagone');
if ($('#ruelles')) seg($('#ruelles'), Object.entries(RUELLES).map(([id, r]) => [id, r.nom]), STYLE.ruelles, (v) => { store.set('ruelles', v); STYLE.ruelles = v; e.liaisons.dirty = true; });
$('#opt-tags').addEventListener('change', (ev) => { e.labels.visible = ev.target.checked; });
$('#opt-fow').checked = !ARCHIPEL && store.get('fow', true);
$('#opt-fow').addEventListener('change', (ev) => { e.fow.setOn(ev.target.checked); store.set('fow', ev.target.checked); });
$('#opt-reveal').addEventListener('click', () => { e.fow.revealAll(); toast('Toute la carte est explorée'); });
$('#opt-life').addEventListener('change', (ev) => { e.ambient.enabled = ev.target.checked; });
$('#opt-ao').checked = store.get('ao', true);
$('#opt-ao').addEventListener('change', (ev) => { e.post.aoEnabled = ev.target.checked; store.set('ao', ev.target.checked); e.post.build(); });
$('#opt-rays').checked = store.get('rays', true);
$('#opt-rays').addEventListener('change', (ev) => { e.post.raysEnabled = ev.target.checked; store.set('rays', ev.target.checked); e.post.build(); });
$('#opt-dof').checked = store.get('dof', true);
$('#opt-dof').addEventListener('change', (ev) => { e.post.dofEnabled = ev.target.checked; store.set('dof', ev.target.checked); e.post.build(); });
e.post.aoEnabled = store.get('ao', true); e.post.raysEnabled = store.get('rays', true); e.post.dofEnabled = store.get('dof', true); e.post.build();
$('#opt-fx').addEventListener('change', (ev) => { e.particles.enabled = ev.target.checked; });
$('#opt-photo').addEventListener('click', () => { document.body.classList.add('photo'); closePanels(); });
const diag = new Diagnostic(e); $('#opt-diag').addEventListener('click', () => diag.basculer());
$('#unphoto').addEventListener('click', () => document.body.classList.remove('photo'));

// Fiche d'information
function tempC(c) { return Math.round(-14 + c.temp * 46 - Math.max(0, c.h - 1) * 4); }
e.on('select', (c) => {
  if (e.fow.on && !e.fow.isExplored(c)) { e.fow.reveal(c, 2); toast('Zone explorée'); }
  const it = c.building, b = BIOMES[c.biome];
  const rows = [
    ['Terrain', b ? b.name : c.biome], ['Altitude', c.h < 0 ? `${Math.round(-c.h * 40)} m sous l'eau` : `${Math.round(c.h * 120)} m`],
    ['Température', `${tempC(c)} °C`], ['Humidité', `${Math.round(c.moist * 100)} %`],
  ];
  const head = it ? CATALOG[it.type].name : (b ? b.name : 'Case');
  const en = it ? e.buildings.energyOf(it) : null;
  $('#info').innerHTML = `
    <button class="close" aria-label="Fermer">×</button>
    <h3>${head}</h3>
    ${it ? `<p class="en ${en < 0 ? 'neg' : ''}">${en > 0 ? '+' : ''}${en} <small>énergie</small></p>` : ''}
    <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    <div class="row">${it?.type === 'fusee' ? '<button class="btn" data-a="launch">Relancer</button>' : ''}${it && CATALOG[it.type + '_ruine'] ? '<button class="btn ghost" data-a="burn">Incendier</button>' : ''}${it && CATALOG[it.type].cat === 'quartiers' ? `<button class="btn ghost" data-a="niv-">Niveau −</button><button class="btn ghost" data-a="niv+">Niveau +</button><button class="btn ghost" data-a="chantier">Rebâtir</button><button class="btn ghost" data-a="ruine">Incendier</button><button class="btn ghost" data-a="friche">Abandonner</button>${it.variant > 2 ? '<button class="btn ghost" data-a="niveau3">Réparer</button>' : ''}${Object.entries(EVENEMENTS).filter(([, q]) => q === CATALOG[it.type].quartier).map(([k]) => `<button class="btn" data-a="ev:${k}">${NOM_EVQ[k]}</button>`).join('')}` : ''}${it ? '<button class="btn ghost" data-a="del">Démolir</button>' : ''}<button class="btn ghost" data-a="focus">Centrer</button></div>`;
  $('#info').classList.add('on');
  $('#info .close').onclick = () => $('#info').classList.remove('on');
  $$('#info [data-a]').forEach(btn => btn.onclick = () => {
    const a = btn.dataset.a;
    if (a === 'del') { e.buildings.remove(c); tool.undoStack.push({ kind: 'remove', cell: c, it }); $('#info').classList.remove('on'); updateStats(); }
    if (a === 'burn') { incendier(c); $('#info').classList.remove('on'); }
    const QV = e.quartiersVie; // les quartiers : niveaux, chantier, ruine, friche, événements
    if (a === 'niv-' || a === 'niv+') QV.niveau(c, a === 'niv+' ? 1 : -1);
    if (a === 'ruine' || a === 'friche' || a === 'niveau3') QV.etat(c, a);
    if (a === 'chantier') { const { type, rot } = it; e.buildings.remove(c); QV.batir(c, type, { rot, niveau: 3 }); }
    if (a.startsWith('ev:')) QV.evenement(a.slice(3), c);
    if (/^(niv|ruine|friche|niveau3|chantier|ev:)/.test(a)) $('#info').classList.remove('on');
    if (a === 'focus') e.rig.focus(c.x, c.z, Math.min(e.rig.dist, 22));
    if (a === 'launch') e.buildings.launch(c) && toast('Décollage dans 2 secondes…');
  });
});

// Toasts
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
e.on('toast', toast);
e.on('tap', () => closePanels());

// Statistiques
function updateStats() {
  const s = e.buildings.totals();
  $('#st-prod').textContent = '+' + s.prod;
  $('#st-cons').textContent = '−' + s.cons;
  const ratio = s.cons ? Math.min(1, s.prod / Math.max(1, s.cons) / 2) : 1;
  $('#st-bar').style.width = (ratio * 100).toFixed(0) + '%';
  $('#st-energy').classList.toggle('deficit', s.prod < s.cons);
  $('#st-pop').textContent = s.pop.toLocaleString('fr-FR');
}
e.on('changed', updateStats);
let tick = 0;
e.on('frame', (dt) => {
  tick += dt;
  if (tick > 0.25) {
    tick = 0;
    updateStats();
    $('#st-clock').textContent = `${fmtHour(e.ambiance.hour)} · ${e.ambiance.label()}`;
    $('#st-weather').textContent = WEATHERS[e.weather.current].name;
    $('#fps').textContent = Math.round(e.fps) + ' i/s';
    const W = e.weather.s;
    $('#w-temp').textContent = e.weather.temperature() + ' °C';
    $('#w-wind').textContent = Math.round(W.wind * 95) + ' km/h';
    $('#w-snow').textContent = Math.round(U.uSnow.value * 100) + ' %';
    $('#w-level').textContent = (W.level >= 0 ? '+' : '−') + Math.abs(Math.round(W.level * 120)) + ' cm';
    $('#w-extra').textContent = W.rainbow > 0.2 ? 'Arc-en-ciel' : W.aurora > 0.2 ? 'Aurores' : U.uDry.value > 0.06 ? 'Sécheresse' : W.ice > 0.3 ? 'Eau gelée' : U.uWet.value > 0.3 ? 'Sol mouillé' : '—';
    if (e.ambiance.speed && $('#panel-ambiance').classList.contains('on')) syncTime();
    store.set('hour', Math.round(e.ambiance.hour * 100) / 100);
  }
});

// Clavier
window.addEventListener('keydown', (ev) => {
  if (ev.target.closest('input,select,textarea')) return;
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); if (!ARCHIPEL) tool.undo(); return; }
  const map = { '1': 'explore', '2': 'build', '3': 'road', '4': 'raise', '5': 'lower', '6': 'trees', '7': 'bulldoze' };
  if (map[ev.key]) setMode(map[ev.key]);
  if (ev.key === 'Escape') { closePanels(); $('#info').classList.remove('on'); setMode('explore'); document.body.classList.remove('photo'); }
  if (ev.key.toLowerCase() === 'h') document.body.classList.toggle('photo');
});

// ── Démarrage
buildModebar();
syncTime();
newMap();
setTimeout(() => buildTray(thumbnails()), 60);
e.start();
