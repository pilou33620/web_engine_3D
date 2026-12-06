// ─────────────────────────────────────────────────────────────
//  Époque « Moderne » : les bâtiments du moteur (epoques/batiments_modernes.js), les installations d'énergie et d'eau, et les quartiers.
//  L'importer suffit : tout s'inscrit au catalogue, sans rien de l'Antiquité ni de la Révolution (les quartiers modernes empruntent
//  seulement les huit monuments du patrimoine).    (dans un jeu : importer src/engine/epoques/moderne.js)
// ─────────────────────────────────────────────────────────────
import './batiments_modernes.js';
import { ENERGIE } from '../InstallationsEnergie.js';
import { EAU } from '../InstallationsEau.js';
import { patrimoine } from './patrimoine.js';
import { CHARGEES } from '../Epoques.js';
import { inscrireQuartiers, SOURCES, QUAIS } from '../Quartiers.js';

// les clés des quartiers hors du catalogue : 'e:barrage' (énergie), 'w:chateau' (eau), 'p:cathedrale' (patrimoine, quatre variantes)
Object.assign(SOURCES, {
  e: (nom, rng) => ENERGIE[nom](rng),
  w: (nom, rng) => EAU[nom](rng),
  p: (nom, rng, k) => patrimoine(nom, rng, k % 4, '#2f5fa8'),
});

// ── Les quartiers
inscrireQuartiers(['moderne'], {
  moderne: {
    centre: { r: ['n:gratteciel', 'n:gratteciel', 'n:gratteciel', 'n:gratteciel', 'n:gratteciel', 'n:gratteciel'], R: 0.4 }, // (moderne : les tours serrées autour du carrefour, la ville plus basse vers le bord)
    campus: { c: 'm:labo', r: ['m:dome', 'm:antennes', 'm:labo', 'm:meteo', null, 'm:dome'] },
    culte: { c: 'p:cathedrale', r: ['p:eglise', null, 'n:immeuble', null, 'n:maison', null] },
    theatre: { n: 'Quartier culturel', c: 'p:theatre', r: ['n:immeuble', 'p:statue', 'n:gratteciel', null, 'm:antennes', null] },
    commerce: { c: 'n:gratteciel', r: ['-', 'n:gratteciel', 'n:immeuble', '-', 'n:immeuble', 'n:gratteciel'], d: 'parking' },
    industrie: { c: 'm:usine', r: ['m:chimie', 'm:composants', 'm:cartes', 'm:raffinerie', null, 'm:usine'] },
    divertissement: { n: 'Complexe sportif (stade de rugby)', c: '-', d: 'stade', r: [], rues: false },
    port: { p: [['m:port', 0, 0.28, 0.5], ['m:phare', 0.55, 0.35, 0.28], ['m:usine', -0.45, -0.3, 0.32], ['n:immeuble', 0.45, -0.3]] },
    camp: { n: 'Base militaire', c: 'p:caserne', cs: 0.36, r: ['m:antennes', '-', null, '-', null, '-'], d: 'baseModerne' },
    aerodrome: { rues: 'acces', d: 'aeroport', p: [['n:immeuble', 0.5, -0.45]] },
    spatioport: { rues: 'acces', d: 'fuseeSurPas', p: [['m:fusee', 0, 0.15, 0.36], ['m:dome', -0.5, -0.42, 0.28], ['m:antennes', 0.5, -0.42, 0.28]] },
    aqueduc: { n: 'Château d’eau et réseau', p: [['w:chateau', 0, 0, 0.5], ['w:pompage', -0.48, 0.3, 0.32], ['w:potab', 0.48, -0.3, 0.34], ['w:reservoir', 0.42, 0.42, 0.3], ['n:immeuble', -0.42, -0.45]] },
    residentiel: { c: 'n:immeuble', r: ['n:immeuble', 'n:maison', 'n:immeuble', 'n:immeuble', 'n:maison', 'n:immeuble'] },
    gouvernement: { c: 'p:palais', r: ['-', 'p:hotel', 'n:immeuble', 'p:jardin', 'n:gratteciel', null], d: 'drapeaux' },
    diplomatique: { c: 'n:gratteciel', r: ['n:immeuble', null, 'n:immeuble', null, 'n:immeuble', null], d: 'mats' },
    canal: { rues: 'acces', d: 'canal', v: QUAIS, p: [['n:immeuble', -0.45, -0.45], ['m:usine', 0.45, -0.45, 0.3], ['n:immeuble', 0.45, 0.45]] },
    barrage: { n: 'Barrage hydroélectrique', p: [['e:barrage', 0, 0, 0.72]] },
    reserve: { d: 'foret', p: [] },
    parc: { d: 'aquapark', p: [['n:immeuble', -0.55, -0.5]] },
  },
});

CHARGEES.add('moderne');
