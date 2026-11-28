// ─────────────────────────────────────────────────────────────
//  Terrain : piliers hexagonaux (dessus biseauté + flancs clairs), îlots de marais, banquise, eau.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { CORNERS, DIRS } from './hex.js';
import { BIOMES } from './biomes.js';
import { makeRng, makeNoise2D } from './noise.js';
import { U, surfaceMaterial, NOISE_GLSL, ATMOS_PARS, atmosGLSL } from './shared.js';

const BOTTOM = -3.2;   // base des piliers en bordure de carte
const INNER = 0.9;     // rayon du dessus (le reste = biseau lumineux)
const UP = [0, 1, 0];
const _c = new THREE.Color(), _c2 = new THREE.Color();
// 1 herbe · 2 sable · 3 terre craquelée · 4 roche · 5 neige · 6 boue/volcan
const SOIL = { grass: 1, meadow: 1, forest: 1, jungle: 1, tundra: 1, beach: 2, desert: 2, shallow: 2, deep: 2, savanna: 3, rock: 4, snow: 5, marsh: 6, volcanic: 7 };

/** Petit constructeur de géométrie non indexée à couleurs par sommet. */
export class MeshBuilder {
  constructor() { this.p = []; this.c = []; this.s = []; this.soil = 0; }
  tri(a, b, c, ca, cb = ca, cc = ca, expect = null) {
    if (expect) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nx * expect[0] + ny * expect[1] + nz * expect[2] < 0) { [b, c] = [c, b]; [cb, cc] = [cc, cb]; }
    }
    this.p.push(...a, ...b, ...c);
    this.c.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
    this.s.push(this.soil, this.soil, this.soil);
  }
  quad(a, b, c, d, ca, cb, cc, cd, expect) { // a-b-c-d dans l'ordre du contour
    this.tri(a, b, c, ca, cb, cc, expect);
    this.tri(a, c, d, ca, cc, cd, expect);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSoil', new THREE.Float32BufferAttribute(this.s, 1));
    g.computeVertexNormals(); // non indexé → normales de facettes (rendu low-poly)
    return g;
  }
}

/** Galette irrégulière (plaque de glace, îlot) : dessus plat et jupe évasée vers le bas. */
function slab(mb, rng, x, z, r, yTop, yBot, flare, top, side, soil) {
  const n = rng.int(5, 7), a0 = rng() * 6.283, pts = [];
  for (let i = 0; i < n; i++) {
    const a = a0 + (i + rng() * 0.6) / n * 6.283, rr = r * (0.7 + rng() * 0.45);
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  const ctr = [x, yTop, z];
  for (let i = 0; i < n; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[(i + 1) % n];
    const a = [x + ax, yTop, z + az], b = [x + bx, yTop, z + bz];
    mb.soil = soil; mb.tri(ctr, a, b, top, top, top, UP);
    mb.soil = 0;
    mb.quad(a, b, [x + bx * flare, yBot, z + bz * flare], [x + ax * flare, yBot, z + az * flare], side, side, side, side, [ax + bx, 0.5, az + bz]);
  }
}

export class Terrain {
  constructor(engine) {
    this.engine = engine;
    this.group = new THREE.Group();
    this.group.name = 'terrain';
    engine.scene.add(this.group);
    this.material = surfaceMaterial({ snow: true, roughness: 0.92, soil: true });
    this.waterUniforms = {
      uDepthTex: { value: null }, uExtent: { value: 40 },
      uDeep: { value: new THREE.Color(0x1d5fb0) }, uShallow: { value: new THREE.Color(0x5fd6d0) },
      uMud: { value: new THREE.Color(0x6a5232) }, uSky: { value: new THREE.Color(0xbfd8f0) },
      uWave: { value: 1 }, uFlecks: { value: 0.4 }, uRain: { value: 0 }, uFlood: { value: 0 }, uIce: { value: 0 },
      uSunCol: { value: new THREE.Color(1, 0.95, 0.85) },
    };
  }

  build(grid) {
    this.grid = grid;
    this.dispose();
    this.buildPillars();
    this.buildWater();
    this.buildLava();
  }

  rebuildPillars() {
    for (const m of [this.mesh, this.ice]) if (m) { this.group.remove(m); m.geometry.dispose(); }
    this.buildPillars();
    this.buildDepthTexture();
    this.buildLava();
  }

  dispose() {
    for (const o of [...this.group.children]) { this.group.remove(o); o.geometry?.dispose(); }
    this.mesh = this.ice = this.water = this.lava = null;
  }

  /** Couleur du dessus d'une cellule : variation par tuile + grandes nappes de teinte cohérentes. */
  topColor(c, rng, tint) {
    const b = BIOMES[c.biome] || BIOMES.grass;
    let hex = b.top;
    if (b.alt) hex = b.alt[Math.floor(rng() * b.alt.length)];
    _c.setHex(hex);
    const n = tint(c.x * 0.09, c.z * 0.09);
    _c.offsetHSL(n * 0.015, 0, 0).multiplyScalar(0.95 + rng() * 0.08 + n * 0.05);
    // Petites taches plus jaunes sur les prairies
    if ((c.biome === 'grass' || c.biome === 'meadow') && rng() < 0.25) _c.lerp(_c2.setHex(0xc9c95a), 0.35);
    if (c.biome === 'savanna' && rng() < 0.3) _c.lerp(_c2.setHex(0x9a9a45), 0.35);
    return _c.clone();
  }

  buildPillars() {
    const grid = this.grid, mb = new MeshBuilder(), ice = new MeshBuilder();
    const rng = makeRng(grid.seed + ':terrain'), tint = makeNoise2D(grid.seed + ':tint');
    const WHITE = new THREE.Color(0xffffff), level = (a, b) => b && Math.abs(a.h - b.h) < 0.03;
    const tops = grid.cells.map(c => this.topColor(c, rng, tint));
    for (const c of grid.cells) {
      const b = BIOMES[c.biome] || BIOMES.grass;
      const h = c.h, cx = c.x, cz = c.z;
      const top = tops[c.i];
      const side = new THREE.Color(b.side).multiplyScalar(0.96 + rng() * 0.05);
      const foot = side.clone().multiplyScalar(0.66);
      const cap = top.clone().multiplyScalar(0.78);
      const center = [cx, h, cz];
      const inner = CORNERS.map(([x, z]) => [cx + x * INNER, h, cz + z * INNER]);
      // Le coin i touche les voisins i-1 et i : on y fond un peu leur teinte (transition douce entre biomes)
      const cc = inner.map((_, i) => {
        const k = top.clone().multiplyScalar(0.96);
        for (const nb of [c.n[(i + 5) % 6], c.n[i]]) if (level(c, nb)) k.lerp(tops[nb.i], 0.2);
        return k;
      });
      // Dessus (texture procédurale selon le biome)
      mb.soil = SOIL[c.biome] || 0;
      for (let i = 0; i < 6; i++) mb.tri(center, inner[i], inner[(i + 1) % 6], top, cc[i], cc[(i + 1) % 6], UP);
      mb.soil = 0;
      // Biseau + flancs, arête par arête
      for (let i = 0; i < 6; i++) {
        const j = (i + 1) % 6, nb = c.n[i];
        const nh = nb ? nb.h : BOTTOM;
        const drop = h - nh;
        const cliff = drop > 0.03, big = drop > 0.2;
        const bev = big ? 0.05 : cliff ? 0.028 : 0.01;
        const rimK = c.biome === 'volcanic' ? 0.18 : c.h < 0 ? 0.25 : 0.6;
        // Liseré clair en haut des marches et entre deux biomes ; ombre au pied d'une tuile plus haute
        const rim = big ? top.clone().lerp(WHITE, rimK)
          : cliff ? top.clone().lerp(WHITE, 0.28)
          : drop < -0.03 ? top.clone().multiplyScalar(drop < -0.2 ? 0.72 : 0.88)
          : nb.biome !== c.biome && h >= 0 ? top.clone().lerp(WHITE, 0.16) : top.clone().multiplyScalar(1.05);
        const o0 = [cx + CORNERS[i][0], h - bev, cz + CORNERS[i][1]];
        const o1 = [cx + CORNERS[j][0], h - bev, cz + CORNERS[j][1]];
        const a = Math.PI / 3 * i;
        const outN = [Math.cos(a), 0, Math.sin(a)];
        mb.quad(inner[i], inner[j], o1, o0, rim, rim, rim, rim, [outN[0], 1, outN[2]]);
        if (cliff) {
          const yb = Math.max(nh - 0.06, BOTTOM); // descend un peu sous le voisin : aucune fente visible
          const row = (y) => [[o0[0], y, o0[2]], [o1[0], y, o1[2]]];
          let [p0, p1] = [o0, o1];
          const band = (y, ca, cb) => { const [q0, q1] = row(y); mb.quad(p0, p1, q1, q0, ca, ca, cb, cb, outN); p0 = q0; p1 = q1; };
          // Couche de sol colorée sous l'arête, flanc clair, puis ombre concentrée au pied
          if (big && h > 0) band(h - bev - 0.07, cap, cap);
          if (p0[1] - yb > 0.5) band(yb + 0.42, side, side);
          band(yb, side, _c.copy(side).lerp(foot, Math.min(1, (p0[1] - yb) / 0.4)).clone());
        }
      }
      // Marais : îlots herbeux qui dépassent de l'eau brune
      if (c.biome === 'marsh' && h < 0) for (let k = rng.int(1, 2); k > 0; k--) {
        const a = rng() * 6.283, d = 0.2 + rng() * 0.3;
        slab(mb, rng, cx + Math.cos(a) * d, cz + Math.sin(a) * d, 0.2 + rng() * 0.16, 0.035, h, 1.5, _c.setHex(0x86a84a).multiplyScalar(0.9 + rng() * 0.2).clone(), top, 1);
      }
      // Banquise : plaques flottantes irrégulières (maillage à part, qui suit le niveau de l'eau)
      if (c.ice && h < 0) for (let k = rng() < 0.45 ? 2 : 1; k > 0; k--) {
        const a = rng() * 6.283, d = k > 1 ? 0.5 : rng() * 0.15;
        slab(ice, rng, cx + Math.cos(a) * d, cz + Math.sin(a) * d, k > 1 ? 0.28 : 0.5 + rng() * 0.3, 0.045, -0.12, 0.9, _c.setHex(0xf4f9fc).multiplyScalar(0.96 + rng() * 0.04).clone(), _c2.setHex(0x9fd6e6).clone(), 5);
      }
    }
    const add = (builder, name) => {
      const m = new THREE.Mesh(builder.build(), this.material);
      m.castShadow = m.receiveShadow = true;
      m.name = name;
      this.group.add(m);
      return m;
    };
    this.mesh = add(mb, 'pillars');
    this.ice = add(ice, 'ice');
    if (this.water) this.ice.position.y = this.water.position.y;
  }

  /** Texture de profondeur pour l'eau : R = profondeur, G = boue (marais), B = froid. */
  buildDepthTexture() {
    const grid = this.grid, N = 256, E = grid.extent + 3;
    const data = new Float32Array(N * N * 3);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const wx = (x + 0.5) / N * 2 * E - E, wz = (y + 0.5) / N * 2 * E - E;
      const c = grid.at(wx, wz);
      const k = (y * N + x) * 3;
      if (!c) { data[k] = 1; data[k + 1] = 0; data[k + 2] = 0.5; continue; }
      data[k] = c.h >= 0 ? 0 : Math.min(1, -c.h / 2.2);
      data[k + 1] = c.biome === 'marsh' ? 1 : 0;
      data[k + 2] = 1 - c.temp;
    }
    // Flou 3×3 en deux passes pour adoucir les rivages
    for (let pass = 0; pass < 2; pass++) {
      const src = data.slice();
      for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) for (let ch = 0; ch < 3; ch++) {
        let s = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += src[((y + dy) * N + x + dx) * 3 + ch];
        data[(y * N + x) * 3 + ch] = s / 9;
      }
    }
    const rgba = new Uint8Array(N * N * 4);
    for (let i = 0; i < N * N; i++) {
      rgba[i * 4] = data[i * 3] * 255; rgba[i * 4 + 1] = data[i * 3 + 1] * 255;
      rgba[i * 4 + 2] = data[i * 3 + 2] * 255; rgba[i * 4 + 3] = 255;
    }
    this.waterUniforms.uDepthTex.value?.dispose();
    const tex = new THREE.DataTexture(rgba, N, N, THREE.RGBAFormat);
    tex.magFilter = tex.minFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    this.waterUniforms.uDepthTex.value = tex;
    this.waterUniforms.uExtent.value = E;
  }

  buildWater() {
    this.buildDepthTexture();
    const size = this.grid.extent * 2 + 900;
    const geo = new THREE.PlaneGeometry(size, size, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0, transparent: true, depthWrite: false });
    const wu = this.waterUniforms;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, wu, { uTime: U.uTime, uCloudShadow: U.uCloudShadow, uCloudOff: U.uCloudOff, uHFog: U.uHFog, uHFogCol: U.uHFogCol, uHFogTop: U.uHFogTop, uFowTex: U.uFowTex, uFowExtent: U.uFowExtent, uFowOn: U.uFowOn, uSunDir: U.uSunDir, uNight: U.uNight });
      sh.vertexShader = 'varying vec3 vWPos;\n' + sh.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\n vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = `varying vec3 vWPos;
        uniform sampler2D uDepthTex; uniform float uExtent, uTime, uWave, uFlecks, uRain, uFlood, uIce, uCloudShadow, uNight;
        uniform vec3 uDeep, uShallow, uMud, uSky, uSunDir, uSunCol; uniform vec2 uCloudOff;
        ${ATMOS_PARS}
        ${NOISE_GLSL}
        // Ronds de pluie : anneaux qui s'élargissent sur une grille aléatoire
        float ripples(vec2 p, float sc, float sp){
          vec2 g = p * sc; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
          float ph = h21(id); vec2 o = vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5;
          float tt = fract(uTime * sp + ph); float d = length(f - o * 0.5);
          return (1.0 - smoothstep(0.0, 0.035, abs(d - tt * 0.45))) * (1.0 - tt);
        }
        ` + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 duv = vWPos.xz / (2.0 * uExtent) + 0.5;
          float inside = step(0.0, duv.x) * step(duv.x, 1.0) * step(0.0, duv.y) * step(duv.y, 1.0);
          vec4 dt = texture2D(uDepthTex, clamp(duv, 0.0, 1.0));
          float depth = mix(1.0, dt.r, inside);
          float mud = dt.g * inside;
          vec3 wc = mix(uShallow, uDeep, smoothstep(0.03, 0.6, depth));
          wc = mix(wc, uDeep * vec3(0.45, 0.6, 0.85), smoothstep(0.45, 1.0, depth) * 0.75);
          wc = mix(wc, uMud, mud * 0.9);
          float n1 = vnoise(vWPos.xz * 2.6 + vec2(uTime * 0.35, uTime * 0.21));
          float n2 = vnoise(vWPos.xz * 5.3 - vec2(uTime * 0.27, -uTime * 0.31));
          float shore = 1.0 - smoothstep(0.0, 0.11, depth);
          float landW = (1.0 - smoothstep(0.0, 0.03, depth)) * inside;
          float foam = smoothstep(0.62, 0.8, n1 * 0.6 + n2 * 0.4) * shore * (1.0 - mud) * (1.0 - landW * clamp(uFlood * 3.0, 0.0, 1.0));
          float flecks = smoothstep(0.86, 0.95, vnoise(vWPos.xz * 1.1 + vec2(uTime * 0.12, uTime * 0.05))) * uFlecks * smoothstep(0.2, 0.6, depth);
          // Crue : eau boueuse au-dessus des terres basses
          wc = mix(wc, uMud * 1.15, landW * uFlood * 0.75);
          float rip = (ripples(vWPos.xz, 2.3, 1.4) + ripples(vWPos.xz + 17.0, 3.7, 1.9)) * uRain;
          // Vagues qui viennent lécher la côte (lignes d'écume qui avancent)
          float wl = sin(depth * 75.0 - uTime * 1.7 + n1 * 3.0);
          float waves = smoothstep(0.82, 0.98, wl) * (1.0 - smoothstep(0.03, 0.17, depth)) * smoothstep(0.0, 0.025, depth) * (1.0 - mud) * (1.0 - landW);
          foam = max(foam, waves * 0.8);
          // Liseré d'écume permanent collé au rivage
          foam = max(foam, smoothstep(0.004, 0.02, depth) * (1.0 - smoothstep(0.03, 0.06, depth)) * (0.45 + 0.55 * n2) * (1.0 - mud) * inside);
          diffuseColor.rgb = mix(wc, vec3(1.0), clamp(foam * 0.85 + flecks * 0.6 + rip * 0.55, 0.0, 1.0));
          // Marais : eau brune assez opaque malgré la faible profondeur
          diffuseColor.a = max(max(mix(0.28, 0.97, smoothstep(0.0, 0.55, depth)), foam), mud * 0.72);
          // Gel : la glace prend depuis les rivages (et partout en zone froide)
          float iceM = uIce * (1.0 - smoothstep(0.08 + dt.b * 0.5, 0.3 + dt.b * 0.6, depth));
          float crack = smoothstep(0.02, 0.0, abs(vnoise(vWPos.xz * 2.2) - 0.5)) * 0.25;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.94, 1.0) - crack, iceM);
          diffuseColor.a = mix(diffuseColor.a, 1.0, iceM);
          diffuseColor.rgb *= 1.0 - cloudShade(vWPos.xz, uCloudOff, uCloudShadow) * 0.4;`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          // Couleur propre de l'eau (diffusion sous la surface) : la mer reste bleue même sous une lumière chaude
          totalEmissiveRadiance += diffuseColor.rgb * (0.32 * (1.0 - uNight * 0.8)) * (1.0 - iceM);`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor, 0.75, mud); // eau vaseuse : mate, sans reflet de ciel`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          vec2 wp = vWPos.xz; float tt = uTime;
          vec3 dn = vec3(sin(wp.x * 1.7 + tt * 1.3) * 0.5 + sin(wp.x * 3.1 - wp.y * 2.3 + tt * 2.1) * 0.35, 0.0,
                         cos(wp.y * 1.9 + tt * 1.1) * 0.5 + sin(wp.y * 2.7 + wp.x * 1.3 - tt * 1.7) * 0.35);
          normal = normalize(normal + (viewMatrix * vec4(dn * 0.09 * uWave * (1.0 - iceM), 0.0)).xyz);`)
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
          float fres = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uSky * 1.08, fres * 0.75 * (1.0 - mud * 0.7));
          gl_FragColor.a = max(gl_FragColor.a, fres * 0.9);
          // Reflet du soleil : traînée scintillante sur les vaguelettes
          vec3 Vv = normalize(vViewPosition);
          vec3 Lv = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
          float sp = pow(max(dot(reflect(-Vv, normal), Lv), 0.0), 140.0);
          float spark = smoothstep(0.5, 0.9, vnoise(vWPos.xz * 7.0 + uTime * 0.9));
          gl_FragColor.rgb += uSunCol * sp * (0.5 + spark * 1.8) * (1.0 - iceM) * (1.0 - mud * 0.7);
          gl_FragColor.a = max(gl_FragColor.a, min(1.0, sp * 2.0));`)
        .replace('#include <fog_fragment>', '#include <fog_fragment>\n' + atmosGLSL('vWPos', 0.3, 0.55, 0.85));
    };
    this.water = new THREE.Mesh(geo, mat);
    this.water.receiveShadow = true;
    this.water.renderOrder = 2;
    this.water.userData.ao = true;
    this.water.name = 'water';
    this.group.add(this.water);

    // Fond sombre très large sous la mer (évite de voir le ciel à travers l'eau)
    const floorGeo = new THREE.PlaneGeometry(size, size); floorGeo.rotateX(-Math.PI / 2);
    this.floor = new THREE.Mesh(floorGeo, new THREE.MeshBasicMaterial({ color: 0x0d2a4a }));
    this.floor.position.y = BOTTOM - 0.05;
    this.group.add(this.floor);
  }

  /** La lave (surface animée, coulées, halos, lumière) est gérée par le module Volcano. */
  buildLava() { this.engine.volcano?.build(this.grid); }


  update(dt, t) {
    // La banquise flotte : elle suit les crues
    if (this.ice && this.water) this.ice.position.y = this.water.position.y;
  }
}
