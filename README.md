# web_engine_3D


Moteur universel en HTML / JS / CSS (Three.js embarqué) pour des jeux sur carte hexagonale :
piliers hexagonaux à flancs blancs, brume, ambiances jour/nuit, 12 météos (pluie, orage, grêle, tempête, neige, blizzard, gel, sable, canicule…), arc-en-ciel, aurores, crues.

## Lancer
- Ouvrir `index.html` via un petit serveur local (ex. `python3 -m http.server`) — le fichier `js/hexa.js` est déjà construit.
- Reconstruire après modification : `npm install` puis `npm run build` (`js/hexa.js` et `js/quartiers.js`).
- Maquette des quartiers à la Civilization VI de chaque époque : `quartiers.html`.
- Carte des époques : `carte_epoques.html` (`?vue=`, `?qualite=`), après `npm install` — l’île du film de démarrage, une petite ville par époque (Gaule, Rome, XVIIIe, 1789, 1816, moderne), vivante : deux trains, les convois de chaque époque, l’armée moderne et sa base aux trois niveaux, une flotte, à suivre à la caméra ; et les armes choisies pour chaque époque (`src/engine/Armes.js`), chacune animée sur son terrain à ses trois niveaux (un à trois fanions), jusqu’aux robots et au char à canon électromagnétique (onglet « Armes »). Dans le jeu, les modernes et les robots se recrutent (`UNITES` de `src/ville/militaire.js`, dessinées par `ModelesMilitaires.js` : niveau 1 à 3 selon les améliorations acquises) ; celles des époques passées animent les camps (`d:arme_…` dans `Quartiers.js`).
- Maquette de la ville (une proposition pour les voies, pas encore celles des jeux) : `voies.html` (`?vue=`, `?qualite=`), après `npm install` — l'île de Bordeaux avec avenues et tram au milieu, boucle de train, gare, ponts, ronds-points, passages à niveau, rue pavée entre deux quartiers.
- Le film de démarrage de Cités de l'archipel, tourné dans cette maquette : `src/demo/film.js` et `node outils/film.mjs <sortie.mp4>` (Chrome, `npm i --no-save playwright mp4-muxer`).
- Les modèles des quartiers modernes et de la nature sur l'archipel : `modeles.html` (`?ville=Lille`, `?qualite=`), après `npm install`.
- Carte de l'ancienne Aquitaine en hexagones (cases de 8 km) : `carteAquitaine()` de `src/aquitaine/carte.js`, refaite d'après la géographie de web_conquete par `node outils/aquitaine.mjs <web_conquete>/game/data/geo_v2.json`.
- Carte de la Gironde en hexagones (cases de 3 km) : `gironde.html` (`?lieu=Arcachon`, `?qualite=`) — océan, estuaire, bassin d'Arcachon, fleuves, pins, vignobles, 52 villes en quartiers et quelques lieux ; `carteGironde()`, `caseGironde()` et `villesGironde()` de `src/gironde/carte.js`, données de web_power recopiées par `node outils/gironde.mjs <web_power>/js/02b-gironde.js`.
- Carte de la France entière en hexagones (cases de 15 km : côtes, Corse, lacs, estuaires, 35 fleuves de Natural Earth sans zigzag jusqu'à la mer, relief en mètres écrit à la main, régions : Landes, Sologne, Beauce, bocage, vignobles, Camargue…, frontières) : `carteFrance()` de `src/france/carte.js`, refaite par `node outils/france.mjs <web_conquete> <dossier natural-earth>` (ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe, ne_10m_lakes, v5.1.2).
- Maquette de web_conquete : `conquete.html` (sur la carte de France : Paris, Bruxelles, Lyon, Bordeaux ; décor selon le pays : vignes, blé et moulins, bocage, forêts, montagnes) — villes en quartiers façon Rome II (rues raccordées d'un quartier à l'autre, chemin de fer et train à vapeur en 1816) (centre-ville, emplacements débloqués par la population : bourg 2, ville 4, grande ville 6, capitale 8), affichage mixte (une case par ville de loin, les quartiers de près), remparts selon la taille, liserés des camps, chantiers, pillage, réparation, décor isolé (moulins, fermes, mines), époques 1700 à 1816 (`?an=1789`, `?ville=2`, `?carte`). Quartier « fort » (`Quartiers.js`) : redoute palissadée au niveau 1, citadelle bastionnée aux niveaux 2 et 3.
- Maquette des batailles et sièges de web_conquete : `bataille.html` (`?mode=siege`, `?an=1789`) — régiments de ligne, cavalerie, artillerie et état-major en figurines sur une carte de bataille en hexagones (moins de figurines avec les pertes, déroute) ; on choisit un régiment français (vert : marcher, rouge : attaquer), « Tour suivant » ou « Auto » fait jouer le reste ; salves et fumée, boulets en cloche, charges, gués et pont. Siège : ville de quartiers dans ses remparts, parallèles qui avancent, batteries qui battent le mur, brèche (`Anciens.remparts(T, f, enceinte, breches)`), assaut.
- Couche de web_conquete : `src/conquete/` (scène, plateau, modèles, vie, quartiers, marine… branchés sur l'Engine du jeu : `brancher(moteur)`), regroupée par le jeu (`outils/maj-graphismes.sh`) ; voir `src/conquete/LISEZMOI.md`.
- Maquette du mode militaire de Cités de l'archipel : `militaire.html` (`?qualite=basse`, `?mois=4` secondes par mois) — une scène qui se déroule seule, en boucle, sur la carte de l'archipel avec les règles et le rendu du jeu (`src/ville/militaire.js` → `vueMilitaire` → `e.militaire`) : Lyon bâtit sa base, recrute, pose ses défenses (cercles de portée) ; Marseille lui déclare la guerre, refuse la paix, tente le blocus de son port, débarque et occupe des quartiers (🚩) ; des pirates attaquent Nice ; Lyon capitule et paie un tribut. Légende et frise des étapes, pause, étape suivante, recommencer ; le scénario seul (sans rendu) : `src/demo/militaire_scenario.js`.
- Galerie du mode militaire : `galerie_militaire.html` (`?i=` numéro du modèle) — chaque modèle de `src/engine/ModelesMilitaires.js` seul sur un socle, qui tourne et s'anime : unités, menaces, défenses (sites de missiles, niveaux 1 à 3 et robotisées), bâtiments de la base, décors ; couleur du camp et améliorations au choix.
- Carte de test « France en archipel » : choix « France en archipel » du panneau « Carte » (ou `index.html?carte=archipel`, `archipel.html`) — douze îles-villes et leurs fleuves (`src/archipel/carte.js`) ; chaque ville y est faite de quartiers (`poserQuartiers` de `Populate.js`, dans l'ordre de `PLAN_VILLE`) : le centre-ville sur sa case, puis 4 à 6 quartiers accolés selon la population, 11 à Paris, dont un port sur la côte la plus proche (jusqu'à 3 cases au-delà de la ville ; l'enceinte des époques passées ne ferme pas le côté de la mer, enclôt le port et ses abords, et compte le fleuve à moitié : terre pour l'enceinte, qui le franchit par une porte d'eau, eau pour le port, sans mur entre le quai et le fleuve). Même interface que la démo (ambiance, météo, réglages, i/s), en lecture seule : ni construction ni routes. Le panneau « Carte » y garde l'époque et la saison : chaque ville est rebâtie avec les quartiers de l'époque (chemins de terre, ponts de bois), avec le monde vivant du moteur : Paris capitale (remparts, fort assiégé et ses batteries, trois flottes, agents, tours de défense), une enceinte autour de chaque ville, un fort à la porte des grandes, une escadre devant les villes côtières.
- Maisons : cinq variantes modernes mêlées par défaut (villa, cube, patio, duplex, monopente) ; une seule variante ou l'ancien style par `index.html?maisons=villa` (ou `cube`, `patio`, `duplex`, `pente`, `classique`), dans un jeu `e.buildings.setHouseStyle('classique')`. Immeubles : cinq variantes tirées bloc par bloc.
- Carte de test peu montagneuse : forme « Plaine » du panneau « Carte », ou `index.html?forme=plaine` (`generateMap({ shape: 'plaine' })`).

## Structure
```
index.html, css/style.css     interface de la démo
src/engine/                   le moteur (réutilisable)
  Engine.js      noyau : rendu, boucle, événements, systèmes, qualité, résolution qui baisse seule si le jeu rame (réglage `auto`)
  CameraRig.js   caméra maquette (souris, tactile, clavier)
  hex.js         maths hexagonales, grille, A*
  noise.js       hasard et bruit à graine
  MapGen.js      générateur de cartes (île, archipel, continent)
  biomes.js      couleurs des biomes
  Terrain.js     piliers, eau (brune dans les rivières, lacs et anses : `terrain.brown`, 0 pour une eau claire partout), lave
  Vegetation.js  arbres et décor instanciés (vent, neige) : feuillus, pins, palmiers hauts et nains, fougères, hautes herbes blondes, nénuphars en fleur…
  models.js      modèles low-poly procéduraux (bâtiments, véhicules)
  Buildings.js   catalogue, bâtiments instanciés, routes, rails, lignes HT, ponts
  Ambiance.js    ambiances lumineuses + cycle jour/nuit, éclairage d'environnement (ciel de l'heure cuit en PMREM), ombres cadrées sur la vue
  Ombres.js      la carte d'ombres en deux couches : le décor fixe, gardé, et ce qui bouge, redessiné par-dessus
  Weather.js     12 météos + ombres de nuages, flaques, crue, glace, arc-en-ciel, aurores
  Particles.js   fumées, vapeur, braises, flammes
  Pollution.js   pollution d'un jeu de gestion : brume, eau sale, sol terne, vent des fumées
  Clouds.js      nappes de brume et cumulus (en volume au niveau de ciel 2)
  Vehicles.js    trains, camionnettes, cargos, voiliers, montgolfières
  Labels.js      bulles « +10 ⚡ »
  BuildTool.js   construire, routes, terrain, arbres, démolir, annuler
  PostFX.js      occlusion ambiante (GTAO), arêtes en espace écran, flou de maquette (`e.post.dofEnabled`, `e.post.dofAmount`), rayons de soleil, halo, étalonnage (ombres violettes), voile, grain
  Diagnostic.js  panneau de mesure (touche I) : images/s, appels, triangles, temps CPU et GPU par passe et par système ; `new Diagnostic(engine)` (2e argument : une autre touche, ou `null`)
  FogOfWar.js    brouillard de guerre (zones inexplorées délavées)
  Lights.js      halos de lumière au sol la nuit
  Horizon.js     îles et villes lointaines dans la brume
  Ambient.js     oiseaux, pollen, lucioles
  Volcano.js     lave animée, coulées, lueur, panache, braises, éruptions
  shared.js      effets communs des matériaux (sols texturés, motifs sans UV des bâtiments et du bitume — option `tex` —, feuillage peint, brouillard de vallée…)
  Populate.js    peuplement automatique de la démo
  Empire.js      les bâtiments des six époques passées redessinés pour ce moteur (variantes, détails, animations) : 71 de 1700 à 1816, dans le style de chaque époque, 12 gaulois, 13 romains ; ils remplacent ceux de web_engine
  Epoques.js     époques passées (Gaule, Rome, 1700, 1750, 1789, 1816) : le catalogue des bâtiments, armées, agents et défenses d'Empire.js, et la capitale de la démo
  Anciens.js     monde vivant des époques passées, dessiné et animé par ce moteur : remparts, fort assiégé, flottes, agents, tours de défense, événements
  InstallationsEnergie.js, InstallationsEau.js   les installations et quartiers modernes des jeux (énergie, réseau, eau, déchets, chantier)
  Maquette.js    monte un modèle en groupe autonome (pièces animées, fenêtres la nuit) hors du catalogue instancié
  Ville.js       la scène prête à l'emploi d'un city builder (creerVille) et l'API des quartiers (e.ville)
src/modeles/                  les modèles des quartiers modernes et de la nature (facultatif, voir « Modèles des quartiers »)
src/archipel/fleuves.js       les fleuves et la mer de l'archipel dans ses centres-villes
src/ville/                    la simulation de ville, sans rendu (voir « Simulation de ville ») : règles, économie, saisons, IA
tests/ville/                  ses tests sous Node (npm test) : spécialités, simulation, gestion, environnement
tests/epoques.mjs             ouvre la démo à chaque époque dans Chromium (npm test)
tests/contenu.mjs             les trois réglages quartiers / bâtiments / tous (npm test)
tests/scene.mjs               creerVille et l'API des quartiers (npm test)
tests/modeles.mjs             les modèles des quartiers, leurs raccords, l'eau dans les villes (npm test)
tests/vie.mjs                 la vie des quartiers : événements, états, bonus, banlieue, voitures (npm test)
tests/pollution.mjs, pollution.html  le banc d'essai de la pollution (captures avant / après)
tests/jeux.mjs, jeux.html     la bibliothèque des jeux (lib/) sur une carte au format de web_engine
src/demo/main.js              assemblage + interface
src/rendu/                    la couche des jeux : l'interface de web_engine sur ce moteur (voir « Les jeux »)
lib/                          la bibliothèque des jeux, assemblée par `npm run lib` (outils/lib.mjs) : rendu/, engine/ (tout le moteur), archipel/ (carte France en archipel, `ILES`), ville/ (simulation de ville), three/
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

### Une ville prête à l'emploi (`Ville.js`)
`creerVille(el, grille, options)` monte en une ligne la scène de Cités de l'archipel (météo, ambiance, terrain, fleuves, végétation,
quartiers, routes, rails et trams, véhicules, liaisons, vie des quartiers, pollution, ferries, catastrophes, nuages, horizon…) sur la
grille donnée et démarre le moteur. `options` : celles de `new Engine` (`quality`, `reglages`, `contenu` — `'quartiers'` par défaut),
plus `graine` (le décor). Puis `e.ville` pose les quartiers sans connaître le catalogue (`moderne_q_<id>`, combinaisons de spécialités, `ETATS`) :

| Méthode | Effet |
|---|---|
| `poser(cell, base, { etat = 'niveau1', specialites = [], animer = true })` | pose (ou remplace) le quartier `base` (`'residentiel'`, `'port'`… de `QUARTIERS`) ; déjà là, change seulement son état. Une spécialité sans dessin donne le quartier de base, un quartier sans dessin un champ. Rend le bâtiment |
| `retirer(cell)` | retire le quartier ; la nature repousse (sauf sous une route) |
| `quartier(cell)` | `{ base, specialites, etat }` ou `null` |
| `niveau(cell, n)`, `etat(cell, etat)` | niveau 1 à 3 ; état `'niveau1'`…`'niveau3'`, `'chantier'`, `'ruine'`, `'friche'` |
| `ajouterSpecialite(cell, id)`, `retirerSpecialite(cell, id)` | change le modèle (deux spécialités au plus sont dessinées) |
| `evenement(type, cell, { delai, duree, ou })` | `'match'` (et `'victoire'`, le défilé ; `{ couleur, gagne, heures }`), `'marche'`, `'cortege'`, `'lancement'`, les fêtes `'fete'`, `'noel'`, `'carnaval'`, `'musique'` et l'hôpital de campagne `'epidemie'` (sans case : le premier quartier qui convient ; `ou` : l'id d'un autre quartier que le sien, `'cortege'` au `'centre'`) |
| `route(cell, oui = true)` | pose ou retire une route (case défrichée, ou rendue à la nature) |
| `campagne([{ c, t, n }])` | la campagne habitée (`Campagne.js`) : `c` l'indice de la case, `t` `'hameau'` ou `'moulin'`, `n` maisons ; les chemins bordés de haies vont seuls à la ville, et une case bâtie les fait partir |
| `refaire()` | refait tout de suite le feuillage et les routes changés (sinon fait à l'image suivante) |
| `rng` | le hasard des arbres qui repoussent (`makeRng`), à remplacer par celui du jeu |

```js
import { creerVille, generateMap } from './lib/engine/index.js';
const e = creerVille(document.getElementById('app'), generateMap({ seed: 'mon-jeu', radius: 20 }), { quality: 'haute' });
const c = e.grid.cells.find(c => c.h > 0.1 && c.h < 0.5);
e.ville.poser(c, 'residentiel');               // niveau 1, il « pousse »
e.ville.niveau(c, 3); e.ville.ajouterSpecialite(c, 'ecole');
e.ville.etat(c, 'ruine'); e.ville.retirer(c);
```
Test : `tests/scene.mjs` (npm test).

### Quartiers modernes des jeux de gestion
En plus des 19 quartiers à la Civilization VI, l'époque moderne a 13 quartiers pour les city builders (web_cites) : `centrale` (thermique), `eolien`, `solaire`, `nucleaire`, `dechets` (incinération, tri, déchèterie, compost), `dessalement` (côte), `epuration`, `hopital`, `securite` (police et pompiers), `tourisme` (station balnéaire, côte), `vignoble` (rangs de vigne et chai), `electronique`, `chimie` — au catalogue `moderne_q_<id>`, avec leurs niveaux, chantiers, ruines et friches, et leur icône dans la vue « carte ».

### Modèles des quartiers (`src/modeles/`)
`installerModeles(e, villes, options)` (`src/modeles/index.js`, dans un jeu `graphismes/modeles/index.js`), après `creerVille`, redessine les quartiers
modernes et la nature de près. Un jeu qui ne l'importe pas garde les dessins de `Quartiers.js` et n'en charge rien.
- **Qui dessine quoi :** `choix.js`, modèle par modèle : le moteur, le modèle, ou la fusion des deux (`fusion.js`). Un quartier du moteur remplacé reste sur
  sa case (rues, voitures, simulation), son dessin est escamoté. Chantier, ruine, friche et époques passées : toujours le moteur.
- **Modèles :** `quartiers/` (spécialités, niveaux, treize centres-villes ; `catalogue.js`) et `arbres/` (forêts, plantes, roches). `villes` : `[{ nom, cell, x, z, rad, R }]`,
  par exemple `ILES` ; le centre d'une ville prend le modèle de son nom (`centre_ville_lille`…), sinon le centre-ville du moteur.
- **Routes :** chaque côté relié à une route, un quartier ou une ruelle reçoit son bout de chaussée (`raccords.js`), les autres non ; voitures et trams font le
  tour des bâtiments, les trains entrent dans la gare par ses quais (`voies.js`). Au-delà d'une marche de 0,05 entre deux cases, le moteur ne relie rien.
- **Mer :** `cell.mer = true` : le terrain dessine la case comme de l'eau, le modèle apporte sol et quais (plages, villes portuaires) ; le reste du moteur la voit en terre.
- **Archipel :** `tracerEaux(grille)` avant `creerVille` (fleuves déviés à travers les villes, marches adoucies à 0,044), `raccorderEaux(e)` après (`src/archipel/fleuves.js`).
- **Les gens :** `gens.js` : dans chaque quartier, à moins de 15 de la caméra, des habitants marchent, travaillent, portent, jouent, nagent… selon le métier du quartier (`METIERS`), son niveau, l'heure et la pluie ; ils vont là où le dessin laisse de la place (`solDe`). Deux appels de dessin en tout.
- **Prise du moteur :** `e.modeles` (`modeleDe`, `rotation`, `retoucher`, `parRue`, `parGare`), lu par `Buildings.js` ; absent, rien ne change.
- **Quartiers des réseaux** (`services.js`, pour web_power) : `e.ville.poser(case, id, { etat: 'niveau1' à 'niveau3', specialites })` avec, en plus de `solaire`, `eolien`, `thermique`, `nucleaire`, `fusion`
  et `barrage` : `fil`, `tac`, `gaz`, `biomasse`, `smr`, `batterie`, `offshore` (case `mer`), `poste`, `frontiere` ; `source`, `forage`, `forageP`, `prise`, `potab`, `chateau`, `reservoir`, `pompage`, `lagunage`, `step`, `dessal` ;
  `garage`, `quai`, `decharge`, `decheterie`, `compost`, `tri`, `incin`, `dangereux`, `metha`. Jusqu'à deux spécialités (`ANNEXES`), une annexe chacune : `filtres`, `lownox`, `desodo`, `sechage`, `casiers`, `biogaz`, `fumees`,
  `secours`, `ferme`, `batteries`, `atelier`, `panneaux`. `fil` et `barrage` laissent entrer la rivière (`e.rivers.portes.add(case)`, puis `e.rivers.build`). Test : `tests/services.mjs`.
- **Une autre carte sur la même grille :** changer les cases, refaire terrain, rivières et végétation, puis `e.modeles.recommencer()` ; `e.modeles.apercu(type, niveau)` donne le dessin d'un quartier avant sa pose. `e.modeles.voiler(case, k)` assombrit un quartier (0 à 1 ; une vue par réseau) et `case.building.calme = true` arrête ses fumées (une centrale à l'arrêt). L'option `nature` d'`installerModeles` (1 par défaut) réduit arbres et champs sauvages, pour un jeu où les bâtiments comptent plus que la forêt ; la donner aussi à `e.vegetation.scale` (les arbres vus de loin). Pylônes et postes seuls, pour des lignes tracées par le jeu : `pylone` et `poste` de `engine/Lignes.js`.
- **Pour tous les jeux :** à l'époque moderne, le liseré des quartiers est un trottoir gris neutre (plus de couleur par quartier), et leurs rues ont la couleur des routes.

### Quartiers denses (`STYLE.quartiers = 'dense'`)
Un mode facultatif pour les quartiers **modernes** (et leurs spécialités), désactivé par défaut (`STYLE.quartiers = 'normal'`) :
```js
import { STYLE } from './engine/models.js';
STYLE.quartiers = 'dense'; // avant de poser les quartiers (sinon : e.buildings.resetModels())
```
- **Des chaussées** à la place des rues en étoile, partout où le mode normal en a : du carrefour au milieu des côtés **reliés** de la case
  (une route voisine, ou un quartier traversable voisin, de plain-pied ; `Buildings.liensDe`, un modèle par variante et par côtés reliés,
  refait quand une route ou un quartier voisin est posé ou enlevé : évènements `roads` et `buildings`). Ailleurs, des îlots ; sans aucun
  voisin relié, une petite place plantée au milieu. Même largeur que les routes (`2 * demiLargeurRoute()`, Buildings.js), même asphalte, mêmes liserés et tirets (chemin nu en `STYLE.roads =
  'terre'`). Elles sortent au milieu des côtés, là où arrivent les routes voisines (aussi en style `'bords'`), et les voitures de la carte les
  suivent (`m.rues`, `Vehicles.rueVers` ; `CATALOG[...].traverse` comme en mode normal). Une place pavée plantée entoure le carrefour,
  l'avenue (côtés 0 et 3) a ses lampadaires. Les quartiers sans rues en étoile gardent une avenue piétonne et une place à fontaine.
- Les îlots remplissent les coins entre les chaussées : d'abord des rangs le long des chaussées, façades sur la rue, moins profonds vers le
  carrefour, puis des rangs parallèles aux bords (marge libre d'environ 0,1 le long du bord pour les routes qui le longent). Aucun lot ne
  touche une chaussée ni un autre lot. Un bâtiment de la couronne ou d'une spécialité qui mordrait sur une chaussée glisse au milieu de son
  coin, et rapetisse s'il n'y tient pas (`degager`, d'après son emprise réelle). Les rues `v` (quais du canal, promenades) restent des
  allées piétonnes.
- **Selon le niveau :** niveau 1, un rang le long de chaque chaussée et deux le long des bords, quelques jardins ; niveau 2, un rang de plus ; niveau 3,
  rangs pleins et plus hauts.
- **Une silhouette par genre** (`GENRE` → `FACADES` dans Quartiers.js) : immeubles à balcons de couleur, maisons de ville et toits verts (résidentiel),
  tours de verre à couronnes (centre-ville), galeries à stores, verrières et enseignes (commerce), halles à sheds, silos et cheminées qui fument
  (industrie), facultés de brique à coupoles (campus, spatioport), postes à transformateurs, cuves, batteries et pylônes (énergie), pavillons
  blancs à croix rouge et hélisurfaces (santé), toits rouges des pompiers et bleus de la police (sécurité), halles de tri, bennes et tas (déchets),
  bassins et réservoirs (eau), pavillons pointus, hôtels à piscine et parasols (loisirs), dépôts cintrés et parkings à étages (transports),
  entrepôts et conteneurs (port), casernements et hangars (camp), bâtiments à colonnade (gouvernement, culte, théâtre, diplomatie).
  Le barrage et la réserve n'en ont pas (un seul grand sujet).
- Les bâtiments de la couronne et les spécialités restent à leur place (les modèles en miniature un peu plus gros) ; les jardins (`null`),
  `n:immeuble` et `n:maison` de la couronne laissent la place aux îlots, les parkings aussi. Chantier, ruine et friche, animations, fumées et
  événements marchent comme avant. Même nombre de matériaux, et un peu moins de triangles que le mode normal (les chaussées prennent de la place).
- **Essayer :** `specialites.html?dense&niveau=1` (niveau 1 à 3 ; 4 à 6 : chantier, ruine, friche), `quartiers.html?dense` ;
  `node tests/denses.mjs` (sans navigateur : tous les quartiers modernes et leurs spécialités, six états, triangles comparés au mode normal, six rues au milieu des côtés),
  `node tests/specialites.mjs tout <dossier> non dense [niveau]` (rendu dans Chromium).

### Routes le long des bords (`e.roads.setStyle('bords')`)
Un dessin facultatif des routes, désactivé par défaut (`'centre'` : chaussée du centre de la case vers le milieu des côtés). La logique ne
change pas (une route reste une case `c.road`, reliée à ses voisines par `routeLiee`) ; seul le dessin change :
```js
e.roads.setStyle('bords'); // redessine tout de suite ; 'centre' pour revenir au dessin par défaut
```
- L'axe de la chaussée suit le contour intérieur de l'hexagone (virages arrondis aux angles), bordé de trottoirs clairs, tirets discrets au
  milieu : le réseau dessine les lignes entre les cases. Entre deux cases de route, la chaussée franchit le côté commun près d'un de ses
  angles, dans le prolongement des deux contours ; vers un quartier ou un pont (case de route sur un fleuve, restée droite), au milieu du côté,
  là où sortent leurs rues. Deux chaussées qui longent le même côté se touchent : leurs trottoirs font un terre-plein sur la ligne entre les cases.
- La chaussée fait le tour par les côtés reliés en laissant ouvert le plus grand écart (de préférence le long d'une autre case de route) ;
  carrefour équilibré (branches à 120° ou plus serrées) : un rond-point autour de la case ; impasse : une raquette ; case seule : une boucle.
- Ponts, neige, saisons, lampadaires et halos la nuit, chemins de terre (`STYLE.roads = 'terre'`) marchent comme avant ; voitures
  (`Roads.versBord`), banlieues et ruelles de `Liaisons.js` suivent le tracé (`e.roads.traces`). Géométrie fusionnée, moins de triangles
  que le dessin par défaut.
- **Une seule largeur de voie** (les deux styles, tous les modes) : `demiLargeurRoute()` (Buildings.js ; `LARGEUR_ROUTE = { herbe: 0.025,
  autre: 0.025 }`) est la demi-largeur de la chaussée, de l'axe au bord : 5 cm de chaussée, la taille des rues des quartiers, bordée de
  `BORDURE_ROUTE` (0,008 : trottoir ou liseré), tirets fins. Routes, anneau des ronds-points, chaussée du pont suspendu (`makeBridge`),
  rues des quartiers, ruelles et embranchements de `Liaisons.js` en ont tous le double ; lampadaires à demi-échelle ; les voitures
  (mises à 90 % d'une voie) roulent au milieu de la leur (`demiLargeurRoute() / 2` à droite de l'axe).
- **Banlieues** (`Liaisons.banlieues`) : pavillons en rang le long des voies, façade sur la rue, jardin devant, allée, haie ou arbre au
  fond, jamais sur la chaussée ni le trottoir ; au milieu d'un rond-point du style 'bords', un îlot planté (pelouse bordée, arbres,
  massif de fleurs). `e.liaisons.pavillons` : les maisons posées (tests).
- **Essayer :** dans la console de `index.html`, `hexa.roads.setStyle('bords')` ; `node tests/routes.mjs`.

### Avenues (`e.roads.setStyle('avenues')`, ou `creerVille(el, grille, { routes: 'avenues' })`)

La chaussée passe par le milieu des cases (`src/engine/Avenues.js`, d'après la maquette `voies.html`) : une avenue avec le tram au milieu là où une ligne
passe (`e.trams`), une rue plus étroite ailleurs, ronds-points, ponts, rampes, une rue vers chaque quartier voisin. Un train sur les mêmes cases roule de
l'autre côté ; là où il croise une route, un passage à niveau (`e.roads.passages`) arrête voitures et trams. Rien à appeler quand une ligne change : les
routes se redessinent à l'image suivante. Une case élargie par le jeu (`ville.avenue(cell, oui)`, soit `cell.avenue`) devient une avenue sans tram, des arbres
au milieu ; elle se resserre vers une rue simple. `ville.cyclable(cell, oui)` y ajoute une piste cyclable de chaque côté, ses vélos garés et ses cyclistes. `node tests/avenues.mjs`.

Ce que montre une gestion des transports : `e.vehicles.setBus(lignes, regles)` et `e.ferries.set([[iA, iB, { cle, n, v }]])` (n véhicules, vitesse v, `cle` pour les retrouver ; pour les bus, `debut`, de 0 à 1, place le départ sur la ligne, et `modele: 'benne'` en fait des camions-poubelles),
`e.vehicles.camions` (Map case → 1 la nuit seulement, 2 jamais : les camions s'y effacent), `e.relais.set(cases)` (`Relais.js` : un petit silo P+R au bord de la case).
`e.carrefours.set(cases)` (`Carrefours.js` : des feux à chaque entrée du carrefour, où les voitures s'arrêtent en file), `e.avions.set([[iA, iB, { genre, piste }]])` (`Avions.js` : un avion par vol,
qui se pose en B s'il y a une piste), `e.toits.set([[case, 'potager' | 'terrasse']])` (`ToitsVivants.js`, sur les toits plats que trouve `e.modeles.toits(cell)`).
La ville la nuit et la nature : `e.nocturne.set(cases)` (`Nocturne.js` : enseignes, guirlandes et tables autour de la place ; allumées, avec des passants, la nuit seulement),
`e.especes.set([{ espece, c }])` (`Especes.js` : loutre, cigogne, dauphin, aigle ou lynx sur la case c).

### Quartiers, bâtiments seuls, ou les deux (`contenu`)
Le moteur sépare deux familles de constructions : les **quartiers** (`Quartiers.js`, une case = un quartier entier avec ses rues, ses passants, ses animations) et les **bâtiments seuls** (models.js, Empire.js…). Un jeu choisit ce qu'il veut :
```js
new Engine(el, { contenu: 'quartiers' }); // 'quartiers' : quartiers seuls · 'batiments' : bâtiments seuls · 'tous' (par défaut) : les deux
```
- `e.buildings.add` / `canPlace` refusent ce que le réglage exclut ; les unités (troupes, agents) vont partout.
- `genre(type)` rend `'quartier'`, `'batiment'` ou `'unite'` ; `accepte(contenu, type)` dit si un type est permis ; `CONTENUS` donne les trois réglages et leurs noms.
- `typesDe(epoque, contenu)` ne liste que les types permis ; `populateEpoque`, `populateDemo` et `villesArchipel` peuplent selon `e.contenu` (avec « tous », les quartiers au cœur, les bâtiments seuls en lisière et à l'écart).
- **Autour des quartiers :** une route qui touche un quartier y entre (ses rues sortent au milieu de chaque bord, `quartierVoisin`) ; les bouts d'avenue en impasse qui ne mènent à aucun quartier sont ôtés (`elaguer(grid)`, démo et archipel) ; deux quartiers collés ont leur sol raccordé (plus de bande d'herbe) ; et les cases libres qui les touchent, comme les bords des cases de route, prennent une petite banlieue de maisons miniatures dans le style de l'époque (huttes, pavillons…), le long de ruelles qui rejoignent quartiers et routes : pleine entre deux quartiers, clairsemée vers la campagne (`Liaisons.banlieues`).
- **La vie des quartiers (`QuartiersVie.js`, `e.quartiersVie = e.add(new QuartiersVie(e))`) :**
  - *voitures* : elles entrent dans les quartiers dont les rues sortent par chaque bord et les traversent par leurs rues (du bord au carrefour, puis du carrefour au bord de sortie, dans la voie de droite), à l'échelle des miniatures (`voie(a, b)`, `vehicles.rueVers(case, voisine)`, `m.rues` du modèle) ;
  - *heures de pointe* : passants et véhicules des quartiers nombreux de 7 h à 9 h 30 et de 16 h 30 à 19 h 30, rares la nuit (`buildings.affluence`) ;
  - *jour de marché* : les jours passent avec l'heure de l'ambiance (`quartiersVie.jour`, 0 lundi … 5 samedi : `SAMEDI`) ; chaque samedi à 8 h, le marché s'installe tout seul dans chaque centre-ville pour la matinée (`marcheAuto`, vrai par défaut) ;
  - *événements* : `evenement('match' | 'marche' | 'cortege' | 'lancement' | 'fete' | 'noel' | 'carnaval' | 'musique' | 'epidemie', case?, { delai, duree }?)` (`EVENEMENTS`) : la foule entre au stade puis feu d'artifice, étals et chalands sur la place du centre-ville, cortège à drapeaux à travers la place du gouvernement, décollage de la fusée du spatioport ;
  - *niveaux et états* (`ETATS`, la variante du quartier) : `etat(case, 'niveau1' | 'niveau2' | 'niveau3' | 'chantier' | 'ruine' | 'friche')`, `niveau(case, ±1)`, `batir(case, type, { duree, niveau })` (chantier à grues, puis le quartier). Niveau 1 : un bâtiment sur deux est un jardin, des rues clairsemées ; niveau 2 : plus bas, sans second rang ; niveau 3 (par défaut) : complet. Ruine : calcinée, fumante, sans vie ni lumière ; friche : délavée, envahie de broussailles ;
  - *vue « carte »* : de loin (distance 45 à 75), chaque quartier devient un hexagone de sa couleur avec son icône (`ICONES`, `vueCarte`) ;
  - *croissance* (option) : `quartiersVie.croissance = 20` fait monter chaque quartier d'un niveau toutes les 20 s ; une fonction `(it) => niveau voulu` le lie à une valeur du jeu. Entre deux niveaux, un court chantier (4 s) ;
  - *informations* : `infos(case)` rend nom, époque, niveau, état, secondes de chantier restantes et bonus d'adjacence reçus (`[{ genre, de }]`) ; la démo l'affiche dans une bulle au survol.
- **Raccords et banlieue (`Liaisons.banlieues`) :** entre deux quartiers collés, parc entre quartiers d'habitation, voie ferrée de fret entre l'industrie et le port, mur autour du camp militaire ; la banlieue (des quartiers de niveau 2 ou 3 seulement, plus large au niveau 3) prend des entrepôts près des quartiers de production, des pavillons ailleurs, des jardins ouvriers vers la campagne, et s'allume la nuit (fenêtres, réverbères). Elle suit les saisons (`setSaison`) : arbres colorés à l'automne, jardins ouvriers nus l'hiver, neige sur les toits. Au-delà d'une distance de 150, raccords et banlieue sont masqués (un pixel à peine, environ 5 % des triangles).
- **Trafic de l'archipel :** des voitures sur les routes entre les villes, ou des charrettes, carrosses et attelages aux époques passées (`vehicles.addCars(n, rng, modele)`, modèles `vehicule(époque, k)`).
- **Bonus d'adjacence :** `e.liaisons.bonus = true` affiche ceux des règles par défaut (`BONUS`, à la Civilization : campus près d'une montagne, port à côté du centre-ville…) par un liseré lumineux et un losange de la couleur du bonus (`BONUS_COULEUR`) ; un jeu peut donner sa propre liste `[{ a, b, genre }]`. `bonusAdjacence(grid)` les calcule.
- Dans la démo : panneau Carte (« Événement des quartiers », « Bonus d'adjacence », « Vue carte », « Croissance ») et fiche d'un quartier (Niveau −/+, Rebâtir, Incendier, Abandonner, Réparer, son événement). `node tests/vie.mjs` vérifie le tout.
- La démo : `?contenu=quartiers|batiments|tous` ou le champ « Contenu » du panneau Carte (quartiers par défaut). `node tests/contenu.mjs` vérifie les trois réglages.

## Époques
La démo propose six époques, 1700 et 1750 réunies (panneau « Carte », ou `index.html?epoque=empire`) : `gaulois`, `romain`, `ancien` (1700), `lumieres` (1750),
`empire` (1789), `industrie` (1816) et `moderne` (les bâtiments du moteur). Les époques modernes de web_engine (1900 → 2035) ne sont pas reprises.

- **Bâtiments (`Epoques.js`) :** les 71 bâtiments de 1700 à 1816 dans le style de chaque époque, leur version incendiée, leur armée, les quatre agents,
  et les 40 modèles de l'Antiquité ; les tours, pièges et ennemis du tower defense de chaque ère. Ils sont instanciés comme les bâtiments du moteur.
- **Vie :** artisans, passants, charrettes et bêtes de chaque bâtiment, ailes du moulin, drapeaux, fumées, barrière de la douane qui s'ouvre, phare qui éclaire la nuit.
- **Monde vivant (`Anciens.js`) :** remparts de la capitale selon l'époque (palissade, muraille crénelée, remparts bastionnés ; une porte sur chaque
  route, des sentinelles), fort assiégé (oppidum, castrum ou citadelle) avec ses batteries qui tirent, ses tentes et ses tranchées, trois flottes
  (galères, vaisseaux, frégates, flûtes, corvette corsaire, vapeur en 1816), quatre agents, quatre tours qui tirent sur une colonne d'ennemis.
  Tout est dessiné par ce moteur avec le kit d'`Empire.js` (`KIT`) ; plus aucun module de web_engine n'y tourne.
- **Marine (panneau « Carte ») :** bataille navale (deux lignes, bordées, un navire coulé), abordage d'un marchand par le corsaire, départ d'une flotte
  vers l'horizon, interception en chaloupes (`e.anciens.marine(genre)`).
- **Missions d'agent :** douze scènes, réussies ou manquées (`e.anciens.mission(type, reussite)`, `Anciens.MISSIONS`).
- **Vie des quartiers (`e.anciens.quartier(bâtiments)`) :** promeneurs d'une porte à l'autre, linge tendu entre maisons voisines, jour de marché un
  jour sur deux (étals, chalands, charrette), réverbères (torches dans l'Antiquité) et allumeur qui fait sa tournée à la tombée de la nuit.
- **Étiquettes :** flottes (nom, nombre de navires), fort assiégé, titre des scènes de marine.
- **Saisons et événements (panneau « Carte ») :** la saison change champs, vignes et arbres des bâtiments ; incendie, sacre, fête, révolte, épidémie se jouent sur la capitale.
  « Incendier » dans la fiche d'un bâtiment le remplace par sa ruine.
- **Rendu :** celui du moteur partout (facettes plates, neige, brume, nuit, fenêtres allumées), sans contours.
- **Dans un jeu :** `e.buildings.add(cell, 'empire_cathedrale')`, ou aux couleurs d'un royaume `e.buildings.add(cell, teinter(e, 'empire_cathedrale', '#c0392b'))` ; `typesDe('empire')` liste les types d'une époque ; `populateEpoque(e, rng, 'empire')` pose une capitale
  et, si `e.anciens = e.add(new Anciens(e))` existe, son monde vivant ; `e.anciens.evenement('incendie', cell)` ; `setSaison(e, 0)`.

## Quartiers à la Civilization VI (`Quartiers.js`)
Les quartiers, chacun dans le style de son époque (de la Gaule à l'époque moderne), une case chacun. Un quartier rassemble,
en miniature, des bâtiments déjà dessinés par le moteur (`incruster(m, modèle, x, z, échelle, rot)` : corps, fenêtres, pièces animées, fumées),
sur un sol bordé de la couleur du quartier, avec ce qu'il a en propre (canal à écluse, barrage, piste et avions, stade, bassins et toboggans,
gradins, arcades d'aqueduc, ballons des aérostiers, fusée sur son pas de tir…).
Des rues relient les bâtiments (en étoile autour d'une place, ou d'un bâtiment à l'autre et vers le bord de la case), dans le revêtement
de l'époque (terre, dalles, pavés, chaussée à trottoirs et ligne pointillée), avec torches, lanternes ou réverbères. Tout vit : passants
habillés selon l'époque, charrettes, carrosses, voitures et camions sur les rues, étals les jours de marché, barques devant les ports,
bateau qui passe l'écluse, avion qui roule sur la piste, joueurs au stade, nageurs dans les bassins, manège qui tourne, rondes de soldats,
relève de la garde, cerfs dans les réserves.

- **Époques passées (`QuartiersPasse.js`) :** le même dessin que les quartiers modernes : un grand sujet au milieu, sa rue en anneau, des îlots serrés
  propres à chaque quartier (`ILOTS` : maisons, échoppes, ateliers, hôtels particuliers, tentes, parcelles de culture…), aucun contour, un sol fondu dans
  la carte ; le centre et le fort ont leur muraille, avec une porte à chaque route. Toutes les époques passées de `QUARTIERS`
  ont un genre d'îlots (`g`), canal, barrage et aqueduc compris. 1700 et 1750 partagent un seul « XVIIIe siècle » (`EPOQUES_CHOIX` : les époques à proposer) ; les types
  `ancien_q_…` restent, pour les jeux qui ont les deux dates. `node tests/passe.mjs [époque…]` les vérifie sans navigateur.
- **Villes d'Inde (`QuartiersInde.js`) :** les types `inde_q_<quartier>` (centre, residentiel, commerce, industrie, culte, campus, camp, port, fort, agricole), un style et non une
  époque : toits plats, chhatris et murs de grès dans les îlots de `QuartiersPasse.js`, autour d'un palais, d'une mosquée, d'un temple, d'un bazar, d'un bassin à degrés, d'un fort rouge
  ou d'un parc à éléphants (`DECORS_INDE`). Un jeu choisit le style par ville (`styleDe` dans web_conquete).
- **Façades ternies :** `e.buildings.ternir(case, u)` (u de 0, neuf, à 1, vieux de 40 ans), à toutes les époques ; avec `src/modeles`, `ternir` du même nom pour les quartiers modernes.
- **Villes d'Orient (`QuartiersOrient.js`) :** deux autres styles, mêmes quartiers. `ottoman_q_…` (Istanbul, Balkans, Anatolie) : maisons de bois en surplomb, tuiles, grandes mosquées à coupoles et
  minarets pointus, sérail, bazar couvert, hammams. `maghreb_q_…` (Afrique du Nord, Égypte, Syrie) : terrasses blanches, minarets carrés, souks, casbah, palmiers, dromadaires (`DECORS_ORIENT`).
  Leurs remparts : `KIT.style('inde' | 'ottoman' | 'maghreb')` juste avant `Anciens.remparts(…)`. Leurs soldats : `maillageTroupe({ genres: { inf: 'turban' | 'janissaire', cav: 'turban' } })`.
- **Les quartiers :** centre-ville, campus, site de culte, place du théâtre, zone commerciale, zone industrielle, complexe de divertissement,
  port (côtier), camp militaire, aérodrome, spatioport, aqueduc, quartier résidentiel, place du gouvernement, quartier diplomatique,
  canal, barrage, réserve naturelle, parc aquatique.
- **Selon l'époque :** chaque quartier prend le nom et les bâtiments de son temps (école des druides, bibliothèque romaine, quartier
  universitaire, campus ; nemeton, temples, cathédrale…). Ceux qui n'existent pas encore n'y sont pas : aérodrome à partir de 1789 (parc
  d'aérostation), spatioport à l'époque moderne, canal, barrage et parc aquatique à partir de Rome.
- **Dans un jeu :** `e.buildings.add(cell, 'empire_q_campus')` (`${époque}_q_${quartier}`, catégorie « Quartiers » du catalogue) ;
  `quartiersDe('romain')` liste les types d'une époque ; `QUARTIERS` donne les compositions. La capitale de démo ne les pose pas.
- **Maquette :** `quartiers.html` (une ligne par époque, une colonne par quartier ; étiquettes cliquables, jour / nuit) ; les quartiers y sont reliés par des routes de leur époque (`liaison()`), et une voie ferrée (double voie, deux trains) passe entre la révolution industrielle et l’époque moderne. Gens, véhicules, trains, arbres et lumières y sont à l’échelle des bâtiments en miniature (`MOB`). Des petits bâtiments de remplissage (`maisonnette()`, entrepôts dans les zones industrielles et les camps) bordent les rues en rangées alignées (deux rangées quand il y a la place), aux teintes voisines ; au moderne, ce sont de petits immeubles à toit plat. Les quartiers à moulins à eau (ateliers, manufactures) ont une rivière où se posent les biefs. Pas de bâtiment au milieu : les rues se croisent en un carrefour décalé et le bâtiment principal prend un des six secteurs. Seuls le centre-ville et le résidentiel sont denses (deux rangs) ; ailleurs un rang troué et planté laisse voir le monument, qui garde une place autour de lui. Les décors réservent leur zone (`ZONES`) et on remplit autour ; `v` ajoute des rues (quais du canal), `vert` plante des arbres au lieu de maisons. 1700 : tuiles brunes et colombages ; 1750 : ardoise et rues plantées. Les fumées des miniatures utilisent les particules `*_q`, à leur échelle.
  `node tests/quartiers.mjs [dossier des captures] [vues]` l'ouvre dans Chromium et vérifie que tous les quartiers sont posés.

## Liaisons entre cases voisines (`Liaisons.js`)
Des cases voisines de même famille, de même époque et à la même hauteur sont raccordées en un seul ensemble, à toutes les époques.
Familles : **ville** (habitat, commerce, services, artisanat, bâtiments antiques), **champ** (fermes, champs, vignes, vergers, plantations),
**industrie**, **solaire**. Les effets s'ajoutent avec la taille du groupe :

- **2 cases et plus :** le sol est raccordé le long de chaque arête commune (rue avec sa ligne médiane, terre labourée et ses sillons, dalle).
- **3 cases et plus :** une placette à chaque angle commun à trois cases (arbre, meule, cuve, caisses, transformateur) et une bordure autour
  du groupe (trottoir, haie, clôture), ouverte du côté des routes.
- **6 cases et plus :** réverbères ou lanternes le long des rues (allumés la nuit), puits, épouvantails.

`familleDe(type)` donne la famille d'un type ; `lien: 'champ'` (ou `null` pour ne rien raccorder) dans le catalogue la fixe. Le tout tient en deux maillages,
refaits quand un bâtiment est posé ou retiré. Les quartiers suivent la saison et la météo comme le reste de la carte : leurs arbres feuillus prennent les couleurs de la saison (`SAISON`, `saisonne` et `feuillage` de `shared.js`, lus aussi par les arbres d'`Empire.js` et de `models.js` ; conifères et jardinières restent verts), leurs pales tournent avec le vent, la neige blanchit leurs toits en une vingtaine de secondes, et sous la pluie, la neige ou l'orage les passants ouvrent leur parapluie, ou rabattent leur capuche de laine chez les Gaulois et les Romains (`parapluie` des pièces animées : tous sous une forte pluie, une partie sous la neige) ; la maquette `quartiers.html` a un bouton « météo » et un bouton « saison ». La démo et l'archipel ne posent et ne proposent plus que des quartiers (`populateDemo`, `populateEpoque`, palette de construction) : les bâtiments seuls restent au catalogue pour les jeux, et les quartiers en sont faits.

## Ferries (`Ferries.js`)
Des navettes maritimes entre deux cases côtières, souvent sur deux îles. `e.ferries = e.add(new Ferries(e))`, puis
`e.ferries.set([[iA, iB], …])` (index de cases dans `e.grid.cells`) : un ferry par lien fait l'aller-retour par la mer (plus court
chemin sur les cases d'eau, redressé en lignes droites puis lissé), ralentit et reste 4 s à quai, laisse un sillage. `set` rend le
nombre de ferries posés (un lien sans chemin par la mer est ignoré) ; `vider()` les retire. Sans appel, rien ne change.

## Pôle de transports et famille « mobilite »
Quartier moderne `transports` (🚌) : gare routière à auvent papillon, parc relais. Spécialités (`specialites/mobilite.js`) :
`bus` (dépôt, bus articulés, abribus), `tram` (remisage, voie engazonnée, caténaires), `metro` (station et bouches, puits
d'aération, viaduc et trémie), `velo` (vélostation, libre-service, voie verte). `OUTILS.bus(couleur, L)` : un bus (articulé si L > 0,15).
Quartier moderne `gare` (🚉, non traversable, sans spécialité) : halle hexagonale de verre sur six piliers aux coins, quais en losange ; le milieu
de la case et les six couloirs vers le milieu des côtés restent libres pour `e.rails.add(cells)` (la voie peut arriver de n'importe quel côté) et
le train, qui s'arrête sous la halle ; bâtiment voyageurs, taxis, bus et vélos, arbres (en dense : des îlots bas) dans les coins.

## Pollution (`Pollution.js`)
Ce qu'un jeu de gestion (web_cites) montre de sa pollution, case par case. Rien n'est dessiné ni changé tant que le jeu n'appelle pas l'API.
```js
e.pollution = e.add(new Pollution(e));                     // après Vegetation et Rivers (si le jeu les a)
e.pollution.set([{ i: 120, air: 0.8, eau: 0, sol: 0.4 }]); // i = indice dans e.grid.cells, valeurs 0..1 ; remplace tout (cases absentes : 0)
e.pollution.vent(Math.PI / 2, 0.6);                        // angle en radians : 0 = vers le nord (−z), sens horaire vu du ciel (π/2 = vers l'est +x, π = vers le sud +z) ; force 0..1
e.pollution.vider();                                       // tout à zéro, vent compris
```
- **air :** brume brunâtre en bouffées (billboards, un seul appel de dessin pour la carte) au-dessus de la case, plus dense avec la valeur ; les bouffées naissent, dérivent avec le vent et s'effacent.
- **eau :** surcouche brun-vert avec plaques d'écume sur les cases d'eau (elle suit la crue), et ruban sale sur le tracé des rivières (`Rivers`) ; les cases voisines se fondent l'une dans l'autre.
- **sol :** surcouche terne sur la case et feuillage jauni de la végétation (`Vegetation.rebuild` lit `pollution.salir`, par-dessus la couleur de la saison : `setSeason` la garde).
- **vent :** s'ajoute à celui de la météo pour toutes les fumées de `Particles` (bâtiments, quartiers, installations) et pousse la brume ; force 0 = comportement d'origine.
- Coût : `set()` ne refait les surcouches que si une valeur change d'un vingtième, et la végétation que si le sol change d'un dixième. Banc d'essai : `pollution.html`, `node tests/pollution.mjs [dossier des captures]`.

## Relief en terrasses (archipel)
`carteArchipel({ terrasses: true })` (démo : `index.html?carte=archipel&terrasses`) : les terres de l'archipel en paliers nets, façon maquette.
Désactivé par défaut : sans l'option, la carte est la même qu'avant.
- **Paliers :** les terres constructibles sur trois hauteurs (`PALIERS` = 0,05 / 0,27 / 0,49, pas `PALIER` = 0,22) — rivage bas (plage, ou petite falaise
  sur la mer), intérieur plus haut, collines et plateaux au gré d'un bruit à graine ; la ville haute sur son replat (rayon `R`), le fleuve en contrebas ;
  les massifs montent au-delà par pas de 0,22, avec cascades. Pentes : un palier au plus entre deux terres (une route passe toujours, `routeLiee`),
  deux au pied d'un massif, quatre dans le massif.
- **Règles inchangées :** mêmes cases de terre, d'eau, de côte et de massif, mêmes îles, même terre constructible pour les jeux (0 ≤ h ≤ 0,5).
- **Rendu :** la grille porte `grid.terrasses = true`, et `Terrain` dessine alors les ruptures de niveau des terres en flancs de roche à strates
  (bandes de 0,05 alignées sur toute la carte, plus sombres en descendant), liseré clair et chaud au bord, sol ombré au pied ; une autre carte
  peut l'activer en posant `grid.terrasses = true` avant `terrain.build`. Coût : environ 13 % de triangles de terrain en plus.
- Test : `node tests/terrasses.mjs` (sans navigateur).

## Audit des superpositions (`tests/audit.mjs`)
Sur plusieurs cartes (graines et formes) et à chaque époque, vérifie que rien n'est posé là où il ne faut pas : bâtiment sur une route,
une voie ou dans l'eau ; arbres sur une chaussée ou un ouvrage ; pylône sur une route, une voie ou un bâtiment traversé ; tour, agents,
fort ou camp de siège sur un bâtiment ; flotte ou balise à terre ; cargo sur la terre ou sous un pont ; voilier qui passe sur la terre ;
voie ferrée qui longe une route ; pont qui arrive sur un bâtiment. `node tests/audit.mjs [graines] [époques] [forme]`.

## Performances
- **Végétation en secteurs :** chaque espèce est découpée en maillages instanciés de 32 unités de côté, écartés du champ de vision et du cadre des ombres ; les petites plantes sans ombre restent hors de la passe d'occlusion ambiante. En qualité haute, la démo dessine environ deux fois moins de triangles par image.
- **Végétation de loin :** au-delà de 26 unités (× `vegetation.scale`) d'un secteur, les espèces qui pèsent prennent une forme simple (`lo` : un triangle
  par brin d'herbe, des arbres 2 à 4 fois plus légers) ; de 55 à 85, les petites plantes sans ombre s'éclaircissent une à une puis disparaissent. Démo,
  qualité haute : 1,96 → 0,89 million de triangles de végétation par image à 18 unités, 1,76 → 0,74 à 60.
- **Rives et rivières en secteurs (`Rivers.js`) :** galets, roseaux et touffes par secteurs de 16 unités, clairsemés puis cachés entre 22 et 40 ; l'eau et
  son lit par secteurs de 32 (Paris, de près : 515 000 → 43 000 triangles par image).
- **Un seul miroir pour la mer et les fleuves (eau 2) :** la réflexion plane (`Terrain.renderReflet`) se met à la hauteur du fleuve le plus proche du point visé
  (`Rivers.hauteur`), sinon à celle de la mer ; rivières et fleuves y lisent leur ville, ses fenêtres et ses lampes, sans rendu de plus. Ni sous la glace ni dans la boue.
- **Passes regroupées (`PostFX.js`) :** la scène n'est dessinée qu'une fois ; l'occlusion ambiante, les arêtes, l'anticrénelage
  dans le temps et le flou lisent sa profondeur, d'où `NormalesPass` déduit les normales (un objet transparent qui doit y figurer, comme la mer,
  écrit sa profondeur ; le feuillage s'écarte des arêtes par un alpha négatif, `uFeuillage`) ; flou de
  maquette et rayons de soleil dans la même passe (pas dessinée quand ni l'un ni l'autre n'agit) ; sortie (tonemapping, sRGB) et finition
  dans la même passe (`FinishPass`). Test : `node tests/postfx.mjs`.
- **Flou de maquette :** d'après la profondeur de la passe principale (le haut d'une tour visée reste net), calculé à demi-taille en deux
  couches, derrière et devant le point visé ; le motif tourne d'un pixel à l'autre. `e.post.fx.uniforms.uPoints` : 32, plus pour un film.
- **Ciel 2 (Ultra, Ultra 2K) :** brume de vallée en volume (`BrumePass` : 12 pas à demi-taille jusqu'à la profondeur ; le brouillard des
  matériaux lui cède 60 % de sa force) et 18 cumulus en volume (`Clouds.volumes` : 10 pas, 30 lectures d'une texture 3D de 32³ au plus).
- **Pixels plafonnés :** au plus ceux d'un écran 4K (4 millions sur iOS), suréchantillonnage compris : Ultra 2K sur un écran Retina ne rend
  plus 9 fois les pixels de l'écran.
- **Qualité haute :** anticrénelage ×2 (la résolution ×1,5 lisse déjà les bords) ; ultra garde ×4.
- **Rendu par qualité (`QUALITY` d'`Engine.js`) :** `edges` (arêtes, ultra et haute), `ibl` (éclairage
  d'environnement, sauf en basse, qui garde la lumière d'hémisphère entière), `taps` (échantillons du filtrage des ombres : 16, 5 en basse ;
  fixé au chargement). Les motifs procéduraux des bâtiments, du bitume et de l'herbe sont de toutes les qualités.
- **Réglages (`new Engine(el, { quality, reglages })`, `engine.setReglages`) :** un préréglage de `QUALITY` (basse, moyenne, haute, ultra,
  ultra2k) et des surcharges clé par clé ; `engine.q` est le résultat. En plus des clés ci-dessus : `ssaa` (1, 1,5 ou 2 : le canevas est
  rendu à ssaa × sa taille et réduit par le navigateur), `textures` (0, 1024, 2048), `details`, `eau`, `ciel` (0, 1, 2), `fpsMax` (0 libre,
  30, 60). `setReglages({…})` change en cours de partie les clés de `EN_DIRECT` (dpr, ssaa, fpsMax, ombres, msaa, bloom, ao, rays, dof,
  edges, taa, auto) ; les autres ne valent qu'au chargement. Test : `node tests/reglages.mjs`.
- **Résolution qui s'adapte (`auto`, activé dans tous les préréglages ; `reglages: { auto: false }` pour la figer) :** sous les trois quarts de
  60 i/s (ou de `fpsMax`) pendant 4 s, le rendu passe à 0,8 puis 0,6 fois sa taille ; il remonte après 15 s fluides, et de moins en moins
  souvent si la remontée échoue. Une baisse qui n'accélère rien (le processeur peine) est annulée. Un pic isolé, un onglet caché ou le
  chargement ne comptent pas ; un navigateur piloté (`navigator.webdriver` : tests, captures) et le film ne changent jamais de résolution.
  `engine.cadence.echelle` : l'échelle du moment.
- **Ombres en deux couches (`Ombres.js`) :** le cadre de l'ombre a une marge et ne suit la caméra que par bonds ; le décor fixe n'y est
  redessiné que s'il a changé, ce qui bouge l'est toutes les 5 images par-dessus. Rien à déclarer : tout ce qui porte ombre est relu (matrice,
  géométrie, instances, visibilité). Seule exception : une forme animée par son shader doit avoir un `customDepthMaterial`, qui la classe
  avec ce qui bouge. Paris, qualité haute, à 60 : 4 600 000 → 1 830 000 triangles par image en déplacement ; caméra immobile, la pire image
  passe de 4 760 000 à 1 270 000.
- **Démarrage :** `start()` monte la scène, compile ses programmes en parallèle sans figer la page (`precompiler`), puis lance la boucle.
- **Bâtiments en lots (`Buildings.js`, classe `Lot`) :** tous les corps et toutes les pièces animées partagent un seul objet par matériau (`THREE.BatchedMesh`),
  donc un appel de dessin par passe (couleur, ombres, occlusion) au lieu d'un par modèle et par pièce. Ce qui sort de la vue n'est pas dessiné. L'image est la même.
- **Mesurer :** `node tests/perf.mjs` donne, en qualité Ultra, les appels de dessin, les triangles et le temps de calcul par image.
  Avant / après les lots : Empire 2 325 → 385 appels, Gaule 756 → 212, moderne 516 → 282.

## Simulation de ville (`src/ville/`)
Les règles et la simulation d'un city builder à quartiers, sans rendu (elles tournent sous Node) ; leurs valeurs sont le **catalogue par
défaut**, celui de Cités de l'archipel (web_game/web_cites). Un jeu les importe de sa copie de la bibliothèque : `graphismes/ville/…`.
- `donnees.js` : le catalogue — `RES`, `DEMANDE`, `VOISINAGE`, `SENSIBILITE`, `NATURE_EFFACE`, `TYPES` (quartiers de base, `niveaux`, coûts,
  emplois…), `CATEGORIES`, `ROUTE`, `ARRETS`, `FAMILLES`, `TECHS`, `BONUS_ILE`, `PROFILS`, `PROFIL_DE`, `OBJECTIFS`, `TRESOR_DEPART`, `FAILLITE`, `regler` ;
- `specialites.js` : `specialitesDe(base)`, `specialite(base, id)`, `nouvelleSpecialite(base, id, def)` — la liste des spécialités est celle du
  moteur : chacune y est déclarée **une seule fois, règles et dessin ensemble** (`src/engine/specialites/<famille>.js`, mode d'emploi :
  `src/engine/specialites/LISEZMOI.md`) ;
- `simulation.js` : `creerMonde`, `calculer`, `moisIle`, `avancer` (et `moisParEtapes`, le même mois en morceaux, à étaler sur plusieurs images), `sauver` / `charger`, les actions (`construire`, `ameliorer`, `specialiser`…),
  l'IA, le commerce, les ferries, les trains ; il réexporte ce que le jeu appelle de `gestion.js` (budget, emprunts, `saison`, `soleil`,
  `lumiere`, effets de la météo, événements, `normaliser`, `DIFFICULTES`) et d'`environnement.js` (air, eau, sols : `ENV`, `REJETS`, `CO2`,
  `SOL`) ; `catastrophes.js` : éruption, raz-de-marée, crue, séisme, tornade ; `secours.js` (équipes, évacuation,
  exercice, entraide, carte des risques) et `feux.js` (feux de forêt) ; à l'image : `e.secours.helico(de, vers)`, `.sirene(cases)`, `.foret(feux, brulees)`,
  `e.vehicles.secours(case, { g: { position } }, { rentre: true })` et `.fuir(de, vers)` ;
- `merveilles.js` : les merveilles (une par île, en quatre étapes ; les uniques en course). En ajouter une : une ligne dans `MERVEILLES`, une
  autre dans `JEU` (`src/modeles/merveilles_jeu.js` : le dessin de `merveilles.js`, coupé à la hauteur de l'étape) ; 11 dessins attendent. L'emplacement de chacune
  (rivière, eau, montagne, centre) : les champs de `MERVEILLES`. Un viaduc (`viaduc`, et `pont` au catalogue) relie les routes des deux rives.
- `bords.js` : `rogner(grid, marge)`, avant `carteDepuisGrille`, retire la mer du bord à plus de `marge` cases des terres ; `charger` convertit seul une partie d'avant (`renumeroter`). `compteQuartier(m, ile, q)` : ce qu'un quartier produit, consomme, rapporte et coûte vraiment ce mois-ci, et ce qui l'écarte de son maximum.
- L'archipel vivant (option `vie`) : `climat.js` (le CO₂ de toutes les îles réchauffe l'archipel : `degres`, `bilanClimat`), `conseil.js` (une règle commune votée chaque
  année : `REGLES`, `avis`, `voterRegle`, `convaincre`), `choix.js` (cartes à 2 ou 3 réponses et leurs suites : `CHOIX`, `choisir`, `suitesDe` ; une carte de plus : une entrée dans
  `CHOIX`), `nuit.js` (`ouvrirNuit`, `fermerNuit`, `nuitEn`), `faune.js` (`ESPECES`, `suiviFaune`, `animauxVus`) et `etudiants.js` (`raisonsEtudiants`) ; `node tests/ville/archipel.test.mjs`.
- **Modifier ou compléter le catalogue**, une fois, avant `creerMonde` (les modules sont partagés : le changement vaut pour toute la page) :
  les objets et tableaux exportés se changent directement, les nombres seuls par `regler`, et une spécialité s'ajoute par `nouvelleSpecialite`
  (la fonction `specialite` du moteur, à appeler avant de créer le moteur pour qu'elle soit dessinée) :
  ```js
  import { TYPES, TECHS, regler } from './graphismes/ville/donnees.js';
  import { specialite, nouvelleSpecialite } from './graphismes/ville/specialites.js';
  import { DIFFICULTES } from './graphismes/ville/gestion.js';
  TYPES.industrie.cout = 3000;                                   // un chiffre
  TECHS.push({ id: 'forage', nom: 'Forage profond', cout: 90, desc: 'Des usines plus lourdes.' }); // une technologie
  specialite('industrie', 'chimie').entretien = 70;              // les chiffres d'une spécialité
  nouvelleSpecialite('industrie', 'acierie', {                    // une spécialité : règles et dessin
    nom: 'Aciérie', icone: '🔩', cout: 4000, entretien: 60, tech: 'forage', plus: 'Beaucoup de biens 📦.', moins: 'Pollue loin.',
    effets: { emplois: 500, prod: { biens: 12 } }, voisinage: { pollution: [3, 2] }, profils: ['industrie'],
    r: ['m:usine', 'e:industriel', 'm:usine'],
  });
  regler({ TRESOR_DEPART: 40000 }); DIFFICULTES.normal.tresor = 40000; // le trésor de départ (IA, puis joueur)
  ```
  Un nouveau type de quartier (`TYPES.mine = { nom, cat, genre, cout, entretien, … }`, voir le commentaire de `TYPES`) a ses règles tout de
  suite ; son dessin `moderne_q_<type>` doit exister dans `QUARTIERS` (Quartiers.js), ou le jeu le dessine lui-même. Une partie sauvegardée
  ne garde que les identifiants : changer des chiffres ne l'abîme pas, retirer un type ou une spécialité qu'elle utilise, si.
- **Tests :** `node tests/ville/specialites.mjs [famille]` (format des règles de chaque spécialité), `simulation.test.mjs`, `gestion.test.mjs`,
  `environnement.test.mjs` (dans `npm test`).

## Les jeux (`src/rendu/`, `lib/`)
web_royaumes et web_power dessinent avec ce moteur. Ils parlaient à l'ancienne bibliothèque web_engine par ses modules
(`graphismes/rendu/scene.js`, `plateau.js`, `monde.js`, `modernes.js`, `meteo.js`…) : `src/rendu/` garde ces noms et ces fonctions,
mais les branche sur ce moteur. Un jeu n'a donc presque rien à changer.

- **Réécrits sur le moteur :** `scene.js` (l'objet `Engine` sur le canevas `#carte` de la page, sa caméra et ses gestes vus par l'objet `cam`
  de web_engine, `surTap`, `surClicDroit`, `solA`, qualité `leger` / `normal` / `riche` → `basse` / `moyenne` / `haute` ; `moteur` donne
  l'objet `Engine`), `plateau.js` (la carte du jeu au format de web_engine devient une grille du moteur : piliers, eau, végétation,
  neige, gel et sécheresse du moteur ; rivières, bras de mer, parcellaire, gisements et chaussées sont dessinés à la manière du moteur ;
  les gisements, les pics des montagnes, les liserés et les surbrillances), `meteo.js` (les temps du jeu → les douze météos du
  moteur, le cycle du jour → l'heure de `Ambiance`), `brouillard.js` (le brouillard de guerre du moteur, avec les terres connues
  à demi voilées), `toon.js` (les matériaux du moteur à la place de l'ombrage toon et des contours).
- **Relais vers les modèles du moteur (`Empire.js`), sans changer les appels des jeux :**
  - `modeles.js` : `maillageBatiment` de la Gaule à 1816, `maillageArmee`, `maillageGarde`, `maillageTroupe` (composée selon ses armes, elle marque
    le pas quand `userData.avance` est vrai), `fantassin` et `canon` (les soldats et les pièces que sièges, marine et bivouacs dessinent un à un) ;
  - `quartiers_moteur.js` : les bâtiments de clé `q_<id>` (`q_centre`, `q_residentiel`, `q_port`…) sont posés par le système de bâtiments
    du moteur (`Buildings`), avec toute sa vie : pièces animées, fumées, fenêtres la nuit, passants et voitures aux heures de pointe, rues
    raccordées entre quartiers voisins (`Liaisons`), chantier, niveau (améliorations, ou rang de la ville pour le centre), ruine (pillé),
    marché du samedi, cortège, vue « carte » au dézoom (`QuartiersVie`) ; le trafic d'époque (`Vehicles`) roule sur les routes du jeu
    et à travers les quartiers. `q_port` compte comme un port pour la marine et les bateaux. (`maillageBatiment` dessine encore un
    quartier seul pour une vitrine.)
  - `agents.js` : `maillageAgent` (galons de niveau, marche, agent caché translucide), `sceneMission` (les douze scènes du monde vivant) ;
  - `antiques.js` : `ANT`, tous les bâtiments, armées et camps gaulois et romains ;
  - `quartiers.js` : `majQuartiers` ajoute la vie des quartiers du moteur autour des bâtiments redessinés ;
  - `marine.js` et `forts.js` (logique de web_engine) : coques, gréements et chaloupes du moteur, redoute,
    fort et citadelle du moteur ; leur logique (flottes, blocus, batailles, travaux, prise) reste celle de web_engine.
  Chaque relais réexporte le module d'origine (`modeles0.js`, `agents0.js`, `antiques0.js`, `quartiers0.js`) pour tout le reste.
  - `modernes.js` : `BAT`, `QBAT`, `bFerme` — les 46 installations et quartiers modernes (`engine/InstallationsEnergie.js`,
    `engine/InstallationsEau.js`), et les supports des lignes électriques ;
  - `reseaux.js` : les réseaux des jeux de gestion aux matériaux du moteur — `cables(attaches, kv)` (conducteurs en chaînette),
    `particules(n, couleur)` (courant, eau qui coule), `tuyau`, `coude`, `regard`, `matTuyau` (conduites d'eau et de chaleur) ;
  - `toon.js` : `translucide(opacité, couleur?)`, le matériau du moteur en transparence (fantôme de construction, chantier) ;
  - par patchs (`outils/patchs/*.mjs`, pièces dans `refaits_guerre.js`, `refaits_vie.js`, `refaits_divers.js`) : remparts (palissades, créneaux,
    tours, échauguettes, portes, échafaudages), ouvrages de siège (tranchées, gabions, batteries, camp, brèche), gens, bêtes, attelages
    et barques de la vie des campagnes, bivouacs, chantiers, espions, scènes des chroniques, trains et voies, ponts, arbres d'alignement et
    bornes des routes, bouées, pontons et navires (voiles ferlées au mouillage, troupes sur le pont).
- **Encore de web_engine :** la logique de jeu de ces modules (où, quand, à quelle saison) et l'interface que les jeux appellent. Tout ce qui s'affiche — objets, effets, étiquettes — passe par le moteur ; `src/rendu/` est la source (plus de recopie depuis web_engine, plus de patchs).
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
