# web_engine_3D


Moteur universel en HTML / JS / CSS (Three.js embarqué) pour des jeux sur carte hexagonale :
piliers hexagonaux à flancs blancs, brume, ambiances jour/nuit, 12 météos (pluie, orage, grêle, tempête, neige, blizzard, gel, sable, canicule…), arc-en-ciel, aurores, crues.

## Lancer
- Ouvrir `index.html` via un petit serveur local (ex. `python3 -m http.server`) — le fichier `js/hexa.js` est déjà construit.
- Reconstruire après modification : `npm install` puis `npm run build`.
- Maisons : cinq variantes modernes mêlées par défaut (villa, cube, patio, duplex, monopente) ; une seule variante ou l'ancien style par `index.html?maisons=villa` (ou `cube`, `patio`, `duplex`, `pente`, `classique`), dans un jeu `e.buildings.setHouseStyle('classique')`. Immeubles : cinq variantes tirées bloc par bloc.
- Carte de test peu montagneuse : forme « Plaine » du panneau « Carte », ou `index.html?forme=plaine` (`generateMap({ shape: 'plaine' })`).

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
  Terrain.js     piliers, eau (brune dans les rivières, lacs et anses : `terrain.brown`, 0 pour une eau claire partout), lave
  Vegetation.js  arbres et décor instanciés (vent, neige) : feuillus, pins, palmiers hauts et nains, fougères, hautes herbes blondes, nénuphars en fleur…
  models.js      modèles low-poly procéduraux (bâtiments, véhicules)
  Buildings.js   catalogue, bâtiments instanciés, routes, rails, lignes HT, ponts
  Ambiance.js    ambiances lumineuses + cycle jour/nuit
  Weather.js     12 météos + ombres de nuages, flaques, crue, glace, arc-en-ciel, aurores
  Particles.js   fumées, vapeur, braises, flammes
  Clouds.js      nappes de brume et cumulus
  Vehicles.js    trains, camionnettes, cargos, voiliers, montgolfières
  Labels.js      bulles « +10 ⚡ »
  BuildTool.js   construire, routes, terrain, arbres, démolir, annuler
  PostFX.js      occlusion ambiante (GTAO), flou de maquette (`e.post.dofEnabled`, `e.post.dofAmount`), rayons de soleil, halo, étalonnage (ombres violettes), voile, grain
  FogOfWar.js    brouillard de guerre (zones inexplorées délavées)
  Lights.js      halos de lumière au sol la nuit
  Horizon.js     îles et villes lointaines dans la brume
  Ambient.js     oiseaux, pollen, lucioles
  Volcano.js     lave animée, coulées, lueur, panache, braises, éruptions
  shared.js      effets communs des matériaux (sols texturés, feuillage peint, brouillard de vallée…)
  Populate.js    peuplement automatique de la démo
  Empire.js      les bâtiments des six époques passées redessinés pour ce moteur (variantes, détails, animations) : 71 de 1700 à 1816, dans le style de chaque époque, 12 gaulois, 13 romains ; ils remplacent ceux de web_engine
  Epoques.js     époques passées (Gaule, Rome, 1700, 1750, 1789, 1816) : modèles de web_engine convertis au rendu du moteur
  Anciens.js     monde vivant des époques passées : remparts, fort assiégé, flottes, agents, tours de défense, événements
src/anciens/                  modules de web_engine/lib/rendu copiés tels quels, et leurs remplaçants (voir « Époques »)
tests/epoques.mjs             ouvre la démo à chaque époque dans Chromium (npm test)
tests/jeux.mjs, jeux.html     la bibliothèque des jeux (lib/) sur une carte au format de web_engine
src/demo/main.js              assemblage + interface
src/rendu/                    la couche des jeux : l'interface de web_engine sur ce moteur (voir « Les jeux »)
lib/                          la bibliothèque des jeux, assemblée par `npm run lib` (outils/lib.mjs) : rendu/, engine/, three/
outils/jeu/                   maj-graphismes.sh et graphismes.yml, modèles pour les jeux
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
- **Dans un jeu :** `e.buildings.add(cell, 'empire_cathedrale')`, ou aux couleurs d'un royaume `e.buildings.add(cell, teinter(e, 'empire_cathedrale', '#c0392b'))` ; `typesDe('empire')` liste les types d'une époque ; `populateEpoque(e, rng, 'empire')` pose une capitale
  et, si `e.anciens = e.add(new Anciens(e))` existe, son monde vivant ; `e.anciens.evenement('incendie', cell)` ; `setSaison(e, 0)`.

### Les fichiers de `src/anciens/`
- **Copiés tels quels de `web_engine/lib/rendu` (`npm run anciens` les recopie) :** `modeles`, `antiques`, `remparts`, `forts`, `sieges`, `guerre_commun`, `marine`,
  `agents`, `defense`, `animations`, `chantiers`, `espions`, `chroniques`, `quartiers`, `etiquettes`, `faune` (oiseaux migrateurs, bancs de poissons), `eau` (vagues des côtes, sillages),
  `toon0` (le `toon.js` d'origine) et `vie0` (le `vie.js` d'origine : passants, voyageurs et charrettes des routes, troupeaux et bergers, barques des rivières,
  faune des lisières, travaux des champs, foule des villes, fenêtres la nuit).
- **Écrits ici, pour remplacer ceux de web_engine :** `scene` (la grille du moteur vue comme les cases de web_engine), `plateau` (son terrain ; la carte d'un jeu au format de web_engine si on la donne,
  `nouvelleCarte(carte)`, le parcellaire des champs cultivés, `majChamps`,
  les rivières en courbes, `majRivieres`, les routes avec leurs ponts et leurs arbres d'alignement, `majRoutes`), `toon` (ses matériaux),
  `vie` (`vie0` avec ses particules, sa météo, son heure), `modernes` (l'assembleur, sans les bâtiments modernes), `monde` (les bâtiments posés), `brouillard`, `nuit`, `traces` (presque vides).
- Après une mise à jour : `npm run anciens`, `npm run build`, `npm test`.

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

## Les jeux (`src/rendu/`, `lib/`)
web_royaumes et web_power dessinent avec ce moteur. Ils parlaient à l'ancienne bibliothèque web_engine par ses modules
(`graphismes/rendu/scene.js`, `plateau.js`, `monde.js`, `modernes.js`, `meteo.js`…) : `src/rendu/` garde ces noms et ces fonctions,
mais les branche sur ce moteur. Un jeu n'a donc presque rien à changer.

- **Réécrits sur le moteur :** `scene.js` (l'objet `Engine` sur le canevas `#carte` de la page, sa caméra et ses gestes vus par l'objet `cam`
  de web_engine, `surTap`, `surClicDroit`, `solA`, qualité `leger` / `normal` / `riche` → `basse` / `moyenne` / `haute` ; `moteur` donne
  l'objet `Engine`), `plateau.js` (la carte du jeu au format de web_engine devient une grille du moteur : piliers, eau, végétation,
  neige, gel et sécheresse du moteur ; restent dessinés à la façon de web_engine les rivières, les bras de mer, le parcellaire,
  les gisements, les pics des montagnes, les liserés et les surbrillances), `meteo.js` (les temps du jeu → les douze météos du
  moteur, le cycle du jour → l'heure de `Ambiance`), `brouillard.js` (le brouillard de guerre du moteur, avec les terres connues
  à demi voilées), `toon.js` (les matériaux du moteur à la place de l'ombrage toon et des contours).
- **Copiés tels quels de web_engine 2.34 (`npm run rendu` les recopie) :** tout le reste (bâtiments anciens et modernes, armées,
  vie, quartiers, routes, marine, sièges, forts, espions, agents, crises, boue, nuit, faune, eau, étiquettes…) et `toon0.js`.
- **Ce que le moteur a gagné pour eux :**
  - `new Engine(parent, { canvas })` : un canevas déjà dans la page, dont la taille est suivie ; l'événement `rightclick` (clic droit bref) ;
  - `rectGrid(l, h)` (hex.js) : la grille rectangulaire des cartes de jeu (la cellule i est la case i), non centrée sur l'origine
    (`grid.cx`, `grid.cz` : eau, brouillard de guerre, nuages, horizon et bornes de la caméra s'y règlent) ;
  - `Rivers` : rivières en rubans courbes sur leur berge, eau qui coule vers l'aval, cascades, teintes de crue, de pollution et de gel
    (`build(chaînes)`, `setTint`, `points()`, `falls`) ;
  - les saisons : `terrain.setSeason(s)` (prairies jaunies l'hiver, vert tendre au printemps, rousses à l'automne) et
    `vegetation.setSeason(s)` (feuillus nus l'hiver, arbres en fleurs au printemps, feuillages roux à l'automne, fleurs fanées) ;
  - le gel des seuls lacs : `cell.lake`, et `terrain.waterUniforms.uSeaIce` (part de la glace hors des lacs, 1 par défaut) ;
  - le biome `swamp` (prairie humide, roseaux, massettes : un marais constructible) ;
  - `lights.setExtra([{ x, y, z, r, c, k }])` : les halos de nuit des bâtiments d'un jeu ;
  - `weather.strike(x, z, y)` (la foudre sur un point), `vegetation.scale`.
- **Ce qui n'y est pas, faute de jeu qui le demande :** lacs en altitude, décor clairsemé et cases simplifiées de la vue lointaine
  (`hexagonesSimples`, `decor: false` sont acceptés sans effet).
- **Test :** `node tests/jeux.mjs` ouvre `tests/jeux.html` (la bibliothèque `lib/` sur une carte au format de web_engine) dans Chromium.
- **Mettre à jour un jeu :** modifier `src/`, `npm run lib`, commiter `lib/`, puis `outils/maj-graphismes.sh` dans le jeu
  (modèle dans `outils/jeu/`) ; la CI du jeu vérifie que son dossier `graphismes/` est le `lib/` du commit noté dans `VERSION.json`.
