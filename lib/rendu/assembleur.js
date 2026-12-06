// L'assembleur des modèles servis aux jeux, commun à toutes les époques : modele() et animer() (fumées, rotors, fenêtres la nuit,
// courant, pièces mobiles), piece(), fum(), oiseaux(), arbres, toit, dalle — en unités de 10 par case. Les dessins viennent de
// modernes.js (installations et quartiers modernes), antiques.js, chroniques.js… ; modernes.js le réexporte pour les jeux.
import { THREE, chaqueImage, pres } from './scene.js';
import { lot, fige, translucide } from './toon.js';
import { climat, bouffee } from './vie.js';
import { reflets, eteint } from './crises.js';
import { feuPhare } from './nuit.js';
import { geoDe } from '../engine/models.js';
import { FEN, LUEUR } from '../engine/Maquette.js';
import { dansLot, oiseauRefait, arbreRefait, grueRefaite } from './refaits.js';
import { toitRefait, dalleRefaite, rotorRefait } from './refaits_divers.js';
import { flammeP } from './refaits_vie.js';

const R = 10;
// un hasard reproductible : les variantes suivent la graine
let g = 1;
function rnd() { g = (g + 0x6D2B79F5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
/** semer({ q, r }) : la graine du hasard (modele() la pose ; debordDecharge s'en sert). */
const semer = t => { g = t.q * 7919 + t.r * 104729 + 13; };
const entre = (a, b) => a + rnd() * (b - a);

/** Un arbre du décor du moteur en (x, z), de taille s. */
function arbre(L, x, z, s = 1) { return arbreRefait(L, x, z, s); }
// une pièce animée, dessinée à part autour de l'origine (dessin(P)), posée en (x, y, z) et animée par animer() :
// a = 'tourne' (v rad/s autour de axe), 'oscille' (± amp rad), 'glisse' (± amp le long de axe), 'pulse' (échelle 1 ± amp), 'clignote',
// 'marche' (glisse en sautillant, comme une troupe au pas), 'coule' (avance de -amp à +amp puis repart du début : eau, flèches),
// 'chemin' (axe = liste de points [x, y, z, visible] parcourus en boucle en 1/v s, la pièce tournée vers où elle va ; visible = 0 la cache sur ce tronçon),
// 'rare' (une scène qui n'apparaît qu'une fraction amp du temps, toutes les 1/v s, et s'agite pendant ce temps : clins d'œil) ;
// v : vitesse, ph : décalage. Sans ex.pieces (modèle dessiné hors de modele()), la pièce est posée immobile dans L.
function piece(L, ex, dessin, x, y, z, a, axe = 'y', amp = 1, v = 1, ph = 0) {
  if (ex?.pieces) { ex.pieces.push({ dessin, pos: [x, y, z], a, axe, amp, v, ph }); return; }
  const P = lot(); dessin(P); transfere(P, L, x, y, z);
}
const fum = (ex, ...f) => ex?.fum?.push(f);
// des oiseaux qui tournent en rond au-dessus de (x, z), à la hauteur h, sur un cercle de rayon r (ailes en V)
const oiseaux = (L, ex, x, z, h, r, n = 3, col = 0x3a3a3a, v = .6) => piece(L, ex, P => {
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + k * .4, bx = Math.cos(a) * r, bz = Math.sin(a) * r, by = (k % 2) * .7;
    oiseauRefait(P, bx, by, bz, -a, col); }
}, x, h, z, 'tourne', 'y', 1, v);
// un arbre qui ploie dans le vent
const arbreVent = (L, ex, x, z, s = 1, ph = 0) => piece(L, ex, P => arbre(P, 0, 0, s), x, 0, z, 'oscille', 'z', .07, 1.3, ph);

function transfere(src, L, x, y, z, ry = 0, s = 1) { for (const k of ['g', 'o']) for (const geo of src[k]) { if (s !== 1) geo.scale(s, s, s); if (ry) geo.rotateY(ry); geo.translate(x, y, z); L[k].push(geo); } }
/** Le rotor d'une éolienne (il tourne autour de z). */
function rotor() { const L = lot(); rotorRefait(L); return fige(L, new THREE.Group()); }
/** Un toit à deux pans posé en (x, y, z) : largeur w (selon x), faîtage de longueur d (selon z), hauteur h ; ry tourne le tout (unités de 10 par case). */
function toit(L, w, d, h, col, x, y, z, ry = 0) { dansLot(L, g => toitRefait(g, w / 10, d / 10, h / 10, col), x, z, ry, y); }
/** La dalle hexagonale de la case, sous un modèle. */
const sol = (L, col) => dansLot(L, g => dalleRefaite(g, col));

/** Une flamme qui danse en (x, y, z). */
const flamme = (L, ex, x, y, z, s = 1) => piece(L, ex, P => flammeP(P, s), x, y, z, 'pulse', 'y', .25, 8, x);
/** Quelqu'un (qui(P), tourné vers +x) qui suit un trajet en boucle : points [x, z] ou [x, y, z], parcourus en 1/v s ;
 *  charge(P) : ce qu'il porte, visible seulement sur les tronçons i où porte[i] est vrai (un sac monté au grenier, puis redescendu sans). */
function trajet(L, ex, pts, v, ph, qui, charge, porte = []) {
  const c = pts.map(q => q.length === 2 ? [q[0], .1, q[1]] : q);
  piece(L, ex, qui, ...c[0], 'chemin', c, 1, v, ph);
  if (charge) piece(L, ex, charge, ...c[0], 'chemin', c.map((q, i) => [...q, porte[i] ? 1 : 0]), 1, v, ph);
}
export { semer, entre, piece, oiseaux, fum, arbreVent, arbre, transfere, rotor, toit, sol, trajet, flamme };

// ------------------------------------------------------------------ assemblage et animations
const CHANT = translucide(.42); // (le matériau du moteur, en transparence)
const BALLE = geoDe(g => g.ball(.55, 0xfff1a0)); // une particule du courant, dans le matériau lumineux du moteur

/** Assemble un modèle : { groupe (THREE.Group à l'échelle du plateau : une case de 10 → 1), fumees: [[x, y, z, vapeur]] (coordonnées
 *  locales), rotors: [THREE.Group] (à faire tourner autour de z), lumieres (points de fenêtres la nuit, si le dessin pose ex.lumiere ; sinon null), courant (lignes),
 *  pieces (les parties mobiles déclarées par piece() : bras, véhicules, voyants…), feux (ex.feux : [x, y, z, faisceau], feux de phare
 *  dessinés par nuit.js) }.
 *  dessin(L, ex) : BAT[cle], QBAT[cle] ou (L, ex) => bFerme(L, elevage, ex) ; graine : pour les variantes aléatoires ;
 *  chantier : le modèle en transparence sous une grue, pendant les travaux. */
export function modele(dessin, graine = 1, { chantier = false } = {}) {
  semer({ q: graine, r: 7 });
  const L = lot(), ex = { fum: [], rotors: [], courant: [], pieces: [], reflets: [], feux: [] };
  dessin(L, ex);
  const groupe = fige(L, null, chantier ? CHANT : undefined);
  const rotors = ex.rotors.map(r => {
    const o = rotor(); o.position.set(...r); groupe.add(o);
    if (chantier) o.traverse(m => { if (m.isMesh) m.material = CHANT; });
    return o;
  });
  const faire = (liste, mat) => liste.map(p => { const P = lot(); p.dessin(P); const o = fige(P, groupe, mat); o.position.set(...p.pos); return { ...p, o, base: o.position[p.axe] }; });
  let pieces = faire(ex.pieces, chantier ? CHANT : undefined);
  if (chantier) {  // en travaux : les pièces restent immobiles et transparentes, seule la grue bouge
    const G = lot(), eg = { pieces: [] }; grueRefaite(G, eg); groupe.add(fige(G)); pieces = faire(eg.pieces);
  }
  let lumieres = null;
  if (ex.lumiere) {  // ex.lumiere : un dessin d'habitation d'un jeu qui s'éclaire la nuit (cinq points de fenêtres)
    const geo = geoDe(g => { for (let k = 0; k < 5; k++) g.box(1.2, .9, .3, k % 3 ? 0xffbd5c : 0xffe6a6, { x: (rnd() - .5) * 14, y: 1.5 + rnd() * 5, z: (rnd() - .5) * 12 }); });
    lumieres = new THREE.Mesh(geo, FEN); lumieres.visible = false; groupe.add(lumieres);
  }
  const courant = chantier ? [] : ex.courant.map(([x, y]) => {  // particules du courant le long des câbles, comme animParticules()
    const ps = [0, 1 / 3, 2 / 3].map(u => { const m = new THREE.Mesh(BALLE, LUEUR); m.userData.u = u; m.position.set(x, y, 0); groupe.add(m); return m; });
    return ps;
  }).flat();
  groupe.scale.setScalar(1 / R);
  if (!chantier && ex.reflets.length) reflets(groupe, ex.reflets);
  return { groupe, fumees: chantier ? [] : ex.fum, rotors: chantier ? [] : rotors, lumieres, courant, pieces, feux: chantier ? [] : ex.feux };
}

// les modèles confiés à animer() ; ils sortent de la liste quand on les retire de la scène
const ANIMES = [], _f = new THREE.Vector3();
/** Anime un modèle posé (après l'avoir placé et ajouté à la scène) : fumées (bouffées de vie.js), éoliennes selon le vent,
 *  fenêtres allumées la nuit, courant dans les lignes ; pop : le rebond de la construction (650 ms). */
export function animer(m, { pop = false } = {}) {
  m.groupe.updateMatrixWorld(true);
  const fum = m.fumees.map(([x, y, z, vapeur]) => ({ p: new THREE.Vector3(x, y, z).applyMatrix4(m.groupe.matrixWorld), genre: vapeur ? 'blanche' : 'noire', t: Math.random() }));
  const a = { m, fum, t0: pop ? performance.now() : 0, sy: m.groupe.scale.y };
  if (pop) m.groupe.scale.y = a.sy * .01;
  ANIMES.push(a);
  return m;
}
chaqueImage(dt => {
  const nuit = Math.min(1, climat.nuit + climat.aube * .5), maintenant = performance.now();
  for (let i = ANIMES.length - 1; i >= 0; i--) {
    const a = ANIMES[i], { groupe, rotors, lumieres, courant, pieces = [] } = a.m;
    if (!groupe.parent) { ANIMES.splice(i, 1); continue; }
    for (const f of a.m.feux || []) { _f.set(f[0], f[1], f[2]).applyMatrix4(groupe.matrixWorld); feuPhare(_f.x, _f.y, _f.z, f[3]); }
    for (const f of a.fum) if ((f.t -= dt) < 0) { f.t = f.genre === 'blanche' ? .55 : .7; bouffee(f.p.x, f.p.y, f.p.z, f.genre); }
    for (const r of rotors) r.rotation.z -= dt * 2 * (.5 + climat.vent * 1.5);
    if (lumieres) { lumieres.visible = nuit > .05 && !eteint(groupe.matrixWorld.elements[12], groupe.matrixWorld.elements[14]); }  // blackout : la vague éteint les fenêtres
    const loin = pieces.length && !pres(groupe.matrixWorld.elements[12], groupe.matrixWorld.elements[14]);  // qualité : au loin, les pièces se figent
    if (!loin) for (const p of pieces) {
      const f = Math.sin(maintenant / 1000 * p.v + p.ph);
      if (p.a === 'tourne') p.o.rotation[p.axe] += dt * p.v;
      else if (p.a === 'oscille') p.o.rotation[p.axe] = f * p.amp;
      else if (p.a === 'glisse') p.o.position[p.axe] = p.base + f * p.amp;
      else if (p.a === 'pulse') p.o.scale.setScalar(1 + f * p.amp);
      else if (p.a === 'marche') { p.o.position[p.axe] = p.base + f * p.amp; p.o.position.y = p.pos[1] + Math.abs(Math.sin(maintenant / 1000 * 6)) * .3; }
      else if (p.a === 'chemin') {
        const c = p.axe, u = ((maintenant / 1000 * p.v + p.ph) % 1) * c.length, i = u | 0, k = u - i, A = c[i], B = c[(i + 1) % c.length];
        p.o.position.set(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k);
        if (B[0] !== A[0] || B[2] !== A[2]) p.o.rotation.y = Math.atan2(A[2] - B[2], B[0] - A[0]);
        p.o.visible = A[3] !== 0;
      } else if (p.a === 'rare') {
        const t = maintenant / 1000; p.o.visible = (t * p.v + p.ph) % 1 < p.amp;
        if (p.o.visible) { const j = p.pos[0] * 1.7 + p.pos[2] * 2.3; p.o.rotation.y = Math.sin(t * 9 + j) * .6; p.o.position.y = p.pos[1] + Math.abs(Math.sin(t * 12 + j)) * .3; }
      }
      else if (p.a === 'coule') p.o.position[p.axe] = p.base + (((maintenant / 1000 * p.v + p.ph) % 1) - .5) * 2 * p.amp;
      else p.o.visible = f > 0;
    }
    for (const p of courant) { p.userData.u = (p.userData.u + dt * .5) % 1; p.position.z = (p.userData.u - .5) * 17; }
    if (a.t0) { const q = Math.min(1, (maintenant - a.t0) / 650); groupe.scale.y = a.sy * (q < 1 ? 1 + Math.sin(q * Math.PI * 1.5) * (1 - q) * .5 - (1 - q) ** 3 : 1); if (q >= 1) a.t0 = 0; }
  }
});
