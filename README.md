# Couronnes de Braise

Jeu de stratégie roguelite pour mobile, inspiré du genre « constructeur de royaume + auto-battler ». Le nom, les maisons, les cartes et les graphismes sont originaux.

**Jouer :** https://vmalass.github.io/Game_royaume_card/

## Installer sur iPhone (PWA)
1. Ouvrir le lien ci-dessus dans **Safari**.
2. Toucher **Partager**, puis **Sur l'écran d'accueil**.
3. Lancer le jeu depuis l'icône : il s'ouvre en plein écran et fonctionne hors ligne après la première ouverture.

La partie est sauvegardée sur l'appareil (localStorage). L'écran d'accueil permet de continuer, de régler une nouvelle partie (difficulté, durée, vies) et affiche le numéro de version. Le bouton « Mettre à jour » vide le cache et recharge la dernière version.

## Règles en bref
- Grille 5×5, château au centre. Chaque année : 2 cartes tirées dans votre paquet + 1 carte « découverte » tirée parmi toutes les cartes de base ; on en joue une (une découverte jouée rejoint le paquet). Les cartes exclusives et légendaires se jouent une fois et n'entrent pas dans le paquet. Après une victoire, la carte butin doit aussi être jouée.
- Une carte posée sur un bâtiment identique le fait monter de niveau. Les bâtiments de soutien renforcent les 4 cases voisines (en croix).
- Chaque unité a une compétence, souvent activée par un **lien** avec une carte voisine (ex. Caserne + Archerie).
- Les tomes se lisent sur une case occupée : défricher, copier un bâtiment, ou le sacrifier pour renforcer ses voisins.
- Les enchantements transforment une unité d'un bâtiment en champion.
- En guerre contre 3 maisons ; l'une attaque chaque année (combat automatique). 3 vies, objectif : 25 ans.
- Calendrier d'événements : conseil royal (ans 4, 14, 21), prophète (6, bénédiction à l'an 16), nouvelle guerre (8), marchands (10, 25), terrains offerts (12, 19), offre de paix (23). Une horde neutre attaque deux fois.
- Cartes de destruction (Météore, Foudre en chaîne, Séisme, Contrat d'assassin, Incendie, Sabotage) : elles frappent l'armée ennemie au prochain combat.
- Cartes de démolition (Démolition, Baril de poudre, Héritage, Reconversion) : détruisent un de vos bâtiments contre un avantage.
- Cartes exclusives : chaque armée rivale (et la horde) a 2 cartes qu'on ne gagne qu'en la battant.
- Boss tous les 10 ans (Roi-Liche an 10, Wyrm d'obsidienne an 20, Colosse de fer an 30) : le battre donne 10 or et 1 carte légendaire multicolore au choix parmi 3.
- Plusieurs enchantements (jusqu'à 5) se cumulent sur le même champion.

## Fichiers
- `index.html` : interface (HTML/CSS/JS sans dépendance).
- `core.js` : logique du jeu, sans DOM (testable sous Node).
- `sw.js`, `manifest.webmanifest`, `icons/` : PWA. **Après chaque modification, changer `VERSION` dans `sw.js` et `APP_VERSION` dans `index.html`.**
- `outils/simulation-equilibrage.js` : bot d'équilibrage. `node outils/simulation-equilibrage.js ./core.js` (option : `N=200` pour le nombre de parties).
