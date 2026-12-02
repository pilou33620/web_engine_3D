// Lot « cité » (troisième passe) : les dernières pièces que quartiers0.js et chroniques.js taillaient dans une boîte ou un cône de
// web_engine, redessinées avec la géométrie du moteur. Chacune garde l'encombrement de l'ancienne (les appelants la posent et
// l'étirent par instance, sans rien savoir de sa forme). Branché par outils/patchs/cite.mjs.
// (Ne dépend que du moteur : s'importe dans Node pour être vérifié.)
import { geoDe } from '../engine/models.js';

/** Un volet à persiennes dans le cube unité centré (quartiers0.js l'étire à la demi-largeur de la fenêtre) : montants, traverses, lames
 *  inclinées, barre et penture. La couleur vient de l'instance. */
export const voletCite = () => geoDe(g => {
  for (const s of [-1, 1]) g.box(0.12, 1, 1, 0, { x: s * 0.44, y: -0.5 });                                   // les montants
  for (const y of [-0.5, -0.04, 0.42]) g.box(0.76, 0.08, 1, 0, { y });                                        // traverses basse, du milieu, haute
  for (let k = 0; k < 8; k++) g.box(0.76, 0.045, 0.5, 0, { y: -0.34 + k * 0.085 + (k > 3 ? 0.06 : 0), rx: 0.5 }); // les lames
  g.box(0.2, 0.03, 0.3, 0, { x: -0.3, y: 0.3, z: 0.5 }); g.box(0.2, 0.03, 0.3, 0, { x: -0.3, y: -0.36, z: 0.5 }); // les pentures
});

/** Un voilage dans le cube unité centré (étiré à la fenêtre, épais d'un centième) : la tringle, des plis qui avancent et reculent,
 *  un ourlet en festons. */
export const voilageCite = () => geoDe(g => {
  g.box(1.06, 0.04, 2.4, 0, { y: 0.47 });
  for (let k = 0; k < 6; k++) { const h = 0.9 + (k % 2) * 0.06 + (k === 2 ? 0.04 : 0); g.box(0.19, h, 1, 0, { x: -0.42 + k * 0.168, y: 0.47 - h, z: (k % 2 ? 1 : -1) * 0.9, ry: (k % 2 ? 1 : -1) * 0.02 }); }
});

/** Une flamme de rayon 1, haute de h, le pied en y = 0 (incendies et torches de chroniques.js, étirée par instance) : le pied renflé,
 *  la langue du milieu, deux langues qui s'en écartent. */
export const flammeCite = (h = 2.4) => geoDe(g => {
  g.cyl(1, 0.6, h * 0.22, 6, 0); g.cone(1, h * 0.78, 6, 0, { y: h * 0.22 });
  for (const k of [-1, 1]) g.cone(0.42, h * 0.5, 5, 0, { x: k * 0.52, y: h * 0.1, z: k * 0.2, rz: -k * 0.3 });
});
