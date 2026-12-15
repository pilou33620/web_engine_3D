// ─────────────────────────────────────────────────────────────
//  Maquette « Archipel des pirates » (pirates.html) : la carte France en archipel en 1700, dont chaque île est un repaire pirate
//  de quelques bâtiments (port, taverne, entrepôt, chaumières, chantier naval, phare, camp au pavillon noir), dessinés avec le kit
//  d'Empire.js et animés par Anciens.js. Des hommes partout : équipages sur les ponts, vigies, buveurs, danseurs, dockers.
//  Scènes : un abordage complet (chasse, grappins, pirates qui sautent sur le pont, navire pris), un pirate qui attaque un port
//  (canonnade sur les quais, incendie), un corsaire qui chasse un pirate. Une visite guidée passe d'un lieu à l'autre ;
//  le panneau Ambiance reprend tous les réglages du moteur (heure, préréglages, cycle, 12 météos, vent, aurores, saisons, effets).
//  ?qualite=basse|moyenne|haute, ?lieu=numéro, ?duree=secondes par lieu.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { Terrain } from '../engine/Terrain.js';
import { Vegetation } from '../engine/Vegetation.js';
import { Buildings, Roads, Rails, PowerLines } from '../engine/Buildings.js';
import { Ambiance, PRESETS } from '../engine/Ambiance.js';
import { Weather, WEATHERS } from '../engine/Weather.js';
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
import { setSaison } from '../engine/Epoques.js';
import { hexDistance } from '../engine/hex.js';
import { makeRng } from '../engine/noise.js';
import '../engine/Quartiers.js';
import { carteArchipel, ILES } from '../archipel/carte.js';

const $ = (s) => document.querySelector(s);
const P = new URLSearchParams(location.search);
const EPOQUE = 'ancien', NOIR = 0x1c1a1a, BLANC = 0xf2ede0, OR = 0xe8b830, ROUGE = 0xa82a2a, BOIS = 0x7a5236;
const PIRATE = '#1c1a1a', CORSAIRE = '#b02a2a', MARCHAND = '#2f5fa8';
/** Le nom pirate de chaque île (la ville de la carte d'origine en petit). */
const NOMS = { Paris: 'Île du Crâne', Marseille: 'Port-Requin', Lyon: 'Baie des Forbans', Toulouse: 'Anse du Kraken', Nice: 'Île de la Sirène', Nantes: 'Pointe du Boucanier', Montpellier: 'Crique du Rhum', Strasbourg: 'Roc du Vautour', Bordeaux: 'Île Perroquet', Lille: 'Récif des Naufrageurs', Bayonne: 'Fort-Flibuste', 'Clermont-Ferrand': 'Île du Volcan', Corse: 'Île de la Tête-de-Mort' };
const TAVERNES = ['Au Perroquet borgne', 'La Sirène ivre', 'Le Tonneau percé', 'La Jambe de bois', 'Au Rhum qui chante', 'Le Grand Hunier', 'La Bouteille à la mer', 'Au Kraken repu', 'La Dent du requin', 'Le Coffre vide', 'Au Boulet rouge', 'La Mouette saoule', 'Le Pavillon noir'];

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

// ── Le kit pirate ────────────────────────────────────────────
const K = KIT, A = e.anciens, rng = makeRng('pirates');
const pick = (l) => l[Math.floor(rng() * l.length)];
const DIM = { vaisseau: [0.36, 0.1], fregate: [0.3, 0.085], corvette: [0.22, 0.07], flute: [0.26, 0.1] };
/** Les tenues : pirates (bandeau rouge ou noir, chemise rayée, capitaine en tricorne et sabre), corsaires (bleu et rouge), marins. */
const tenue = {
  pirate: () => ({ habit: pick([0x8a2a2a, 0xe8e2d8, 0x3a3a4a, 0x6a4a2a, 0x2a4a6a, 0xd8c8a0]), bas: pick([0x3a3028, 0xd8cfb8, 0x4a3a2a, 0x6a6a5a]), coiffe: 'nu', coiffeC: pick([ROUGE, NOIR, 0x2a4a8a]), arme: rng() < 0.4 ? 'epee' : null, buffle: false, peau: pick([0xf0c8a0, 0xd8a878, 0xa87850, 0x6a4a30]) }),
  capitaine: () => ({ habit: pick([0x8a1a2a, NOIR, 0x3a2a5a]), bas: NOIR, coiffe: 'tricorne', revers: OR, arme: 'epee', buffle: false }),
  corsaire: () => ({ habit: pick([0x2a4a8a, 0x3a5a9a, 0xe8e2d8]), bas: 0xe8e2d8, coiffe: rng() < 0.5 ? 'tricorne' : 'nu', coiffeC: 0x4a3a2a, revers: ROUGE, arme: rng() < 0.3 ? 'fusil' : null, buffle: false }),
  marin: () => ({ habit: pick([0xe8e2d8, 0x2a4a6a, 0x8a6a4a]), bas: pick([0x3a3028, 0x6a6a5a]), coiffe: 'nu', coiffeC: pick([0x4a3a2a, 0x2a2626, 0xc8a050]), buffle: false }),
};
const homme = (o, k = 1.6, extra) => geoDe(g => { K.figurine(g, 0, 0, o, k); extra?.(g, k); });
const chope = (g, k) => { g.cyl(0.004 * k, 0.004 * k, 0.008 * k, 6, 0xb08a5a, { x: 0.011 * k, y: 0.026 * k, z: 0.004 * k }); g.box(0.006 * k, 0.002 * k, 0.006 * k, BLANC, { x: 0.011 * k, y: 0.034 * k, z: 0.004 * k }); };
const tonneauEpaule = (g, k) => g.cyl(0.008 * k, 0.008 * k, 0.018 * k, 8, 0x8a5a3a, { x: 0.004 * k, y: 0.044 * k, rz: Math.PI / 2 });
const sabreLeve = (g, k) => g.box(0.002 * k, 0.03 * k, 0.002 * k, 0xc8ccd6, { x: 0.012 * k, y: 0.04 * k, z: 0.004 * k });
const teteDeMort = (l = 0.016) => geoDe(g => { g.ball(l * 0.36, BLANC, { y: l * 0.6 }, 0); for (const s of [-1, 1]) g.box(l, l * 0.16, l * 0.36, BLANC, { rz: s * 0.6 }); });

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
/** Un navire, son équipage sur le pont (capitaine à la poupe) et sa vigie dans la hune, mené par f(t) → { x, z, cap }.
 *  Rend l'objet ; o.userData.equipage : le maillage de l'équipage. */
function navire(genre, camp, f, n = 6) {
  const [L, l] = DIM[genre] || DIM.fregate, ph = rng() * 9;
  const o = A.acteur(navireDe(genre, camp), (t, dt, ob) => { const p = f(t); ob.position.set(p.x, Math.sin(t * 1.1 + ph) * 0.01, p.z); ob.rotation.y = p.cap; ob.rotation.z = Math.sin(t * 1.3 + ph) * 0.04; ob.rotation.x = Math.sin(t * 0.9 + ph) * 0.02; });
  o.scale.setScalar(ECHELLE);
  const t = camp === 'pirate' ? tenue.pirate : camp === 'corsaire' ? tenue.corsaire : tenue.marin;
  o.userData.equipage = A.acteur(geoDe(g => {
    for (let i = 0; i < n; i++) K.figurine(g, (rng() - 0.5) * l * 0.6, -L * 0.22 + (i / Math.max(1, n - 1)) * L * 0.55, t(), 0.75, rng() * 6.28);
    K.figurine(g, 0, -L * 0.36, camp === 'marchand' ? { ...tenue.marin(), coiffe: 'tricorne' } : tenue.capitaine(), 0.85, 0);
  }), (tt, dt, ob) => { ob.position.y = 0.042; ob.rotation.y = Math.sin(tt * 0.7 + ph) * 0.03; }, o);
  const h = L * 0.78; A.acteur(geoDe(g => { g.cyl(0.016, 0.012, 0.006, 8, BOIS, {}); K.figurine(g, 0, 0, tenue[camp === 'pirate' ? 'pirate' : 'marin'](), 0.55); }), (tt, dt, ob) => { ob.position.set(0, 0.04 + h * 0.8, 0.003); ob.rotation.y = tt * 0.4; }, o); // la vigie
  if (camp === 'pirate') A.acteur(teteDeMort(), (tt, dt, ob) => ob.position.set(0.02, 0.1, -L * 0.42), o); // la tête de mort du pavillon
  o.userData.L = L;
  return o;
}
const posBoucle = (c, a, r) => ({ x: c.x + Math.cos(a) * r, z: c.z + Math.sin(a) * r * 0.75, cap: Math.atan2(-Math.sin(a), Math.cos(a) * 0.75) });
/** Une croisière en boucle (ellipse) autour d'un point de pleine mer. */
const boucle = (c, r, v, ph = 0) => (t) => posBoucle(c, t * v / r + ph, r);
/** Au mouillage : il tire sur son ancre. */
const mouillage = (x, z, cap) => (t) => ({ x: x + Math.sin(t * 0.3) * 0.03, z: z + Math.cos(t * 0.23) * 0.03, cap: cap + Math.sin(t * 0.2) * 0.08 });

/** Une bordée : toutes les `periode` secondes (quand actif()), le tireur fait feu sur la cible (fumée, boulet en cloche) ;
 *  à l'arrivée, impact(x, z) (une gerbe d'eau par défaut). */
const _v = new THREE.Vector3();
function canonnade(tireur, cible, periode = 3.5, actif = () => true, impact = (x, z) => A.fumee(x, 0.05, z, 'steam_q'), y1 = 0.05) {
  const boulet = A.acteur(geoDe(g => g.ball(0.02, 0x2a2630, {}, 0)), null); boulet.visible = false;
  let t0 = rng() * periode, vol = -1; const de = new THREE.Vector3(), vers = new THREE.Vector3();
  A.vivants.push({ o: boulet, f: (t, dt) => {
    t0 += dt;
    if (t0 > periode && actif()) { t0 = 0; vol = 0; de.copy(tireur.position); vers.copy(cible.position).add(_v.set((rng() - 0.5) * 0.5, 0, (rng() - 0.5) * 0.5)); for (let k = 0; k < 3; k++) A.fumee(de.x + (rng() - 0.5) * 0.2, de.y + 0.15, de.z + (rng() - 0.5) * 0.2, 'smoke_q'); }
    if (vol < 0) { boulet.visible = false; return; }
    const u = (vol += dt / 1.1); boulet.visible = u < 1;
    if (u < 1) boulet.position.set(de.x + (vers.x - de.x) * u, de.y + 0.15 + (y1 - de.y - 0.15) * u + Math.sin(u * Math.PI) * 0.6, de.z + (vers.z - de.z) * u);
    else { vol = -1; impact(vers.x, vers.z); }
  } });
}

// ── Les lieux ─────────────────────────────────────────────────
const terre = (c) => c && c.h >= 0 && c.h <= 0.5 && !c.river && !c.mont;
const libre = (c) => terre(c) && !c.road && !c.building && !c.reserve;
const merDe = (c) => c.n.filter(n => n && n.h < 0);
const direction = (c, m) => Math.atan2(m.x - c.x, m.z - c.z); // (le +z des modèles vers la mer)
/** La pleine mer près d'une case : une case dont tout le voisinage (rayon r) est de l'eau. */
const large = (g, c, r = 2, d0 = 2, loin = 9) => g.within(c, loin).filter(x => hexDistance(x, c) >= d0 && g.within(x, r).every(n => n.h < -0.3)).sort((a, b) => hexDistance(a, c) - hexDistance(b, c))[0];
const prendre = (c) => { c.reserve = true; e.vegetation.clearCell(c); };
/** Une clairière autour d'un lieu : pas d'arbre sur les cases libres voisines (ils cacheraient les hommes). */
const clairiere = (c) => { for (const n of c.n) if (libre(n)) n.reserve = true; };
/** Un point du modèle posé en c, tourné de ry : (dx, dz) locaux → [x, y, z] du monde. */
const local = (c, ry) => (dx, dz) => [c.x + dx * Math.cos(ry) + dz * Math.sin(ry), c.h + 0.012, c.z - dx * Math.sin(ry) + dz * Math.cos(ry)];
const LIEUX = [], NOMS_ILES = [];

/** Le camp pirate, face à la mer (+z) : palissade ouverte sur la plage, cabanes, vigie, pavillon noir, canons, trésor, navire en carénage. */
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
  K.anime(m, 'carenage', navireDe('corvette', 'pirate'), (t, o) => o.makeRotationFromEuler(new THREE.Euler(0, Math.PI / 2, 0.55)).scale(new THREE.Vector3(1.6, 1.6, 1.6)).setPosition(0.3, 0.02, 0.62)); // en carénage sur la plage
  return m;
}
/** Le camp pirate posé sur c : ses hommes (allées et venues, ronde autour du feu, capitaine au trésor). */
function camp(c) {
  const mer = merDe(c)[0], ry = direction(c, mer), w = local(c, ry);
  A.pose(modeleRepaire(rng), c.x, c.h, c.z, ry); prendre(c); clairiere(c);
  for (let k = 0; k < 2; k++) A.acteur(homme(tenue.pirate()), A.marche([w(-0.5, -0.1), w(0.1, 0.3), w(0.3, -0.2), w(-0.2, -0.4)], 0.06 + k * 0.01, true, k * 7));
  const [fx, fy, fz] = w(0.05, -0.1); A.acteur(geoDe(g => { for (let k = 0; k < 5; k++) { const a = k * 1.256; K.figurine(g, Math.cos(a) * 0.12, Math.sin(a) * 0.12, tenue.pirate(), 1.6, -a); } }), (t, dt, o) => { o.position.set(fx, fy + Math.abs(Math.sin(t * 4)) * 0.008, fz); o.rotation.y = t * 0.6; }); // la ronde autour du feu
  const [tx, ty, tz] = w(-0.25, 0.25); A.acteur(homme(tenue.capitaine(), 1.8), (t, dt, o) => { o.position.set(tx, ty, tz); o.rotation.y = ry + Math.sin(t * 0.4) * 0.6; }); // le capitaine compte son trésor
}

/** Une taverne sur la case c (face à l'eau) et ses buveurs devant la porte : on lève la chope, on danse, un violoneux joue. */
function taverne(c) {
  const mer = merDe(c)[0], ry = mer ? direction(c, mer) : rng() * 6, w = local(c, ry);
  A.pose(REFAITS[EPOQUE].taverne(rng, Math.floor(rng() * 3)), c.x, c.h, c.z, ry); prendre(c); clairiere(c);
  for (let k = 0; k < 4; k++) { const [x, y, z] = w(-0.35 + k * 0.2, 0.55 + (k % 2) * 0.12), ph = rng() * 9; // les buveurs : la chope monte aux lèvres
    A.acteur(homme(tenue.pirate(), 1.5, chope), (tt, dt, o) => { o.position.set(x, y, z); o.rotation.y = ry + Math.PI + Math.sin(tt * 0.3 + ph) * 0.8; o.rotation.x = Math.max(0, Math.sin(tt * 0.9 + ph)) ** 4 * -0.35; }); }
  const [dx, dy, dz] = w(0.3, 0.3); A.acteur(homme(tenue.pirate(), 1.5), (tt, dt, o) => { o.position.set(dx + Math.sin(tt * 2) * 0.04, dy + Math.abs(Math.sin(tt * 6)) * 0.02, dz); o.rotation.y = tt * 3; }); // le danseur
  const [vx, vy, vz] = w(0.45, 0.2); A.acteur(homme(tenue.marin(), 1.5, (g, k) => { g.box(0.004 * k, 0.006 * k, 0.014 * k, 0x8a4a1a, { x: 0.006 * k, y: 0.032 * k, z: 0.006 * k, rx: 0.4 }); g.box(0.0015 * k, 0.0015 * k, 0.02 * k, 0xe8e2d8, { x: -0.004 * k, y: 0.036 * k, z: 0.006 * k, ry: 0.8 }); }), (tt, dt, o) => { o.position.set(vx, vy, vz); o.rotation.y = ry + Math.PI * 0.75; o.rotation.z = Math.sin(tt * 5) * 0.08; }); // le violoneux
  const [bx, by, bz] = w(-0.5, 0.3); A.acteur(homme(tenue.pirate(), 1.5, chope), (tt, dt, o) => { o.position.set(bx, by + 0.03, bz); o.rotation.z = Math.sin(tt * 0.8) * 0.15; }); // assis sur un tonneau, il tangue
}
/** Un bâtiment de 1700 sur c, tourné vers `vers` (ou vers la mer). */
function batiment(cle, c, vers) { const m = vers || merDe(c)[0]; A.pose(REFAITS[EPOQUE][cle](rng, Math.floor(rng() * 3)), c.x, c.h, c.z, m ? direction(c, m) : rng() * 6); prendre(c); }

/** Un repaire sur l'île v : quelques bâtiments (port, taverne, entrepôt, chaumières, camp, chantier naval, phare), des hommes, des navires. */
function repaire(g, v, k) {
  const nom = NOMS[v.nom] || v.nom, cases = g.cells.filter(c => c.owner === v && libre(c));
  const d = (c) => Math.hypot(c.x - v.x, c.z - v.z);
  const cotes = cases.filter(c => merDe(c).length >= 2).sort((a, b) => d(a) - d(b));
  const pris = [], loinDe = (c, d0) => pris.every(p => hexDistance(p, c) >= d0), prends = (c) => (c && pris.push(c), c);
  const port = prends(cotes[0]); if (!port) return null;
  const mer = merDe(port).sort((a, b) => a.h - b.h)[0], fx = (mer.x - port.x) / 1.732, fz = (mer.z - port.z) / 1.732, lx = fz, lz = -fx;
  batiment('port', port, mer);
  const voisins = port.n.filter(c => c && cases.includes(c) && libre(c)).sort((a, b) => merDe(b).length - merDe(a).length);
  const tav = prends(voisins[0]); if (tav) taverne(tav);
  const entrepot = prends(voisins[1]); if (entrepot) batiment('entrepot', entrepot, port);
  for (const c of cases.filter(c => libre(c) && hexDistance(c, port) === 2 && !merDe(c).length).slice(0, 2)) { prends(c); batiment('cabane', c, port); }
  const campc = prends(cotes.find(c => libre(c) && loinDe(c, 2))); if (campc) camp(campc);
  const chantier = prends(cotes.find(c => libre(c) && loinDe(c, 2))); if (chantier) batiment('chantier_naval', chantier);
  const phare = prends(cotes.filter(c => libre(c) && loinDe(c, 2)).sort((a, b) => (chantier ? hexDistance(a, chantier) - hexDistance(b, chantier) : 0) || merDe(b).length - merDe(a).length)[0]); // (près du chantier : on les voit ensemble) if (phare) batiment('phare', phare);
  // le port : dockers et leurs tonneaux, un flâneur sur le quai, le navire du repaire au mouillage et sa chaloupe
  const q = (a, b) => [port.x + fx * a + lx * b, port.h + 0.012, port.z + fz * a + lz * b];
  for (let i = 0; i < 2; i++) A.acteur(homme(tenue.marin(), 1.5, tonneauEpaule), A.marche([q(-0.1, -0.2 + i * 0.4), q(0.7, -0.2 + i * 0.4)], 0.08, false, i * 3));
  A.acteur(homme(tenue.pirate(), 1.5), A.marche([q(0.5, -0.6), q(0.5, 0.6), q(0.2, 0.3)], 0.05, true, k));
  const ancre = { x: port.x + fx * 1.8, z: port.z + fz * 1.8 };
  if (g.at(ancre.x, ancre.z)?.h < 0) { navire(k % 3 ? 'fregate' : 'vaisseau', 'pirate', mouillage(ancre.x, ancre.z, Math.atan2(lx, lz)), 7); A.acteur(K.navire('chaloupe', PIRATE), A.marche([[port.x + fx * 0.9, 0, port.z + fz * 0.9], [ancre.x - fx * 0.3 + lx * 0.3, 0, ancre.z - fz * 0.3 + lz * 0.3]], 0.1, false)); }
  const L = large(g, port, 2, 3); if (L && k % 2 === 0) navire('corvette', 'pirate', boucle(L, 1.6, 0.35, rng() * 6), 5); // un autre en croisière
  // la visite : le port et sa taverne, le camp, le chantier et le phare
  const groupe = `${nom} (${v.nom})`, T = tav || port;
  LIEUX.push({ groupe, nom: `⚓ ${nom} : le port et la taverne « ${TAVERNES[k % TAVERNES.length]} »`, x: (port.x + T.x) / 2 + fx * 0.4, z: (port.z + T.z) / 2 + fz * 0.4, d: 4.5, tilt: 0.5 });
  if (campc) LIEUX.push({ groupe, nom: `☠ ${nom} : le camp au pavillon noir`, x: campc.x, z: campc.z, d: 4, tilt: 0.5 });
  if (chantier || phare) { const a = chantier || phare, b = phare || chantier; LIEUX.push({ groupe, nom: `🔨 ${nom} : ${[chantier && 'le chantier naval', phare && 'le phare'].filter(Boolean).join(' et ')}`, x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, d: Math.min(8, 4 + hexDistance(a, b)), tilt: 0.5 }); }
  NOMS_ILES.push({ nom, v });
  return { v, nom, port, fx, fz, lx, lz };
}

// ── Les scènes ────────────────────────────────────────────────
/** L'abordage, en boucle de 44 s : la chasse et la canonnade, les grappins, les pirates qui sautent sur le pont du marchand et s'y battent,
 *  l'équipage qui se rend, le pavillon noir hissé à la place du sien ; puis le pirate s'éloigne de sa prise. */
function abordage(g, c) {
  const L = large(g, c, 3, 4, 18); if (!L) return;
  const T = 44, r = 2.2, v = 0.26, ph = rng() * 6, u = (t) => t % T, a = (t) => t * v / r + ph;
  const lag = (s) => (s < 12 ? 0.7 * (1 - s / 12) : s > 36 ? 0.7 * (s - 36) / 8 : 0), ecart = (s) => (s < 9 ? 0 : s < 12 ? (s - 9) / 3 : s < 34 ? 1 : s < 37 ? (37 - s) / 3 : 0) * 0.36;
  const proie = navire('flute', 'marchand', (t) => posBoucle(L, a(t), r), 6);
  const pirate = navire('fregate', 'pirate', (t) => posBoucle(L, a(t) - lag(u(t)), r + ecart(u(t))), 10);
  canonnade(pirate, proie, 2.6, () => u(A.t) < 11);
  // le pavillon noir hissé sur la prise, l'équipage du marchand à genoux
  A.acteur(geoDe(g => { g.box(0.046, 0.032, 0.006, NOIR, {}); g.ball(0.006, BLANC, { y: 0.02 }, 0); for (const s of [-1, 1]) g.box(0.018, 0.003, 0.008, BLANC, { y: 0.01, rz: s * 0.6 }); }), (t, dt, o) => { const s = u(t); o.visible = s > 27; o.position.set(0.02, 0.087 - (s < 29 ? (29 - s) * 0.02 : 0), -0.26 * 0.42); }, proie);
  A.vivants.push({ o: proie.userData.equipage, f: (t, dt, o) => { o.scale.y = u(t) > 22 && u(t) < 40 ? 0.55 : 1; } });
  // les grappins : trois filins lancés du pirate au marchand
  const filin = geoDe(g => g.box(0.006, 0.006, 1, 0x5a4a32, { y: -0.003 })), A1 = new THREE.Vector3(), B1 = new THREE.Vector3();
  for (let i = 0; i < 3; i++) { const z = (i - 1) * 0.08;
    A.acteur(filin, (t, dt, o) => { const s = u(t), k = Math.min(1, (s - 12.5 - i * 0.5) / 1.2); o.visible = k > 0 && s < 35; if (!o.visible) return;
      pirate.localToWorld(A1.set(0, 0.06, z)); proie.localToWorld(B1.set(0, 0.06, z)); B1.lerp(A1, 1 - k); o.position.copy(A1).lerp(B1, 0.5); o.position.y += Math.sin(k * Math.PI) * 0.05; o.lookAt(B1); o.scale.set(1, 1, A1.distanceTo(B1) || 0.001); }); }
  // les pirates qui sautent, sabre au clair, puis se battent sur le pont
  const D = new THREE.Vector3(), F = new THREE.Vector3();
  for (let i = 0; i < 6; i++) { const t0 = 15 + i * 1.3, z = -0.08 + (i % 3) * 0.08, x = (i < 3 ? -1 : 1) * 0.012;
    A.acteur(homme(tenue.pirate(), 0.75 * ECHELLE, sabreLeve), (t, dt, o) => { const s = u(t); o.visible = s > t0 && s < 37; if (!o.visible) return;
      pirate.localToWorld(D.set(0.02, 0.042, z)); proie.localToWorld(F.set(x, 0.042, z)); const w = Math.min(1, (s - t0) / 0.9);
      o.position.copy(D).lerp(F, w); o.position.y += Math.sin(w * Math.PI) * 0.22;
      o.rotation.set(0, proie.rotation.y + (w < 1 ? Math.PI / 2 : Math.sin(t * 9 + i) * 0.8), w < 1 ? 0 : Math.sin(t * 11 + i) * 0.15); }); }
  let fum = 0; A.vivants.push({ o: proie, f: (t, dt) => { const s = u(t); if (s > 16 && s < 26 && (fum += dt) > 0.4) { fum = 0; A.fumee(proie.position.x + (rng() - 0.5) * 0.3, 0.25, proie.position.z + (rng() - 0.5) * 0.3, 'smoke_q'); } } });
  const etat = () => { const s = u(A.t); return s < 11 ? 'La chasse : le pirate rattrape le marchand et le canonne' : s < 15 ? 'Bord à bord : les grappins sont lancés !' : s < 23 ? 'À l’abordage ! Les pirates sautent sur le pont' : s < 27 ? 'Combat au sabre : l’équipage se rend' : s < 36 ? 'Navire pris : le pavillon noir est hissé' : 'Le pirate s’éloigne avec sa prise'; };
  LIEUX.unshift({ groupe: 'Scènes', nom: '⚔ L’abordage : le marchand est pris', suivre: proie, d: 3.6, tilt: 0.45, etat });
}

/** Un pirate rival attaque le port d'une île : deux navires embossés canonnent les quais, le port brûle, le quai riposte. */
function attaque(g, R) {
  if (!R) return;
  const { port, fx, fz, nom } = R, nav = [];
  const eaux = g.within(port, 4).filter(c => c.h < 0 && hexDistance(c, port) >= 2 && c.n.every(n => !n || n.h < 0)).sort((a, b) => hexDistance(a, port) - hexDistance(b, port)); // (embossés en eau libre, au plus près)
  for (const c of [eaux[0], eaux.find(c => hexDistance(c, eaux[0]) >= 2)]) if (c) nav.push(navire('fregate', 'pirate', mouillage(c.x, c.z, Math.atan2(port.x - c.x, port.z - c.z) + Math.PI / 2), 8)); // (le flanc tourné vers le port)
  if (!nav.length) return;
  const quai = new THREE.Object3D(); quai.position.set(port.x + fx * 0.3, port.h + 0.05, port.z + fz * 0.3);
  const feu = (x, z) => { for (let k = 0; k < 3; k++) e.particles.emit('fire', x + (rng() - 0.5) * 0.15, port.h + 0.06, z + (rng() - 0.5) * 0.15); A.fumee(x, port.h + 0.15, z, 'dark'); };
  for (const n of nav) canonnade(n, quai, 2.2, () => true, feu, port.h + 0.05);
  canonnade(quai, nav[0], 4.5); // la riposte du quai
  let t = 99; A.vivants.push({ o: quai, f: (tt, dt) => { if ((t += dt) > 31) { t = 0; A.evenement('incendie', port); } } }); // l'incendie et la chaîne des seaux
  LIEUX.unshift({ groupe: 'Scènes', nom: `🔥 Le capitaine Barbe-Grise attaque ${nom}`, x: port.x + fx * 1.2, z: port.z + fz * 1.2, d: 6, tilt: 0.45, etat: () => (t < 12 ? `Les canons de Barbe-Grise pilonnent les quais de ${nom}` : t < 24 ? 'Le port brûle : les pirates font la chaîne des seaux' : 'Le quai riposte') });
}

/** Une chasse au large : le corsaire du roi suit un pirate sur la même boucle et le canonne ; le pirate riposte. */
function chasse(g, c) {
  const L = large(g, c, 3, 4, 18); if (!L) return;
  const ph = rng() * 6, p = navire('corvette', 'pirate', boucle(L, 2.2, 0.3, ph), 5), h = navire('fregate', 'corsaire', boucle(L, 2.2, 0.3, ph - 0.55), 9);
  canonnade(h, p, 3.2); canonnade(p, h, 4.1);
  LIEUX.unshift({ groupe: 'Scènes', nom: '⚔ Le corsaire du roi chasse un pirate', suivre: h, d: 6, tilt: 0.45, etat: () => 'Bordée contre bordée, au large' });
}

// ── L'archipel ────────────────────────────────────────────────
function monter() {
  STYLE.roads = 'terre'; K.style(EPOQUE);
  const grid = carteArchipel();
  e.grid = grid; e.terrain.build(grid); e.liaisons.dirty = true; e.rivers.build(grid.chains);
  A.ep = EPOQUE; A.etat = { epoque: EPOQUE, villes: [], forts: [], sieges: [], flottes: [], sorties: [] }; // (le monde vivant tourne sans capitale)
  const reps = ILES.map((v, k) => repaire(grid, v, k)).filter(Boolean), de = (n) => reps.find(R => R.v.nom === n) || reps[0];
  attaque(grid, de('Marseille'));
  chasse(grid, de('Bordeaux').port);
  abordage(grid, de('Corse').port);
  e.roads.rebuild();
  e.vegetation.populate(grid, 'pirates'); e.clouds.layout(grid, 'pirates'); e.horizon.build(grid, 'pirates');
  e.rig.bounds = grid.extent * 0.85;
  LIEUX.push({ groupe: 'Scènes', nom: '🗺 Tout l’archipel des pirates', x: 0, z: 0, d: 260, tilt: 0.5 });
}

// ── La visite ─────────────────────────────────────────────────
let lieu = 0, visite = true, acc = 0;
const DUREE = Number(P.get('duree')) || 16;
const cibleDe = (L) => (L.suivre ? { x: L.suivre.position.x, z: L.suivre.position.z } : L);
function aller(n) {
  lieu = (n + LIEUX.length) % LIEUX.length; acc = 0; const L = LIEUX[lieu];
  e.rig.goalDist = L.d; e.rig.goalTilt = L.tilt;
  $('#lieu').textContent = L.nom; $('#lieux').value = String(lieu); $('#etat').textContent = L.etat?.() || '';
}
e.on('frame', (dt) => {
  if (!LIEUX.length) return;
  if (visite && (acc += Math.min(dt, 0.25)) > DUREE) aller(lieu + 1);
  const L = LIEUX[lieu], c = cibleDe(L), T = e.rig.target, k = 1 - Math.exp(-Math.min(dt, 0.25) * (Math.hypot(c.x - T.x, c.z - T.z) > 15 ? 4 : 1.5)); // (les grands trajets vont plus vite)
  T.x += (c.x - T.x) * k; T.z += (c.z - T.z) * k; e.rig.goalYaw += dt * 0.05; e.rig.apply();
  if (L.etat) { const s = L.etat(); if ($('#etat').textContent !== s) $('#etat').textContent = s; }
});

// ── Les noms des îles, dans un calque suivi à chaque image ───
const V3 = new THREE.Vector3();
e.on('frame', () => {
  const loin = e.rig.dist > 12;
  for (const n of NOMS_ILES) {
    if (!n.el) continue;
    V3.set(n.v.x, 0.4, n.v.z).project(e.camera); const vu = loin && V3.z < 1 && Math.abs(V3.x) < 1.05 && Math.abs(V3.y) < 1.05;
    n.el.style.display = vu ? '' : 'none'; if (vu) n.el.style.transform = `translate(-50%,-50%) translate(${(V3.x * 0.5 + 0.5) * innerWidth}px,${(-V3.y * 0.5 + 0.5) * innerHeight}px)`;
  }
});

// ── L'ambiance : tous les réglages du moteur ─────────────────
const fmt = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;
const seg = (el, items, actif, f) => { el.innerHTML = items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === actif}">${t}</button>`).join(''); for (const b of el.children) b.onclick = () => { for (const x of el.children) x.setAttribute('aria-pressed', x === b); f(b.dataset.v); }; };
const majHeure = () => { $('#heure').value = e.ambiance.hour; $('#heure-v').textContent = fmt(e.ambiance.hour); };
seg($('#presets'), PRESETS.map(p => [String(p.hour), p.name]), '17.3', (h) => { e.ambiance.setHour(+h); majHeure(); });
$('#heure').oninput = () => { e.ambiance.setHour(+$('#heure').value); majHeure(); };
seg($('#cycle'), [['0', 'Figé'], ['0.05', 'Lent'], ['0.15', 'Normal'], ['0.6', 'Rapide']], '0', (v) => { e.ambiance.speed = +v; });
seg($('#meteos'), Object.entries(WEATHERS).map(([id, w]) => [id, w.name]), 'clair', (id) => e.weather.set(id));
e.on('weather', (id) => { for (const b of $('#meteos').children) b.setAttribute('aria-pressed', b.dataset.v === id); });
$('#vent').oninput = () => { e.weather.windBase = +$('#vent').value; };
$('#wauto').onchange = () => { e.weather.auto = $('#wauto').checked; if (e.weather.auto) e.weather.nextChange = 1; };
$('#aurores').onchange = () => { e.weather.aurora = $('#aurores').checked; };
seg($('#saisons'), [['0', 'Hiver'], ['1', 'Printemps'], ['2', 'Été'], ['3', 'Automne']], '2', (v) => setSaison(e, +v));
for (const [id, cle] of [['#fx-ao', 'aoEnabled'], ['#fx-rayons', 'raysEnabled'], ['#fx-flou', 'dofEnabled']]) $(id).onchange = () => { e.post[cle] = $(id).checked; e.post.build(); };
const panneau = (on) => { $('#ambiance').hidden = !on; $('#ouvrir-ambiance').setAttribute('aria-expanded', on); if (on) majHeure(); };
$('#ouvrir-ambiance').onclick = () => panneau($('#ambiance').hidden);
$('#fermer-ambiance').onclick = () => panneau(false);
e.on('frame', () => { if (e.ambiance.speed && !$('#ambiance').hidden) majHeure(); });

// ── Les boutons de la visite ─────────────────────────────────
const majVisite = () => { $('#visite').textContent = visite ? '⏸' : '▶'; $('#visite').title = visite ? 'Arrêter la visite' : 'Reprendre la visite'; $('#visite').setAttribute('aria-label', $('#visite').title); };
$('#visite').onclick = () => { visite = !visite; acc = 0; majVisite(); };
$('#precedent').onclick = () => aller(lieu - 1);
$('#suivant').onclick = () => aller(lieu + 1);
$('#lieux').onchange = () => { aller(Number($('#lieux').value)); visite = false; majVisite(); };

setTimeout(() => { // (laisse la page afficher « Préparation… »)
  monter();
  e.ambiance.setHour(17.3); e.ambiance.speed = 0; e.weather.windBase = +$('#vent').value; $('#aurores').checked = e.weather.aurora;
  $('#fx-ao').checked = e.post.aoEnabled; $('#fx-rayons').checked = e.post.raysEnabled; $('#fx-flou').checked = e.post.dofEnabled;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), groupes = [...new Set(LIEUX.map(L => L.groupe))];
  $('#lieux').innerHTML = groupes.map(gr => `<optgroup label="${esc(gr)}">${LIEUX.map((L, n) => (L.groupe === gr ? `<option value="${n}">${esc(L.nom)}</option>` : '')).join('')}</optgroup>`).join('');
  for (const n of NOMS_ILES) { n.el = document.createElement('div'); n.el.innerHTML = `<b>${esc(n.nom)}</b><i>${esc(n.v.nom)}</i>`; $('#iles').appendChild(n.el); }
  aller(Number(P.get('lieu')) || 0); const L0 = cibleDe(LIEUX[lieu]); e.rig.focus(L0.x, L0.z, LIEUX[lieu].d);
  majVisite(); majHeure();
  e.start(); $('#prepa').remove();
  window.pirates = { lieux: LIEUX.map(L => L.nom), aller, get lieu() { return lieu; }, get fps() { return e.fps; } }; // (pour les tests)
}, 50);
