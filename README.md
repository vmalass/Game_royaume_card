# Couronnes de Braise

Jeu de stratégie roguelite pour mobile, inspiré du genre « constructeur de royaume + auto-battler ». Le nom, les maisons, les cartes et les graphismes sont originaux.

**Jouer :** https://vmalass.github.io/Game_royaume_card/

## Installer sur iPhone (PWA)
1. Ouvrir le lien ci-dessus dans **Safari**.
2. Toucher **Partager**, puis **Sur l'écran d'accueil**.
3. Lancer le jeu depuis l'icône : il s'ouvre en plein écran et fonctionne hors ligne après la première ouverture.

La partie est sauvegardée sur l'appareil (localStorage).

## Règles en bref
- Grille 5×5, château au centre. Chaque année : 3 cartes tirées au hasard, on en joue une. Après une victoire, la carte butin doit aussi être jouée.
- Une carte posée sur un bâtiment identique le fait monter de niveau. Les bâtiments de soutien renforcent les 4 cases voisines (en croix).
- Chaque unité a une compétence, souvent activée par un **lien** avec une carte voisine (ex. Caserne + Archerie).
- Les tomes se lisent sur une case occupée : défricher, copier un bâtiment, ou le sacrifier pour renforcer ses voisins.
- Les enchantements transforment une unité d'un bâtiment en champion.
- Une maison rivale attaque chaque année (combat automatique). 3 vies, objectif : 25 ans. Un décret permanent tous les 5 ans.

## Fichiers
- `index.html` : interface (HTML/CSS/JS sans dépendance).
- `core.js` : logique du jeu, sans DOM (testable sous Node).
- `sw.js`, `manifest.webmanifest`, `icons/` : PWA. **Après chaque modification, changer `VERSION` dans `sw.js`.**
- `outils/simulation-equilibrage.js` : bot d'équilibrage. `node outils/simulation-equilibrage.js ./core.js` (option : `N=200` pour le nombre de parties).
