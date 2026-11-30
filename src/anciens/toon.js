// toon.js de web_engine (toon0.js, copié tel quel) avec les matériaux de ce moteur : pas d'ombrage en trois tons ni de contours,
// mais le matériau commun (facettes plates, neige, brume, nuit). Tout ce que web_engine assemble est ainsi rendu comme le reste.
import * as THREE from 'three';
import { surfaceMaterial } from '../engine/shared.js';
import { fusion, put as put0, sphere as sphere0 } from './toon0.js';
export * from './toon0.js';

const surface = (opts) => { const m = surfaceMaterial(opts); m.flatShading = true; return m; };
/** Matériau des pièces (couleurs par sommet). */
export const MAT = surface({ snow: true, roughness: 0.7, rim: true });
/** Les contours ne sont pas dessinés. */
export const CONT = new THREE.MeshBasicMaterial({ visible: false });
/** Un matériau d'une seule couleur (drapeaux, eau, voiles…). */
export const toon = (couleur, extra = {}) => { const m = surface({ roughness: 0.8 }); m.vertexColors = false; m.color.set(couleur); m.setValues(extra); return m; };
export function fige(L, parent = null, mat = MAT) {
  const grp = new THREE.Group();
  if (L.g.length) { const m = new THREE.Mesh(fusion(L.g), mat); m.castShadow = m.receiveShadow = true; grp.add(m); }
  if (L.o.length) grp.add(new THREE.Mesh(fusion(L.o), CONT));
  if (parent) parent.add(grp);
  return grp;
}

// ── Accord avec le décor du moteur (les modèles de web_engine restent copiés tels quels) : arbres de quartier ronds et aux teintes
// des arbres du décor, sapins bleu nuit, dalle de parcelle fondue dans l'herbe au lieu d'un grand pavé clair.
const TEINTES = { 0x5fae3e: 0x8fb63c, 0x3e7f34: 0x2f5a58, 0x4c9440: 0x356a5c };
const HERBE_DALLE = new THREE.Color(0x9fb44a), _t = new THREE.Color();
const estDalle = (g) => g.type === 'CylinderGeometry' && g.parameters.radialSegments === 6 && g.parameters.radiusTop === 9 && g.parameters.height === 0.25; // solQ de modeles.js
const teinte = (geo, col) => estDalle(geo) && col !== 0xeef2f6 ? _t.set(col).lerp(HERBE_DALLE, 0.55).getHex() : TEINTES[col] ?? col;
/** Une sphère : les boules d'arbre (grandes, peu détaillées chez web_engine) sont arrondies. */
export const sphere = (r, d = 1) => sphere0(r, d < 2 && r >= 0.6 ? 2 : d);
export const put = (L, geo, col, ...r) => put0(L, geo, teinte(geo, col), ...r);
