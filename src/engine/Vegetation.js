// ─────────────────────────────────────────────────────────────
//  Végétation et décor naturel instanciés (géométries dans flora.js).
//  Répartition par biome, en bosquets et clairières (bruit), lisières plus denses,
//  roseaux sur les berges, nénuphars sur les eaux calmes. La banquise est dessinée par le terrain. Tout bouge au vent (shader).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { kinds } from './flora.js';
import { makeRng, makeNoise2D } from './noise.js';
import { surfaceMaterial } from './shared.js';

const PALETTE = {
  leaf: [0x6fae3a, 0x86bd3f, 0x5c9c3c, 0xa6c648, 0x78b440, 0x4f9440, 0x93c23f],
  autumn: [0xe8923a, 0xd9642e, 0xc8402e, 0xf0b63c, 0xe07a30, 0xb9c040, 0xd4502c],
  birch: [0xc9d24a, 0xb4cc48, 0xdccf4a, 0xa2c846],
  gold: [0xf2c53a, 0xeeb030, 0xf6d552, 0xe89a30],
  jungle: [0x3f8f3a, 0x4fa040, 0x2f7f3c, 0x5aa83e, 0x6cb23c],
  pine: [0x2f5a3c, 0x3b6b48, 0x2a4f40, 0x456f4a, 0x35604a, 0x3f7250],
  frost: [0xffffff, 0xe6f0ea, 0xeef2ff, 0xdde8dc],
  pale: [0xffffff, 0xf0f4e0, 0xe2ecd6],
  cypress: [0x3f7a40, 0x4f8a42, 0x35693e, 0x6a9a44],
  palm: [0x8fc040, 0xa0c846, 0x7eb23c, 0xb4cc4c, 0x6eaa40],
  acacia: [0x8aa23c, 0x9aa844, 0x7a9438, 0xa8ac4c],
  bush: [0x6f9c3c, 0x86a843, 0x5c8e3c, 0x9aa64a],
  fern: [0x4f9a40, 0x5fa844, 0x438a3e, 0x74b048],
  dry: [0xbfae6a, 0xb0a262, 0xc9b772, 0xd2c07c],
  moss: [0x8f9c6c, 0x9ca878, 0x84946a, 0xa6a47a],
  tuft: [0x8fc048, 0xa4cc4c, 0x7fb444, 0xb8d254, 0x9cc44e],
  reed: [0x9ab84a, 0x86a846, 0xb6b85a, 0xc4ad62, 0x7a9c44],
  weed: [0x3f8f5a, 0x4fa060, 0x2f7a50],
  lily: [0x5f9e3a, 0x77b043, 0x4f8f3a, 0x6aa848],
  lotus: [0xffffff, 0xf6a8d0, 0xf07aa8, 0xffe9a0],
  bloom: [0xe23a4a, 0xff7a8a, 0xffffff, 0xf2c94c, 0xd060d0, 0xff9a4a],
  flower: [0xffffff, 0xf2c94c, 0xf07aa8, 0xe2504a, 0xb57ae0, 0xff9a4a, 0x7ab0f0],
  bell: [0xe2504a, 0xf2c94c, 0x9d62e6, 0xf07aa8, 0xff8a3d],
  violet: [0x9a66d6, 0xb48ae8, 0x8455c4, 0x6a7ae0, 0xd07ad0],
  rock: [0xb0aaa2, 0x9d978f, 0xc2bcb2, 0xa8a49c],
  rockDark: [0x4a4250, 0x5a5160, 0x3c3644],
  wheat: [0xffd650, 0xffcc3e, 0xffe070, 0xf8c234],
  crop: [0x6fae3a, 0x86bd3f, 0x9ac848, 0x5ca044],
  coral: [0xe8524a, 0xf2785a, 0xd6457a, 0xf29a3a, 0xb05ad0, 0xff8aa0],
};

// Noms de biomes plausibles (le terrain peut en ajouter) ramenés aux recettes connues ; tout autre nom → recette par défaut.
const ALIAS = {
  swamp: 'marsh', marais: 'marsh', bog: 'marsh', mangrove: 'marsh', wetland: 'marsh', taiga: 'tundra', boreal: 'tundra',
  ice: 'snow', glacier: 'snow', banquise: 'snow', icecap: 'snow', floe: 'snow', pack: 'snow', coral: 'reef', recif: 'reef',
  lagoon: 'shallow', lagon: 'shallow', lake: 'shallow', lac: 'shallow', river: 'shallow', pond: 'shallow', ocean: 'deep', sea: 'deep', abyss: 'deep',
  dunes: 'desert', dune: 'desert', badlands: 'desert', canyon: 'desert', mesa: 'desert', steppe: 'savanna', scrub: 'savanna',
  plains: 'grass', prairie: 'grass', hills: 'grass', heath: 'meadow', moor: 'meadow', lande: 'meadow', flowers: 'meadow',
  woods: 'forest', foret: 'forest', autumn: 'forest', automne: 'forest', rainforest: 'jungle', tropical: 'jungle',
  mountain: 'rock', alpine: 'rock', cliff: 'rock', peak: 'rock', scree: 'rock', lava: 'volcanic', ash: 'volcanic', basalt: 'volcanic',
};
const biomeOf = (c) => ALIAS[c.biome] || c.biome;
const WOOD = new Set(['forest', 'jungle', 'tundra']);
const GREEN = new Set(['grass', 'meadow', 'forest', 'jungle', 'marsh', 'tundra', 'oasis']);
const BROAD = ['oak', 'oak', 'round', 'round', 'birch'], CONIF = ['pine', 'pine', 'spruce', 'fir'], CONIF_S = ['pineS', 'spruceS', 'firS'];
const _col = new THREE.Color();

export class Vegetation {
  constructor(engine) {
    this.e = engine;
    this.group = new THREE.Group(); this.group.name = 'vegetation';
    engine.scene.add(this.group);
    this.K = kinds();
    this.items = [];
    this.meshes = {};
    this.noise = makeNoise2D('veg'); // remplacé par populate() ; sert aussi aux plantations à l'outil
  }

  clear() { this.items = []; }
  clearCell(cell) { this.items = this.items.filter(it => it.cell !== cell); }

  add(kind, cell, dx, dz, s, ry, color) { this.items.push({ kind, cell, dx, dz, s, ry, color }); }

  /** Parcelle cultivée : blé dense, ou (une sur quatre) plants verts alignés sur les buttes du labour. */
  field(c, rng) {
    const rot = c.building.rot, rows = c.i % 4 === 0, kind = rows ? 'crop' : 'wheat', k = this.K[kind], pal = PALETTE[k.pal];
    const sp = rows ? 0.105 : 0.115 / Math.sqrt(Math.max(0.4, this.e.q?.grass ?? 1)), sr = rows ? 0.17 : sp * 0.9, j = rows ? 0.012 : 0.04;
    for (let r = -8; r <= 8; r++) for (let q = -9; q <= 9; q++) {
      const lx = q * sp + (r % 2 ? sp / 2 : 0), lz = r * sr;
      if (Math.abs(lz) > 0.72 || Math.abs(lx) > 0.84 - Math.abs(lz) * 0.577 - 0.06) continue;
      const x = lx * Math.cos(rot) + lz * Math.sin(rot), z = -lx * Math.sin(rot) + lz * Math.cos(rot);
      this.add(kind, c, x + (rng() - 0.5) * j, z + (rng() - 0.5) * j, k.s[0] + rng() * (k.s[1] - k.s[0]), rng() * 6.28, rng.pick(pal));
    }
  }

  /** Remplit une cellule selon son biome. */
  populateCell(c, rng) {
    if (c.building?.type === 'champ') return this.field(c, rng);
    if (c.building || c.road || c.rail || c.lava) return;
    const K = this.K, dens = this.e.q?.grass ?? 1, biome = biomeOf(c), nb = (c.n || []).filter(Boolean), temp = c.temp ?? 0.5;
    const g = this.noise(c.x * 0.14, c.z * 0.14) * 0.5 + 0.5;            // bosquets (haut) ↔ clairières (bas)
    const f = this.noise(c.x * 0.06 + 50, c.z * 0.06 - 20) * 0.5 + 0.5;  // grandes taches : automne, nappes de fleurs
    const drift = Math.floor((this.noise(c.x * 0.1 - 30, c.z * 0.1 + 80) * 0.5 + 0.5) * 40); // couleur dominante locale des fleurs
    const tight = nb.some(n => n.road || n.building || n.rail);           // voisin aménagé : les houppiers ne débordent pas
    const wooded = WOOD.has(biome);
    const edge = wooded && nb.some(n => n.h >= 0 && !WOOD.has(biomeOf(n)));
    const leaf = biome === 'jungle' ? 'jungle' : (c.biome === 'autumn' || c.biome === 'automne' || (f > 0.6 && temp < 0.55)) ? 'autumn' : null;
    const spots = [];
    const spot = (minD, maxR) => {
      for (let t = 0; t < 16; t++) {
        const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * maxR, x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (spots.every(p => (p[0] - x) ** 2 + (p[1] - z) ** 2 > minD * minD)) { spots.push([x, z]); return [x, z]; }
      }
      return null;
    };
    const place = (id, x, z, o = {}) => {
      const k = K[id];
      let pn = o.pal || k.pal;
      if (leaf && pn === 'leaf') pn = leaf; else if (leaf === 'autumn' && pn === 'birch') pn = 'gold';
      const pal = PALETTE[pn], hex = k.drift && rng() < 0.75 ? pal[drift % pal.length] : rng.pick(pal);
      // Légère dérive de teinte par instance : aucun arbre n'a exactement la couleur de son voisin
      _col.setHex(hex).offsetHSL((rng() - 0.5) * 0.03, (rng() - 0.5) * 0.1, (rng() - 0.5) * 0.07);
      this.add(id, c, x, z, (k.s[0] + rng() * (k.s[1] - k.s[0])) * (o.k || 1), rng() * 6.28, _col.getHex());
    };
    const put = (kind, n, o) => {
      const first = K[Array.isArray(kind) ? kind[0] : kind];
      if (first.ground) n = Math.round(n * 3 * dens);
      for (let i = 0; i < n; i++) {
        const id = Array.isArray(kind) ? rng.pick(kind) : kind, p = spot(K[id].d, tight && K[id].tree ? 0.45 : 0.72);
        if (p) place(id, p[0], p[1], o);
      }
    };
    const N = (a, b) => rng.int(a, b), chance = (p) => rng() < p;
    const FL = ['flower', 'bell', 'spike', 'flower'][drift % 4];
    const cold = temp < 0.42, conif = temp < 0.27 ? [...CONIF, ...CONIF_S] : CONIF;

    switch (biome) {
      case 'forest':
        if (g > 0.3) {
          put(cold ? [...BROAD, ...CONIF] : BROAD, N(4, 6) + (g > 0.65 ? 2 : 0), edge && { k: 0.85 });
          if (chance(cold ? 0.6 : 0.25)) put(CONIF, N(1, 2));
          if (chance(0.12)) put('cypress', 1);
          put('fern', N(1, 3));
        } else { // clairière : quelques jeunes arbres, hautes herbes et fleurs
          put(BROAD, N(1, 2), { k: 0.85 });
          put('tall', N(2, 4)); put(FL, N(2, 5));
          if (chance(0.4)) put('fbush', 1);
          if (chance(0.3)) put('rock', 1);
        }
        if (edge) { put('bush', N(1, 3)); if (chance(0.4)) put('fbush', 1); put('tall', N(1, 3)); }
        put('tuft', N(2, 4));
        break;
      case 'meadow':
        if (g > 0.62) put(BROAD, N(1, 3)); else if (chance(0.3)) put(['round', 'birch'], 1);
        put(FL, N(2, 5) + (f > 0.5 ? N(3, 6) : 0));
        if (chance(0.25)) put('fbush', N(1, 2));
        if (chance(0.2)) put('bush', 1);
        if (chance(0.07)) put('rock', 1);
        put('tuft', N(4, 7)); put('tall', N(1, 3));
        break;
      case 'grass':
        if (g > 0.68) put(BROAD, N(2, 4)); else if (chance(0.14)) put(['round', 'oak', 'cypress'], 1);
        if (chance(0.3)) put('bush', N(1, 2));
        if (chance(0.1)) put('fbush', 1);
        if (chance(0.35)) put(FL, N(1, 3));
        if (chance(0.06)) put(['rock', 'rocks'], 1);
        put('tuft', N(4, 8)); if (g > 0.45) put('tall', N(1, 2));
        break;
      case 'jungle':
        put(['palm', 'palm', 'palm2', 'round', 'oak'], N(4, 6) + (g > 0.6 ? 1 : 0));
        put('fern', N(2, 4));
        if (chance(0.35)) put('fbush', N(1, 2));
        put('bush', N(0, 2), { pal: 'jungle' });
        put('tall', N(1, 3)); put('tuft', N(2, 4));
        break;
      case 'oasis':
        put(['palm', 'palm2'], N(2, 4)); put('fern', N(1, 2)); put('tall', N(1, 3)); put('tuft', N(2, 4));
        if (chance(0.4)) put('fbush', 1);
        break;
      case 'savanna':
        if (g > 0.62) put('acacia', N(1, 2)); else if (chance(0.15)) put(['acacia', 'palm2'], 1);
        if (chance(0.3)) put('bush', 1, { pal: 'dry' });
        if (chance(0.12)) put(['rock', 'rocks'], 1);
        put('tuft', N(3, 6), { pal: 'dry' }); put('tall', N(0, 2), { pal: 'dry' });
        break;
      case 'desert':
        if (c.h < 0.4 && nb.some(n => n.h < 0)) { put(['palm', 'palm2'], N(1, 2)); put('tuft', N(1, 3)); } // au bord de l'eau : petite oasis
        else if (chance(0.22)) put('cactus', N(1, 2));
        if (chance(0.25)) put(['rock', 'rocks'], 1);
        if (chance(0.14)) put('bush', 1, { pal: 'dry', k: 0.7 });
        if (chance(0.15)) put('tuft', 1, { pal: 'dry' });
        break;
      case 'beach':
        if (temp > 0.5 && chance(0.35)) put(['palm', 'palm2'], g > 0.7 ? 2 : 1);
        if (chance(0.35)) put('tuft', N(1, 2), { pal: 'dry' });
        if (chance(0.06)) put('rock', 1, { k: 0.7 });
        break;
      case 'tundra':
        put(conif, g > 0.3 ? N(3, 6) + (g > 0.65 ? 2 : 0) : N(1, 2));
        if (chance(0.25)) put(['rock', 'rocks'], 1);
        if (chance(0.25)) put('bush', 1, { pal: 'moss' });
        put('tuft', N(2, 4), { pal: 'moss' });
        break;
      case 'snow':
        if (chance(g > 0.6 ? 0.7 : 0.3)) put(CONIF_S, N(1, 3));
        if (chance(0.15)) put('rock', 1);
        break;
      case 'rock':
        put(['rock', 'rocks'], N(1, 3));
        if (chance(0.4)) put(temp < 0.3 ? CONIF_S : CONIF, N(1, 2));
        if (chance(0.35)) put('bush', 1, { pal: 'moss' });
        if (chance(0.4)) put('tuft', N(1, 2), { pal: 'moss' });
        break;
      case 'volcanic': if (chance(0.6)) put(['rock', 'rocks'], N(1, 3), { pal: 'rockDark' }); break;
      case 'marsh':
        put('lily', N(1, 3)); if (chance(0.6)) put('lilyf', N(1, 2));
        put('reed', N(2, 4)); if (chance(0.7)) put('cattail', N(1, 2));
        break;
      case 'reef': put('coral', N(4, 7)); if (chance(0.4)) put('weed', N(1, 3)); break;
      case 'shallow':
        if (chance(0.25)) put('weed', N(1, 3));
        if (temp > 0.55 && chance(0.2)) put('coral', N(1, 2), { k: 0.65 });
        break;
      case 'deep': break;
      default: // biome inconnu : un peu d'herbe sur la terre ferme, rien sous l'eau
        if (c.h >= 0) { put('tuft', N(1, 3), (c.moist ?? 0.5) < 0.4 && { pal: 'dry' }); if (chance(0.15)) put(['bush', 'rock'], 1); }
    }

    // Lisière vue de la prairie : buissons et jeunes arbres débordent du bois
    if (!wooded && (biome === 'grass' || biome === 'meadow') && nb.some(n => WOOD.has(biomeOf(n)))) {
      put('bush', N(1, 2)); put('tall', N(1, 2));
      if (chance(0.5)) put(cold ? CONIF : BROAD, 1, { k: 0.8 });
    }
    // Berges : roseaux dans l'eau au pied des rives vertes, hautes herbes côté terre
    if (temp > 0.3) for (const n of nb) {
      const bank = c.h < 0 ? c.h > -0.5 && n.h >= 0 && GREEN.has(biomeOf(n)) : n.h < 0 && GREEN.has(biome) && biome !== 'marsh';
      if (!bank || n.road || n.building) continue;
      const ux = (n.x - c.x) / 1.732, uz = (n.z - c.z) / 1.732;
      for (let i = Math.round(N(1, 3) * Math.max(0.5, dens)); i > 0; i--) {
        const d = 0.6 + rng() * 0.2, l = (rng() - 0.5) * 0.8;
        place(c.h < 0 ? (chance(0.25) ? 'cattail' : 'reed') : 'tall', ux * d - uz * l, uz * d + ux * l, c.h >= 0 && { pal: 'reed' });
      }
    }
    // Eaux calmes (anses, étangs entourés de terre) : nénuphars
    if (biome === 'shallow' && !c.ice && temp > 0.3 && temp < 0.85 && (c.fresh || nb.filter(n => n.h >= 0).length >= 3) && chance(0.7)) {
      put('lily', N(1, 2)); if (chance(0.5)) put('lilyf', 1);
    }
  }

  populate(grid, seed = 'veg') {
    const rng = makeRng(seed + ':veg');
    this.noise = makeNoise2D(seed + ':bosquets');
    this.clear();
    for (const c of grid.cells) this.populateCell(c, rng);
    this.rebuild();
  }

  rebuild() {
    const by = {};
    for (const it of this.items) (by[it.kind] ||= []).push(it);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), eu = new THREE.Euler();
    for (const kind of Object.keys(this.K)) {
      const list = by[kind] || [];
      const k = this.K[kind];
      let ms = this.meshes[kind];
      if (!ms || ms.cap < list.length) {
        if (ms) for (const m of [ms.crown, ms.trunk]) if (m) { this.group.remove(m); m.dispose(); }
        const cap = Math.max(16, Math.ceil(list.length * 1.3));
        const mesh = (geo, tinted) => {
          // Le « tronc » partage le balancement du houppier pour rester attaché (tiges de fleurs, noix, feuillage non teinté)
          const mat = surfaceMaterial({ snow: k.snow !== false, sway: k.sway || 0, swayBase: k.swayBase ?? 0.12, foliage: tinted ? (k.sway || 0) > 0 : !!k.double });
          if (k.double) mat.side = THREE.DoubleSide;
          const m = new THREE.InstancedMesh(geo, mat, cap);
          m.castShadow = !!k.shadow; m.receiveShadow = true; m.frustumCulled = false;
          this.group.add(m);
          return m;
        };
        const crown = mesh(k.crown, true), trunk = k.trunk ? mesh(k.trunk, false) : null;
        if (kind === 'wheat') { crown.material.emissive = new THREE.Color(0x4a3200); crown.material.roughness = 0.75; crown.userData.noAO = true; } // blé lumineux, comme éclairé par transparence
        ms = this.meshes[kind] = { crown, trunk, cap };
      }
      const tilt = k.tilt || 0, stretch = k.stretch || 0;
      list.forEach((it, i) => {
        const c = it.cell;
        p.set(c.x + it.dx, k.float ? 0.005 : c.h < 0 && k.emerge ? Math.max(c.h, -0.08) : c.h, c.z + it.dz);
        // Inclinaison et élancement dérivés de l'angle : variété sans rien stocker de plus par instance
        q.setFromEuler(eu.set(Math.sin(it.ry * 7) * tilt, it.ry, Math.cos(it.ry * 5) * tilt));
        // Coraux toujours sous la surface
        const s = kind === 'coral' && c.h < 0 ? Math.min(it.s, Math.max(0.35, (-c.h - 0.06) / 0.3)) : it.s;
        sc.set(s, s * (1 + Math.sin(it.ry * 13) * stretch), s);
        m4.compose(p, q, sc);
        ms.crown.setMatrixAt(i, m4);
        ms.crown.setColorAt(i, _col.setHex(it.color));
        if (ms.trunk) ms.trunk.setMatrixAt(i, m4);
      });
      for (const m of [ms.crown, ms.trunk]) if (m) { m.count = list.length; m.instanceMatrix.needsUpdate = true; }
      if (ms.crown.instanceColor) ms.crown.instanceColor.needsUpdate = true;
    }
  }
}
