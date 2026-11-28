// Remplace modernes.js de web_engine : seulement les six aides dont antiques.js a besoin (recopiées telles quelles).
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
