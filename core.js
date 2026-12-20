/* Couronnes de Braise — logique du jeu (sans DOM, testable sous Node) */
(function (root) {
  'use strict';
  const GRID = 5, CENTER = 12, MAX_LVL = 5, YEARS = 25;
  const FIELD_W = 360, FIELD_H = 520;

  // Statistiques de base des unités
  const UNITS = {
    garde:     { name: 'Garde',     hp: 50,  dmg: 7,   rng: 14,  spd: 30, cd: 0.9, r: 7,  cost: 1.3, crit: 0.05 },
    soldat:    { name: 'Soldat',    hp: 34,  dmg: 6,   rng: 14,  spd: 38, cd: 0.8, r: 6,  cost: 1, crit: 0.05 },
    archer:    { name: 'Archer',    hp: 18,  dmg: 5,   rng: 110, spd: 34, cd: 1.1, r: 5,  cost: 1, proj: 1, crit: 0.1 },
    tour:      { name: 'Tour',      hp: 220, dmg: 9,   rng: 140, spd: 0,  cd: 1.0, r: 10, cost: 4, proj: 1, fixed: 1, crit: 0.05 },
    gobelin:   { name: 'Gobelin',   hp: 13,  dmg: 3.5, rng: 12,  spd: 62, cd: 0.6, r: 4,  cost: 0.45, crit: 0.05 },
    geant:     { name: 'Géant',     hp: 190, dmg: 20,  rng: 18,  spd: 20, cd: 1.7, r: 11, cost: 5.5, splash: 16, crit: 0.05 },
    mage:      { name: 'Pyromage',  hp: 16,  dmg: 9,   rng: 95,  spd: 30, cd: 1.6, r: 5,  cost: 2, proj: 1, splash: 26, crit: 0 },
    loup:      { name: 'Loup',      hp: 26,  dmg: 6,   rng: 12,  spd: 78, cd: 0.7, r: 6,  cost: 1.0, crit: 0.15 },
    squelette: { name: 'Squelette', hp: 16,  dmg: 4,   rng: 12,  spd: 40, cd: 0.8, r: 5,  cost: 0.5, crit: 0.05 },
    faucon:    { name: 'Faucon',    hp: 14,  dmg: 4,   rng: 40,  spd: 85, cd: 0.7, r: 4,  cost: 0.8, proj: 1, crit: 0.2 },
    moine:     { name: 'Moine',     hp: 30,  dmg: 0,   rng: 60,  spd: 32, cd: 1.2, r: 5,  cost: 1.5, heal: 6, crit: 0 },
    baliste:   { name: 'Baliste',   hp: 180, dmg: 28,  rng: 190, spd: 0,  cd: 2.5, r: 10, cost: 5, proj: 1, fixed: 1, crit: 0.1 },
    brasero:   { name: 'Brasero',   hp: 200, dmg: 4,   rng: 70,  spd: 0,  cd: 1.0, r: 10, cost: 4, proj: 1, fixed: 1, splash: 30, crit: 0 },
    lancier:   { name: 'Lancier',   hp: 40,  dmg: 6,   rng: 22,  spd: 34, cd: 0.9, r: 6,  cost: 1.3, crit: 0.05, antiBig: 1 },
    assassin:  { name: 'Assassin',  hp: 22,  dmg: 9,   rng: 12,  spd: 70, cd: 0.8, r: 5,  cost: 1.6, crit: 0.4, stalker: 1 },
    golem:     { name: 'Golem',     hp: 260, dmg: 12,  rng: 16,  spd: 18, cd: 1.6, r: 11, cost: 5, crit: 0, armor: 0.3 },
    dragonnet: { name: 'Dragonnet', hp: 60,  dmg: 8,   rng: 60,  spd: 55, cd: 1.4, r: 7,  cost: 3.5, proj: 1, splash: 20, crit: 0.05 },
    givrier:   { name: 'Tour de glace', hp: 190, dmg: 5, rng: 120, spd: 0, cd: 1.1, r: 10, cost: 4, proj: 1, fixed: 1, crit: 0, chill: 1.5 },
    catapulte: { name: 'Catapulte', hp: 170, dmg: 20,  rng: 230, spd: 0,  cd: 3.5, r: 10, cost: 5, proj: 1, fixed: 1, splash: 40, crit: 0 },
    citadelle: { name: 'Citadelle', hp: 360, dmg: 12,  rng: 140, spd: 0,  cd: 0.7, r: 11, cost: 6, proj: 1, fixed: 1, crit: 0.1 },
    dragon:    { name: 'Grand dragon', hp: 380, dmg: 20, rng: 70, spd: 50, cd: 1.3, r: 12, cost: 12, proj: 1, splash: 30, crit: 0.1 },
    titan:     { name: 'Titan',     hp: 650, dmg: 28,  rng: 20,  spd: 22, cd: 1.6, r: 14, cost: 14, splash: 22, crit: 0.05, armor: 0.25 },
    ange:      { name: 'Ange',      hp: 90,  dmg: 0,   rng: 80,  spd: 45, cd: 1.0, r: 7,  cost: 6, heal: 14, crit: 0 },
    phare:     { name: 'Phare du crépuscule', hp: 400, dmg: 16, rng: 180, spd: 0, cd: 0.9, r: 11, cost: 9, proj: 1, fixed: 1, splash: 20, crit: 0.1 },
    liche:     { name: 'Roi-Liche', hp: 900, dmg: 16,  rng: 110, spd: 22, cd: 1.5, r: 14, cost: 0, proj: 1, splash: 34, crit: 0.05, boss: 1 },
    wyrm:      { name: 'Wyrm d\'obsidienne', hp: 2600, dmg: 34, rng: 80, spd: 30, cd: 1.6, r: 16, cost: 0, proj: 1, splash: 40, crit: 0.05, boss: 1 },
    colosse:   { name: 'Colosse de fer', hp: 2000, dmg: 38, rng: 22, spd: 18, cd: 1.8, r: 18, cost: 0, splash: 30, crit: 0, armor: 0.3, boss: 1 },
    chevalier: { name: 'Chevalier', hp: 70,  dmg: 10,  rng: 14,  spd: 44, cd: 1.0, r: 8,  cost: 2.4, crit: 0.1 },
  };

  // Cartes. kind: bat (forme des unités), eco (or), aura (bonus aux voisins), tour, sort
  const CARDS = {
    caserne:   { kind: 'bat',  name: 'Caserne',            unit: 'soldat',    per: 2,   desc: 'Forme 2 soldats par niveau.' },
    archerie:  { kind: 'bat',  name: 'Archerie',           unit: 'archer',    per: 1.5, desc: 'Forme des archers (1,5 par niveau).' },
    ferme:     { kind: 'eco',  name: 'Ferme',              gold: 2,                     desc: '+2 or par an et par niveau.' },
    forge:     { kind: 'aura', name: 'Forge',              dmg: 0.25,                   desc: 'Bâtiments voisins : +25 % dégâts par niveau.' },
    chapelle:  { kind: 'aura', name: 'Chapelle',           hp: 0.30,                    desc: 'Bâtiments voisins : +30 % PV par niveau.' },
    tour:      { kind: 'tour', name: 'Tour de guet',       unit: 'tour',                desc: 'Une tour fixe qui tire au loin. +50 % de force par niveau.' },
    prosperite:{ kind: 'sort', name: 'Prospérité',         fx: 'gold', v: 8,            desc: 'Gagnez 8 or.' },
    benediction:{kind: 'sort', name: 'Bénédiction',        fx: 'lvl', target: 1,        desc: 'Un bâtiment gagne 1 niveau.' },
    couronne:  { kind: 'sort', name: 'Couronnement',       fx: 'castle',                desc: 'Le château gagne 1 niveau (+1 garde).' },
    // Butin du Clan du Marais
    terrier:   { kind: 'bat',  name: 'Terrier gobelin',    unit: 'gobelin',   per: 3.5, desc: 'Forme une nuée de gobelins (3,5 par niveau).' },
    hutte:     { kind: 'aura', name: 'Hutte du chaman',    regen: 1.5,                  desc: 'Bâtiments voisins : régénèrent 1,5 PV/s par niveau.' },
    brume:     { kind: 'sort', name: 'Brume des marais',   fx: 'battle', b: 'brume',    desc: 'Prochain combat : ennemis à -20 % de PV.' },
    // Butin des Jarls du Givre
    antre:     { kind: 'bat',  name: 'Antre du géant',     unit: 'geant',     per: 0.6, desc: 'Forme des géants (0,6 par niveau, arrondi au-dessus).' },
    totem:     { kind: 'aura', name: 'Totem de givre',     hp: 0.20, dmg: 0.10,         desc: 'Bâtiments voisins : +20 % PV et +10 % dégâts par niveau.' },
    blizzard:  { kind: 'sort', name: 'Blizzard',           fx: 'battle', b: 'blizzard', desc: 'Prochain combat : ennemis ralentis de 50 % pendant 10 s.' },
    // Butin du Cercle des Cendres
    pyro:      { kind: 'bat',  name: 'Tour du pyromage',   unit: 'mage',      per: 1,   desc: 'Forme 1 pyromage par niveau (dégâts de zone).' },
    autel:     { kind: 'aura', name: 'Autel des braises',  dmg: 0.45, hp: -0.10,        desc: 'Bâtiments voisins : +45 % dégâts, -10 % PV par niveau.' },
    braises:   { kind: 'sort', name: 'Pluie de braises',   fx: 'battle', b: 'braises',  desc: 'Prochain combat : chaque ennemi perd 30 % de ses PV au départ.' },
    // Butin de la Meute des Bois
    taniere:   { kind: 'bat',  name: 'Tanière',            unit: 'loup',      per: 1.5, desc: 'Forme des loups rapides (1,5 par niveau).' },
    bosquet:   { kind: 'aura', name: 'Bosquet sacré',      regen: 1, hp: 0.10,          desc: 'Bâtiments voisins : +10 % PV et 1 PV/s par niveau.' },
    seve:      { kind: 'sort', name: 'Sève ancienne',      fx: 'farms',                 desc: 'Toutes vos fermes gagnent 1 niveau.' },
    // Butin de l'Ordre d'Acier
    ecurie:    { kind: 'bat',  name: 'Écurie',             unit: 'chevalier', per: 1,   desc: 'Forme 1 chevalier par niveau.' },
    arsenal:   { kind: 'aura', name: 'Arsenal',            hp: 0.15, dmg: 0.15,         desc: 'Bâtiments voisins : +15 % PV et dégâts par niveau.' },
    tresor:    { kind: 'sort', name: 'Trésor de guerre',   fx: 'gold', v: 15,           desc: 'Gagnez 15 or.' },
    // Nouvelles cartes (inspirées du genre : tours, soutiens, tomes)
    marche:    { kind: 'eco',  name: 'Marché',             gold: 1, perAdj: 1,          desc: '+1 or par an et par niveau, +1 de plus par bâtiment voisin.' },
    mine:      { kind: 'eco',  name: 'Mine',               gold: 3,                     desc: '+3 or par an et par niveau. Les Forges voisines sont 50 % plus efficaces.' },
    tambour:   { kind: 'aura', name: 'Tambour de guerre',  rate: 0.12,                  desc: 'Bâtiments voisins : attaquent 12 % plus vite par niveau.' },
    necropole: { kind: 'aura', name: 'Nécropole',          necro: 0.25,                 desc: 'Bâtiments voisins : 25 % de chance par niveau qu\'une unité morte se relève en squelette.' },
    monastere: { kind: 'bat',  name: 'Monastère',          unit: 'moine',     per: 1,   desc: 'Forme 1 moine par niveau. Les moines soignent les alliés blessés.' },
    voliere:   { kind: 'bat',  name: 'Volière',            unit: 'faucon',    per: 2,   desc: 'Forme 2 faucons par niveau, très rapides.' },
    baliste:   { kind: 'tour', name: 'Baliste',            unit: 'baliste',             desc: 'Tour fixe : tirs lourds à très longue portée. +50 % de force par niveau.' },
    brasero:   { kind: 'tour', name: 'Brasero',            unit: 'brasero',             desc: 'Tour fixe : flammes en zone à courte portée. +50 % de force par niveau.' },
    t_expansion:{ kind: 'tome', name: 'Tome d\'expansion', tome: 'expand',              desc: 'Sur une case occupée : défriche gratuitement jusqu\'à 2 terrains voisins.' },
    t_clone:   { kind: 'tome', name: 'Tome du reflet',     tome: 'clone',               desc: 'Sur un bâtiment : en pose une copie niveau 1 sur une case libre voisine.' },
    t_sacrifice:{ kind: 'tome', name: 'Tome du sacrifice', tome: 'sacrifice',           desc: 'Détruit un bâtiment : +6 or par niveau et +1 niveau à chaque bâtiment voisin.' },
    // Série 3
    lanciers:  { kind: 'bat',  name: 'Camp de lanciers',   unit: 'lancier',   per: 2,   desc: 'Forme 2 lanciers par niveau. Dégâts x2 contre géants, golems, chevaliers et loups.' },
    guilde:    { kind: 'bat',  name: 'Guilde des ombres',  unit: 'assassin',  per: 1,   desc: 'Forme 1 assassin par niveau. Vise d\'abord les tireurs ennemis.' },
    atelier:   { kind: 'bat',  name: 'Atelier de golems',  unit: 'golem',     per: 0.5, desc: 'Forme des golems de pierre (0,5 par niveau, arrondi au-dessus).' },
    repaire:   { kind: 'bat',  name: 'Repaire du dragon',  unit: 'dragonnet', per: 0.6, desc: 'Forme des dragonnets qui crachent du feu en zone (0,6 par niveau).' },
    glace:     { kind: 'tour', name: 'Tour de glace',      unit: 'givrier',             desc: 'Tour fixe : ses tirs ralentissent les ennemis. +50 % de force par niveau.' },
    catapulte: { kind: 'tour', name: 'Catapulte',          unit: 'catapulte',           desc: 'Tour fixe : très longue portée, gros dégâts de zone, tir lent. +50 % par niveau.' },
    etendard:  { kind: 'aura', name: 'Étendard',           spd: 0.15, dmg: 0.05,        desc: 'Bâtiments voisins : +15 % vitesse et +5 % dégâts par niveau.' },
    sanctuaire:{ kind: 'aura', name: 'Sanctuaire runique', champ: 0.3,                  desc: 'Bâtiments voisins : leur champion enchanté gagne +30 % PV et attaque par niveau.' },
    banque:    { kind: 'eco',  name: 'Banque',             gold: 1, interest: 0.1,      desc: '+1 or par an et par niveau, plus 10 % de votre or (max 5 par niveau).' },
    taverne:   { kind: 'eco',  name: 'Taverne',            gold: 1, merc: 1,            desc: '+1 or par an et par niveau. Les bâtiments militaires voisins forment 1 unité de plus.' },
    recrues:   { kind: 'sort', name: 'Levée en masse',     fx: 'battle', b: 'recrues',  desc: 'Prochain combat : 6 soldats rejoignent le château.' },
    rage:      { kind: 'sort', name: 'Cri de guerre',      fx: 'battle', b: 'rage',     desc: 'Prochain combat : vos unités +40 % attaque pendant 15 s.' },
    t_eveil:   { kind: 'tome', name: 'Tome de l\'éveil',   tome: 'eveil',               desc: 'Sur un bâtiment militaire : son champion reçoit un enchantement au hasard.' },
    epines:    { kind: 'ench', name: 'Épines',             ench: { hp: 1.3, thorns: 0.4 }, desc: 'Une unité du bâtiment : PV x1,3 et renvoie 40 % des dégâts subis au corps à corps.' },
    ombre:     { kind: 'ench', name: 'Voile d\'ombre',     ench: { dodge: 0.3, spd: 1.2 }, desc: 'Une unité du bâtiment : esquive 30 % des coups, vitesse x1,2.' },
    // Enchantements : posés sur un bâtiment qui forme des unités, ils transforment UNE de ses unités en champion
    lame:      { kind: 'ench', name: 'Lame runique',       ench: { dmg: 2, crit: 0.25 },     desc: 'Une unité du bâtiment : attaque x2 et +25 % de critique.' },
    egide:     { kind: 'ench', name: 'Égide sacrée',       ench: { hp: 3 },                  desc: 'Une unité du bâtiment : PV x3.' },
    soif:      { kind: 'ench', name: 'Soif de sang',       ench: { hp: 1.5, steal: 0.6 },    desc: 'Une unité du bâtiment : PV x1,5 et se soigne de 60 % des dégâts infligés.' },
    coeur:     { kind: 'ench', name: 'Cœur de glace',      ench: { hp: 2, chill: 2 },        desc: 'Une unité du bâtiment : PV x2, ses coups ralentissent la cible de 50 % pendant 2 s.' },
    phenix:    { kind: 'ench', name: 'Plume de phénix',    ench: { rebirth: 1 },             desc: 'Une unité du bâtiment : renaît une fois avec tous ses PV.' },
    hate:      { kind: 'ench', name: 'Hâte',               ench: { spd: 1.6, rate: 0.6 },    desc: 'Une unité du bâtiment : vitesse x1,6, attaque 40 % plus souvent.' },
    mithril:   { kind: 'ench', name: 'Armure de mithril',  ench: { armor: 0.5, dmg: 1.3 },   desc: 'Une unité du bâtiment : subit 50 % de dégâts en moins, attaque x1,3.' },
    // Cartes de destruction : frappent l'armée ennemie pendant le prochain combat (force qui suit l'année)
    meteore:   { kind: 'destr', name: 'Météore',            desc: 'Prochain combat : à 3 s, un météore s\'écrase sur le plus gros groupe ennemi (lourds dégâts dans une large zone).' },
    foudre:    { kind: 'destr', name: 'Foudre en chaîne',   desc: 'Prochain combat : 3 éclairs (à 2, 5 et 8 s) frappent l\'ennemi le plus solide et lui retirent 35 % de ses PV max.' },
    seisme:    { kind: 'destr', name: 'Séisme',             desc: 'Prochain combat : à 1 s, tous les ennemis perdent 15 % de leurs PV max et sont ralentis 3 s.' },
    assassinat:{ kind: 'destr', name: 'Contrat d\'assassin', desc: 'Prochain combat : l\'ennemi le plus puissant est éliminé dès le début (un boss perd 25 % de ses PV).' },
    incendie:  { kind: 'destr', name: 'Incendie',           desc: 'Prochain combat : tous les ennemis brûlent pendant 8 s.' },
    sabotage:  { kind: 'destr', name: 'Sabotage',           desc: 'Prochain combat : 20 % des troupes ennemies ne viennent pas (le boss vient toujours).' },
    // Cartes de démolition : détruisent un de vos bâtiments (pas le château) contre un avantage
    demolition:{ kind: 'destr', target: 1, demo: 'gold',   name: 'Démolition',        desc: 'Détruit un de vos bâtiments : +5 or par niveau, la case redevient libre.' },
    baril:     { kind: 'destr', target: 1, demo: 'baril',  name: 'Baril de poudre',   desc: 'Détruit un de vos bâtiments : au prochain combat, une explosion frappe le plus gros groupe ennemi (plus forte selon le niveau détruit).' },
    heritage:  { kind: 'destr', target: 1, demo: 'heir',   name: 'Héritage',          desc: 'Détruit un bâtiment militaire : un bâtiment militaire voisin reçoit ses enchantements et la moitié de ses niveaux.' },
    reconversion:{kind: 'destr', target: 1, demo: 'swap',  name: 'Reconversion',      desc: 'Détruit un bâtiment et en construit un autre du même type, au hasard, au même niveau.' },
    // Cartes de rival : seulement dans le butin de la maison indiquée (sig)
    s_fortgob: { kind: 'bat',  sig: 'marais',  name: 'Fort gobelin',        unit: 'gobelin', per: 4, desc: 'Forme 4 gobelins par niveau.' },
    s_venin:   { kind: 'ench', sig: 'marais',  name: 'Venin des marais',    ench: { poison: 4, steal: 0.2 }, desc: 'Une unité du bâtiment : ses coups empoisonnent (4 dégâts/s pendant 3 s) et elle se soigne de 20 % des dégâts.' },
    s_hall:    { kind: 'bat',  sig: 'givre',   name: 'Hall des Jarls',      unit: 'geant', per: 0.6, hpB: 0.25, desc: 'Forme des géants des Jarls (0,6 par niveau, arrondi au-dessus) avec +25 % PV.' },
    s_hiver:   { kind: 'sort', sig: 'givre',   name: 'Hiver éternel',       fx: 'battle', b: 'hiver', desc: 'Prochain combat : ennemis ralentis de 50 % pendant tout le combat et -10 % de PV.' },
    s_crypte:  { kind: 'bat',  sig: 'cendres', name: 'Crypte des cendres',  unit: 'squelette', per: 2.5, desc: 'Forme 2,5 squelettes par niveau (30 % de chance de se relever).' },
    s_coeur:   { kind: 'aura', sig: 'cendres', name: 'Cœur de braise',      dmg: 0.15, burn: 3,        desc: 'Bâtiments voisins : +15 % dégâts par niveau et leurs coups brûlent (3 dégâts/s).' },
    s_chene:   { kind: 'aura', sig: 'bois',    name: 'Chêne millénaire',    hp: 0.15, regen: 1.5,      desc: 'Bâtiments voisins : +15 % PV et 1,5 PV/s par niveau.' },
    s_chasse:  { kind: 'sort', sig: 'bois',    name: 'Chasse sauvage',      fx: 'battle', b: 'chasse', desc: 'Prochain combat : 6 loups rejoignent votre armée.' },
    s_citadelle:{kind: 'tour', sig: 'acier',   name: 'Citadelle d\'acier',  unit: 'citadelle',        desc: 'Tour fixe très solide qui tire vite. +50 % de force par niveau.' },
    s_ordre:   { kind: 'bat',  sig: 'acier',   name: 'Ordre de chevalerie', unit: 'chevalier', per: 1, hpB: 0.2, dmgB: 0.1, desc: 'Forme 1 chevalier d\'élite par niveau : +20 % PV, +10 % attaque.' },
    s_totem:   { kind: 'aura', sig: 'horde',   name: 'Totem de la Horde',   dmg: 0.15, rate: 0.1, spd: 0.1, desc: 'Bâtiments voisins : +15 % dégâts, attaque 10 % plus vite, +10 % vitesse par niveau.' },
    s_trophee: { kind: 'ench', sig: 'horde',   name: 'Trophée de guerre',   ench: { hp: 1.5, dmg: 1.5, crit: 0.15 }, desc: 'Une unité du bâtiment : PV x1,5, attaque x1,5 et +15 % de critique.' },
    // Cartes légendaires multicolores : seulement en battant un boss (tous les 10 ans)
    l_dragon:  { kind: 'bat',  leg: 1, kinds: ['bat', 'aura'], name: 'Nid du Grand Dragon', unit: 'dragon', per: 1, aura: { dmg: 0.15 }, desc: 'Forme 1 grand dragon par niveau (feu en zone, brûlure). Bâtiments voisins : +15 % dégâts par niveau.' },
    l_titan:   { kind: 'bat',  leg: 1, kinds: ['bat', 'aura'], name: 'Forge des Titans', unit: 'titan', per: 0.5, aura: { hp: 0.2 }, desc: 'Forme des titans (0,5 par niveau, arrondi au-dessus), 25 % d\'armure. Bâtiments voisins : +20 % PV par niveau.' },
    l_ange:    { kind: 'bat',  leg: 1, kinds: ['bat', 'aura'], name: 'Basilique céleste', unit: 'ange', per: 1, aura: { regen: 2 }, desc: 'Forme 1 ange par niveau (soigne 14 PV). Bâtiments voisins : 2 PV/s par niveau.' },
    l_tresor:  { kind: 'eco',  leg: 1, kinds: ['eco', 'aura'], name: 'Trésor des rois', gold: 4, aura: { hp: 0.15, dmg: 0.15 }, desc: '+4 or par an et par niveau. Bâtiments voisins : +15 % PV et dégâts par niveau.' },
    l_phare:   { kind: 'tour', leg: 1, kinds: ['tour', 'aura'], name: 'Phare du crépuscule', unit: 'phare', aura: { rate: 0.15 }, desc: 'Tour fixe : très longue portée, tirs en zone. Bâtiments voisins : attaquent 15 % plus vite par niveau.' },
    l_relique: { kind: 'ench', leg: 1, kinds: ['ench', 'tome'], name: 'Relique des anciens', ench: { hp: 2, dmg: 2, crit: 0.2, rebirth: 1 }, desc: 'Une unité du bâtiment : PV x2, attaque x2, +20 % de critique et renaît une fois.' },
    l_couronne:{ kind: 'sort', leg: 1, kinds: ['sort', 'eco'], name: 'Couronne ardente', fx: 'allLvl', desc: 'Tous vos bâtiments gagnent 1 niveau et vous gagnez 10 or.' },
    l_nexus:   { kind: 'aura', leg: 1, kinds: ['aura', 'tome'], name: 'Nexus des liens', hp: 0.1, dmg: 0.1, desc: 'Bâtiments voisins : leur compétence de lien est active sans la carte voisine requise, +10 % PV et dégâts par niveau.' },
  };

  const RIVALS = [
    { id: 'marais', de: 'du Clan du Marais', le: 'Le Clan du Marais',  name: 'Clan du Marais',     col: '#8cc152', mix: { gobelin: 6, soldat: 1, mage: 0.6 },   loot: ['terrier', 'hutte', 'brume', 'soif', 'necropole', 't_sacrifice', 'guilde', 'taverne', 'epines', 'incendie', 'reconversion'] },
    { id: 'givre', de: 'des Jarls du Givre', le: 'Les Jarls du Givre',   name: 'Jarls du Givre',     col: '#a6dcff', mix: { geant: 2, soldat: 2, archer: 1 },     loot: ['antre', 'totem', 'blizzard', 'coeur', 'baliste', 't_clone', 'glace', 'atelier', 'sanctuaire', 'seisme', 'heritage'] },
    { id: 'cendres', de: 'du Cercle des Cendres', le: 'Le Cercle des Cendres', name: 'Cercle des Cendres', col: '#ff7043', mix: { mage: 2, squelette: 3, soldat: 1 },   loot: ['pyro', 'autel', 'braises', 'phenix', 'brasero', 'tambour', 'repaire', 'rage', 't_eveil', 'meteore', 'baril'] },
    { id: 'bois', de: 'de la Meute des Bois', le: 'La Meute des Bois',    name: 'Meute des Bois',     col: '#d4a15a', mix: { loup: 4, archer: 2 },                 loot: ['taniere', 'bosquet', 'seve', 'hate', 'voliere', 't_expansion', 'etendard', 'ombre', 'recrues', 'assassinat', 'demolition'] },
    { id: 'acier', de: "de l'Ordre d'Acier", le: "L'Ordre d'Acier",   name: "Ordre d'Acier",      col: '#cfd3dd', mix: { chevalier: 2, soldat: 2, archer: 2 }, loot: ['ecurie', 'arsenal', 'tresor', 'mithril', 'monastere', 'mine', 'lanciers', 'catapulte', 'banque', 'sabotage', 'demolition'] },
  ];

  // Horde neutre : attaque deux fois par partie à la place d'une maison en guerre, butin spécial
  const HORDE = { id: 'horde', de: 'de la Horde sauvage', le: 'La Horde sauvage', name: 'Horde sauvage', col: '#c792ea', boost: 1.1,
    mix: { geant: 1, gobelin: 3, loup: 2, squelette: 2, mage: 1 },
    loot: ['lame', 'egide', 'soif', 'coeur', 'phenix', 'hate', 'mithril', 'epines', 'ombre', 't_clone', 't_sacrifice', 't_expansion', 't_eveil', 'foudre', 'reconversion'] };
  // Boss : tous les 10 ans à la place du rival. Victoire = 1 carte légendaire parmi 3.
  const LEGENDS = Object.keys(CARDS).filter(k => CARDS[k].leg);
  const BOSSES = [
    { id: 'b_liche', year: 10, name: 'Roi-Liche', le: 'Le Roi-Liche', de: 'du Roi-Liche', col: '#b39ddb', mix: { squelette: 4, mage: 1 }, boss: 'liche', necro: 0.4, loot: LEGENDS, isBoss: 1 },
    { id: 'b_wyrm', year: 20, pow: 1.25, name: 'Wyrm d\'obsidienne', le: 'Le Wyrm d\'obsidienne', de: 'du Wyrm d\'obsidienne', col: '#ff8a65', mix: { dragonnet: 2, gobelin: 3 }, boss: 'wyrm', loot: LEGENDS, isBoss: 1 },
    { id: 'b_colosse', year: 30, pow: 1.35, name: 'Colosse de fer', le: 'Le Colosse de fer', de: 'du Colosse de fer', col: '#90a4ae', mix: { chevalier: 1, soldat: 2, golem: 0.5 }, boss: 'colosse', loot: LEGENDS, isBoss: 1 },
  ];
  function bossFor(y) { return y > 0 && y % 10 === 0 ? BOSSES[(y / 10 - 1) % BOSSES.length].id : null; }
  // Cartes exclusives de chaque maison
  RIVALS.concat([HORDE]).forEach(r => { r.sig = Object.keys(CARDS).filter(k => CARDS[k].sig === r.id); });
  function rivalById(id) { return id === 'horde' ? HORDE : RIVALS.find(r => r.id === id) || BOSSES.find(r => r.id === id); }

  // Bénédictions annoncées par le prophète (an 6) et accordées à l'an 16
  const BLESSINGS = [
    { id: 'vie',     name: 'Seconde chance',  desc: '+1 vie.' },
    { id: 'or',      name: 'Coffres pleins',  desc: '+30 or.' },
    { id: 'renfort', name: 'Grand renfort',   desc: 'Tous vos bâtiments militaires gagnent 1 niveau.' },
    { id: 'sacre',   name: 'Sacre',           desc: 'Le château gagne 2 niveaux.' },
  ];

  // Calendrier des événements, après le combat de l'année indiquée
  const EVENTS = { 4: ['council'], 6: ['prophet'], 8: ['war'], 10: ['merchant'], 12: ['tower'], 14: ['council'], 19: ['tower'], 21: ['council'], 23: ['peace'], 25: ['merchant'] };
  function eventsFor(y) {
    if (EVENTS[y]) return EVENTS[y].slice();
    if (y > 25) { const e = []; if (y === 29 || (y >= 37 && (y - 37) % 11 === 0)) e.push('council'); if (y === 31 || (y >= 40 && (y - 40) % 11 === 0)) e.push('merchant'); return e; }
    return [];
  }
  const PRICE = { destr: 7, bat: 10, tour: 10, aura: 8, eco: 8, ench: 9, tome: 7, sort: 6 };

  const DECREES = [
    { id: 'tresor',  name: 'Trésor royal',     desc: '+3 or par an.' },
    { id: 'acier',  name: 'Acier trempé',     desc: 'Toutes vos unités : +15 % dégâts.' },
    { id: 'cuir',    name: 'Armures de cuir',  desc: 'Toutes vos unités : +15 % PV.' },
    { id: 'garde',   name: 'Garde royale',     desc: 'Le château forme 2 gardes de plus.' },
    { id: 'recrue',  name: 'Conscription',     desc: 'Chaque bâtiment militaire forme 1 unité de plus.' },
    { id: 'fertile', name: 'Terres fertiles',  desc: 'Les fermes rapportent 50 % de plus.' },
    { id: 'sentinelle', name: 'Sentinelles',   desc: 'Les tours de guet : +50 % dégâts et portée accrue.' },
  ];

  // Compétences des unités. need : carte voisine qui active le lien (null = toujours active)
  const SKILLS = {
    soldat:    { name: 'Mur de boucliers', need: 'archerie', desc: 'Avec une Archerie voisine : soldats +30 % PV.' },
    archer:    { name: 'Tir couvert',      need: 'caserne',  desc: 'Avec une Caserne voisine : archers +30 % attaque et +15 % portée.' },
    garde:     { name: 'Garde du roi',     need: 'militaire', desc: 'Gardes +10 % PV et attaque par bâtiment militaire voisin du château.' },
    chevalier: { name: 'Charge',           need: 'ferme',    desc: 'Premier coup x3. Avec une Ferme voisine (montures) : +1 chevalier.' },
    loup:      { name: 'Meute',            need: 'bosquet',  desc: '+10 % attaque par loup allié proche (max +50 %). Avec un Bosquet sacré voisin : +1 loup.' },
    gobelin:   { name: 'Pillage',          need: null,       desc: 'Chaque ennemi achevé par un gobelin rapporte 1 or (max 10 par combat).' },
    geant:     { name: 'Gardien',          need: 'militaire', desc: 'Les unités des bâtiments militaires voisins de l\'Antre : +20 % PV.' },
    mage:      { name: 'Embrasement',      need: 'autel',    desc: 'Ses coups brûlent : 2 dégâts/s pendant 3 s. Brûlure x2 avec un Autel des braises voisin.' },
    tour:      { name: 'Vigie',            need: 'archerie', desc: '+25 % attaque par Archerie voisine.' },
    faucon:    { name: 'Œil perçant',      need: 'tour',     desc: '20 % de critique. +1 faucon par Tour de guet voisine.' },
    moine:     { name: 'Soins',            need: 'chapelle', desc: 'Soigne 6 PV à l\'allié le plus blessé à portée. Soins x2 avec une Chapelle voisine.' },
    baliste:   { name: 'Carreaux lourds',  need: 'forge',    desc: '+50 % attaque avec une Forge voisine.' },
    brasero:   { name: 'Braises',          need: 'mine',     desc: 'Ses flammes brûlent (3 dégâts/s, 3 s). Portée +30 % avec une Mine voisine (charbon).' },
    lancier:   { name: 'Piques',           need: 'caserne',  desc: 'Dégâts x2 contre les grandes unités. +1 lancier avec une Caserne voisine.' },
    assassin:  { name: 'Ombre',            need: 'marche',   desc: 'Vise d\'abord les tireurs. +20 % de critique avec un Marché voisin (informateurs).' },
    golem:     { name: 'Pierre vivante',   need: 'mine',     desc: 'Subit 30 % de dégâts en moins. +1 golem avec une Mine voisine.' },
    dragonnet: { name: 'Souffle',          need: 'brasero',  desc: 'Ses flammes brûlent (2 dégâts/s). Brûlure x2 avec un Brasero voisin.' },
    givrier:   { name: 'Gel',              need: 'totem',    desc: 'Ralentit de 50 % pendant 1,5 s. Portée +30 % avec un Totem de givre voisin.' },
    catapulte: { name: 'Fracas',           need: 'arsenal',  desc: 'Zone de 40. Zone +50 % avec un Arsenal voisin.' },
    squelette: { name: 'Relève',           need: null,       desc: '30 % de chance de se relever une fois.' },
  };

  const START_DECK = ['caserne', 'caserne', 'archerie', 'archerie', 'ferme', 'marche', 'forge', 'chapelle', 'tour', 'prosperite', 'benediction', 'couronne', 'lame', 'egide', 't_expansion'];

  // Générateur pseudo-aléatoire déterministe
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function neighbours(i) {
    const r = Math.floor(i / GRID), c = i % GRID, out = [];
    // Voisinage en croix : haut, bas, gauche, droite
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < GRID && cc >= 0 && cc < GRID) out.push(rr * GRID + cc);
    }
    return out;
  }

  // Réglages de partie
  const DIFFS = [
    { id: 'facile',    name: 'Facile',    m: 0.62, gold: 10 },
    { id: 'normal',    name: 'Normal',    m: 0.78, gold: 5 },
    { id: 'difficile', name: 'Difficile', m: 0.88, gold: 5 },
    { id: 'legende',   name: 'Légende',   m: 0.95, gold: 0 },
  ];
  const DEFAULT_OPTS = { diff: 'normal', years: 25, lives: 3 };
  function diffOf(s) { return DIFFS.find(d => d.id === ((s && s.opts) || DEFAULT_OPTS).diff) || DIFFS[1]; }
  function yearsOf(s) { return ((s && s.opts) || DEFAULT_OPTS).years || YEARS; }

  function newGame(seed, opts) {
    opts = Object.assign({}, DEFAULT_OPTS, opts || {});
    seed = seed == null ? Math.floor(Math.random() * 1e9) : seed;
    const grid = Array.from({ length: GRID * GRID }, () => null);
    const unlocked = Array.from({ length: GRID * GRID }, (_, i) => {
      const r = Math.floor(i / GRID), c = i % GRID;
      return Math.abs(r - 2) <= 1 && Math.abs(c - 2) <= 1;
    });
    grid[CENTER] = { id: 'chateau', lvl: 1 };
    grid[CENTER + GRID] = { id: 'caserne', lvl: 1 };
    const s = {
      v: 1, seed, opts, year: 1, lives: opts.lives, gold: (DIFFS.find(d => d.id === opts.diff) || DIFFS[1]).gold, grid, unlocked, extraPlots: 0,
      deck: START_DECK.slice(), hand: [], played: false, rerolls: 0,
      decrees: [], pending: [], attacker: null, phase: 'plan', over: false, won: false, best: 0,
      log: [],
    };
    initWar(s);
    startYear(s, true);
    return s;
  }

  function initWar(s) {
    if (s.war) return;
    s.war = pickN(s, RIVALS.map(r => r.id), 3);
    const yrs = []; while (yrs.length < 2) { const y = 7 + Math.floor(rand(s) * 16); if (!yrs.includes(y) && y !== 8 && y !== 23 && y % 10) yrs.push(y); }
    s.hordeYears = yrs; s.queue = []; s.freePlots = 0;
  }
  // Met à niveau une sauvegarde d'une version précédente
  function migrate(s) {
    initWar(s);
    if (!s.opts) s.opts = Object.assign({}, DEFAULT_OPTS);
    if (!s.queue) s.queue = [];
    if (s.freePlots == null) s.freePlots = 0;
    s.deck = s.deck.filter(id => CARDS[id] && !CARDS[id].sig && !CARDS[id].leg);
    if (s.phase === 'decree') { s.phase = 'event'; s.queue = ['council']; }
    s.grid.forEach(b => { if (b && b.ench) { b.enchs = [b.ench]; delete b.ench; } });
    if (s.attacker !== 'horde' && !rivalById(s.attacker)) s.attacker = s.war[0];
    return s;
  }
  function rand(s) { const f = rng(s.seed); s.seed = (s.seed * 1103515245 + 12345) >>> 0; return f(); }
  function pickN(s, arr, n) {
    const pool = arr.slice(), out = [];
    while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rand(s) * pool.length), 1)[0]);
    return out;
  }

  function ecoGold(s, i) { const c = { ...s, grid: s.grid.map((b, k) => (k === i || !b || CARDS[b.id]?.kind !== 'eco') ? b : null), decrees: s.decrees }; return income(c) - 4 - 3 * s.decrees.filter(d => d === 'tresor').length; }
  function income(s) {
    let g = 4;
    const fert = s.decrees.includes('fertile') ? 1.5 : 1;
    s.grid.forEach((b, i) => {
      if (!b || !CARDS[b.id] || CARDS[b.id].kind !== 'eco') return;
      const c = CARDS[b.id];
      g += Math.round(c.gold * b.lvl * (b.id === 'ferme' ? fert : 1));
      if (c.perAdj) g += c.perAdj * b.lvl * neighbours(i).filter(n => s.grid[n]).length;
      if (c.interest) g += Math.min(5 * b.lvl, Math.floor((s.gold || 0) * c.interest));
    });
    g += 3 * s.decrees.filter(d => d === 'tresor').length;
    return g;
  }

  // Cartes de base (ni exclusives à une armée, ni légendaires) : elles peuvent sortir en « découverte »
  const BASE = Object.keys(CARDS).filter(k => !CARDS[k].sig && !CARDS[k].leg);
  function drawHand(s) {
    // 2 cartes de votre paquet + 1 carte découverte, tirée parmi toutes les cartes de base
    const deck = s.deck.filter(id => CARDS[id] && !CARDS[id].sig && !CARDS[id].leg);
    s.hand = pickN(s, deck.map((_, i) => i), 2).map(i => deck[i]);
    const pool = BASE.filter(id => !s.hand.includes(id));
    s.hand.push(pool[Math.floor(rand(s) * pool.length)]);
    s.disc = 2;
  }

  function startYear(s, first) {
    if (!first) s.gold += income(s);
    s.played = false;
    s.rerolls = 0;
    initWar(s);
    s.attacker = bossFor(s.year) || ((s.hordeYears || []).includes(s.year) ? 'horde' : s.war[Math.floor(rand(s) * s.war.length)]);
    if (s.blessing && s.year === 16) { applyBlessing(s, s.blessing); s.blessed = s.blessing; s.blessing = null; }
    drawHand(s);
    // La carte pillée l'an dernier doit être jouée cette année, en plus d'une carte de la main
    s.loot = s.fresh || null;
    s.fresh = null;
    s.phase = 'plan';
  }

  function applyBlessing(s, id) {
    if (id === 'vie') s.lives++;
    else if (id === 'or') s.gold += 30;
    else if (id === 'renfort') s.grid.forEach((b, i) => { if (b && isMil(s, i) && b.lvl < MAX_LVL) b.lvl++; });
    else if (id === 'sacre') s.grid[CENTER].lvl += 2;
  }
  function rerollCost(s) { return 2 + s.rerolls; }
  function plotCost(s) { return s.freePlots > 0 ? 0 : 3 + 2 * s.extraPlots; }
  function upgradeCost(b) { return 5 * b.lvl; }

  function canUnlock(s, i) {
    if (s.unlocked[i]) return false;
    return neighbours(i).some(n => s.unlocked[n]);
  }

  // h : indice dans la main (0 à 2) ou 'L' pour la carte butin
  function cardAt(s, h) { return h === 'L' ? s.loot : s.hand[h]; }

  // Peut-on jouer la carte h sur la case i (i optionnel pour les sorts sans cible) ?
  function canPlay(s, h, i) {
    if (s.phase !== 'plan') return false;
    if (h === 'L' ? !s.loot : s.played) return false;
    const id = cardAt(s, h); const c = CARDS[id]; if (!c) return false;
    if (c.demo) {
      const b = s.grid[i]; if (i == null || !b || b.id === 'chateau') return false;
      if (c.demo === 'heir') return isMil(s, i) && neighbours(i).some(n => n !== i && isMil(s, n) && s.grid[n].lvl < MAX_LVL);
      return true;
    }
    if (c.kind === 'sort' || c.kind === 'destr') {
      if (c.target) { const b = s.grid[i]; return !!(b && b.id !== 'chateau' && b.lvl < MAX_LVL); }
      if (c.fx === 'farms') return s.grid.some(b => b && b.id === 'ferme' && b.lvl < MAX_LVL);
      return true;
    }
    if (i == null || !s.unlocked[i]) return false;
    const b = s.grid[i];
    if (c.kind === 'ench') return !!b && unitCount(s, i) > 0 && enchList(b).length < MAX_ENCH;
    if (c.kind === 'tome') {
      if (!b) return false;
      if (c.tome === 'expand') return neighbours(i).some(n => !s.unlocked[n]);
      if (b.id === 'chateau') return false;
      if (c.tome === 'clone') return neighbours(i).some(n => s.unlocked[n] && !s.grid[n]);
      if (c.tome === 'eveil') return unitCount(s, i) > 0 && enchList(b).length < MAX_ENCH;
      return true;
    }
    if (!b) return true;
    return b.id === id && b.lvl < MAX_LVL;
  }

  // La carte h peut-elle être jouée quelque part ?
  function playable(s, h) {
    const c = CARDS[cardAt(s, h)]; if (!c) return false;
    if ((c.kind === 'sort' || c.kind === 'destr') && !c.target) return canPlay(s, h);
    return s.grid.some((_, i) => canPlay(s, h, i));
  }

  function play(s, h, i) {
    if (!canPlay(s, h, i)) return false;
    const id = cardAt(s, h); const c = CARDS[id];
    if (c.demo) {
      const b = s.grid[i], k = CARDS[b.id].kind;
      if (c.demo === 'gold') { s.gold += 5 * b.lvl; s.grid[i] = null; }
      else if (c.demo === 'baril') { s.pending.push('baril' + Math.min(MAX_LVL, b.lvl)); s.grid[i] = null; }
      else if (c.demo === 'heir') {
        const n = neighbours(i).filter(n => isMil(s, n) && s.grid[n].lvl < MAX_LVL).sort((a, z) => s.grid[z].lvl - s.grid[a].lvl)[0];
        const t = s.grid[n]; t.lvl = Math.min(MAX_LVL, t.lvl + Math.floor(b.lvl / 2)); t.enchs = enchList(t).concat(enchList(b)).slice(0, MAX_ENCH); delete t.ench; s.grid[i] = null;
      } else if (c.demo === 'swap') {
        const pool = Object.keys(CARDS).filter(x => CARDS[x].kind === k && x !== b.id && !CARDS[x].sig && !CARDS[x].leg);
        s.grid[i] = pool.length ? { id: pool[Math.floor(rand(s) * pool.length)], lvl: b.lvl, enchs: enchList(b) } : b;
        if (!s.grid[i].enchs.length || !CARDS[s.grid[i].id].unit) delete s.grid[i].enchs;
      }
    }
    else if (c.kind === 'destr') s.pending.push(id);
    else if (c.kind === 'sort') {
      if (c.fx === 'gold') s.gold += c.v;
      else if (c.fx === 'lvl') s.grid[i].lvl++;
      else if (c.fx === 'castle') s.grid[CENTER].lvl++;
      else if (c.fx === 'farms') s.grid.forEach(b => { if (b && b.id === 'ferme' && b.lvl < MAX_LVL) b.lvl++; });
      else if (c.fx === 'battle') s.pending.push(c.b);
      else if (c.fx === 'allLvl') { s.grid.forEach(b => { if (b && b.id !== 'chateau' && b.lvl < MAX_LVL) b.lvl++; }); s.gold += 10; }
    } else if (c.kind === 'ench') {
      const b = s.grid[i]; b.enchs = enchList(b).concat(id); delete b.ench;
    } else if (c.kind === 'tome') {
      const nb = neighbours(i);
      if (c.tome === 'expand') nb.filter(n => !s.unlocked[n]).slice(0, 2).forEach(n => { s.unlocked[n] = true; });
      else if (c.tome === 'clone') { const n = nb.find(n => s.unlocked[n] && !s.grid[n]); s.grid[n] = { id: s.grid[i].id, lvl: 1 }; }
      else if (c.tome === 'eveil') { const pool = Object.keys(CARDS).filter(k => CARDS[k].kind === 'ench'); const b = s.grid[i]; b.enchs = enchList(b).concat(pool[Math.floor(rand(s) * pool.length)]); delete b.ench; }
      else if (c.tome === 'sacrifice') { s.gold += 6 * s.grid[i].lvl; s.grid[i] = null; nb.forEach(n => { const x = s.grid[n]; if (x && x.id !== 'chateau' && x.lvl < MAX_LVL) x.lvl++; }); }
    } else {
      if (s.grid[i]) s.grid[i].lvl++; else s.grid[i] = { id, lvl: 1 };
    }
    if (h === 'L') s.loot = null;
    else { if (h === s.disc && !s.deck.includes(id)) s.deck.push(id); s.played = true; s.hand = []; }
    return true;
  }

  // Le butin ne peut être défaussé que s'il n'a aucun emplacement valable
  function discardLoot(s) { if (!s.loot || playable(s, 'L')) return false; s.loot = null; s.gold += 2; return true; }
  function ready(s) { return s.phase === 'plan' && s.played && !s.loot; }

  function pass(s) { if (s.played) return false; s.gold += 2; s.played = true; s.hand = []; return true; }
  function reroll(s) { const c = rerollCost(s); if (s.played || s.gold < c) return false; s.gold -= c; s.rerolls++; drawHand(s); return true; }
  function unlock(s, i) { const c = plotCost(s); if (!canUnlock(s, i) || s.gold < c) return false; s.gold -= c; s.unlocked[i] = true; if (s.freePlots > 0) s.freePlots--; else s.extraPlots++; return true; }
  function upgrade(s, i) {
    const b = s.grid[i]; if (!b || b.id === 'chateau' || b.lvl >= MAX_LVL) return false;
    const c = upgradeCost(b); if (s.gold < c) return false; s.gold -= c; b.lvl++; return true;
  }

  // Bonus reçus par une case de la part des auras voisines
  function buffsAt(s, i) {
    const out = { hp: 0, dmg: 0, regen: 0, rate: 0, necro: 0, spd: 0, champ: 0, burn: 0 };
    neighbours(i).forEach(n => {
      const b = s.grid[n]; if (!b) return; const c0 = CARDS[b.id]; if (!c0) return; const c = c0.kind === 'aura' ? c0 : c0.aura; if (!c) return;
      const m = b.id === 'forge' && adjHas(s, n, 'mine') ? 1.5 : 1;
      out.hp += (c.hp || 0) * b.lvl; out.dmg += (c.dmg || 0) * b.lvl * m; out.regen += (c.regen || 0) * b.lvl;
      out.rate += (c.rate || 0) * b.lvl; out.necro += (c.necro || 0) * b.lvl; out.spd += (c.spd || 0) * b.lvl; out.champ += (c.champ || 0) * b.lvl;
      out.burn = Math.max(out.burn, (c.burn || 0) * b.lvl);
    });
    out.necro = Math.min(0.9, out.necro);
    return out;
  }

  function adjHas(s, i, id) { return neighbours(i).some(n => s.grid[n] && s.grid[n].id === id); }
  function isMil(s, i) { const b = s.grid[i]; if (!b || b.id === 'chateau') return false; const c = CARDS[b.id]; return c && (c.kind === 'bat' || c.kind === 'tour'); }
  function adjCount(s, i, f) { return neighbours(i).filter(f).length; }

  // État de la compétence du bâtiment i : { type, skill, active, level }
  function skillInfo(s, i) {
    const b = s.grid[i]; if (!b) return null;
    const type = b.id === 'chateau' ? 'garde' : (CARDS[b.id] || {}).unit; if (!type) return null;
    const sk = SKILLS[type]; if (!sk) return null;
    let k = 0; const nx = sk.need !== null && adjHas(s, i, 'l_nexus');
    if (sk.need === null) k = 1;
    else if (type === 'garde' || type === 'geant') k = adjCount(s, i, n => isMil(s, n));
    else if (type === 'tour') k = adjCount(s, i, n => s.grid[n] && s.grid[n].id === 'archerie');
    else if (type === 'chevalier') k = 1; // la charge est toujours active, le lien ajoute un chevalier
    else if (type === 'faucon') k = adjCount(s, i, n => s.grid[n] && s.grid[n].id === 'tour');
    else k = adjHas(s, i, sk.need) ? 1 : 0;
    if (nx) k = Math.max(k, 1);
    const link = sk.need === null ? false : nx || (type === 'chevalier' ? adjHas(s, i, 'ferme') : type === 'loup' ? adjHas(s, i, 'bosquet') : k > 0);
    return { type, skill: sk, active: k > 0, link, k };
  }
  function linkCount(s) { let n = 0; s.grid.forEach((b, i) => { const x = skillInfo(s, i); if (x && x.link) n += Math.max(1, x.k); }); return n; }
  // Nombre de liens gagnés si la carte h est jouée sur la case i
  function linkGain(s, h, i) {
    if (!canPlay(s, h, i)) return 0;
    const c = JSON.parse(JSON.stringify(s)); play(c, h, i); return linkCount(c) - linkCount(s);
  }

  function unitCount(s, i) {
    const b = s.grid[i]; if (!b) return 0;
    if (b.id === 'chateau') return 1 + b.lvl + 2 * s.decrees.filter(d => d === 'garde').length;
    const c = CARDS[b.id];
    if (c.kind === 'tour') return 1;
    if (c.kind !== 'bat') return 0;
    let n = Math.ceil(c.per * b.lvl) + s.decrees.filter(d => d === 'recrue').length;
    const nx = adjHas(s, i, 'l_nexus');
    if ((c.unit === 'chevalier' && (nx || adjHas(s, i, 'ferme'))) || (c.unit === 'loup' && (nx || adjHas(s, i, 'bosquet')))) n++;
    if (c.unit === 'faucon') n += adjCount(s, i, x => s.grid[x] && s.grid[x].id === 'tour');
    if ((c.unit === 'lancier' && (nx || adjHas(s, i, 'caserne'))) || (c.unit === 'golem' && (nx || adjHas(s, i, 'mine')))) n++;
    neighbours(i).forEach(x => { const t = s.grid[x]; if (t && t.id === 'taverne') n += t.lvl; });
    return n;
  }

  // Liste des groupes de l'armée du joueur
  function playerArmy(s) {
    const gDmg = 0.15 * s.decrees.filter(d => d === 'acier').length;
    const gHp = 0.15 * s.decrees.filter(d => d === 'cuir').length;
    const sent = s.decrees.filter(d => d === 'sentinelle').length;
    const groups = [];
    s.grid.forEach((b, i) => {
      if (!b) return;
      const n = unitCount(s, i); if (!n) return;
      const type = b.id === 'chateau' ? 'garde' : CARDS[b.id].unit;
      const bf = buffsAt(s, i);
      let hpM = Math.max(0.3, 1 + bf.hp + gHp), dmgM = 1 + bf.dmg + gDmg, rngM = 1;
      if (CARDS[b.id] && CARDS[b.id].kind === 'tour') { hpM *= 1 + 0.5 * (b.lvl - 1); dmgM *= (1 + 0.5 * (b.lvl - 1)) * (1 + 0.5 * sent); rngM = 1 + 0.25 * sent; }
      if (type === 'garde') { hpM *= 1 + 0.1 * (b.lvl - 1); }
      const cc = CARDS[b.id]; if (cc) { hpM *= 1 + (cc.hpB || 0); dmgM *= 1 + (cc.dmgB || 0); }
      // Compétences liées aux cartes voisines
      const si = skillInfo(s, i); let burn = 1;
      if (si && si.link) {
        if (type === 'soldat') hpM *= 1.3;
        else if (type === 'archer') { dmgM *= 1.3; rngM *= 1.15; }
        else if (type === 'garde') { hpM *= 1 + 0.1 * si.k; dmgM *= 1 + 0.1 * si.k; }
        else if (type === 'tour') dmgM *= 1 + 0.25 * si.k;
        else if (type === 'mage') burn = 2;
        else if (type === 'baliste') dmgM *= 1.5;
        else if (type === 'brasero') rngM *= 1.3;
        else if (type === 'dragonnet') burn = 2;
        else if (type === 'givrier') rngM *= 1.3;
      }
      const critB = type === 'assassin' && si && si.link ? 0.2 : 0;
      const splashM = type === 'catapulte' && si && si.link ? 1.5 : 1;
      const healM = type === 'moine' && si && si.link ? 2 : 1;
      groups.push({ cell: i, type, n, hpM, dmgM, rngM, regen: bf.regen, ench: enchList(b), burn, rateM: 1 / (1 + bf.rate), necro: bf.necro, healM, spdM: 1 + bf.spd, champM: 1 + bf.champ, critB, splashM, burnAdd: bf.burn });
    });
    // Gardien : chaque Antre du géant protège les bâtiments militaires voisins
    s.grid.forEach((b, i) => {
      if (!b || !CARDS[b.id] || CARDS[b.id].unit !== 'geant') return;
      neighbours(i).forEach(n => { const g = groups.find(x => x.cell === n); if (g && isMil(s, n)) g.hpM *= 1.2; });
    });
    return groups;
  }

  const K = { a: 2.3, b: 1.9, c: 0.15, m: 0.05 };
  function enemyBudget(y) { return K.a + K.b * y + K.c * y * y; }
  const BOSS = { minions: 0.7, hp: 1, dmg: 1 };
  function enemyMult(y) { return 1 + K.m * (y - 1); }

  function enemyArmyFor(s) { return enemyArmy(s.attacker, s.year, diffOf(s).m); }
  function enemyArmy(rivalId, year, dm) {
    const rv = rivalById(rivalId);
    const B = enemyBudget(year) * (rv.boost || 1) * (dm || 1), m = enemyMult(year);
    const tot = Object.values(rv.mix).reduce((a, b) => a + b, 0);
    const groups = [];
    Object.entries(rv.mix).forEach(([type, w]) => {
      const n = Math.round(B * (w / tot) / UNITS[type].cost);
      if (n > 0) groups.push({ type, n, hpM: m, dmgM: m, rngM: 1, regen: 0 });
    });
    if (!groups.length) groups.push({ type: Object.keys(rv.mix)[0], n: 1, hpM: m, dmgM: m, rngM: 1, regen: 0 });
    if (rv.boss) {
      const P = rv.pow || 1;
      groups.forEach(g => { g.n = Math.max(1, Math.round(g.n * BOSS.minions * P)); g.necro = rv.necro || 0; });
      const f = enemyBudget(year) / enemyBudget(rv.year), d = dm || 1;
      groups.push({ type: rv.boss, n: 1, hpM: m * d * f * BOSS.hp * P, dmgM: m * d * Math.sqrt(f) * BOSS.dmg * Math.sqrt(P), rngM: 1, regen: 0, boss: 1 });
    }
    return groups;
  }

  // Statistiques effectives d'une unité avec ses multiplicateurs
  function unitStats(type, g) {
    const u = UNITS[type]; g = g || {};
    const hpM = g.hpM || 1, dmgM = g.dmgM || 1, rngM = g.rngM || 1;
    const o = { max: u.hp * hpM, hp: u.hp * hpM, dmg: u.dmg * dmgM, crit: (u.crit || 0) + (g.critB || 0), spd: u.spd * (g.spdM || 1), cd0: u.cd * (g.rateM || 1), armor: u.armor || 0, chill: u.chill || 0 };
    if (g.champ && g.ench && g.ench.length) { applyEnch(o, g.ench); if (g.champM > 1) { o.max *= g.champM; o.dmg *= g.champM; } }
    return { name: u.name, hp: Math.round(o.max), dmg: Math.round(o.dmg * 10) / 10, cd: Math.round(o.cd0 * 100) / 100, dps: Math.round(o.dmg * (1 + o.crit) / o.cd0 * 10) / 10,
      crit: Math.round(o.crit * 100), rng: Math.round(u.rng * rngM), spd: Math.round(o.spd), splash: u.splash ? Math.round(u.splash * (g.splashM || 1)) : 0, cost: u.cost, regen: g.regen || 0, fixed: !!u.fixed,
      heal: Math.round((u.heal || 0) * (g.healM || 1) * hpM * 10) / 10, steal: o.steal || 0, chill: o.chill || 0, armor: o.armor || 0, rebirth: o.rebirth || 0, thorns: o.thorns || 0, dodge: o.dodge || 0, poison: o.poison || 0 };
  }

  function armyPower(groups) {
    return Math.round(groups.reduce((a, g) => { const u = UNITS[g.type]; return a + g.n * Math.sqrt(u.hp * g.hpM * (u.dmg * g.dmgM / u.cd)); }, 0));
  }

  // Applique un enchantement à une unité de combat (ou à une fiche de stats)
  // Plusieurs enchantements se cumulent sur le même champion : les bonus s'additionnent
  // (2 Égides = PV x5, pas x9), l'armure suit des rendements décroissants, chaque Plume = 1 renaissance.
  function applyEnch(o, ids) {
    ids = [].concat(ids || []).filter(id => CARDS[id] && CARDS[id].ench);
    if (!ids.length) return o;
    let hp = 1, dmg = 1, spd = 1, speed = 1, crit = 0, steal = 0, chill = 0, keep = 1 - (o.armor || 0), rebirth = 0, thorns = 0, dodge = 0, poison = 0;
    ids.forEach(id => {
      const e = CARDS[id].ench;
      if (e.hp) hp += e.hp - 1;
      if (e.dmg) dmg += e.dmg - 1;
      if (e.spd) spd += e.spd - 1;
      if (e.rate) speed += 1 / e.rate - 1;
      crit += e.crit || 0; steal += e.steal || 0; thorns += e.thorns || 0; dodge = 1 - (1 - dodge) * (1 - (e.dodge || 0)); chill = Math.max(chill, e.chill || 0) + (chill && e.chill ? 1 : 0);
      if (e.armor) keep *= 1 - e.armor;
      rebirth += e.rebirth || 0; poison += e.poison || 0;
    });
    if (poison) { o.burnDps = Math.max(o.burnDps || 0, poison); o.poison = poison; }
    o.ench = ids.slice(); o.max *= hp; o.hp = o.max; o.dmg *= dmg; o.spd *= spd; o.cd0 /= speed;
    o.crit = Math.min(1, (o.crit || 0) + crit); o.steal = Math.min(1.5, steal); o.chill = Math.max(o.chill || 0, chill); o.armor = 1 - keep; o.rebirth = rebirth; o.thorns = thorns; o.dodge = Math.min(0.75, dodge);
    if (o.r) o.r *= 1.2 + 0.05 * Math.min(4, ids.length - 1);
    return o;
  }
  function enchList(b) { return b ? (b.enchs || (b.ench ? [b.ench] : [])) : []; }
  const MAX_ENCH = 5;

  const BIG = new Set(['geant', 'golem', 'chevalier', 'loup']);
  // ---------------- Combat ----------------
  function Battle(pGroups, eGroups, opts) {
    opts = opts || {};
    const R = rng(opts.seed || 1); this.R = R;
    this.t = 0; this.units = []; this.fx = []; this.done = false; this.win = null; this.pillage = 0;
    this.effects = opts.effects || []; this.pm = opts.pm || 1; this.fired = {};
    const self = this;
    function add(side, g, x, y, champ) {
      const u = UNITS[g.type];
      const hp = u.hp * g.hpM;
      const o = { side, type: g.type, x, y, hp, max: hp, dmg: u.dmg * g.dmgM, rng: u.rng * g.rngM, spd: u.spd * (g.spdM || 1), cd0: u.cd * (g.rateM || 1), cd: R() * u.cd, r: u.r, crit: (u.crit || 0) + (g.critB || 0), armor: u.armor || 0, chill: u.chill || 0, antiBig: u.antiBig, stalker: u.stalker,
        proj: u.proj, splash: u.splash ? u.splash * (g.splashM || 1) : 0, fixed: u.fixed, regen: g.regen || 0, tgt: null, rt: 0, alive: true, hit: 0, face: side === 'p' ? -1 : 1, slow: 0,
        charge: g.type === 'chevalier', burnDps: g.type === 'mage' || g.type === 'dragonnet' ? 2 * (g.burn || 1) : g.type === 'brasero' ? 3 : 0,
        heal: (u.heal || 0) * (g.healM || 1) * (g.hpM || 1), necro: g.necro || 0, burnT: 0, burnV: 0, revive: g.type === 'squelette' && R() < 0.3, boss: u.boss };
      if (g.type === 'dragon') o.burnDps = 4;
      if (g.burnAdd) o.burnDps = Math.max(o.burnDps, g.burnAdd);
      if (champ && g.ench && g.ench.length) { applyEnch(o, g.ench); if (g.champM > 1) { o.max *= g.champM; o.hp = o.max; o.dmg *= g.champM; } }
      self.units.push(o);
    }
    const H = FIELD_H, W = FIELD_W;
    pGroups.forEach(g => {
      const row = Math.floor(g.cell / GRID), col = g.cell % GRID;
      const cx = 36 + col * ((W - 72) / (GRID - 1));
      const cy = H / 2 + 46 + row * 40;
      for (let k = 0; k < g.n; k++) {
        if (g.type === 'tour') { add('p', g, cx, cy + 6, k === 0); continue; }
        const a = k * 2.4, rr = 5 + 4.2 * Math.sqrt(k);
        add('p', g, Math.min(W - 8, Math.max(8, cx + Math.cos(a) * rr)), Math.min(H - 8, cy + Math.sin(a) * rr * 0.7), k === 0);
      }
    });
    eGroups.forEach(g => {
      const u = UNITS[g.type];
      const ranged = u.rng > 40;
      for (let k = 0; k < g.n; k++) {
        const x = 14 + R() * (W - 28);
        const y = ranged ? 24 + R() * 70 : 90 + R() * 110;
        add('e', g, x, y);
      }
    });
    if (this.effects.includes('brume')) this.units.forEach(u => { if (u.side === 'e') { u.max *= 0.8; u.hp = u.max; } });
    if (this.effects.includes('recrues')) for (let k = 0; k < 6; k++) add('p', { type: 'soldat', hpM: 1, dmgM: 1, rngM: 1, n: 1 }, W / 2 + (k - 2.5) * 14, H / 2 + 120);
    if (this.effects.includes('chasse')) for (let k = 0; k < 6; k++) add('p', { type: 'loup', hpM: 1, dmgM: 1, rngM: 1, n: 1 }, W / 2 + (k - 2.5) * 14, H / 2 + 100);
    if (this.effects.includes('hiver')) this.units.forEach(u => { if (u.side === 'e') { u.max *= 0.9; u.hp = u.max; } });
    if (this.effects.includes('sabotage')) { const es = this.units.filter(u => u.side === 'e' && !u.boss); const k = Math.floor(es.length * 0.2); for (let j = 0; j < k; j++) { const v = es.splice(Math.floor(R() * es.length), 1)[0]; this.units.splice(this.units.indexOf(v), 1); } }
    if (this.effects.includes('incendie')) this.units.forEach(u => { if (u.side === 'e') { u.burnT = 8; u.burnV = 3 * this.pm; } });
    if (this.effects.includes('braises')) this.units.forEach(u => { if (u.side === 'e') { u.hp *= 0.7; } });
  }

  Battle.prototype.alive = function (side) { return this.units.filter(u => u.alive && u.side === side); };

  Battle.prototype.step = function (dt) {
    if (this.done) return;
    this.t += dt;
    const us = this.units, live = us.filter(u => u.alive);
    this.destroy();
    const slowE = (this.effects.includes('blizzard') && this.t < 10) || this.effects.includes('hiver') ? 0.5 : 1;
    for (const u of live) {
      if (!u.alive) continue;
      u.cd -= dt; if (u.hit > 0) u.hit -= dt; if (u.slow > 0) u.slow -= dt;
      if (u.burnT > 0) { u.burnT -= dt; this.hurt(u, u.burnV * dt, null, true); if (!u.alive) continue; }
      if (u.regen && u.hp < u.max) u.hp = Math.min(u.max, u.hp + u.regen * dt);
      u.rt -= dt;
      if (u.heal) {
        // Le moine suit les alliés et soigne le plus blessé à portée
        let best = null, bw = 0, near = null, nd = 1e9;
        for (const v of live) {
          if (!v.alive || v.side !== u.side || v === u) continue;
          const d = (v.x - u.x) ** 2 + (v.y - u.y) ** 2, miss = v.max - v.hp;
          if (d <= u.rng * u.rng && miss > bw) { bw = miss; best = v; }
          if (!v.fixed && d < nd) { nd = d; near = v; }
        }
        if (best && u.cd <= 0) { best.hp = Math.min(best.max, best.hp + u.heal); u.cd = u.cd0; this.fx.push({ k: 'heal', x1: u.x, y1: u.y, x2: best.x, y2: best.y, life: 0.25, side: u.side }); }
        if (near && nd > 900) { const d = Math.sqrt(nd); u.x += (near.x - u.x) / d * u.spd * dt; u.y += (near.y - u.y) / d * u.spd * dt; }
        continue;
      }
      if (!u.tgt || !u.tgt.alive || u.rt <= 0) {
        let best = null, bd = 1e9;
        for (const v of live) { if (!v.alive || v.side === u.side) continue; let d = (v.x - u.x) ** 2 + (v.y - u.y) ** 2; if (u.stalker && v.rng > 40 && !v.fixed) d *= 0.05; if (d < bd) { bd = d; best = v; } }
        u.tgt = best; u.rt = 0.4;
      }
      const t = u.tgt; if (!t) continue;
      const dx = t.x - u.x, dy = t.y - u.y, d = Math.sqrt(dx * dx + dy * dy) || 0.01;
      if (d > u.rng + u.r + t.r) {
        if (!u.fixed) {
          const sp = u.spd * (u.side === 'e' ? slowE : 1) * (u.slow > 0 ? 0.5 : 1) * dt;
          u.x += dx / d * sp; u.y += dy / d * sp;
        }
      } else if (u.cd <= 0) {
        u.cd = u.cd0;
        const crit = u.crit && this.R() < u.crit;
        let dmg = u.dmg * (crit ? 2 : 1);
        if (u.charge) { dmg *= 3; u.charge = false; }
        if (u.antiBig && BIG.has(t.type)) dmg *= 2;
        if (u.side === 'p' && this.t < 15 && this.effects.includes('rage')) dmg *= 1.4;
        if (u.type === 'loup') { let k = 0; for (const v of live) if (v !== u && v.alive && v.side === u.side && v.type === 'loup' && (v.x - u.x) ** 2 + (v.y - u.y) ** 2 < 2500) k++; dmg *= 1 + 0.1 * Math.min(5, k); }
        const dealt = this.hurt(t, dmg, u);
        if (u.burnDps) { t.burnT = 3; t.burnV = Math.max(t.burnV || 0, u.burnDps); }
        if (u.steal) u.hp = Math.min(u.max, u.hp + dealt * u.steal);
        if (u.chill) t.slow = u.chill;
        if (u.splash) for (const v of live) if (v !== t && v.alive && v.side === t.side && (v.x - t.x) ** 2 + (v.y - t.y) ** 2 < u.splash * u.splash) this.hurt(v, dmg * 0.6);
        this.fx.push({ k: u.proj ? 'shot' : 'hit', x1: u.x, y1: u.y, x2: t.x, y2: t.y, life: u.proj ? 0.18 : 0.12, side: u.side, splash: u.splash || 0, type: u.type, crit });
      }
    }
    // Séparation entre unités
    for (let i = 0; i < live.length; i++) {
      const a = live[i]; if (!a.alive) continue;
      for (let j = i + 1; j < live.length; j++) {
        const b = live[j]; if (!b.alive) continue;
        const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r, d2 = dx * dx + dy * dy;
        if (d2 < min * min && d2 > 0.0001) {
          const d = Math.sqrt(d2), push = (min - d) / 2, nx = dx / d, ny = dy / d;
          const wa = a.fixed ? 0 : (b.fixed ? 2 : 1), wb = b.fixed ? 0 : (a.fixed ? 2 : 1);
          a.x -= nx * push * wa; a.y -= ny * push * wa; b.x += nx * push * wb; b.y += ny * push * wb;
        }
      }
      a.x = Math.min(FIELD_W - 4, Math.max(4, a.x)); a.y = Math.min(FIELD_H - 4, Math.max(4, a.y));
    }
    this.fx = this.fx.filter(f => (f.life -= dt) > 0);
    const p = this.alive('p').length, e = this.alive('e').length;
    if (!e || !p || this.t > 75) {
      this.done = true;
      if (!e) this.win = true; else if (!p) this.win = false;
      else { const hp = side => this.alive(side).reduce((a, u) => a + u.hp, 0); this.win = hp('p') >= hp('e'); }
    }
  };

  // Cartes de destruction déclenchées au bon moment du combat
  Battle.prototype.destroy = function () {
    const ef = this.effects; if (!ef.length) return; const MAX_LVL = 5;
    const foes = () => this.units.filter(u => u.alive && u.side === 'e');
    const once = (k, t) => { if (!ef.includes(k) || this.fired[k] || this.t < t) return false; this.fired[k] = 1; return true; };
    const strongest = () => foes().sort((a, b) => b.max * b.dmg - a.max * a.dmg)[0];
    if (once('assassinat', 0.5)) { const v = strongest(); if (v) { this.fx.push({ k: 'bolt', x1: v.x, y1: v.y, life: 0.6, col: '#c792ea' }); this.hurt(v, v.boss ? v.max * 0.25 : v.hp + 1e6, null, true); } }
    if (once('seisme', 1)) { foes().forEach(v => { v.slow = 3; this.hurt(v, Math.min(v.max * 0.15, 150 * this.pm), null, true); }); this.fx.push({ k: 'quake', life: 0.8 }); }
    for (let L = 1; L <= MAX_LVL; L++) if (once('baril' + L, 2)) {
      const fs = foes(); let best = null, bn = -1;
      fs.forEach(a => { const n = fs.filter(b => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 < 2500).length; if (n > bn) { bn = n; best = a; } });
      if (best) { const x = best.x, y = best.y; fs.forEach(v => { if ((v.x - x) ** 2 + (v.y - y) ** 2 < 4900) this.hurt(v, 35 * L * this.pm, null, true); }); this.fx.push({ k: 'boom', x1: x, y1: y, life: 0.7 }); }
    }
    if (once('meteore', 3)) {
      const fs = foes(); let best = null, bn = -1;
      fs.forEach(a => { const n = fs.filter(b => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 < 2500).length; if (n > bn) { bn = n; best = a; } });
      if (best) { const x = best.x, y = best.y; fs.forEach(v => { if ((v.x - x) ** 2 + (v.y - y) ** 2 < 3600) this.hurt(v, 90 * this.pm, null, true); }); this.fx.push({ k: 'boom', x1: x, y1: y, life: 0.7 }); }
    }
    [2, 5, 8].forEach((t, j) => { if (ef.includes('foudre') && !this.fired['foudre' + j] && this.t >= t) { this.fired['foudre' + j] = 1; const v = strongest(); if (v) { this.fx.push({ k: 'bolt', x1: v.x, y1: v.y, life: 0.5, col: '#ffe066' }); this.hurt(v, Math.min(v.max * 0.35, 400 * this.pm), null, true); } } });
  };

  Battle.prototype.hurt = function (u, dmg, src, dot) {
    if (u.dodge && !dot && this.R() < u.dodge) return 0;
    if (u.armor) dmg *= 1 - u.armor;
    if (u.thorns && src && src.alive && !src.proj && !dot) { const back = dmg * u.thorns; src.hp -= back; if (src.hp <= 0) { src.alive = false; this.fx.push({ k: 'die', x1: src.x, y1: src.y, life: 0.5, side: src.side, type: src.type }); } }
    const dealt = Math.min(dmg, Math.max(0, u.hp));
    u.hp -= dmg; if (!dot) u.hit = 0.12;
    if (u.hp <= 0 && u.alive) {
      if (u.rebirth) { u.rebirth--; u.hp = u.max; this.fx.push({ k: 'reborn', x1: u.x, y1: u.y, life: 0.8, side: u.side }); return dealt; }
      if (u.revive) { u.revive = false; u.hp = u.max * 0.5; u.burnT = 0; this.fx.push({ k: 'reborn', x1: u.x, y1: u.y, life: 0.6, side: u.side }); return dealt; }
      if (src && src.type === 'gobelin' && src.side === 'p' && this.pillage < 10) this.pillage++;
      if (u.necro && u.type !== 'squelette' && this.R() < u.necro) this.spawn(u.side, 'squelette', u.x, u.y);
      u.alive = false; this.fx.push({ k: 'die', x1: u.x, y1: u.y, life: 0.5, side: u.side, type: u.type });
    }
    return dealt;
  };

  Battle.prototype.spawn = function (side, type, x, y) {
    const b = UNITS[type];
    this.units.push({ side, type, x, y, hp: b.hp, max: b.hp, dmg: b.dmg, rng: b.rng, spd: b.spd, cd0: b.cd, cd: b.cd, r: b.r, crit: b.crit || 0, regen: 0,
      tgt: null, rt: 0, alive: true, hit: 0, slow: 0, burnT: 0, burnV: 0, burnDps: 0, heal: 0, necro: 0, revive: false, raised: true });
    this.fx.push({ k: 'reborn', x1: x, y1: y, life: 0.5, side });
  };

  Battle.prototype.run = function (maxT) { while (!this.done && this.t < (maxT || 90)) this.step(1 / 30); return this.win; };

  function makeBattle(s) {
    const b = new Battle(playerArmy(s), enemyArmyFor(s), { seed: s.seed + s.year * 7919, effects: s.pending.slice(), pm: enemyMult(s.year) * diffOf(s).m });
    return b;
  }

  // Applique le résultat d'un combat. Renvoie les choix de butin (si victoire).
  function resolve(s, win, bonusGold) {
    s.gold += bonusGold || 0;
    s.pending = [];
    const rv = rivalById(s.attacker);
    let loot = null;
    s.queue = eventsFor(s.year);
    if (win) { s.gold += 3 + Math.floor(s.year / 3) + (rv.isBoss ? 10 : 0);
      loot = pickN(s, rv.loot.concat(rv.sig || []), 3); s.lootOpts = loot; s.log.push({ y: s.year, r: rv.id, w: 1 }); }
    else { s.lives--; s.log.push({ y: s.year, r: rv.id, w: 0 }); }
    s.best = Math.max(s.best, s.year);
    if (s.lives <= 0) { s.over = true; s.phase = 'over'; return { loot: null }; }
    s.phase = loot ? 'loot' : 'next';
    return { loot };
  }

  function takeLoot(s, id) { if (id) { if (!CARDS[id].sig && !CARDS[id].leg) s.deck.push(id); s.fresh = id; } s.phase = 'next'; }

  // ---- Événements ----
  function nextEvent(s) { return (s.queue || [])[0] || null; }
  function doneEvent(s) { (s.queue || []).shift(); }
  function prepareEvent(s) {
    const e = nextEvent(s); if (!e) return null;
    if (e === 'council' && !s.dOpts) s.dOpts = decreeChoices(s);
    if (e === 'prophet' && !s.blessing && !s.blessed) s.blessing = BLESSINGS[Math.floor(rand(s) * BLESSINGS.length)].id;
    if (e === 'war' && !s.warNew) { const free = RIVALS.map(r => r.id).filter(id => !s.war.includes(id)); if (free.length) { s.warNew = free[Math.floor(rand(s) * free.length)]; s.war.push(s.warNew); } }
    if (e === 'merchant' && !s.shop) {
      const pool = Array.from(new Set(RIVALS.flatMap(r => r.loot).concat(START_DECK)));
      s.shop = pickN(s, pool, 4).map(id => ({ id, price: PRICE[CARDS[id].kind] || 8, sold: false }));
    }
    if (e === 'tower' && !s.towerDone) { s.freePlots = (s.freePlots || 0) + 1; s.towerDone = true; }
    if (e === 'peace' && !s.peaceOpts) s.peaceOpts = s.war.length > 1 ? pickN(s, s.war, 2) : [];
    return e;
  }
  function finishEvent(s, choice) {
    const e = nextEvent(s);
    if (e === 'council') { if (choice) addDecree(s, choice); s.dOpts = null; }
    if (e === 'merchant') s.shop = null;
    if (e === 'war') s.warNew = null;
    if (e === 'tower') s.towerDone = false;
    if (e === 'peace') { if (choice && s.war.length > 1) s.war = s.war.filter(id => id !== choice); s.peaceOpts = null; }
    doneEvent(s);
  }
  function buy(s, k) {
    const it = s.shop && s.shop[k]; if (!it || it.sold || s.gold < it.price) return false;
    s.gold -= it.price; it.sold = true; s.deck.push(it.id); return true;
  }
  // Pour les simulations : résout les événements en prenant le premier choix
  function autoEvents(s) {
    while (prepareEvent(s)) {
      const e = nextEvent(s);
      if (e === 'merchant') s.shop.forEach((_, k) => buy(s, k));
      finishEvent(s, e === 'council' ? s.dOpts[0] : e === 'peace' ? s.peaceOpts[0] : null);
    }
  }

  function decreeChoices(s) { return pickN(s, DECREES.map(d => d.id), 3); }
  function needsDecree(s) { return false; } // remplacé par le calendrier d'événements
  function addDecree(s, id) { s.decrees.push(id); }

  function nextYear(s) {
    if (s.year >= yearsOf(s) && !s.won) { s.won = true; s.phase = 'victory'; return; }
    s.year++;
    startYear(s, false);
  }

  const api = { BASE, BOSSES, BOSS, LEGENDS, bossFor, K, GRID, CENTER, MAX_LVL, YEARS, FIELD_W, FIELD_H, UNITS, CARDS, RIVALS, HORDE, DIFFS, DEFAULT_OPTS, diffOf, yearsOf, enemyArmyFor, rivalById, migrate, BLESSINGS, EVENTS, DECREES, START_DECK, nextEvent, prepareEvent, finishEvent, buy, autoEvents,
    newGame, income, canPlay, playable, play, discardLoot, ready, cardAt, pass, reroll, rerollCost, unlock, canUnlock, plotCost, upgrade, upgradeCost,
    buffsAt, ecoGold, enchList, MAX_ENCH, unitCount, unitStats, SKILLS, skillInfo, linkGain, linkCount, playerArmy, enemyArmy, armyPower, Battle, makeBattle, resolve, takeLoot, decreeChoices,
    needsDecree, addDecree, nextYear, continueEndless: s => { s.year++; startYear(s, false); }, neighbours, rng };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Core = api;
})(this);
