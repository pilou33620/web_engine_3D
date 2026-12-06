// Les installations modernes (1900 → 2035) servies aux jeux : les modèles sont ceux du moteur 3D (../engine/InstallationsEnergie.js,
// InstallationsEau.js : l'époque moderne seule) ; ce module garde l'interface de web_engine — BAT, QBAT, bFerme, le catalogue, l'assembleur
// modele() et animer(), les pièces mobiles piece() (assembleur.js, commun aux époques) — en unités de 10 par case.
// Avant 1946, QBAT dessine les quartiers de brique de 1816 si la page a chargé l'époque Révolution (engine/epoques/revolution.js) ;
// sans elle, ceux d'aujourd'hui.
//
//   import { BAT, QBAT, bFerme, modele, animer, INSTALLATIONS, QUARTIERS, EPOQUES } from './modernes.js';
//   const m = modele(BAT.nucleaire, 1); scene.add(m.groupe); animer(m);   // groupe à l'échelle du plateau (× 0,1)
import { ENERGIE } from '../engine/InstallationsEnergie.js';
import { EAU } from '../engine/InstallationsEau.js';
import { makeRng } from '../engine/noise.js';
import { MODELS } from '../engine/models.js';
import { REFAITS } from '../engine/epoques/kit.js';
import { modeleRefait, dansLot, tasRefait, pyloneRefait } from './refaits.js';
import { cablesRefaits } from './refaits_divers.js';
import { releve } from './batiments.js';
import { semer, entre, piece, oiseaux, fum, arbreVent, arbre, rotor, toit, sol, modele, animer } from './assembleur.js';
export { modele, animer };

// ------------------------------------------------------------------ les modèles du moteur, par clé
const INST = { ...ENERGIE, ...EAU };
let n = 0;
// (la graine de modele() n'arrive pas jusqu'au dessin : les variantes tournent, quatre par clé)
const dessin = (cle, fabrique) => (L, ex) => {
  const v = n++ % 4; L.refait = { cle: `mod|${cle}|${v}`, fabrique: () => releve(() => fabrique(makeRng(cle + v))) }; // (releve : les places des panneaux solaires)
  const { m } = modeleRefait(L.refait.cle, L.refait.fabrique);
  for (const e of m.emitters) ex.fum?.push([e.x * 10, e.y * 10, e.z * 10, e.type === 'steam']);
  for (const p of m.rel.panneaux) ex.reflets?.push(p);  // l'éclat du soleil sur chaque panneau (crises.js, par modele())
};
const relais = cles => Object.fromEntries(cles.map(cle => [cle, dessin(cle, INST[cle])]));
/** Les installations : un dessin (L, ex) par clé, à donner à modele(). */
const BAT = relais(['solaire', 'eolien', 'offshore', 'barrage', 'charbon', 'gaz', 'tac', 'biomasse', 'nucleaire', 'smr', 'fusion', 'batterie', 'poste', 'frontiere', 'grue', 'charbonG', 'usine', 'fil', 'fioul',
  'prise', 'potab', 'chateau', 'reservoir', 'forage', 'source', 'pompage', 'step', 'lagunage', 'dessal', 'forageP', 'decharge', 'decheterie', 'compost', 'tri', 'dangereux', 'garage', 'quai', 'metha', 'incin']);
/** Les quartiers : QBAT[cle](L, ex, annee). Sans année, ceux d'aujourd'hui ; avant 1946, les quartiers « industrie » du moteur
 *  (brique, ardoise, cheminées d'usine), moins denses avant 1920 (niveau 2), et l'Hôtel-Dieu pour l'hôpital ; le village ne change pas. */
const QMOD = relais(['centre', 'residentiel', 'affaires', 'industriel', 'hopital', 'village']);
const QANC = { centre: 'industrie_q_centre', residentiel: 'industrie_q_residentiel', affaires: 'industrie_q_commerce', industriel: 'industrie_q_industrie' };
const QANC_D = Object.fromEntries([1, 2].flatMap(niv => Object.entries(QANC).map(([cle, id]) => [cle + niv, dessin(`${id}|${niv}`, rng => MODELS[id](rng, niv))])));
QANC_D.hopital1 = QANC_D.hopital2 = dessin('hopital|1900', rng => REFAITS.industrie.hopital(rng, 0));
/** La période des quartiers d'une année du jeu : 1 (avant 1920), 2 (1920–1945), 3 (après 1945, ou sans année). */
export const periodeQuartiers = an => (an === undefined || an >= 1946 ? 3 : an >= 1920 ? 2 : 1);
const QBAT = Object.fromEntries(Object.keys(QMOD).map(cle => [cle, (L, ex, an) => {
  const p = periodeQuartiers(an); return (p < 3 && (cle === 'hopital' ? REFAITS.industrie : MODELS[QANC[cle]]) && QANC_D[cle + p] || QMOD[cle])(L, ex); // (sans l'époque Révolution : ceux d'aujourd'hui)
}]));
/** La ferme : cultures, ou élevage. */
const bFerme = (L, elevage, ex) => dessin('ferme' + (elevage ? 'E' : 'C'), rng => ENERGIE.ferme(rng, !!elevage))(L, ex);
// lignes électriques : poteau en bois en 15 kV, pylône en treillis au-delà, chacun à l'échelle de sa tension
const ECH_KV = { 15: .8, 63: .58, 225: .78, 400: 1 };
/** Un support de ligne posé en (x, y, z), sa traverse tournée de ry ; kv : 15, 63, 225 ou 400. */
function pylone(L, x, y, z, ry, kv) { pyloneRefait(L, x, y, z, ry, kv, ECH_KV[kv]); }
// un tronçon de ligne qui traverse la case (selon z) : deux supports et leurs conducteurs ; ex.courant : où modele() fait courir le courant
for (const kv of [15, 63, 225, 400]) BAT['ligne' + kv] = (L, ex) => {
  const s = ECH_KV[kv];
  for (const z of [-4.5, 4.5]) pylone(L, 0, 0, z, 0, kv);
  dansLot(L, g => cablesRefaits(g, kv, s)); for (const k of [-1, 1]) ex?.courant?.push([k * 3.3 * s, 8.4 * s]);
};
// ------------------------------------------------------------------ catalogue (données de web_power)
/** Une entrée par modèle de BAT : clé, nom, groupe, première année de construction (an) et dernière (fin, si la technologie est dépassée). */
export const INSTALLATIONS = [{"cle": "usine", "nom": "Usine électrique au charbon", "groupe": "Production", "an": 1900, "fin": 1960}, {"cle": "fil", "nom": "Usine au fil de l’eau", "groupe": "Production", "an": 1900}, {"cle": "barrage", "nom": "Barrage", "groupe": "Production", "an": 1922}, {"cle": "charbon", "nom": "Centrale à charbon", "groupe": "Production", "an": 1925, "fin": 1975}, {"cle": "charbonG", "nom": "Grande centrale à charbon", "groupe": "Production", "an": 1955, "fin": 2000}, {"cle": "fioul", "nom": "Centrale au fioul", "groupe": "Production", "an": 1952, "fin": 1985}, {"cle": "tac", "nom": "Turbine à combustion", "groupe": "Production", "an": 1965}, {"cle": "nucleaire", "nom": "Réacteur nucléaire 900 MW", "groupe": "Production", "an": 1974}, {"cle": "gaz", "nom": "Cycle combiné gaz", "groupe": "Production", "an": 1992}, {"cle": "eolien", "nom": "Parc éolien", "groupe": "Production", "an": 1996}, {"cle": "biomasse", "nom": "Centrale biomasse", "groupe": "Production", "an": 1998}, {"cle": "solaire", "nom": "Ferme solaire", "groupe": "Production", "an": 2006}, {"cle": "offshore", "nom": "Éolien en mer", "groupe": "Production", "an": 2012}, {"cle": "batterie", "nom": "Batteries", "groupe": "Stockage", "an": 2012}, {"cle": "smr", "nom": "Petit réacteur modulaire", "groupe": "Production", "an": 2030}, {"cle": "fusion", "nom": "Centrale à fusion", "groupe": "Production", "an": 2042}, {"cle": "poste", "nom": "Poste 225/63 kV", "groupe": "Réseau", "an": 1935}, {"cle": "frontiere", "nom": "Interconnexion avec la région voisine", "groupe": "Réseau", "an": 1938}, {"cle": "ligne15", "nom": "Ligne 15 kV (poteaux en bois)", "groupe": "Réseau", "an": 1900}, {"cle": "ligne63", "nom": "Ligne 63 kV", "groupe": "Réseau", "an": 1920}, {"cle": "ligne225", "nom": "Ligne 225 kV", "groupe": "Réseau", "an": 1935}, {"cle": "ligne400", "nom": "Ligne 400 kV", "groupe": "Réseau", "an": 1960}, {"cle": "source", "nom": "Captage de source", "groupe": "Eau", "an": 1900}, {"cle": "forage", "nom": "Forage en nappe", "groupe": "Eau", "an": 1900}, {"cle": "prise", "nom": "Prise d’eau en rivière", "groupe": "Eau", "an": 1900}, {"cle": "potab", "nom": "Usine de potabilisation", "groupe": "Eau", "an": 1905}, {"cle": "chateau", "nom": "Château d’eau", "groupe": "Eau", "an": 1900}, {"cle": "reservoir", "nom": "Réservoir sur colline", "groupe": "Eau", "an": 1900}, {"cle": "pompage", "nom": "Station de pompage", "groupe": "Eau", "an": 1910}, {"cle": "lagunage", "nom": "Lagunage", "groupe": "Eau", "an": 1900}, {"cle": "forageP", "nom": "Forage profond", "groupe": "Eau", "an": 1955}, {"cle": "step", "nom": "Station d’épuration", "groupe": "Eau", "an": 1950}, {"cle": "dessal", "nom": "Usine de dessalement", "groupe": "Eau", "an": 1985}, {"cle": "garage", "nom": "Dépôt de camions", "groupe": "Déchets", "an": 1900}, {"cle": "quai", "nom": "Quai de transfert", "groupe": "Déchets", "an": 1970}, {"cle": "decharge", "nom": "Décharge", "groupe": "Déchets", "an": 1900}, {"cle": "decheterie", "nom": "Déchèterie", "groupe": "Déchets", "an": 1985}, {"cle": "compost", "nom": "Plateforme de compostage", "groupe": "Déchets", "an": 1980}, {"cle": "tri", "nom": "Centre de tri", "groupe": "Déchets", "an": 1990}, {"cle": "incin", "nom": "Usine d’incinération", "groupe": "Déchets", "an": 1960}, {"cle": "dangereux", "nom": "Centre de traitement des déchets dangereux", "groupe": "Déchets", "an": 1955}, {"cle": "metha", "nom": "Méthaniseur", "groupe": "Déchets", "an": 2005}, {"cle": "grue", "nom": "Chantier (grue et palissade)", "groupe": "Chantier", "an": 1900}];
/** Une entrée par modèle de QBAT. Les fermes : bFerme(L, false, ex) pour la culture, bFerme(L, true, ex) pour l’élevage. */
export const QUARTIERS = [{"cle": "centre", "nom": "Centre-ville"}, {"cle": "residentiel", "nom": "Quartier résidentiel"}, {"cle": "affaires", "nom": "Quartier d'affaires"}, {"cle": "industriel", "nom": "Zone industrielle"}, {"cle": "hopital", "nom": "Hôpital (critique)"}, {"cle": "village", "nom": "Village"}];
/** Les époques modernes de web_power. */
export const EPOQUES = [{"an": 1900, "nom": "Les pionniers", "txt": "L’électricité éclaire les rues et fait tourner les premiers ateliers. Petites usines au charbon et au fil de l’eau, réseau en 15 kV."}, {"an": 1920, "nom": "L’entre-deux-guerres", "txt": "Le 63 kV relie les vallées et les premiers grands barrages sortent de terre."}, {"an": 1935, "nom": "Le réseau régional", "txt": "Le 225 kV et les postes de transformation arrivent. L’interconnexion avec la région voisine ouvre en 1938."}, {"an": 1946, "nom": "La reconstruction", "txt": "Après la guerre, la demande s’envole : grandes centrales au charbon, fioul et barrages."}, {"an": 1960, "nom": "Les Trente Glorieuses", "txt": "La consommation double tous les dix ans. Le 400 kV et les turbines à combustion font leur apparition."}, {"an": 1974, "nom": "Le choc pétrolier", "txt": "Le prix du fioul quadruple. Le programme nucléaire est lancé."}, {"an": 1990, "nom": "Le marché", "txt": "Cycles combinés au gaz, échanges entre régions et premiers parcs éoliens."}, {"an": 2005, "nom": "Le climat", "txt": "La taxe carbone arrive ; le solaire et l’éolien se développent."}, {"an": 2020, "nom": "La transition", "txt": "Le charbon doit fermer avant 2032. Batteries et éolien en mer."}, {"an": 2035, "nom": "Le futur", "txt": "Petits réacteurs, hydrogène, et peut-être la fusion."}];

/** Une décharge qui déborde, à poser par-dessus BAT.decharge (mêmes unités, même centre) : des tas d'ordures et des sacs
 *  qui passent la clôture, des goélands en plus ; n : 1 presque pleine, 2 pleine. Dessin (L, ex), comme ceux de BAT. */
function debordDecharge(n = 1) {
  return (L, ex) => {
    const nb = n >= 2 ? 16 : 7;
    for (let i = 0; i < nb; i++) {
      const a = i / nb * Math.PI * 2 + entre(-0.2, 0.2), r = entre(6.4, n >= 2 ? 9.4 : 8.2), x = Math.cos(a) * r, z = Math.sin(a) * r;
      tasRefait(L, x, z, a, i);
    }
    oiseaux(L, ex, 2, 1.5, 4.5, 4, n >= 2 ? 6 : 3, 0xf6f6f1, 0.8);
  };
}
export { BAT, QBAT, bFerme, rotor, pylone, semer, piece, oiseaux, fum, arbreVent, arbre, toit, sol, debordDecharge };
