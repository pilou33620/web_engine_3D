// ─────────────────────────────────────────────────────────────
//  Le catalogue moderne de web_engine (modernes.js, d'après web_power) qui manquait à ce moteur, converti à son rendu :
//  production (charbon, fioul, gaz, turbine à gaz, nucléaire, hydraulique en travers des rivières, éolien en mer, biomasse, fusion), batteries,
//  réseau (poste, interconnexion), eau (11 installations), déchets (9), hôpital, zone industrielle, ferme d'élevage.
//  Ce que le moteur avait déjà (solaire, éolienne, réacteur compact, quartiers d'habitation, ferme céréalière) n'est pas doublé.
//  Les dix époques modernes de web_engine ne sont pas reprises : tout est disponible à l'époque « Moderne ».
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { MODELS } from './models.js';
import { CATALOG, CATEGORIES, PowerLines } from './Buildings.js';
import { verse, verseGroupe, pieces, modeleVide as M, ECHELLE as S } from './Epoques.js';
import { BAT, QBAT, bFerme, rotor, semer, pylone, modele, animer, INSTALLATIONS, QUARTIERS } from '../anciens/modernes.js';
import { chantierVivant, piquetGreve, manifAntinucleaire } from '../anciens/chantiers.js';
import { panache, chute, blackout, retablir, eteint } from '../anciens/crises.js';
import { jeter } from '../anciens/toon.js';
import { MER } from '../anciens/scene.js';
import { lot } from '../anciens/toon.js';
import { hache } from '../anciens/scene.js';

Object.assign(CATEGORIES, { reseau: 'Réseau', eau: 'Eau', dechets: 'Déchets' });

let rot = null;
/** Le rotor d'une éolienne (trois pales et le moyeu), à l'échelle du moteur : il tourne autour de z, selon le vent. */
const ROTOR = () => { if (!rot) { const g = rotor(); g.scale.setScalar(S); rot = verseGroupe(M(), g).body.build(); } return rot; };

/** Un dessin (L, ex) de modernes.js dans le format de models.js : facettes, pièces mobiles, rotors, fumées, fenêtres la nuit. */
function moderne(dessin, graine, lumiere) {
  semer({ q: graine, r: 7 });
  const L = lot(), ex = { fum: [], rotors: [], courant: [], pieces: [], reflets: [], feux: [] }, m = M();
  dessin(L, ex);
  for (const g of L.g) verse(m, g);
  // les panaches de vapeur des hautes tours (refroidissement) gardent l'ampleur de ce moteur ; les autres fumées restent petites, comme dans web_engine
  for (const [x, y, z, vapeur] of ex.fum) m.emitters.push({ x: x * S, y: y * S, z: z * S, type: vapeur && y * S > 0.6 ? 'steam' : vapeur ? 'exhaust' : 'smoke', rate: vapeur && y * S > 0.6 ? 2.5 : vapeur ? 1.5 : 0.8 });
  for (const r of ex.rotors) { const pivot = r.map(v => v * S); m.parts.push({ id: 'rotor', geo: ROTOR(), pivot, axis: 'z', speed: 'wind' }); m.height = Math.max(m.height, pivot[1] + 0.6); }
  pieces(m, ex.pieces);
  // fenêtres qui s'allument la nuit (modele() de web_engine en pose cinq par quartier)
  if (lumiere || ex.lumiere) for (let k = 0; k < 7; k++) m.win.box(0.05, 0.05, 0.05, k % 3 ? 0xffd890 : 0xfff2c8, { x: (hache(graine, k, 1) - 0.5) * 1.3, y: 0.15 + hache(graine, k, 2) * 0.4, z: (hache(graine, k, 3) - 0.5) * 1.1 });
  return m;
}

// [clé dans le moteur, dessin, catégorie, énergie, règle] ; le nom vient du catalogue de web_engine
const NOM = Object.fromEntries([...INSTALLATIONS, ...QUARTIERS].map(t => [t.cle, t.nom]));
const COTE = { rule: 'coast', quai: Math.PI / 2 };  // l'eau est du côté +x des modèles
const LISTE = [
  ['usine_charbon', 'usine', 'energie', 8], ['charbon', 'charbon', 'energie', 20], ['charbonG', 'charbonG', 'energie', 35], ['fioul', 'fioul', 'energie', 15],
  ['tac', 'tac', 'energie', 10], ['gaz', 'gaz', 'energie', 25], ['nucleaire', 'nucleaire', 'energie', 50], ['biomasse', 'biomasse', 'energie', 8], ['fusion', 'fusion', 'energie', 80],
  ['fil', 'fil', 'energie', 6, { rule: 'riviere' }], ['barrage', 'barrage', 'energie', 25, { rule: 'riviere' }], ['offshore', 'offshore', 'energie', 12, { rule: 'mer', wind: true }],
  ['batterie', 'batterie', 'energie', 0], ['poste', 'poste', 'reseau', 0], ['frontiere', 'frontiere', 'reseau', 0],
  ['source', 'source', 'eau', 0], ['forage', 'forage', 'eau', -1], ['forageP', 'forageP', 'eau', -1], ['prise', 'prise', 'eau', -1, COTE], ['potab', 'potab', 'eau', -2],
  ['chateau', 'chateau', 'eau', 0], ['reservoir', 'reservoir', 'eau', 0], ['pompage', 'pompage', 'eau', -2, COTE], ['lagunage', 'lagunage', 'eau', 0],
  ['step', 'step', 'eau', -2], ['dessal', 'dessal', 'eau', -4, COTE],
  ['garage', 'garage', 'dechets', -1], ['quai', 'quai', 'dechets', -1], ['decharge', 'decharge', 'dechets', 0], ['decheterie', 'decheterie', 'dechets', -1],
  ['compost', 'compost', 'dechets', 0], ['tri', 'tri', 'dechets', -2], ['incin', 'incin', 'dechets', 4], ['dangereux', 'dangereux', 'dechets', -2], ['metha', 'metha', 'dechets', 2],
];
for (const [id, cle, cat, energy, regle] of LISTE) {
  CATALOG[id] = { name: NOM[cle] || cle, cat, energy, ...regle };
  MODELS[id] = () => moderne(BAT[cle], 1, false);
}
CATALOG.hopital = { name: NOM.hopital, cat: 'ville', energy: -5 }; MODELS.hopital = () => moderne(QBAT.hopital, 3, true);
CATALOG.industriel = { name: NOM.industriel, cat: 'industrie', energy: -6 }; MODELS.industriel = () => moderne(QBAT.industriel, 4, true);
CATALOG.elevage = { name: 'Ferme d’élevage', cat: 'agri', energy: 0 }; MODELS.elevage = () => moderne((L, ex) => bFerme(L, true, ex), 5, false);

export const MODERNES = [...LISTE.map(l => l[0]), 'hopital', 'industriel', 'elevage'];

// les pylônes de web_engine pour chaque tension (PowerLines les instancie)
const PYL = {};
PowerLines.pylone = kv => PYL[kv] ||= (() => { const L = lot(), m = M(); pylone(L, 0, 0, 0, 0, kv); for (const g of L.g) verse(m, g); return m.body.build(); })();

/** Un dessin de web_engine (unités de 10 par case) posé et animé sur une cellule, tourné de rot ; à retirer par jeter(). */
function poser(e, dessin, cell, rot = 0, graine = 1) {
  const m = modele(dessin, graine); m.groupe.position.set(cell.x, Math.max(cell.h, 0), cell.z); m.groupe.rotation.y = rot;
  e.scene.add(m.groupe); animer(m); return m.groupe;
}

/** Les chantiers de web_engine (chantiers.js) : un bâtiment posé à la main est d'abord un chantier (échafaudage, ouvriers, grue jaune,
 *  ou chèvre de levage aux époques passées) pendant quelques secondes, puis il sort de terre. */
export class Chantiers {
  constructor(e, duree = 4) {
    this.e = e; this.duree = duree; this.actif = true; this.liste = [];
    e.on('buildings', ({ added }) => {
      if (!this.actif || !added || added.born < 0 || added.type === 'fusee') return;
      added.chantier = true; e.buildings.dirty.add(added.type);
      const ancien = !!CATALOG[added.type].epoque;
      this.liste.push({ it: added, g: poser(e, chantierVivant(0.55, { ancien }), added.cell, added.rot, added.cell.i), fin: e.time + this.duree });
    });
  }
  update(dt, t) {
    for (let i = this.liste.length - 1; i >= 0; i--) {
      const c = this.liste[i], it = c.it, vivant = it.cell.building === it;
      if (vivant && t < c.fin) continue;
      jeter(c.g); this.liste.splice(i, 1);
      if (vivant) { it.chantier = false; it.born = t; this.e.buildings.dirty.add(it.type); } // le bâtiment sort de terre (rebond)
    }
  }
}

/** Les crises de web_engine (crises.js, chantiers.js) jouées sur la carte : 'accident' (panache noir sur une centrale), 'lacher'
 *  (l'eau qui tombe du déversoir d'un barrage), 'panne' (la ville s'éteint par vagues puis se rallume), 'greve' (piquet devant une
 *  usine), 'manif' (manifestation antinucléaire), 'calme'. Rend la cellule où regarder, ou null s'il n'y a rien pour la jouer. */
export class Crises {
  constructor(e) { this.e = e; this.actives = []; this.noir = -1; this.sombre = false; }
  trouver(types) { for (const t of types) { const it = [...this.e.buildings.items.values()].find(i => i.type === t && !i.chantier); if (it) return it; } return null; }
  jouer(genre) {
    const e = this.e, t = e.time;
    if (genre === 'calme') { for (const a of this.actives) { if (a.g) jeter(a.g); if (a.genre === 'panne') this.noir = t + 25; } this.actives = []; retablir(); return null; }
    let it = null;
    if (genre === 'accident' && (it = this.trouver(['nucleaire', 'centrale', 'charbonG', 'charbon', 'gaz', 'fioul', 'usine_charbon']))) this.actives.push({ genre, it, fin: t + 25 });
    else if (genre === 'lacher' && (it = this.trouver(['barrage', 'fil']))) this.actives.push({ genre, it, fin: t + 25 });
    else if (genre === 'panne' && (it = this.trouver(['gratteciel', 'tours', 'immeubles', 'maisons']))) { blackout(it.cell.x, it.cell.z); this.noir = Infinity; this.actives.push({ genre, it, fin: t + 12 }); }
    else if (genre === 'greve' && (it = this.trouver(['industriel', 'usine', 'usine_charbon', 'charbon', 'raffinerie']))) this.actives.push({ genre, it, fin: t + 30, g: poser(e, piquetGreve(), it.cell, it.rot) });
    else if (genre === 'manif' && (it = this.trouver(['nucleaire', 'centrale', 'reacteur']))) this.actives.push({ genre, it, fin: t + 30, g: poser(e, manifAntinucleaire(), it.cell, it.rot) });
    return it?.cell || null;
  }
  update(dt, t) {
    const _a = new THREE.Vector3(), _b = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
    for (let i = this.actives.length - 1; i >= 0; i--) {
      const a = this.actives[i], c = a.it.cell, fini = t > a.fin || c.building !== a.it;
      if (fini) { if (a.g) jeter(a.g); if (a.genre === 'panne') { retablir(); this.noir = t + 25; } this.actives.splice(i, 1); continue; } // (25 s : le temps que la vague de retour traverse la carte)
      // (les modules de web_engine comptent les hauteurs depuis sa mer, MER sous celle du moteur)
      if (a.genre === 'accident') panache('accident', c.x, c.h + 0.6 + MER, c.z, { genre: 'noire', force: 1 });
      if (a.genre === 'lacher') {
        const loc = (x, y, z, v) => v.set(x * S, y * S, z * S).applyAxisAngle(UP, a.it.rot).add(new THREE.Vector3(c.x, c.h + MER, c.z));
        chute('lacher', loc(1.4, 5, 0, _a), loc(6, 0.3, 0, _b), { debit: 0.9, larg: 0.9 });
      }
    }
    if (t < this.noir) { this.sombre = true; this.eteindre(false); } else if (this.sombre) { this.sombre = false; this.eteindre(true); }
  }

  /** Pendant une panne générale, la vague de crises.js éteint aussi les liserés des routes, les lampadaires et les halos au sol
   *  (les fenêtres et les liserés des parcelles : Buildings.js) ; fin : tout se rallume. */
  eteindre(fin) {
    const e = this.e, noir = (x, z) => !fin && eteint(x, z);
    const fondus = m => { // un maillage fusionné à couleurs par sommet : chaque sommet suit la vague
      const C = m.geometry.attributes.color, P = m.geometry.attributes.position, c0 = m.geometry.userData.c0 ||= C.array.slice(); let change = false;
      for (let i = 0; i < P.count; i++) {
        const k = noir(P.getX(i), P.getZ(i)) ? 0 : 1, j = i * 3;
        if (C.array[j] !== c0[j] * k || C.array[j + 1] !== c0[j + 1] * k) { C.array[j] = c0[j] * k; C.array[j + 1] = c0[j + 1] * k; C.array[j + 2] = c0[j + 2] * k; change = true; }
      }
      if (change) C.needsUpdate = true;
      if (fin) delete m.geometry.userData.c0;
    };
    const instances = (im, couleur) => { // un maillage instancié : on cache l'instance (lampadaire) ou on éteint sa couleur (halo)
      const M = im.instanceMatrix.array, A = couleur ? im.instanceColor?.array : M; if (!A) return;
      const a0 = im.userData.a0 ||= A.slice(), m0 = couleur ? M : a0, st = im.userData.st ||= new Uint8Array(im.count).fill(1), pas = couleur ? 3 : 16; let change = false;
      for (let i = 0; i < im.count; i++) {
        const k = noir(m0[i * 16 + 12], m0[i * 16 + 14]) ? 0 : 1; // (position d'origine : une instance cachée a une matrice nulle)
        if (st[i] !== k) { for (let j = 0; j < pas; j++) A[i * pas + j] = a0[i * pas + j] * k; st[i] = k; change = true; }
      }
      if (change) (couleur ? im.instanceColor : im.instanceMatrix).needsUpdate = true;
      if (fin) { delete im.userData.a0; delete im.userData.st; }
    };
    for (const o of e.roads?.group.children || []) {
      if (o.isMesh && !o.isInstancedMesh && o.material === e.roads.neonMat) fondus(o);
      if (o.isInstancedMesh && o.geometry === e.roads.headGeo) instances(o, false);
    }
    for (const o of e.liaisons?.group.children || []) if (o.material === e.buildings.winMat) fondus(o); // les lanternes des rues raccordées
    if (e.lights?.mesh) instances(e.lights.mesh, true);
  }
}
