// ─────────────────────────────────────────────────────────────
//  Galerie du mode militaire (galerie_militaire.html) : chaque modèle seul sur un socle, qui tourne et s'anime
//  (unités, menaces, défenses à leurs trois niveaux et robotisées, bâtiments de la base, décors), aux couleurs d'un camp,
//  avec ou sans améliorations. Les modèles sont ceux du jeu (src/engine/ModelesMilitaires.js).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { modeleUnite, modeleDefense, modeleEpave, modeleDrapeau, modeleQuai, modeleCommandement, modeleLaboratoire, modeleBatterie, modeleCratere } from '../engine/ModelesMilitaires.js';
import { UNITES, DEFENSES } from '../ville/militaire.js';

const $ = (s) => document.querySelector(s);
const CAMPS = [['Bleu', 0x3a6ea5], ['Rouge', 0xc0392b], ['Vert', 0x27ae60], ['Orange', 0xd68910], ['Violet', 0x8e44ad]];
const AMS = [['blindage', 'Blindage'], ['radar', 'Radar'], ['missiles', 'Missiles'], ['camouflage', 'Camouflage'], ['moteur', 'Moteur'], ['portee', 'Portée']];
const MENACES = { pirate: ['Pirates', '🏴‍☠️'], envahisseur: ['Navire envahisseur', '👾'], envahisseur_avion: ['Avion envahisseur', '👾'] };
const NIV = ['', 'niveau 1', 'niveau 2', 'niveau 3'];

/** Le catalogue : groupe, nom, icône, fabrique (couleur du camp, améliorations) ; am : le modèle accepte les améliorations. */
const CAT = [];
const TYPES = { infanterie: 'Infanterie', vehicule: 'Véhicules', aviation: 'Aviation', navire: 'Marine' };
for (const [id, u] of Object.entries(UNITES)) CAT.push({ g: TYPES[u.type], nom: u.nom, ic: u.icone, f: (C, A) => modeleUnite(id, C, A), am: true });
for (const [id, [nom, ic]] of Object.entries(MENACES)) CAT.push({ g: 'Menaces', nom, ic, f: () => modeleUnite(id, id === 'pirate' ? 0x2a2a2a : 0x7a2aa0, []) });
for (const [id, d] of Object.entries(DEFENSES)) {
  for (const n of [1, 2, 3]) CAT.push({ g: 'Défenses', nom: `${d.nom.replace('Défense ', '')} · ${NIV[n]}`, ic: d.icone, f: (C, A) => modeleDefense(id, n, false, C, A), am: true, def: true });
  CAT.push({ g: 'Défenses', nom: `${d.nom.replace('Défense ', '')} · robotisée`, ic: '🤖', f: (C, A) => modeleDefense(id, 3, true, C, A), am: true, def: true });
}
CAT.push(
  { g: 'Base', nom: 'Commandement', ic: '🏛️', f: C => modeleCommandement(C) },
  { g: 'Base', nom: 'Laboratoire de robotique', ic: '🔬', f: C => modeleLaboratoire(C) },
  { g: 'Base', nom: 'Batterie côtière', ic: '💥', f: C => modeleBatterie(C) },
  { g: 'Base', nom: 'Quai militaire', ic: '⚓', f: C => modeleQuai(C) },
  { g: 'Base', nom: 'Drapeau', ic: '🚩', f: C => modeleDrapeau(C) },
  { g: 'Décors', nom: 'Épave', ic: '🔥', f: () => modeleEpave() },
  { g: 'Décors', nom: 'Cratère', ic: '🕳️', f: () => modeleCratere() },
);

// ── La scène ─────────────────────────────────────────────────
const R = new THREE.WebGLRenderer({ antialias: true });
R.setPixelRatio(Math.min(2, devicePixelRatio)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping;
$('#vue').appendChild(R.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xdfe6ea); scene.fog = new THREE.Fog(0xdfe6ea, 6, 14);
const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f80, 1.6));
const soleil = new THREE.DirectionalLight(0xfff2dc, 2.6); soleil.position.set(2.5, 4, 2); soleil.castShadow = true;
soleil.shadow.mapSize.set(2048, 2048); Object.assign(soleil.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 0.5, far: 10 }); soleil.shadow.bias = -0.0005; soleil.shadow.normalBias = 0.01;
scene.add(soleil);
const sol = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.45, 0.06, 6), new THREE.MeshLambertMaterial({ color: 0x8fa36a }));
sol.position.y = -0.03; sol.receiveShadow = true; scene.add(sol);
const mer = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshLambertMaterial({ color: 0x9cc4d4 })); mer.rotation.x = -Math.PI / 2; mer.position.y = -0.05; scene.add(mer);
const corps = new THREE.MeshLambertMaterial({ vertexColors: true }), vitres = new THREE.MeshBasicMaterial({ vertexColors: true });
const pivot = new THREE.Group(); scene.add(pivot);

let choix = 0, camp = 0, ams = new Set(), pieces = [], vise = 0.35, t = 0, angle = 0.6, auto = true, fige = false;
function afficher() {
  for (const o of [...pivot.children]) { pivot.remove(o); o.traverse(x => x.geometry?.dispose()); }
  const it = CAT[choix], mod = it.f(CAMPS[camp][1], it.am ? [...ams] : []);
  pieces = [];
  for (const p of mod.parts) {
    const mesh = new THREE.Mesh(p.geo, p.vitre ? vitres : corps); mesh.castShadow = mesh.receiveShadow = !p.vitre;
    if (p.move) { mesh.matrixAutoUpdate = false; p.move(0, mesh.matrix); pivot.add(mesh); pieces.push({ mesh, move: p.move }); continue; } // (les armes d'Armes.js)
    if (!p.nom) { pivot.add(mesh); continue; }
    const g = new THREE.Group(); g.position.fromArray(p.pivot); g.add(mesh); pivot.add(g); pieces.push({ nom: p.nom, g }); // (la pièce est dessinée autour de son pivot)
  }
  pivot.scale.setScalar(1); pivot.position.set(0, 0, 0);
  const b = new THREE.Box3().setFromObject(pivot), s = b.getBoundingSphere(new THREE.Sphere());
  const k = 0.9 / Math.max(0.08, s.radius); pivot.scale.setScalar(k); pivot.position.set(-s.center.x * k, b.min.y < -0.01 ? 0 : -b.min.y * k, -s.center.z * k); // (les coques gardent leur ligne de flottaison en y = 0)
  const eau = b.min.y < -0.01; sol.visible = !eau; mer.position.y = eau ? 0 : -0.05; vise = Math.max(0.12, (b.max.y - Math.max(0, b.min.y)) * k / 2);
  $('#nom').textContent = `${it.ic} ${it.nom}`; $('#groupe').textContent = it.g;
  for (const [i, el] of document.querySelectorAll('#liste button').entries()) el.classList.toggle('on', i === choix);
  $('#ams').hidden = !it.am;
}
function animer(dt) {
  if (!fige) t += dt;
  for (const { nom, g, mesh, move } of pieces) {
    if (move) { move(t, mesh.matrix, { pas: t * 6, amp: 0.6, feu: (t / 3) % 1 }); mesh.matrixWorldNeedsUpdate = true; continue; }
    const r = g.rotation; r.set(0, 0, 0);
    if (nom === 'jambeG') r.x = Math.sin(t * 6) * 0.5; else if (nom === 'jambeD') r.x = -Math.sin(t * 6) * 0.5;
    else if (nom === 'rotor') r.y = t * 22; else if (nom === 'rotorQ') r.x = t * 30; else if (nom === 'helice') r.z = t * 35;
    else if (nom === 'radar') r.y = t * 1.4; else if (nom === 'tourelle') r.y = Math.sin(t * 0.5) * 1.2; else if (nom === 'drapeau') r.y = Math.sin(t * 2.3) * 0.35;
  }
}
function taille() { const w = $('#vue').clientWidth, h = $('#vue').clientHeight; R.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
const vueTaille = new ResizeObserver(taille); vueTaille.observe($('#vue'));
let avant = performance.now();
R.setAnimationLoop((now) => {
  const dt = Math.min(0.05, (now - avant) / 1000); avant = now; animer(dt);
  if (auto) angle += dt * 0.35;
  const d = 4; cam.position.set(Math.sin(angle) * d, d * 0.55, Math.cos(angle) * d); cam.lookAt(0, vise, 0);
  R.render(scene, cam);
});

// ── L'interface ──────────────────────────────────────────────
let html = '', g0 = '';
CAT.forEach((it, i) => { if (it.g !== g0) { html += `<h2>${it.g}</h2>`; g0 = it.g; } html += `<button data-i="${i}"><span>${it.ic}</span>${it.nom}</button>`; });
$('#liste').innerHTML = html;
$('#liste').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { choix = +b.dataset.i; afficher(); } });
$('#camps').innerHTML = CAMPS.map(([n, c], i) => `<button data-i="${i}" title="${n}" aria-label="Camp ${n}" style="background:#${c.toString(16).padStart(6, '0')}"></button>`).join('');
$('#camps').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; camp = +b.dataset.i; for (const x of $('#camps').children) x.classList.toggle('on', x === b); afficher(); });
$('#camps').children[0].classList.add('on');
$('#ams').innerHTML = AMS.map(([id, n]) => `<label><input type="checkbox" value="${id}">${n}</label>`).join('');
$('#ams').addEventListener('change', ev => { ev.target.checked ? ams.add(ev.target.value) : ams.delete(ev.target.value); afficher(); });
const pas = (k) => { choix = (choix + k + CAT.length) % CAT.length; afficher(); document.querySelectorAll('#liste button')[choix].scrollIntoView({ block: 'nearest' }); };
$('#prec').onclick = () => pas(-1); $('#suiv').onclick = () => pas(1);
$('#tourne').onclick = () => { auto = !auto; $('#tourne').textContent = auto ? '⏸' : '▶'; $('#tourne').setAttribute('aria-label', auto ? 'Arrêter la rotation' : 'Faire tourner'); };
addEventListener('keydown', ev => { if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') { pas(1); ev.preventDefault(); } if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') { pas(-1); ev.preventDefault(); } });
let glisse = null; // tourner à la main
R.domElement.addEventListener('pointerdown', ev => { glisse = ev.clientX; auto = false; $('#tourne').textContent = '▶'; });
addEventListener('pointermove', ev => { if (glisse != null) { angle -= (ev.clientX - glisse) * 0.01; glisse = ev.clientX; } });
addEventListener('pointerup', () => { glisse = null; });
const q = new URLSearchParams(location.search).get('i'); if (q != null) choix = Math.max(0, Math.min(CAT.length - 1, +q || 0));
afficher();
window.GALERIE = { CAT, choisir: (i, A = []) => { choix = i; ams = new Set(A); afficher(); }, angle: (a) => { angle = a; auto = false; }, figer: (x = 0) => { t = x; fige = true; } };
