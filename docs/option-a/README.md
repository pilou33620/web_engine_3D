# Option A : vrais modèles 3D (Kenney, CC0) — en attente

Décision du 10/12/2026 : on garde l'option B (rendu procédural modernisé, intégré au moteur). L'option A
(remplacer les bâtiments procéduraux des quartiers par des modèles Kenney) est **reportée**. Ce dossier garde le
prototype et la liste de ce qu'il reste à faire pour l'intégrer.

## Ce qui existe

- Les modèles : `assets/kenney/` (city-kit-commercial, city-kit-suburban, city-kit-industrial, city-kit-roads,
  train-kit, watercraft-pack ; .glb + Textures/colormap.png + License.txt, tous CC0).
- Le prototype qui a tourné sur le vrai jeu (web_cites) :
  - `kenney.js` : module chargé avant `js/jeu.js` (`index.html?kenney`). Chaque .glb devient une `Geo` du moteur
    (couleur de sommet lue dans l'atlas colormap à l'UV) ; modèles mis à l'échelle du lot, façade vers la rue (+z) ;
    gris des kits désaturés pour aller avec nos sols ; correctif des nœuds en miroir (échelle -1) ;
    hauteur des pièces assemblées plafonnée à celle du modèle procédural remplacé.
  - `crochets-Quartiers.diff` : les deux crochets ajoutés à `engine/Quartiers.js` (`export const FACADES`,
    `export const SURCHARGE` consulté au début de `natif()`).
  - `crochet-index.diff` : le chargement conditionnel dans `index.html` du jeu.
  - `cap.cjs`, `jpg.py` : captures avant/après (Playwright) et planches JPEG.
  - `apercu-proche.jpg` : avant (haut) / après (bas).
  - Le prototype attend GLTFLoader et SkeletonUtils de three 0.187 dans `three/examples/jsm/` (à copier depuis le
    paquet npm three@0.187.0, import de `three` réécrit comme les autres modules).

## Correspondance retenue (genre d'îlot → assemblage)

| Genre (types) | Assemblage |
|---|---|
| res (résidentiel, canal) | maisons suburban building-type-a…u + clôture ; 40 % d'immeubles bas commercial a,b,c,d,f,g,h,i |
| tour (centre) | building-skyscraper-a…e ; grands immeubles j,l,m,n si le lot est bas |
| com (commerce) | commercial e,k,a,c,f,g + auvent (70 %) + parasols (40 %) |
| ind (industrie) | industrial building-a…t + cheminée qui fume, cuve ou conteneurs |
| nrj (énergie) | groupes de panneaux solaires, deux éoliennes ou une grande cuve |
| eau (aqueduc, dessalement, épuration) | paires de cuves ; water-tower dans 12 % des lots |
| port | conteneurs ou hangar ; un cargo à quai |
| transport (transports, aérodrome) | voie ferrée + train (train-kit) dans 50 % des lots, sinon dépôt procédural |
| campus (campus, spatioport) | bâtiments commerciaux bas + arbres tree-large/small sur la pelouse |
| sante (hôpital) | grand immeuble j,l,m,n + marquise overhang-wide |
| secu (police, pompiers) | hangar industrial b,c,d + mât |
| dechets | halle industrielle + bennes, conteneurs, cheminée d'incinérateur ou cuve |
| loisir (divertissement, tourisme, parc) | kiosque à marquise, parasols, bacs plantés, arbres |
| camp | hangar ou conteneurs verts derrière une barrière de chantier |
| civique (gouvernement, diplomatique, culte, théâtre) | bâtiment public j,k,e + deux bacs plantés |

Bâtiments principaux : halle industrielle assemblée (usines, centrales, eau, déchets), deux cuves (réservoir),
water-tower (château d'eau), portiques électriques (poste), immeuble + marquise (hôpital), skyscraper (gratte-ciels).

## Mesures du prototype (même île, même caméra)

| | Procédural | Kenney |
|---|---|---|
| Fichiers chargés | 3,5 Mo | 14,2 Mo (10,9 Mo de .glb et atlas) |
| Triangles, vue large | 3,12 M | 7,64 M (× 2,45) |
| Tas JS | 1,46 Go | 3,59 Go |

En l'état : **pas jouable sur tablette**.

## Ce qu'il reste à faire

1. **Module moteur** `src/engine/Kenney.js` (catalogue de pièces, chargement) et une table de recettes par genre
   dans `Quartiers.js`, à la place des crochets `SURCHARGE`/`FACADES`. Option `STYLE.modeles = 'kenney'`.
2. **Pré-conversion hors ligne** : script Node qui transforme les .glb utiles (≈ 104) en un paquet binaire indexé
   (positions int16, normales int8, couleur de palette sur un octet) : ≈ 1–2 Mo au lieu de 10,9 Mo, et plus de
   GLTFLoader à l'exécution. Ne copier dans `lib/` que ce paquet + licences/crédits.
3. **Chargement asynchrone** : afficher le procédural d'abord, puis `Buildings.resetModels()` quand le paquet est prêt.
4. **Mémoire** : ne plus recopier chaque modèle dans la géométrie de son quartier ; une géométrie par pièce dans les
   lots BatchedMesh existants, le quartier ne garde que (pièce, matrice). Doit supprimer le surcoût de ≈ 2 Go.
5. **LOD** : versions simplifiées hors ligne (gltfpack / meshoptimizer, ≈ 300 triangles) au-delà d'une distance ;
   les « low-detail-building-* » du kit ne correspondent pas un pour un.
6. **Tablette** : réévaluer après 4 et 5 ; sinon garder le procédural en qualité basse.
7. **Nuit** : envoyer les bandes vitrées de l'atlas vers `m.win` pour avoir des fenêtres allumées (aujourd'hui les
   bâtiments Kenney sont sombres la nuit). À vérifier avec l'éclairage de l'option B (IBL, ACES).
8. **Animations** : pales d'éolienne (nœud « blades »), roues des trains.
9. **Décors de spécialités** (≈ 45 décors `d:*` : svc*, res*, mob*, stade*, gare routière, parc relais) : recettes
   à écrire.
10. **Restés procéduraux, faute d'équivalent** (à garder ou à modéliser dans Blender avec la palette colormap) :
    stade, fusée et pas de tir, aéroport (piste, avions), barrage, forêt de réserve, aquaparc et plage, canal et
    écluse, bassins de step/lagunage, terminal à portiques et phare, dôme et station météo, cathédrale et église,
    ferries, chantiers.
11. **Vérifications non faites** : orientation de chaque modèle un par un, croisement du cargo et de la barque animée
    au port, écrans de tablette, nuit.
12. **Tests** : vérifier pour tous les types qu'aucune pièce ne déborde de la case ni ne chevauche une chaussée
    (même principe que `tests/denses.mjs`), et que le poids du paquet reste sous un plafond.
