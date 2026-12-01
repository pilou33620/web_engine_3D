// Les bâtiments redessinés pour le moteur (../engine/Empire.js : 1700 à 1816, Gaule et Rome), servis aux jeux à la place de ceux de
// web_engine : même contrat que maillageBatiment — { mesh (groupe à l'échelle 0,1), anim (fumées), boites, rel } — avec leurs pièces
// animées et leurs fenêtres qui s'allument la nuit. Les autres clés et époques passent par modeles0.js.
// (La vie des quartiers de web_engine, calée sur les relevés « rel » des anciens volumes, ne s'accroche pas à ces bâtiments.)
import { maillageBatiment as ancien } from './modeles0.js';
import { refait } from './refaits.js';
import { makeRng } from '../engine/noise.js';
import { REFAITS, ruine } from '../engine/Empire.js';

/** id : l'identifiant du bâtiment, qui fixe sa variante (quatre par type ; l'hôtel de ville suit son niveau). */
export function maillageBatiment(o) {
  const R = REFAITS[o.epoque]?.[o.cle];
  if (!R) return ancien(o);
  const v = o.cle === 'hotel' ? Math.max(0, (o.niveau || 1) - 1) : (o.id || 0) % 4, couleur = o.couleur || '#2f5fa8';
  const mesh = refait(`bat|${o.epoque}|${o.cle}|${v}|${couleur}|${!!o.ruine}`, () => { const m = R(makeRng(`${o.epoque}_${o.cle}${v}`), v, couleur); if (o.ruine) ruine(m); return m; }, (o.id || 0) * 1.7);
  return { mesh, anim: mesh.userData.modele.emitters.map(e => ({ type: 'fumee', pos: [e.x * 10, e.y * 10, e.z * 10], noire: e.type === 'dark' })), boites: [], rel: null };
}
