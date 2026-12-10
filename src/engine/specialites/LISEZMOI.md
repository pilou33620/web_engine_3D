# Spécialités des quartiers modernes : mode d'emploi

Un fichier par famille (`residentiel.js`, `industrie.js`…), importé par `../Specialites.js`. Chaque fichier inscrit les
spécialités de ses quartiers de base (voir `FAMILLES` dans `Specialites.js`) avec l'API de `Quartiers.js` :

```js
import { specialite, baseModerne, OUTILS } from '../Quartiers.js';

specialite('industrie', 'electronique', {
  nom: 'Composants électroniques',
  r: ['m:composants', 'm:cartes', 'm:labo'],          // 3 éléments : les 3 secteurs de son emplacement dans la couronne
  p: [['e:batterie', 0.3, -0.2, 0.25]],               // facultatif : pièces [clé, x, z, échelle, ry] (miroir x,z → -x,-z pour l'emplacement 1)
  d: 'monDecor',                                      // facultatif : décor(s) de DECOR (dessin sur toute la case : à éviter avec 2 emplacements)
  dessin(m, rng, k, niveau, O) { ... },               // facultatif : dessin libre ; k = emplacement (0 ou 1), O = OUTILS
});
```

- **Emplacements.** Un quartier a au plus deux spécialités. L'emplacement 0 prend les secteurs 0, 2, 4 de la couronne, l'emplacement 1 les secteurs
  1, 3, 5 (`O.secteurs(k, R)` → `[{ x, z, a }]`, façade vers le carrefour avec `ry = a + Math.PI`). Une spécialité doit être belle seule
  **et** avec n'importe quelle autre de son quartier : ne dessiner que dans ses secteurs.
- **Catalogue.** Chaque spécialité seule et chaque paire sont inscrites : `moderne_q_<base>~<spé>`, `moderne_q_<base>~<spé1>~<spé2>`
  (`typeSpecialise(base, [ids])` donne l'identifiant). Niveaux, chantier, ruine et friche marchent tout seuls.
- **Éléments de couronne** (comme dans `QUARTIERS`) : `'m:<modèle>'` (models.js : maisons, immeubles, tours, gratteciel, labo, dome, antennes,
  meteo, fusee, centrale, eolienne, solaire, reacteur, geothermie, raffinerie, usine, chimie, composants, cartes, mine, serre, ferme, champ,
  pivot, verger, port, phare, pylone), `'e:<installation>'` (InstallationsEnergie.js : usine, fil, barrage, charbon, charbonG, fioul, tac,
  nucleaire, gaz, eolien, biomasse, solaire, offshore, smr, fusion, batterie, poste, centre, residentiel, affaires, industriel, hopital,
  village, ferme), `'w:<installation>'` (InstallationsEau.js : source, forage, forageP, prise, potab, chateau, reservoir, pompage, lagunage,
  step, dessal, garage, quai, decharge, decheterie, compost, tri, incin, dangereux, metha, grue), `'n:immeuble'`, `'n:maison'`,
  `'n:gratteciel'` (bâtiments de la démo, dessinés en place), `'industrie:<bâtiment>'` (époque 1816-1900 d'Empire.js), `'d:<décor>'`
  (un décor en miniature), `null` (jardin, petits bâtiments), `'-'` (vide) ; `{ k: 'w:decharge', s: 0.85 }` : un modèle à une autre échelle.
- **OUTILS** : `Y0` (le dessus du sol), `MOB` (échelle des gens et véhicules), `bus(couleur, L)` (un bus à l'échelle des autos du quartier, articulé si L > 0,15), `box(m, w, h, d, couleur, x, z, y?, ry?)`, `arbre(m, x, z, 'moderne', rng, s)`,
  `eau(m, w, d, x, z, 'moderne')`, `bassin`, `rue(m, 'moderne', x0, z0, x1, z1)`, `anime(m, geo, points, vitesse)`, `taille(geo, s)`, `passant(couleur)`,
  `auto`, `camion`, `parking`, `lamp`, `bench`, `floodlight`, `nageurs`, `drapeaux`, `maisonnette`, `incruster(m, modele, x, z, échelle, ry)`,
  `modeleDe(clé, 'moderne', rng, k)`, `natif`, `geoDe(g => …)`, `garnir`, `palDe('moderne')`, `decor(nom, f)` (ajouter un décor).
  `m.body` est une `Geo` (models.js) : `box`, `cyl`, `cone`, `ball`, `hexp`, `roof`, `pipe`… ; `m.emitters.push({ x, y, z, type: 'smoke_q', rate })`
  pour une fumée ; `m.parts.push({ id, geo, pivot, axis, speed })` pour une pièce qui tourne.
- **Faire de la place.** `baseModerne(base, patch)` change la spécification moderne du quartier de base (couronne `r`, `c`, `R`, `p`, `d`…) ; `rSpe` : la couronne de la base à utiliser dès qu’une spécialité est posée (facultatif).
  Les petits bâtiments de remplissage le long des rues disparaissent quand le quartier a un décor `d` hors de `REMPLIT`.
- **Une base qui dessine elle-même** (le quartier agricole, `../Agricole.js`) : `dessin(m, rng, k, niveau, O)` dans sa spécification moderne dessine
  chaque emplacement qu'aucune spécialité ne prend (sans remplissage le long des rues) ; `sol` : la couleur du sol de la case. Ses spécialités
  dessinent avec les mêmes outils (`atelier(m, rng, O)` : secteurs en champs, haies, serres, pivots, tours…).
- **Essayer.** `node tests/specialites.mjs <famille> <dossier>` : pose chaque spécialité seule et chaque paire, échoue à la moindre erreur, et fait
  une capture d'ensemble et une capture rapprochée par quartier (à regarder !). `specialites.html?famille=<famille>` dans un navigateur servi en local.
