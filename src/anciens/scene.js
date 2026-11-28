// Remplace scene.js de web_engine : les modèles anciens n'ont besoin que de three.js et de ces aides (aucune scène, aucun canevas).
import * as THREE from 'three';
export { THREE };
export const SQ3 = Math.sqrt(3);
export function hache(a, b = 0, c = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export const qualite = { niveau: 'normal' };
export const chaqueImage = () => {}; // les animations sont celles de Buildings.js
