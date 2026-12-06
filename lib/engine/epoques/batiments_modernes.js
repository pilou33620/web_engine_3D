// ─────────────────────────────────────────────────────────────
//  Les bâtiments modernes du catalogue (centrale, éolienne, maisons, immeubles, tours, port, fermes, laboratoires…), dessinés avec le
//  vocabulaire de models.js, et leurs couches de détails (DETAILS, PLUS) et d'animations (ANIM). Chargés par epoques/moderne.js.
// ─────────────────────────────────────────────────────────────
import * as THREE from '../../three/three.module.js';
import { makeRng } from '../noise.js';
import { CATALOG } from '../Buildings.js';
import { MODELS, animer as A, DARKM, Geo, LIGHT, nouveauModele as M, METAL, PAL, STYLE, WOOD, ascenseur, auto, balance, barrels, bench, bikes, cabinet, camion, car, crate, fenceHex, floodlight, fromTris, geoDe, gratte, gyro, hazard, hedge, helice, house, immeuble, ladder, lamp, monte, parking, passant, planter, plot, railing, roofProps, rot, tour, tour6, trajet, treeS, ventilo, windows } from '../models.js';

// ── Ville ──────────────────────────────────────────────────
Object.assign(MODELS, {
  maisons(rng) {
    const m = M(); const y = plot(m, 0.86);
    const slots = [[0, 0], [0.42, 0.18], [-0.38, 0.28], [0.1, -0.45], [-0.32, -0.3], [0.38, -0.3], [-0.05, 0.5]];
    for (const [x, z] of slots) if (rng() < 0.85) house(m, x + (rng() - 0.5) * 0.06, z + (rng() - 0.5) * 0.06, rng.int(0, 5) * Math.PI / 3 + (rng() - 0.5) * 0.3, rng, y);
    m.body.ball(0.08, 0x6aa548, { x: 0.25, y: y + 0.1, z: 0.45 });
    m.height = 0.4; return m;
  },
  immeubles(rng) {
    const m = M(); const y = plot(m);
    const k0 = rng.int(0, 4); // trois variantes différentes par parcelle
    [[-0.25, -0.12], [0.24, 0.1], [-0.02, 0.4]].forEach(([x, z], i) => immeuble(m, x, z, rng.int(0, 2) * Math.PI / 3, rng, y, (k0 + i * 2) % 5));
    m.height = 1.0; return m;
  },
  tours(rng) {
    const m = M(); const y = plot(m);
    const n = rng() < 0.5 ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n + rng(), r = n === 1 ? 0 : 0.28;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      tour(m, x, z, y, rng);
    }
    m.height = 2.2; return m;
  },
  phare(rng) {
    const m = M();
    m.body.cyl(0.16, 0.18, 0.06, 8, PAL.offw);
    m.body.add(new THREE.CylinderGeometry(0.075, 0.12, 0.9, 10, 6).translate(0, 0.45, 0), (x, y) => (Math.floor(y / 0.15) % 2 ? PAL.red : PAL.white), { y: 0.06 });
    m.body.cyl(0.12, 0.12, 0.03, 10, PAL.dark, { y: 0.96 });
    m.win.cyl(0.07, 0.07, 0.1, 8, 0xfff2b0, { y: 0.99 });
    m.body.cone(0.09, 0.08, 8, PAL.red, { y: 1.09 });
    house(m, 0.3, 0.15, 0.4, rng);
    m.height = 1.2; return m;
  },
  dome(rng) {
    const m = M(); const y = plot(m);
    const g = new THREE.IcosahedronGeometry(0.6, 1);
    m.body.add(g, (x, yy, z, i) => (yy < 0.02 ? PAL.white : (i % 3 ? 0xa8e2ee : 0xd6f2f8)), { y: y - 0.12, sy: 0.85 });
    m.win.ball(0.3, 0x9ff0ff, { y: y + 0.05, sy: 0.6 });
    m.body.cyl(0.62, 0.62, 0.06, 12, PAL.white, { y });
    m.body.add(new THREE.TorusGeometry(0.66, 0.035, 6, 32, Math.PI * 1.2), PAL.white, { y: y + 0.04, rx: 0, rz: 0, ry: 0.4 });
    m.body.add(new THREE.TorusGeometry(0.72, 0.02, 5, 32), 0xe6eaf0, { y: y + 0.03, rx: Math.PI / 2 });
    m.height = 0.6; return m;
  },
  antennes(rng) {
    const m = M(); const y = plot(m);
    for (const [x, z, s] of [[-0.3, -0.15, 1], [0.32, 0.05, 0.85], [-0.02, 0.42, 0.7]]) {
      m.body.cyl(0.04, 0.06, 0.22 * s, 6, PAL.offw, { x, y, z });
      const bowl = [[0, 0], [0.1, 0.012], [0.2, 0.05], [0.28, 0.12], [0.27, 0.135], [0.19, 0.07], [0.09, 0.03], [0, 0.02]].map(([a, b]) => [a * s, b * s]);
      const ry = rng() * 6;
      m.body.lathe(bowl, 16, (xx, yy, zz, t) => {                                          // dos tressé, face blanche
        const j = Math.floor(t / 2) % 7, seg = Math.floor(t / 14);
        if (j <= 3) return (seg + j) % 2 ? 0x8a5a36 : 0x5e3c24;
        return t % 2 ? PAL.white : 0xeef0f4;
      }, { x, y: y + 0.2 * s, z, rx: 0.65, ry });
      m.body.add(new THREE.TorusGeometry(0.28 * s, 0.012 * s, 4, 20).rotateX(Math.PI / 2).translate(0, 0.128 * s, 0), 0x7a4e30, { x, y: y + 0.2 * s, z, rx: 0.65, ry });
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; m.body.add(new THREE.BoxGeometry(0.006 * s, 0.006 * s, 0.26 * s).translate(0, 0.07 * s, 0.13 * s).rotateY(a), 0x6e4428, { x, y: y + 0.2 * s, z, rx: 0.65, ry }); }
      // Fourche (deux bras) + plateau tournant + nervures arrière
      m.body.cyl(0.09 * s, 0.1 * s, 0.03 * s, 10, 0x8a6a4a, { x, y: y + 0.17 * s, z });
      for (const sd of [-1, 1]) { const o = rot(sd * 0.2 * s, 0, ry); m.body.seg([x + o.x, y + 0.18 * s, z + o.z], [x + o.x * 1.2, y + 0.3 * s, z + o.z * 1.2], 0.012 * s, 0x6e5238); }
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const o = rot(Math.cos(a) * 0.22 * s, Math.sin(a) * 0.22 * s, ry); m.body.seg([x, y + 0.2 * s, z], [x + o.x, y + 0.24 * s, z + o.z], 0.006 * s, 0x6e5238); }
    }
    m.height = 0.6; return m;
  },
  meteo(rng) {
    const m = M(); const y = plot(m);
    m.body.box(0.3, 0.2, 0.25, PAL.white, { x: -0.2, y, z: 0.1 });
    m.body.roof(0.33, 0.28, 0.08, PAL.roofB, { x: -0.2, y: y + 0.2, z: 0.1 });
    m.body.cyl(0.012, 0.016, 0.85, 5, PAL.grey, { x: 0.3, y, z: -0.1 });
    m.body.ball(0.16, PAL.white, { x: 0.1, y: y + 0.3, z: -0.42 }, 1);
    m.body.cyl(0.06, 0.08, 0.16, 6, PAL.offw, { x: 0.1, y, z: -0.42 });
    m.neon.box(0.03, 0.03, 0.03, 0xff3b3b, { x: 0.3, y: y + 0.86, z: -0.1 });
    const cups = new Geo();
    for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3; cups.box(0.14, 0.008, 0.008, PAL.grey, { x: Math.cos(a) * 0.07, z: Math.sin(a) * 0.07, ry: -a }); cups.ball(0.025, PAL.orange, { x: Math.cos(a) * 0.14, z: Math.sin(a) * 0.14 }); }
    m.parts.push({ id: 'anemo', geo: cups.build(), pivot: [0.3, y + 0.85, -0.1], axis: 'y', speed: 'wind' });
    windows(m, 0.3, 0.2, 0.25, y, 2, 1, { x: -0.2, z: 0.1 });
    m.height = 0.9; return m;
  },
  fusee(rng) {
    const m = M(); const y = plot(m);
    m.body.hexp(0.5, 0.08, 0x8d8996, { y });
    m.neon.hexRing(0.5, 0.46, y + 0.081, PAL.orange);
    // Tour de lancement en treillis

    m.body.box(0.26, 0.2, 0.26, 0x4e4a58, { x: 0.42, y, z: -0.42 });
    m.body.box(0.26, 0.2, 0.26, 0x4e4a58, { x: 0.42, y, z: 0.42 });
    m.body.hexp(0.3, 0.02, 0xc86a3a, { y: y + 0.08 });                                    // table de lancement orangée
    m.height = 2.5;
    m.rocket = true;
    return m;
  },

  // ── Énergie ────────────────────────────────────────────────
  centrale(rng) {
    const m = M(); const y = plot(m);
    const prof = [[0.3, 0], [0.24, 0.3], [0.18, 0.62], [0.2, 0.9], [0.205, 0.92]];
    for (const [x, z] of [[-0.3, -0.22], [0.12, -0.36]]) {
      m.body.add(new THREE.LatheGeometry(prof.map(([a, b]) => new THREE.Vector2(a, b)), 20, 0, Math.PI * 2).translate(0, 0, 0), (xx, yy, zz) => {
        const lx = xx - x, lz = zz - z, ang = Math.atan2(lz, lx) / (Math.PI * 2);
        if (yy - y > 0.6 && yy - y < 0.86) return (((ang * 10 + (yy - y) * 9) % 1) + 1) % 1 < 0.5 ? PAL.orange : PAL.white;
        return yy - y > 0.86 ? 0xd9d4cc : PAL.white;
      }, { x, y, z });
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; m.body.box(0.025, 0.05, 0.025, 0xc9c3b8, { x: x + Math.cos(a) * 0.29, y, z: z + Math.sin(a) * 0.29 }); }
      m.emitters.push({ x, y: y + 0.95, z, type: 'steam', rate: 7 });
    }
    m.body.box(0.42, 0.28, 0.3, PAL.offw, { x: 0.18, y, z: 0.25 });
    m.roofs.push({ x: 0.1, y: y + 0.28, z: 0.25, w: 0.3, d: 0.26, ry: 0 });
    m.body.box(0.44, 0.03, 0.32, PAL.orange, { x: 0.18, y: y + 0.2, z: 0.25 });
    m.body.cyl(0.05, 0.06, 0.75, 8, (x, yy) => (yy > 0.55 ? PAL.red : PAL.white), { x: 0.38, y, z: 0.32 });
    m.emitters.push({ x: 0.38, y: y + 0.78, z: 0.32, type: 'smoke', rate: 3 });
    m.body.cyl(0.14, 0.14, 0.18, 10, PAL.steel, { x: -0.25, y, z: 0.35 });
    m.body.ball(0.14, PAL.white, { x: -0.25, y: y + 0.18, z: 0.35 });
    windows(m, 0.42, 0.28, 0.3, y, 4, 2, { x: 0.18, z: 0.25 });
    m.height = 1.0; return m;
  },
  eolienne(rng) {
    const m = M();
    m.body.cyl(0.07, 0.09, 0.05, 8, PAL.offw);
    m.body.add(new THREE.CylinderGeometry(0.022, 0.045, 1.45, 10).translate(0, 0.725, 0), (x, yy) => (yy > 0.12 && yy < 0.24 ? PAL.red : PAL.white), { y: 0.05 });
    m.body.box(0.07, 0.07, 0.17, PAL.white, { y: 1.47, z: 0.02 });
    m.neon.box(0.025, 0.025, 0.025, 0xff3b3b, { y: 1.55 });
    const rotor = new Geo();
    rotor.ball(0.04, PAL.white);
    for (let k = 0; k < 3; k++) {
      const a = k * Math.PI * 2 / 3;
      rotor.add(new THREE.BoxGeometry(0.045, 0.62, 0.012).translate(0, 0.33, 0), (x, yy, z) => (Math.hypot(x, yy) > 0.55 ? PAL.red : PAL.white), { rz: a });
    }
    m.parts.push({ id: 'rotor', geo: rotor.build(), pivot: [0, 1.5, 0.12], axis: 'z', speed: 'windfast' });
    m.height = 1.7; return m;
  },
  solaire(rng) {
    const m = M(); const y = plot(m);
    if (STYLE.plots === 'herbe') {
      for (let r = -2; r <= 2; r++) for (let c = -3; c <= 3; c++) {
        const x = c * 0.2 + (r % 2 ? 0.1 : 0), z = r * 0.24;
        if (Math.abs(z) > 0.6 || Math.abs(x) > 0.78 - Math.abs(z) * 0.577) continue;
        m.body.box(0.012, 0.06, 0.012, PAL.grey, { x, y: 0, z });
        m.body.box(0.19, 0.012, 0.15, 0xe8ecf2, { x, y: 0.07, z, rx: -0.35 });
        m.body.box(0.17, 0.006, 0.13, 0x4f8ee8, { x, y: 0.079, z: z + 0.003, rx: -0.35 });
        m.neon.box(0.17, 0.002, 0.004, 0x9cc8ff, { x, y: 0.084, z: z - 0.02, rx: -0.35 });
      }
      m.height = 0.2; m.panelGlow = true; m.grassField = true; return m;
    }
    const spots = [[0, 0], [0.42, 0.24], [-0.42, 0.24], [0, -0.48], [0.42, -0.24], [-0.42, -0.24], [0, 0.48]];
    for (const [x, z] of spots) {
      m.body.cyl(0.02, 0.03, 0.1, 6, PAL.grey, { x, y, z });
      m.body.hexp(0.245, 0.03, PAL.orange, { x, y: y + 0.1, z, rx: -0.18 });
      m.body.hexp(0.215, 0.012, 0x1c2f8a, { x, y: y + 0.128, z, rx: -0.18 });
      m.neon.hexp(0.19, 0.006, 0x3f7bff, { x, y: y + 0.141, z, rx: -0.18 });
    }
    m.height = 0.25; m.panelGlow = true; return m;
  },
  reacteur(rng) {
    const m = M(); const y = plot(m);
    m.body.cyl(0.4, 0.42, 0.05, 20, 0xf0e2e6, { y });                                      // socle
    m.body.cyl(0.34, 0.36, 0.17, 20, 0xe05a74, { y: y + 0.05 });                            // cuve
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; m.body.box(0.035, 0.15, 0.02, 0xc8445e, { x: Math.cos(a) * 0.35, y: y + 0.06, z: Math.sin(a) * 0.35, ry: -a }); }
    m.body.cyl(0.37, 0.37, 0.035, 20, 0xf6eef0, { y: y + 0.21 });                           // ceinture blanche
    m.body.lathe([[0.33, 0], [0.3, 0.08], [0.22, 0.15], [0.1, 0.19], [0.0, 0.2]], 20, (x, yy, z, i) => (i % 2 ? 0xd6496a : 0xe9667f), { y: y + 0.245 });
    m.body.cyl(0.075, 0.09, 0.04, 12, 0xf6eef0, { y: y + 0.43 });
    m.neon.cyl(0.055, 0.055, 0.03, 12, 0xffd6f0, { y: y + 0.47 });                          // cœur lumineux
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; m.neon.box(0.026, 0.026, 0.026, 0xff9ad6, { x: Math.cos(a) * 0.36, y: y + 0.225, z: Math.sin(a) * 0.36 }); }
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + 0.2; m.body.ball(0.012, 0x9a3448, { x: Math.cos(a) * 0.27, y: y + 0.33, z: Math.sin(a) * 0.27 }); }
    m.height = 0.6; return m;
  },
  geothermie(rng) {
    const m = M(); const y = plot(m);
    m.body.box(0.5, 0.2, 0.3, PAL.offw, { y, z: 0.2 });
    m.body.box(0.52, 0.03, 0.32, PAL.teal, { y: y + 0.2, z: 0.2 });
    for (const x of [-0.25, 0.25]) {
      m.body.cyl(0.1, 0.12, 0.45, 10, PAL.steel, { x, y, z: -0.3 });
      m.emitters.push({ x, y: y + 0.48, z: -0.3, type: 'steam', rate: 5 });
    }
    m.body.add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6).rotateZ(Math.PI / 2), PAL.grey, { y: y + 0.32, z: -0.3 });
    windows(m, 0.5, 0.2, 0.3, y, 4, 1, { z: 0.2 });
    m.height = 0.6; return m;
  },
  raffinerie(rng) {
    const m = M(); const y = plot(m);
    for (const [x, z, h] of [[-0.35, -0.2, 0.9], [-0.15, -0.35, 1.1], [0.05, -0.2, 0.75]]) {
      m.body.cyl(0.07, 0.08, h, 8, (xx, yy) => (Math.floor(yy * 6) % 3 === 0 ? 0xd7d9de : PAL.steel), { x, y, z });
      m.body.cyl(0.09, 0.09, 0.02, 8, PAL.dark, { x, y: y + h * 0.6, z });
    }
    for (const [x, z] of [[0.3, 0.3], [-0.05, 0.38], [0.35, -0.12]]) {
      m.body.cyl(0.14, 0.14, 0.16, 12, PAL.white, { x, y, z });
      m.body.cyl(0.145, 0.145, 0.02, 12, PAL.orange, { x, y: y + 0.12, z });
    }
    m.body.add(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 6).rotateZ(Math.PI / 2), PAL.grey, { x: -0.05, y: y + 0.45, z: -0.25 });
    m.body.add(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 6).rotateX(Math.PI / 2), PAL.grey, { x: 0.15, y: y + 0.3, z: 0.05 });
    m.body.cyl(0.02, 0.03, 1.3, 5, PAL.dark, { x: 0.45, y, z: 0.05 });
    m.neon.cone(0.05, 0.12, 6, 0xffa040, { x: 0.45, y: y + 1.3, z: 0.05 });
    m.emitters.push({ x: 0.45, y: y + 1.42, z: 0.05, type: 'dark', rate: 3 }, { x: -0.15, y: y + 1.12, z: -0.35, type: 'steam', rate: 2 });
    m.height = 1.3; return m;
  },
  usine(rng) {
    const m = M(); const y = plot(m);
    const wall = rng.pick([PAL.blue, 0x4a7fd0, PAL.offw]);
    m.body.box(0.6, 0.22, 0.42, wall, { y, z: 0.05 });
    m.body.box(0.14, 0.15, 0.012, 0x8a8f99, { x: -0.12, y, z: 0.265 });             // porte de quai
    for (let k = 0; k < 5; k++) m.body.box(0.14, 0.004, 0.014, 0x6a6f78, { x: -0.12, y: y + 0.02 + k * 0.03, z: 0.268 });
    for (let k = 0; k < 4; k++) m.body.roof(0.15, 0.44, 0.1, k % 2 ? PAL.white : 0xd6dbe6, { x: -0.225 + k * 0.15, y: y + 0.22, z: 0.05, ry: Math.PI / 2 });
    m.body.cyl(0.06, 0.07, 0.85, 8, (x, yy) => (Math.floor(yy / 0.14) % 2 ? PAL.red : PAL.white), { x: 0.35, y, z: -0.32 });
    m.emitters.push({ x: 0.35, y: y + 0.88, z: -0.32, type: 'smoke', rate: 5 });
    for (const x of [-0.35, -0.12]) { m.body.cyl(0.1, 0.1, 0.22, 10, 0x6f9be8, { x, y, z: -0.35 }); m.body.ball(0.1, 0x9dbcf2, { x, y: y + 0.22, z: -0.35, sy: 0.5 }); }
    windows(m, 0.6, 0.22, 0.42, y, 5, 1, { z: 0.05 });
    m.height = 0.9; return m;
  },
  mine(rng) { // mine de cristal : massif rocheux percé d'une galerie, wagonnets sur rails, chevalement, trémie et atelier
    const m = M(); const y = plot(m);
    m.body.hexp(0.62, 0.02, 0x8a7d70, { y });
    for (const [x, z, r, c] of [[-0.3, -0.32, 0.2, 0x8f8478], [-0.46, -0.16, 0.14, 0x7a6f66], [-0.14, -0.44, 0.15, 0x857a6e], [-0.36, -0.5, 0.12, 0x7a6f66], [-0.5, -0.36, 0.11, 0x8f8478]])
      m.body.add(new THREE.DodecahedronGeometry(r), c, { x, y: y + r * 0.45, z, sy: 0.85, ry: rng() * 3 });
    for (let k = 0; k < 7; k++) {                                                             // cristaux qui affleurent sur le massif
      const a = rng() * 6.28, r = rng() * 0.18, s = 0.5 + rng() * 0.7;
      m.body.add(new THREE.OctahedronGeometry(0.06), rng() < 0.6 ? 0xf0a8d0 : 0xf6f0ff, { x: -0.32 + Math.cos(a) * r, y: y + 0.2 + rng() * 0.06, z: -0.32 + Math.sin(a) * r, sy: 2.2 * s, s, rx: (rng() - 0.5) * 0.7, rz: (rng() - 0.5) * 0.7 });
    }
    m.neon.ball(0.035, 0xff9ad6, { x: -0.3, y: y + 0.28, z: -0.3 });
    m.body.box(0.11, 0.1, 0.08, 0x1e1a22, { x: -0.17, y, z: -0.17, ry: -0.78 });                // entrée de la galerie
    m.body.box(0.24, 0.16, 0.2, PAL.yellow, { x: 0.42, y, z: 0.3 }); m.body.box(0.26, 0.02, 0.22, 0x3d3a44, { x: 0.42, y: y + 0.16, z: 0.3 });   // atelier
    m.roofs.push({ x: 0.42, y: y + 0.18, z: 0.3, w: 0.24, d: 0.2, ry: 0, small: true });
    windows(m, 0.24, 0.16, 0.2, y, 2, 1, { x: 0.42, z: 0.3 });
    m.height = 0.6; return m;
  },

  // ── Agriculture ───────────────────────────────────────────
  champ(rng) {
    const m = M();
    // Terre labourée (sillons) ; les épis sont ajoutés par la végétation
    m.body.hexp(0.86, 0.015, 0x8a6a3a);
    for (let k = -5; k <= 5; k++) {
      const z = k * 0.17, half = Math.max(0, (0.84 - Math.abs(z) * 0.577) * 0.96);
      if (half < 0.05) continue;
      m.body.box(half * 2, 0.012, 0.06, 0x6e5230, { y: 0.015, z });
    }
    m.height = 0.3; m.flat = true; return m;
  },
  pivot(rng) {
    const m = M();
    for (let k = 7; k >= 1; k--) m.body.cyl(k * 0.118, k * 0.118, 0.03 + (7 - k) * 0.003, 28, k % 2 ? 0xe58a2c : 0xf6ad52);
    m.body.hexp(0.86, 0.012, 0x8fae4a);
    m.body.cyl(0.04, 0.05, 0.14, 6, PAL.steel, { y: 0.03 });
    const arm = new Geo();
    arm.box(0.8, 0.02, 0.025, PAL.steel, { x: 0.4, y: 0.1 });
    for (let k = 1; k <= 4; k++) { arm.box(0.02, 0.1, 0.02, PAL.grey, { x: k * 0.2, y: 0.0 }); arm.cyl(0.03, 0.03, 0.02, 6, PAL.dark, { x: k * 0.2, rx: Math.PI / 2, z: 0.0 }); }
    m.parts.push({ id: 'arm', geo: arm.build(), pivot: [0, 0.03, 0], axis: 'y', speed: 0.25 });
    m.height = 0.15; m.flat = true; return m;
  },
  verger(rng) {
    const m = M();
    m.body.hexp(0.86, 0.01, 0x7da243);
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) {
      const x = c * 0.28 + (r % 2 ? 0.14 : 0), z = r * 0.26;
      if (Math.hypot(x, z) > 0.7) continue;
      m.body.cyl(0.015, 0.02, 0.1, 4, PAL.wood, { x, z });
      m.body.ball(0.1, rng() < 0.5 ? 0x5f9e3a : 0x6fae3e, { x, y: 0.17, z });
      for (let f = 0; f < 3; f++) m.body.ball(0.025, 0xe23b3b, { x: x + (rng() - 0.5) * 0.14, y: 0.17 + (rng() - 0.3) * 0.1, z: z + (rng() - 0.5) * 0.14 });
    }
    m.height = 0.3; m.flat = true; return m;
  },
  serre(rng) { // serres horticoles : deux nefs vitrées à charpente blanche, éclairage de culture violet, local technique, cuves
    const m = M(); const y = plot(m);
    for (const z of [-0.2, 0.16]) {
      m.body.box(0.63, 0.015, 0.31, 0xd8d2c8, { x: -0.08, y, z });
      m.body.box(0.62, 0.1, 0.3, 0xcfeee4, { x: -0.08, y, z });
      m.body.roof(0.63, 0.31, 0.09, 0xe2f6f0, { x: -0.08, y: y + 0.1, z });
      m.win.box(0.6, 0.06, 0.304, 0xc58cff, { x: -0.08, y: y + 0.025, z });                    // lampes de culture, vues à travers le vitrage
      for (let k = 0; k <= 6; k++) {                                                          // charpente : poteaux et chevrons
        const x = -0.39 + k * 0.62 / 6;
        m.body.box(0.008, 0.1, 0.308, 0xf4f4f4, { x, y, z });
        for (const s of [-1, 1]) m.body.seg([x, y + 0.1, z + s * 0.155], [x, y + 0.192, z], 0.004, 0xf4f4f4);
      }
      m.body.box(0.64, 0.008, 0.012, 0xf4f4f4, { x: -0.08, y: y + 0.188, z }); m.body.box(0.63, 0.008, 0.31, 0xf4f4f4, { x: -0.08, y: y + 0.096, z });
      m.body.box(0.006, 0.075, 0.07, 0x7f8a96, { x: 0.233, y, z });                            // porte coulissante
      for (let k = 0; k < 3; k++) m.body.box(0.05, 0.004, 0.06, 0xbfe0ea, { x: -0.3 + k * 0.22, y: y + 0.165, z: z + 0.07, rx: 0.55 }); // ouvrants de toit
    }
    m.body.box(0.2, 0.14, 0.22, PAL.white, { x: 0.5, y, z: -0.22 }); m.body.box(0.21, 0.025, 0.23, PAL.teal, { x: 0.5, y: y + 0.115, z: -0.22 });   // local technique
    m.roofs.push({ x: 0.5, y: y + 0.14, z: -0.22, w: 0.2, d: 0.22, ry: 0, small: true });
    windows(m, 0.2, 0.14, 0.22, y, 2, 1, { x: 0.5, z: -0.22 });
    m.height = 0.3; return m;
  },
  ferme(rng) {
    const m = M(); const y = plot(m);
    m.body.box(0.36, 0.22, 0.26, 0xc8402f, { x: -0.1, y, z: 0.1 });
    m.body.roof(0.4, 0.3, 0.13, 0x6b3a32, { x: -0.1, y: y + 0.22, z: 0.1 });
    m.body.box(0.12, 0.14, 0.01, PAL.white, { x: -0.1, y, z: 0.235 });
    m.body.cyl(0.08, 0.08, 0.42, 10, PAL.steel, { x: 0.32, y, z: -0.15 });
    m.body.ball(0.08, PAL.steel, { x: 0.32, y: y + 0.42, z: -0.15, sy: 0.6 });
    house(m, 0.25, 0.35, 0.3, rng, y);
    m.height = 0.5; return m;
  },
  port(rng) { // terminal à conteneurs : quai clair, piles de conteneurs, portiques de quai, portique de parc, capitainerie
    const m = M(); const y = plot(m);
    m.body.box(1.2, 0.012, 0.86, 0xd6ccbc, { y, z: -0.12 });                                 // dalle du parc
    m.body.box(1.0, 0.08, 0.6, 0xd9d0c2, { y: -0.04, z: 0.55 });                             // quai
    for (let k = 0; k < 10; k++) m.body.box(0.05, 0.004, 0.02, k % 2 ? 0x2a2730 : PAL.yellow, { x: -0.45 + k * 0.1, y: 0.04, z: 0.84 }); // bord du quai rayé
    const cc = [0xd8433a, 0x3a6fd8, 0xf2b033, 0x3fa86b, 0xf07a2e, 0xe8e2d8, 0x8a4fb0];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
      const x = -0.42 + i * 0.168, z = -0.34 + r * 0.19, st = rng.int(1, 4);
      for (let k = 0; k < st; k++) {
        const c = rng.pick(cc);
        m.body.box(0.15, 0.066, 0.07, c, { x, y: y + 0.012 + k * 0.068, z });
        m.body.box(0.004, 0.056, 0.06, 0x3a3640, { x: x + 0.076, y: y + 0.017 + k * 0.068, z });     // portes
      }
    }
    m.height = 1.0; return m;
  },
  // ── Nouveaux bâtiments
  chimie(rng) { // complexe chimique : cuves, colonnes, tuyauteries
    const m = M(); const y = plot(m);
    for (const [x, z, r, h] of [[-0.35, -0.3, 0.13, 0.32], [-0.05, -0.38, 0.11, 0.26], [-0.38, 0.05, 0.12, 0.28]]) {
      m.body.cyl(r, r, h, 12, PAL.white, { x, y, z }); m.body.ball(r, 0xe8ecf2, { x, y: y + h, z, sy: 0.45 });
      m.body.cyl(r + 0.005, r + 0.005, 0.025, 12, PAL.teal, { x, y: y + h * 0.7, z });
    }
    for (const [x, z, h] of [[0.25, -0.25, 0.95], [0.4, 0.0, 0.7]]) {
      m.body.cyl(0.05, 0.06, h, 8, (xx, yy) => (Math.floor(yy * 7) % 3 === 0 ? 0xd6d9e0 : PAL.steel), { x, y, z });
      for (let k = 1; k < 4; k++) m.body.cyl(0.075, 0.075, 0.015, 8, PAL.dark, { x, y: y + h * k / 4, z });
    }
    const pipe = (x0, z0, x1, z1, yy, c = 0xc9c3b8) => { const L = Math.hypot(x1 - x0, z1 - z0); m.body.add(new THREE.CylinderGeometry(0.018, 0.018, L, 6).rotateZ(Math.PI / 2), c, { x: (x0 + x1) / 2, y: y + yy, z: (z0 + z1) / 2, ry: -Math.atan2(z1 - z0, x1 - x0) }); };
    pipe(-0.35, -0.3, 0.25, -0.25, 0.2); pipe(-0.05, -0.38, 0.4, 0.0, 0.14, PAL.orange); pipe(-0.38, 0.05, 0.25, -0.25, 0.3); pipe(0.25, -0.25, 0.4, 0.0, 0.5, PAL.teal);
    m.body.box(0.42, 0.18, 0.26, PAL.offw, { x: 0.1, y, z: 0.4 }); m.body.box(0.44, 0.025, 0.28, PAL.orange, { x: 0.1, y: y + 0.18, z: 0.4 });
    windows(m, 0.42, 0.18, 0.26, y, 4, 1, { x: 0.1, z: 0.4 });
    m.neon.box(0.03, 0.03, 0.03, 0xff3b3b, { x: 0.25, y: y + 0.97, z: -0.25 });
    m.emitters.push({ x: 0.25, y: y + 0.97, z: -0.25, type: 'steam', rate: 3 }, { x: 0.4, y: y + 0.72, z: 0.0, type: 'smoke', rate: 2 });
    m.height = 1.0; return m;
  },
  composants(rng) { // usine de composants (semi-conducteurs) : salle blanche à bandeau vitré, cour des gaz, épurateur, aéroréfrigérant
    const m = M(); const y = plot(m);
    const accent = rng.pick([PAL.teal, 0x4fb0e0, PAL.lilac]), BLANC = 0xf7f8fa;
    m.body.box(0.6, 0.26, 0.4, BLANC, { x: -0.1, y, z: -0.12 });                                  // la salle blanche : un grand volume lisse
    m.body.box(0.612, 0.014, 0.412, 0xd9dde4, { x: -0.1, y: y + 0.26, z: -0.12 });                 // acrotère
    m.body.box(0.606, 0.012, 0.406, accent, { x: -0.1, y: y + 0.078, z: -0.12 });                  // filet de couleur sous le bandeau
    m.win.box(0.604, 0.04, 0.404, 0xd8f4ff, { x: -0.1, y: y + 0.095, z: -0.12 });                  // bandeau vitré continu
    m.body.box(0.3, 0.14, 0.16, 0xe6ebf0, { x: -0.22, y, z: 0.16 }); m.body.box(0.31, 0.012, 0.17, accent, { x: -0.22, y: y + 0.14, z: 0.16 }); // bureaux et sas d'habillage
    m.roofs.push({ x: -0.22, y: y + 0.152, z: 0.16, w: 0.3, d: 0.16, ry: 0, small: true });
    windows(m, 0.3, 0.14, 0.16, y, 4, 2, { x: -0.22, z: 0.16 }, false);
    for (const [x, z, h, c] of [[-0.55, -0.27, 0.4, 0x3a6fd8], [-0.55, -0.13, 0.33, 0x3fa86b]]) {      // cuves cryogéniques : azote, argon
      m.body.cyl(0.04, 0.046, 0.03, 8, 0x8e929c, { x, y, z }); m.body.cyl(0.05, 0.05, h, 12, BLANC, { x, y: y + 0.03, z });
      m.body.ball(0.05, 0xe8ecf2, { x, y: y + 0.03 + h, z, sy: 0.5 }); m.body.cyl(0.052, 0.052, 0.03, 12, c, { x, y: y + 0.03 + h * 0.6, z });
    }
    m.body.cyl(0.055, 0.06, 0.42, 10, (xx, yy) => (Math.floor(yy * 12) % 4 === 0 ? 0xa9c4b4 : 0xdce8e0), { x: 0.36, y, z: -0.38 }); // épurateur de gaz (laveur)
    m.body.cone(0.058, 0.05, 10, 0xc4d4ca, { x: 0.36, y: y + 0.42, z: -0.38 }); m.body.cyl(0.02, 0.024, 0.14, 8, 0xdce8e0, { x: 0.36, y: y + 0.45, z: -0.38 });
    m.body.box(0.2, 0.13, 0.24, 0xcfd4dc, { x: 0.42, y, z: -0.1 });                                 // aéroréfrigérant à deux cellules
    for (const z of [-0.16, -0.04]) m.body.cyl(0.05, 0.056, 0.03, 10, 0xe6e9ee, { x: 0.42, y: y + 0.13, z });
    m.neon.box(0.025, 0.025, 0.025, 0xff3b3b, { x: -0.55, y: y + 0.46, z: -0.27 });
    m.emitters.push({ x: 0.36, y: y + 0.6, z: -0.38, type: 'steam', rate: 3 }, { x: 0.42, y: y + 0.18, z: -0.1, type: 'steam', rate: 2 });
    m.height = 0.7; return m;
  },
  cartes(rng) { // usine de cartes électroniques : halle à sheds vitrés, ligne d'assemblage sous auvent, bureaux, quai d'expédition
    const m = M(); const y = plot(m);
    const mur = rng.pick([0xf2e8de, 0xe6ebee, 0xeadfc8]), VERT = 0x2e9a5c, ZINC = 0x6e7684;
    m.body.box(0.64, 0.16, 0.4, mur, { x: -0.06, y, z: -0.16 }); m.body.box(0.646, 0.03, 0.406, VERT, { x: -0.06, y: y + 0.125, z: -0.16 }); // halle, bandeau vert
    for (let k = 0; k < 4; k++) {                                                                 // sheds : versant de zinc vers +x, verrière verticale vers −x
      const x = -0.38 + k * 0.16, w = 0.16, h = 0.085, d = 0.2, A0 = [0, 0, -d], A1 = [0, 0, d], B0 = [0, h, -d], B1 = [0, h, d], C0 = [w, 0, -d], C1 = [w, 0, d];
      m.body.add(fromTris([B0, B1, C1, B0, C1, C0, A0, A1, B1, A0, B1, B0, A1, C1, B1, A0, B0, C0]), (a, b, c, i) => (i < 2 ? ZINC : mur), { x, y: y + 0.16, z: -0.16 });
      m.win.box(0.006, h * 0.7, 0.37, 0xd8f4ff, { x, y: y + 0.16 + h * 0.15, z: -0.16 });
      for (let i = 0; i <= 4; i++) m.body.box(0.009, h, 0.006, 0xf4f4f4, { x: x - 0.001, y: y + 0.16, z: -0.345 + i * 0.0925 });
    }
    windows(m, 0.64, 0.125, 0.4, y, 7, 1, { x: -0.06, z: -0.16 });
    m.body.box(0.16, 0.22, 0.24, 0xeef2f6, { x: -0.46, y, z: -0.2 }); m.body.box(0.17, 0.014, 0.25, VERT, { x: -0.46, y: y + 0.22, z: -0.2 });      // bureaux
    m.roofs.push({ x: -0.46, y: y + 0.234, z: -0.2, w: 0.16, d: 0.24, ry: 0, small: true });
    windows(m, 0.16, 0.22, 0.24, y, 2, 2, { x: -0.46, z: -0.2 }); windows(m, 0.24, 0.22, 0.16, y, 3, 2, { x: -0.46, z: -0.2, ry: -Math.PI / 2 }, false);
    // Ligne d'assemblage devant la halle : sérigraphie, portique de placement, four de refusion (les cartes défilent : ANIM)
    m.body.box(0.5, 0.008, 0.04, 0x3d3a44, { x: -0.09, y: y + 0.05, z: 0.13 }); for (let k = 0; k < 6; k++) m.body.box(0.008, 0.05, 0.036, 0x8e929c, { x: -0.33 + k * 0.096, y, z: 0.13 });
    for (const s of [-1, 1]) m.body.box(0.5, 0.006, 0.004, 0xb9bcc4, { x: -0.09, y: y + 0.056, z: 0.13 + s * 0.02 });
    m.body.box(0.12, 0.1, 0.08, 0xe8ecf2, { x: -0.28, y, z: 0.13 }); m.win.box(0.07, 0.03, 0.006, 0xd8f4ff, { x: -0.28, y: y + 0.06, z: 0.171 });     // sérigraphie
    m.body.box(0.14, 0.09, 0.08, 0xd4d8de, { x: 0.09, y, z: 0.13 }); m.win.box(0.09, 0.02, 0.006, 0xffb060, { x: 0.09, y: y + 0.06, z: 0.171 });       // four de refusion, hublot rougeoyant
    m.body.cyl(0.012, 0.012, 0.21, 6, 0xb9bcc4, { x: 0.09, y: y + 0.09, z: 0.1 });
    m.emitters.push({ x: 0.09, y: y + 0.31, z: 0.1, type: 'exhaust', rate: 2 }, { x: 0.4, y: y + 0.3, z: -0.44, type: 'smoke', rate: 1.2 });
    m.height = 0.4; return m;
  },
  labo(rng) { // laboratoire : verrière, ailes, panneaux sur le toit
    const m = M(); const y = plot(m);
    m.body.box(0.62, 0.22, 0.3, PAL.white, { y, z: -0.18 });
    m.roofs.push({ x: -0.28, y: y + 0.3, z: 0.2, w: 0.26, d: 0.26, ry: 0, small: true });
    m.body.box(0.26, 0.3, 0.26, 0xeef2f6, { x: -0.28, y, z: 0.2 });
    m.body.cyl(0.2, 0.2, 0.2, 6, 0xa8e2ee, { x: 0.2, y, z: 0.25 });
    m.body.cone(0.2, 0.12, 6, 0xd6f2f8, { x: 0.2, y: y + 0.2, z: 0.25 });
    m.win.cyl(0.16, 0.16, 0.16, 6, 0x9ff0ff, { x: 0.2, y: y + 0.02, z: 0.25 });
    for (let k = 0; k < 4; k++) m.body.box(0.12, 0.012, 0.2, PAL.panel, { x: -0.22 + k * 0.15, y: y + 0.235, z: -0.18, rz: 0.15 });
    m.body.cyl(0.008, 0.01, 0.35, 4, PAL.grey, { x: -0.28, y: y + 0.3, z: 0.2 });
    m.neon.box(0.025, 0.025, 0.025, 0x6ff0ff, { x: -0.28, y: y + 0.66, z: 0.2 });
    windows(m, 0.62, 0.22, 0.3, y, 6, 2, { z: -0.18 });
    windows(m, 0.26, 0.3, 0.26, y, 2, 3, { x: -0.28, z: 0.2 });
    m.height = 0.7; return m;
  },
  gratteciel(rng) { // centre d'affaires dense : tours serrées de hauteurs variées
    const m = M(); const y = plot(m);
    const spots = [[0, 0, 0.24, 2.6], [0.33, 0.12, 0.18, 1.7], [-0.32, 0.16, 0.2, 2.0], [0.08, 0.4, 0.16, 1.3], [-0.1, -0.36, 0.2, 1.9], [0.34, -0.26, 0.15, 1.1], [-0.38, -0.22, 0.14, 1.2]];
    for (const [x, z, w, h0] of spots) {
      gratte(m, x, z, y, w, h0, rng);
    }
    m.height = 3.0; return m;
  },
});

const DETAILS = {
  maisons(m, rng) {
    const y = 0.035;
    lamp(m, 0.62, -0.06, y); lamp(m, -0.6, 0.02, y);
    car(m, 0.26, 0.6, y, 0.4, rng); if (rng() < 0.6) car(m, -0.42, -0.58, y, -0.9, rng);
    treeS(m, -0.62, 0.34, y, rng); treeS(m, 0.6, 0.4, y, rng); if (rng() < 0.5) treeS(m, -0.15, -0.66, y, rng);
    hedge(m, -0.5, 0.48, -0.2, 0.66, y); hedge(m, 0.45, -0.52, 0.66, -0.2, y);
    m.body.box(0.5, 0.003, 0.05, 0xcfc8bc, { x: 0.1, y: y + 0.001, z: 0.2, ry: 0.3 });          // allée
  },
  immeubles(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    parking(m, 0.42, -0.42, y, 0.5, 3); car(m, 0.38, -0.44, y, 0.5, rng); car(m, 0.5, -0.36, y, 0.5, rng);
    lamp(m, -0.6, 0.3, y); lamp(m, 0.6, 0.35, y); treeS(m, -0.55, -0.45, y, rng); treeS(m, 0.32, 0.62, y, rng);
  },
  tours(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    const top = m.roofs.reduce((a, b) => (b.y > a.y ? b : a), m.roofs[0]);
    if (top) { m.body.cyl(0.07, 0.07, 0.006, 12, 0x5a5664, { x: top.x, y: top.y, z: top.z }); m.neon.hexRing(0.07, 0.064, top.y + 0.007, 0xffd25a, { x: top.x, z: top.z }); }
    lamp(m, 0.62, 0.1, y); lamp(m, -0.62, -0.1, y); treeS(m, 0.05, 0.66, y, rng); treeS(m, -0.1, -0.66, y, rng);
  },
  gratteciel(m, rng) { for (const rf of m.roofs) roofProps(m, rf, rng); },
  labo(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    parking(m, 0.45, 0.55, y, -0.5, 2); car(m, 0.42, 0.55, y, -0.5, rng); lamp(m, -0.6, -0.45, y); lamp(m, 0.62, -0.4, y);
  },
  centrale(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    // Conduites entre tours et salle des machines, passerelle et échelles
    m.body.pipe([[-0.3, y + 0.18, -0.22], [-0.05, y + 0.18, 0.02], [0.05, y + 0.18, 0.12]], 0.018, 0xc9c3b8);
    m.body.pipe([[0.12, y + 0.14, -0.36], [0.12, y + 0.14, 0.12]], 0.016, PAL.orange);
    for (const [x, z] of [[-0.3, -0.22], [0.12, -0.36]]) { railing(m.body, x, y + 0.91, z, 0.21, DARKM, 16, 0.03); ladder(m.body, x + 0.26, z, y, y + 0.3, Math.PI / 2); }
    ladder(m.body, 0.38, 0.385, y, y + 0.72, 0);
    // Transformateurs avec isolateurs
    for (let k = 0; k < 3; k++) { const x = -0.5 + k * 0.1, z = 0.12; m.body.box(0.06, 0.06, 0.07, 0x6a6e78, { x, y, z }); for (let i = 0; i < 3; i++) m.body.cyl(0.006, 0.006, 0.04, 5, 0xe8e2d6, { x: x - 0.02 + i * 0.02, y: y + 0.06, z }); }
    fenceHex(m.body, 0.8, y, 0xb8bcc6, 2, 0.05);
  },
  eolienne(m, rng) {
    m.body.box(0.04, 0.05, 0.004, 0x8a8f99, { y: 0.05, z: 0.045 });                        // porte
    m.body.box(0.08, 0.06, 0.06, 0xd4d8de, { x: 0.16, z: 0.05 });                            // transformateur
    m.body.box(0.09, 0.006, 0.07, 0x8a8f99, { x: 0.16, y: 0.06, z: 0.05 });
  },
  solaire(m, rng) {
    const y = 0.035;
    if (m.grassField) { m.body.box(0.08, 0.07, 0.05, 0xd4d8de, { x: 0.68, y: 0, z: 0.1 }); m.neon.box(0.012, 0.012, 0.004, 0x5aff8a, { x: 0.68, y: 0.055, z: 0.126 }); return; }
    // Quadrillage des cellules
    const spots = [[0, 0], [0.42, 0.24], [-0.42, 0.24], [0, -0.48], [0.42, -0.24], [-0.42, -0.24], [0, 0.48]];
    for (const [x, z] of spots) for (let k = -2; k <= 2; k++) {
      m.body.box(0.36, 0.004, 0.006, 0x1a2a6a, { x, y: y + 0.13 + k * 0.012, z: z + k * 0.07, rx: -0.18 });
      m.body.box(0.006, 0.004, 0.36, 0x1a2a6a, { x: x + k * 0.07, y: y + 0.13, z, rx: -0.18 });
    }
    m.body.box(0.08, 0.07, 0.05, 0xd4d8de, { x: 0.68, y, z: 0 }); m.neon.box(0.012, 0.012, 0.004, 0x5aff8a, { x: 0.68, y: y + 0.055, z: 0.026 });
    fenceHex(m.body, 0.82, y, 0xb8bcc6, 0, 0.04);
  },
  reacteur(m, rng) {
    const y = 0.035;
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; m.body.box(0.05, 0.12, 0.05, 0xf3e6ea, { x: Math.cos(a) * 0.44, y, z: Math.sin(a) * 0.44 }); m.body.box(0.054, 0.012, 0.054, 0xd6496a, { x: Math.cos(a) * 0.44, y: y + 0.1, z: Math.sin(a) * 0.44 }); }
    railing(m.body, 0, y + 0.22, 0, 0.32, 0xf3e6ea, 18, 0.03);
    m.body.pipe([[0.38, y + 0.05, 0.38], [0.3, y + 0.05, 0.2], [0.3, y + 0.12, 0.2]], 0.014, PAL.steel);
    lamp(m, -0.6, 0.3, y); lamp(m, 0.6, -0.35, y);
  },
  geothermie(m, rng) {
    const y = 0.035;
    for (const x of [-0.25, 0.25]) { ladder(m.body, x + 0.13, -0.3, y, y + 0.45, Math.PI / 2); railing(m.body, x, y + 0.45, -0.3, 0.12, DARKM, 10, 0.025); }
    m.body.pipe([[-0.25, y + 0.15, -0.3], [-0.25, y + 0.15, 0.04], [0.0, y + 0.15, 0.04], [0.0, y + 0.2, 0.04]], 0.02, 0xc9c3b8);
    m.body.pipe([[0.25, y + 0.1, -0.3], [0.25, y + 0.1, 0.04]], 0.02, PAL.orange);
    for (let k = 0; k < 3; k++) m.body.cyl(0.02, 0.02, 0.015, 6, 0xd8433a, { x: -0.25, y: y + 0.13 + k * 0.0, z: -0.18 + k * 0.08 });
    lamp(m, 0.6, 0.4, y);
  },
  raffinerie(m, rng) {
    const y = 0.035;
    for (const [x, z, h] of [[-0.35, -0.2, 0.9], [-0.15, -0.35, 1.1], [0.05, -0.2, 0.75]]) {
      for (const f of [0.35, 0.7]) railing(m.body, x, y + h * f, z, 0.11, PAL.orange, 10, 0.025);
      ladder(m.body, x + 0.085, z, y, y + h * 0.95, Math.PI / 2, PAL.orange);
    }
    m.body.truss([-0.45, y + 0.3, 0.12], [0.45, y + 0.3, 0.12], 0.07, DARKM, 0.005);         // rack à tuyaux
    for (const [dz, c] of [[-0.02, 0xc9c3b8], [0.02, PAL.yellow], [0.0, PAL.teal]]) m.body.seg([-0.45, y + 0.345, 0.12 + dz], [0.45, y + 0.345, 0.12 + dz], 0.011, c, 6);
    for (const [x, z] of [[0.3, 0.3], [-0.05, 0.38], [0.35, -0.12]]) { ladder(m.body, x + 0.14, z, y, y + 0.16, Math.PI / 2); railing(m.body, x, y + 0.16, z, 0.13, DARKM, 12, 0.02); }
    fenceHex(m.body, 0.82, y, 0xb8bcc6, 3, 0.05);
  },
  usine(m, rng) {
    const y = 0.035;
    for (let k = 0; k < 3; k++) { m.body.cyl(0.018, 0.018, 0.04, 6, METAL, { x: -0.2 + k * 0.15, y: y + 0.3, z: 0.18 }); m.body.cyl(0.026, 0.018, 0.012, 6, DARKM, { x: -0.2 + k * 0.15, y: y + 0.34, z: 0.18 }); }
    m.body.pipe([[-0.35, y + 0.18, -0.35], [-0.35, y + 0.18, -0.18], [-0.2, y + 0.18, -0.18]], 0.015, 0xc9c3b8);
    m.body.pipe([[-0.12, y + 0.12, -0.35], [-0.12, y + 0.12, -0.17]], 0.015, PAL.orange);
    ladder(m.body, 0.35, -0.258, y, y + 0.8, 0);
    for (let k = 0; k < 4; k++) crate(m, 0.18 + (k % 2) * 0.06, 0.38 + Math.floor(k / 2) * 0.06, y, 1, 0.2);
    barrels(m, 0.42, 0.32, y, rng);
    // Camion au quai
    m.body.box(0.08, 0.07, 0.16, 0xf2f0ea, { x: -0.12, y: y + 0.015, z: 0.42 }); m.body.box(0.08, 0.05, 0.06, 0xd8433a, { x: -0.12, y: y + 0.015, z: 0.54 });
    lamp(m, 0.6, 0.0, y); lamp(m, -0.6, 0.1, y);
  },
  mine(m, rng) {
    const y = 0.035, B = m.body;
    for (const sx of [-1, 1]) { const o = rot(sx * 0.06, 0.045, -0.78); B.box(0.014, 0.11, 0.014, WOOD, { x: -0.17 + o.x, y, z: -0.17 + o.z }); } // cadre de la galerie
    { const o = rot(0, 0.045, -0.78); B.box(0.15, 0.016, 0.016, WOOD, { x: -0.17 + o.x, y: y + 0.105, z: -0.17 + o.z, ry: -0.78 }); m.win.box(0.02, 0.012, 0.012, LIGHT, { x: -0.17 + o.x, y: y + 0.088, z: -0.17 + o.z }); }
    // Voie : deux rails et leurs traverses, de la galerie à la trémie ; deux wagonnets chargés
    const A = [-0.12, -0.12], Z = [0.2, 0.2], L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), ux = (Z[0] - A[0]) / L, uz = (Z[1] - A[1]) / L;
    for (const s of [-1, 1]) B.seg([A[0] - uz * s * 0.022, y + 0.006, A[1] + ux * s * 0.022], [Z[0] - uz * s * 0.022, y + 0.006, Z[1] + ux * s * 0.022], 0.004, METAL);
    for (let k = 0; k <= 8; k++) B.box(0.07, 0.004, 0.012, 0x6a4a30, { x: A[0] + ux * L * k / 8, y, z: A[1] + uz * L * k / 8, ry: Math.PI / 4 });
    for (const t of [0.3, 0.55]) { const x = A[0] + ux * L * t, z = A[1] + uz * L * t; B.box(0.05, 0.03, 0.07, 0x3d3a44, { x, y: y + 0.012, z, ry: -Math.PI / 4 }); B.box(0.04, 0.016, 0.06, 0xf0a8d0, { x, y: y + 0.04, z, ry: -Math.PI / 4 }); }
    // Chevalement en treillis, molette, câble
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.seg([0.12 + dx * 0.07, y, -0.42 + dz * 0.07], [0.12, y + 0.55, -0.42], 0.006, DARKM);
    B.truss([0.12, y + 0.05, -0.42], [0.12, y + 0.5, -0.42], 0.08, DARKM, 0.004); B.cyl(0.07, 0.07, 0.012, 12, PAL.red, { x: 0.12, y: y + 0.56, z: -0.42, rx: Math.PI / 2 });
    B.seg([0.12, y + 0.6, -0.42], [-0.2, y + 0.22, -0.3], 0.002, DARKM);
    // Trémie sur pieds, convoyeur vers l'atelier
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.seg([0.22 + dx * 0.05, y, 0.22 + dz * 0.05], [0.22 + dx * 0.05, y + 0.14, 0.22 + dz * 0.05], 0.005, METAL);
    B.cyl(0.075, 0.03, 0.09, 8, 0xb8bcc6, { x: 0.22, y: y + 0.1, z: 0.22 }); B.cyl(0.078, 0.078, 0.012, 8, PAL.orange, { x: 0.22, y: y + 0.185, z: 0.22 });
    B.truss([0.24, y + 0.05, 0.24], [0.4, y + 0.19, 0.3], 0.04, PAL.yellow, 0.003); B.seg([0.24, y + 0.07, 0.24], [0.4, y + 0.21, 0.3], 0.01, DARKM);
    for (const rf of m.roofs) roofProps(m, rf, rng);
  },
  serre(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    for (const [x, z] of [[0.46, 0.1], [0.57, 0.19]]) { m.body.cyl(0.05, 0.05, 0.12, 10, 0x6f9be8, { x, y, z }); m.body.ball(0.05, 0x9dbcf2, { x, y: y + 0.12, z, sy: 0.4 }); m.body.cyl(0.052, 0.052, 0.012, 10, 0xd6dbe6, { x, y: y + 0.08, z }); } // cuves d'eau
    m.body.pipe([[0.46, y + 0.03, 0.1], [0.3, y + 0.03, 0.1], [0.3, y + 0.03, 0.16], [0.235, y + 0.03, 0.16]], 0.008, PAL.steel);
    m.body.pipe([[0.5, y + 0.03, -0.1], [0.3, y + 0.03, -0.1], [0.3, y + 0.03, -0.2], [0.235, y + 0.03, -0.2]], 0.008, PAL.orange);
    barrels(m, -0.55, 0.42, y, rng); crate(m, -0.6, -0.05, y); crate(m, -0.6, 0.02, y, 0.8, 0.3);
  },
  ferme(m, rng) {
    const y = 0.035;
    m.body.seg([-0.16, y, 0.236], [-0.04, y + 0.14, 0.236], 0.004, 0xffffff); m.body.seg([-0.04, y, 0.236], [-0.16, y + 0.14, 0.236], 0.004, 0xffffff); // croix de porte de grange
    for (let k = 0; k < 4; k++) m.body.cyl(0.035, 0.035, 0.06, 8, 0xe2c25a, { x: 0.35 + (k % 2) * 0.08, y: y + 0.035, z: 0.15 + Math.floor(k / 2) * 0.08, rz: Math.PI / 2 }); // bottes de foin
    m.body.box(0.07, 0.05, 0.1, 0xd8433a, { x: -0.45, y: y + 0.02, z: -0.3 }); m.body.box(0.06, 0.05, 0.04, 0x3a3f55, { x: -0.45, y: y + 0.07, z: -0.33 }); // tracteur
    for (const [x, z] of [[-0.48, -0.25], [-0.48, -0.36], [-0.42, -0.25], [-0.42, -0.36]]) m.body.cyl(0.022, 0.022, 0.016, 8, DARKM, { x, y: y + 0.022, z, rz: Math.PI / 2 });
    fenceHex(m.body, 0.82, y, 0xd8c8a8, 1, 0.045);
  },
  champ(m) { fenceHex(m.body, 0.85, 0.015, 0xb89a6a, 4, 0.04); },
  verger(m) { fenceHex(m.body, 0.85, 0.01, 0xb89a6a, 1, 0.04); },
  port(m, rng) {
    const y = 0.035, B = m.body;
    // Portiques de quai : quatre jambes contreventées, chevalet, salle des machines, flèche en treillis au-dessus de l'eau (l'une relevée)
    [[-0.3, 0x2f5fc8, 0], [0.3, 0xd8433a, 0.55]].forEach(([x, c, up]) => {
      const H = 0.62, zA = 0.4, zB = 0.66, w = 0.13;
      for (const sx of [-1, 1]) {
        for (const z of [zA, zB]) B.box(0.03, H, 0.03, c, { x: x + sx * w, y, z });
        B.seg([x + sx * w, y + 0.02, zA], [x + sx * w, y + H * 0.5, zB], 0.006, c); B.seg([x + sx * w, y + 0.02, zB], [x + sx * w, y + H * 0.5, zA], 0.006, c);
        B.box(0.022, 0.022, zB - zA, c, { x: x + sx * w, y: y + H * 0.5, z: (zA + zB) / 2 });
        B.box(0.05, 0.02, 0.07, 0x2a2730, { x: x + sx * w, y, z: zA }); B.box(0.05, 0.02, 0.07, 0x2a2730, { x: x + sx * w, y, z: zB }); // bogies
        B.seg([x + sx * w, y + H, zB], [x, y + H + 0.3, zB - 0.04], 0.008, c);                                   // chevalet
      }
      for (const z of [zA, zB]) B.box(2 * w + 0.03, 0.03, 0.03, c, { x, y: y + H - 0.03, z });
      B.box(0.16, 0.09, 0.2, PAL.white, { x, y: y + H, z: zA - 0.04 }); B.box(0.17, 0.012, 0.21, c, { x, y: y + H + 0.09, z: zA - 0.04 }); // salle des machines
      m.win.box(0.1, 0.03, 0.006, LIGHT, { x, y: y + H + 0.03, z: zA + 0.062 });
      const p0 = [x, y + H + 0.02, zB], tip = [x, y + H + 0.02 + Math.sin(up) * 0.6, zB + Math.cos(up) * 0.6], top = [x, y + H + 0.3, zB - 0.04];
      B.truss([x, y + H + 0.02, zA - 0.16], p0, 0.08, PAL.yellow, 0.005); B.truss(p0, tip, 0.08, PAL.yellow, 0.005);          // flèche
      B.seg(top, tip, 0.003, DARKM); B.seg(top, [(p0[0] + tip[0]) / 2, (p0[1] + tip[1]) / 2, (p0[2] + tip[2]) / 2], 0.003, DARKM); B.seg(top, [x, y + H + 0.03, zA - 0.14], 0.003, DARKM); // haubans
      m.neon.box(0.02, 0.02, 0.02, 0xff3b3b, { x, y: y + H + 0.3, z: zB - 0.04 });
      if (!up) {                                                                                                  // chariot, palonnier, conteneur suspendu
        B.box(0.07, 0.035, 0.07, PAL.white, { x, y: y + H - 0.02, z: 0.98 });
        for (const sx of [-1, 1]) B.seg([x + sx * 0.03, y + H - 0.02, 0.98], [x + sx * 0.05, y + 0.36, 0.98], 0.002, DARKM);
        B.box(0.13, 0.012, 0.05, PAL.yellow, { x, y: y + 0.35, z: 0.98 }); B.box(0.15, 0.066, 0.07, 0x3fa86b, { x, y: y + 0.284, z: 0.98, ry: Math.PI / 2 });
      }
    });
    // Portique de parc : enjambe les piles de conteneurs
    for (const sx of [-1, 1]) {
      for (const z of [-0.2, -0.06]) B.box(0.025, 0.4, 0.025, PAL.yellow, { x: sx * 0.56, y, z });
      B.box(0.03, 0.025, 0.2, PAL.yellow, { x: sx * 0.56, y: y + 0.4, z: -0.13 }); B.box(0.045, 0.025, 0.22, 0x2a2730, { x: sx * 0.56, y, z: -0.13 });
    }
    B.truss([-0.6, y + 0.44, -0.13], [0.6, y + 0.44, -0.13], 0.09, PAL.yellow, 0.005);
    B.box(0.08, 0.05, 0.1, PAL.white, { x: 0.12, y: y + 0.37, z: -0.13 }); m.win.box(0.06, 0.02, 0.006, LIGHT, { x: 0.12, y: y + 0.385, z: -0.078 });
    for (const sx of [-1, 1]) B.seg([0.12 + sx * 0.03, y + 0.37, -0.13], [0.12 + sx * 0.04, y + 0.3, -0.13], 0.002, DARKM);
    B.box(0.13, 0.01, 0.05, PAL.orange, { x: 0.12, y: y + 0.295, z: -0.13 });
    // Capitainerie blanche en gradins, hangar sombre
    [[0.22, 0.12, 0], [0.16, 0.1, 0.12], [0.1, 0.08, 0.22]].forEach(([w, h, yy]) => { B.box(w, h, w * 0.8, PAL.white, { x: 0.52, y: y + yy, z: -0.52 }); m.win.box(w * 0.8, 0.025, 0.006, LIGHT, { x: 0.52, y: y + yy + h * 0.5, z: -0.52 + w * 0.4 + 0.003 }); });
    B.cyl(0.004, 0.006, 0.16, 4, METAL, { x: 0.52, y: y + 0.3, z: -0.52 }); m.neon.box(0.02, 0.02, 0.02, 0xff3b3b, { x: 0.52, y: y + 0.46, z: -0.52 });
    B.box(0.3, 0.12, 0.18, 0x4e4a58, { x: -0.48, y, z: -0.54 }); B.roof(0.32, 0.2, 0.05, 0x6a6674, { x: -0.48, y: y + 0.12, z: -0.54 });
    B.box(0.08, 0.08, 0.006, 0xb8bcc6, { x: -0.48, y, z: -0.447 });
    for (let k = 0; k < 6; k++) B.cyl(0.012, 0.014, 0.025, 6, DARKM, { x: -0.45 + k * 0.18, y: 0.04, z: 0.8 });            // bittes d'amarrage
    for (const x of [-0.56, 0.56]) { B.cyl(0.008, 0.01, 0.55, 4, 0xe8e4ec, { x, y, z: 0.28 }); m.win.box(0.06, 0.012, 0.06, LIGHT, { x, y: y + 0.55, z: 0.28 }); } // mâts d'éclairage
  },
  phare(m, rng) {
    railing(m.body, 0, 0.99, 0, 0.12, DARKM, 14, 0.035);
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; m.body.seg([Math.cos(a) * 0.07, 0.99, Math.sin(a) * 0.07], [Math.cos(a) * 0.07, 1.09, Math.sin(a) * 0.07], 0.004, DARKM); }
    m.body.box(0.04, 0.07, 0.01, 0x7a4a2e, { y: 0.06, z: 0.118 });
    for (const yy of [0.3, 0.55, 0.78]) m.win.box(0.02, 0.03, 0.01, LIGHT, { y: yy, z: 0.11 - yy * 0.035 });
  },
  dome(m, rng) {
    const y = 0.035;
    for (let k = 0; k < 8; k++) {                                                            // nervures
      const a = k * Math.PI / 4, pts = [];
      for (let i = 0; i <= 6; i++) { const t = i / 6 * Math.PI / 2; pts.push([Math.cos(a) * Math.cos(t) * 0.6, y - 0.12 + Math.sin(t) * 0.51 + 0.12 * Math.cos(t) * 0, Math.sin(a) * Math.cos(t) * 0.6]); }
      for (let i = 0; i < 6; i++) if (pts[i][1] > y) m.body.seg(pts[i], pts[i + 1], 0.006, 0xf4f4f4);
    }
    m.body.box(0.16, 0.12, 0.2, PAL.white, { y, z: 0.62 }); m.win.box(0.1, 0.07, 0.01, 0x9ff0ff, { y: y + 0.01, z: 0.72 });   // sas d'entrée
    m.body.cyl(0.08, 0.08, 0.12, 10, PAL.white, { x: -0.6, y, z: -0.25 }); m.body.cyl(0.08, 0.08, 0.12, 10, PAL.white, { x: 0.6, y, z: -0.25 });
    lamp(m, 0.55, 0.45, y); lamp(m, -0.55, 0.45, y);
  },
  antennes(m, rng) {
    const y = 0.035;
    for (const [x, z, s] of [[-0.3, -0.15, 1], [0.32, 0.05, 0.85], [-0.02, 0.42, 0.7]]) {
      // Cornet focal tenu par 3 haubans + structure arrière
      const c = [x, y + 0.2 * s + 0.12 * s, z];
      for (let k = 0; k < 3; k++) { const a = k * 2.1; m.body.seg([x + Math.cos(a) * 0.2 * s, y + 0.2 * s + 0.08 * s, z + Math.sin(a) * 0.2 * s], [c[0], c[1] + 0.12 * s, c[2]], 0.003, 0xd8dce4); }
      m.body.cyl(0.02 * s, 0.012 * s, 0.05 * s, 6, 0xe8ecf2, { x: c[0], y: c[1] + 0.1 * s, z: c[2] });
      m.body.truss([x, y + 0.02, z], [x, y + 0.2 * s, z], 0.07 * s, 0xb8bcc6, 0.004);
    }
    m.body.box(0.2, 0.12, 0.14, PAL.white, { x: 0.4, y, z: 0.45 }); m.win.box(0.12, 0.04, 0.01, LIGHT, { x: 0.4, y: y + 0.05, z: 0.52 });
    lamp(m, -0.62, 0.2, y);
  },
  meteo(m, rng) {
    const y = 0.035;
    for (const [x, z] of [[0.38, 0.32], [0.48, 0.32], [0.38, 0.42], [0.48, 0.42]]) m.body.seg([x, y, z], [x, y + 0.09, z], 0.004, PAL.white);
    m.body.box(0.12, 0.08, 0.12, PAL.white, { x: 0.43, y: y + 0.09, z: 0.37 });              // abri météo
    for (let k = 0; k < 4; k++) m.body.box(0.122, 0.004, 0.006, 0xd0d4dc, { x: 0.43, y: y + 0.1 + k * 0.018, z: 0.432 });
    m.body.cyl(0.015, 0.015, 0.08, 8, METAL, { x: -0.5, y, z: -0.3 });                        // pluviomètre
    for (const a of [0.5, 2.6, 4.7]) m.body.seg([0.3 + Math.cos(a) * 0.3, y, -0.1 + Math.sin(a) * 0.3], [0.3, y + 0.6, -0.1], 0.0015, 0xc0c4cc); // haubans
    m.body.box(0.1, 0.006, 0.07, PAL.panel, { x: -0.2, y: y + 0.29, z: 0.1, rx: 0.4 });
  },
  fusee(m, rng) {
    const y = 0.035 + 0.08;
    // Vraie tour en treillis + bras de service + château d'eau + paratonnerres
    // Tour ombilicale en treillis gris (à gauche) + bras orange courbé vers le haut de la fusée
    m.body.truss([-0.2, y, 0.34], [-0.2, y + 2.2, 0.34], 0.16, 0x8a8f99, 0.006);
    m.body.box(0.2, 0.05, 0.2, 0x6a6e78, { x: -0.2, y: y + 2.2, z: 0.34 });
    m.neon.box(0.025, 0.025, 0.025, 0xff3b3b, { x: -0.2, y: y + 2.27, z: 0.34 });
    const arm = []; for (let k = 0; k <= 8; k++) { const t = k / 8; arm.push([-0.2 + 0.18 * t, y + 2.05 - Math.sin(t * Math.PI) * 0.12 - t * 0.12, 0.34 - 0.3 * t]); }
    m.body.pipe(arm, 0.014, 0xc8783a);
    for (const h of [0.8, 1.4]) m.body.truss([-0.2, y + h, 0.26], [-0.08, y + h, 0.1], 0.04, 0x8a8f99, 0.003);
    // Tour de service sombre et massive (à droite)
    m.body.box(0.22, 2.0, 0.24, 0x4a4654, { x: -0.22, y, z: -0.36 });
    for (let k = 1; k < 9; k++) m.body.box(0.234, 0.012, 0.254, 0x5e5a68, { x: -0.22, y: y + k * 0.22, z: -0.36 });
    for (let k = 1; k < 9; k++) m.win.box(0.02, 0.05, 0.12, 0xfff0c0, { x: -0.105, y: y + k * 0.22 - 0.1, z: -0.36 });
    m.body.box(0.06, 0.25, 0.06, 0x4a4654, { x: -0.22, y: y + 2.0, z: -0.36 });
    m.body.truss([-0.11, y + 1.2, -0.3], [-0.06, y + 1.2, -0.12], 0.04, 0x5e5a68, 0.003);
    m.body.box(0.12, 0.012, 0.6, 0x2a2730, { x: 0.12, y: y - 0.074, z: 0 });                  // tranchée des flammes
    for (const [x, z] of [[0.62, -0.1], [0.68, 0.05], [0.56, 0.05]]) m.body.seg([x, y - 0.08, z], [0.62, y + 0.35, 0.0], 0.006, 0x8a8f99);
    m.body.cyl(0.07, 0.07, 0.1, 10, 0xe8ecf2, { x: 0.62, y: y + 0.35, z: 0 }); m.body.cone(0.075, 0.04, 10, 0xd8433a, { x: 0.62, y: y + 0.45, z: 0 });
    for (const [x, z] of [[-0.6, 0.45], [0.3, -0.55]]) { m.body.seg([x, y - 0.08, z], [x, y + 1.6, z], 0.006, 0xd8dce4); m.neon.box(0.025, 0.025, 0.025, 0xff3b3b, { x, y: y + 1.62, z }); }
  },
  chimie(m, rng) {
    const y = 0.035;
    for (const [x, z, h] of [[0.25, -0.25, 0.95], [0.4, 0.0, 0.7]]) ladder(m.body, x + 0.065, z, y, y + h * 0.95, Math.PI / 2, PAL.teal);
    m.body.truss([-0.45, y + 0.36, 0.15], [0.45, y + 0.36, 0.15], 0.06, DARKM, 0.004);
    for (const [dz, c] of [[-0.015, PAL.teal], [0.015, PAL.orange]]) m.body.seg([-0.45, y + 0.4, 0.15 + dz], [0.45, y + 0.4, 0.15 + dz], 0.01, c, 6);
    barrels(m, -0.55, 0.4, y, rng); lamp(m, 0.62, 0.35, y);
  },
  composants(m, rng) {
    const y = 0.035, R = y + 0.274, GAINE = 0xdfe3e8;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    for (let k = 0; k < 5; k++) m.body.box(0.005, 0.044, 0.41, 0xf4f4f4, { x: -0.3 + k * 0.1, y: y + 0.093, z: -0.12 });        // meneaux du bandeau
    for (let k = 0; k < 3; k++) m.body.box(0.61, 0.044, 0.005, 0xf4f4f4, { x: -0.1, y: y + 0.093, z: -0.22 + k * 0.1 });
    // Centrale de traitement d'air sur le toit : deux caissons à ventilateurs, gaines, collecteur, évents
    for (const cx of [-0.25, 0.05]) {
      m.body.box(0.22, 0.06, 0.1, 0xc8ccd4, { x: cx, y: R, z: -0.22 }); m.body.box(0.004, 0.04, 0.08, DARKM, { x: cx - 0.111, y: R + 0.01, z: -0.22 });
      for (const s of [-1, 1]) m.body.cyl(0.032, 0.036, 0.016, 10, DARKM, { x: cx + s * 0.055, y: R + 0.06, z: -0.22 });
      m.body.box(0.035, 0.035, 0.2, GAINE, { x: cx, y: R, z: -0.07 }); for (let k = 0; k < 3; k++) m.body.box(0.04, 0.04, 0.005, METAL, { x: cx, y: R, z: -0.14 + k * 0.06 });
    }
    m.body.box(0.42, 0.03, 0.035, GAINE, { x: -0.1, y: R, z: 0.03 });
    for (let k = 0; k < 3; k++) { m.body.cyl(0.012, 0.014, 0.1, 6, PAL.steel, { x: 0.15, y: R, z: -0.08 + k * 0.04 }); m.body.cyl(0.018, 0.012, 0.01, 6, DARKM, { x: 0.15, y: R + 0.1, z: -0.08 + k * 0.04 }); }
    // Cour des gaz : rack de tuyauteries inox, piquages vers la salle, cadres de bouteilles, évaporateurs à ailettes
    m.body.truss([-0.45, y + 0.17, -0.32], [-0.45, y + 0.17, 0.24], 0.05, DARKM, 0.004);
    for (const z of [-0.3, -0.04, 0.22]) m.body.seg([-0.45, y, z], [-0.45, y + 0.15, z], 0.006, DARKM);
    for (const [dx, c] of [[-0.015, 0xd8dce4], [0, 0x3a6fd8], [0.015, 0x3fa86b]]) m.body.seg([-0.45 + dx, y + 0.203, -0.32], [-0.45 + dx, y + 0.203, 0.24], 0.006, c, 6);
    for (const [z, h] of [[-0.27, 0.3], [-0.13, 0.26]]) m.body.pipe([[-0.55, y + h, z], [-0.45, y + h, z], [-0.45, y + 0.21, z]], 0.007, 0xd8dce4);
    for (const z of [-0.2, -0.06, 0.04]) m.body.seg([-0.45, y + 0.203, z], [-0.4, y + 0.203, z], 0.006, 0xd8dce4, 6);
    for (let k = 0; k < 8; k++) { const x = -0.6 + (k % 4) * 0.03, z = 0.02 + (k >> 2) * 0.03; m.body.cyl(0.012, 0.012, 0.08, 6, [0xd8433a, 0xf2b033, 0x3a6fd8, 0xe8ecf2][k % 4], { x, y, z }); m.body.cyl(0.005, 0.005, 0.012, 4, METAL, { x, y: y + 0.08, z }); }
    m.body.box(0.13, 0.006, 0.07, DARKM, { x: -0.555, y: y + 0.05, z: 0.035 });
    for (let k = 0; k < 5; k++) m.body.box(0.004, 0.13, 0.07, 0xcfd6de, { x: -0.6 + k * 0.02, y: y + 0.02, z: 0.2 });
    for (const yy of [0.02, 0.15]) m.body.box(0.1, 0.008, 0.012, METAL, { x: -0.56, y: y + yy, z: 0.2 });
    m.emitters.push({ x: -0.56, y: y + 0.08, z: 0.2, type: 'exhaust', rate: 1 });                 // brouillard froid des évaporateurs
    // Épurateur : gaine venue de la salle, échelle, plate-forme ; aéroréfrigérant : persiennes
    m.body.pipe([[0.2, y + 0.2, -0.26], [0.3, y + 0.2, -0.26], [0.33, y + 0.2, -0.33]], 0.018, 0xc4d4ca);
    ladder(m.body, 0.425, -0.38, y, y + 0.42, Math.PI / 2); railing(m.body, 0.36, y + 0.42, -0.38, 0.062, DARKM, 10, 0.025);
    for (let k = 0; k < 4; k++) m.body.box(0.204, 0.006, 0.244, 0x8e929c, { x: 0.42, y: y + 0.02 + k * 0.022, z: -0.1 });
    m.body.box(0.1, 0.11, 0.008, 0x8a8f99, { x: 0.08, y, z: 0.084 }); m.body.box(0.14, 0.008, 0.06, 0xd9dde4, { x: 0.08, y: y + 0.125, z: 0.11 });   // porte de quai, auvent
    parking(m, -0.3, 0.52, y, 0, 3); car(m, -0.38, 0.52, y, 0, rng); car(m, -0.22, 0.52, y, Math.PI, rng);
    fenceHex(m.body, 0.8, y, 0xb8bcc6, 1, 0.05);
  },
  cartes(m, rng) {
    const y = 0.035, VERT = 0x2e9a5c, CARTON = 0xc9a070;
    for (const rf of m.roofs) roofProps(m, rf, rng);
    // Auvent à lames au-dessus de la ligne (on voit les cartes entre les lames), portique de placement
    for (const x of [-0.35, 0.25]) { m.body.box(0.01, 0.17, 0.01, 0xf4f4f4, { x, y, z: 0.205 }); m.body.box(0.01, 0.008, 0.17, 0xf4f4f4, { x, y: y + 0.165, z: 0.125 }); }
    for (let k = 0; k < 5; k++) m.body.box(0.62, 0.004, 0.012, k % 2 ? 0xe2f6f0 : 0xf4f4f4, { x: -0.05, y: y + 0.173, z: 0.07 + k * 0.034, rx: 0.3 });
    for (const x of [-0.2, 0.0]) for (const z of [0.095, 0.165]) m.body.box(0.006, 0.105, 0.006, PAL.yellow, { x, y, z });
    for (const z of [0.095, 0.165]) m.body.box(0.206, 0.006, 0.006, PAL.yellow, { x: -0.1, y: y + 0.105, z });
    for (const [x, c] of [[-0.3, 0x5aff8a], [0.13, 0xffa040]]) { m.body.cyl(0.003, 0.003, 0.03, 4, METAL, { x, y: y + 0.1, z: 0.16 }); m.neon.box(0.008, 0.012, 0.008, c, { x, y: y + 0.13, z: 0.16 }); } // colonnes lumineuses des machines
    m.body.cyl(0.014, 0.018, 0.03, 8, DARKM, { x: 0.215, y, z: 0.13 });                                   // socle du bras de palettisation
    m.body.box(0.04, 0.03, 0.04, CARTON, { x: 0.215, y, z: 0.19 }); m.body.box(0.032, 0.002, 0.032, 0x3d3a44, { x: 0.215, y: y + 0.03, z: 0.19 });  // carton ouvert
    // Quai d'expédition (+x) : portes sectionnelles, quai, auvent, palettes de cartons, camion
    m.body.box(0.06, 0.02, 0.3, 0xcfc8bc, { x: 0.29, y, z: -0.19 }); m.body.box(0.1, 0.008, 0.32, VERT, { x: 0.31, y: y + 0.118, z: -0.19 });
    for (const z of [-0.26, -0.12]) { m.body.box(0.008, 0.09, 0.09, 0x8a8f99, { x: 0.262, y: y + 0.02, z }); for (let k = 1; k < 4; k++) m.body.box(0.01, 0.003, 0.09, 0x6a6f78, { x: 0.263, y: y + 0.02 + k * 0.022, z }); }
    for (const [x, z, n, film] of [[0.45, -0.32, 2, 0], [0.45, -0.22, 3, 1], [0.54, -0.26, 2, 0], [0.5, -0.06, 1, 0], [0.29, -0.06, 2, 1]]) {
      const y0 = x < 0.33 ? y + 0.02 : y; m.body.box(0.06, 0.008, 0.06, WOOD, { x, y: y0, z });
      for (let k = 0; k < n; k++) for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.026, 0.024, 0.026, film ? 0xdfe8ee : (k + dx + dz) % 4 ? CARTON : 0xb88e5e, { x: x + dx * 0.0135, y: y0 + 0.008 + k * 0.025, z: z + dz * 0.0135 });
    }
    m.body.box(0.08, 0.07, 0.16, 0xf2f0ea, { x: 0.45, y: y + 0.015, z: 0.3 }); m.body.box(0.08, 0.05, 0.06, VERT, { x: 0.45, y: y + 0.015, z: 0.42 });   // camion en chargement, hayon ouvert
    m.body.box(0.07, 0.06, 0.004, 0x2f3446, { x: 0.45, y: y + 0.02, z: 0.219 }); m.body.box(0.08, 0.012, 0.2, DARKM, { x: 0.45, y: y + 0.004, z: 0.33 });
    // Dépoussiéreur des fumées de brasage, derrière la halle
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.box(0.006, 0.1, 0.006, METAL, { x: 0.4 + dx * 0.03, y, z: -0.44 + dz * 0.03 });
    m.body.cyl(0.045, 0.045, 0.12, 10, 0xd4d8de, { x: 0.4, y: y + 0.1, z: -0.44 }); m.body.cyl(0.045, 0.012, 0.05, 10, 0xb9bcc4, { x: 0.4, y: y + 0.05, z: -0.44 }); m.body.cyl(0.014, 0.014, 0.08, 6, PAL.steel, { x: 0.4, y: y + 0.22, z: -0.44 });
    m.body.pipe([[0.24, y + 0.19, -0.3], [0.24, y + 0.19, -0.44], [0.36, y + 0.19, -0.44]], 0.014, 0xd4d8de);
    parking(m, -0.24, 0.52, y, 0, 4); car(m, -0.36, 0.52, y, 0, rng); car(m, -0.2, 0.52, y, 0, rng); if (rng() < 0.6) car(m, -0.12, 0.52, y, Math.PI, rng);
    hedge(m, -0.62, 0.1, -0.5, 0.42, y); lamp(m, 0.1, 0.62, y);
  },
};
for (const k of Object.keys(DETAILS)) {
  const base = MODELS[k];
  MODELS[k] = (rng = makeRng(k)) => { const m = base(rng); DETAILS[k](m, rng); return m; };
}

const PLUS = {
  maisons(m, rng) {
    const y = 0.035;
    bench(m, 0.05, 0.7, y, 0.2); planter(m, -0.55, -0.35, y, rng); m.body.box(0.02, 0.035, 0.014, PAL.red, { x: 0.55, y, z: -0.3 });                // boîte aux lettres
    for (let k = 0; k < 3; k++) { m.body.box(0.13, 0.008, 0.026, 0x7a5a3a, { x: 0.6, y, z: 0.04 + k * 0.036 }); m.body.box(0.12, 0.012, 0.012, 0x6c9c3a, { x: 0.6, y: y + 0.008, z: 0.04 + k * 0.036 }); } // potager
  },
  immeubles(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) {                                                                   // hall vitré, cage d'escalier éclairée
      const h = rf.y - y - 0.025, f = rot(0, rf.d / 2 + 0.004, rf.ry), c = rot(rf.w / 2 + 0.004, 0, rf.ry);
      m.win.box(rf.w * 0.24, 0.06, 0.008, 0xcfeaf2, { x: rf.x + f.x, y, z: rf.z + f.z, ry: rf.ry });
      m.win.box(0.008, h * 0.86, 0.03, LIGHT, { x: rf.x + c.x, y: y + 0.04, z: rf.z + c.z, ry: rf.ry });
    }
    bench(m, -0.1, -0.62, y); bikes(m, 0.02, 0.7, y); planter(m, -0.62, -0.1, y, rng);
  },
  tours(m, rng) {
    const y = 0.035;
    for (const rf of m.roofs) {                                                                   // hall vitré, auvent, lames verticales
      const w = rf.w / 0.8, h = (rf.y - y - 0.02) / 1.18;
      m.win.box(w + 0.01, 0.05, w + 0.01, 0xcfeaf2, { x: rf.x, y: y + 0.004, z: rf.z });
      m.body.box(w * 0.5, 0.008, 0.06, 0xe4e8ee, { x: rf.x, y: y + 0.058, z: rf.z + w / 2 + 0.03 });
      for (const sx of [-1, 1]) m.body.box(0.01, h, 0.03, 0xd6dae2, { x: rf.x + sx * (w / 2 + 0.005), y, z: rf.z });
    }
    planter(m, 0.66, -0.2, y, rng); planter(m, -0.66, 0.2, y, rng); bench(m, 0.3, 0.66, y, -0.4);
  },
  gratteciel(m, rng) { const y = 0.035; planter(m, 0.64, 0.3, y, rng); planter(m, -0.64, -0.3, y, rng); bench(m, 0.0, 0.74, y); lamp(m, 0.68, -0.2, y); lamp(m, -0.68, 0.25, y); bikes(m, -0.3, 0.7, y); },
  labo(m, rng) { const y = 0.035; bench(m, -0.3, 0.64, y); planter(m, 0.64, 0.1, y, rng); bikes(m, -0.66, 0.25, y); cabinet(m, 0.55, -0.5, y); },
  centrale(m, rng) {
    const y = 0.035;
    floodlight(m, -0.62, -0.5, y, 0.6); floodlight(m, 0.64, -0.05, y, 0.6); hazard(m, -0.4, 0.2, y, 0.3);
    railing(m.body, -0.25, y + 0.32, 0.35, 0.08, DARKM, 10, 0.02); cabinet(m, 0.5, 0.52, y);
  },
  eolienne(m) {
    ladder(m.body, 0.052, 0, 0.05, 0.55, Math.PI / 2); m.body.cyl(0.07, 0.07, 0.006, 10, METAL, { y: 0.555 }); railing(m.body, 0, 0.561, 0, 0.065, METAL, 8, 0.03); // échelle et palier de service
    m.body.box(0.22, 0.004, 0.06, 0xcfc8bc, { x: 0.13 });
  },
  solaire(m) {
    const y = m.grassField ? 0 : 0.035;
    cabinet(m, 0.62, -0.25, y); m.body.cyl(0.004, 0.006, 0.3, 4, METAL, { x: -0.68, y, z: 0.1 }); m.neon.box(0.02, 0.02, 0.02, 0xff3b3b, { x: -0.68, y: y + 0.3, z: 0.1 });
  },
  reacteur(m) {
    const y = 0.035;
    m.body.add(new THREE.TorusGeometry(0.43, 0.01, 5, 28).rotateX(Math.PI / 2), PAL.steel, { y: y + 0.02 });                                       // collecteur
    cabinet(m, 0.56, 0.1, y); cabinet(m, 0.56, 0.17, y); floodlight(m, -0.62, -0.3, y, 0.45); hazard(m, 0, 0.52, y, 0.24);
  },
  geothermie(m) {
    const y = 0.035;
    for (let k = 0; k < 3; k++) { m.body.box(0.07, 0.025, 0.07, 0xc8ccd4, { x: -0.16 + k * 0.16, y: y + 0.23, z: 0.2 }); m.body.cyl(0.026, 0.026, 0.004, 8, DARKM, { x: -0.16 + k * 0.16, y: y + 0.255, z: 0.2 }); } // ventilateurs de toit
    m.body.box(0.05, 0.09, 0.006, 0x7f8a96, { x: 0.18, y, z: 0.353 }); hazard(m, 0, -0.52, y, 0.3); floodlight(m, -0.62, 0.4, y, 0.45);
  },
  raffinerie(m) {
    const y = 0.035;
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) m.body.cyl(0.006, 0.006, 0.1, 4, METAL, { x: -0.45 + dx * 0.05, y, z: 0.42 + dz * 0.05 });   // sphère de stockage
    m.body.ball(0.09, PAL.white, { x: -0.45, y: y + 0.15, z: 0.42 }, 1); m.body.cyl(0.092, 0.092, 0.012, 12, PAL.orange, { x: -0.45, y: y + 0.144, z: 0.42 });
    floodlight(m, 0.62, 0.45, y, 0.6); railing(m.body, 0.45, y + 0.9, 0.05, 0.04, PAL.orange, 8, 0.02);
  },
  usine(m) {
    const y = 0.035;
    m.body.box(0.606, 0.02, 0.426, PAL.orange, { y: y + 0.185, z: 0.05 }); m.body.box(0.2, 0.008, 0.07, 0xd6dbe6, { x: -0.12, y: y + 0.17, z: 0.3 });     // bandeau, auvent du quai
    m.body.box(0.035, 0.03, 0.05, PAL.yellow, { x: 0.03, y: y + 0.008, z: 0.46 }); m.body.box(0.004, 0.06, 0.004, DARKM, { x: 0.03, y, z: 0.49 });       // chariot élévateur
    m.body.box(0.06, 0.008, 0.06, WOOD, { x: -0.42, y, z: 0.42 }); m.body.box(0.05, 0.04, 0.05, 0xe8e2d8, { x: -0.42, y: y + 0.008, z: 0.42 }); hazard(m, -0.12, 0.34, y, 0.16);
  },
  chimie(m) {
    const y = 0.035;
    m.body.box(0.62, 0.02, 0.012, 0xd8d2c8, { x: -0.25, y, z: 0.22 }); m.body.box(0.012, 0.02, 0.5, 0xd8d2c8, { x: 0.075, y, z: -0.48 + 0.25 + 0.2 });   // muret de rétention
    for (const [x, z, r, h] of [[-0.35, -0.3, 0.13, 0.32], [-0.05, -0.38, 0.11, 0.26], [-0.38, 0.05, 0.12, 0.28]]) ladder(m.body, x + r + 0.004, z, y, y + h, Math.PI / 2);
    floodlight(m, 0.64, -0.4, y, 0.5); hazard(m, 0.1, 0.58, y, 0.3);
  },
  composants(m, rng) {
    const y = 0.035;
    m.body.box(0.14, 0.025, 0.008, DARKM, { x: 0.07, y: y + 0.18, z: 0.083 });                                                                  // enseigne : une puce et deux traits lumineux
    m.neon.box(0.03, 0.03, 0.006, 0x6ff0ff, { x: -0.03, y: y + 0.178, z: 0.086 }); m.neon.box(0.1, 0.01, 0.006, 0x6ff0ff, { x: 0.07, y: y + 0.196, z: 0.086 }); m.neon.box(0.07, 0.008, 0.006, 0x6ff0ff, { x: 0.055, y: y + 0.18, z: 0.086 });
    m.body.box(0.04, 0.085, 0.006, 0x7f8a96, { x: -0.22, y, z: 0.243 }); m.body.box(0.08, 0.006, 0.04, 0xd9dde4, { x: -0.22, y: y + 0.092, z: 0.26 }); m.neon.box(0.05, 0.004, 0.004, 0x6ff0ff, { x: -0.22, y: y + 0.088, z: 0.279 }); // entrée du sas
    for (const z of [0.14, 0.25]) { m.body.cyl(0.045, 0.045, 0.12, 10, 0xcfe6f2, { x: 0.5, y, z }); m.body.ball(0.045, 0xe4f2f8, { x: 0.5, y: y + 0.12, z, sy: 0.4 }); m.body.cyl(0.047, 0.047, 0.012, 10, 0x4fb0e0, { x: 0.5, y: y + 0.08, z }); } // cuves d'eau ultra-pure
    m.body.pipe([[0.5, y + 0.05, 0.14], [0.5, y + 0.05, 0.05], [0.42, y + 0.05, 0.03]], 0.008, 0x4fb0e0);
    m.body.box(0.05, 0.05, 0.05, PAL.white, { x: 0.42, y, z: 0.44 }); m.body.box(0.06, 0.006, 0.06, DARKM, { x: 0.42, y: y + 0.05, z: 0.44 }); m.win.box(0.03, 0.02, 0.052, LIGHT, { x: 0.42, y: y + 0.022, z: 0.44 }); // poste de garde
    for (const z of [-0.27, -0.13]) m.neon.box(0.012, 0.012, 0.004, 0x6ff0ff, { x: -0.5, y: y + 0.1, z });                                       // afficheurs de niveau des cuves
    hazard(m, 0.08, 0.16, y, 0.15); floodlight(m, 0.62, 0.02, y, 0.5); floodlight(m, -0.62, 0.3, y, 0.45); cabinet(m, 0.28, 0.12, y);
    lamp(m, -0.1, 0.62, y); planter(m, -0.4, 0.3, y, rng); treeS(m, -0.5, 0.42, y, rng);
  },
  cartes(m, rng) {
    const y = 0.035;
    m.body.box(0.3, 0.05, 0.008, 0x2f3446, { x: -0.06, y: y + 0.175, z: 0.046 });                                                               // enseigne sur l'acrotère : une carte et ses pastilles
    m.neon.box(0.04, 0.03, 0.006, 0x5aff8a, { x: -0.17, y: y + 0.185, z: 0.052 }); for (let k = 0; k < 5; k++) m.neon.box(0.026, k % 2 ? 0.03 : 0.02, 0.006, k === 4 ? 0xffa040 : 0x5aff8a, { x: -0.11 + k * 0.04, y: y + 0.185, z: 0.052 });
    m.body.box(0.04, 0.085, 0.006, 0x7f8a96, { x: -0.46, y, z: -0.077 }); m.body.box(0.08, 0.006, 0.04, 0x2e9a5c, { x: -0.46, y: y + 0.092, z: -0.06 });   // entrée des bureaux
    m.body.box(0.11, 0.045, 0.06, 0x3a6fd8, { x: 0.36, y, z: 0.6 }); for (let k = 0; k < 3; k++) m.body.box(0.09, 0.003, 0.016, 0xc9a070, { x: 0.36, y: y + 0.045 + k * 0.003, z: 0.585 + k * 0.014, ry: k * 0.3 }); // benne à cartons
    hazard(m, 0.36, -0.1, y, 0.3, Math.PI / 2); floodlight(m, 0.62, -0.05, y, 0.5); cabinet(m, -0.3, -0.42, y);
    bench(m, -0.5, 0.02, y, Math.PI / 2); planter(m, -0.46, 0.24, y, rng); bikes(m, -0.6, -0.02, y); treeS(m, -0.1, 0.66, y, rng);
  },
  mine(m) {
    const y = 0.035;
    m.body.cone(0.09, 0.08, 7, 0x7a6d62, { x: 0.45, y, z: -0.12 }); m.body.cone(0.07, 0.06, 7, 0x8a7d72, { x: 0.54, y, z: 0.0 }); m.body.cone(0.06, 0.055, 6, 0xf0a8d0, { x: -0.12, y, z: 0.5 }); // tas de stériles et de minerai
    floodlight(m, -0.6, 0.22, y, 0.5); floodlight(m, 0.36, -0.5, y, 0.5); hazard(m, 0.02, 0.02, y, 0.18, Math.PI / 4);
    m.body.box(0.05, 0.08, 0.006, 0x7f8a96, { x: 0.36, y, z: 0.403 }); cabinet(m, 0.58, 0.2, y);
    barrels(m, -0.42, 0.4, y, makeRng('mine+')); crate(m, -0.5, 0.3, y);
    for (const t of [0.15, 0.5, 0.85]) { const x = -0.12 + 0.32 * t + 0.06, z = -0.12 + 0.32 * t - 0.06; m.body.cyl(0.004, 0.005, 0.12, 4, WOOD, { x, y, z }); m.win.box(0.014, 0.012, 0.014, LIGHT, { x, y: y + 0.12, z }); } // lampes de la voie
    for (let k = 0; k < 4; k++) m.body.box(0.14, 0.014, 0.014, WOOD, { x: -0.52, y: y + (k >> 1) * 0.014, z: 0.05 + (k % 2) * 0.016 });       // pile d'étais
    m.body.cyl(0.05, 0.05, 0.1, 10, 0x6f9be8, { x: 0.56, y, z: -0.3 }); m.body.ball(0.05, 0x9dbcf2, { x: 0.56, y: y + 0.1, z: -0.3, sy: 0.4 }); // citerne
    for (const a of [0, 2.1, 4.2]) m.body.seg([-0.02 + Math.cos(a) * 0.04, y, 0.36 + Math.sin(a) * 0.04], [-0.02, y + 0.12, 0.36], 0.004, PAL.yellow); m.body.cyl(0.006, 0.006, 0.1, 5, DARKM, { x: -0.02, y, z: 0.36 }); // foreuse
    m.body.box(0.004, 0.06, 0.004, METAL, { x: -0.3, y, z: 0.0 }); m.body.box(0.04, 0.035, 0.004, PAL.yellow, { x: -0.3, y: y + 0.06, z: 0.0, ry: 0.78 }); // panneau
  },
  serre(m) {
    const y = 0.035;
    for (let k = 0; k < 4; k++) {                                                             // planches de culture en plein air, plants en rangs
      const z = 0.42 + k * 0.06;
      m.body.box(0.5, 0.014, 0.04, 0x7a5a3a, { x: -0.06, y, z });
      for (let i = 0; i < 9; i++) m.body.ball(0.013, (i + k) % 4 ? 0x6c9c3a : 0xe2504a, { x: -0.28 + i * 0.055, y: y + 0.018, z });
    }
    hedge(m, -0.42, -0.4, 0.2, -0.4, y); floodlight(m, 0.62, 0.42, y, 0.4);
    m.body.box(0.63, 0.012, 0.03, 0xb8bcc6, { x: -0.08, y: y + 0.1, z: -0.02 });                                                          // chéneau entre les nefs
    for (const z of [-0.2, 0.16]) for (const x of [-0.393, 0.236]) m.body.cyl(0.03, 0.03, 0.006, 10, DARKM, { x, y: y + 0.13, z, rz: Math.PI / 2 }); // ventilateurs de pignon
    for (let k = 0; k < 3; k++) m.body.box(0.05, 0.05, 0.05, WOOD, { x: -0.6, y, z: -0.38 + k * 0.06 });                                    // bacs à compost
    for (const z of [-0.06, 0.02]) { m.body.box(0.12, 0.004, 0.035, 0xd8d2c8, { x: 0.34, y: y + 0.035, z }); m.body.box(0.11, 0.008, 0.028, 0x6c9c3a, { x: 0.34, y: y + 0.039, z }); for (const dx of [-0.05, 0.05]) m.body.box(0.004, 0.035, 0.004, METAL, { x: 0.34 + dx, y, z }); } // tables de semis
    m.body.box(0.05, 0.02, 0.03, 0x3fa86b, { x: -0.5, y: y + 0.012, z: 0.28 }); m.body.cyl(0.012, 0.012, 0.008, 8, DARKM, { x: -0.53, y: y + 0.004, z: 0.28, rx: Math.PI / 2 }); // brouette
  },
  ferme(m) {
    const y = 0.035;
    m.body.cyl(0.083, 0.083, 0.012, 10, PAL.red, { x: 0.32, y: y + 0.3, z: -0.15 }); ladder(m.body, 0.32 + 0.084, -0.15, y, y + 0.42, Math.PI / 2);
    m.body.box(0.08, 0.05, 0.06, WOOD, { x: -0.5, y, z: 0.35 }); m.body.roof(0.1, 0.08, 0.03, 0x6b3a32, { x: -0.5, y: y + 0.05, z: 0.35 });                // poulailler
    m.body.box(0.09, 0.015, 0.03, 0x8a8f99, { x: 0.0, y, z: -0.45 });                                                                                       // abreuvoir
    for (let k = 0; k < 4; k++) m.body.box(0.2, 0.01, 0.018, 0x6c9c3a, { x: 0.05, y, z: -0.55 - k * 0.035 });                                               // rangs de légumes
  },
  champ(m) { // épouvantail
    m.body.cyl(0.006, 0.006, 0.3, 4, WOOD, { x: 0.2, z: -0.1 }); m.body.box(0.16, 0.012, 0.012, WOOD, { x: 0.2, y: 0.2, z: -0.1 }); m.body.box(0.07, 0.07, 0.02, 0xc8402f, { x: 0.2, y: 0.14, z: -0.1 });
    m.body.ball(0.028, 0xe2c25a, { x: 0.2, y: 0.3, z: -0.1 }, 1); m.body.cone(0.036, 0.03, 6, 0x6b3a32, { x: 0.2, y: 0.32, z: -0.1 });
  },
  pivot(m) { m.body.box(0.08, 0.07, 0.07, 0xd4d8de, { x: 0.55, y: 0.03, z: 0.38 }); m.body.seg([0.55, 0.05, 0.38], [0, 0.06, 0], 0.006, PAL.steel); },
 // local de pompage, conduite
  verger(m) {
    crate(m, 0.62, 0.3, 0.01); crate(m, 0.68, 0.23, 0.01); m.body.box(0.04, 0.008, 0.04, 0xe23b3b, { x: 0.62, y: 0.055, z: 0.3 });
    for (let k = 0; k < 3; k++) { m.body.box(0.035, 0.04, 0.035, PAL.white, { x: -0.66, y: 0.01, z: -0.1 + k * 0.06 }); m.body.box(0.04, 0.006, 0.04, 0x8a8f99, { x: -0.66, y: 0.05, z: -0.1 + k * 0.06 }); } // ruches
    for (const d of [-0.012, 0.012]) m.body.seg([0.06 + d, 0.01, 0.07], [0.02 + d, 0.2, 0.02], 0.003, WOOD);                                                 // échelle contre un arbre
  },
  port(m, rng) {
    const y = 0.035;
    for (const [x, z, c] of [[-0.05, 0.3, 0xd8433a], [0.12, 0.31, 0x3a6fd8]]) {                                                             // camions porte-conteneurs sur le quai
      m.body.box(0.05, 0.035, 0.04, PAL.white, { x: x - 0.065, y: y + 0.012, z }); m.body.box(0.11, 0.008, 0.04, DARKM, { x, y: y + 0.012, z }); m.body.box(0.09, 0.04, 0.04, c, { x: x + 0.01, y: y + 0.02, z });
      for (const dx of [-0.06, 0.03, 0.05]) m.body.cyl(0.009, 0.009, 0.044, 6, 0x1e1c22, { x: x + dx, y: y + 0.009, z: z - 0.022, rx: Math.PI / 2 });
    }
    for (let k = 0; k < 4; k++) m.body.box(0.15, 0.066, 0.07, PAL.white, { x: 0.5, y: y + 0.012 + (k >> 1) * 0.068, z: 0.02 + (k % 2) * 0.08 }); // conteneurs frigorifiques
    m.body.box(0.035, 0.03, 0.05, PAL.yellow, { x: 0.33, y: y + 0.02, z: 0.22 }); m.body.box(0.004, 0.06, 0.004, DARKM, { x: 0.33, y: y + 0.012, z: 0.25 });
    hazard(m, 0, 0.36, y + 0.012, 0.9); for (const x of [-0.56, 0.56]) m.neon.box(0.02, 0.02, 0.02, 0xff3b3b, { x, y: y + 0.57, z: 0.28 });
  },
  phare(m) {
    m.body.cyl(0.004, 0.005, 0.3, 4, 0xe8e4ec, { x: -0.3, z: 0.2 }); m.body.box(0.06, 0.035, 0.004, PAL.red, { x: -0.27, y: 0.26, z: 0.2 });               // mât et pavillon
    m.body.add(new THREE.DodecahedronGeometry(0.05), 0xb0aaa2, { x: -0.35, y: 0.02, z: -0.3, sy: 0.7 }); m.body.add(new THREE.DodecahedronGeometry(0.035), 0x9d978f, { x: -0.25, y: 0.015, z: -0.38, sy: 0.7 });
    m.body.box(0.08, 0.006, 0.05, PAL.panel, { x: 0.1, y: 0.05, z: -0.35, rx: 0.4 }); m.body.box(0.004, 0.05, 0.004, METAL, { x: 0.1, z: -0.35 });
  },
  dome(m, rng) {
    const y = 0.035;
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.39; m.win.box(0.02, 0.012, 0.02, 0x9ff0ff, { x: Math.cos(a) * 0.7, y: y + 0.005, z: Math.sin(a) * 0.7 }); } // balises au sol
    planter(m, -0.32, 0.68, y, rng); bench(m, 0.32, 0.7, y);
  },
  antennes(m) {
    const y = 0.035;
    for (const [x, z] of [[-0.3, -0.15], [0.32, 0.05], [-0.02, 0.42]]) m.body.seg([x, y + 0.004, z], [0.4, y + 0.004, 0.45], 0.004, DARKM);                 // chemins de câbles
    m.body.box(0.09, 0.05, 0.05, 0x6f9a4a, { x: 0.58, y, z: 0.28 }); m.body.cyl(0.006, 0.006, 0.04, 4, DARKM, { x: 0.61, y: y + 0.05, z: 0.28 }); floodlight(m, -0.62, -0.45, y, 0.4);
  },
  meteo(m) {
    const y = 0.035;
    m.body.cyl(0.004, 0.005, 0.3, 4, 0xe8e4ec, { x: 0.55, y, z: -0.35 }); m.body.add(new THREE.ConeGeometry(0.02, 0.08, 6).rotateZ(Math.PI / 2), PAL.orange, { x: 0.59, y: y + 0.29, z: -0.35 }); // manche à air
    bench(m, -0.2, 0.52, y);
  },
  fusee(m) {
    const y = 0.035;
    for (const z of [-0.06, 0.08]) { m.body.add(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 10).rotateZ(Math.PI / 2), PAL.white, { x: -0.56, y: y + 0.07, z }); for (const dx of [-0.07, 0.07]) m.body.box(0.02, 0.03, 0.08, METAL, { x: -0.56 + dx, y, z }); } // réservoirs
    m.body.ball(0.06, 0xe8ecf2, { x: -0.64, y: y + 0.07, z: 0.26 }, 1);
    floodlight(m, 0.5, 0.6, y, 0.9); floodlight(m, -0.6, -0.5, y, 0.9);
    for (const x of [0.05, 0.19]) m.body.box(0.03, 0.003, 0.28, 0x5e5a68, { x, y: y + 0.001, z: 0.62 });                                                    // voie du transporteur
  },
};
for (const k of Object.keys(PLUS)) {
  const base = MODELS[k];
  MODELS[k] = (rng = makeRng(k)) => { const m = base(rng); PLUS[k](m, rng); return m; };
}

const ANIM = {
  maisons(m) {
    const y = 0.035;
    A(m, 'voiture', auto(0x3a6fd8), trajet([[-0.12, 0.27], [0.34, 0.126], [0.8, -0.02]], 0.07, y, { flip: false }));             // la voiture sort de l'allée et y revient
    A(m, 'passant', passant(0xe0503a), trajet(tour6(0.76), 0.035, y, { loop: true }));
    A(m, 'promeneur', geoDe(g => { g.box(0.012, 0.028, 0.009, 0x3fa86b); g.ball(0.0075, 0xf0c8a0, { y: 0.036 }); g.box(0.008, 0.01, 0.02, 0x8a5a3a, { x: 0.02, y: 0, z: 0.012 }); }), trajet(tour6(0.7, -1), 0.028, y, { loop: true })); // avec son chien
    A(m, 'tondeuse', geoDe(g => { g.cyl(0.016, 0.018, 0.01, 8, 0xd8433a); }), trajet([[-0.3, 0.6], [0.0, 0.66], [-0.3, 0.66], [0.0, 0.6]], 0.02, y));  // robot tondeuse
    m.body.seg([-0.62, y, -0.12], [-0.6, y + 0.09, -0.15], 0.004, WOOD); m.body.seg([-0.58, y, -0.18], [-0.6, y + 0.09, -0.15], 0.004, WOOD);           // balançoire
    m.body.seg([-0.5, y, -0.12], [-0.52, y + 0.09, -0.15], 0.004, WOOD); m.body.seg([-0.54, y, -0.18], [-0.52, y + 0.09, -0.15], 0.004, WOOD); m.body.seg([-0.6, y + 0.09, -0.15], [-0.52, y + 0.09, -0.15], 0.004, WOOD);
    A(m, 'balancoire', geoDe(g => { g.box(0.003, 0.06, 0.003, DARKM, { x: -0.012, y: -0.06 }); g.box(0.003, 0.06, 0.003, DARKM, { x: 0.012, y: -0.06 }); g.box(0.03, 0.004, 0.012, PAL.red, { y: -0.062 }); g.ball(0.007, 0xf0c8a0, { y: -0.03 }); g.box(0.012, 0.02, 0.008, PAL.yellow, { y: -0.058 }); }), balance(-0.56, y + 0.09, -0.15, 0.55, 2.4));
    m.emitters.push({ x: 0.5, y: y + 0.04, z: 0.52, type: 'smoke', rate: 0.5 }); m.body.box(0.03, 0.03, 0.02, DARKM, { x: 0.5, y, z: 0.52 });                // barbecue
  },
  immeubles(m) {
    const y = 0.035;
    ascenseur(m, m.roofs[0], y, 'ascenseur'); ascenseur(m, m.roofs[1], y, 'ascenseur2');
    if (m.roofs[2]) ventilo(m, m.roofs[2].x, m.roofs[2].y, m.roofs[2].z, 'ventilo');
    A(m, 'voiture', auto(0xf2b033), trajet([[0.44, -0.3], [0.62, -0.5], [0.82, -0.44]], 0.06, y, { flip: false }));
    A(m, 'passant', passant(0x3a6fd8), trajet(tour6(0.76), 0.04, y, { loop: true }));
    A(m, 'passante', passant(0xe2607e), trajet(tour6(0.72, -1), 0.03, y, { loop: true }));
    A(m, 'velo', geoDe(g => { g.box(0.004, 0.014, 0.04, DARKM, { y: 0.004 }); g.box(0.012, 0.022, 0.009, 0x3fa86b, { y: 0.018 }); g.ball(0.007, 0xf0c8a0, { y: 0.046 }); }), trajet(tour6(0.8), 0.11, y, { loop: true }));
  },
  tours(m) {
    const y = 0.035;
    m.roofs.slice(0, 3).forEach((rf, i) => ascenseur(m, rf, y, 'ascenseur' + i));
    const top = m.roofs.reduce((a, b) => (b.y > a.y ? b : a), m.roofs[0]);
    if (top) A(m, 'gyro', gyro(0xff5a3a), { glow: true, pivot: [top.x, top.y + 0.26, top.z], speed: 2.5 });
    A(m, 'passant', passant(0x8a4fb0), trajet(tour6(0.76), 0.04, y, { loop: true })); A(m, 'passante', passant(0xf2b033), trajet(tour6(0.72, -1), 0.032, y, { loop: true }));
    A(m, 'taxi', auto(PAL.yellow), trajet(tour6(0.82), 0.09, y, { loop: true }));
  },
  gratteciel(m) {
    const y = 0.035;
    m.roofs.slice(0, 4).forEach((rf, i) => ascenseur(m, rf, y, 'ascenseur' + i));
    const top = m.roofs.reduce((a, b) => (b.y > a.y ? b : a), m.roofs[0]);
    if (top) { A(m, 'helico', geoDe(g => { g.box(0.03, 0.022, 0.06, PAL.red, { x: 0.3 }); g.box(0.008, 0.008, 0.05, PAL.red, { x: 0.3, y: 0.008, z: -0.05 }); g.box(0.1, 0.003, 0.012, DARKM, { x: 0.3, y: 0.026 }); g.box(0.012, 0.003, 0.1, DARKM, { x: 0.3, y: 0.026 }); }), { pivot: [top.x, top.y + 0.5, top.z], speed: 0.5 }); } // hélicoptère qui tourne au-dessus
    A(m, 'passant', passant(0x3a6fd8), trajet(tour6(0.78), 0.045, y, { loop: true })); A(m, 'passante', passant(0xe0503a), trajet(tour6(0.74, -1), 0.035, y, { loop: true }));
    A(m, 'taxi', auto(PAL.yellow), trajet(tour6(0.83, -1), 0.1, y, { loop: true }));
  },
  labo(m) {
    const y = 0.035;
    m.body.cyl(0.006, 0.008, 0.06, 4, METAL, { x: 0.0, y: y + 0.22, z: -0.18 }); A(m, 'radar', geoDe(g => { g.box(0.07, 0.03, 0.006, 0xe8ecf2, { y: 0.01, rx: -0.3 }); }), { pivot: [0.0, y + 0.28, -0.18], speed: 1.4 });
    if (m.roofs[0]) ventilo(m, m.roofs[0].x + 0.06, m.roofs[0].y, m.roofs[0].z, 'ventilo');
    A(m, 'chercheur', passant(0xf2f0ea), trajet([[-0.28, 0.4], [-0.05, 0.5], [0.2, 0.5], [0.3, 0.05]], 0.03, y)); A(m, 'chercheuse', passant(0xf2f0ea), trajet(tour6(0.74), 0.03, y, { loop: true }));
  },
  centrale(m) {
    const y = 0.035;
    A(m, 'gyro', gyro(), { glow: true, pivot: [0.38, y + 0.8, 0.32], speed: 3 });
    A(m, 'ronde', camion(0xf2b033), trajet(tour6(0.72), 0.05, y, { loop: true }));
    A(m, 'technicien', passant(PAL.orange), trajet([[-0.5, 0.2], [-0.1, 0.5], [0.4, 0.5]], 0.03, y));
    ventilo(m, 0.1, y + 0.28, 0.25, 'ventilo', 0.04);
  },
  eolienne(m) { A(m, 'technicien', passant(PAL.orange), trajet([[0.13, 0.06], [0.3, 0.2], [0.1, 0.3], [-0.15, 0.1]], 0.02, 0)); A(m, 'gyro', gyro(0xff5a3a), { glow: true, pivot: [0, 1.56, 0], speed: 2 }); },
  solaire(m) {
    const y = m.grassField ? 0 : 0.035;
    A(m, 'robot', geoDe(g => { g.box(0.03, 0.012, 0.022, 0xf2f0ea, { y: 0.1 }); g.box(0.034, 0.004, 0.006, 0x3a6fd8, { y: 0.098, z: 0.012 }); }), trajet([[-0.6, 0.0], [0.6, 0.0]], 0.05, y));         // robot nettoyeur
    A(m, 'technicien', passant(PAL.orange), trajet([[0.62, -0.2], [0.72, 0.1], [0.5, 0.42]], 0.025, y));
    A(m, 'gyro', gyro(0x5aff8a), { glow: true, pivot: [-0.68, y + 0.31, 0.1], speed: 2 });
  },
  reacteur(m) {
    const y = 0.035;
    A(m, 'anneau', geoDe(g => { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.box(0.03, 0.012, 0.012, 0xffd6f0, { x: Math.cos(a) * 0.2, z: Math.sin(a) * 0.2, ry: -a + Math.PI / 2 }); } }), { glow: true, pivot: [0, y + 0.4, 0], speed: 1.2 }); // plasma qui tourne
    A(m, 'gyro', gyro(0xff9ad6), { glow: true, pivot: [0, y + 0.5, 0], speed: -3 });
    A(m, 'technicien', passant(0xf2f0ea), trajet(tour6(0.52), 0.03, y, { loop: true })); A(m, 'chariot', geoDe(g => g.box(0.04, 0.03, 0.06, PAL.steel, { y: 0.006 })), trajet([[0.56, 0.3], [0.7, -0.1], [0.5, -0.5]], 0.04, y, { flip: false }));
  },
  geothermie(m) {
    const y = 0.035;
    for (let k = 0; k < 3; k++) A(m, 'ventilo' + k, helice(0.026), { pivot: [-0.16 + k * 0.16, y + 0.262, 0.2], speed: 7 + k });
    A(m, 'vanne', geoDe(g => { g.box(0.05, 0.006, 0.006, 0xd8433a); g.box(0.006, 0.006, 0.05, 0xd8433a); }), { pivot: [-0.25, y + 0.18, -0.1], speed: 0.8 });
    A(m, 'technicien', passant(PAL.orange), trajet([[-0.4, 0.45], [0.0, 0.5], [0.45, 0.45]], 0.03, y));
  },
  raffinerie(m) {
    const y = 0.035;
    A(m, 'torche', geoDe(g => g.cone(0.04, 0.1, 6, 0xffc060)), { glow: true, move: (t, o) => o.makeScale(1 + Math.sin(t * 9) * 0.2, 1 + Math.sin(t * 13) * 0.3, 1 + Math.cos(t * 7) * 0.2).setPosition(0.45, y + 1.32, 0.05) });   // la torchère vacille
    A(m, 'citerne', geoDe(g => { g.add(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8).rotateX(Math.PI / 2), 0xe8ecf2, { y: 0.045, z: -0.02 }); g.box(0.06, 0.04, 0.045, PAL.blue, { y: 0.014, z: 0.07 }); g.box(0.05, 0.012, 0.17, DARKM, { y: 0.008 }); }), trajet(tour6(0.72), 0.05, y, { loop: true }));
    A(m, 'gyro', gyro(), { glow: true, pivot: [-0.15, y + 1.12, -0.35], speed: 3 }); A(m, 'technicien', passant(PAL.orange), trajet([[-0.4, 0.3], [0.1, 0.24], [0.45, 0.5]], 0.03, y));
  },
  usine(m) {
    const y = 0.035;
    A(m, 'chariot', geoDe(g => { g.box(0.035, 0.03, 0.05, PAL.yellow, { y: 0.008 }); g.box(0.004, 0.06, 0.004, DARKM, { z: 0.03 }); g.box(0.04, 0.03, 0.03, WOOD, { y: 0.012, z: 0.05 }); }), trajet([[0.2, 0.42], [-0.05, 0.5], [-0.35, 0.44]], 0.05, y, { flip: false }));
    A(m, 'camion', camion(), trajet([[-0.12, 0.42], [-0.12, 0.62], [0.3, 0.74], [0.75, 0.4]], 0.05, y, { flip: false }));
    for (let k = 0; k < 3; k++) A(m, 'ventilo' + k, helice(0.02), { pivot: [-0.2 + k * 0.15, y + 0.355, 0.18], speed: 8 });
    A(m, 'ouvrier', passant(0x3a6fd8), trajet([[0.45, 0.2], [0.5, -0.1], [0.2, -0.4]], 0.03, y));
  },
  chimie(m) {
    const y = 0.035;
    A(m, 'agitateur', helice(0.05, PAL.steel), { pivot: [-0.35, y + 0.39, -0.3], speed: 2 }); A(m, 'agitateur2', helice(0.04, PAL.steel), { pivot: [-0.38, y + 0.34, 0.05], speed: -2.6 });
    A(m, 'citerne', camion(0xe8ecf2), trajet(tour6(0.72, -1), 0.045, y, { loop: true })); A(m, 'gyro', gyro(), { glow: true, pivot: [0.25, y + 0.99, -0.25], speed: 3 });
    A(m, 'technicien', passant(0xf2f0ea), trajet([[0.1, 0.56], [0.45, 0.5], [0.5, 0.2]], 0.03, y));
  },
  composants(m) {
    const y = 0.035, R = y + 0.274;
    const combi = () => geoDe(g => { g.box(0.013, 0.03, 0.01, 0xf7f8fa); g.ball(0.008, 0xf7f8fa, { y: 0.037 }); g.box(0.009, 0.004, 0.003, 0x7fd0ee, { y: 0.035, z: 0.007 }); g.box(0.015, 0.004, 0.011, 0x4fb0e0, { y: 0 }); }); // combinaison intégrale, visière, surbottes
    for (const [i, cx] of [-0.305, -0.195, -0.005, 0.105].entries()) A(m, 'cta' + i, helice(0.028), { pivot: [cx, R + 0.08, -0.22], speed: 7 + i });
    for (const [i, z] of [-0.16, -0.04].entries()) A(m, 'aero' + i, helice(0.045, PAL.steel), { pivot: [0.42, y + 0.165, z], speed: 5 + i });
    A(m, 'camion', camion(), trajet([[0.08, 0.2], [0.08, 0.42], [0.34, 0.6]], 0.04, y, { flip: false }));                               // recule au quai, repart par le portail
    A(m, 'gyro', gyro(0x6ff0ff), { glow: true, pivot: [-0.55, y + 0.49, -0.27], speed: 2.5 });
    A(m, 'operateur', combi(), trajet([[-0.22, 0.29], [0.02, 0.3], [0.26, 0.12], [0.26, -0.24]], 0.028, y));
    A(m, 'gazier', combi(), trajet([[-0.5, 0.32], [-0.49, 0.12], [-0.48, -0.36]], 0.022, y));
    A(m, 'chariot', geoDe(g => { g.box(0.013, 0.03, 0.01, 0xf7f8fa, { z: -0.022 }); g.ball(0.008, 0xf7f8fa, { y: 0.037, z: -0.022 }); g.box(0.03, 0.004, 0.036, METAL, { y: 0.008 }); g.box(0.022, 0.022, 0.026, 0xffb060, { y: 0.012 }); }), trajet([[0.02, 0.24], [-0.08, 0.3], [-0.16, 0.28]], 0.02, y)); // boîte de plaquettes poussée du quai au sas
  },
  cartes(m) {
    const y = 0.035, VERT = 0x2e9a5c, pas = 0.09;
    A(m, 'cartes', geoDe(g => { for (let k = 0; k < 5; k++) { g.box(0.03, 0.003, 0.022, VERT, { x: k * pas }); g.box(0.009, 0.004, 0.009, 0x2a2730, { x: k * pas - 0.006, y: 0.003 }); g.box(0.006, 0.003, 0.004, 0xd9b84a, { x: k * pas + 0.008, y: 0.003, z: 0.005 }); } }),
      (t, o) => o.makeTranslation(-0.31 + ((t * 0.03) % pas + pas) % pas, y + 0.059, 0.13)); // le défilement boucle d'un pas, les bouts cachés dans les machines
    A(m, 'portique', geoDe(g => g.box(0.012, 0.01, 0.082, 0xe8ecf2)), (t, o) => o.makeTranslation(-0.1 + Math.sin(t * 1.7) * 0.07, y + 0.108, 0.13));
    A(m, 'tete', geoDe(g => { g.box(0.016, 0.018, 0.014, DARKM, { y: -0.012 }); g.box(0.004, 0.016, 0.004, PAL.steel, { y: -0.026 }); }), (t, o) => o.makeTranslation(-0.1 + Math.sin(t * 1.7) * 0.07, y + 0.108 - Math.max(0, Math.sin(t * 6.8)) * 0.012, 0.13 + Math.sin(t * 3.1) * 0.022));
    A(m, 'bras', geoDe(g => { g.box(0.012, 0.05, 0.012, PAL.orange); g.seg([0, 0.05, 0], [0.05, 0.068, 0], 0.005, PAL.orange); g.seg([0.05, 0.068, 0], [0.05, 0.04, 0], 0.003, DARKM); g.box(0.022, 0.003, 0.018, VERT, { x: 0.05, y: 0.037 }); }),
      (t, o) => o.makeRotationY(-Math.PI / 2 - (0.5 - 0.5 * Math.cos(t * 1.1)) * Math.PI / 2).setPosition(0.215, y + 0.03, 0.13)); // du bout de ligne (−x) au carton (+z)
    A(m, 'chariot', geoDe(g => {
      g.box(0.034, 0.026, 0.05, PAL.yellow, { y: 0.008 }); g.box(0.034, 0.02, 0.014, DARKM, { y: 0.008, z: -0.03 });
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.box(0.003, 0.03, 0.003, DARKM, { x: sx * 0.014, y: 0.034, z: sz * 0.014 - 0.004 });
      g.box(0.034, 0.003, 0.036, DARKM, { y: 0.064, z: -0.004 }); g.box(0.012, 0.016, 0.009, 0x3a6fd8, { y: 0.034, z: -0.008 }); g.ball(0.007, 0xf0c8a0, { y: 0.056, z: -0.008 });
      for (const sx of [-1, 1]) g.box(0.004, 0.075, 0.004, DARKM, { x: sx * 0.012, y: 0.004, z: 0.028 });
      g.box(0.03, 0.003, 0.034, METAL, { y: 0.014, z: 0.046 }); g.box(0.036, 0.006, 0.036, WOOD, { y: 0.017, z: 0.048 }); g.box(0.032, 0.026, 0.032, 0xc9a070, { y: 0.023, z: 0.048 });
    }), trajet([[0.36, -0.22], [0.36, 0.0], [0.45, 0.13]], 0.045, y));                                                        // du quai au camion, demi-tour au retour
    ventilo(m, -0.46, y + 0.234, -0.27, 'ventilo'); A(m, 'extracteur', helice(0.016, PAL.steel), { pivot: [0.4, y + 0.305, -0.44], speed: 9 });
    A(m, 'operatrice', passant(0x7fb8ee), trajet([[-0.3, 0.24], [-0.1, 0.25], [0.12, 0.24]], 0.02, y)); A(m, 'cariste', passant(PAL.orange), trajet([[0.4, 0.5], [0.3, 0.32], [0.3, 0.1]], 0.025, y));
  },
  mine(m) {
    const y = 0.035;
    A(m, 'wagonnet', geoDe(g => { g.box(0.05, 0.03, 0.07, 0x3d3a44, { y: 0.012 }); g.box(0.04, 0.016, 0.06, 0xf0a8d0, { y: 0.04 }); }), trajet([[-0.15, -0.15], [0.2, 0.2]], 0.05, y, { flip: false }));   // sort de la galerie, va à la trémie
    A(m, 'molette', geoDe(g => { g.box(0.12, 0.012, 0.012, 0xf2f0ea); g.box(0.012, 0.12, 0.012, 0xf2f0ea); }), { pivot: [0.12, y + 0.56, -0.42 + 0.008], axis: 'z', speed: 1.5 });
    A(m, 'mineur', passant(PAL.yellow), trajet([[-0.1, -0.02], [0.3, 0.06], [0.42, 0.18]], 0.03, y)); A(m, 'mineur2', passant(PAL.orange), trajet([[-0.45, 0.32], [-0.1, 0.4], [0.3, 0.5]], 0.025, y));
    A(m, 'gyro', gyro(), { glow: true, pivot: [0.42, y + 0.2, 0.3], speed: 3 });
  },
  serre(m) {
    const y = 0.035;
    for (const [i, z] of [-0.2, 0.16].entries()) A(m, 'ventilo' + i, geoDe(g => { g.box(0.004, 0.05, 0.01, 0xf2f2f2); g.box(0.004, 0.01, 0.05, 0xf2f2f2); }), { pivot: [0.24, y + 0.13, z], axis: 'x', speed: 5 });
    A(m, 'jardinier', passant(0x3fa86b), trajet([[-0.3, 0.39], [0.2, 0.39], [0.2, 0.63], [-0.3, 0.63]], 0.025, y, { loop: true }));
    A(m, 'brouette', geoDe(g => { g.box(0.03, 0.016, 0.04, 0x3fa86b, { y: 0.012, z: 0.03 }); g.box(0.012, 0.028, 0.009, 0x8a5a3a); g.ball(0.0075, 0xf0c8a0, { y: 0.036 }); }), trajet([[-0.5, 0.3], [-0.55, -0.1], [-0.6, -0.3]], 0.03, y));
    A(m, 'arroseur', geoDe(g => { g.box(0.12, 0.004, 0.004, 0x5fc8e8, { x: 0.06 }); g.box(0.004, 0.004, 0.12, 0x5fc8e8, { z: 0.06 }); }), { pivot: [-0.05, y + 0.04, 0.51], speed: 3 });
  },
  ferme(m) {
    const y = 0.035;
    A(m, 'tracteur', geoDe(g => { g.box(0.05, 0.035, 0.08, 0xd8433a, { y: 0.02 }); g.box(0.045, 0.035, 0.035, 0x3a3f55, { y: 0.055, z: -0.02 }); for (const sx of [-1, 1]) g.cyl(0.02, 0.02, 0.012, 8, DARKM, { x: sx * 0.03, y: 0.02, z: -0.02, rz: Math.PI / 2 }); g.box(0.06, 0.02, 0.06, WOOD, { y: 0.012, z: -0.085 }); }), trajet(tour6(0.7), 0.045, y, { loop: true }));
    m.body.seg([0.55, y, -0.45], [0.55, y + 0.3, -0.45], 0.005, METAL); A(m, 'eolienne', geoDe(g => { for (let k = 0; k < 8; k++) g.box(0.01, 0.05, 0.002, PAL.steel, { y: 0.03, rz: k * Math.PI / 4 }); }), { pivot: [0.55, y + 0.3, -0.44], axis: 'z', speed: 'wind' }); // éolienne de pompage
    A(m, 'poules', geoDe(g => { for (const [x, z] of [[0, 0], [0.03, 0.02], [-0.02, 0.035]]) { g.ball(0.008, PAL.white, { x, y: 0.008, z }); g.box(0.004, 0.004, 0.004, PAL.red, { x, y: 0.016, z: z + 0.006 }); } }), trajet([[-0.45, 0.42], [-0.38, 0.5], [-0.52, 0.52]], 0.012, y, { loop: true }));
    A(m, 'fermier', passant(0x3a6fd8), trajet([[-0.1, 0.3], [0.2, 0.4], [0.05, -0.4]], 0.025, y));
  },
  champ(m) {
    A(m, 'oiseaux', geoDe(g => { for (const [x, z, yy] of [[0.25, 0, 0], [0.2, 0.08, 0.03], [0.3, -0.07, -0.02]]) { g.box(0.03, 0.003, 0.008, 0x2a2730, { x, y: yy, z, rz: 0.3 }); g.box(0.03, 0.003, 0.008, 0x2a2730, { x: x + 0.026, y: yy, z, rz: -0.3 }); } }), { pivot: [0.2, 0.5, -0.1], speed: 0.9 }); // corbeaux autour de l'épouvantail
    A(m, 'tracteur', geoDe(g => { g.box(0.05, 0.035, 0.08, 0x3fa86b, { y: 0.02 }); g.box(0.045, 0.035, 0.035, 0x3a3f55, { y: 0.055, z: -0.02 }); }), trajet(tour6(0.8), 0.04, 0.015, { loop: true }));
    A(m, 'manche', geoDe(g => g.box(0.08, 0.012, 0.004, 0xc8402f, { x: 0.04 })), balance(0.2, 0.2, -0.1, 0.4, 3, 'z'));
  },
  pivot(m) { A(m, 'technicien', passant(PAL.orange), trajet([[0.55, 0.3], [0.7, 0.1], [0.62, -0.2]], 0.02, 0.03)); A(m, 'gyro', gyro(0x5aff8a), { glow: true, pivot: [0.55, 0.11, 0.38], speed: 2 }); },
  verger(m) {
    A(m, 'abeilles', geoDe(g => { for (let k = 0; k < 6; k++) g.box(0.005, 0.005, 0.005, PAL.yellow, { x: Math.cos(k * 1.1) * (0.03 + k * 0.008), y: (k % 3) * 0.012, z: Math.sin(k * 1.1) * (0.03 + k * 0.008) }); }), { pivot: [-0.66, 0.08, -0.04], speed: 4 });
    A(m, 'cueilleur', geoDe(g => { g.box(0.012, 0.028, 0.009, 0xe0503a); g.ball(0.0075, 0xf0c8a0, { y: 0.036 }); g.box(0.02, 0.012, 0.014, WOOD, { y: 0.012, z: 0.014 }); }), trajet([[0.6, 0.2], [0.14, 0.13], [-0.14, 0.13], [-0.42, 0.13]], 0.025, 0.01));
    A(m, 'papillons', geoDe(g => { for (let k = 0; k < 4; k++) g.box(0.008, 0.001, 0.006, k % 2 ? 0xf2c94c : PAL.white, { x: 0.3 + k * 0.05, y: Math.sin(k * 2) * 0.03, z: Math.cos(k * 3) * 0.1 }); }), { pivot: [0, 0.28, 0], speed: 0.7 });
  },
  port(m) {
    const y = 0.035;
    A(m, 'chariot-portique', geoDe(g => { g.box(0.08, 0.05, 0.1, PAL.white); g.box(0.004, 0.07, 0.004, DARKM, { x: -0.03, y: -0.07 }); g.box(0.004, 0.07, 0.004, DARKM, { x: 0.03, y: -0.07 }); g.box(0.13, 0.01, 0.05, PAL.orange, { y: -0.075 }); g.box(0.15, 0.066, 0.07, 0x3a6fd8, { y: -0.141 }); }), (t, o) => o.makeTranslation(-0.35 + (0.5 - 0.5 * Math.cos(t * 0.35)) * 0.4, y + 0.42, -0.13)); // le portique de parc déplace un conteneur
    A(m, 'camion', geoDe(g => { g.box(0.04, 0.035, 0.05, PAL.white, { y: 0.012, z: 0.065 }); g.box(0.04, 0.008, 0.11, DARKM, { y: 0.012 }); g.box(0.04, 0.04, 0.09, 0x3fa86b, { y: 0.02, z: -0.01 }); }), trajet([[-0.5, 0.22], [0.45, 0.22], [0.6, 0.0], [0.6, -0.3]], 0.06, y, { flip: false }));
    A(m, 'docker', passant(PAL.orange), trajet([[-0.4, 0.8], [0.4, 0.8]], 0.03, 0.04)); A(m, 'docker2', passant(PAL.yellow), trajet([[0.3, 0.3], [-0.2, 0.34]], 0.025, y + 0.012));
    for (const [i, x] of [-0.3, 0.3].entries()) A(m, 'gyro' + i, gyro(), { glow: true, pivot: [x, y + 0.94, 0.62], speed: 3 });
  },
  phare(m) {
    A(m, 'feu', geoDe(g => { g.box(0.2, 0.02, 0.03, 0xfff2b0, { x: 0.15 }); g.box(0.2, 0.02, 0.03, 0xfff2b0, { x: -0.15 }); }), { glow: true, pivot: [0, 1.04, 0], speed: 0.9 });      // double faisceau tournant
    A(m, 'pavillon', geoDe(g => g.box(0.06, 0.035, 0.004, PAL.red, { x: 0.03 })), balance(-0.3, 0.215, 0.2, 0.5, 4, 'z'));
    A(m, 'gardien', passant(0x3a6fd8), trajet([[0.1, 0.25], [-0.2, 0.3], [-0.3, -0.1]], 0.02, 0)); A(m, 'mouettes', geoDe(g => { for (const [x, yy] of [[0.3, 0], [0.38, 0.04]]) { g.box(0.03, 0.003, 0.008, PAL.white, { x, y: yy, rz: 0.3 }); g.box(0.03, 0.003, 0.008, PAL.white, { x: x + 0.026, y: yy, rz: -0.3 }); } }), { pivot: [0, 1.3, 0], speed: -0.7 });
  },
  dome(m) {
    const y = 0.035;
    A(m, 'balise', geoDe(g => { g.box(0.03, 0.014, 0.03, 0x9ff0ff, { x: 0.7 }); g.box(0.03, 0.014, 0.03, 0x9ff0ff, { x: -0.7 }); }), { glow: true, pivot: [0, y + 0.012, 0], speed: 0.8 });     // lumières qui courent autour du dôme
    A(m, 'visiteur', passant(0xe2607e), trajet(tour6(0.78), 0.035, y, { loop: true })); A(m, 'visiteuse', passant(0x3a6fd8), trajet([[0.0, 0.76], [0.3, 0.72], [0.0, 0.8]], 0.02, y));
    A(m, 'drone', geoDe(g => { g.box(0.03, 0.006, 0.03, DARKM, { x: 0.4 }); g.box(0.05, 0.002, 0.006, 0xe8ecf2, { x: 0.4, y: 0.006 }); g.box(0.006, 0.002, 0.05, 0xe8ecf2, { x: 0.4, y: 0.006 }); }), { pivot: [0, y + 0.75, 0], speed: 1.1 });
  },
  antennes(m) {
    const y = 0.035;
    m.body.cyl(0.005, 0.006, 0.05, 4, METAL, { x: 0.4, y: y + 0.12, z: 0.45 }); A(m, 'radar', geoDe(g => g.box(0.09, 0.02, 0.006, 0xe8ecf2, { y: 0.01 })), { pivot: [0.4, y + 0.17, 0.45], speed: 1.6 });
    A(m, 'gyro', gyro(0xff5a3a), { glow: true, pivot: [-0.3, y + 0.5, -0.15], speed: 2.5 }); A(m, 'technicien', passant(0xf2f0ea), trajet([[0.4, 0.3], [0.0, 0.1], [-0.2, -0.3]], 0.025, y));
    A(m, 'voiturette', geoDe(g => { g.box(0.04, 0.02, 0.07, PAL.white, { y: 0.008 }); g.box(0.04, 0.004, 0.05, 0x3a6fd8, { y: 0.045 }); for (const sx of [-1, 1]) g.box(0.003, 0.02, 0.003, DARKM, { x: sx * 0.017, y: 0.026, z: 0.02 }); }), trajet(tour6(0.74), 0.05, y, { loop: true }));
  },
  meteo(m) {
    const y = 0.035;
    m.body.seg([-0.5, y, 0.35], [-0.5, y + 0.02, 0.35], 0.006, DARKM); A(m, 'ballon', geoDe(g => { g.ball(0.05, 0xf2f0ea, {}, 1); g.box(0.002, 0.6, 0.002, 0xc0c4cc, { y: -0.62 }); g.box(0.016, 0.016, 0.016, PAL.orange, { y: -0.08 }); }), monte(-0.5, 0.35, y + 0.7, y + 1.0, 0.4)); // ballon-sonde captif
    A(m, 'girouette', geoDe(g => { g.box(0.07, 0.004, 0.004, DARKM); g.box(0.02, 0.016, 0.003, PAL.red, { x: -0.03 }); }), { pivot: [-0.2, y + 0.3, 0.1], speed: 'wind' }); m.body.cyl(0.003, 0.004, 0.03, 4, METAL, { x: -0.2, y: y + 0.27, z: 0.1 });
    A(m, 'manche', geoDe(g => g.add(new THREE.ConeGeometry(0.02, 0.08, 6).rotateZ(Math.PI / 2), PAL.orange, { x: 0.04 })), balance(0.55, y + 0.29, -0.35, 0.3, 3, 'z'));
    A(m, 'meteorologue', passant(0x3a6fd8), trajet([[-0.2, 0.4], [0.3, 0.45], [0.43, 0.25]], 0.025, y));
  },
  fusee(m) {
    const y = 0.035;
    A(m, 'transporteur', geoDe(g => { g.box(0.2, 0.03, 0.12, 0x6a6e78, { y: 0.008 }); for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.box(0.05, 0.02, 0.03, DARKM, { x: sx * 0.07, z: sz * 0.05 }); g.box(0.05, 0.03, 0.04, PAL.yellow, { x: 0.06, y: 0.038 }); }), trajet([[0.12, 0.5], [0.12, 0.74]], 0.012, y, { flip: false }));
    for (const [i, [x, z]] of [[-0.6, 0.45], [0.3, -0.55]].entries()) A(m, 'gyro' + i, gyro(0xff5a3a), { glow: true, pivot: [x, y + 1.7, z], speed: 2.5 });
    A(m, 'ingenieur', passant(0xf2f0ea), trajet([[-0.5, 0.2], [-0.3, 0.55], [0.3, 0.6]], 0.03, y)); A(m, 'ingenieure', passant(PAL.orange), trajet([[0.5, -0.2], [0.6, 0.2], [0.4, 0.5]], 0.025, y));
    A(m, 'jeep', auto(0xf2f0ea), trajet(tour6(0.76), 0.06, y, { loop: true }));
  },
};
for (const k of Object.keys(ANIM)) {
  const base = MODELS[k];
  MODELS[k] = (rng = makeRng(k)) => { const m = base(rng); ANIM[k](m, rng); return m; };
}

// ── Le catalogue des bâtiments modernes
Object.assign(CATALOG, {
  centrale:   { name: 'Centrale',          cat: 'energie',   energy: 40 },
  eolienne:   { name: 'Éolienne',          cat: 'energie',   energy: 5, wind: true },
  solaire:    { name: 'Champ solaire',     cat: 'energie',   energy: 6, sun: true },
  reacteur:   { name: 'Réacteur compact',  cat: 'energie',   energy: 10 },
  geothermie: { name: 'Géothermie',        cat: 'energie',   energy: 20 },
  raffinerie: { name: 'Raffinerie',        cat: 'industrie', energy: 15 },
  usine:      { name: 'Usine',             cat: 'industrie', energy: -4, variants: 2 },
  mine:       { name: 'Mine de cristaux',  cat: 'industrie', energy: -2 },
  chimie:     { name: 'Complexe chimique', cat: 'industrie', energy: -6 },
  composants: { name: 'Usine de composants', cat: 'industrie', energy: -8 },
  cartes:     { name: 'Usine de cartes électroniques', cat: 'industrie', energy: -3 },
  maisons:    { name: 'Maisons',           cat: 'ville',     energy: -1, variants: 5, pop: 40 },
  immeubles:  { name: 'Immeubles',         cat: 'ville',     energy: -3, variants: 5, pop: 160 },
  tours:      { name: 'Tours',             cat: 'ville',     energy: -6, variants: 3, pop: 450 },
  gratteciel: { name: 'Gratte-ciel',       cat: 'ville',     energy: -10, variants: 2, pop: 1200 },
  port:       { name: 'Port',              cat: 'ville',     energy: -2, rule: 'coast' },
  phare:      { name: 'Phare',             cat: 'ville',     energy: 0, rule: 'coast' },
  champ:      { name: 'Champ de blé',      cat: 'agri',      energy: 0 },
  pivot:      { name: 'Pivot d\'irrigation', cat: 'agri',    energy: -1 },
  verger:     { name: 'Verger',            cat: 'agri',      energy: 0 },
  serre:      { name: 'Serres',            cat: 'agri',      energy: -1 },
  ferme:      { name: 'Ferme',             cat: 'agri',      energy: 0 },
  dome:       { name: 'Dôme de recherche', cat: 'science',   energy: -4 },
  labo:       { name: 'Laboratoire',       cat: 'science',   energy: -3 },
  antennes:   { name: 'Radiotélescopes',   cat: 'science',   energy: -2 },
  meteo:      { name: 'Station météo',     cat: 'science',   energy: -1 },
  fusee:      { name: 'Pas de tir',        cat: 'science',   energy: -10 },
});
// les familles de raccord (Liaisons.js) : le solaire entre lui, et ce qui ne se raccorde à rien
CATALOG.solaire.lien = 'solaire';
for (const t of ['serre', 'eolienne', 'centrale', 'reacteur', 'geothermie', 'mine', 'fusee', 'antennes', 'meteo', 'dome', 'labo']) CATALOG[t].lien = null;
