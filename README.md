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
  Anciens.js     monde vivant des époques passées : remparts, fort assiégé, flottes, agents, tours de défense, événements
src/anciens/                  modules de web_engine/lib/rendu copiés tels quels, et leurs remplaçants (voir « Époques »)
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

- **Bâtiments (`Epoques.js`) :** les 71 bâtiments de 1700 à 1816 dans le style de chaque époque, leur version incendiée, leur armée, les quatre agents,
  et les 40 modèles de l'Antiquité ; les tours, pièges et ennemis du tower defense de chaque ère. Ils sont instanciés comme les bâtiments du moteur.
- **Vie :** artisans, passants, charrettes et bêtes de chaque bâtiment, ailes du moulin, drapeaux, fumées, barrière de la douane qui s'ouvre, phare qui éclaire la nuit.
- **Monde vivant (`Anciens.js`) :** remparts de la capitale (porte sur chaque route), fort assiégé et son camp, flottes en mer, espion, agents,
  tours qui tirent sur une colonne d'ennemis. Ce sont les modules de web_engine eux-mêmes qui tournent sur la grille du moteur (mêmes hexagones), avec ses matériaux.
- **Vie des quartiers (`quartiers.js` de web_engine, entier) :** près du regard (caméra à moins de 30), maisons, tavernes, boulangeries, écoles, marché et mairie
  s'animent : jour de marché, promeneurs, linge, jardinières, fenêtres et lanternes le soir, allumeur de réverbères. Elle suit les bâtiments posés ou démolis.
- **Marine (panneau « Carte ») :** bataille navale phase par phase, abordage d'un marchand par le corsaire, départ d'une flotte vers l'horizon ; les étiquettes
  de web_engine (effectifs, effets) sont affichées.
- **web_engine 2.35 (branche `claude/jolly-franklin-sm7v6k`, pas encore sur son `main`) :** douze régiments en tenue propre au catalogue
  (Garde à pied et à cheval, Highlanders, janissaires, cipayes, guerriers des Bois, uhlans, hussards ailés, cosaques, sipahis, cavaliers
  des Plaines, fuséens) ; plantations à trois niveaux (la variante du bâtiment) ; les douze scènes de mission d'agent, réussies ou
  manquées (`e.anciens.mission(type, reussite)`, panneau « Carte ») ; l'interception d'un cabotage en chaloupes (`e.anciens.marine('interception')`).
  Le plateau de campagne de web_engine (rubans d'eau, mares, arbres ajourés) n'est pas repris : ce moteur a son propre terrain.
- **Antiquité :** web_engine n'a ni remparts, ni fort, ni flotte, ni agent pour cette période. On y montre ceux de 1700 au plus bas niveau
  (palissade, redoute de terre, corvettes), pour voir ; à remplacer quand web_engine en aura d'antiques.
  La vie des quartiers y est aussi celle de 1700 (promeneurs, jour de marché, veilleur, torches le soir), posée sur les maisons, tavernes,
  marchés et places antiques (`ANTIQUE` dans `Anciens.js`) ; sans fenêtres ni linge, ces modèles n'ayant pas de relevés.
- **Saisons et événements (panneau « Carte ») :** la saison change champs, vignes et arbres des bâtiments ; incendie, sacre, fête, révolte, épidémie se jouent sur la capitale.
  « Incendier » dans la fiche d'un bâtiment le remplace par sa ruine.
- **Rendu :** celui du moteur partout (facettes plates, neige, brume, nuit, fenêtres allumées), sans contours.
- **Dans un jeu :** `e.buildings.add(cell, 'empire_cathedrale')` ; `typesDe('empire')` liste les types d'une époque ; `populateEpoque(e, rng, 'empire')` pose une capitale
  et, si `e.anciens = e.add(new Anciens(e))` existe, son monde vivant ; `e.anciens.evenement('incendie', cell)` ; `setSaison(e, 0)`.

### Les fichiers de `src/anciens/`
- **Copiés tels quels de `web_engine/lib/rendu` (`npm run anciens` les recopie) :** `modeles`, `antiques`, `remparts`, `forts`, `sieges`, `guerre_commun`, `marine`,
  `modernes`, `crises`, `agents`, `defense`, `animations`, `chantiers`, `espions`, `chroniques`, `quartiers`, `etiquettes`, et `toon0` (le `toon.js` d'origine).
- **Écrits ici, pour remplacer ceux de web_engine :** `scene` (la grille du moteur vue comme les cases de web_engine), `plateau` (son terrain), `toon` (ses matériaux),
  `vie` (ses particules, sa météo, son heure), `monde` (les bâtiments posés), `brouillard`, `nuit`, `eau`, `traces` (presque vides).
- Après une mise à jour : `npm run anciens`, `npm run build`, `npm test`.

## Catalogue moderne de web_engine (`Modernes.js`)
Tout ce que web_engine a pour l'époque moderne et que ce moteur n'avait pas, converti à son rendu (les dix époques modernes et le tower
defense ne sont pas repris : tout est disponible à l'époque « Moderne ») :

- **Production :** usine électrique au charbon, centrales au charbon (petite et grande), au fioul, turbine à gaz, centrale au gaz,
  nucléaire, biomasse, fusion, usine au fil de l'eau et barrage (en travers d'une rivière, tournés vers l'aval), éolien en mer (posé sur l'eau).
  **Stockage :** batteries.
- **Réseau :** poste de transformation, interconnexion ; les lignes ont quatre tensions (15 kV sur poteaux de bois, 63, 225 et 400 kV en
  treillis, à l'échelle de leur tension : `power.add(cases, kv)`), avec les pylônes de web_engine.
- **Eau** (11 installations) et **déchets** (9), **hôpital**, **zone industrielle**, **ferme d'élevage** ; chacun avec ses pièces mobiles,
  ses fumées et, pour les quartiers, ses fenêtres la nuit.
- **Chantiers** (`Chantiers`) : un bâtiment posé à la main est d'abord un chantier de web_engine (échafaudage, ouvriers, grue jaune, ou chèvre
  de levage aux époques passées) pendant 4 s, puis il sort de terre. Réglages : « Chantiers à la construction ».
- **Crises** (`Crises`, panneau « Carte ») : accident (panache noir), lâcher de barrage (l'eau tombe de la crête vers l'aval), panne générale
  (fenêtres, liserés des parcelles et des routes, lampadaires, lanternes et halos au sol s'éteignent par vagues puis se rallument), grève,
  manifestation antinucléaire.
- **Voies électrifiées :** poteaux, potences et fil de contact sur les voies ferrées de l'époque moderne.
- Ce que le moteur avait déjà n'est pas doublé : solaire, éolienne, réacteur compact, quartiers d'habitation, ferme céréalière.

## Rivières (`MapGen.js`, `Rivieres.js`)
La carte trace deux à quatre rivières, des hauteurs vers la mer ou un marais, sans jamais remonter (chaque case sait d'où vient l'eau,
`riverIn`, et où elle va, `riverOut`). Elles sont dessinées en ruban d'eau bordé de sable, courbé dans chaque case, avec une cascade et de
l'écume là où elles tombent d'une case à une plus basse. Routes et voies ferrées les franchissent sur un petit pont de pierre. Rien ne se
bâtit sur une rivière, sauf le barrage et l'usine au fil de l'eau (règle `riviere`). Aux époques passées aussi.
- **Ponts bombés :** le tablier, la chaussée ou la voie montent et redescendent sur le pont ; voitures et trains les suivent.
- **Routes le long du lit :** là où une route et la rivière passent ensemble d'une case à l'autre, la route roule sur une rive et l'eau
  est décalée sur l'autre, sans pont (`longe`, `decalage` dans `Rivieres.js`, repris par les routes et les voitures).
- **Hiver :** l'eau gèle avec celle de la carte (pâle, mate, cascades figées, plus d'écume).

## Liaisons entre cases voisines (`Liaisons.js`)
Des cases voisines de même famille, de même époque et à la même hauteur sont raccordées en un seul ensemble, à toutes les époques.
Familles : **ville** (habitat, commerce, services, artisanat, bâtiments antiques), **champ** (fermes, champs, vignes, vergers, plantations),
**industrie**, **solaire**. Les effets s'ajoutent avec la taille du groupe :

- **2 cases et plus :** le sol est raccordé le long de chaque arête commune (rue avec sa ligne médiane, terre labourée et ses sillons, dalle).
- **3 cases et plus :** une placette à chaque angle commun à trois cases (arbre, meule, cuve, caisses, transformateur) et une bordure autour
  du groupe (trottoir, haie, clôture), ouverte du côté des routes.
- **6 cases et plus :** réverbères ou lanternes le long des rues (allumés la nuit), puits, épouvantails.

`familleDe(type)` donne la famille d'un type ; `lien: 'champ'` (ou `null` pour ne rien raccorder) dans le catalogue la fixe. Le tout tient en deux maillages,
refaits quand un bâtiment est posé ou retiré. `populateEpoque` regroupe les exploitations agricoles en un terroir pour que leurs champs se touchent.

## Audit des superpositions (`tests/audit.mjs`)
Sur plusieurs cartes (graines et formes) et à chaque époque, vérifie que rien n'est posé là où il ne faut pas : bâtiment sur une route,
une voie ou dans l'eau ; arbres sur une chaussée ou un ouvrage ; pylône sur une route, une voie ou un bâtiment traversé ; tour, agents,
fort ou camp de siège sur un bâtiment ; flotte ou balise à terre ; cargo sur la terre ou sous un pont ; voilier qui passe sur la terre ;
voie ferrée qui longe une route ; pont qui arrive sur un bâtiment. `node tests/audit.mjs [graines] [époques] [forme]`.

## Performances
- **Bâtiments en lots (`Buildings.js`, classe `Lot`) :** tous les corps et toutes les pièces animées partagent un seul objet par matériau (`THREE.BatchedMesh`),
  donc un appel de dessin par passe (couleur, ombres, occlusion) au lieu d'un par modèle et par pièce. Ce qui sort de la vue n'est pas dessiné. L'image est la même.
- **Mesurer :** `node tests/perf.mjs` donne, en qualité Ultra, les appels de dessin, les triangles et le temps de calcul par image.
  Avant / après les lots : Empire 2 325 → 385 appels, Gaule 756 → 212, moderne 516 → 282.
