// modeles.js de web_engine (modeles0.js, copié tel quel) dont les bâtiments, les armées et les troupes sont ceux du moteur 3D
// (../engine/Empire.js) : tout module, tout jeu qui importe d'ici les reçoit redessinés, sans rien changer à ses appels.
import { troupesDe } from '../engine/Empire.js';
import { makeRng } from '../engine/noise.js';
import { refait } from './refaits.js';
export * from './modeles0.js';
export { maillageBatiment } from './batiments.js';

const ERES = ['ancien', 'ancien', 'lumieres', 'empire', 'industrie', 'industrie']; // l'époque dessinée pour chaque palier militaire (PALIERS)
const troupe = (cle, couleur, palier) => { const ep = ERES[Math.max(0, Math.min(5, palier | 0))]; return refait(`troupe|${cle}|${ep}|${couleur}`, () => troupesDe(ep)[cle](makeRng(cle), 0, couleur)); };
/** L'armée d'un royaume à son palier : ligne, cavalerie, canons, drapeau. */
export const maillageArmee = (couleur, palier = 0) => troupe('armee', couleur, palier);
/** La garde d'une petite place : un régiment à pied, sans cavalerie ni canons. */
export const maillageGarde = (couleur, palier = 0) => troupe('armee_garde_pied', couleur, palier);
/** Une troupe en campagne : à cheval si la cavalerie y domine, sinon l'armée de ligne.
 *  shortcut: la composition fine (armes) et le pas de marche de web_engine ne sont pas repris, à refaire si un jeu en dépend. */
export function maillageTroupe({ couleur = '#3b6fd1', palier = 0, armes = { inf: 1 } } = {}) {
  const g = troupe((armes.cav || 0) > (armes.inf || 0) + (armes.art || 0) ? 'armee_garde_cheval' : 'armee', couleur, palier);
  Object.assign(g.userData, { troupe: true, compo: armes, avance: false }); return g;
}
/** Retire une troupe de la scène (ses géométries restent en cache, partagées). */
export function jeterTroupe(grp) { grp?.parent?.remove(grp); }
