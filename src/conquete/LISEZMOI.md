# La couche de web_conquete

Les modules que le jeu web_conquete importe du moteur (son `outils/moteur3d.js` : S, P, M, V, W, Q, MO, A, T, Mar, Ag) : une
couche mince posée sur la grille et la scène du moteur (`brancher(moteur)`), où le jeu garde la main sur son Engine, sa caméra
et sa carte. Elle vient de `src/anciens` (commit 5a12bce), que `src/rendu` a remplacé pour les démos de ce dépôt : `src/rendu`
possède son Engine (créé à l'import sur `#carte`), ce que le jeu ne peut pas prendre. La couche suit main ; ses tests sont ceux du
jeu (web_conquete : `outils/maj-graphismes.sh`, puis la page).
