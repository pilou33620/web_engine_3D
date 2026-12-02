// Les bâtiments redessinés pour le moteur (../engine/Empire.js : 1700 à 1816, Gaule et Rome), servis aux jeux à la place de ceux de
// web_engine : même contrat que maillageBatiment — { mesh (groupe à l'échelle 0,1), anim (fumées), boites, rel } — avec leurs pièces
// animées et leurs fenêtres qui s'allument la nuit. Seule une clé inconnue du moteur passe encore par modeles0.js.
// (La vie des quartiers de web_engine, calée sur les relevés « rel » des anciens volumes, ne s'accroche pas à ces bâtiments.)
import { maillageBatiment as ancien } from './modeles0.js';
import { refait } from './refaits.js';
import { makeRng } from '../engine/noise.js';
import { REFAITS, ruine } from '../engine/Empire.js';

const ALIAS = { mine: 'mine_fer' }; // (la mine de web_engine n'a pas de minerai : celle de fer)
/** id : l'identifiant du bâtiment, qui fixe sa variante (quatre par type ; l'hôtel de ville suit son niveau). */
export function maillageBatiment(o) {
  const ep = REFAITS[o.epoque] ? o.epoque : 'ancien', cle = ALIAS[o.cle] || o.cle, R = REFAITS[ep][cle]; // (époque inconnue : celle de 1700, comme web_engine)
  if (!R) return ancien(o);
  const v = o.cle === 'hotel' ? Math.max(0, (o.niveau || 1) - 1) : (o.id || 0) % 4, couleur = o.couleur || '#2f5fa8';
  const mesh = refait(`bat|${ep}|${cle}|${v}|${couleur}|${!!o.ruine}`, () => { const m = R(makeRng(`${ep}_${cle}${v}`), v, couleur); if (o.ruine) ruine(m); return m; }, (o.id || 0) * 1.7);
  return { mesh, anim: mesh.userData.modele.emitters.map(e => ({ type: 'fumee', pos: [e.x * 10, e.y * 10, e.z * 10], noire: e.type === 'dark' })), boites: [], rel: null };
}
