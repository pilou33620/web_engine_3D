// Remplace modernes.js de web_engine : les aides dont les modèles anciens ont besoin (recopiées telles quelles) et l'assembleur.
// Les bâtiments modernes ne sont pas repris ici.
import { lot, put, cyl, boite, sphere } from './toon.js';

const R = 10;
function arbre(L, x, z, s = 1) { put(L, cyl(.25, .3, 1.2 * s, 5), 0x7a5233, x, .6 * s, z); put(L, sphere(1.3 * s, 0), 0x5fae3e, x, 2 * s, z); }
const sol = (L, col) => put(L, cyl(R * .9, R * .9, .25, 6), col, 0, .12, 0, 0, 0);
function transfere(src, L, x, y, z) { for (const k of ['g', 'o']) for (const geo of src[k]) { geo.translate(x, y, z); L[k].push(geo); } }
function piece(L, ex, dessin, x, y, z, a, axe = 'y', amp = 1, v = 1, ph = 0) {
  if (ex?.pieces) { ex.pieces.push({ dessin, pos: [x, y, z], a, axe, amp, v, ph }); return; }
  const P = lot(); dessin(P); transfere(P, L, x, y, z);
}
const fum = (ex, ...f) => ex?.fum?.push(f);
const oiseaux = (L, ex, x, z, h, r, n = 3, col = 0x3a3a3a, v = .6) => piece(L, ex, P => {
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + k * .4, bx = Math.cos(a) * r, bz = Math.sin(a) * r, by = (k % 2) * .7;
    for (const c of [-1, 1]) put(P, boite(.5, .07, .2).rotateZ(c * .35).translate(c * .23, 0, 0), col, bx, by, bz, -a, 0); }
}, x, h, z, 'tourne', 'y', 1, v);
const arbreVent = (L, ex, x, z, s = 1, ph = 0) => piece(L, ex, P => arbre(P, 0, 0, s), x, 0, z, 'oscille', 'z', .07, 1.3, ph);
export { piece, oiseaux, fum, arbreVent, arbre, sol };

// ── assemblage et animation, comme modele() et animer() de web_engine, sans ce qui ne sert qu'aux bâtiments modernes
// (rotors, courant des lignes, fenêtres en points, grue de chantier)
import * as THREE from 'three';
import { fige, CONT } from './toon.js';
import { chaqueImage } from './scene.js';
import { bouffee } from './vie.js';
export const QBAT = {};
const CHANT = CONT; // shortcut: un modèle « en chantier » n'est pas dessiné en transparence, à reprendre si on en a besoin
/** Assemble un dessin (L, ex) : { groupe (une case de 10 → 1), fumees, pieces }. */
export function modele(dessin, graine = 1, { chantier = false } = {}) {
  const L = lot(), ex = { fum: [], rotors: [], courant: [], pieces: [], reflets: [], feux: [] };
  dessin(L, ex);
  const groupe = fige(L, null, chantier ? CHANT : undefined);
  const pieces = ex.pieces.map(p => { const P = lot(); p.dessin(P); const o = fige(P, groupe); o.position.set(...p.pos); return { ...p, o, base: o.position[p.axe] }; });
  groupe.scale.setScalar(1 / R);
  return { groupe, fumees: chantier ? [] : ex.fum, rotors: [], lumieres: null, courant: [], pieces, feux: [] };
}
const ANIMES = [];
export function animer(m) {
  m.groupe.updateMatrixWorld(true);
  const fumees = m.fumees.map(([x, y, z, vapeur]) => ({ p: new THREE.Vector3(x, y, z).applyMatrix4(m.groupe.matrixWorld), genre: vapeur ? 'blanche' : 'noire', t: Math.random() }));
  ANIMES.push({ m, fum: fumees });
  return m;
}
chaqueImage(dt => {
  const maintenant = performance.now();
  for (let i = ANIMES.length - 1; i >= 0; i--) {
    const a = ANIMES[i], { groupe, pieces } = a.m;
    if (!groupe.parent) { ANIMES.splice(i, 1); continue; }
    for (const f of a.fum) if ((f.t -= dt) < 0) { f.t = 0.7; bouffee(f.p.x, f.p.y, f.p.z, f.genre); }
    for (const p of pieces) {
      const f = Math.sin(maintenant / 1000 * p.v + p.ph);
      if (p.a === 'tourne') p.o.rotation[p.axe] += dt * p.v;
      else if (p.a === 'oscille') p.o.rotation[p.axe] = f * p.amp;
      else if (p.a === 'glisse') p.o.position[p.axe] = p.base + f * p.amp;
      else if (p.a === 'pulse') p.o.scale.setScalar(1 + f * p.amp);
      else if (p.a === 'marche') { p.o.position[p.axe] = p.base + f * p.amp; p.o.position.y = p.pos[1] + Math.abs(Math.sin(maintenant / 1000 * 6)) * .3; }
      else if (p.a === 'chemin') {
        const c = p.axe, u = ((maintenant / 1000 * p.v + p.ph) % 1) * c.length, i = u | 0, k = u - i, A = c[i], B = c[(i + 1) % c.length];
        p.o.position.set(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k);
        if (B[0] !== A[0] || B[2] !== A[2]) p.o.rotation.y = Math.atan2(A[2] - B[2], B[0] - A[0]);
        p.o.visible = A[3] !== 0;
      } else if (p.a === 'rare') {
        const t = maintenant / 1000; p.o.visible = (t * p.v + p.ph) % 1 < p.amp;
        if (p.o.visible) { const j = p.pos[0] * 1.7 + p.pos[2] * 2.3; p.o.rotation.y = Math.sin(t * 9 + j) * .6; p.o.position.y = p.pos[1] + Math.abs(Math.sin(t * 12 + j)) * .3; }
      }
      else if (p.a === 'coule') p.o.position[p.axe] = p.base + (((maintenant / 1000 * p.v + p.ph) % 1) - .5) * 2 * p.amp;
      else p.o.visible = f > 0;
    }
  }
});
