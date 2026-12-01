// agents.js de web_engine (agents0.js, copié tel quel) dont les figurines d'agent sont celles du moteur 3D (../engine/Empire.js).
// (Les scènes de mission — sceneMission — restent celles de web_engine.)
import { REFAITS, troupesDe } from '../engine/Empire.js';
import { makeRng } from '../engine/noise.js';
import { refait } from './refaits.js';
import { TYPES_AGENT } from './agents0.js';
export * from './agents0.js';

/** Un agent (espion, gentilhomme, prêtre, diplomate) aux couleurs de son royaume, dans le costume de son époque.
 *  shortcut: marche, cache et niveau sont notés dans userData mais ne changent pas le dessin, à reprendre si un jeu les montre. */
export function maillageAgent({ type = 'espion', couleur = '#3b6fd1', epoque = 'ancien', marche = false, cache = false, niveau = 1 } = {}) {
  const t = TYPES_AGENT.includes(type) ? type : 'espion', ep = REFAITS[epoque] ? epoque : 'ancien';
  const g = refait(`agent|${t}|${ep}|${couleur}`, () => troupesDe(ep)['agent_' + t](makeRng(t), 0, couleur));
  Object.assign(g.userData, { agent: true, type: t, niveau, marche: !!marche, cache: !!cache }); return g;
}
/** Retire un agent de la scène. */
export function jeterAgent(grp) { grp?.parent?.remove(grp); }
