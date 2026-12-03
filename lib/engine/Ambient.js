// ─────────────────────────────────────────────────────────────
//  Vie ambiante : vols d'oiseaux (le jour), pollen doré dans l'air, lucioles la nuit.
// ─────────────────────────────────────────────────────────────
import * as THREE from '../three/three.module.js';
import { U } from './shared.js';
import { makeRng } from './noise.js';
import { Geo } from './models.js';

const _roll = new THREE.Quaternion(), _Z = new THREE.Vector3(0, 0, 1), _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4();

function glowPoints(n, color) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), alpha = new Float32Array(n);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: color }, uScale: { value: 500 }, uSize: { value: 0.05 } },
    vertexShader: `attribute float aAlpha; uniform float uScale, uSize; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uSize * uScale / -mv.z, 1.0, 10.0); vA = aAlpha; }`,
    fragmentShader: `uniform vec3 uColor; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA; if (a < 0.01) discard; gl_FragColor = vec4(uColor * a, a); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 6;
  return { pts, pos, alpha, n, seed: Float32Array.from({ length: n * 4 }, Math.random) };
}

export class Ambient {
  constructor(engine) {
    this.e = engine;
    this.enabled = true;
    // Oiseaux : quatre espèces (un vol chacune), chacune en trois pièces instanciées (corps, aile gauche, aile droite) ;
    // les ailes battent en tournant à l'épaule et se figent par moments (vol plané), l'oiseau s'incline dans le virage
    this.perFlock = 7;
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    const tri = (pts) => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    // forme d'aile : [x, z] de l'épaule vers la pointe ; pointe : couleur au-delà de |x| > xp
    const AILE = {
      longue: [[0.006, 0.012], [0.03, 0.012], [0.058, -0.004], [0.072, -0.016], [0.05, -0.016], [0.006, -0.012]],
      digitee: [[0.006, 0.012], [0.032, 0.014], [0.056, 0.008], [0.064, -0.006], [0.05, -0.018], [0.006, -0.014]],
      faux: [[0.005, 0.01], [0.03, 0.006], [0.07, -0.022], [0.026, -0.008], [0.005, -0.008]],
      courte: [[0.006, 0.012], [0.026, 0.012], [0.046, 0.002], [0.05, -0.01], [0.006, -0.012]],
    };
    const ESPECES = [
      { nom: 'goéland', corps: 0xf2f0ea, tete: 0xf6f4ee, bec: 0xf0a63a, queue: 0xd9dcdf, aile: 0xc9ced4, pointe: 0x2b2833, xp: 0.045, forme: 'longue', taille: 1.6, battF: 9, plane: 1 },
      { nom: 'corbeau', corps: 0x24222a, tete: 0x1c1b22, bec: 0x3a3840, queue: 0x1c1b22, aile: 0x2a2831, pointe: 0x16151b, xp: 0.05, forme: 'digitee', taille: 1.5, battF: 7, plane: 0.6 },
      { nom: 'hirondelle', corps: 0xf1ece4, tete: 0x23305a, bec: 0x222222, queue: 0x23305a, aile: 0x26335f, pointe: 0x1a2244, xp: 0.06, forme: 'faux', taille: 1.1, battF: 14, plane: 0.8, fourche: true },
      { nom: 'canard', corps: 0x8a6a4e, tete: 0x2f6b3a, bec: 0xe2c23a, queue: 0x4a4a4a, aile: 0x9c8a74, pointe: 0x3b4f8f, xp: 0.032, forme: 'courte', taille: 1.4, battF: 13, plane: 0 },
    ];
    this.especes = ESPECES.map(E => {
      const corps = new Geo()
        .ball(1, E.corps, { sx: 0.011, sy: 0.01, sz: 0.032 }, 1)
        .ball(0.009, E.tete, { y: 0.004, z: 0.03 }, 1)
        .cone(0.003, 0.012, 4, E.bec, { y: 0.004, z: 0.039, rx: Math.PI / 2 })
        .add(tri(E.fourche ? [0, 0.002, -0.02, -0.014, 0.001, -0.058, 0, 0.001, -0.036, 0, 0.002, -0.02, 0, 0.001, -0.036, 0.014, 0.001, -0.058]
          : [0, 0.002, -0.02, -0.012, 0.001, -0.045, 0.012, 0.001, -0.045]), E.queue); // queue (fourchue pour l'hirondelle)
      const aile = (sx) => {
        const P = AILE[E.forme].map(([x, z]) => [x * sx, 0, z]), t = [];
        for (let k = 1; k < P.length - 1; k++) t.push(...P[0], ...P[k], ...P[k + 1]);
        return new Geo().add(tri(t), (x) => Math.abs(x) > E.xp ? E.pointe : E.aile).build();
      };
      const m = { E, corps: new THREE.InstancedMesh(corps.build(), mat, this.perFlock), ailes: [aile(-1), aile(1)].map(g => new THREE.InstancedMesh(g, mat, this.perFlock)) };
      for (const x of [m.corps, ...m.ailes]) { x.frustumCulled = false; engine.scene.add(x); }
      return m;
    });
    this.nFlocks = this.especes.length;
    const rng = makeRng('oiseaux');
    this.flocks = Array.from({ length: this.nFlocks }, () => ({ ph: rng() * 6.28, r: 3 + rng() * 4, h: 2.5 + rng() * 2.5, sp: 0.22 + rng() * 0.15, ox: (rng() - 0.5) * 16, oz: (rng() - 0.5) * 16 }));
    this.off = Array.from({ length: this.nFlocks * this.perFlock }, (_, i) => { const k = i % this.perFlock; return { x: (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.28, z: -Math.ceil(k / 2) * 0.24, ph: rng() * 6.28 }; });
    // Pollen et lucioles
    this.pollen = glowPoints(320, new THREE.Color(1.0, 0.9, 0.6));
    this.flies = glowPoints(180, new THREE.Color(1.7, 2.3, 0.6));
    this.flies.pts.material.uniforms.uSize.value = 0.07;
    engine.scene.add(this.pollen.pts, this.flies.pts);
    this.flyBase = null;
  }

  /** Place les lucioles au-dessus des cases végétalisées autour du point visé. */
  seedFlies() {
    const grid = this.e.grid, rig = this.e.rig; if (!grid) return;
    const B = Math.min(rig.dist * 0.6, 26);
    const green = ['forest', 'meadow', 'grass', 'jungle', 'marsh', 'tundra'];
    const F = this.flies;
    for (let i = 0; i < F.n; i++) {
      let x = 0, z = 0, y = -50;
      for (let t = 0; t < 6; t++) {
        x = rig.target.x + (Math.random() * 2 - 1) * B; z = rig.target.z + (Math.random() * 2 - 1) * B;
        const c = grid.at(x, z);
        if (c && green.includes(c.biome) && !c.building) { y = Math.max(c.h, 0) + 0.15; break; }
      }
      F.seed[i * 4] = x; F.seed[i * 4 + 1] = y; F.seed[i * 4 + 2] = z;
    }
    this.flyBase = rig.target.clone(); this.flyDist = rig.dist;
  }

  update(dt, t) {
    const e = this.e, rig = e.rig, A = e.ambiance?.s, W = e.weather?.s;
    const night = A ? A.night : 0, wet = W ? Math.max(W.rain, W.snow, W.hail, W.dust) : 0;
    const on = this.enabled;
    // ── Oiseaux (jour, temps calme)
    const birdsOn = on && night < 0.6 && wet < 0.4 && (W ? W.wind < 0.85 : true);
    for (const S of this.especes) for (const x of [S.corps, ...S.ailes]) x.visible = birdsOn;
    if (birdsOn) {
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
      const scale = 0.55 + rig.dist / 110;
      let i = 0;
      this.flocks.forEach((f, fi) => {
        const S = this.especes[fi], E = S.E;
        const a = t * f.sp + f.ph;
        const cx = rig.target.x + f.ox + Math.cos(a) * f.r, cz = rig.target.z + f.oz + Math.sin(a) * f.r;
        const hx = -Math.sin(a), hz = Math.cos(a);
        for (let k = 0; k < this.perFlock; k++, i++) {
          const o = this.off[i];
          const rx = o.x * scale, rz = o.z * scale;
          p.set(cx + rx * hz + rz * hx, f.h + Math.sin(t * 0.8 + o.ph) * 0.2 + rig.dist * 0.02, cz - rx * hx + rz * hz);
          q.setFromAxisAngle(up, Math.atan2(hx, hz)).multiply(_roll.setFromAxisAngle(_Z, -0.28)); // cap, et penché vers l'intérieur du virage
          m4.compose(p, q, s.setScalar(scale * E.taille));
          S.corps.setMatrixAt(k, m4);
          // battement : par rafales, puis ailes tendues en vol plané
          const plane = E.plane * Math.max(0, Math.sin(t * 0.35 + o.ph * 3)), batt = Math.sin(t * E.battF + o.ph) * 0.65 * (1 - plane) + 0.12;
          S.ailes.forEach((A, d) => { _m.makeRotationZ(d ? batt : -batt); A.setMatrixAt(k, _m2.multiplyMatrices(m4, _m)); });
        }
        for (const x of [S.corps, ...S.ailes]) x.instanceMatrix.needsUpdate = true;
      });
    }
    const pxScale = e.renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(e.camera.fov / 2)));
    // ── Pollen (jour, surtout aux heures dorées)
    const P = this.pollen;
    const hour = e.ambiance?.hour ?? 12;
    const golden = Math.max(0, 1 - Math.abs(hour - 17.5) / 3) + Math.max(0, 1 - Math.abs(hour - 7.5) / 2.5);
    const pollenK = on ? (1 - night) * (0.35 + golden * 0.65) * (1 - wet) : 0;
    P.pts.visible = pollenK > 0.02;
    if (P.pts.visible) {
      const B = Math.min(rig.dist * 0.55, 24), wind = W ? W.wind : 0.4, wa = W ? W.windDir : 0.6;
      for (let i = 0; i < P.n; i++) {
        const s0 = P.seed[i * 4], s1 = P.seed[i * 4 + 1], s2 = P.seed[i * 4 + 2], s3 = P.seed[i * 4 + 3];
        const L = 2 * B;
        const x = ((s0 * L + t * (0.2 + wind * 0.8) * Math.cos(wa) + Math.sin(t * 0.4 + s3 * 20) * 0.5) % L + L) % L - B;
        const z = ((s2 * L + t * (0.2 + wind * 0.8) * Math.sin(wa) + Math.cos(t * 0.35 + s3 * 17) * 0.5) % L + L) % L - B;
        P.pos[i * 3] = rig.target.x + x; P.pos[i * 3 + 1] = 0.4 + s1 * 3 + Math.sin(t * 0.6 + s0 * 30) * 0.2; P.pos[i * 3 + 2] = rig.target.z + z;
        P.alpha[i] = pollenK * (0.35 + 0.65 * Math.sin(t * 1.5 + s3 * 40) ** 2);
      }
      P.pts.geometry.attributes.position.needsUpdate = true; P.pts.geometry.attributes.aAlpha.needsUpdate = true;
      P.pts.material.uniforms.uScale.value = pxScale;
    }
    // ── Lucioles (nuit, près de la végétation)
    const F = this.flies;
    const fliesK = on ? Math.max(0, (night - 0.4) / 0.6) * (1 - wet) * (W ? 1 - W.frost : 1) : 0;
    F.pts.visible = fliesK > 0.02;
    if (F.pts.visible) {
      if (!this.flyBase || this.flyBase.distanceTo(rig.target) > rig.dist * 0.3 || Math.abs(this.flyDist - rig.dist) > rig.dist * 0.4) this.seedFlies();
      for (let i = 0; i < F.n; i++) {
        const bx = F.seed[i * 4], by = F.seed[i * 4 + 1], bz = F.seed[i * 4 + 2], s3 = F.seed[i * 4 + 3];
        F.pos[i * 3] = bx + Math.sin(t * 0.7 + s3 * 30) * 0.25; F.pos[i * 3 + 1] = by + 0.2 + Math.sin(t * 1.1 + s3 * 12) * 0.12; F.pos[i * 3 + 2] = bz + Math.cos(t * 0.6 + s3 * 25) * 0.25;
        const blink = Math.max(0, Math.sin(t * (1.5 + s3) + s3 * 50));
        F.alpha[i] = by < -10 ? 0 : fliesK * blink * blink;
      }
      F.pts.geometry.attributes.position.needsUpdate = true; F.pts.geometry.attributes.aAlpha.needsUpdate = true;
      F.pts.material.uniforms.uScale.value = pxScale;
    }
    void U;
  }
}
