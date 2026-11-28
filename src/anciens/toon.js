// toon.js de web_engine (toon0.js, copié tel quel) avec les matériaux de ce moteur : pas d'ombrage en trois tons ni de contours,
// mais le matériau commun (facettes plates, neige, brume, nuit). Tout ce que web_engine assemble est ainsi rendu comme le reste.
import * as THREE from 'three';
import { surfaceMaterial } from '../engine/shared.js';
import { fusion } from './toon0.js';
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
