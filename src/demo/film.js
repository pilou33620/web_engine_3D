// ─────────────────────────────────────────────────────────────
//  Le film de démarrage de Cités de l'archipel, tourné dans la maquette de la ville (voies.js) par outils/film.mjs : une image à la fois,
//  le temps arrêté entre deux, donc le même film à chaque tournage.
//  window.pretFilm ; window.DUREE (s) ; window.image(t) : joue la scène jusqu'à t (1/IPS s de plus) et rend l'image dans le canevas.
//  Les textes, les prix et les compteurs sont par-dessus, dans le jeu (web_cites/js/intro.js) : mêmes instants que PLANS.
// ─────────────────────────────────────────────────────────────
import './voies.js';
import * as THREE from 'three';

const { e, PLAN, etapes, dessin, lueurs, pieces, halos, VT, trains, trams, autos, NIVEAUX, at } = window.voies, O = at(0, 0), IPS = 30;
const doux = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (6 * t - 15) + 10); }, mix = (a, b, t) => a + (b - a) * t;
window.DUREE = 34;
e.post.fx.uniforms.uPoints.value = 160; // (le flou du lointain bien lisse : le temps de calcul ne compte pas ici)
for (const o of document.querySelectorAll('nav, .bulle-cam')) o.remove();

// ── Le dessin des voies, rangé du centre vers l'extérieur : les routes poussent depuis la ville (dans l'ordre du dessin, elles surgissaient par morceaux épars)
for (const [d, f] of [[0, etapes.route / 3], [etapes.route / 3, etapes.fin / 3]]) {
  const A = dessin.geometry.attributes, P = A.position.array, loin = (k) => Math.hypot((P[k * 9] + P[k * 9 + 3] + P[k * 9 + 6]) / 3 - O.x, (P[k * 9 + 2] + P[k * 9 + 5] + P[k * 9 + 8]) / 3 - O.z);
  const l = Array.from({ length: f - d }, (_, i) => [loin(d + i), d + i]).sort((a, b) => a[0] - b[0]);
  for (const n of ['position', 'normal', 'color']) { const a = A[n].array, s = a.slice(); l.forEach(([, k], i) => { for (let j = 0; j < 9; j++) a[(d + i) * 9 + j] = s[k * 9 + j]; }); A[n].needsUpdate = true; }
}

// ── La caméra : [instant, x, z, hauteur visée, distance, inclinaison, angle], lissée d'une clé à la suivante ; un plan : ses clés
const X = O.x, Z = O.z, TRAIN = trains[0], N = NIVEAUX.reduce((m, n) => (Math.hypot(n.x - at(0, -4).x, n.z - at(0, -4).z) < Math.hypot(m.x - at(0, -4).x, m.z - at(0, -4).z) ? n : m));
const PLANS = [
  { de: 0, cles: [[0, X + 2, Z + 3, 0.1, 27, 0.16, -0.7], [4.4, X + 1, Z, 0.1, 13, 0.42, -0.15]] },                 // l'île vierge, à l'aube
  { de: 4.4, cles: [[4.4, X + 1.8, Z, 0.1, 11.5, 0.86, 0.12], [8.8, X + 1.8, Z - 0.1, 0.1, 9.5, 0.72, 0.42]] },      // les routes se tracent
  { de: 8.8, cles: [[8.8, X + 2.6, Z + 0.2, 0.1, 6.6, 0.56, 0.5], [14.4, X + 2.4, Z - 0.6, 0.1, 6.0, 0.5, -0.25]] }, // les quartiers sortent de terre
  { de: 14.4, cles: [[14.4, at(0, 4).x, Z + 0.2, 0.14, 1.5, 0.42, 0.5], [18, at(0, 4).x, Z, 0.35, 3.1, 0.36, 0.05]] }, // un quartier monte de niveau : ses habitants d'abord, de près
  { de: 18, tram: true },
  { de: 20.4, cles: [[20.4, N.x + 0.12, N.z + 0.02, 0.1, 1.75, 0.44, 0.8], [26.6, N.x + 0.08, N.z, 0.1, 1.45, 0.4, 1.0]] },             // le passage à niveau : la voiture s'arrête, le train passe, elle repart
  { de: 26.6, cles: [[26.6, X + 1.6, Z, 0.2, 6.4, 0.4, -0.35], [30, X + 1.2, Z, 0.2, 5.6, 0.36, -0.1]] },            // l'orage
  { de: 30, cles: [[30, X + 1.2, Z, 0.2, 7, 0.34, 0.1], [34, X + 1.4, Z - 0.3, 0.2, 15, 0.5, 0.35]] },               // la ville, la nuit
];
const R = e.rig, cam = { x: 0, z: 0, y: 0, d: 10, p: 0.5, a: 0 };
R.update = R.apply = () => {}; R.pitch = () => cam.p; e.q.fpsMax = 0; e.q.auto = false;
function viser([, x, z, y, d, p, a]) {
  Object.assign(cam, { x, z, y, d, p, a }); R.target.set(x, y, z); R.dist = R.goalDist = d; R.yaw = R.goalYaw = a;
  const c = e.camera; c.position.set(x + Math.sin(a) * Math.cos(p) * d, y + Math.sin(p) * d, z + Math.cos(a) * Math.cos(p) * d); c.near = Math.max(0.1, d * 0.04); c.far = d * 6 + 400; c.lookAt(R.target); c.updateProjectionMatrix(); c.updateMatrixWorld();
}
let lisseX = null;
function camera(t) {
  const P = PLANS.filter(p => p.de <= t).at(-1);
  if (P.tram) { const v = trams[0].r.parts[1].position, u = (t - P.de) / 2.4; if (!lisseX) lisseX = [v.x, v.z]; lisseX[0] = mix(lisseX[0], v.x, 0.2); lisseX[1] = mix(lisseX[1], v.z, 0.2); viser([0, lisseX[0], lisseX[1], v.y + 0.02, mix(1.75, 2.1, u), 0.3, mix(2.3, 1.9, u)]); return; }
  const [A, B] = P.cles, u = doux((t - A[0]) / (B[0] - A[0])) * 0.55 + (t - A[0]) / (B[0] - A[0]) * 0.45; viser(A.map((v, i) => (i ? mix(v, B[i], u) : 0)));
}

// ── L'état de départ : l'île, son centre-ville, et rien d'autre
const montrer = (oui) => { for (const o of [...trains, ...trams]) for (const g of o.r.parts) g.visible = oui; for (const a of autos) a.g.visible = oui; pieces.visible = oui; };
for (const c of e.grid.cells) if (c.river && Math.hypot(c.x - O.x - 1, c.z - O.z - 2) < 3.5) c.rail = true; // (pas de grande plante des berges devant la caméra)
const Q = PLAN.quartiers.filter(q => q[2] !== 'centre'); for (const [r, k] of Q) e.ville.retirer(at(r, k));
dessin.geometry.setDrawRange(0, 0); lueurs.visible = false; montrer(false); e.lights.setExtra([]);
// l'anneau doré sous le quartier qu'on pose
const anneau = new THREE.Mesh(new THREE.RingGeometry(0.86, 0.95, 6, 1, Math.PI / 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, toneMapped: false, depthWrite: false })); anneau.visible = false; e.scene.add(anneau);

// ── Le montage : [instant, geste], dans l'ordre
const poser = ([r, k, type, n], niveau = n, animer = true) => { const c = at(r, k); c.reserve = false; e.ville.poser(c, type, { etat: 'niveau' + niveau, animer }); };
const quartier = (r, k) => Q.find(q => q[0] === r && q[1] === k), ECRAN = new Set(['0,2', '0,4', '0,6', '-2,2', '-2,4', '3,1', '3,3', '2,8', '-2,-2']);
const gestes = [];
const VEDETTES = [[0, 4, 1], [0, 2, 1], [0, 6], [-2, 2], [-2, 4], [3, 3], [3, 1], [2, 8]]; // (dans le champ, un par un)
VEDETTES.forEach(([r, k, n], i) => { const t = 9.3 + i * 0.6; gestes.push([t - 0.35, () => { const c = at(r, k); anneau.position.set(c.x, c.h + 0.03, c.z); anneau.visible = true; }], [t, () => poser(quartier(r, k), n)], [t + 0.2, () => { anneau.visible = false; }]); });
gestes.push([14.4, () => { for (const q of Q) if (!at(q[0], q[1]).building) poser(q, q[3], false); e.vegetation.rebuild(); }]);
gestes.push([15.3, () => e.ville.niveau(at(0, 4), 2)], [16.6, () => e.ville.niveau(at(0, 4), 3)], [15.9, () => e.ville.niveau(at(0, 2), 2)], [17.2, () => e.ville.niveau(at(0, 2), 3)]);
gestes.push([18, () => { montrer(true); lueurs.visible = true; e.lights.setExtra(halos); trams[0].d = VT ? surPont() : 0; }], [20.4, () => { TRAIN.d = N.s - 1.38; TRAIN.attente = 0; TRAIN.v = 0.7; trains[1].d = TRAIN.d + VT.L / 2; passage(); }]);
gestes.push([26.6, () => { e.weather.set('orage'); e.ambiance.setHour(16.6); avance(9); }], [27.2, () => foudre(-1.5, -2)], [28.3, () => foudre(2.5, -3)], [29.2, () => foudre(0.6, -1.2)]);
gestes.push([30, () => { e.weather.set('clair'); avance(14); e.ambiance.setHour(20.2); avance(2); }]);
const foudre = (dx, dz) => e.weather.strike(X + dx, Z + dz, 0.4);
/** Des voitures arrivent au passage à niveau : deux de l'est, une de l'ouest ; les autres et les trams sont ailleurs. */
const passage = () => {
  const l = autos.filter(a => a.stops.some(s => s[1] === N)), T = l[0].T, S = l[0].stops.filter(s => s[1] === N).map(s => s[0]), est = S.sort((a, b) => cote(T, b) - cote(T, a));
  l.forEach((a, i) => { if (a.T !== T) return; const [s, avant] = [[est[0], 0.52], [est[0], 0.75], [est[1], 0.6]][i] || [est[0] + T.L * 0.5, i * 0.3]; a.d = s - avant; a.v = a.v0; a.bloque = 0; }); for (const o of trams) o.attente = 9;
};
const cote = (T, s) => { let k = 0; while (k < T.s.length - 1 && T.s[k] < ((s % T.L) + T.L) % T.L) k++; return T.pts[k][0]; }; // (plus grand : à l'est)
/** Où mettre le tram pour qu'il passe le pont de l'est au milieu du plan. */
const surPont = () => { const T = trams[0].T, c = at(1, 7); let m = 0, d = 9; T.pts.forEach((p, i) => { const q = Math.hypot(p[0] - c.x, p[1] - c.z); if (q < d) { d = q; m = T.s[i]; } }); return m - 0.25; };
/** L'heure et la couleur du ciel, selon l'instant. */
const heure = (t) => { if (t < 4.4) e.ambiance.setHour(mix(6.6, 8.6, t / 4.4)); else if (t < 26.6) e.ambiance.setHour(mix(9, 13.5, (t - 4.4) / 22.2)); else if (t >= 30) e.ambiance.setHour(mix(20.2, 21.6, (t - 30) / 4)); };
gestes.sort((a, b) => a[0] - b[0]);

// ── Le temps : il n'avance que quand on le demande
let T = performance.now(), file = []; const horloge = () => T; performance.now = horloge; window.requestAnimationFrame = (f) => file.push(f);
const pas = (dt) => { T += dt * 1000; const l = file; file = []; for (const f of l) f(T); };
/** Laisse passer des secondes sans filmer (la météo et la lumière s'installent). */
function avance(s) { const d = e.post.render; e.post.render = () => {}; for (let k = 0; k < s * 10; k++) { T += 100; for (const x of [e.weather, e.ambiance, e.particles]) x.update(0.1, e.time); } e.post.render = d; }
let i = 0;
window.image = (t) => {
  while (gestes[i] && gestes[i][0] <= t) gestes[i++][1]();
  const n = etapes.route; dessin.geometry.setDrawRange(0, t < 4.8 ? 0 : t < 8.4 ? Math.floor(n * doux((t - 4.8) / 3.6) / 3) * 3 : t < 14.4 ? Math.floor(mix(n, etapes.fin, doux((t - 8.4) / 4)) / 3) * 3 : Infinity);
  // (à 18 s : le tram rejoint le pont avant que la caméra le cherche)
  heure(t); if (t >= 18 && !lisseX) pas(1 / IPS); camera(t); pas(1 / IPS); return e.renderer.domElement;
};
window.PLANS = PLANS; window.IPS = IPS; setTimeout(function pret() { if (file.length) window.pretFilm = true; else setTimeout(pret, 100); }, 1500); // (file : la boucle du moteur attend son image, ses programmes compilés)
