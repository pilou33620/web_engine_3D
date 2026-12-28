# Spécialités des quartiers modernes : mode d'emploi (règles et dessin)

Un fichier par famille (`residentiel.js`, `industrie.js`…), importé par `../Specialites.js`. Chaque fichier inscrit les
spécialités de ses quartiers de base (voir `FAMILLES` dans `Specialites.js`) avec l'API de `Quartiers.js`. **C'est la seule liste des
spécialités** : chacune y est déclarée une fois, avec ses règles (lues par la simulation de ville, `src/ville/specialites.js`) et son dessin.
Les règles sont le catalogue par défaut (Cités de l'archipel) ; un jeu les change sur les objets (`specialite(base, id).cout = …` de
`src/ville/specialites.js`) ou en ajoute (`nouvelleSpecialite`, la même fonction `specialite` que ci-dessous), avant de créer le moteur.

```js
import { specialite, baseModerne, OUTILS } from '../Quartiers.js';

specialite('industrie', 'electronique', {
  // ── les règles (src/ville) ──
  nom: 'Composants électroniques', icone: '💻',
  cout: 3000, entretien: 40,                          // € à la pose, € par mois
  tech: null,                                         // ou l'id d'une technologie de TECHS (src/ville/donnees.js) qui la débloque
  plus: 'Électronique 💻, très chère à l’export.', moins: 'Il lui faut de la chimie ⚗️ et des brevets 📜.',
  effets: { emplois: 300, prod: { electronique: 6 }, besoin: { chimie: 3, brevets: 1 }, conso: { elec: 8 } },
  mult: { prod: 0.5 },                                // facultatif : multiplie les valeurs du quartier de base (à son niveau)
  voisinage: { pollution: [1, 1] },                   // facultatif : s'ajoute à ce que répand le quartier de base
  bonus: { production: 0.05 },                        // facultatif : bonus à toute l'île (BONUS_ILE)
  profils: ['electronique'],                          // les profils d'IA (PROFILS) qui la choisissent volontiers
  pointe: true,                                       // facultatif : industrie de pointe, à 50 % sans travailleurs qualifiés (simulation.js, EDUC)
  // ── le dessin ──
  r: ['m:composants', 'm:cartes', 'm:labo'],          // 3 éléments : les 3 secteurs de son emplacement dans la couronne
  p: [['e:batterie', 0.3, -0.2, 0.25]],               // facultatif : pièces [clé, x, z, échelle, ry] (miroir x,z → -x,-z pour l'emplacement 1)
  d: 'monDecor',                                      // facultatif : décor(s) de DECOR (dessin sur toute la case : à éviter avec 2 emplacements)
  dessin(m, rng, k, niveau, O) { ... },               // facultatif : dessin libre ; k = emplacement (0 ou 1), O = OUTILS
});
```

## Les règles
- **Emplacements.** Le quartier de base ouvre un emplacement au niveau 2, un second au niveau 3 : au plus deux spécialités, différentes.
  Les `effets` d'une spécialité s'ajoutent tels quels (ils ne sont pas multipliés par le niveau) ; `mult` multiplie les valeurs de la base
  (`logement`, `emplois`, `prod`, `conso`, `entretien`, `loisir`, `attrait`, `hotel`, `transport`, `recherche`) ; deux `mult` se multiplient.
- **effets** : `logement`, `emplois`, `prod`, `conso`, `besoin` (ressources de RES : sans elles la production de la spécialité baisse),
  `loisir`, `attrait`, `hotel`, `transport`, `recherche` (points 🔬 par mois), `impots` (fraction en plus sur les impôts du quartier),
  `bonheur` (points de bonheur pour les habitants du quartier lui-même, positif ou négatif).
- **voisinage** : `{ genre: [intensité, rayon] }`, genres de VOISINAGE (pollution, bruit, odeurs, trafic, risque, securite, sante,
  education, nature, prestige). Pleine intensité sur sa case et à 1 case, décroissante jusqu'au rayon. Chaque genre de quartier y est plus ou
  moins sensible (SENSIBILITE) : c'est ce qui fait qu'une aciérie collée à des logements les fait fuir.
- **sensibilite** (facultatif) : `{ genre: k }`, s'ajoute à la sensibilité du genre du quartier (k négatif : la nuisance fait baisser
  son cadre, donc toute sa production). Exemple : le vignoble (`agricole.js`), `{ pollution: -3 }`, ses vignes craignent la pollution.
- **Équilibre.** Chaque spécialité a un vrai avantage et un vrai inconvénient (coût, entretien, nuisances, besoins, moins de logements…).
  Ordres de grandeur : un quartier de base au niveau 3 vaut 3 fois ses valeurs de `TYPES` ; une spécialité vaut environ un niveau de plus,
  orienté. Coût : 1 500 à 6 000 € (jusqu'à 15 000 € pour une spécialité débloquée par une technologie chère). 3 ou 4 spécialités par base (5 pour le résidentiel, avec l'école, l'agricole, avec les silos, et l'énergie, avec la fusion),
  dont 1 ou 2 débloquées par une technologie (le résidentiel en a 5 : l'école, qui conditionne son niveau 3, en plus).
- **La digue** (`digues.js`) est commune à plusieurs bases et compte en plus des 3 ou 4 ; `bord: true` : posée seulement en bord de mer ou de fleuve. `volcan: true` (la géothermie) : à 3 cases au plus d'un volcan.
- **Vérifier.** `node tests/ville/specialites.mjs [famille]` : format et valeurs connues du catalogue (dans `npm test`).

## Le dessin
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
