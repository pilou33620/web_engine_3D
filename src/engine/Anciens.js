// ─────────────────────────────────────────────────────────────
//  Le monde vivant des époques passées : remparts, fort, siège, flottes, espion, agents, tours de défense, vie des quartiers,
//  événements. Ce sont les modules de web_engine (src/anciens/, copiés tels quels) qui tournent sur la grille de ce moteur :
//  on leur donne un état de partie fabriqué pour la démonstration, ils posent leurs objets dans un groupe de la scène
//  (matériaux du moteur, voir src/anciens/toon.js) et jouent leurs animations à chaque image.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { CATALOG } from './Buildings.js';
import { scene, brancher, prendreCamera, image, indice, cellule, posCase, geo, MER } from '../anciens/scene.js';
import { nouvelleCarte, dessus } from '../anciens/plateau.js';
import { majClimat, climat, majVie } from '../anciens/vie.js';
import '../anciens/faune.js'; // oiseaux migrateurs, bancs de poissons (automatiques)
import '../anciens/eau.js';   // vagues sur les côtes, sillages
// (les vagues de web_engine, des tirets d'écume le long des côtes, doublent l'écume de l'eau du moteur : on ne les montre pas)
for (const o of scene.children) if (o.isInstancedMesh && o.geometry.type === 'PlaneGeometry') o.visible = false;
import { ROYAUMES, palier, batis } from '../anciens/monde.js';
import { maillageBatiment, QUARTIER } from '../anciens/modeles.js';
import { majRemparts } from '../anciens/remparts.js';
import { majForts } from '../anciens/forts.js';
import { preparerSieges, majSieges, casesOuvrages } from '../anciens/sieges.js';
import { majMarine, sceneNavale, abordageCorsaire, departFlotte, sceneInterception } from '../anciens/marine.js';
import { majEspions } from '../anciens/espions.js';
import { majChroniques } from '../anciens/chroniques.js';
import { majQuartiers, etatQuartiers } from '../anciens/quartiers.js';
import { maillageAgent, jeterAgent, TYPES_AGENT, sceneMission, finirMissions, TYPES_MISSION } from '../anciens/agents.js';
import { tour, tirer, ennemi, avancer, ROLES, GENRES } from '../anciens/defense.js';

const FORTIF = { ancien: 2, lumieres: 3, empire: 3, industrie: 4 }; // remparts par époque, comme la carte test de web_engine
const vide = (cle = 'ancien') => ({
  epoque: { cle }, tour: 0, mois: 7, royaumes: ROYAUMES.map((couleur, id) => ({ id, couleur })), joueur: { bonheur: 60 }, cases: { proprio: [] },
  villes: [], batiments: [], routes: [], armees: [], forts: [], sieges: [], flottes: [], espions: [], blocus: [], comptoirs: [], routes_mer: [], sorties: [],
});
// L'Antiquité n'a pas de vie des quartiers dans web_engine : ses maisons, tavernes, marchés et places prennent celle de 1700
// (promeneurs, jour de marché, veilleur, torches le soir). Faute de relevés (portes, fenêtres), on leur donne leur porte et une torche à côté.
// [sorte de bâtiment de 1700, x et z de la vraie porte du modèle (antiques.js ; elle regarde vers +z)]
const ANTIQUE = {
  hutte: ['cabane', -0.5, 1.1], longue: ['maison', 0, -0.4], chef: ['hotel', 0, 2], taverne: ['taverne', -0.6, -1.4], marcheG: ['marche', 0, 1],
  domus: ['maison_pierre', 0, 3.6], insula: ['immeuble', 0, 1.6], villa: ['hotel_particulier', -1.4, -1.5], forum: ['hotel', 0, -3.2], macellum: ['marche', 0, -3.9], pistrinum: ['boulangerie', -1.6, -2.7],
};
const relAntique = (x, z) => ({ fen: [], portes: [{ x, z, ry: 0, w: 1, h: 1.6 }], toits: [], lant: [[x + 0.8, 1.7, z + 0.15, 0.3]], lampes: [], tables: [], seaux: [], linge: null, braise: null });
// la bataille navale, phase par phase : [durée (s), phase, coulés par camp, pris par camp]
const BATAILLE = [[7, 'approche', [0, 0], [0, 0]], [9, 'bordees', [0, 1], [0, 0]], [9, 'abordage', [0, 1], [0, 1]], [8, 'fin', [0, 1], [0, 1]]];

export class Anciens {
  constructor(engine) {
    this.e = engine; engine.scene.add(scene); prendreCamera(engine.camera);
    this.libres = new THREE.Group(); scene.add(this.libres); // agents, tours et ennemis : posés à la main
    this.etat = null; this.agents = []; this.tours = []; this.ennemis = []; this.chemin = null; this.tir = 0; this.navale = null;
    engine.on('buildings', () => { this.sale = true; }); // un bâtiment posé, démoli ou incendié : la vie des quartiers suit
  }

  /** Les scènes de mission que web_engine sait jouer. */
  static get MISSIONS() { return TYPES_MISSION; }

  /** La position d'une case de web_engine (pour viser un ouvrage). */
  static pos(i) { return posCase(i); }

  /** Les bâtiments du moteur, tels que web_engine les attend : ceux de l'état, et leurs repères pour la vie des quartiers. */
  batiments() {
    const E = this.etat; batis.clear(); E.batiments = [];
    if (!E.villes.length) return;
    let id = 0;
    for (const it of this.e.buildings.items.values()) {
      const nom = it.type.replace(/^[a-z]+_/, ''), A = this.antique && ANTIQUE[nom], cle = this.antique ? (A ? A[0] : nom + '_antique') : nom, b = { id: ++id, cle, case: indice(it.cell), proprio: 0, ville: 1, reste: 0 };
      E.batiments.push(b);
      if (!QUARTIER.has(cle) || CATALOG[it.type]?.refait) continue;
      const mesh = new THREE.Object3D(); mesh.position.set(it.cell.x, it.cell.h + MER, it.cell.z); mesh.rotation.y = it.rot; mesh.scale.setScalar(0.1);
      batis.set(b.id, { cle, mesh, rel: A ? relAntique(A[1], A[2]) : maillageBatiment({ cle, couleur: ROYAUMES[0], epoque: E.epoque.cle, saison: climat.saison, niveau: it.variant + 1 }).rel });
    }
  }

  /** Ce que la vie des quartiers montre près du regard : { proches, persos, fenetres, allumees… }. */
  quartiers() { return etatQuartiers(); }

  /** Met tous les modules d'accord avec l'état (dans l'ordre de web_royaumes). */
  appliquer(rapport = null) {
    const E = this.etat; this.sale = false;
    this.batiments();
    preparerSieges(E); majRemparts(E, null); majForts(E, null); majSieges(E); majMarine(E); majEspions(E, rapport); majChroniques(E, rapport); majQuartiers(E);
    majVie({ ...E, saison: climat.saison }, rapport); // passants, charrettes, troupeaux, barques, faune des lisières, travaux des champs
  }

  clear() {
    for (const a of this.agents) jeterAgent(a);
    this.libres.clear(); this.agents = []; this.tours = []; this.ennemis = []; this.chemin = null; this.navale = null; sceneNavale(null); sceneInterception(null); finirMissions(); this.place = null;
    if (this.etat) { this.etat = vide(); this.appliquer(); this.etat = null; }
  }

  /** Pose le monde d'une époque autour d'une capitale.
   *  o : { epoque, palier, antique, capitale, routes: [[cellules]], fort, mer: [cellules de mer], large: cellule de pleine mer, agents: cellule, defense: [cellules d'une route] }
   *  antique : web_engine n'a ni remparts, ni fort, ni flotte, ni agent pour l'Antiquité ; on y montre ceux de 1700 au plus bas niveau (palissade, redoute de terre).
   *  Rend les cellules prises par les ouvrages (fort, camp de siège, tours) : à garder libres. */
  poser(o) {
    const e = this.e, prises = [];
    this.clear(); brancher(e); nouvelleCarte(); palier.n = o.palier || 0;
    this.antique = !!o.antique; this.large = o.large; this.ep = o.antique ? 'ancien' : o.epoque;
    const E = this.etat = vide(this.ep), T = indice(o.capitale);
    E.tour = 1;
    const fortif = o.antique ? 1 : FORTIF[o.epoque], enceinte = fortif >= 3 ? [T, ...o.capitale.n.filter(c => c && c.h >= 0 && c.h < 0.5).map(indice)] : [T];
    E.cases.proprio = Array.from({ length: geo.l * geo.h }, () => -1);
    for (const c of e.grid.within(o.capitale, 6)) E.cases.proprio[indice(c)] = 0;
    E.villes = [{ id: 1, nom: 'Capitale', case: T, proprio: 0, capitale: true, niveau: 5, fortif, enceinte, travaux_fortif: 0, jour_marche: true }];
    E.routes = o.routes.flatMap(r => r.slice(1).map((c, k) => [indice(r[k]), indice(c), 1]));
    if (o.fort) {
      E.forts = [{ id: 1, case: indice(o.fort), niveau: o.antique ? 1 : 3, proprio: 0, travaux: 0, garnison: true }];
      E.sieges = [{ case: indice(o.fort), fort: true, assiegeant: 1, murs: 60, murs_max: 100, murs_pct: 60, pillage: 0 }];
      E.espions = [{ id: 1, case: indice(o.fort.n.find(c => c && c.h >= 0) || o.fort), proprio: 1, mission: null, chemin: [] }];
      prises.push(o.fort);
    }
    const [a, b, c] = o.mer || [];
    if (a) E.flottes.push({ id: 1, proprio: 0, case: indice(a), navires: o.antique ? { corvette: 2 } : o.epoque === 'industrie' ? { vaisseau: 1, fregate: 1, vapeur: 1 } : { vaisseau: 1, fregate: 2 }, chemin: [], a_quai: 0, armee: null, ordre: '' });
    if (b) E.flottes.push({ id: 2, proprio: 0, case: indice(b), navires: { flute: 2 }, chemin: [], armee: null, ordre: '' });
    if (o.large && a) E.sorties = [{ case: indice(o.large), nom: 'vers le large', vers: [o.large.x - o.capitale.x, o.large.z - o.capitale.z] }];
    if (c) E.flottes.push({ id: 3, proprio: 1, case: indice(c), navires: { corvette: 1 }, chemin: [], armee: null, ordre: 'corsaire' });
    this.appliquer();
    for (const i of casesOuvrages()) { const k = cellule(i); if (k) prises.push(k); }
    // les quatre agents, côte à côte sur une case
    if (o.agents) {
      TYPES_AGENT.forEach((type, k) => {
        const g = maillageAgent({ type, couleur: ROYAUMES[0], epoque: this.ep, niveau: k + 1 }), p = posCase(indice(o.agents));
        g.position.set(p.x + (k - 1.5) * 0.3, dessus(indice(o.agents)), p.z + 0.1); this.libres.add(g); this.agents.push(g);
      });
      prises.push(o.agents); this.place = o.agents;
    }
    // tower defense : des tours le long d'une route, une colonne d'ennemis qui la remonte sans fin
    const D = o.defense || [];
    if (D.length >= 3) {
      const ere = o.antique ? 'antiquite' : o.epoque, libre = c => c && c.h >= 0 && c.h < 0.5 && !c.building && !c.road && !c.reserve && !prises.includes(c);
      const places = [...new Set(D.slice(1).flatMap(c => c.n.filter(libre)))].slice(0, 4);
      places.forEach((c, k) => {
        const m = tour(ROLES[k], ere, 1 + (k % 3)); m.groupe.position.set(c.x, dessus(indice(c)), c.z);
        this.libres.add(m.groupe); this.tours.push(m); prises.push(c);
      });
      this.chemin = D.map(c => new THREE.Vector3(c.x, dessus(indice(c)) + 0.01, c.z)).reverse(); // du bout de la route vers la ville
      GENRES.forEach((genre, k) => { const m = ennemi(genre, ere); m.s = -k * 0.55; this.libres.add(m.groupe); this.ennemis.push(m); });
    }
    for (const c of prises) { c.reserve = true; e.vegetation?.clearCell(c); }
    return prises;
  }

  /** Un événement de web_royaumes sur une cellule : 'incendie', 'couronnement', 'fete', 'revolte', 'epidemie', 'calme'. */
  evenement(genre, cell) {
    const E = this.etat; if (!E || !E.villes.length) return false;
    const c = indice(cell || cellule(E.villes[0].case));
    E.tour++; E.joueur.bonheur = genre === 'revolte' ? 10 : 60;
    this.appliquer({
      tour: E.tour,
      evenements: genre === 'incendie' ? [{ case: c, texte: '🔥 Un bâtiment part en fumée' }] : genre === 'couronnement' ? [{ case: c, texte: '👑 Couronnement' }] : genre === 'epidemie' ? [{ texte: 'Épidémie' }] : [],
      combats: genre === 'fete' ? [{ vainqueur: 0, attaquant: 0, defenseur: 1 }] : [],
    });
    return true;
  }

  /** Une scène de mission d'agent de web_engine (un des Anciens.MISSIONS), réussie ou manquée, jouée devant les agents.
   *  Rend la cellule où regarder, ou null. */
  mission(type, reussite = true) {
    const c = this.place; if (!c || !this.etat) return null;
    finirMissions();
    const d = sceneMission({ type, position: { x: c.x, y: dessus(indice(c)), z: c.z + 0.5 }, couleurs: [ROYAUMES[0], ROYAUMES[1]], reussite, epoque: this.ep, parent: scene });
    return d ? c : null;
  }

  /** Une scène de marine : 'bataille' (approche, bordées, abordage, fin), 'abordage' (le corsaire prend un marchand), 'depart'
   *  (une flotte gagne l'horizon), 'interception' (des chaloupes sous les bordées), 'calme'. Rend la cellule où regarder, ou null si la mer manque. */
  marine(genre) {
    const E = this.etat, F = E?.flottes || [];
    sceneNavale(null); sceneInterception(null); this.navale = null;
    if (genre === 'bataille' && this.large) { this.navale = { t: 0, k: -1 }; return this.large; }
    if (genre === 'interception' && this.large && sceneInterception({ case: indice(this.large), proprio: 1, navires: { fregate: 1 }, armee: { proprio: 0, effectif: 1200, perdus: 400 }, epoque: this.ep })) return this.large;
    if (genre === 'abordage' && F[2] && F[1] && abordageCorsaire(3, F[1].case, { proprio: 0 })) return cellule(F[1].case);
    if (genre === 'depart' && F[0]) {
      departFlotte({ case: F[0].case, proprio: 0, navires: { fregate: 1, flute: 2 }, sortie: E.sorties[0]?.case, armee: 1200, epoque: this.ep });
      return this.large || cellule(F[0].case);
    }
    return null;
  }

  update(dt, t) {
    if (this.sale && this.etat) { this.sale = false; this.batiments(); majQuartiers(this.etat); }
    const N = this.navale;
    if (N) { // la bataille avance d'une phase à l'autre, puis s'efface
      N.t -= dt;
      if (N.t <= 0) {
        const P = BATAILLE[++N.k];
        if (!P) { sceneNavale(null); this.navale = null; } else {
          N.t = P[0];
          sceneNavale({ case: indice(this.large), epoque: this.ep, phase: P[1], vent: 0, coules: P[2], pris: P[3], camps: [{ proprio: 0, navires: { vaisseau: 1, fregate: 2 } }, { proprio: 1, navires: { vaisseau: 1, fregate: 1, corvette: 1 } }] });
        }
      }
    }
    majClimat(); image(dt, t);
    const P = this.chemin; if (!P) return;
    // les ennemis remontent la route ; les tours visent le plus proche et tirent à tour de rôle
    let L = 0; for (let k = 1; k < P.length; k++) L += P[k].distanceTo(P[k - 1]);
    for (const m of this.ennemis) {
      const v = 0.22 * dt; m.s += v; if (m.s > L) m.s -= L + 1;
      m.groupe.visible = m.s >= 0;
      let s = Math.max(0, m.s), k = 1; while (k < P.length - 1 && s > P[k].distanceTo(P[k - 1])) { s -= P[k].distanceTo(P[k - 1]); k++; }
      const A = P[k - 1], B = P[k], f = Math.min(1, s / A.distanceTo(B));
      m.groupe.position.lerpVectors(A, B, f); if (m.vol) m.groupe.position.y += 0.5;
      m.groupe.rotation.y = Math.atan2(B.x - A.x, B.z - A.z);
      avancer(m, v, dt);
    }
    for (const m of this.tours) {
      const c = this.ennemis.filter(x => x.groupe.visible).sort((a, b) => a.groupe.position.distanceTo(m.groupe.position) - b.groupe.position.distanceTo(m.groupe.position))[0];
      if (c) m.tete.rotation.y = Math.atan2(c.groupe.position.x - m.groupe.position.x, c.groupe.position.z - m.groupe.position.z);
    }
    if (this.tours.length && (this.tir += dt) > 1.2) { this.tir = 0; tirer(this.tours[(this.n = (this.n || 0) + 1) % this.tours.length]); }
  }
}
