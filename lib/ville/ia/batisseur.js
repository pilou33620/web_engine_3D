// Le Bâtisseur : quoi bâtir ou améliorer ce mois-ci (spécification des IA, § 2).
import { caseIA, sortieIA } from './urbaniste.js';
import { TYPES, PROFILS, VOISINAGE, RES } from '../donnees.js';
import { specialitesDe } from '../specialites.js';
import * as G from '../gestion.js';
import * as Env from '../environnement.js';
import * as Mil from '../militaire.js';
import { alea, cle, nom, modRel, noter, occupation, signer, port, distIles, dist, slots, EDUC, valeurs, choixSpecialites, specialiser, despecialiser, ameliorer, construire, coutAmelioration, poserRoute, poserArret, reconstruire, techsDispo, relation, embargo, transport, prixIA, ouvrirFerry, coutFerry, lignes } from '../simulation.js';

export function batisseur(m, ile) {
  const t = ile._t, r = ile.ratio;
  const a = (type) => ile.quartiers.some(q => q.type === type), P = PROFILS[ile.profil] || { prefere: [] };
  const voeux = [], attend = (res) => ile.quartiers.some(q => q.etat === 'chantier' && valeurs(q).prod[res]); // (un chantier en cours compte déjà)
  if (r.elec < 1.15 && !attend('elec')) { const e = ile.quartiers.find(q => q.type === 'energie' && q.etat === 'actif' && q.niveau < 3); voeux.push(e ? ['ameliorer', e.c] : 'energie'); }
  if (r.eau < 1.15 && !attend('eau')) voeux.push(alea(m) < 0.3 ? 'dessalement' : 'aqueduc');
  if (r.dechets < 1.1 && !attend('dechets')) voeux.push('dechets');
  if (r.alimentation < 1 && ile._meteo.saison !== 'hiver' && !attend('alimentation')) voeux.push('agricole'); // (l'hiver, les champs ne donnent rien : on n'en bâtit pas pour autant)
  if (t.congestion > 1 && ile.tresor > 15000 && ile.quartiers.filter(q => q.arret).length < 2 + ile.quartiers.length / 6) { const q = t.actifs.filter(q => !q.arret).sort((a, b) => b.niveau - a.niveau)[0]; if (q) poserArret(m, ile, q.c, ile.tresor > 40000 ? 'tram' : 'bus'); } // (les bouchons : un arrêt de plus)
  if (t.congestion > 0.85) voeux.push(!a('port') ? 'port' : !a('aerodrome') && ile.tresor > 12000 ? 'aerodrome' : 'route');
  if (ile.pop > 3000) for (const [g, type] of [['sante', 'hopital'], ['securite', 'securite'], ['education', 'campus']]) { const hab = t.actifs.filter(q => TYPES[q.type].genre === 'habitat'); if (hab.length && hab.filter(q => g === 'education' ? q._eq.campus : (q.recu?.[g] || 0) > 0).length < hab.length * 0.6) voeux.push(type); }
  if (t.educ.sansGrand && !ile.quartiers.some(q => (q.type === 'campus' || q.type === 'hopital') && q.etat === 'chantier')) { // (des logements bloqués au niveau 2 : un campus ou un hôpital, s'il y a de la place à leur portée)
    const type = ile.quartiers.filter(q => q.type === 'campus').length <= ile.quartiers.filter(q => q.type === 'hopital').length ? 'campus' : 'hopital', c = caseIA(m, ile, type), C = m.carte.cases;
    if (c != null && ile.quartiers.some(q => q._eq && q.niveau === 2 && !q._eq.campus && !q._eq.hopital && dist(C[c], C[q.c]) <= EDUC.portee)) voeux.push(type);
  }
  const nb = (g) => ile.quartiers.filter(q => TYPES[q.type].genre === g).length, loisirsOk = nb('loisir') < Math.max(1, nb('habitat')); // (pas plus de loisirs que de logements)
  if (ile.bonheur < 55 && loisirsOk) voeux.push(['parc', 'reserve', 'theatre', 'culte', 'divertissement'][Math.floor(alea(m) * 5)]);
  for (const q of ile.quartiers) if (q.etat === 'actif' && !TYPES[q.type].croit && q.type !== 'centre' && q.niveau < 3 && (P.prefere.includes(q.type) || ile.tresor > 60000) && ile.tresor > coutAmelioration(q) + 8000) voeux.push(['ameliorer', q.c]);
  if (ile.profil === 'tourisme' && (!a('tourisme') || ile.touristes > t.hotel * 0.8)) voeux.push('tourisme');
  voeux.push(t.emplois < t.actifsPop ? (alea(m) < 0.6 && P.prefere[0] !== 'tourisme' ? 'industrie' : 'commerce') : 'residentiel');
  if (ile.egouts > 2 && !ile.quartiers.some(q => q.type === 'epuration' && q.etat === 'chantier')) { const e = ile.quartiers.find(q => q.type === 'epuration' && q.etat === 'actif' && q.niveau < 3); voeux[ile.profil === 'tourisme' ? 'unshift' : 'push'](e ? ['ameliorer', e.c] : 'epuration'); } // (ses égouts salissent ses plages : urgent pour une île touristique)
  if (!a('gouvernement') && ile.tresor > 14000) voeux.push('gouvernement');
  if (!a('diplomatique') && ile.tresor > 16000 && ile.rivalite < 0.5) voeux.push('diplomatique');
  if (!a('spatioport') && ile.tresor > 45000 && ile.techs.includes('astronomie')) voeux.push('spatioport');
  if (ile.armee) voeux.unshift(...Mil.voeuxIA(m, ile)); // militaire (la base et ses niveaux : voeuxIA ne les demande que si l'île en a les moyens)
  let essais = 0, faits = 0; const budget = 1 + Math.min(8, Math.floor(ile.tresor / 20000)); // (riche : plusieurs chantiers par mois)
  if (budget > 1) for (let k = 1; k < budget; k++) voeux.push(t.emplois < t.actifsPop ? 'commerce' : 'residentiel', ...(loisirsOk ? [['parc', 'theatre', 'culte', 'reserve'][k % 4]] : []));
  for (const v of voeux) {
    if (Array.isArray(v)) { if (!ameliorer(m, ile, v[1]) && ++faits >= budget) return; continue; }
    if (v === 'route') { const c = caseIA(m, ile, 'residentiel') ?? sortieIA(m, ile); if (c != null && !poserRoute(m, ile, c) && ++faits >= budget) return; continue; }
    const T = TYPES[v]; if (T.unique && a(v)) continue;
    if (ile.tresor < T.cout + 800 && !G.iaEmprunt(m, ile, T.cout)) { if (++essais >= 2) return; continue; } // (on épargne pour les vœux les plus pressants)
    const c = caseIA(m, ile, v);
    if (c == null) { const r = !T.cote && !T.fleuve && !T.fertile && sortieIA(m, ile); if (r != null && r !== false && !poserRoute(m, ile, r)) return; continue; } // (enfermée : on s'ouvre un chemin)
    if (!construire(m, ile, v, c) && ++faits >= budget) return;
  }
}
