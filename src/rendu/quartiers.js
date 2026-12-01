// quartiers.js de web_engine (quartiers0.js, copié tel quel : sa vie s'accroche aux relevés des bâtiments d'origine, il n'en trouve plus
// sur ceux du moteur) complété par la vie des quartiers du moteur (../engine/Anciens.js) autour des bâtiments redessinés : promeneurs,
// linge, jour de marché, réverbères et allumeur.
import { posCase } from './scene.js';
import { dessus } from './plateau.js';
import { vivant } from './refaits.js';
import { REFAITS } from '../engine/Empire.js';
import { majQuartiers as maj0 } from './quartiers0.js';
export * from './quartiers0.js';

let cle = '';
export function majQuartiers(etat) {
  maj0(etat);
  const ep = etat?.epoque?.cle || 'ancien', B = (etat?.batiments || []).filter(b => !(b.reste > 0) && REFAITS[ep]?.[b.cle]), k = ep + '|' + B.map(b => b.case + b.cle).join(',');
  if (k === cle) return; cle = k;
  vivant(ep).quartier(B.slice(0, 60).map(b => { const p = posCase(b.case); return { x: p.x, h: dessus(b.case), z: p.z, cle: b.cle }; })); // shortcut: 60 bâtiments au plus, à borner par la distance au regard si les villes grossissent
}
