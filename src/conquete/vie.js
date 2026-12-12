// Remplace vie.js de web_engine : c'est vie0.js (vie.js copié tel quel : passants, charrettes, voyageurs, troupeaux, barques,
// faune des lisières, travaux des champs, métiers, foule des villes, lucioles, fenêtres la nuit), avec le climat tenu par la
// météo et l'heure du moteur, et des fumées qui sont les particules du moteur.
import { leMoteur, MER } from './scene.js';
import { climat } from './vie0.js';
export * from './vie0.js';

const GENRE = { blanche: 'exhaust', noire: 'smoke', poudre: 'exhaust', poussiere: 'exhaust' };
/** Une bouffée de fumée (repère de web_engine) : une particule du moteur. */
export function bouffee(x, y, z, genre = 'blanche') { leMoteur()?.particles?.emit(GENRE[genre] || 'exhaust', x, y - MER, z); }
Object.assign(climat, { marche: true, marcheForce: true, eclair: 0, neigeSol: 0, phase: 'jour', p: 0 });
let debut = 0;
/** À chaque image : le climat de web_engine d'après le moteur. */
export function majClimat() {
  const e = leMoteur(), W = e?.weather?.s, A = e?.ambiance?.s;
  if (W) {
    climat.vent = W.wind; climat.dir = W.windDir; climat.pluie = W.rain > 0.3; climat.neige = W.snow > 0.3; climat.gel = W.frost || 0;
    climat.genre = W.storm > 0.5 ? 'orage' : W.rain > 0.3 ? 'pluie' : W.snow > 0.3 ? 'neige' : W.heat > 0.5 ? 'canicule' : W.fog > 0.6 ? 'brouillard' : 'soleil';
    climat.neigeSol = W.snow > 0.3 ? 1 : 0; climat.pluieForte = W.rain > 0.8;
  }
  if (A) { climat.nuit = A.night; climat.jour = 1 - A.night; climat.heure = A.night > 0.5 ? 'nuit' : 'jour'; }
  // la phase du jour et le temps écoulé depuis son début (l'allumeur de réverbères, la sortie de l'école, le marché s'y règlent)
  const h = e?.ambiance?.hour ?? 12, phase = h < 5 || h >= 21 ? 'nuit' : h < 7.5 ? 'aube' : h < 18.5 ? 'jour' : 'crepuscule', t = e?.time || 0;
  if (phase !== climat.phase) { climat.phase = phase; debut = t; }
  climat.p = t - debut; climat.aube = phase === 'aube' || phase === 'crepuscule' ? 1 - Math.abs(climat.nuit - 0.5) * 2 : 0;
}
