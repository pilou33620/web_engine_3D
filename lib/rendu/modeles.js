// modeles.js de web_engine (modeles0.js, copié tel quel) dont les bâtiments, les armées, les troupes, les soldats et les canons sont
// ceux du moteur 3D (../engine/Empire.js) : tout module, tout jeu qui importe d'ici les reçoit redessinés, sans rien changer à ses appels.
import * as THREE from '../three/three.module.js';
import { troupesDe, KIT, REFAITS } from '../engine/Empire.js';
import { makeRng } from '../engine/noise.js';
import { geoDe } from '../engine/models.js';
import { refait, dansLot } from './refaits.js';
import { PALIERS, ETALS, ETALAGE, maillageCache } from './modeles0.js';
import { maillageBatiment as batiment } from './batiments.js';
import { chapeauRefait, brasRefait, bachesRefaites, carreauRefait } from './refaits_divers.js';
export * from './modeles0.js';

/** Le bâtiment du moteur ; une clé qu'il ne connaît pas est dessinée comme le logis de l'époque (web_engine en faisait une maison), jamais par modeles0.js. */
export function maillageBatiment(o) {
  const R = REFAITS[REFAITS[o.epoque] ? o.epoque : 'ancien'];
  return batiment(R[o.cle] || o.cle === 'mine' ? o : { ...o, cle: R.maison ? 'maison' : Object.keys(R)[0] });
}
/** Les pièces du marché qui vont et viennent : { bache, carreau } (groupes neufs à l'échelle 0,1, aux places des étals ETALS). */
export const piecesMarche = saison => ({ bache: maillageCache('baches', L => dansLot(L, g => bachesRefaites(g, ETALS, ETALAGE))), carreau: maillageCache('carreau|' + saison, L => dansLot(L, g => carreauRefait(g, saison))) });
/** Le bras de la barrière de la douane, rayé aux couleurs du camp : pivot à l'origine, ouvert le long de +x (rotation.y = −π/2 : fermé) ; groupe à l'échelle 1. */
export function brasBarriere(couleur) { const g = maillageCache('bras|' + couleur, L => dansLot(L, q => brasRefait(q, couleur))); g.scale.setScalar(1); return g; }
/** La coiffe du palier P sur une tête dont le crâne culmine vers y (unités de 10 par case). */
export function tete(L, P, x, y, z, couleurRoy) { dansLot(L, g => chapeauRefait(g, P.tete, couleurRoy), x, z, 0, y - 0.05); }

const ERES = ['ancien', 'ancien', 'lumieres', 'empire', 'industrie', 'industrie']; // l'époque dessinée pour chaque palier militaire (PALIERS)
const ere = palier => ERES[Math.max(0, Math.min(5, palier | 0))], hex = c => new THREE.Color(c).getHex();
// ce que chaque palier change à la tenue de son époque : piques puis fusils, bicorne de la levée en masse, shako et pantalon garance, képi
const GARANCE = 0xb3302a, SUR = [{ arme: 'lance' }, null, { revers: 0xe8e2d8 }, null, { coiffe: 'shako', bas: GARANCE }, { coiffe: 'kepi', bas: GARANCE }];
const borne = p => Math.max(0, Math.min(5, p | 0)), vetir = (palier, f) => { KIT.surTenue(SUR[borne(palier)]); try { return f(); } finally { KIT.surTenue(null); } };
const troupe = (cle, couleur, palier) => { const ep = ere(palier), p = borne(palier); return refait(`troupe|${cle}|${p}|${couleur}`, () => vetir(p, () => troupesDe(ep)[cle](makeRng(cle), 0, couleur))); };
/** L'échafaudage posé sur un bâtiment en construction : perches, deux planchers, croisillons, échelle, chèvre de levage, tas de planches et de pierres. */
export const maillageChantier = () => refait('chantier', () => {
  const m = KIT.modele(), B = 0x9a6a42, P = 0xc9a06a, g = m.body;
  for (const x of [-0.34, 0, 0.34]) for (const z of [-0.28, 0.28]) g.cyl(0.011, 0.013, 0.62, 5, B, { x, z });
  for (const y of [0.2, 0.42]) { for (const z of [-0.28, 0.28]) { g.box(0.72, 0.012, 0.014, B, { y, z }); g.box(0.7, 0.01, 0.1, P, { y: y + 0.012, z: z + Math.sign(z) * 0.05 }); g.box(0.7, 0.008, 0.008, B, { y: y + 0.08, z: z + Math.sign(z) * 0.1 }); } for (const x of [-0.34, 0.34]) g.box(0.014, 0.012, 0.58, B, { x, y }); }
  for (const z of [-0.29, 0.29]) for (const s of [-1, 1]) g.seg([s * 0.34, 0.02, z], [0, 0.42, z], 0.004, B);
  for (let k = 0; k < 9; k++) g.box(0.06, 0.006, 0.008, B, { x: 0.22, y: 0.03 + k * 0.045, z: 0.36 + k * 0.006 }); for (const s of [-1, 1]) g.seg([0.22 + s * 0.03, 0, 0.35], [0.22 + s * 0.03, 0.44, 0.42], 0.004, B);
  for (let i = 0; i < 5; i++) g.box(0.3, 0.014, 0.07, i % 2 ? P : 0xb8905a, { x: -0.46, y: i * 0.014, z: 0.46, ry: 0.4 + (i % 2) * 0.06 }); for (const [x, z, y] of [[0.48, 0.36, 0], [0.56, 0.3, 0], [0.52, 0.43, 0], [0.52, 0.36, 0.05]]) g.box(0.07, 0.05, 0.05, 0xcfc4ac, { x, y, z, ry: 0.2 });
  g.cyl(0.012, 0.014, 0.8, 5, B, { x: -0.46, z: -0.38 }); g.seg([-0.46, 0.78, -0.38], [-0.04, 0.72, -0.38], 0.008, B); g.seg([-0.46, 0.5, -0.38], [-0.2, 0.75, -0.38], 0.005, B);
  KIT.anime(m, 'charge', geoDe(q => { q.box(0.002, 0.3, 0.002, 0x3d3a44, { y: 0.06 }); q.box(0.06, 0.05, 0.05, 0xcfc4ac); }), (t, o) => o.makeTranslation(-0.06, 0.2 + (0.5 - 0.5 * Math.cos(t * 0.5)) * 0.2, -0.38));
  KIT.anime(m, 'macon', geoDe(q => KIT.figurine(q, 0, 0, { habit: 0x8a7a5a, bas: 0x5a4a3a, coiffe: 'nu', coiffeC: 0x4a3a2a, buffle: false, arme: null }, 2.2)), (t, o) => o.makeRotationY(Math.PI / 2).setPosition(-0.2 + Math.sin(t * 0.4) * 0.2, 0.222, 0.33));
  m.height = 0.8; return m;
});
/** L'armée d'un royaume à son palier : ligne, cavalerie, canons, drapeau. */
export const maillageArmee = (couleur, palier = 0) => troupe('armee', couleur, palier);
/** La garde d'une petite place : un régiment à pied, sans cavalerie ni canons. */
export const maillageGarde = (couleur, palier = 0) => troupe('armee_garde_pied', couleur, palier);
/** Une troupe en campagne, composée selon ses armes ({ inf, cav, art }) : rangs de ligne, cavaliers, pièces. Elle marque le pas quand
 *  userData.avance est vrai (marche : dès la pose). */
export function maillageTroupe({ couleur = '#3b6fd1', palier = 0, armes = { inf: 1 }, marche = false } = {}) {
  const ep = ere(palier), tot = (armes.inf || 0) + (armes.cav || 0) + (armes.art || 0) || 1, part = (k, n) => armes[k] > 0 ? Math.max(1, Math.round(n * armes[k] / tot)) : 0;
  const c = { inf: part('inf', 3), cav: part('cav', 5), art: part('art', 3) };
  const g = refait(`campagne|${borne(palier)}|${couleur}|${c.inf},${c.cav},${c.art}`, () => vetir(palier, () => {
    KIT.style(ep); const m = KIT.modele(), T = KIT.tenue(); KIT.socle(m, couleur, 0.5);
    if (c.inf) KIT.carre(m, 'ligne', T, c.inf, 6, 0, 0.12); if (c.cav) KIT.escadron(m, 'cavalerie', { ...T, arme: 'epee' }, c.cav, 0, c.inf ? -0.28 : 0.1); if (c.art) KIT.batterie(m, c.art, c.inf || c.cav ? 0.3 : 0.05);
    KIT.etendard(m, 0.36, -0.1, couleur, 0.3); m.height = 0.45; return m;
  }));
  Object.assign(g.userData, { troupe: true, compo: c, avance: !!marche, image: (o) => o.userData.avance }); return g;
}
/** Retire une troupe de la scène (ses géométries restent en cache, partagées). */
export function jeterTroupe(grp) { grp?.parent?.remove(grp); }

// ── Les soldats et les canons que sièges, marine, bivouacs et scènes dessinent un à un dans leurs lots : les figurines du moteur,
// à la taille de celles de web_engine (2,3 unités de haut, 10 unités par case).
const K_FIG = 4.9, tenueDe = P => { const p = PALIERS.findIndex(q => q.date === P.date); /* (par la date : le terrassier reçoit une copie du palier) */ KIT.style(ere(p)); return { ...KIT.tenue(), ...SUR[borne(p)], arme: 'fusil' }; }; // (un soldat isolé porte le fusil : les piques ne se lisent qu'en rangs)
/** Un fantassin en (x, z), face à +z, dans la tenue du palier P ; genre 'chasseur' : habit vert. */
export function fantassin(L, P, x, z, roy, genre = 'ligne') { const T = tenueDe(P); dansLot(L, g => KIT.figurine(g, 0, 0, { ...T, habit: genre === 'chasseur' ? 0x2f4a32 : hex(roy) }, K_FIG), x, z); }
/** Une pièce d'artillerie en (x, z), le tube vers +z. */
export function canon(L, P, x, z) { tenueDe(P); dansLot(L, g => KIT.piece(g, 0, 0, 6.5), x, z); }
