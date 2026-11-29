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
function mid(c, i, r = 0.866) { const a = Math.PI / 3 * i; return [c.x + Math.cos(a) * r, c.z + Math.sin(a) * r]; } // (déclarées comme fonctions : Buildings et Vehicles s'en servent, importés en boucle)

// ── Routes le long du lit : là où une route et la rivière passent ensemble par la même arête, la route roule sur une rive
//    (à gauche du courant) et l'eau est décalée sur l'autre. Ces aides servent aussi aux routes et aux voitures (Buildings, Vehicles).
export const DEC_ROUTE = 0.2, DEC_RIV = -0.15;
function routes(c) { return [0, 1, 2, 3, 4, 5].filter(i => c.n[i]?.road && Math.abs(c.n[i].h - c.h) <= 0.3); }
/** L'eau et la route passent-elles toutes deux par l'arête i de c, d'une case de rivière à route à une autre ? */
export function longe(c, i) { const n = c.n[i]; return !!(c.river && c.road && n?.river && n.road && (c.riverOut === i || c.riverIn.includes(i))); }
/** Le décalage (k : DEC_ROUTE ou DEC_RIV) sur l'arête i, à gauche du courant : le même vu des deux cases. */
export function decalage(c, i, k) {
  if (!longe(c, i)) return [0, 0];
  const a = Math.PI / 3 * i, s = c.riverOut === i ? 1 : -1;
  return [-Math.sin(a) * s * k, Math.cos(a) * s * k];
}
/** Le décalage de la route au centre de c : la moyenne de ses deux bouts quand elle ne fait que traverser, sinon nul. */
export function decalageCentre(c) {
  const r = routes(c); if (r.length !== 2) return [0, 0];
  const a = decalage(c, r[0], DEC_ROUTE), b = decalage(c, r[1], DEC_ROUTE); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}
/** Un pont : une route (ou une voie) traverse la rivière dans cette case, au lieu de la longer. */
export function pont(c) { if (!c?.river) return false; if (c.rail) return true; if (!c.road) return false; const r = routes(c); return !r.length || r.some(i => !longe(c, i)); }
/** Le bombement d'un pont à la distance d du centre de sa case (0 au-delà de 0,62). */
export function bosse(d) { return 0.05 * Math.max(0, 1 - (d / 0.62) ** 2); }
/** La hauteur à ajouter au point (x, z) de la case c : le dos du pont s'il y en a un. */
export function bossePont(c, x, z) { return pont(c) ? bosse(Math.hypot(x - c.x, z - c.z)) : 0; }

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
    const eau = new MeshBuilder(), berge = new MeshBuilder(), tablier = new MeshBuilder();
    // une bande de largeur 2w le long d'une courbe de Bézier (A → centre → B), à la hauteur y
    const bande = (b, A, B, cx, cz, y, w, col, col2 = col, oA = [0, 0], oB = [0, 0]) => {
      let prev = null;
      for (let k = 0; k <= 10; k++) {
        const t = k / 10, u = 1 - t;
        const x = u * u * A[0] + 2 * u * t * cx + t * t * B[0] + oA[0] * u + oB[0] * t, z = u * u * A[1] + 2 * u * t * cz + t * t * B[1] + oA[1] * u + oB[1] * t;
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
        const A = i === null ? [c.x, c.z] : mid(c, i), B = mid(c, o), oA = i === null ? [0, 0] : decalage(c, i, DEC_RIV), oB = decalage(c, o, DEC_RIV);
        const etroit = oA[0] || oA[1] || oB[0] || oB[1] ? 0.7 : 1; // (lit plus étroit le long d'une route)
        bande(berge, A, B, c.x, c.z, y - 0.004, RIVE * etroit, SABLE, SABLE, oA, oB);
        bande(eau, A, B, c.x, c.z, y, LARG * (etroit > 0.9 ? 1 : 0.85), EAU, EAU2, oA, oB);
      }
      // la cascade : là où l'eau quitte la case pour plus bas (ou pour la mer)
      const n = c.n[c.riverOut];
      if (n) {
        const bas = Math.max(n.h, 0) + 0.01;
        if (bas < y - 0.03) {
          const [m0, m1] = mid(c, c.riverOut, MID + 0.004), [dx, dz] = decalage(c, c.riverOut, DEC_RIV), mx = m0 + dx, mz = m1 + dz, a = Math.PI / 3 * c.riverOut, tx = -Math.sin(a) * LARG, tz = Math.cos(a) * LARG;
          eau.quad([mx - tx, y, mz - tz], [mx + tx, y, mz + tz], [mx + tx, bas, mz + tz], [mx - tx, bas, mz - tz], EAU2, EAU2, ECUME, ECUME, [Math.cos(a), 0, Math.sin(a)]);
          this.pieds.push({ x: mx + Math.cos(a) * 0.06, y: bas, z: mz + Math.sin(a) * 0.06, f: Math.min(1, (y - bas) * 1.5) });
        }
      }
      // une route ou une voie ferrée qui traverse : un petit pont de pierre et ses parapets, au-dessus de l'eau
      if (pont(c)) {
        // l'axe de la route (ou de la voie) : la moyenne de ses directions vers les voisins qui en portent aussi ; à défaut, en travers du courant
        const dirs = [0, 1, 2, 3, 4, 5].filter(i => c.n[i] && (c.road ? c.n[i].road : c.n[i].rail));
        // (deux branches : de l'une à l'autre ; une seule : vers elle)
        const [A, B] = dirs.length > 1 ? [mid(c, dirs[0]), mid(c, dirs[1])] : dirs.length ? [[c.x, c.z], mid(c, dirs[0])] : [null, null];
        const t0 = A ? Math.atan2(B[1] - A[1], B[0] - A[0]) : Math.PI / 3 * c.riverOut + Math.PI / 2;
        const vx = Math.cos(t0), vz = Math.sin(t0), ux = vz, uz = -vx, h = c.h + (c.road ? 0.0135 : 0.022), L = 0.3; // v : le long de la route ; u : en travers
        const boite = (cx, cz, du, dv, y0, y1, col) => {
          const P = (s, t, yy) => [cx + ux * s + vx * t, yy, cz + uz * s + vz * t];
          tablier.quad(P(-du, -dv, y1), P(-du, dv, y1), P(du, dv, y1), P(du, -dv, y1), col, col, col, col, UP);
          for (const [s0, t0, s1, t1, nx, nz] of [[-du, -dv, du, -dv, -vx, -vz], [du, dv, -du, dv, vx, vz], [du, -dv, du, dv, ux, uz], [-du, dv, -du, -dv, -ux, -uz]])
            tablier.quad(P(s0, t0, y1), P(s1, t1, y1), P(s1, t1, y0), P(s0, t0, y0), col, col, col, col, [nx, 0, nz]);
        };
        // le tablier suit le dos du pont (bosse), en six tronçons, sous la chaussée qui passe dessus ; les parapets aussi
        for (let k = 0; k < 6; k++) {
          const t0k = -L + k * L / 3, tm = t0k + L / 6, y = h + bosse(Math.abs(tm));
          boite(c.x + vx * tm, c.z + vz * tm, 0.2, L / 6 + 0.002, y - 0.025, y, PONT);
          for (const s of [-1, 1]) boite(c.x + vx * tm + ux * s * 0.21, c.z + vz * tm + uz * s * 0.21, 0.012, L / 6 + 0.002, y, y + 0.035, PARAPET);
        }
      }
    }
    for (const [b, m] of [[berge, this.berge], [eau, this.mat], [tablier, this.berge]]) {
      if (!b.p.length) continue;
      const o = new THREE.Mesh(b.build(), m); o.receiveShadow = true; o.castShadow = b === tablier; this.group.add(o);
    }
  }

  update(dt) {
    // en hiver, l'eau gèle avec celle de la carte (Weather : s.ice) : elle pâlit, mate et blanche ; les cascades se figent
    const glace = this.e.weather?.s.ice ?? 0;
    if (Math.abs(glace - (this.glace ?? -1)) > 0.01) {
      this.glace = glace; const m = this.mat;
      m.color.setRGB(1 - 0.38 * glace, 1 - 0.28 * glace, 1 - 0.22 * glace); m.emissive.setRGB(0.5 * glace, 0.58 * glace, 0.64 * glace); m.roughness = 0.18 + 0.55 * glace;
    }
    const P = this.e.particles; if (!P || !this.pieds.length || glace > 0.35 || (this.tic -= dt) > 0) return;
    this.tic = 0.12;
    for (const p of this.pieds) if (Math.random() < 0.35 + p.f * 0.5) P.emit('foam', p.x + (Math.random() - 0.5) * 0.15, p.y, p.z + (Math.random() - 0.5) * 0.15);
  }
}
