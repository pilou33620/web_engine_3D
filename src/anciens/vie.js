// Remplace vie.js de web_engine : les fumées sont les particules du moteur, le climat suit sa météo et son heure.
import { leMoteur, MER } from './scene.js';

export const climat = { genre: 'soleil', froid: false, vent: 0.3, dir: 0, pluie: false, neige: false, gel: 0, saison: 2, heure: 'jour', jour: 1, aube: 0, nuit: 0, pollution: 0, eauSale: 0 };
const GENRE = { blanche: 'exhaust', noire: 'smoke', poudre: 'exhaust', poussiere: 'exhaust' };
export function bouffee(x, y, z, genre = 'blanche') { leMoteur()?.particles?.emit(GENRE[genre] || 'exhaust', x, y - MER, z); }
/** À chaque image : le climat de web_engine d'après le moteur. */
export function majClimat() {
  const e = leMoteur(), W = e?.weather?.s, A = e?.ambiance?.s;
  if (W) { climat.vent = W.wind; climat.dir = W.windDir; climat.pluie = W.rain > 0.3; climat.neige = W.snow > 0.3; }
  if (A) { climat.nuit = A.night; climat.jour = 1 - A.night; climat.heure = A.night > 0.5 ? 'nuit' : 'jour'; }
}
