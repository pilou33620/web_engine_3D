// antiques.js de web_engine (antiques0.js, copié tel quel) dont les bâtiments gaulois et romains et les armées antiques sont ceux du
// moteur 3D (../engine/Empire.js). L'usage ne change pas : modele(ANT.hutte, graine) puis animer(m) ; le dessin confie le modèle au
// lot, que fige() (toon.js) monte tel quel. Ce que le moteur n'a pas redessiné (marché gaulois, cavaleries, archers, bivouacs) reste d'origine.
import { REFAITS, troupesDe } from '../engine/Empire.js';
import { makeRng } from '../engine/noise.js';
import { modeleRefait } from './refaits.js';
import { ANT as ANT0, ANTIQUES } from './antiques0.js';
export * from './antiques0.js';

const dessin = (cle, fabrique) => (L, ex) => {
  L.refait = { cle: 'ant|' + cle, fabrique };
  for (const e of modeleRefait(L.refait.cle, fabrique).m.emitters) ex.fum?.push([e.x * 10, e.y * 10, e.z * 10, e.type === 'steam']);
};
const ARMEES = { phalange: 'gaulois', char: 'gaulois', legion: 'romain', tortue: 'romain', onagre: 'romain' };
export const ANT = { ...ANT0 };
for (const { cle, groupe } of ANTIQUES) {
  const ep = /Gaul|gaul/.test(groupe) ? 'gaulois' : 'romain', R = ARMEES[cle] ? troupesDe(ARMEES[cle])[cle] : REFAITS[ep][cle];
  if (R && (ARMEES[cle] || !/Armée/.test(groupe))) ANT[cle] = dessin(cle, () => R(makeRng(cle), 0, '#2f5fa8'));
}
