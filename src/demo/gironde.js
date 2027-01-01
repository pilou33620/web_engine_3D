// ─────────────────────────────────────────────────────────────
//  La démo de la carte de la Gironde (gironde.html) : ses villes en quartiers, ses lieux, ses vignes et ses pins (src/gironde/carte.js).
//  ?lieu=Arcachon : le lieu de départ ; ?qualite=basse|moyenne|haute|ultra.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { creerVille } from '../engine/Ville.js';
import { setSaison } from '../engine/Epoques.js';
import { carteGironde, villesGironde } from '../gironde/carte.js';
import { installerModeles } from '../modeles/index.js';

const P = new URLSearchParams(location.search), nav = document.querySelector('nav'), calque = document.getElementById('noms'), NATURE = 0.4; // (des arbres à l'échelle des immeubles)
const g = carteGironde(), e = window.hexa = creerVille(document.getElementById('app'), g, { quality: P.get('qualite') || (matchMedia('(pointer: coarse)').matches ? 'basse' : 'moyenne'), graine: 'gironde', reglages: { dof: false } });
e.terrain.brown = 0; e.ambiance.speed = 0; e.ambiance.setHour(13); e.vegetation.scale = NATURE; e.quartiersVie.vueCarte = false; e.rig.maxDist = 120;
const centres = []; installerModeles(e, centres, { graine: 'gironde', nature: NATURE });
const lieux = villesGironde(e, g), bordeaux = lieux.find(l => l.nom === 'Bordeaux').cell;
centres.push({ nom: 'Bordeaux', cell: bordeaux }); bordeaux.building.rot = 0; e.rivers.portes.add(bordeaux.i); // (son vrai plan : le nord en haut, la Garonne dessinée dedans)
e.rivers.build(g.chains); e.vegetation.populate(g, 'gironde'); e.modeles.recommencer();
e.add({ update() { const f = e.scene.fog, k = Math.max(1, e.rig.dist / 75); f.near *= 1.8 * k; f.far *= 1.8 * k; } }); // (la carte se regarde d'un seul coup d'œil : moins de voile)

const viser = (l) => (l ? e.rig.focus(l.cell.x, l.cell.z, l.pop ? 20 : 11, l.cell.h) : e.rig.focus((g.cells[0].x + g.cells.at(-1).x) / 2, g.cells.at(-1).z / 2, e.rig.maxDist));
const choix = (nom, l, val, faire) => { const s = nav.appendChild(document.createElement('select')); s.setAttribute('aria-label', nom); l.forEach(([k, t]) => s.add(new Option(t, k, false, k === val))); s.onchange = () => faire(s.value); return s; };
const ou = choix('Aller à un lieu', [['', 'Toute la Gironde'], ...lieux.map(l => [l.nom, l.nom]).sort((a, b) => a[0].localeCompare(b[0], 'fr'))], P.get('lieu') || '', (n) => viser(lieux.find(l => l.nom === n)));
choix('Heure', [[7, 'Matin'], [13, 'Jour'], [19, 'Soir'], [23, 'Nuit']], 13, (h) => e.ambiance.setHour(+h));
choix('Saison', [[0, 'Hiver'], [1, 'Printemps'], [2, 'Été'], [3, 'Automne']], 2, (s) => setSaison(e, +s));
viser(lieux.find(l => l.nom === ou.value));

// les noms : un nom qui en couvrirait un autre se cache, les plus grandes villes d'abord
const V = new THREE.Vector3(); for (const l of lieux) { l.el = calque.appendChild(document.createElement('span')); l.el.textContent = l.nom; }
const rang = [...lieux].sort((a, b) => b.pop - a.pop);
e.add({ update() {
  const L = calque.clientWidth, H = calque.clientHeight, pris = [];
  for (const l of rang) {
    V.set(l.cell.x, Math.max(l.cell.h, 0) + 1.2, l.cell.z).project(e.camera); const x = (V.x + 1) / 2 * L, y = (1 - V.y) / 2 * H, w = l.nom.length * 7 + 16;
    const vu = V.z < 1 && x > -w && x < L + w && y > 0 && y < H && !pris.some(p => Math.abs(p[0] - x) < (p[2] + w) / 2 && Math.abs(p[1] - y) < 23);
    l.el.hidden = !vu; if (vu) { pris.push([x, y, w]); l.el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`; }
  }
} });
