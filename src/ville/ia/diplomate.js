// Le Diplomate : relations, rancune, embargos (spécification des IA, § 7).
import { TYPES, PROFILS, VOISINAGE, RES } from '../donnees.js';
import { specialitesDe } from '../specialites.js';
import * as G from '../gestion.js';
import * as Env from '../environnement.js';
import * as Mil from '../militaire.js';
import { alea, cle, nom, modRel, noter, occupation, signer, port, distIles, dist, slots, EDUC, valeurs, choixSpecialites, specialiser, despecialiser, ameliorer, construire, coutAmelioration, poserRoute, poserArret, reconstruire, techsDispo, relation, embargo, transport, prixIA, ouvrirFerry, coutFerry, lignes } from '../simulation.js';

export function relations(m) {
  const j = m.iles[m.joueur], score = (i) => i.pop + i.tresor / 4, premier = !!j && m.iles.every(i => i === j || score(i) < score(j));
  const dipJ = !!j?.quartiers.some(q => q.type === 'diplomatique' && q.etat === 'actif');
  for (const k of Object.keys(m.embargos)) if (m.embargos[k] > 0 && --m.embargos[k] === 0) noter(m, `Fin de l’embargo de ${nom(m, Number(k.split('|').find(x => Number(x) !== m.joueur)))}`);
  for (const a of m.iles) for (const b of m.iles) {
    if (a.id >= b.id) continue;
    const k = cle(a.id, b.id); m.rel[k] = (m.rel[k] ?? 0) * 0.98;
    if (m.contrats.some(c => cle(c.de, c.vers) === k) || m.ferries.includes(k)) modRel(m, a.id, b.id, 1);
    const ia = a === j ? b : b === j ? a : null;
    if (!ia) continue;
    if (dipJ) modRel(m, a.id, b.id, 1);
    if (premier && ia.rivalite > 0.5) modRel(m, a.id, b.id, -1.5);
    if (ia.profil === 'tourisme' && j.touristes > ia.touristes) modRel(m, a.id, b.id, -0.5);
    if (m.rel[k] < -50 && !embargo(m, a.id, b.id) && alea(m) < 0.12) {
      m.embargos[k] = 6;
      for (const c of m.contrats.filter(c => cle(c.de, c.vers) === k)) m.contrats = m.contrats.filter(x => x !== c);
      const ligne = m.ferries.includes(k); m.ferries = m.ferries.filter(x => x !== k);
      noter(m, `${ia.nom} décrète un embargo contre vous pour 6 mois : vos contrats avec elle sont rompus${ligne ? ', la ligne de ferry fermée' : ''}`, 'mal');
    }
  }
}
