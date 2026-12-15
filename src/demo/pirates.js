// ─────────────────────────────────────────────────────────────
//  Maquette « Archipel des pirates » (pirates.html) : la carte France en archipel à l'époque 1700 (villesArchipel), et par-dessus
//  une couche pirate dessinée avec le kit d'Empire.js et animée par Anciens.js : repaires pirates (palissade, cabanes, vigie,
//  pavillon noir, canons, trésor, navire en carénage, taverne), navires pirates (voiles noires) et corsaires avec leur équipage
//  sur le pont, chasses et abordages au large, tavernes du port avec leurs buveurs, dockers sur les quais.
//  Une visite guidée passe d'un lieu à l'autre ; ?qualite=basse|moyenne|haute.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { Terrain } from '../engine/Terrain.js';
import { Vegetation } from '../engine/Vegetation.js';
import { Buildings, Roads, Rails, PowerLines } from '../engine/Buildings.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { Clouds } from '../engine/Clouds.js';
import { Vehicles } from '../engine/Vehicles.js';
import { LightPools } from '../engine/Lights.js';
import { Horizon } from '../engine/Horizon.js';
import { Ambient } from '../engine/Ambient.js';
import { Anciens } from '../engine/Anciens.js';
import { Liaisons } from '../engine/Liaisons.js';
import { QuartiersVie } from '../engine/QuartiersVie.js';
import { Rivers } from '../engine/Rivers.js';
import { STYLE, geoDe, nouveauModele as M } from '../engine/models.js';
import { KIT, REFAITS } from '../engine/Empire.js';
import { hexDistance } from '../engine/hex.js';
import { makeRng } from '../engine/noise.js';
import '../engine/Quartiers.js';
import { carteArchipel, villesArchipel, nomsArchipel, ILES } from '../archipel/carte.js';

const $ = (s) => document.querySelector(s);
const P = new URLSearchParams(location.search);
const EPOQUE = 'ancien', NOIR = 0x1c1a1a, BLANC = 0xf2ede0, OR = 0xe8b830, ROUGE = 0xa82a2a, BOIS = 0x7a5236;
const PIRATE = '#1c1a1a', CORSAIRE = '#b02a2a', MARCHAND = '#2f5fa8';

// ── Le moteur (comme la démo, carte de l'archipel) ───────────
const e = new Engine($('#app'), { quality: P.get('qualite') || 'haute', contenu: 'quartiers' });
e.weather = e.add(new Weather(e));
e.ambiance = e.add(new Ambiance(e)); e.ambiance.setShadowSize(e.q.shadow);
e.terrain = e.add(new Terrain(e));
e.vegetation = new Vegetation(e);
e.buildings = e.add(new Buildings(e));
e.roads = new Roads(e, e.buildings.neonMat, e.buildings.winMat);
e.rails = new Rails(e);
e.power = e.add(new PowerLines(e, e.buildings.bodyMat));
e.vehicles = e.add(new Vehicles(e, e.buildings.bodyMat, e.buildings.winMat));
e.particles = e.add(new Particles(e));
e.clouds = e.add(new Clouds(e));
e.props = new THREE.Group(); e.scene.add(e.props);
e.lights = e.add(new LightPools(e));
e.horizon = new Horizon(e);
e.ambient = e.add(new Ambient(e));
e.liaisons = e.add(new Liaisons(e));
e.anciens = e.add(new Anciens(e));
e.quartiersVie = e.add(new QuartiersVie(e));
e.rivers = e.add(new Rivers(e));
e.buildings.setPlotStyle('herbe');
e.rig.maxDist = 520; e.rig.minDist = 1.5; // (de près : on voit les hommes sur les ponts et devant les tavernes)
window.hexa = e;
nomsArchipel(e);

// ── Le kit pirate ────────────────────────────────────────────
const K = KIT, A = e.anciens, rng = makeRng('pirates');
const pick = (l) => l[Math.floor(rng() * l.length)];
const DIM = { vaisseau: [0.36, 0.1], fregate: [0.3, 0.085], corvette: [0.22, 0.07], flute: [0.26, 0.1] };
/** Les tenues : pirates (bandeau rouge ou noir, chemise rayée, capitaine en tricorne et sabre), corsaires (bleu et rouge), marins et dockers. */
const tenue = {
  pirate: () => ({ habit: pick([0x8a2a2a, 0xe8e2d8, 0x3a3a4a, 0x6a4a2a, 0x2a4a6a, 0xd8c8a0]), bas: pick([0x3a3028, 0xd8cfb8, 0x4a3a2a, 0x6a6a5a]), coiffe: 'nu', coiffeC: pick([ROUGE, NOIR, 0x2a4a8a]), arme: rng() < 0.4 ? 'epee' : null, buffle: false, peau: pick([0xf0c8a0, 0xd8a878, 0xa87850, 0x6a4a30]) }),
  capitaine: () => ({ habit: pick([0x8a1a2a, NOIR, 0x3a2a5a]), bas: NOIR, coiffe: 'tricorne', revers: OR, arme: 'epee', buffle: false }),
  corsaire: () => ({ habit: pick([0x2a4a8a, 0x3a5a9a, 0xe8e2d8]), bas: 0xe8e2d8, coiffe: rng() < 0.5 ? 'tricorne' : 'nu', coiffeC: 0x4a3a2a, revers: ROUGE, arme: rng() < 0.3 ? 'fusil' : null, buffle: false }),
  marin: () => ({ habit: pick([0xe8e2d8, 0x2a4a6a, 0x8a6a4a]), bas: pick([0x3a3028, 0x6a6a5a]), coiffe: 'nu', coiffeC: pick([0x4a3a2a, 0x2a2626, 0xc8a050]), buffle: false }),
};
const homme = (o, k = 1.6, extra) => geoDe(g => { K.figurine(g, 0, 0, o, k); extra?.(g, k); });
const chope = (g, k) => { g.cyl(0.004 * k, 0.004 * k, 0.008 * k, 6, 0xb08a5a, { x: 0.011 * k, y: 0.026 * k, z: 0.004 * k }); g.box(0.006 * k, 0.002 * k, 0.006 * k, BLANC, { x: 0.011 * k, y: 0.034 * k, z: 0.004 * k }); };
const tonneauEpaule = (g, k) => g.cyl(0.008 * k, 0.008 * k, 0.018 * k, 8, 0x8a5a3a, { x: 0.004 * k, y: 0.044 * k, rz: Math.PI / 2 });

/** Recolorie une géométrie du kit (couleur de sommet de → vers). */
function recolorie(geo, paires) {
  const c = geo.attributes.color, C = paires.map(([a, b]) => [new THREE.Color(a), new THREE.Color(b)]);
  for (let i = 0; i < c.count; i++) for (const [a, b] of C) if (Math.abs(c.getX(i) - a.r) + Math.abs(c.getY(i) - a.g) + Math.abs(c.getZ(i) - a.b) < 0.01) { c.setXYZ(i, b.r, b.g, b.b); break; }
  return geo;
}
/** Un navire du kit : pirate (voiles noires, coque sombre, lisses rouges), corsaire (pavillon rouge) ou marchand (bleu). */
const navireDe = (genre, camp) => camp === 'pirate'
  ? recolorie(K.navire(genre, PIRATE), [[0xf0ead8, 0x2a2626], [0x4a3a2a, 0x2a2220], [0xe2c25a, ROUGE], [0xd8b84a, 0x8a2020]])
  : K.navire(genre, camp === 'corsaire' ? CORSAIRE : MARCHAND);
const ECHELLE = 1.8; // (les navires du kit sont des miniatures : on les grandit pour voir leurs hommes)
/** Un navire et son équipage, mené par f(t) → { x, z, cap } ; rend l'objet (pour la caméra et les canonnades). */
function navire(genre, camp, f, n = 6) {
  const [L] = DIM[genre] || DIM.fregate, ph = rng() * 9;
  const o = A.acteur(navireDe(genre, camp), (t, dt, ob) => { const p = f(t); ob.position.set(p.x, Math.sin(t * 1.1 + ph) * 0.01, p.z); ob.rotation.y = p.cap; ob.rotation.z = Math.sin(t * 1.3 + ph) * 0.04; ob.rotation.x = Math.sin(t * 0.9 + ph) * 0.02; });
  o.scale.setScalar(ECHELLE);
  const hommes = geoDe(g => {
    const t = camp === 'pirate' ? tenue.pirate : camp === 'corsaire' ? tenue.corsaire : tenue.marin, l = (DIM[genre] || DIM.fregate)[1];
    for (let i = 0; i < n; i++) K.figurine(g, (rng() - 0.5) * l * 0.6, -L * 0.22 + (i / Math.max(1, n - 1)) * L * 0.55, t(), 0.75, rng() * 6.28);
    K.figurine(g, 0, -L * 0.36, camp === 'marchand' ? { ...tenue.marin(), coiffe: 'tricorne' } : tenue.capitaine(), 0.85, 0);
  });
  A.acteur(hommes, (t, dt, ob) => { ob.position.set(0, 0.042, 0); ob.rotation.y = Math.sin(t * 0.7 + ph) * 0.03; }, o);
  const h = L * 0.78; A.acteur(geoDe(g => { g.cyl(0.016, 0.012, 0.006, 8, BOIS, {}); K.figurine(g, 0, 0, tenue[camp === 'pirate' ? 'pirate' : 'marin'](), 0.55); }), (t, dt, ob) => { ob.position.set(0, 0.04 + h * 0.8, 0.003); ob.rotation.y = t * 0.4; }, o); // la vigie dans la hune
  if (camp === 'pirate') A.acteur(geoDe(g => { g.ball(0.0055, BLANC, { y: 0.01 }, 0); for (const s of [-1, 1]) g.box(0.016, 0.0025, 0.0055, BLANC, { y: 0.0, rz: s * 0.6 }); }), (t, dt, ob) => ob.position.set(0.02, 0.1, -L * 0.42), o); // la tête de mort du pavillon
  o.userData.L = L;
  return o;
}
/** Une croisière en boucle (ellipse) autour d'un point de pleine mer. */
const boucle = (c, r, v, ph = 0, sens = 1) => (t) => { const a = sens * t * v / r + ph; return { x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r * 0.75, cap: Math.atan2(-Math.sin(a) * sens, Math.cos(a) * 0.75 * sens) }; };
/** Au mouillage : il tire sur son ancre. */
const mouillage = (x, z, cap) => (t) => ({ x: x + Math.sin(t * 0.3) * 0.03, z: z + Math.cos(t * 0.23) * 0.03, cap: cap + Math.sin(t * 0.2) * 0.08 });

/** Une bordée : de temps en temps, le tireur fait feu sur la cible (fumée, boulet en cloche, gerbe d'eau). */
function canonnade(tireur, cible, periode = 3.5) {
  const boulet = A.acteur(geoDe(g => g.ball(0.02, 0x2a2630, {}, 0)), null); boulet.visible = false;
  let t0 = rng() * periode, de = new THREE.Vector3(), vers = new THREE.Vector3();
  A.vivants.push({ o: boulet, f: (t, dt) => {
    t0 += dt; const u = t0 / 1.1;
    if (t0 > periode) { t0 = 0; de.copy(tireur.position); vers.copy(cible.position).add(new THREE.Vector3((rng() - 0.5) * 0.5, 0, (rng() - 0.5) * 0.5)); for (let k = 0; k < 3; k++) A.fumee(de.x + (rng() - 0.5) * 0.2, 0.15, de.z + (rng() - 0.5) * 0.2, 'smoke_q'); }
    boulet.visible = u < 1 && de.lengthSq() > 0;
    if (boulet.visible) boulet.position.set(de.x + (vers.x - de.x) * u, 0.15 + Math.sin(u * Math.PI) * 0.6, de.z + (vers.z - de.z) * u);
    else if (u >= 1 && u < 1.05 && de.lengthSq() > 0) A.fumee(vers.x, 0.05, vers.z, 'steam_q');
  } });
}

// ── Les lieux ─────────────────────────────────────────────────
const terre = (c) => c && c.h >= 0 && c.h <= 0.5 && !c.river && !c.mont;
const libre = (c) => terre(c) && !c.road && !c.building && !c.reserve;
const merDe = (c) => c.n.filter(n => n && n.h < 0);
const direction = (c, m) => Math.atan2(m.x - c.x, m.z - c.z); // (le +z des modèles vers la mer)
/** La pleine mer près d'une case : une case dont tout le voisinage (rayon r) est de l'eau. */
const large = (g, c, r = 2, d0 = 2, loin = 9) => g.within(c, loin).filter(x => hexDistance(x, c) >= d0 && g.within(x, r).every(n => n.h < -0.3)).sort((a, b) => hexDistance(a, c) - hexDistance(b, c))[0];
const prendre = (...cs) => { for (const c of cs) if (c) { c.reserve = true; e.vegetation.clearCell(c); } };
/** Une clairière autour d'un lieu : pas d'arbre sur les cases libres voisines (ils cacheraient les hommes). */
const clairiere = (c) => { for (const n of c.n) if (libre(n)) n.reserve = true; };
const ETIQUETTES = [], etiquette = (...a) => ETIQUETTES.push(A.etiquette(...a)); // (cachées de près)
const LIEUX = [];

/** Le modèle du repaire, face à la mer (+z) : palissade ouverte sur la plage, cabanes, vigie, pavillon noir, canons, trésor, carénage. */
function modeleRepaire(r) {
  const m = M(); K.style(EPOQUE);
  const coin = (k) => [Math.cos(k * Math.PI / 3 + Math.PI / 6) * 0.8, Math.sin(k * Math.PI / 3 + Math.PI / 6) * 0.8];
  for (let k = 0; k < 6; k++) { const [x0, z0] = coin(k), [x1, z1] = coin(k + 1); if ((z0 + z1) / 2 < 0.3) K.palissade(m, x0, z0, x1, z1, 0.1); }
  K.hutte(m, r, -0.4, -0.25, 0.1, 0.3); K.hutte(m, r, -0.05, -0.5, 0.09, 0); K.hutte(m, r, 0.35, -0.35, 0.1, 0.4);
  for (const [x, z] of [[0.45, 0.05], [0.53, 0.05], [0.45, 0.13], [0.53, 0.13]]) m.body.cyl(0.006, 0.008, 0.34, 4, BOIS, { x, z }); // la vigie
  m.body.box(0.12, 0.012, 0.12, BOIS, { x: 0.49, y: 0.34, z: 0.09 }); m.body.cone(0.1, 0.08, 4, 0x9a7a4a, { x: 0.49, y: 0.4, z: 0.09, ry: 0.785 });
  K.anime(m, 'guetteur', homme(tenue.pirate(), 1.4), (t, o) => o.makeRotationY(Math.sin(t * 0.5) * 1.2).setPosition(0.49, 0.352, 0.09));
  m.body.cyl(0.005, 0.007, 0.42, 5, BOIS, { x: -0.1, z: 0.0 }); // le pavillon noir, tête de mort et tibias
  K.anime(m, 'pavillon', geoDe(g => { g.box(0.12, 0.08, 0.004, NOIR, { x: 0.06 }); g.ball(0.013, BLANC, { x: 0.06, y: 0.048 }, 0); for (const s of [-1, 1]) g.box(0.05, 0.007, 0.007, BLANC, { x: 0.06, y: 0.022, rz: s * 0.6 }); }), (t, o) => o.makeRotationY(Math.sin(t * 2.2) * 0.4).setPosition(-0.1, 0.34, 0));
  K.feu(m, 0.05, -0.1, 0.5); K.tonneaux(m, -0.55, 0.05, 4); K.caisses(m, 0.15, -0.6, 3);
  m.body.box(0.06, 0.035, 0.04, 0x6a3a1a, { x: -0.25, z: 0.12 }); m.body.box(0.064, 0.006, 0.044, OR, { x: -0.25, y: 0.035, z: 0.12 }); for (let k = 0; k < 6; k++) m.body.ball(0.008, OR, { x: -0.31 + k * 0.012, y: 0.006, z: 0.16 + (k % 2) * 0.01 }, 0); // le trésor
  for (const x of [-0.45, -0.15, 0.2]) K.anime(m, 'canon' + x, K.canon(), (t, o) => o.makeScale(1.4, 1.4, 1.4).setPosition(x, 0, 0.55)); // les canons, vers le large
  const carene = navireDe('corvette', 'pirate'); K.anime(m, 'carenage', carene, (t, o) => o.makeRotationFromEuler(new THREE.Euler(0, Math.PI / 2, 0.55)).scale(new THREE.Vector3(1.6, 1.6, 1.6)).setPosition(0.3, 0.02, 0.62)); // en carénage sur la plage
  return m;
}

/** Un repaire pirate sur la case c, face à la mer : le camp, sa taverne, ses hommes, un navire au mouillage, un autre en croisière. */
function repaire(g, c, nom) {
  const mer = merDe(c)[0], ry = direction(c, mer), fx = Math.sin(ry), fz = Math.cos(ry);
  A.pose(modeleRepaire(rng), c.x, c.h, c.z, ry); prendre(c); clairiere(c);
  etiquette(`☠ ${nom}`, c.x, c.h + 0.75, c.z, PIRATE);
  const w = (dx, dz) => [c.x + dx * Math.cos(ry) + dz * fx, c.h + 0.012, c.z - dx * Math.sin(ry) + dz * fz]; // (local → monde)
  for (let k = 0; k < 4; k++) A.acteur(homme(tenue.pirate()), A.marche([w(-0.5, -0.1), w(0.1, 0.3), w(0.3, -0.2), w(-0.2, -0.4)], 0.06 + k * 0.01, true, k * 7)); // les allées et venues
  for (let k = 0; k < 5; k++) { const a = k * 1.256, [x, y, z] = w(0.05 + Math.cos(a) * 0.12, -0.1 + Math.sin(a) * 0.12); // la ronde autour du feu, chope en main
    A.acteur(homme(tenue.pirate(), 1.6, chope), (t, dt, o) => { o.position.set(x, y + Math.abs(Math.sin(t * 4 + k)) * 0.01, z); o.rotation.y = -a + Math.PI / 2 + Math.sin(t * 2 + k) * 0.4; }); }
  const [tx, ty, tz] = w(-0.25, 0.25); A.acteur(homme(tenue.capitaine(), 1.8), (t, dt, o) => { o.position.set(tx, ty, tz); o.rotation.y = ry + Math.sin(t * 0.4) * 0.6; }); // le capitaine compte son trésor
  const voisine = c.n.filter(libre).sort((a, b) => merDe(b).length - merDe(a).length)[0]; // la taverne des pirates, à côté
  if (voisine) taverne(voisine, 'pirate');
  const ancre = { x: c.x + fx * 1.9, z: c.z + fz * 1.9 }; // un navire au mouillage, sa chaloupe qui fait la navette
  if (g.at(ancre.x, ancre.z)?.h < 0) { navire('fregate', 'pirate', mouillage(ancre.x, ancre.z, ry + Math.PI / 2), 8); A.acteur(K.navire('chaloupe', PIRATE), A.marche([[c.x + fx * 0.85, 0, c.z + fz * 0.85], [ancre.x - fx * 0.3, 0, ancre.z - fz * 0.3]], 0.12, false)); }
  const L = large(g, c, 2, 3); if (L) navire('corvette', 'pirate', boucle(L, 1.6, 0.35, rng() * 6), 6); // un autre en croisière
  LIEUX.push({ nom: `☠ ${nom}`, x: c.x, z: c.z, d: 4.5, tilt: 0.5 });
}

/** Une taverne sur la case c (face à l'eau) et ses buveurs devant la porte : on lève la chope, on danse, un violoneux joue. */
function taverne(c, qui = 'marin', nom) {
  const mer = merDe(c)[0], ry = mer ? direction(c, mer) : rng() * 6, fx = Math.sin(ry), fz = Math.cos(ry);
  A.pose(REFAITS[EPOQUE].taverne(rng, Math.floor(rng() * 3)), c.x, c.h, c.z, ry); prendre(c); clairiere(c);
  const w = (dx, dz) => [c.x + dx * Math.cos(ry) + dz * fx, c.h + 0.012, c.z - dx * Math.sin(ry) + dz * fz];
  const t = qui === 'pirate' ? tenue.pirate : () => (rng() < 0.5 ? tenue.marin() : tenue.pirate());
  for (let k = 0; k < 7; k++) { const [x, y, z] = w(-0.35 + (k % 4) * 0.2, 0.55 + (k >> 2) * 0.12), ph = rng() * 9; // les buveurs : la chope monte aux lèvres
    A.acteur(homme(t(), 1.5, chope), (tt, dt, o) => { o.position.set(x, y, z); o.rotation.y = ry + Math.PI + Math.sin(tt * 0.3 + ph) * 0.8; o.rotation.x = Math.max(0, Math.sin(tt * 0.9 + ph)) ** 4 * -0.35; }); }
  const [dx, dy, dz] = w(0.3, 0.3); A.acteur(homme(t(), 1.5), (tt, dt, o) => { o.position.set(dx + Math.sin(tt * 2) * 0.04, dy + Math.abs(Math.sin(tt * 6)) * 0.02, dz); o.rotation.y = tt * 3; }); // le danseur
  const [vx, vy, vz] = w(0.45, 0.2); A.acteur(homme(tenue.marin(), 1.5, (g, k) => { g.box(0.004 * k, 0.006 * k, 0.014 * k, 0x8a4a1a, { x: 0.006 * k, y: 0.032 * k, z: 0.006 * k, rx: 0.4 }); g.box(0.0015 * k, 0.0015 * k, 0.02 * k, 0xe8e2d8, { x: -0.004 * k, y: 0.036 * k, z: 0.006 * k, ry: 0.8 }); }), (tt, dt, o) => { o.position.set(vx, vy, vz); o.rotation.y = ry + Math.PI * 0.75; o.rotation.z = Math.sin(tt * 5) * 0.08; }); // le violoneux
  const [bx, by, bz] = w(-0.5, 0.3); A.acteur(homme(t(), 1.5, chope), (tt, dt, o) => { o.position.set(bx, by + 0.03, bz); o.rotation.z = Math.sin(tt * 0.8) * 0.15; }); // assis sur un tonneau, il tangue
  if (nom) { etiquette(`🍺 ${nom}`, c.x, c.h + 0.6, c.z, qui === 'pirate' ? PIRATE : '#c08a2a'); LIEUX.push({ nom: `🍺 ${nom}`, x: c.x + fx * 0.4, z: c.z + fz * 0.4, d: 3.2, tilt: 0.55 }); }
}

/** Le port d'une ville : dockers et leurs tonneaux, marins sur le quai, un navire à quai et sa chaloupe, la taverne du port. */
function port(g, v, camp, nomTaverne) {
  const P = [...e.buildings.items.values()].find(it => /_q_port$/.test(it.type) && hexDistance(it.cell, v.cell) <= v.R + 3)?.cell; if (!P) return null;
  const mer = merDe(P)[0]; if (!mer) return null; const fx = (mer.x - P.x) / 1.732, fz = (mer.z - P.z) / 1.732, lx = fz, lz = -fx;
  const q = (a, b) => [P.x + fx * a + lx * b, P.h + 0.012, P.z + fz * a + lz * b];
  for (let k = 0; k < 4; k++) A.acteur(homme(tenue.marin(), 1.5, tonneauEpaule), A.marche([q(-0.1, -0.3 + k * 0.2), q(0.7, -0.3 + k * 0.2)], 0.08, false, k * 3)); // les dockers
  for (let k = 0; k < 3; k++) A.acteur(homme(camp === 'corsaire' ? tenue.corsaire() : tenue.pirate(), 1.5), A.marche([q(0.5, -0.6), q(0.5, 0.6), q(0.2, 0.3)], 0.05, true, k * 9)); // les marins qui flânent sur le quai
  const ancre = { x: P.x + fx * 1.75, z: P.z + fz * 1.75 };
  navire(camp === 'corsaire' ? 'fregate' : 'flute', camp === 'corsaire' ? 'corsaire' : 'marchand', mouillage(ancre.x, ancre.z, Math.atan2(lx, lz)), 7);
  A.acteur(K.navire('chaloupe', MARCHAND), A.marche([[P.x + fx * 0.9, 0, P.z + fz * 0.9], [ancre.x - fx * 0.3 + lx * 0.3, 0, ancre.z - fz * 0.3 + lz * 0.3]], 0.1, false));
  const t = [...P.n, ...P.n.flatMap(n => n?.n || [])].filter(c => libre(c) && merDe(c).length && hexDistance(c, P) <= 2)[0];
  if (t) taverne(t, camp === 'corsaire' ? 'marin' : 'pirate', nomTaverne);
  LIEUX.push({ nom: `⚓ Port de ${v.nom}`, x: P.x + fx * 0.6, z: P.z + fz * 0.6, d: 4.5, tilt: 0.5 });
  return P;
}

/** Une chasse au large : le chasseur suit sa proie sur la même boucle, un peu derrière, et la canonne. */
function chasse(g, c, chasseur, proie, nom) {
  const L = large(g, c, 3, 4, 18); if (!L) return;
  const v = 0.3, ph = rng() * 6, p = navire(proie[0], proie[1], boucle(L, 2.2, v, ph), 5), h = navire(chasseur[0], chasseur[1], boucle(L, 2.2, v, ph - 0.55), 9);
  canonnade(h, p, 3.2); if (proie[1] !== 'marchand') canonnade(p, h, 4.1);
  LIEUX.push({ nom, suivre: h, d: 6, tilt: 0.45 });
}

// ── L'archipel ────────────────────────────────────────────────
function monter() {
  STYLE.roads = 'terre';
  const grid = carteArchipel();
  e.grid = grid; e.terrain.build(grid); e.liaisons.dirty = true; e.rivers.build(grid.chains);
  villesArchipel(e, grid, EPOQUE); // les villes de 1700, leurs ports, leurs escadres et le corsaire de Paris
  const ville = (n) => ILES.find(v => v.nom === n && v.cell);
  // les repaires : la Corse, et deux îlots ou côtes sauvages loin des villes
  const loin = (c) => ILES.every(v => !v.cell || v.decor || hexDistance(c, v.cell) > v.R + 5);
  const sauvages = grid.cells.filter(c => libre(c) && merDe(c).length >= 2 && loin(c) && c.n.filter(n => n && n.h < 0).length < 5);
  const corse = sauvages.filter(c => c.owner?.corse).sort((a, b) => b.z - a.z)[0], bases = corse ? [corse] : [];
  for (const c of sauvages.sort(() => rng() - 0.5)) if (bases.length < 3 && bases.every(b => hexDistance(b, c) > 25)) bases.push(c);
  const NOMS = ['Repaire de la Tête-de-Mort', 'Anse des Flibustiers', 'Crique du Requin']; bases.forEach((c, k) => repaire(grid, c, NOMS[k]));
  // les ports : une cité corsaire, et des ports où les pirates viennent boire
  port(grid, ville('Nantes') || ville('Bordeaux'), 'corsaire', 'Taverne du Grand Hunier');
  port(grid, ville('Marseille'), 'pirate', 'Au Perroquet borgne');
  port(grid, ville('Bayonne'), 'pirate', 'La Sirène ivre');
  port(grid, ville('Nice'), 'marchand');
  // les chasses : un pirate sur un marchand, un corsaire sur un pirate
  if (bases[0]) chasse(grid, bases[0], ['fregate', 'pirate'], ['flute', 'marchand'], '⚔ Abordage d’un marchand');
  const B = ville('Bordeaux') || ville('Nantes'); if (B) chasse(grid, B.cell, ['fregate', 'corsaire'], ['corvette', 'pirate'], '⚔ Le corsaire chasse le pirate');
  e.vegetation.populate(grid, 'pirates'); e.clouds.layout(grid, 'pirates'); e.horizon.build(grid, 'pirates');
  e.rig.bounds = grid.extent * 0.85;
  LIEUX.push({ nom: '🗺 Tout l’archipel', x: 0, z: 0, d: 260, tilt: 0.5 });
}

// ── La visite et l'interface ─────────────────────────────────
let lieu = 0, visite = true, acc = 0;
const DUREE = Number(P.get('duree')) || 14;
const cibleDe = (L) => (L.suivre ? { x: L.suivre.position.x, z: L.suivre.position.z } : L);
function aller(n) {
  lieu = (n + LIEUX.length) % LIEUX.length; acc = 0; const L = LIEUX[lieu];
  e.rig.goalDist = L.d; e.rig.goalTilt = L.tilt;
  $('#lieu').textContent = L.nom;
  for (const b of document.querySelectorAll('#lieux button')) b.classList.toggle('on', Number(b.dataset.n) === lieu);
}
e.on('frame', (dt) => {
  if (!LIEUX.length) return;
  if (visite && (acc += Math.min(dt, 0.25)) > DUREE) aller(lieu + 1);
  const c = cibleDe(LIEUX[lieu]), T = e.rig.target, k = 1 - Math.exp(-Math.min(dt, 0.25) * (Math.hypot(c.x - T.x, c.z - T.z) > 15 ? 4 : 1.5)); // (les grands trajets vont plus vite)
  T.x += (c.x - T.x) * k; T.z += (c.z - T.z) * k; e.rig.goalYaw += dt * 0.05; e.rig.apply();
  for (const o of ETIQUETTES) o.visible = e.rig.dist > 9;
});
const HEURES = { jour: 11, soir: 18.6, nuit: 22.5 };
const majVisite = () => { $('#visite').textContent = visite ? '⏸' : '▶'; $('#visite').title = visite ? 'Arrêter la visite' : 'Reprendre la visite'; };
$('#visite').onclick = () => { visite = !visite; acc = 0; majVisite(); };
$('#precedent').onclick = () => aller(lieu - 1);
$('#suivant').onclick = () => aller(lieu + 1);
for (const b of document.querySelectorAll('#heures button')) b.onclick = () => { e.ambiance.setHour(HEURES[b.dataset.h]); for (const x of document.querySelectorAll('#heures button')) x.classList.toggle('on', x === b); };

setTimeout(() => { // (laisse la page afficher « Préparation… »)
  monter();
  e.ambiance.setHour(HEURES[P.get('heure')] ?? HEURES.soir); e.ambiance.speed = 0;
  document.querySelector(`#heures [data-h="${P.get('heure') in HEURES ? P.get('heure') : 'soir'}"]`)?.classList.add('on');
  $('#lieux').innerHTML = LIEUX.map((L, n) => `<button data-n="${n}">${L.nom}</button>`).join('');
  for (const b of document.querySelectorAll('#lieux button')) b.onclick = () => { aller(Number(b.dataset.n)); visite = false; majVisite(); };
  aller(Number(P.get('lieu')) || 0); const L0 = cibleDe(LIEUX[lieu]); e.rig.focus(L0.x, L0.z, LIEUX[lieu].d); majVisite();
  e.start(); $('#prepa').remove();
  window.pirates = { lieux: LIEUX.map(L => L.nom), aller, get lieu() { return lieu; }, get fps() { return e.fps; } }; // (pour les tests)
}, 50);
