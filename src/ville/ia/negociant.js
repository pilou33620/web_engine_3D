// Le Négociant : contrats, prix, ferries, propositions au joueur (spécification des IA, § 6).
import { TYPES, PROFILS, VOISINAGE, RES } from '../donnees.js';
import { specialitesDe } from '../specialites.js';
import * as G from '../gestion.js';
import * as Env from '../environnement.js';
import * as Mil from '../militaire.js';
import { alea, cle, nom, modRel, noter, occupation, signer, port, distIles, dist, slots, EDUC, valeurs, choixSpecialites, specialiser, despecialiser, ameliorer, construire, coutAmelioration, poserRoute, poserArret, reconstruire, techsDispo, relation, embargo, transport, prixIA, ouvrirFerry, coutFerry, lignes } from '../simulation.js';

/** Les îles IA commercent entre elles, et font des propositions au joueur. */
export function commerceIA(m) {
  const ia = m.iles.filter(i => i.ia), j = m.iles[m.joueur];
  let n = 0;
  for (const res of Object.keys(RES)) {
    const vendeurs = ia.filter(i => i.bilan[res].solde > 8).sort((a, b) => b.bilan[res].solde - a.bilan[res].solde);
    for (const ach of ia.filter(i => i.bilan[res].solde < -5)) {
      const v = vendeurs.find(x => x !== ach && !embargo(m, x.id, ach.id) && relation(m, x.id, ach.id) > -30 && !transport(m, x.id, ach.id, res).raison && transport(m, x.id, ach.id, res).cout < ach.tresor * 0.2);
      if (!v || n >= 3 || m.contrats.filter(c => c.vers === ach.id || c.de === ach.id).length >= 8) continue;
      const k = signer(m, { de: v.id, vers: ach.id, res, qte: Math.max(1, Math.round(Math.min(v.bilan[res].solde, -ach.bilan[res].solde))), prix: RES[res].prix, mois: 12 }, ach.id); n++;
      noter(m, `Contrat : ${v.nom} vend ${k.qte} ${RES[res].icone} par mois à ${ach.nom}`, 'info', -1); // (au journal du spectateur seulement)
    }
  }
  // les lignes de ferry : une IA riche, avec un port, relie l'île amie la plus proche qui en a un (deux lignes au plus)
  for (const i of ia) {
    if (!port(i) || i.tresor < 20000 || lignes(m, i.id).length >= 2 || alea(m) > 0.06) continue;
    const b = ia.filter(x => x !== i && port(x) && !m.ferries.includes(cle(i.id, x.id)) && relation(m, i.id, x.id) > 0).sort((x, y) => distIles(m, i.id, x.id) - distIles(m, i.id, y.id))[0];
    if (b && i.tresor > coutFerry(m, i.id, b.id) * 3) ouvrirFerry(m, i, b.id);
  }
  // les propositions au joueur
  for (const i of j ? ia : []) {
    const rel = relation(m, i.id, j.id);
    if (embargo(m, i.id, j.id) || rel < -30 || alea(m) > 0.1 * (1 + rel / 100) || m.propositions.filter(p => p.auteur === i.id).length) continue;
    const P = (res) => prixIA(m, i, j, res);
    const offres = Object.keys(RES).flatMap(res => {
      const si = i.bilan[res].solde, sj = j.bilan[res].solde;
      if (si < -5 && sj > 5) return [{ de: j.id, vers: i.id, res, qte: Math.round(Math.min(-si, sj)), prix: P(res).achete * 0.95 }];
      if (si > 8 && sj < 0) return [{ de: i.id, vers: j.id, res, qte: Math.round(Math.min(si, -sj)), prix: P(res).vend * 1.05 }];
      return [];
    }).filter(o => !transport(m, o.de, o.vers, o.res).raison && transport(m, o.de, o.vers, o.res).cout <= i.tresor * 0.3);
    if (!offres.length) continue;
    const o = offres[Math.floor(alea(m) * offres.length)];
    m.propositions.push({ id: m.idc++, ...o, prix: Math.round(o.prix * 10) / 10, mois: 12, auteur: i.id, expire: m.mois + 3 });
    noter(m, `${i.nom} vous propose un contrat ${RES[o.res].icone}`, 'info');
  }
}
