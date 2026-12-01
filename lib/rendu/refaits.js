// Les modèles dessinés par le moteur (../engine/Empire.js) servis aux jeux dans les conventions de web_engine : un groupe à
// l'échelle 0,1 dont le premier enfant est le corps, en unités de 10 par case (les emprises de monde.js et sieges.js le mesurent),
// suivi des fenêtres qui s'allument la nuit et des pièces animées. Les modules relais (modeles.js, antiques.js, agents.js) s'en servent.
import * as THREE from '../three/three.module.js';
import { chaqueImage } from './scene.js';
import { MAT, FEN, LUEUR, animer, majLueurs } from '../engine/Maquette.js';

const cache = new Map(), vivants = new Set();
/** Le modèle d'une clé, fabriqué une fois : { m, body, win, neon }. */
export function modeleRefait(cle, fabrique) {
  let M = cache.get(cle);
  if (!M) { const m = fabrique(); cache.set(cle, M = { m, body: m.body.build().scale(10, 10, 10), win: m.win.empty ? null : m.win.build(), neon: m.neon.empty ? null : m.neon.build() }); }
  return M;
}
/** Un groupe neuf sur le modèle d'une clé ; ph décale ses animations, mat remplace le matériau du corps (chantier en transparence). */
export function refait(cle, fabrique, ph = 0, mat = MAT) {
  const { m, body, win, neon } = modeleRefait(cle, fabrique), mesh = new THREE.Group(), g = new THREE.Group(); mesh.scale.setScalar(0.1); g.scale.setScalar(10);
  const corps = new THREE.Mesh(body, mat); corps.castShadow = corps.receiveShadow = true; mesh.add(corps, g);
  if (win) g.add(new THREE.Mesh(win, FEN)); if (neon) g.add(new THREE.Mesh(neon, LUEUR));
  g.userData.pieces = m.parts.map(p => { const o = new THREE.Mesh(p.geo, p.glow ? FEN : mat); o.castShadow = !p.glow; o.matrixAutoUpdate = false; g.add(o); return { p, o }; }); g.userData.ph = ph;
  animer(g, 0); // (les pièces à leur place dès la pose)
  if (m.parts.length) mesh.addEventListener('added', () => vivants.add(mesh)); // (retiré de la scène, il n'est plus animé ; remis, il l'est de nouveau)
  mesh.userData.modele = m;
  return mesh;
}
chaqueImage(() => { majLueurs(); const t = performance.now() / 1000; for (const mesh of vivants) { if (!mesh.parent) { vivants.delete(mesh); continue; } if (mesh.visible) animer(mesh.children[1], t); } });
