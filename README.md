# web_engine_3D


Moteur universel en HTML / JS / CSS (Three.js embarqué) pour des jeux sur carte hexagonale :
piliers hexagonaux à flancs blancs, brume, ambiances jour/nuit, 12 météos (pluie, orage, grêle, tempête, neige, blizzard, gel, sable, canicule…), arc-en-ciel, aurores, crues.

## Lancer
- Ouvrir `index.html` via un petit serveur local (ex. `python3 -m http.server`) — le fichier `js/hexa.js` est déjà construit.
- Reconstruire après modification : `npm install` puis `npm run build`.

## Structure
```
index.html, css/style.css     interface de la démo
src/engine/                   le moteur (réutilisable)
  Engine.js      noyau : rendu, boucle, événements, systèmes, qualité auto
  CameraRig.js   caméra maquette (souris, tactile, clavier)
  hex.js         maths hexagonales, grille, A*
  noise.js       hasard et bruit à graine
  MapGen.js      générateur de cartes (île, archipel, continent)
  biomes.js      couleurs des biomes
  Terrain.js     piliers, eau, lave
  Vegetation.js  arbres et décor instanciés (vent, neige)
  models.js      modèles low-poly procéduraux (bâtiments, véhicules)
  Buildings.js   catalogue, bâtiments instanciés, routes, rails, lignes HT, ponts
  Ambiance.js    ambiances lumineuses + cycle jour/nuit
  Weather.js     12 météos + ombres de nuages, flaques, crue, glace, arc-en-ciel, aurores
  Particles.js   fumées, vapeur, braises, flammes
  Clouds.js      nappes de brume et cumulus
  Vehicles.js    trains, camionnettes, cargos, voiliers, montgolfières
  Labels.js      bulles « +10 ⚡ »
  BuildTool.js   construire, routes, terrain, arbres, démolir, annuler
  PostFX.js      occlusion ambiante (GTAO), rayons de soleil, halo, étalonnage, voile, grain
  FogOfWar.js    brouillard de guerre (zones inexplorées délavées)
  Lights.js      halos de lumière au sol la nuit
  Horizon.js     îles et villes lointaines dans la brume
  Ambient.js     oiseaux, pollen, lucioles
  Volcano.js     lave animée, coulées, lueur, panache, braises, éruptions
  shared.js      effets communs des matériaux (sols texturés, feuillage peint, brouillard de vallée…)
  Populate.js    peuplement automatique de la démo
  Epoques.js     époques passées (Gaule, Rome, 1700, 1750, 1789, 1816) : modèles de web_engine convertis au rendu du moteur
src/anciens/                  modèles de web_engine/lib/rendu, copiés tels quels (modeles.js, antiques.js, toon.js) ; scene.js et modernes.js n'y sont que des remplaçants
tests/epoques.mjs             ouvre la démo à chaque époque dans Chromium (npm test)
src/demo/main.js              assemblage + interface
```

## Utiliser le moteur dans un nouveau jeu
```js
import { Engine, generateMap, Terrain, Vegetation, Ambiance, Weather, Buildings } from './src/engine/index.js';
const e = new Engine(document.getElementById('app'), { quality: 'haute' });
e.weather = e.add(new Weather(e));
e.ambiance = e.add(new Ambiance(e));
e.terrain = e.add(new Terrain(e));
e.vegetation = new Vegetation(e);
e.buildings = e.add(new Buildings(e));
e.grid = generateMap({ seed: 'mon-jeu', radius: 30, shape: 'ile' });
e.terrain.build(e.grid);
e.vegetation.populate(e.grid);
e.buildings.add(e.grid.cells[100], 'eolienne');
e.on('tap', ({ x, y }) => console.log(e.pickCell(x, y)));
e.start();
```
Un nouveau bâtiment = une fonction dans `MODELS` (models.js) + une ligne dans `CATALOG` (Buildings.js).

## Époques
La démo propose sept époques (panneau « Carte », ou `index.html?epoque=empire`) : `gaulois`, `romain`, `ancien` (1700), `lumieres` (1750),
`empire` (1789), `industrie` (1816) et `moderne` (les bâtiments du moteur). Les époques modernes de web_engine (1900 → 2035) ne sont pas reprises.

- **Bâtiments :** les 71 bâtiments de 1700 à 1816 (dans le style de chaque époque), leur armée, et les 40 modèles de l'Antiquité (bâtiments et armées).
- **Rendu :** celui du moteur. Facettes plates, neige, brouillard, fenêtres allumées la nuit, fumées, ailes du moulin, drapeaux, personnages et bêtes animés.
- **Dans un jeu :** `e.buildings.add(cell, 'empire_cathedrale')` ; `typesDe('empire')` liste les types d'une époque ; `populateEpoque(e, rng, 'empire')` pose une capitale.
- **Mettre à jour les modèles :** `npm run anciens` recopie les trois fichiers depuis `../web_engine/lib/rendu`, puis `npm run build` et `npm test`.
