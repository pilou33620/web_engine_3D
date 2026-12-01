// antiques.js de web_engine (antiques0.js, copié tel quel) dont les bâtiments gaulois et romains et les armées antiques sont ceux du
// moteur 3D (../engine/Empire.js). L'usage ne change pas : modele(ANT.hutte, graine) puis animer(m) ; le dessin confie le modèle au
// lot, que fige() (toon.js) monte tel quel.
import { REFAITS, troupesDe } from '../engine/Empire.js';
import { makeRng } from '../engine/noise.js';
import { modeleRefait } from './refaits.js';
import { ANT as ANT0, ANTIQUES } from './antiques0.js';
export * from './antiques0.js';

const dessin = (cle, fabrique) => (L, ex) => {
  L.refait = { cle: 'ant|' + cle, fabrique };
  for (const e of modeleRefait(L.refait.cle, fabrique).m.emitters) ex.fum?.push([e.x * 10, e.y * 10, e.z * 10, e.type === 'steam']);
};
export const ANT = { ...ANT0 };
for (const { cle, groupe } of ANTIQUES) {
  const ep = /gaul/i.test(groupe) ? 'gaulois' : 'romain', R = REFAITS[ep][cle] || troupesDe(ep)[cle];
  if (R) ANT[cle] = dessin(cle, () => R(makeRng(cle), 0, '#2f5fa8'));
}
