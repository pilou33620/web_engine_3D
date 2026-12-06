// ─────────────────────────────────────────────────────────────
//  Les époques du moteur : Antiquité, Révolution, Moderne, chacune faite de périodes (Gaule et Rome ; 1700, 1750, 1789 et 1816 ; moderne).
//  Ce module n'en charge aucune : c'est le registre où chacune s'inscrit quand on l'importe (epoques/antiquite.js, epoques/revolution.js,
//  epoques/moderne.js), avec ce qui leur est commun : types d'une époque, couleurs d'un royaume, saison, peuplement d'une capitale.
// ─────────────────────────────────────────────────────────────
import { MODELS } from './models.js';
import { SAISON } from './shared.js';
import { CATALOG, CATEGORIES, accepte, genre, CONTENUS } from './Buildings.js';
import { hexDistance } from './hex.js';

/** Les trois époques et leurs périodes, dans l'ordre du temps. palier : l'allure de l'armée (absent : Antiquité). Une période garde
 *  l'identifiant de ses types (`romain_temple`, `empire_q_campus`…). */
export const EPOQUES = [
  { id: 'antiquite', nom: 'Antiquité', periodes: [
    { id: 'gaulois', an: '−52', nom: 'Gaule' },
    { id: 'romain', an: '50', nom: 'Rome' }] },
  { id: 'revolution', nom: 'Révolution', periodes: [
    { id: 'ancien', an: '1700', nom: 'Ancien Régime', palier: 1 },
    { id: 'lumieres', an: '1750', nom: 'Siècle des Lumières', palier: 2 },
    { id: 'empire', an: '1789', nom: 'Révolution et Empire', palier: 3 },
    { id: 'industrie', an: '1816', nom: 'Révolution industrielle', palier: 5 }] },
  { id: 'moderne', nom: 'Moderne', periodes: [
    { id: 'moderne', an: '2000', nom: 'Moderne' }] },
];
/** Toutes les périodes à plat, chacune avec son époque. */
export const PERIODES = EPOQUES.flatMap(E => E.periodes.map(p => ({ ...p, epoque: E.id })));
/** Les époques chargées (chacune s'ajoute en se chargeant). */
export const CHARGEES = new Set();
/** Les périodes des époques chargées. */
export const periodesChargees = () => PERIODES.filter(p => CHARGEES.has(p.epoque));
/** L'époque d'une période : 'romain' → 'antiquite'. */
export const epoqueDe = (periode) => PERIODES.find(p => p.id === periode)?.epoque;
/** Les périodes d'une époque ('revolution' → ['ancien', …]), ou la période elle-même. */
export const periodesDe = (x) => EPOQUES.find(E => E.id === x && E.periodes.length > 1)?.periodes.map(p => p.id) || [x];
/** Les types du catalogue d'une époque ou d'une période. contenu : 'quartiers', 'batiments' ou 'tous'. */
export const typesDe = (epoque, contenu = 'tous') => { const P = periodesDe(epoque); return Object.keys(CATALOG).filter(id => P.includes(CATALOG[id].epoque || 'moderne') && !CATALOG[id].hidden && accepte(contenu, id)); };

const ROY = '#2f5fa8';
const TEINTABLES = {}; // type du catalogue → (rng, v, couleur) → modèle : les bâtiments qu'on peut teinter (1700 à 1816)
/** Un type qu'on peut teinter aux couleurs d'un royaume (epoques/revolution.js). */
export const teintable = (type, dessin) => { TEINTABLES[type] = dessin; };
/** Le type d'un bâtiment aux couleurs d'un royaume (drapeaux) : inscrit au catalogue à la première demande (caché), puis le même. */
export function teinter(engine, type, couleur) {
  const R = TEINTABLES[type];
  if (!R || !couleur || couleur === ROY) return type;
  const id = `${type}~${couleur}`;
  if (!CATALOG[id]) { inscrire(id, { ...CATALOG[type], hidden: true }, (rng, v = 0) => R(rng, v, couleur)); }
  return id;
}
/** La saison (0 hiver … 3 automne) : le terrain et la végétation la suivent (Terrain, Vegetation) ; les modèles sont réassemblés. */
export function setSaison(engine, s) { SAISON.v = s; engine.terrain?.setSeason?.(s); engine.vegetation?.setSeason?.(s); engine.buildings.resetModels(); if (engine.liaisons) engine.liaisons.dirty = true; }

Object.assign(CATEGORIES, { habitat: 'Habitat', ressources: 'Ressources', artisanat: 'Artisanat', commerce: 'Commerce', services: 'Services', militaire: 'Militaire', admin: 'Expansion', batiments: 'Bâtiments', armee: 'Armée', agents: 'Agents', defense: 'Défense' });

export const COTE = new Set(['port', 'pecheur', 'phare', 'chantier_naval', 'cale_seche', 'pecheurs']);
const AGRICOLE = /^(ferme|champ_patates|bergerie|vignoble|plantation_.*|villa)$/, SEUL = /^(bucheron|forestier|carriere|chasseur|mine_.*|pecheur|pecheurs)$/;
/** Famille de raccord (Liaisons.js) : les exploitations agricoles ensemble, les exploitations isolées à part, le reste d'après la catégorie. */
export const lien = cle => (AGRICOLE.test(cle) ? { lien: 'champ' } : SEUL.test(cle) ? { lien: null } : {});
/** Inscrit un type au catalogue avec son modèle. */
export const inscrire = (id, def, modele) => { CATALOG[id] = { energy: 0, ...def }; MODELS[id] = modele; };


/** Peuple la carte pour une époque passée : une capitale, ses chemins, puis le monde vivant (engine.anciens) : remparts, fort assiégé,
 *  flottes, espion, agents, tours de défense. Selon engine.contenu, la capitale est faite de chaque quartier de l'époque ('quartiers'),
 *  de chaque bâtiment seul ('batiments' : terroir groupé, armées hors les murs) ou des deux ('tous' : les quartiers au centre, les bâtiments autour). */
export function populateEpoque(engine, rng, epoque) {
  const { grid, buildings: B, roads } = engine;
  const plat = c => c && c.h >= 0 && c.h < 0.5 && !c.lava && c.biome !== 'marsh';
  // la capitale : en terrain ouvert et vert (les falaises alentour cachent la ville), avec une côte à portée (port, pêcheurs)
  let T = null, mieux = -Infinity;
  for (const c of grid.cells) {
    if (!plat(c)) continue;
    const w = grid.within(c, 5), vert = n => /grass|meadow|forest|jungle/.test(n.biome); // (une ville sur l'herbe, comme les quartiers modernes : sur le sable, ses couleurs s'éteignent)
    const s = w.filter(plat).length - 2 * w.filter(n => n.h >= 0.5).length + (w.some(n => n.coast && plat(n)) ? 12 : 0) + 1.5 * w.filter(n => plat(n) && vert(n)).length + 2 * grid.within(c, 2).filter(n => plat(n) && Math.abs(n.h - c.h) < 0.01).length + rng(); // (et de plain-pied autour de la place : les cases voisines se raccordent)
    if (s > mieux) { mieux = s; T = c; }
  }
  if (!T) return { towns: [] };
  const routes = [];
  for (const d of [0, 2, 4]) { const r = [T]; let cur = T; for (let s = 0; s < 5; s++) { const nx = cur.n[d]; if (!plat(nx) || Math.abs(nx.h - cur.h) > 0.3) break; nx.road = true; r.push(cur = nx); } routes.push(r); }
  const libres = grid.within(T, 12).filter(c => plat(c) && !c.road && c !== T).sort((a, b) => hexDistance(a, T) - hexDistance(b, T) + (rng() - 0.5));
  const prendre = pred => { const i = libres.findIndex(pred); return i >= 0 ? libres.splice(i, 1)[0] : null; };
  const contenu = CONTENUS[engine.contenu] ? engine.contenu : 'tous', Q = contenu !== 'batiments', Bat = contenu !== 'quartiers';
  const ere = PERIODES.find(x => x.id === epoque), tout = typesDe(epoque);
  const quartiers = Q ? tout.filter(id => genre(id) === 'quartier') : [], batiments = Bat ? tout.filter(id => !['defense', 'agents', 'quartiers'].includes(CATALOG[id].cat)) : [];
  const mairie = Q ? quartiers.find(id => /_q_centre$/.test(id)) : batiments.find(id => /_(hotel|chef|forum)$/.test(id)), troupes = id => /armee/.test(CATALOG[id].cat + id);
  // les ouvrages du monde vivant d'abord : ils gardent leurs cases (et celles du camp de siège autour du fort)
  const defense = routes.slice().sort((a, b) => b.length - a.length)[0];
  for (const c of defense.slice(1)) for (const n of c.n) if (plat(n) && !n.road && n !== T && hexDistance(n, T) > 1) { n.reserve = true; }
  const fort = prendre(c => !c.reserve && hexDistance(c, T) >= 6 && c.n.every(plat));
  if (fort) for (const c of grid.within(fort, 3)) c.reserve = true;
  const agents = prendre(c => !c.reserve && hexDistance(c, T) === 2);
  if (agents) agents.reserve = true;
  const poser = (id, pred = () => true) => { const c = prendre(c => !c.reserve && pred(c) && B.canPlace(c, id)); if (c) B.add(c, id, { animate: false, rng }); return c; };
  if (mairie) B.add(T, mairie, { animate: false, rng, ...(!Q && { variant: 4 }) });
  // de proche en proche depuis les chemins : les quartiers se touchent et se raccordent par leurs rues
  const tient = c => c.n.some(n => n && (n.road || n.building) && Math.abs(n.h - c.h) < 0.05);
  for (const id of quartiers) if (id !== mairie) poser(id, tient) || poser(id);
  // les bâtiments seuls (autour des quartiers s'il y en a) ; les exploitations agricoles groupées en un terroir, pour que leurs champs se touchent
  const agricole = id => CATALOG[id].lien === 'champ';
  for (const id of batiments) if (id !== mairie && !troupes(id) && !agricole(id)) poser(id);
  const coeur = libres.find(c => !c.reserve && c.n.filter(n => libres.includes(n)).length >= 5) || libres[0];
  if (coeur) libres.sort((a, b) => hexDistance(a, coeur) - hexDistance(b, coeur));
  for (const id of batiments) if (agricole(id)) poser(id);
  libres.sort((a, b) => hexDistance(a, T) - hexDistance(b, T));
  for (const id of tout) if (troupes(id) && (Bat ? batiments.includes(id) : genre(id) === 'unite')) poser(id, c => hexDistance(c, T) > 2); // les armées campent hors les murs (les unités, quel que soit le contenu)
  // la mer devant la ville : trois mouillages, du plus proche au plus loin
  const eau = grid.within(T, 14).filter(c => c.h < -0.3 && c.n.every(n => n && n.h < 0)).sort((a, b) => hexDistance(a, T) - hexDistance(b, T));
  const mer = [eau[0], eau.find(c => hexDistance(c, eau[0]) >= 3), eau.find(c => hexDistance(c, eau[0]) >= 6)].filter(Boolean);
  const large = eau.filter(c => grid.within(c, 2).every(n => n.h < -0.3)).sort((a, b) => Math.abs(hexDistance(a, T) - 9) - Math.abs(hexDistance(b, T) - 9))[0]; // pleine mer, pour la bataille
  for (const c of grid.cells) c.reserve = false;
  engine.anciens?.poser({ epoque, palier: ere.palier, antique: !ere.palier, capitale: T, routes, fort, mer, large, agents, defense });
  roads.rebuild();
  return { towns: [T] };
}
