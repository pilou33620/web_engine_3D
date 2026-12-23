// ─────────────────────────────────────────────────────────────
//  Maquette de web_conquete sur ce moteur (conquete.html) : la carte de campagne en hexagones, des villes faites de quartiers
//  façon Rome II (un centre-ville, puis des emplacements débloqués par la population), l'affichage mixte (une case de loin, les
//  quartiers sur les cases voisines de près), remparts selon la taille, liserés des camps, forts (quartier « fort »), décor isolé
//  (moulins, fermes, mines : sans rôle de jeu), chantiers, pillage, réparation, et les quatre époques de 1700 à 1816.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Engine } from '../engine/Engine.js';
import { carteFrance, caseFrance, VILLES_FRANCE } from '../france/carte.js';
import { hexDistance, CORNERS } from '../engine/hex.js';
import { Terrain } from '../engine/Terrain.js';
import { Vegetation } from '../engine/Vegetation.js';
import { Buildings, Roads, Rails, CATALOG } from '../engine/Buildings.js';
import { Vehicles } from '../engine/Vehicles.js';
import { Ambiance } from '../engine/Ambiance.js';
import { Weather } from '../engine/Weather.js';
import { Particles } from '../engine/Particles.js';
import { LightPools } from '../engine/Lights.js';
import { Clouds } from '../engine/Clouds.js';
import { Ambient } from '../engine/Ambient.js';
import { Rivers } from '../engine/Rivers.js';
import { STYLE } from '../engine/models.js';
import { EPOQUES, setSaison } from '../engine/Epoques.js';
import { Anciens } from '../engine/Anciens.js';
import { KIT } from '../engine/Empire.js';
import { QUARTIERS, specDe, ETATS, ROT_EAU } from '../engine/Quartiers.js';
import { QuartiersVie, ICONES } from '../engine/QuartiersVie.js';

STYLE.roads = 'terre'; // (chemins de terre : avant toute route)
const $ = s => document.querySelector(s);
const P = new URLSearchParams(location.search);

// ── Les règles de la maquette (à reprendre dans quartiers.rs) ────────────
/** Paliers de population → nombre d'emplacements (centre-ville compris), niveau du centre, remparts (1 palissade … 4 bastions). */
export const PALIERS = [
  { nom: 'Bourg', min: 0, places: 2, centre: 1, murs: 1 },
  { nom: 'Ville', min: 5000, places: 4, centre: 2, murs: 2 },
  { nom: 'Grande ville', min: 20000, places: 6, centre: 3, murs: 3 },
  { nom: 'Capitale', min: 60000, places: 8, centre: 3, murs: 4 },
];
export const palierDe = pop => PALIERS.filter(p => pop >= p.min).pop();
/** Les quartiers qu'on peut bâtir de 1700 à 1816 (ceux du City Builder qui existent à ces époques ; le centre est déjà là). */
const BATISSABLES = ['gare', 'residentiel', 'commerce', 'industrie', 'port', 'camp', 'fort', 'culte', 'campus', 'theatre', 'divertissement', 'gouvernement', 'diplomatique', 'aqueduc', 'canal', 'parc', 'reserve', 'agricole', 'energie', 'hopital', 'securite'];
ICONES.fort = '🏰'; ICONES.gare = '🚂';
const NOM = id => QUARTIERS.find(q => q.id === id).nom;
const CAMPS = { roi: { nom: 'Royaume de France', couleur: '#2f5fa8' }, esp: { nom: 'Couronne d’Espagne', couleur: '#c0392b' } };
const LOIN = 60, PRES = 48; // l'affichage mixte : au-delà de LOIN, une case par ville ; en deçà de PRES, les quartiers (entre les deux : on garde)
const DUREE = 4; // secondes d'un chantier dans la maquette

// ── La scène ────────────────────────────────────────────────
const e = new Engine($('#app'), { quality: P.get('qualite') || 'haute' });
e.weather = e.add(new Weather(e));
e.ambiance = e.add(new Ambiance(e)); e.ambiance.setShadowSize?.(e.q.shadow);
e.terrain = e.add(new Terrain(e));
e.vegetation = new Vegetation(e);
e.buildings = e.add(new Buildings(e));
e.roads = new Roads(e, e.buildings.neonMat, e.buildings.winMat);
e.rails = new Rails(e);
e.vehicles = e.add(new Vehicles(e, e.buildings.bodyMat, e.buildings.winMat));
e.particles = e.add(new Particles(e));
e.lights = e.add(new LightPools(e));
e.clouds = e.add(new Clouds(e));
e.ambient = e.add(new Ambient(e));
e.rivers = e.add(new Rivers(e));
e.quartiersVie = e.add(new QuartiersVie(e)); e.quartiersVie.vueCarte = false; // (l'affichage mixte de la maquette la remplace)
e.anciens = e.add(new Anciens(e));
e.buildings.setPlotStyle('herbe');
e.post.dofEnabled = false; e.post.build();
window.hexa = e;

const grid = carteFrance(); // (la France entière et ses voisins, cases de 22 km : src/france ; l'Aquitaine seule : carteAquitaine de src/aquitaine)
e.terrain.brown = 0.15; // (l'estuaire et le bassin d'Arcachon en eau claire : on les reconnaît)
e.grid = grid; e.terrain.build(grid); e.rivers.build(grid.chains);

// ── Les villes : quatre places, de la capitale au bourg ────────────
const plat = c => c && c.h >= 0 && c.h < 1.6;
const terrePlate = c => plat(c) && !c.river && c.n.filter(plat).length >= 5;
/** La case de rivière voisine, de plain-pied (le canal d'amenée des manufactures va jusqu'à elle). */
const riviereA = c => c.n.find(n => n && n.river && n.h >= 0 && n.h <= c.h + 0.05 && n.h >= c.h - 0.3); // (la rivière à peine plus bas : le canal y descend)
const MODELES = [ // nom (à sa vraie place, VILLES_FRANCE), camp, population, quartiers [id, niveau, 'sec' : loin de l'eau] autour du centre
  { nom: 'Paris', camp: 'roi', pop: 72000, q: [['port', 3], ['commerce', 2], ['culte', 3], ['fort', 2], ['residentiel', 2]] }, // (le port de la Seine)
  { nom: 'Bruxelles', camp: 'esp', pop: 26000, q: [['camp', 2], ['residentiel', 1], ['industrie', 1, 'sec']] }, // (les Pays-Bas espagnols ; ses manufactures au moulin à vent, celles de Lyon au fil du Rhône)
  { nom: 'Lyon', camp: 'roi', pop: 9000, q: [['fort', 1], ['industrie', 2]] },
  { nom: 'Bordeaux', camp: 'roi', pop: 3000, q: [] },
];
const villes = MODELES.map(M => {
  const ici = caseFrance(grid, ...VILLES_FRANCE[M.nom]), c = grid.within(ici, 3).filter(c => plat(c) && !c.river && c.n.filter(n => plat(n) && !n.river).length >= 3).sort((a, b) => hexDistance(a, ici) - hexDistance(b, ici))[0]; // (la case plate la plus proche, hors du fleuve)
  if (!c) throw new Error(`Maquette : pas de place pour ${M.nom}`);
  return { nom: M.nom, camp: M.camp, pop: M.pop, centre: c, quartiers: [{ id: 'centre', cell: c, niveau: palierDe(M.pop).centre, etat: 'niveau' }], init: M.q };
});
const villeDe = cell => villes.find(v => v.quartiers.some(q => q.cell === cell));
/** La ville la plus proche d'une case (à 3 cases au plus) : son territoire. */
const territoire = cell => { let best = null, d = 4; for (const v of villes) { const k = hexDistance(v.centre, cell); if (k < d) { d = k; best = v; } } return best; };

/** Les cases où la ville peut poser son prochain quartier (de type id) : à 2 cases au plus du centre, voisine d'une case de la ville,
 *  plate, libre, dans son territoire ; le port sur la côte. */
function placesLibres(v, id) {
  const S = new Set(v.quartiers.map(q => q.cell));
  return grid.within(v.centre, 2).filter(c => !S.has(c) && plat(c) && !c.building && !c.rail && !c.river && territoire(c) === v
    && c.n.some(n => S.has(n)) && (id !== 'port' || c.coast || riviereA(c))) // shortcut: aucune règle de voisinage entre quartiers (bonus d'adjacence, fort à l'écart), à fixer dans quartiers.rs
    .sort((a, b) => id === 'industrie' ? !!riviereA(b) - !!riviereA(a) : 0); // (les manufactures : au bord de l'eau d'abord)
}
for (const v of villes) for (const [id, niveau, sec] of v.init) { const c = (sec ? placesLibres(v, id).reverse() : placesLibres(v, id))[0]; if (c) v.quartiers.push({ id, cell: c, niveau, etat: 'niveau' }); }

// ── Les routes entre les villes (chemins de terre) ────────────
/** La case libre contre la ville v (contre ses cases à elle : toutes, ou celles données), du côté de la ville vers. */
const bord = (v, vers, cases = v.quartiers.map(q => q.cell)) => cases.flatMap(c => c.n).filter(c => c && plat(c) && !villeDe(c) && !c.river)
  .sort((a, b) => hexDistance(a, vers.centre) - hexDistance(b, vers.centre))[0];
for (let i = 1; i < villes.length; i++) {
  const a = bord(villes[i - 1], villes[i]), b = bord(villes[i], villes[i - 1]);
  const chemin = a && b && grid.path(a, b, (f, t) => !plat(t) || villeDe(t) ? Infinity : 1 + Math.abs(t.h - f.h) * 2 + (t.river ? 3 : 0));
  for (const c of chemin || []) c.road = true; // (jusqu'aux quartiers : leurs rues s'y raccordent ; un quartier bâti sur la route la remplace)
}
e.roads.rebuild();

// ── Le décor isolé : moulins, fermes, mines (aucun rôle de jeu, ne se sélectionne pas) ────────────
const DECORS = [];
{
  let k = 0;
  for (const c of grid.cells) {
    if (!terrePlate(c) || c.road || c.river || villes.some(v => hexDistance(v.centre, c) <= 3)) continue;
    const p = c.paysage, n = ((c.q * 7 + c.r * 13) % 29 + 29) % 29; // (de façon stable ; plus serré dans les vignobles et les plaines à blé)
    if (p === 'm' || n % (p === 'v' ? 3 : p === 'b' ? 5 : 9)) continue;
    const L = { v: ['vignoble'], b: ['ferme', 'moulin', 'ferme'], o: ['bergerie', 'ferme'], f: ['bucheron', 'forestier'], M: ['bergerie', 'mine_fer'] }[p] || ['moulin', 'ferme', 'bergerie']; // (le décor suit le pays : vignes, blé et moulins, bocage, forêts, montagnes)
    DECORS.push({ cell: c, cle: L[k++ % L.length] });
  }
}

// ── Le rendu : quartiers selon l'époque et l'affichage mixte ────────────
let ep = EPOQUES.find(x => x.an === P.get('an'))?.id || 'ancien', loin = false;
const typeDe = id => `${ep}_q_${id}`;
/** Le type posé pour ce quartier : sa variante au fil de l'eau (manufactures, moulins) si une rivière la borde (et que l'époque en a), sinon le type de base. */
const typeQ = q => CATALOG[typeDe(q.id) + '_eau'] && riviereA(q.cell) ? typeDe(q.id) + '_eau' : typeDe(q.id);
const etatDe = q => q.etat === 'niveau' ? 'niveau' + q.niveau : q.etat;
const visible = (v, q) => !loin || q.id === 'centre';
function poserQuartier(v, q, animer = false) {
  if (!visible(v, q)) return;
  const id = q.id === 'centre' && loin ? 'centre' : q.id, niv = q.id === 'centre' && loin ? palierDe(v.pop).centre : null; // (de loin : le centre au niveau du palier)
  const type = niv ? typeDe(id) : typeQ(q), rv = riviereA(q.cell), vers = c => Math.atan2(c.x - q.cell.x, c.z - q.cell.z);
  const rot = CATALOG[type].eau && rv ? vers(rv) - ROT_EAU : CATALOG[type].rule === 'coast' ? (q.cell.coast ? undefined : rv && vers(rv)) : 0; // (au fil de l'eau : le canal d'amenée vers la rivière ; un port de fleuve : son quai, +z, sur le fleuve)
  const it = e.buildings.add(q.cell, type, { force: true, animate: animer, variant: ETATS.indexOf(niv ? 'niveau' + niv : etatDe(q)), rot });
  if (it) it.fin = 0; // (les chantiers sont menés par la maquette, pas par QuartiersVie)
  e.vegetation.clearCell(q.cell);
}
function toutPoser() {
  for (const it of [...e.buildings.items.values()]) e.buildings.remove(it.cell);
  for (const v of villes) for (const q of v.quartiers) poserQuartier(v, q);
  for (const d of DECORS) { e.buildings.add(d.cell, `${ep}_${d.cle}`, { force: true, animate: false, variant: 0 }); e.vegetation.clearCell(d.cell); }
  murs(); liseres(); surligner(); voieFerree();
}
/** 1816 : le chemin de fer de Bordeaux à Bayonne (de leurs gares s'ils en ont une), et son train à vapeur ; rien avant. */
function voieFerree() {
  e.rails.clear(); e.vehicles.clear();
  if (ep !== 'industrie') return;
  const [A, B] = villes, gare = v => v.quartiers.find(q => q.id === 'gare')?.cell;
  const bout = (v, vers) => bord(v, vers, gare(v) ? [gare(v)] : undefined); // (contre sa gare s'il y en a une)
  const a = bout(A, B), b = bout(B, A); if (!a || !b) return;
  const voie = grid.path(a, b, (f, t) => !plat(t) || villeDe(t) ? Infinity : 1 + Math.abs(t.h - f.h) * 4 + (t.river ? 2 : 0) + (t.road ? 0.5 : 0));
  if (!voie) return;
  e.vehicles.addTrain(e.rails.add([gare(A), ...voie, gare(B)].filter(Boolean)), 3, 'vapeur'); // (la voie entre dans les gares : le train y fait halte)
}
/** Les remparts de chaque ville : autour de toutes ses cases de près, du centre seul de loin ; leur force suit le palier. */
function murs() {
  const A = e.anciens; A.clear(); KIT.style(ep);
  for (const v of villes) A.remparts(v.centre, palierDe(v.pop).murs, loin ? [v.centre] : v.quartiers.filter(q => q.etat !== 'friche').map(q => q.cell));
  A.etat = { villes }; // (pour qu'Anciens anime les gardes en ronde)
}
/** Les liserés des territoires, à la couleur du camp. */
const liseresG = new THREE.Group(); e.scene.add(liseresG);
function liseres() {
  liseresG.clear();
  for (const v of villes) {
    const pts = [];
    for (const c of grid.cells) {
      if (territoire(c) !== v || c.h < 0) continue;
      c.n.forEach((n, i) => {
        if (n && n.h >= 0 && territoire(n) === v) return;
        const [ax, az] = CORNERS[i], [bx, bz] = CORNERS[(i + 1) % 6], y = Math.max(c.h, 0) + 0.03;
        pts.push(c.x + ax * 0.97, y, c.z + az * 0.97, c.x + bx * 0.97, y, c.z + bz * 0.97);
      });
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const col = new THREE.Color(CAMPS[v.camp].couleur).multiplyScalar(1.6);
    liseresG.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: col, depthTest: true })));
  }
  // les frontières entre pays (grid : c.pays), en sombre
  const pts = [];
  for (const c of grid.cells) if (c.pays && c.h >= 0) c.n.forEach((n, i) => {
    if (!n || n.h < 0 || !n.pays || n.pays === c.pays || n.i < c.i) return;
    const [ax, az] = CORNERS[i], [bx, bz] = CORNERS[(i + 1) % 6], y = Math.max(c.h, n.h) + 0.04;
    pts.push(c.x + ax, y, c.z + az, c.x + bx, y, c.z + bz);
  });
  liseresG.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), new THREE.LineBasicMaterial({ color: 0x3a2a4a })));
}
// (vérifie que chaque côté d'un hexagone mène bien à la case voisine de même indice : sinon les liserés passeraient au milieu des territoires)
{ const c = grid.cells.find(c => c.n.every(Boolean)); c.n.forEach((n, i) => { const [ax, az] = CORNERS[i], [bx, bz] = CORNERS[(i + 1) % 6], mx = c.x + (ax + bx) / 2, mz = c.z + (az + bz) / 2;
  if (Math.hypot(n.x - mx, n.z - mz) > Math.hypot(c.x - mx, c.z - mz) + 0.01) console.warn('liserés : côté', i, 'ne fait pas face à son voisin'); }); }

// ── Le mode « placer un quartier » : les cases possibles s'allument ────────────
const surbrillance = new THREE.Group(); e.scene.add(surbrillance);
const hexGeo = new THREE.CircleGeometry(0.86, 6).rotateX(-Math.PI / 2).rotateY(Math.PI / 6);
const hexMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 2.2, 1), transparent: true, opacity: 0.45, depthWrite: false });
let placement = null; // { v, id }
function surligner() {
  surbrillance.clear();
  if (!placement) return;
  for (const c of placesLibres(placement.v, placement.id)) { const m = new THREE.Mesh(hexGeo, hexMat); m.position.set(c.x, Math.max(c.h, 0) + 0.06, c.z); m.renderOrder = 20; surbrillance.add(m); }
}

// ── Les actions de la ville (elles changent le modèle de la maquette, puis la case) ────────────
const t = () => performance.now() / 1000; // (l'horloge réelle : le jeu, lui, comptera en jours)
function changer(v, q, etat, niveau = q.niveau, duree = 0) {
  q.etat = etat; q.niveau = niveau; q.fin = duree ? t() + duree : 0;
  if (visible(v, q) && q.cell.building) { e.quartiersVie.etat(q.cell, etatDe(q)); q.cell.building.fin = 0; }
  murs(); panneau();
}
const actions = {
  ameliorer: (v, q) => changer(v, q, 'chantier', Math.min(3, q.niveau + 1), DUREE),
  piller: (v, q) => changer(v, q, 'ruine'),
  abandonner: (v, q) => changer(v, q, 'friche'),
  reparer: (v, q) => changer(v, q, 'chantier', q.niveau, DUREE),
  demolir: (v, q) => { v.quartiers.splice(v.quartiers.indexOf(q), 1); e.buildings.remove(q.cell); e.vegetation.populateCell?.(q.cell, Math.random); e.vegetation.rebuild?.(); murs(); sel = null; panneau(); },
};
function batir(v, id, cell) {
  const q = { id, cell, niveau: 1, etat: 'chantier', fin: t() + DUREE };
  if (cell.road) { cell.road = false; e.roads.rebuild(); e.emit('roads'); }
  v.quartiers.push(q); poserQuartier(v, q, true); e.vegetation.rebuild?.(); murs(); voieFerree();
}
e.on('frame', () => { // les chantiers finis
  for (const v of villes) for (const q of v.quartiers) if (q.etat === 'chantier' && q.fin && t() > q.fin) changer(v, q, 'niveau', q.niveau);
});

// ── Les étiquettes des villes ────────────
const calque = $('#noms'), etiquettes = villes.map(v => {
  const el = document.createElement('div'); el.className = 'ville'; el.style.borderColor = CAMPS[v.camp].couleur;
  el.onclick = () => ouvrir(v); calque.appendChild(el); return { el, v };
});
function majEtiquettes() { for (const { el, v } of etiquettes) el.innerHTML = `<b>${v.nom}</b> <span>${palierDe(v.pop).nom} · ${v.quartiers.length}/${palierDe(v.pop).places}</span>`; }
// de loin : le nom des grandes villes (sans rôle dans la maquette)
const LIEUX = ['Marseille', 'Toulouse', 'Nantes', 'Strasbourg', 'Lille', 'Rouen', 'Montpellier', 'Rennes', 'Brest', 'Orléans', 'Dijon', 'Grenoble', 'Nice', 'Limoges', 'Clermont-Ferrand', 'Genève', 'Turin', 'Bayonne', 'Pau', 'Ajaccio', 'Londres', 'Amsterdam', 'Barcelone']
  .filter(n => VILLES_FRANCE[n] && caseFrance(grid, ...VILLES_FRANCE[n])).map(n => { const el = document.createElement('div'); el.className = 'lieu'; el.textContent = n; calque.appendChild(el); return { el, c: caseFrance(grid, ...VILLES_FRANCE[n]) }; });
const _v = new THREE.Vector3();
e.on('frame', () => {
  const w = calque.clientWidth, h = calque.clientHeight;
  for (const { el, c } of LIEUX) {
    _v.set(c.x, Math.max(c.h, 0) + 0.3, c.z).project(e.camera);
    const vu = loin && _v.z < 1 && Math.abs(_v.x) < 1.1 && Math.abs(_v.y) < 1.1; el.style.display = vu ? '' : 'none';
    if (vu) el.style.transform = `translate(${(_v.x * 0.5 + 0.5) * w}px, ${(-_v.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`;
  }
  for (const { el, v } of etiquettes) {
    _v.set(v.centre.x, v.centre.h + (loin ? 0.9 : 1.2), v.centre.z - (loin ? 0 : 1.4)).project(e.camera);
    const vu = _v.z < 1 && Math.abs(_v.x) < 1.1 && Math.abs(_v.y) < 1.1; el.style.display = vu ? '' : 'none';
    if (vu) el.style.transform = `translate(${(_v.x * 0.5 + 0.5) * w}px, ${(-_v.y * 0.5 + 0.5) * h}px) translate(-50%, -100%)`;
  }
  // l'affichage mixte : on bascule avec un écart (pas de va-et-vient au bord)
  const d = e.rig.dist;
  if (!loin && d > LOIN) { loin = true; toutPoser(); $('#vue').textContent = 'Vue : carte (1 case par ville)'; }
  else if (loin && d < PRES) { loin = false; toutPoser(); $('#vue').textContent = 'Vue : quartiers'; }
});

// ── Le panneau de la ville (façon Rome II) ────────────
let ville = null, sel = null;
function ouvrir(v, d = 14) { ville = v; sel = null; placement = null; surligner(); e.rig.focus(v.centre.x, v.centre.z, Math.min(d, PRES - 4)); panneau(); }
function fermer() { ville = null; sel = null; placement = null; surligner(); panneau(); }
const etoiles = n => '★'.repeat(n) + '☆'.repeat(3 - n);
const libelle = q => q.etat === 'chantier' ? `🚧 chantier · ${Math.max(0, Math.ceil(q.fin - t()))} s` : q.etat === 'ruine' ? '🔥 en ruine' : q.etat === 'friche' ? '🌿 à l’abandon' : etoiles(q.niveau);
function panneau() {
  majEtiquettes();
  const el = $('#ville');
  if (!ville) { el.hidden = true; return; }
  el.hidden = false;
  const v = ville, pal = palierDe(v.pop), suivant = PALIERS[PALIERS.indexOf(pal) + 1], camp = CAMPS[v.camp];
  let html = `<div class="tete"><div><b>${v.nom}</b><small style="color:${camp.couleur}">● ${camp.nom}</small></div><button data-a="fermer">✕</button></div>
    <div class="pop">👥 ${v.pop.toLocaleString('fr-FR')} hab. · <b>${pal.nom}</b>${suivant ? ` · ${suivant.nom} à ${suivant.min.toLocaleString('fr-FR')}` : ''}
    <button data-a="moins">−</button><button data-a="plus">+</button></div><div class="places">`;
  for (let i = 0; i < 8; i++) {
    const q = v.quartiers[i];
    if (q) html += `<button class="place${q === sel ? ' sel' : ''}" data-q="${i}"><i>${ICONES[q.id] || '▪'}</i><span>${CATALOG[typeQ(q)]?.name || NOM(q.id)}</span><small>${libelle(q)}</small></button>`;
    else if (i < pal.places) html += `<button class="place vide" data-a="choisir"><i>＋</i><span>Emplacement libre</span><small>Construire</small></button>`;
    else { const p = PALIERS.find(p => p.places > i); html += `<div class="place ferme"><i>🔒</i><span>Verrouillé</span><small>${p.nom} (${p.min.toLocaleString('fr-FR')} hab.)</small></div>`; }
  }
  html += '</div>';
  if (placement) html += `<div class="aide">Touchez une case verte pour placer : <b>${NOM(placement.id)}</b> <button data-a="annuler">Annuler</button>${placesLibres(v, placement.id).length ? '' : ' <em>Aucune case possible</em>'}</div>`;
  else if (sel === 'choix') html += `<div class="choix">${BATISSABLES.filter(id => specDe(QUARTIERS.find(q => q.id === id), ep)).map(id => {
    const n = placesLibres(v, id).length; return `<button data-b="${id}" ${n ? '' : 'disabled'} title="${n ? n + ' case(s) possible(s)' : 'Aucune case possible'}"><i>${ICONES[id] || '▪'}</i>${CATALOG[typeDe(id)].name}</button>`; }).join('')}</div>`;
  else if (sel) {
    const q = sel, b = (a, txt, ok = true) => ok ? `<button data-a="${a}">${txt}</button>` : '';
    html += `<div class="actions">${b('ameliorer', '⬆ Améliorer', q.etat === 'niveau' && q.niveau < 3)}${b('reparer', '🔧 Réparer', q.etat === 'ruine' || q.etat === 'friche')}${b('piller', '🔥 Piller', q.etat === 'niveau')}${b('abandonner', '🌿 Abandonner', q.etat === 'niveau' && q.id !== 'centre')}${b('demolir', '🗑 Démolir', q.id !== 'centre')}${b('voir', '🔍 Voir')}</div>`;
  }
  el.innerHTML = html;
}
$('#ville').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !ville) return;
  const v = ville, a = b.dataset.a;
  if (b.dataset.q) { const q = v.quartiers[+b.dataset.q]; sel = sel === q ? null : q; placement = null; surligner(); }
  else if (b.dataset.b) { placement = { v, id: b.dataset.b }; sel = null; surligner(); }
  else if (a === 'fermer') return fermer();
  else if (a === 'choisir') { sel = sel === 'choix' ? null : 'choix'; placement = null; surligner(); }
  else if (a === 'annuler') { placement = null; surligner(); }
  else if (a === 'plus' || a === 'moins') { const avant = palierDe(v.pop); v.pop = Math.max(500, Math.round(v.pop * (a === 'plus' ? 1.6 : 0.6) / 100) * 100); if (palierDe(v.pop) !== avant) { const c = v.quartiers[0]; c.niveau = palierDe(v.pop).centre; if (!loin) changer(v, c, c.etat, c.niveau); toutPoser(); } }
  else if (a === 'voir') { e.rig.focus(sel.cell.x, sel.cell.z, 7); return; }
  else if (actions[a]) return actions[a](v, sel);
  panneau();
});
setInterval(() => { if (ville?.quartiers.some(q => q.etat === 'chantier')) panneau(); }, 1000);

// toucher la carte : placer, ou ouvrir la ville et son quartier
e.on('tap', ({ x, y }) => {
  const c = e.pickCell(x, y); if (!c) return;
  if (placement) {
    if (placesLibres(placement.v, placement.id).includes(c)) { batir(placement.v, placement.id, c); placement = null; surligner(); panneau(); }
    return;
  }
  const v = villeDe(c) || (loin && territoire(c));
  if (!v) return;
  if (v !== ville) ouvrir(v, loin ? 16 : e.rig.dist);
  sel = v.quartiers.find(q => q.cell === c) || null; panneau();
});

// ── La barre du haut : époque, villes, jour / nuit, météo, saison ────────────
const barre = $('#epoques');
for (const x of EPOQUES.filter(x => ['ancien', 'lumieres', 'empire', 'industrie'].includes(x.id))) {
  const b = document.createElement('button'); b.textContent = x.an; b.title = x.nom; b.dataset.ep = x.id;
  b.onclick = () => { ep = x.id; for (const k of barre.children) k.classList.toggle('on', k.dataset.ep === ep); toutPoser(); panneau(); };
  b.classList.toggle('on', x.id === ep); barre.appendChild(b);
}
for (const v of villes) { const b = document.createElement('button'); b.textContent = v.nom; b.onclick = () => ouvrir(v); $('#villes').appendChild(b); }
const carte = () => e.rig.focus(grid.cx, grid.cz, 150); // (toute la France)
$('#carte').onclick = () => { fermer(); carte(); };
let nuit = false; $('#nuit').onclick = () => { nuit = !nuit; e.ambiance.setHour?.(nuit ? 22 : 11); $('#nuit').textContent = nuit ? 'Jour' : 'Nuit'; };
const tourne = (id, noms, f) => { let k = 0; $(id).onclick = () => { k = (k + 1) % noms.length; $(id).textContent = noms[k][1]; f(noms[k][0]); }; };
tourne('#meteo', [['clair', 'Clair'], ['pluie', 'Pluie'], ['orage', 'Orage'], ['neige', 'Neige'], ['brume', 'Brume']], id => e.weather.set(id));
tourne('#saison', [[2, 'Été'], [3, 'Automne'], [0, 'Hiver'], [1, 'Printemps']], s => setSaison(e, s));

e.ambiance.setHour?.(11);
e.vegetation.populate(grid, 'conquete');
for (const v of villes) for (const q of v.quartiers) e.vegetation.clearCell(q.cell);
e.clouds.layout?.(grid, 'conquete');
e.rig.bulle?.(); e.rig.maxDist = 170; e.rig.tilt = e.rig.goalTilt = 0.45; e.rig.yaw = e.rig.goalYaw = 0; // (le nord en haut, comme une carte) e.rig.bounds = grid.extent; // (tilt : une vue de stratège, jamais au ras du sol)
loin = false; toutPoser(); e.vegetation.rebuild?.();
const v0 = villes[Number(P.get('ville')) || 0];
majEtiquettes();
if (P.has("carte")) carte(); else ouvrir(v0);
window.conquete = { typeQ, villes, PALIERS, palierDe, placesLibres, batir, actions, ouvrir, carte, get loin() { return loin; }, epoque: () => ep, DECORS };
e.start();
