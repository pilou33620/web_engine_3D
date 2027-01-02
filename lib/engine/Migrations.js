// ─────────────────────────────────────────────────────────────
//  Les oiseaux migrateurs : de grands vols d'oies en V, très haut, qui traversent l'archipel vers le sud à l'automne et remontent vers le nord au printemps.
//  e.migrations = e.add(new Migrations(e)) ; set(sens) : 1 vers le sud (+z), −1 vers le nord, 0 personne. Le jour seulement ; les derniers finissent de passer.
// ─────────────────────────────────────────────────────────────
import * as THREE from '../three/three.module.js';
import { Geo } from './models.js';
import { makeRng } from './noise.js';

const VOLS = [17, 11, 13, 9, 15], LONG = 36, LARGE = 24; // (les oies de chaque vol ; la fenêtre du ciel, autour du point visé, où ils passent et repassent)
const PLUME = 0x8f8070, SOMBRE = 0x5e5248, NOIR = 0x26242a, BLANC = 0xf3efe6;
const mod = (a, n) => ((a % n) + n) % n;
function oie() { // (nez vers +z, l'envergure : 0,2)
  const g = new Geo(); g.ball(1, PLUME, { sx: 0.015, sy: 0.0135, sz: 0.042 }, 1).ball(1, BLANC, { y: -0.004, z: -0.016, sx: 0.0115, sy: 0.0105, sz: 0.026 }, 1);
  g.seg([0, 0.003, 0.034], [0, 0.009, 0.078], 0.0052, NOIR, 6).ball(1, NOIR, { y: 0.0105, z: 0.083, sx: 0.0068, sy: 0.0066, sz: 0.0095 }, 1).cone(0.0036, 0.014, 5, 0x3a363c, { y: 0.0095, z: 0.089, rx: Math.PI / 2 });
  for (const s of [-1, 1]) g.ball(0.0038, BLANC, { x: s * 0.0046, y: 0.008, z: 0.081 }, 0); g.box(0.019, 0.002, 0.02, NOIR, { y: 0.002, z: -0.048 }); return g.build();
}
/** Une aile, de l'épaule à la pointe (s : le côté) : les plumes de l'avant plus claires, le bord de fuite et la pointe sombres ; la courbure d'une vraie aile. */
function aile(s) {
  const P = [[0.01, 0.02, -0.02], [0.045, 0.024, -0.017], [0.08, 0.014, -0.018], [0.108, -0.006, -0.02]], g = new Geo();
  for (let k = 0; k < 3; k++) { const [a, b] = [P[k], P[k + 1]], h = (x) => -(x * x) * 0.6, M = (q) => [q[0], (q[1] + q[2]) / 2 - 0.002], [ma, mb] = [M(a), M(b)];
    const quad = (x0, z0, x1, z1, x2, z2, x3, z3, c) => g.tris(new Float32Array([s * x0, h(x0), z0, s * x1, h(x1), z1, s * x2, h(x2), z2, s * x0, h(x0), z0, s * x2, h(x2), z2, s * x3, h(x3), z3]), c, {});
    quad(a[0], a[1], b[0], b[1], mb[0], mb[1], ma[0], ma[1], k === 2 ? SOMBRE : 0xa39482); quad(ma[0], ma[1], mb[0], mb[1], b[0], b[2], a[0], a[2], k === 0 ? SOMBRE : NOIR); }
  return g.build();
}
const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), B = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), V = new THREE.Vector3(), E1 = new THREE.Vector3();

export class Migrations {
  constructor(engine) {
    this.e = engine; this.sens = 0; this.parti = 0; // (parti : la part du ciel où l'on vole, de 0 à 1 : ils arrivent et s'en vont peu à peu)
    const r = makeRng('migrations'); this.vols = VOLS.map((n, k) => ({ n, x: ((k + 0.5) / VOLS.length) * LARGE + (r() - 0.5) * 5, z: r() * LONG, h: r() * 1.6, v: 1.15 + r() * 0.25, ph: r() * 6, L: Array.from({ length: n }, () => [r() * 6.28, r() - 0.5]) }));
    this.group = new THREE.Group(); this.group.name = 'migrations'; this.group.visible = false; engine.scene.add(this.group);
  }
  /** 1 : vers le sud ; −1 : vers le nord ; 0 : personne. */
  set(sens = 0) { if (sens === this.sens) return; if (sens) this.cap = sens; this.sens = sens; }
  creer() {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), N = VOLS.reduce((a, b) => a + b, 0);
    this.pieces = [oie(), aile(1), aile(-1)].map((g) => { const m = new THREE.InstancedMesh(g, mat, N); m.frustumCulled = false; m.castShadow = true; m.userData.noAO = true; this.group.add(m); return m; });
  }
  update(dt, t) {
    this.parti = Math.max(0, Math.min(1, this.parti + (this.sens ? dt : -dt) / 6)); const { rig } = this.e, nuit = this.e.ambiance?.s?.night ?? 0;
    if (!(this.group.visible = this.parti > 0 && nuit < 0.7 && rig.dist < 130)) return; if (!this.pieces) this.creer();
    const T = rig.target, d = rig.dist, gros = 0.9 + d / 20, s = gros * this.parti, k0 = 0.11 * gros, cap = this.cap; let i = 0; // (de loin, plus grandes : on les voit toujours)
    Q.setFromAxisAngle(UP, cap > 0 ? 0 : Math.PI);
    for (const o of this.vols) {
      const X = T.x + mod(o.x - T.x + LARGE / 2, LARGE) - LARGE / 2, Z = T.z + mod(o.z + cap * t * o.v - T.z + LONG / 2, LONG) - LONG / 2, bord = Math.min(1, (LONG / 2 - Math.abs(Z - T.z)) / 5, (LARGE / 2 - Math.abs(X - T.x)) / 2), h = T.y + 1.7 + o.h * 0.7 + d * 0.07;
      for (let k = 0; k < o.n; k++, i++) {
        const [ph, ec] = o.L[k], r = Math.ceil(k / 2), c = k % 2 ? 1 : -1, tour = Math.sin(t * 0.9 - r * 0.35 + o.ph); // (le V ondule : chacune suit celle de devant)
        V.set(X + c * r * k0 * 1.15 + tour * 0.05 + ec * 0.03, h + Math.sin(t * 0.7 + ph) * 0.03 - r * 0.012, Z - cap * (r * k0 * 1.35 + ec * 0.05)); M.compose(V, Q, E1.setScalar(Math.max(0.001, s * bord)));
        const b = Math.sin(t * 7.5 - r * 0.5 + ph * 0.15) * 0.55 + 0.12; this.pieces[0].setMatrixAt(i, M); for (const a of [1, -1]) this.pieces[a > 0 ? 1 : 2].setMatrixAt(i, M2.multiplyMatrices(M, B.makeRotationZ(a * b)));
      }
    }
    for (const m of this.pieces) m.instanceMatrix.needsUpdate = true;
  }
}
