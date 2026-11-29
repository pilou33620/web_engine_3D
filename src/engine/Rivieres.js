// ─────────────────────────────────────────────────────────────
//  Rivières : un ruban d'eau bordé de sable qui suit les cases de rivière (MapGen : river, riverIn, riverOut), courbé dans
//  chaque case, et une cascade là où il tombe d'une case à une plus basse (ou dans la mer), avec de l'écume au pied.
//  Une route qui traverse passe par-dessus sur un petit pont. Barrage et usine au fil de l'eau se posent en travers (règle 'riviere').
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { MeshBuilder } from './Terrain.js';

const UP = [0, 1, 0], MID = 0.866, LARG = 0.12, RIVE = 0.17;
const EAU = new THREE.Color(0x3f9bd6), EAU2 = new THREE.Color(0x5bb4e4), SABLE = new THREE.Color(0xd8c99a), ECUME = new THREE.Color(0xe6f4fb);
const PONT = new THREE.Color(0xb9b2a2), PARAPET = new THREE.Color(0x8f887a);
const mid = (c, i, r = MID) => { const a = Math.PI / 3 * i; return [c.x + Math.cos(a) * r, c.z + Math.sin(a) * r]; };

export class Rivieres {
  constructor(engine) {
    this.e = engine;
    this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.18, metalness: 0.05, side: THREE.DoubleSide });
    this.berge = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
    this.group = new THREE.Group(); this.group.name = 'rivieres'; engine.scene.add(this.group);
    this.pieds = []; this.tic = 0;
    engine.on('roads', () => this.rebuild());
  }

  rebuild() {
    for (const o of [...this.group.children]) { this.group.remove(o); o.geometry.dispose(); }
    this.pieds = [];
    const grid = this.e.grid; if (!grid) return;
    const eau = new MeshBuilder(), berge = new MeshBuilder(), pont = new MeshBuilder();
    // une bande de largeur 2w le long d'une courbe de Bézier (A → centre → B), à la hauteur y
    const bande = (b, A, B, cx, cz, y, w, col, col2 = col) => {
      let prev = null;
      for (let k = 0; k <= 10; k++) {
        const t = k / 10, u = 1 - t;
        const x = u * u * A[0] + 2 * u * t * cx + t * t * B[0], z = u * u * A[1] + 2 * u * t * cz + t * t * B[1];
        const dx = 2 * u * (cx - A[0]) + 2 * t * (B[0] - cx), dz = 2 * u * (cz - A[1]) + 2 * t * (B[1] - cz), l = Math.hypot(dx, dz) || 1;
        const px = -dz / l * w, pz = dx / l * w, cur = [[x + px, y, z + pz], [x - px, y, z - pz]];
        if (prev) b.quad(prev[0], cur[0], cur[1], prev[1], k % 2 ? col : col2, k % 2 ? col : col2, col, col, UP);
        prev = cur;
      }
    };
    for (const c of grid.cells) {
      if (!c.river) continue;
      const y = c.h + 0.012, sorties = c.riverOut >= 0 ? [c.riverOut] : [], entrees = c.riverIn.length ? c.riverIn : [];
      // chaque entrée rejoint la sortie en passant par le centre ; une source part du centre
      const paires = entrees.length ? entrees.map(i => [i, sorties[0] ?? (i + 3) % 6]) : sorties.map(o => [null, o]);
      for (const [i, o] of paires) {
        const A = i === null ? [c.x, c.z] : mid(c, i), B = mid(c, o);
        bande(berge, A, B, c.x, c.z, y - 0.004, RIVE, SABLE);
        bande(eau, A, B, c.x, c.z, y, LARG, EAU, EAU2);
      }
      // la cascade : là où l'eau quitte la case pour plus bas (ou pour la mer)
      const n = c.n[c.riverOut];
      if (n) {
        const bas = Math.max(n.h, 0) + 0.01;
        if (bas < y - 0.03) {
          const [mx, mz] = mid(c, c.riverOut, MID + 0.004), a = Math.PI / 3 * c.riverOut, tx = -Math.sin(a) * LARG, tz = Math.cos(a) * LARG;
          eau.quad([mx - tx, y, mz - tz], [mx + tx, y, mz + tz], [mx + tx, bas, mz + tz], [mx - tx, bas, mz - tz], EAU2, EAU2, ECUME, ECUME, [Math.cos(a), 0, Math.sin(a)]);
          this.pieds.push({ x: mx + Math.cos(a) * 0.06, y: bas, z: mz + Math.sin(a) * 0.06, f: Math.min(1, (y - bas) * 1.5) });
        }
      }
      // une route ou une voie ferrée qui traverse : un petit pont de pierre et ses parapets, au-dessus de l'eau
      if (c.road || c.rail) {
        // l'axe de la route (ou de la voie) : la moyenne de ses directions vers les voisins qui en portent aussi ; à défaut, en travers du courant
        const dirs = [0, 1, 2, 3, 4, 5].filter(i => c.n[i] && (c.road ? c.n[i].road : c.n[i].rail));
        // (deux branches : de l'une à l'autre ; une seule : vers elle)
        const [A, B] = dirs.length > 1 ? [mid(c, dirs[0]), mid(c, dirs[1])] : dirs.length ? [[c.x, c.z], mid(c, dirs[0])] : [null, null];
        const t0 = A ? Math.atan2(B[1] - A[1], B[0] - A[0]) : Math.PI / 3 * c.riverOut + Math.PI / 2;
        const vx = Math.cos(t0), vz = Math.sin(t0), ux = vz, uz = -vx, h = c.h + 0.0135, L = 0.3; // v : le long de la route ; u : en travers
        const boite = (cx, cz, du, dv, y0, y1, col) => {
          const P = (s, t, yy) => [cx + ux * s + vx * t, yy, cz + uz * s + vz * t];
          pont.quad(P(-du, -dv, y1), P(-du, dv, y1), P(du, dv, y1), P(du, -dv, y1), col, col, col, col, UP);
          for (const [s0, t0, s1, t1, nx, nz] of [[-du, -dv, du, -dv, -vx, -vz], [du, dv, -du, dv, vx, vz], [du, -dv, du, dv, ux, uz], [-du, dv, -du, -dv, -ux, -uz]])
            pont.quad(P(s0, t0, y1), P(s1, t1, y1), P(s1, t1, y0), P(s0, t0, y0), col, col, col, col, [nx, 0, nz]);
        };
        boite(c.x, c.z, 0.2, L, h - 0.025, h, PONT); // (la dalle sous la chaussée, qui passe dessus)
        for (const s of [-1, 1]) boite(c.x + ux * s * 0.21, c.z + uz * s * 0.21, 0.012, L, h, h + 0.035, PARAPET);
      }
    }
    for (const [b, m] of [[berge, this.berge], [eau, this.mat], [pont, this.berge]]) {
      if (!b.p.length) continue;
      const o = new THREE.Mesh(b.build(), m); o.receiveShadow = true; o.castShadow = b === pont; this.group.add(o);
    }
  }

  update(dt) {
    const P = this.e.particles; if (!P || !this.pieds.length || (this.tic -= dt) > 0) return;
    this.tic = 0.12;
    for (const p of this.pieds) if (Math.random() < 0.35 + p.f * 0.5) P.emit('foam', p.x + (Math.random() - 0.5) * 0.15, p.y, p.z + (Math.random() - 0.5) * 0.15);
  }
}
