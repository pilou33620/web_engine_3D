// Vérifie les règles des spécialités (déclarées avec leur dessin dans src/engine/specialites/) : format et valeurs connues du catalogue (src/ville).
//   node tests/ville/specialites.mjs [famille]
import { RES, VOISINAGE, TECHS, BONUS_ILE, PROFILS, FAMILLES, TYPES, FAILLITE, TRESOR_DEPART, regler } from '../../src/ville/donnees.js';
import { specialitesDe, specialite, nouvelleSpecialite } from '../../src/ville/specialites.js';
const voulues = process.argv[2] ? [process.argv[2]] : Object.keys(FAMILLES), err = [];
const cles = (o, ok, ou) => { for (const k of Object.keys(o || {})) if (!ok.includes(k)) err.push(`${ou} : clé inconnue « ${k} »`); };
const res = (o, ou) => { for (const [k, v] of Object.entries(o || {})) { if (!RES[k]) err.push(`${ou} : ressource inconnue ${k}`); if (typeof v !== 'number') err.push(`${ou}.${k} n'est pas un nombre`); } };
for (const f of voulues) for (const b of FAMILLES[f]) {
  const liste = specialitesDe(b), n = liste.filter(s => s.id !== 'digue').length; // (la digue, commune, en plus des 3 ou 4)
  if (n < 3 || n > (b === 'residentiel' || b === 'agricole' ? 5 : b === 'energie' ? 10 : 4)) err.push(`${f}/${b} : ${n} spécialités (3 ou 4 voulues, 5 pour le résidentiel avec l’école et l’agricole avec les silos, 10 pour l’énergie avec les anciennes centrales et les nouvelles technologies)`);
  if (!TYPES[b]) err.push(`${f} : base inconnue ${b}`);
  for (const s of liste) {
    const ou = `${f}/${s.base}~${s.id}`;
    cles(s, ['base', 'id', 'nom', 'icone', 'cout', 'entretien', 'tech', 'plus', 'moins', 'effets', 'mult', 'voisinage', 'sensibilite', 'bonus', 'profils', 'bord', 'volcan', 'vie', 'pointe', 'r', 'p', 'd', 'dessin'], ou);
    for (const [k, v] of Object.entries(s.sensibilite || {})) { if (!VOISINAGE[k]) err.push(`${ou} : sensibilité inconnue ${k}`); if (typeof v !== 'number') err.push(`${ou}.sensibilite.${k} n'est pas un nombre`); }
    for (const k of ['nom', 'icone', 'plus', 'moins']) if (typeof s[k] !== 'string' || !s[k]) err.push(`${ou} : ${k} manque`);
    if (!(s.cout > 0) || !(s.entretien >= 0)) err.push(`${ou} : cout / entretien`);
    if (s.tech != null && !TECHS.some(t => t.id === s.tech)) err.push(`${ou} : technologie inconnue ${s.tech}`);
    cles(s.effets, ['logement', 'emplois', 'prod', 'conso', 'besoin', 'loisir', 'attrait', 'hotel', 'transport', 'recherche', 'impots', 'bonheur'], ou + '.effets');
    for (const k of ['prod', 'conso', 'besoin']) res(s.effets?.[k], `${ou}.effets.${k}`);
    cles(s.mult, ['logement', 'emplois', 'prod', 'conso', 'entretien', 'loisir', 'attrait', 'hotel', 'transport', 'recherche'], ou + '.mult');
    for (const [k, v] of Object.entries(s.voisinage || {})) { if (!VOISINAGE[k]) err.push(`${ou} : voisinage inconnu ${k}`); if (!Array.isArray(v) || v.length !== 2 || v.some(x => typeof x !== 'number')) err.push(`${ou}.voisinage.${k} : [intensité, rayon]`); }
    cles(s.bonus, Object.keys(BONUS_ILE), ou + '.bonus');
    for (const p of s.profils || []) if (!PROFILS[p]) err.push(`${ou} : profil inconnu ${p}`);
  }
}
// l'équilibrage mesuré : le nucléaire coûte moins par ⚡ que la thermique, et l'assemblage robotisé paie des impôts même sans électronique
const prixKw = (id) => specialite('energie', id).entretien / specialite('energie', id).effets.prod.elec;
if (voulues.includes('energie') && !(prixKw('nucleaire') < prixKw('thermique'))) err.push('energie~nucleaire : plus chère par ⚡ que la thermique');
if (voulues.includes('industrie') && !(specialite('industrie', 'robotique').effets.impots > 0)) err.push('industrie~robotique : sans impôts, elle perd de l’argent sans électronique');
// le catalogue se complète et se règle (après les vérifications : l'ajout fausserait le compte)
nouvelleSpecialite('industrie', 'essai', { nom: 'Essai', icone: '🧪', cout: 1, entretien: 0, effets: { emplois: 1 }, r: ['-', '-', '-'] });
if (specialite('industrie', 'essai')?.base !== 'industrie') err.push('nouvelleSpecialite : absente des règles');
regler({ FAILLITE: -1 }); if (FAILLITE !== -1 || TRESOR_DEPART !== 25000) err.push('regler : FAILLITE / TRESOR_DEPART');
console.log(err.length ? 'ÉCHEC spécialités\n  ' + err.join('\n  ') : `OK  spécialités (${voulues.join(', ')})`);
process.exit(err.length ? 1 : 0);
