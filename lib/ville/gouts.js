// ─────────────────────────────────────────────────────────────
//  Les goûts changent (option « vie ») : en 2030, on rêve d'une maison et de rouler sans bouchon ; peu à peu, jusqu'en 2060, de vélos et de parcs.
//  Rien à régler : une ville qui suit ces envies gagne jusqu'à 3 points de bonheur, celle qui les ignore en perd jusqu'à 3. Les îles de l'IA suivent aussi. Rien de plus dans la sauvegarde : tout se lit sur la date et la ville.
// ─────────────────────────────────────────────────────────────
import { cyclables, cycler, peutCycler } from './transports.js';

/** duree : les mois pour passer d'un monde à l'autre ; points : ce que les envies donnent ou ôtent au plus ; velos : la part des habitants à vélo qui comble tout le monde ; parc : les habitants qu'un parc contente ; plus : les vélos en plus, sur les mêmes pistes, à la fin. */
export const GOUTS = { duree: 360, points: 3, velos: 0.12, parc: 2500, plus: 0.6, pistes: 0.3 };
const borne = (x) => Math.max(0, Math.min(1, x)), VERTS = ['parc', 'reserve', 'bassin'];
const ENVIES = {
  maisons: { icone: '🏡', nom: 'Des maisons', aide: 'des quartiers résidentiels de niveau 1 ou 2', avant: 0.5, apres: 0.15 },
  voitures: { icone: '🚗', nom: 'Rouler sans bouchon', aide: 'des avenues, des bus et des trams', avant: 0.4, apres: 0.1 },
  parcs: { icone: '🌳', nom: 'Des parcs', aide: 'un parc ou une réserve de plus', avant: 0.07, apres: 0.4 },
  velos: { icone: '🚲', nom: 'Des vélos', aide: 'des pistes cyclables qui se suivent', avant: 0.03, apres: 0.35 },
};
/** Où en sont les goûts : 0 en 2030, 1 à partir de 2060. */
export const epoque = (m) => borne(m.mois / GOUTS.duree);
/** Combien chaque envie est comblée, de 0 à 1. */
function comble(ile, t = ile._t) {
  const A = ile.quartiers.filter(q => q.etat === 'actif'), L = A.filter(q => q.type === 'residentiel');
  return { maisons: L.length ? L.filter(q => q.niveau < 3).length / L.length : 1, voitures: borne((1.6 - t.congestion) / 0.8), parcs: borne(A.filter(q => VERTS.includes(q.type)).length * GOUTS.parc / Math.max(GOUTS.parc, ile.pop)), velos: borne(t.velos / Math.max(1, ile.pop) / GOUTS.velos) };
}
/** Les envies du moment, de la plus forte à la plus faible : [{ id, icone, nom, aide, poids (0 à 1), sens (1 : elle monte, −1 : elle baisse), comble (0 à 1) }]. */
export function envies(m, ile, t = ile._t) {
  const p = epoque(m), K = comble(ile, t);
  return Object.entries(ENVIES).map(([id, { avant, apres, ...x }]) => ({ id, ...x, poids: avant + (apres - avant) * p, sens: p < 1 ? Math.sign(apres - avant) : 0, comble: K[id] })).sort((a, b) => b.poids - a.poids);
}
/** Ce que les envies font au bonheur, en points. */
export const bonheurGouts = (m, ile, t = ile._t) => GOUTS.points * (2 * envies(m, ile, t).reduce((s, e) => s + e.poids * e.comble, 0) - 1);
/** Les vélos en plus avec l'époque, sur les mêmes pistes (× ). */
export const elan = (m) => 1 + GOUTS.plus * epoque(m);
/** Le mois d'une île : le journal annonce les nouvelles envies ; l'IA trace ses pistes cyclables, une rue par trimestre, à la suite de la précédente. */
export function mois(m, ile, dire) {
  if (m.mois === 120) dire('💭 Les goûts changent : les habitants veulent un peu moins de voitures, un peu plus de parcs et de vélos', '');
  if (m.mois === 240) dire('💭 Les goûts ont changé : des parcs et des vélos d’abord, les voitures et les maisons ensuite', '');
  if (!ile.ia || m.mois % 3 !== ile.id % 3 || epoque(m) < 0.15 || ile.tresor < 6000 || cyclables(ile).length >= ile.routes.length * GOUTS.pistes * epoque(m)) return;
  const C = m.carte.cases, deja = new Set(cyclables(ile)), pres = (c) => ile.quartiers.filter(q => q.etat === 'actif' && C[c].v.includes(q.c)).length; // (d'abord à la suite de la piste, puis là où il y a du monde)
  const c = ile.routes.filter(c => !ile.avenues.includes(c) && !peutCycler(m, ile, c)).map(c => [c, (C[c].v.some(n => deja.has(n)) ? 10 : 0) + pres(c)]).sort((a, b) => b[1] - a[1])[0]?.[0]; if (c != null) cycler(m, ile, c);
}
