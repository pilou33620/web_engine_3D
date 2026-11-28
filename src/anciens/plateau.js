// Remplace plateau.js de web_engine : le terrain est celui du moteur 3D.
import { caseA, cellule, geo, MER } from './scene.js';

/** Hauteur d'une case dans le repère de web_engine (sa mer est à MER, celle du moteur à 0). */
export const hauteur = i => { const c = cellule(i); return c ? (c.h < 0 ? Math.min(MER, c.h + MER) : c.h + MER) : -0.55; };
export const dessus = i => Math.max(hauteur(i), MER + 0.02);
export const hauteurEn = (x, z) => { const i = caseA(x, z); return i < 0 ? -0.55 : hauteur(i); };
export const solEn = (x, z) => Math.max(hauteurEn(x, z), MER);
/** Terrain de web_engine : moins de 3, c'est de l'eau (0 mer, 1 haut-fond) ; 4 prairie, 9 montagne. */
export const TERRE = t => t >= 3;
let C = null;
export function nouvelleCarte() {
  const terrain = new Int8Array(geo.l * geo.h);
  for (let i = 0; i < terrain.length; i++) { const c = cellule(i); terrain[i] = !c || c.h < -0.3 ? 0 : c.h < 0 ? 1 : c.lava || c.h > 1.4 ? 9 : 4; }
  C = { l: geo.l, h: geo.h, terrain, rivieres: [] };
}
export const carte = () => C;
export const presRiviere = () => false;
export const pointsRiviere = () => [];
export const secher = () => {};
