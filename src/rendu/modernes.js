// modernes.js de web_engine (modernes0.js, copié tel quel : l'assembleur modele() et animer(), et les aides de dessin) dont les
// installations (BAT), les quartiers (QBAT) et la ferme sont celles du moteur 3D (../engine/InstallationsEnergie.js, InstallationsEau.js).
// L'usage ne change pas : modele(BAT.usine, graine) puis animer(m) ; le dessin confie le modèle au lot, que fige() (toon.js) monte tel quel.
import { ENERGIE } from '../engine/InstallationsEnergie.js';
import { EAU } from '../engine/InstallationsEau.js';
import { makeRng } from '../engine/noise.js';
import { modeleRefait } from './refaits.js';
import { BAT as BAT0, QBAT as QBAT0 } from './modernes0.js';
export * from './modernes0.js';

const INST = { ...ENERGIE, ...EAU };
let n = 0;
// (la graine de modele() n'arrive pas jusqu'au dessin : les variantes tournent, quatre par clé)
const dessin = (cle, fabrique) => (L, ex) => {
  const v = n++ % 4; L.refait = { cle: `mod|${cle}|${v}`, fabrique: () => fabrique(makeRng(cle + v)) };
  for (const e of modeleRefait(L.refait.cle, L.refait.fabrique).m.emitters) ex.fum?.push([e.x * 10, e.y * 10, e.z * 10, e.type === 'steam']);
};
const relais = (O) => Object.fromEntries(Object.keys(O).map(cle => [cle, INST[cle] ? dessin(cle, INST[cle]) : O[cle]]));
export const BAT = relais(BAT0), QBAT = relais(QBAT0);
/** La ferme : cultures, ou élevage. */
export const bFerme = (L, elevage, ex) => dessin('ferme' + (elevage ? 'E' : 'C'), rng => ENERGIE.ferme(rng, !!elevage))(L, ex);
