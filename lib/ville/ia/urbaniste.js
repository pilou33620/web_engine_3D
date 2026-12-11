// L'Urbaniste : la case de chaque nouveau quartier (spécification des IA, § 3).
import { TYPES, PROFILS, VOISINAGE, RES } from '../donnees.js';
import { specialitesDe } from '../specialites.js';
import * as G from '../gestion.js';
import * as Env from '../environnement.js';
import * as Mil from '../militaire.js';
import { alea, cle, nom, modRel, noter, occupation, signer, port, distIles, dist, slots, EDUC, valeurs, choixSpecialites, specialiser, despecialiser, ameliorer, construire, coutAmelioration, poserRoute, poserArret, reconstruire, techsDispo, relation, embargo, transport, prixIA, ouvrirFerry, coutFerry, lignes } from '../simulation.js';

/** La meilleure case pour un quartier de l'IA : collée à la ville, compacte ; les quartiers gênants loin des logements. */
export function caseIA(m, ile, type) {
  const C = m.carte.cases, occ = occupation(m), T = TYPES[type], centre = C[ile.quartiers[0].c];
  const genant = Object.entries(T.voisinage || {}).some(([g, [I]]) => VOISINAGE[g].mal && I > 0), habitat = ile.quartiers.filter(q => TYPES[q.type].genre === 'habitat').map(q => C[q.c]);
  const polluants = ile.quartiers.filter(q => Object.entries(TYPES[q.type].voisinage || {}).some(([g, [I]]) => VOISINAGE[g].mal && I > 0)).map(q => C[q.c]);
  const bloques = type === 'campus' || type === 'hopital' ? ile.quartiers.filter(q => q._eq && q.niveau === 2 && !q._eq.campus && !q._eq.hopital).map(q => C[q.c]) : []; // (à portée du plus grand nombre)
  let best = null, score = Infinity;
  for (const c of C) {
    if (c.ile !== ile.id || !c.sol || occ.has(c.i) || (T.cote && !c.cote) || (T.fleuve && !c.bordFleuve) || (T.fertile && !c.fertile)) continue;
    if (!c.v.some(n => occ.get(n)?.ile === ile)) continue;
    let s = dist(c, centre) + alea(m) * 1.5;
    if (genant) s = -Math.min(9, ...habitat.map(h => dist(c, h))) * 2 + dist(c, centre) * 0.3;
    else if (T.genre === 'habitat' || T.genre === 'soin' || T.genre === 'savoir') s += polluants.filter(p => dist(c, p) <= 2).length * 4;
    s += bloques.filter(b => dist(c, b) > EDUC.portee).length * 3;
    if (s < score) { score = s; best = c; }
  }
  return best?.i ?? null;
}
/** Ville enfermée (fleuve, montagne, voisins) : la première case, route ou pont, du plus court chemin vers une terre libre. */
export function sortieIA(m, ile) {
  const C = m.carte.cases, occ = occupation(m), avant = new Map(), file = [];
  for (const [c, o] of occ) if (o.ile === ile) for (const n of C[c].v) if (!avant.has(n) && !occ.has(n) && C[n].ile === ile.id && (C[n].sol || C[n].fleuve)) { avant.set(n, null); file.push(n); }
  for (let k = 0; k < file.length; k++) {
    const c = file[k];
    if (C[c].sol && avant.get(c) !== null) { let x = c; while (avant.get(x) !== null) x = avant.get(x); return x; } // une terre libre au-delà du premier pas
    for (const n of C[c].v) if (!avant.has(n) && !occ.has(n) && C[n].ile === ile.id && (C[n].sol || C[n].fleuve)) { avant.set(n, c); file.push(n); }
  }
  return null;
}
