// Les modèles dessinés par le moteur (../engine/Empire.js) servis aux jeux dans les conventions de web_engine : un groupe à
// l'échelle 0,1 dont le premier enfant est le corps, en unités de 10 par case (les emprises de monde.js et sieges.js le mesurent),
// suivi des fenêtres qui s'allument la nuit et des pièces animées. Les modules relais (modeles.js, antiques.js, agents.js) s'en servent.
import * as THREE from '../three/three.module.js';
import { chaqueImage, moteur } from './scene.js';
import { MAT, FEN, LUEUR, animer, majLueurs } from '../engine/Maquette.js';
import { geoDe } from '../engine/models.js';
import { KIT, REFAITS } from '../engine/Empire.js';
import { Anciens } from '../engine/Anciens.js';
import { makeRng } from '../engine/noise.js';

const cache = new Map(), vivants = new Set();
/** Le modèle d'une clé, fabriqué une fois : { m, body, win, neon }. */
export function modeleRefait(cle, fabrique) {
  let M = cache.get(cle);
  if (!M) { const m = fabrique(); cache.set(cle, M = { m, body: m.body.build().scale(10, 10, 10), win: m.win.empty ? null : m.win.build(), neon: m.neon.empty ? null : m.neon.build() }); }
  return M;
}
/** Une géométrie du moteur (dessin(g) sur un Geo, en unités du moteur) ajoutée à un lot de web_engine, en (x, z), tournée de ry. */
export function dansLot(L, dessin, x = 0, z = 0, ry = 0, y = 0) { const g = geoDe(dessin).scale(10, 10, 10); if (ry) g.rotateY(ry); L.g.push(g.translate(x, y, z)); }
/** Un groupe neuf sur le modèle d'une clé ; ph décale ses animations, mat remplace le matériau du corps (chantier en transparence). */
export function refait(cle, fabrique, ph = 0, mat = MAT) {
  const { m, body, win, neon } = modeleRefait(cle, fabrique), mesh = new THREE.Group(), g = new THREE.Group(); mesh.scale.setScalar(0.1); g.scale.setScalar(10);
  const corps = new THREE.Mesh(body, mat); corps.castShadow = corps.receiveShadow = true; mesh.add(corps, g);
  if (win) g.add(new THREE.Mesh(win, FEN)); if (neon) g.add(new THREE.Mesh(neon, LUEUR));
  g.userData.pieces = m.parts.map(p => { const o = new THREE.Mesh(p.geo, p.glow ? FEN : mat); o.castShadow = !p.glow; o.matrixAutoUpdate = false; g.add(o); return { p, o }; }); g.userData.ph = ph;
  animer(g, 0); // (les pièces à leur place dès la pose)
  mesh.addEventListener('added', () => { if (m.parts.length || mesh.userData.image) vivants.add(mesh); }); // (retiré de la scène, il n'est plus animé ; remis, il l'est de nouveau)
  mesh.userData.modele = m;
  return mesh;
}
// (userData.image : la vie propre d'un agent, d'une troupe ; s'il rend faux, les pièces restent figées)
chaqueImage(() => { majLueurs(); const t = performance.now() / 1000; for (const mesh of vivants) { if (!mesh.parent) { vivants.delete(mesh); continue; } if (mesh.visible && mesh.userData.image?.(mesh, t) !== false) animer(mesh.children[1], t); } });

// ── Le monde vivant du moteur (../engine/Anciens.js) prêté aux jeux : scènes de mission, vie des quartiers.
let monde = null;
/** L'animateur du moteur sur la scène du jeu, à l'époque donnée. */
export function vivant(epoque = 'ancien') { if (!monde) { monde = new Anciens(moteur); monde.etat = {}; chaqueImage(dt => monde.update(dt, performance.now() / 1000)); } monde.ep = REFAITS[epoque] ? epoque : 'ancien'; return monde; }

// ── Navires (marine.js) : la coque et le gréement du moteur à la place de ceux de web_engine, à la même longueur, proue vers +x.
const GENRE = { fregateH: 'fregate', vaisseauH: 'vaisseau', cuirasse: 'vapeur' };
function coque(genre, roy, epoque, longueur) {
  KIT.style(REFAITS[epoque] ? epoque : 'ancien'); const g = KIT.navire(genre, roy); g.computeBoundingBox(); const b = g.boundingBox, k = longueur / (b.max.z - b.min.z);
  return g.translate(0, 0, -(b.max.z + b.min.z) / 2).scale(k, k, k).rotateY(Math.PI / 2);
}
/** Remplace la géométrie d'un modèle de navire de marine.js (r : { g, T, roues… }) ; pavillons, sabords et fumée gardent leurs places. */
export function navireRefait(r, type, epoque, roy) { r.g = coque(GENRE[type] || type, roy, epoque, r.T.L); r.roues = []; }
/** De même pour la chaloupe et ses passagers. */
export function chaloupeRefaite(r, roy, epoque) {
  r.g = coque('chaloupe', roy, epoque, 2.4); const T = KIT.tenue();
  r.pg = geoDe(g => { for (const x of [-0.07, -0.02, 0.03, 0.08]) KIT.figurine(g, x, 0, { ...T, arme: null, bouclier: null }, 2.6, Math.PI / 2); }).scale(10, 10, 10).translate(0, 0.25, 0);
}

// ── Forts (forts.js) : la redoute, le fort et la citadelle du moteur dans le groupe des murs (qui monte pendant les travaux).
function redoute(roy) {
  const m = KIT.modele(), P = [0, 1, 2, 3, 4].map(k => [Math.cos(k * 1.2566 + 1.571) * 0.5, Math.sin(k * 1.2566 + 1.571) * 0.5]);
  m.body.cyl(0.66, 0.74, 0.02, 5, 0x9fb44a, { ry: Math.PI / 2 }); P.forEach((p, k) => { const q = P[(k + 1) % 5]; k === 0 ? 0 : KIT.rempart(m, p[0], p[1], q[0], q[1], 0.08, 0x9c7a4a); KIT.palissade(m, p[0] * 1.08, p[1] * 1.08, q[0] * 1.08, q[1] * 1.08, 0.06); });
  for (const x of [-0.14, 0.14]) m.body.cone(0.08, 0.1, 6, 0xe8e2d0, { x, z: -0.12 }); KIT.feu(m, 0, 0.1, 0.4); KIT.tonneaux(m, 0.24, 0.1, 3);
  KIT.anime(m, 'canon', KIT.canon(), (t, o) => o.makeRotationY(Math.PI).setPosition(0, 0.09, -0.4 + Math.max(0, Math.sin(t * 0.5)) ** 10 * 0.02)); KIT.anime(m, 'garde', KIT.peloton(3), (t, o) => o.makeTranslation(Math.sin(t * 0.3) * 0.16, 0.02, 0.24));
  KIT.drapeau(m, 0.2, 0.02, -0.2, roy, 0.2); return m;
}
/** Pose le fort de niveau n dans murs (les pièces de web_engine y sont masquées, sauf son drapeau) ; rend la hauteur et le chemin de ronde. */
export function fortRefait(murs, n, roy, epoque, drap) {
  const ep = REFAITS[epoque] ? epoque : 'ancien', s = [0.6, 0.6, 0.62, 0.74][n] || 0.6, cz = -0.16;
  for (const c of murs.children) if (c !== drap) c.visible = false;
  const g = refait(`fort|${ep}|${n}|${roy}`, () => { KIT.style(ep); return n === 1 ? redoute(roy) : REFAITS[ep].citadelle(makeRng('fort' + n), n, roy); });
  g.scale.setScalar(0.1 * s); g.position.z = cz; murs.add(g); if (drap) drap.visible = false; // (le modèle porte ses drapeaux aux couleurs du royaume)
  const R = 0.5 * s * 0.94, ronde = [0, 1, 2, 3, 4].map(k => [Math.cos(-k * 1.2566 + 1.571) * R, cz + Math.sin(-k * 1.2566 + 1.571) * R]);
  return { H: (n === 1 ? 0.08 : 0.14) * s, ronde };
}
