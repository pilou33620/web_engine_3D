// modernes.js de web_engine (modernes0.js, copié tel quel : l'assembleur modele() et animer(), et les aides de dessin) dont les
// installations (BAT), les quartiers (QBAT) et la ferme sont celles du moteur 3D (../engine/InstallationsEnergie.js, InstallationsEau.js).
// L'usage ne change pas : modele(BAT.usine, graine) puis animer(m) ; le dessin confie le modèle au lot, que fige() (toon.js) monte tel quel.
import { ENERGIE } from '../engine/InstallationsEnergie.js';
import { EAU } from '../engine/InstallationsEau.js';
import { makeRng } from '../engine/noise.js';
import { modeleRefait, dansLot } from './refaits.js';
import { toitRefait, dalleRefaite, cablesRefaits } from './refaits_divers.js';
import { BAT as BAT0, QBAT as QBAT0, pylone } from './modernes0.js';
import { releve } from './batiments.js';
export * from './modernes0.js';

const INST = { ...ENERGIE, ...EAU };
let n = 0;
// (la graine de modele() n'arrive pas jusqu'au dessin : les variantes tournent, quatre par clé)
const dessin = (cle, fabrique) => (L, ex) => {
  const v = n++ % 4; L.refait = { cle: `mod|${cle}|${v}`, fabrique: () => releve(() => fabrique(makeRng(cle + v))) }; // (releve : les places des panneaux solaires)
  const { m } = modeleRefait(L.refait.cle, L.refait.fabrique);
  for (const e of m.emitters) ex.fum?.push([e.x * 10, e.y * 10, e.z * 10, e.type === 'steam']);
  for (const p of m.rel.panneaux) ex.reflets?.push(p);  // l'éclat du soleil sur chaque panneau (crises.js, par modele() de modernes0.js)
};
const relais = (O) => Object.fromEntries(Object.keys(O).map(cle => [cle, INST[cle] ? dessin(cle, INST[cle]) : O[cle]]));
export const BAT = relais(BAT0), QBAT = relais(QBAT0);
/** La ferme : cultures, ou élevage. */
export const bFerme = (L, elevage, ex) => dessin('ferme' + (elevage ? 'E' : 'C'), rng => ENERGIE.ferme(rng, !!elevage))(L, ex);
// un tronçon de ligne qui traverse la case (selon z) : deux supports et leurs conducteurs ; ex.courant : où modele() fait courir le courant
for (const [kv, s] of [[15, .8], [63, .58], [225, .78], [400, 1]]) BAT['ligne' + kv] = (L, ex) => {
  for (const z of [-4.5, 4.5]) pylone(L, 0, 0, z, 0, kv);
  dansLot(L, g => cablesRefaits(g, kv, s)); for (const k of [-1, 1]) ex?.courant?.push([k * 3.3 * s, 8.4 * s]);
};
/** Un toit à deux pans posé en (x, y, z) : largeur w (selon x), faîtage de longueur d (selon z), hauteur h ; ry tourne le tout (unités de 10 par case). */
export function toit(L, w, d, h, col, x, y, z, ry = 0) { dansLot(L, g => toitRefait(g, w / 10, d / 10, h / 10, col), x, z, ry, y); }
/** La dalle hexagonale de la case, sous un modèle. */
export const sol = (L, col) => dansLot(L, g => dalleRefaite(g, col));
