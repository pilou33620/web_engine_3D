// ─────────────────────────────────────────────────────────────
//  Le monde vivant des époques passées : remparts, fort, siège, flottes, espion, agents, tours de défense, événements.
//  Ce sont les modules de web_engine (src/anciens/, copiés tels quels) qui tournent sur la grille de ce moteur :
//  on leur donne un état de partie fabriqué pour la démonstration, ils posent leurs objets dans un groupe de la scène
//  (matériaux du moteur, voir src/anciens/toon.js) et jouent leurs animations à chaque image.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { scene, brancher, image, indice, cellule, posCase, geo } from '../anciens/scene.js';
import { nouvelleCarte, dessus } from '../anciens/plateau.js';
import { majClimat } from '../anciens/vie.js';
import { ROYAUMES, palier } from '../anciens/monde.js';
import { majRemparts } from '../anciens/remparts.js';
import { majForts } from '../anciens/forts.js';
import { preparerSieges, majSieges, casesOuvrages } from '../anciens/sieges.js';
import { majMarine } from '../anciens/marine.js';
import { majEspions } from '../anciens/espions.js';
import { majChroniques } from '../anciens/chroniques.js';
import { maillageAgent, jeterAgent, TYPES_AGENT } from '../anciens/agents.js';
import { tour, tirer, ennemi, avancer, ROLES, GENRES } from '../anciens/defense.js';

const FORTIF = { ancien: 2, lumieres: 3, empire: 3, industrie: 4 }; // remparts par époque, comme la carte test de web_engine
const vide = (cle = 'ancien') => ({
  epoque: { cle }, tour: 0, royaumes: ROYAUMES.map((couleur, id) => ({ id, couleur })), joueur: { bonheur: 60 }, cases: { proprio: [] },
  villes: [], batiments: [], routes: [], armees: [], forts: [], sieges: [], flottes: [], espions: [], blocus: [], comptoirs: [], routes_mer: [], sorties: [],
});

export class Anciens {
  constructor(engine) {
    this.e = engine; engine.scene.add(scene);
    this.libres = new THREE.Group(); scene.add(this.libres); // agents, tours et ennemis : posés à la main
    this.etat = null; this.agents = []; this.tours = []; this.ennemis = []; this.chemin = null; this.tir = 0;
  }

  /** La position d'une case de web_engine (pour viser un ouvrage). */
  static pos(i) { return posCase(i); }

  /** Met tous les modules d'accord avec l'état (dans l'ordre de web_royaumes). */
  appliquer(rapport = null) {
    const E = this.etat;
    preparerSieges(E); majRemparts(E, null); majForts(E, null); majSieges(E); majMarine(E); majEspions(E, rapport); majChroniques(E, rapport);
  }

  clear() {
    for (const a of this.agents) jeterAgent(a);
    this.libres.clear(); this.agents = []; this.tours = []; this.ennemis = []; this.chemin = null;
    if (this.etat) { this.etat = vide(); this.appliquer(); this.etat = null; }
  }

  /** Pose le monde d'une époque autour d'une capitale.
   *  o : { epoque, palier, antique, capitale, routes: [[cellules]], fort, mer: [cellules de mer], agents: cellule, defense: [cellules d'une route] }
   *  Rend les cellules prises par les ouvrages (fort, camp de siège, tours) : à garder libres. */
  poser(o) {
    const e = this.e, prises = [];
    this.clear(); brancher(e); nouvelleCarte(); palier.n = o.palier || 0;
    const E = this.etat = vide(o.antique ? 'ancien' : o.epoque), T = indice(o.capitale);
    E.tour = 1;
    if (!o.antique) {
      const fortif = FORTIF[o.epoque], enceinte = fortif >= 3 ? [T, ...o.capitale.n.filter(c => c && c.h >= 0 && c.h < 0.5).map(indice)] : [T];
      E.cases.proprio = Array.from({ length: geo.l * geo.h }, () => -1);
      for (const c of e.grid.within(o.capitale, 6)) E.cases.proprio[indice(c)] = 0;
      E.villes = [{ id: 1, nom: 'Capitale', case: T, proprio: 0, capitale: true, niveau: 5, fortif, enceinte, travaux_fortif: 0 }];
      E.batiments = [...e.buildings.items.values()].map((it, k) => ({ id: k + 1, cle: it.type.replace(/^[a-z]+_/, ''), case: indice(it.cell), proprio: 0, ville: 1, reste: 0 }));
      E.routes = o.routes.flatMap(r => r.slice(1).map((c, k) => [indice(r[k]), indice(c), 1]));
      if (o.fort) {
        E.forts = [{ id: 1, case: indice(o.fort), niveau: 3, proprio: 0, travaux: 0, garnison: true }];
        E.sieges = [{ case: indice(o.fort), fort: true, assiegeant: 1, murs: 60, murs_max: 100, murs_pct: 60, pillage: 0 }];
        E.espions = [{ id: 1, case: indice(o.fort.n.find(c => c && c.h >= 0) || o.fort), proprio: 1, mission: null, chemin: [] }];
        prises.push(o.fort);
      }
      const [a, b, c] = o.mer || [];
      if (a) E.flottes.push({ id: 1, proprio: 0, case: indice(a), navires: o.epoque === 'industrie' ? { vaisseau: 1, fregate: 1, vapeur: 1 } : { vaisseau: 1, fregate: 2 }, chemin: [], a_quai: 0, armee: null, ordre: '' });
      if (b) E.flottes.push({ id: 2, proprio: 0, case: indice(b), navires: { flute: 2 }, chemin: [], armee: null, ordre: '' });
      if (c) E.flottes.push({ id: 3, proprio: 1, case: indice(c), navires: { corvette: 1 }, chemin: [], armee: null, ordre: 'corsaire' });
      this.appliquer();
      for (const i of casesOuvrages()) { const k = cellule(i); if (k) prises.push(k); }
      // les quatre agents, côte à côte sur une case
      if (o.agents) TYPES_AGENT.forEach((type, k) => {
        const g = maillageAgent({ type, couleur: ROYAUMES[0], epoque: o.epoque, niveau: k + 1 }), p = posCase(indice(o.agents));
        g.position.set(p.x + (k - 1.5) * 0.3, dessus(indice(o.agents)), p.z + 0.1); this.libres.add(g); this.agents.push(g);
      });
      if (o.agents) prises.push(o.agents);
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

  update(dt, t) {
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
