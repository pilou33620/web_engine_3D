// modeles.js de web_engine (modeles0.js, copié tel quel) dont les bâtiments, les armées, les troupes, les soldats et les canons sont
// ceux du moteur 3D (../engine/Empire.js) : tout module, tout jeu qui importe d'ici les reçoit redessinés, sans rien changer à ses appels.
import * as THREE from '../three/three.module.js';
import { troupesDe, KIT } from '../engine/Empire.js';
import { makeRng } from '../engine/noise.js';
import { refait, dansLot } from './refaits.js';
import { PALIERS } from './modeles0.js';
export * from './modeles0.js';
export { maillageBatiment } from './batiments.js';

const ERES = ['ancien', 'ancien', 'lumieres', 'empire', 'industrie', 'industrie']; // l'époque dessinée pour chaque palier militaire (PALIERS)
const ere = palier => ERES[Math.max(0, Math.min(5, palier | 0))], hex = c => new THREE.Color(c).getHex();
// ce que chaque palier change à la tenue de son époque : piques puis fusils, bicorne de la levée en masse, shako et pantalon garance, képi
const GARANCE = 0xb3302a, SUR = [{ arme: 'lance' }, null, { revers: 0xe8e2d8 }, null, { coiffe: 'shako', bas: GARANCE }, { coiffe: 'kepi', bas: GARANCE }];
const borne = p => Math.max(0, Math.min(5, p | 0)), vetir = (palier, f) => { KIT.surTenue(SUR[borne(palier)]); try { return f(); } finally { KIT.surTenue(null); } };
const troupe = (cle, couleur, palier) => { const ep = ere(palier), p = borne(palier); return refait(`troupe|${cle}|${p}|${couleur}`, () => vetir(p, () => troupesDe(ep)[cle](makeRng(cle), 0, couleur))); };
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
const K_FIG = 4.9, tenueDe = P => { const p = PALIERS.indexOf(P); KIT.style(ere(p)); return { ...KIT.tenue(), ...SUR[borne(p)], arme: 'fusil' }; }; // (un soldat isolé porte le fusil : les piques ne se lisent qu'en rangs)
/** Un fantassin en (x, z), face à +z, dans la tenue du palier P ; genre 'chasseur' : habit vert. */
export function fantassin(L, P, x, z, roy, genre = 'ligne') { const T = tenueDe(P); dansLot(L, g => KIT.figurine(g, 0, 0, { ...T, habit: genre === 'chasseur' ? 0x2f4a32 : hex(roy) }, K_FIG), x, z); }
/** Une pièce d'artillerie en (x, z), le tube vers +z. */
export function canon(L, P, x, z) { tenueDe(P); dansLot(L, g => KIT.piece(g, 0, 0, 6.5), x, z); }
