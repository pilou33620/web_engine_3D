// L'ombrage gardé dans les modèles (ombrage.js) : une cour entre deux murs est plus sombre que le sol dégagé, un toit reste clair, un dessous est
// sombre ; les grands triangles de sol sont coupés sans trou ni recouvrement (même surface).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ombrager } from '../src/engine/ombrage.js';
import { compacter } from '../src/engine/shared.js';
const boite = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed().translate(x, y, z); g.deleteAttribute('uv'); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(108).fill(0.5), 3)); return g; };
const g = mergeGeometries([boite(1.6, 0.04, 1.6, 0, 0, 0), boite(0.1, 0.4, 0.8, -0.1, 0.22, 0), boite(0.1, 0.4, 0.8, 0.1, 0.22, 0)]);
const aire = (g) => { const p = g.attributes.position.array, a = new THREE.Vector3(), b = a.clone(), c = a.clone(); let s = 0; for (let i = 0; i < p.length; i += 9) { a.fromArray(p, i); b.fromArray(p, i + 3).sub(a); c.fromArray(p, i + 6).sub(a); s += b.cross(c).length() / 2; } return s; };
const s0 = aire(g), n0 = g.attributes.position.count; ombrager([g]);
const P = g.attributes.position.array, N = g.attributes.normal.array, A = g.attributes.creux.array, moy = (f) => { let s = 0, n = 0; A.forEach((a, i) => { if (f(P[3 * i], P[3 * i + 1], P[3 * i + 2], N[3 * i + 1])) { s += a; n++; } }); return n ? Math.round(s / n) : NaN; };
const cour = moy((x, y, z, n) => n > 0.9 && y < 0.1 && Math.abs(x) < 0.05 && Math.abs(z) < 0.3), large = moy((x, y, z, n) => n > 0.9 && y < 0.1 && Math.abs(x) > 0.5), toit = moy((x, y, z, n) => n > 0.9 && y > 0.4), dessous = moy((x, y, z, n) => n < -0.9);
const mal = [cour < 150 || `cour ${cour}`, large > 245 || `sol dégagé ${large}`, toit > 245 || `toit ${toit}`, dessous < 120 || `dessous ${dessous}`, Math.abs(aire(g) - s0) < 1e-4 * s0 || `surface ${aire(g)} au lieu de ${s0}`, g.attributes.position.count > n0 || 'sol non coupé', compacter(g).attributes.color.array[3] === A[0] || 'compacter'].filter(x => x !== true);
if (mal.length) { console.error('ÉCHEC ombrage :', mal.join(' ; ')); process.exit(1); }
console.log(`OK ombrage : cour ${cour}, sol dégagé ${large}, toit ${toit}, dessous ${dessous} (sur 255), ${g.attributes.position.count / 3} triangles`);
