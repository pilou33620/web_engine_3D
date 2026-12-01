// toon.js de web_engine (toon0.js, copié tel quel) avec les matériaux du moteur 3D : pas d'ombrage en trois tons ni de contours,
// mais le matériau commun du moteur (facettes plates, neige, brume, nuit, brouillard de guerre). Tout ce que les modules de
// web_engine assemblent est ainsi rendu comme le reste du plateau.
import * as THREE from '../three/three.module.js';
import { surfaceMaterial } from '../engine/shared.js';
import { fusion, put as put0, sphere as sphere0 } from './toon0.js';
import { refait } from './refaits.js';
export * from './toon0.js';

const surface = (opts) => { const m = surfaceMaterial(opts); m.flatShading = true; return m; };
/** Matériau des pièces (couleurs par sommet). */
export const MAT = surface({ snow: true, roughness: 0.7, rim: true });
/** Les contours ne sont pas dessinés. */
export const CONT = new THREE.MeshBasicMaterial({ visible: false });
/** Un matériau d'une seule couleur (drapeaux, eau, voiles…). */
export const toon = (couleur, extra = {}) => { const m = surface({ roughness: 0.8 }); m.vertexColors = false; m.color.set(couleur); m.setValues(extra); return m; };
/** Fige un lot en un groupe (les pièces seulement : le moteur ne dessine pas de contours), ajouté à parent s'il est donné. */
export function fige(L, parent = null, mat = MAT) {
  if (L.refait) { const g = refait(L.refait.cle, L.refait.fabrique, 0, mat === MAT ? undefined : mat); parent?.add(g); return g; } // un modèle du moteur (antiques.js)
  const grp = new THREE.Group();
  if (L.g.length) { const m = new THREE.Mesh(fusion(L.g), mat); m.castShadow = m.receiveShadow = true; grp.add(m); }
  if (parent) parent.add(grp);
  return grp;
}
/** Ajoute une pièce au lot (voir toon0.js), sans son contour : le moteur n'en dessine pas. */
export const put = (L, geo, col, x, y, z, ry, ep) => put0(L, geo, teinte(geo, col), x, y, z, ry, 0);

// ── Accord avec le décor du moteur (les modèles de web_engine restent copiés tels quels) : arbres de quartier ronds et aux teintes
// des arbres du décor, sapins bleu nuit, dalle de parcelle fondue dans l'herbe au lieu d'un grand pavé clair.
const TEINTES = { 0x5fae3e: 0x8fb63c, 0x3e7f34: 0x2f5a58, 0x4c9440: 0x356a5c };
const HERBE_DALLE = new THREE.Color(0x9fb44a), _t = new THREE.Color();
const estDalle = (g) => g.type === 'CylinderGeometry' && g.parameters.radialSegments === 6 && g.parameters.radiusTop === 9 && g.parameters.height === 0.25; // solQ de modeles.js
const teinte = (geo, col) => estDalle(geo) && col !== 0xeef2f6 ? _t.set(col).lerp(HERBE_DALLE, 0.55).getHex() : TEINTES[col] ?? col;
/** Une sphère : les boules d'arbre (grandes, peu détaillées chez web_engine) sont arrondies. */
export const sphere = (r, d = 1) => sphere0(r, d < 2 && r >= 0.6 ? 2 : d);
