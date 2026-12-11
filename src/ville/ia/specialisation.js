// Spécialisations et recherche (spécification des IA, § 4).
import { TYPES, PROFILS, VOISINAGE, RES } from '../donnees.js';
import { specialitesDe } from '../specialites.js';
import * as G from '../gestion.js';
import * as Env from '../environnement.js';
import * as Mil from '../militaire.js';
import { alea, cle, nom, modRel, noter, occupation, signer, port, distIles, dist, slots, EDUC, valeurs, choixSpecialites, specialiser, despecialiser, ameliorer, construire, coutAmelioration, poserRoute, poserArret, reconstruire, techsDispo, relation, embargo, transport, prixIA, ouvrirFerry, coutFerry, lignes } from '../simulation.js';

/** La recherche de l'île IA (id de technologie, ou null). */
export function choixTechIA(m, ile) {
  const d = techsDispo(ile); if (!d.length) return null;
  if (ile.armee) { const t = Mil.techIA(m, ile, d, () => alea(m)); if (t) return t; } // militaire
  const voulues = new Set([...specialitesDeProfil(ile.profil).map(s => s.tech).filter(Boolean), ...(ile.quartiers.some(q => q.type === 'agricole') ? ['mecanisation', 'agriverticale'] : [])]); // (des champs : les tracteurs, puis les tours)
  return (d.find(x => voulues.has(x.id)) || d.sort((a, b) => a.cout - b.cout)[0]).id;
}
const specialitesDeProfil = (p) => Object.keys(TYPES).flatMap(b => specialitesDe(b)).filter(s => (s.profils || []).includes(p));
/** Remplit les emplacements libres ; false : l'île s'arrête là ce mois-ci. */
export function specialisations(m, ile) {
  // un logement bloqué au niveau 2, sans école à portée ni emplacement libre : sa spécialité laisse la place à une école
  const plein = ile.quartiers.find(q => q.etat === 'actif' && q._eq && q.niveau === 2 && !q._eq.ecole && q.specs.length && !q.specs.includes('ecole') && ile.tresor > 6000);
  if (plein) { despecialiser(m, ile, plein.c, plein.specs[0]); if (!specialiser(m, ile, plein.c, 'ecole')) return false; }
  // spécialiser un quartier qui a un emplacement libre
  for (const q of ile.quartiers) {
    if (q.etat !== 'actif' || q.specs.length >= slots(q)) continue;
    const choix = choixSpecialites(m, ile, q.c).filter(x => !x.raison && ile.tresor > x.s.cout + 3000 && (x.s.id !== 'ecole' || !q._eq?.ecole)).map(x => x.s).filter((s, _, l) => !ile.malVue || Env.propre(s) || !l.some(Env.propre)); if (!choix.length) continue; // (mal vue pour son CO₂ : du propre)
    const s = q._eq && !q._eq.ecole && choix.find(x => x.id === 'ecole') || (q.type === 'energie' ? choix.sort((x, y) => (y.effets?.prod?.elec || 0) - (x.effets?.prod?.elec || 0))[0] : choix.find(x => (x.profils || []).includes(ile.profil)) || choix[Math.floor(alea(m) * choix.length)]);
    if (!specialiser(m, ile, q.c, s.id)) return false;
  }
  return true;
}
