/* Leçon 10 — « Le Registre », épisode 10 : relier des tables par leurs numéros.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "La Fileuse",
  decor: "ciel",
  avant: "Les phalènes coupent les fils qui relient les dragons à leurs magiciens. Dans trois nuits, le registre sera blanc. Quelqu'un, peut-être, saurait recoudre.",
  debut: "Cendrelune plonge entre deux montagnes. Isaure s'agrippe à toi, et Tison s'agrippe à tout le monde. Au fond de la gorge, une toile grande comme un lac. Au milieu, une araignée vieille comme la nuit, quatre paires de lunettes sur le nez. « Je couds ce qu'on me dit de coudre, grince la Fileuse. Exactement ce qu'on me dit. »",
  but: "Fais recoudre chaque dragon à son magicien, sans un point de travers.",
  base: `
    CREATE TABLE MAGE (idMage INT PRIMARY KEY, nom TEXT);
    INSERT INTO MAGE VALUES (1, 'Isaure'), (2, 'Fulgence'), (3, 'Eudoxie'), (4, 'Anselme'), (5, 'Philomène'), (6, 'Barnabé'), (7, 'Sidoine');
    CREATE TABLE DRAGON (idDragon INT PRIMARY KEY, nom TEXT, idMage INT);
    INSERT INTO DRAGON VALUES (11, 'Vieux-Givre', 6), (12, 'Brumaille', 4), (13, 'Cendrelune', 1), (14, 'Dorégueule', 2), (15, 'Brise-Lame', 5), (16, 'Tison', 8), (17, 'Embrun', 3), (18, 'Épine', 7);
    CREATE TABLE SOUVENIR (idSouvenir INT PRIMARY KEY, idDragon INT, souvenir TEXT);
    INSERT INTO SOUVENIR VALUES (1, 18, 'une rose en plein hiver'), (2, 14, 'un chapeau avalé'), (3, 16, 'une berceuse, tout en haut'), (4, 13, 'une course sous la pluie'), (5, 17, 'une addition fausse, un fou rire'), (6, 11, 'un feu, une nuit de gel'), (7, 15, 'une soupe renversée'), (8, 12, 'un livre lu à voix haute');`,
  etapes: [
    {
      type: "toucher",
      recit: "Deux tapisseries déchirées pendent dans le vide. Sur l'une, les dragons. Sur l'autre, les magiciens. Le long de la déchirure, des numéros. « Montre-moi d'abord un point, à la main », ordonne la Fileuse.",
      demande: "Touche le magicien de Vieux-Givre.",
      compare: { titre: "DRAGON (un morceau)", colonnes: ["idDragon", "nom", "idMage"], lignes: [[11, "Vieux-Givre", 6], [12, "Brumaille", 4], [14, "Dorégueule", 2]] },
      titre: "MAGE (un morceau)", colonnes: ["idMage", "nom"],
      choix: [
        { t: [2, "Fulgence"], non: "Le 2 est au bout de la ligne de Dorégueule. Suis celle de Vieux-Givre." },
        { t: [4, "Anselme"], non: "Le 4 est au bout de la ligne de Brumaille. Suis celle de Vieux-Givre." },
        { t: [6, "Barnabé"], oui: true },
        { t: [7, "Sidoine"], non: "Aucun dragon de ce morceau ne porte le 7. Regarde le bout de la ligne de Vieux-Givre." }
      ],
      indices: [
        "Chaque ligne de dragon se termine par le numéro de son magicien.",
        "Lis le numéro au bout de la ligne de Vieux-Givre.",
        "Cherche ce même numéro au début d'une ligne de magicien."
      ],
      reussite: "Le 6 : Barnabé ! Le plus vieux dragon, le plus vieux veilleur. Voilà pourquoi ces deux-là ronflent sur la même note.",
      trouve: "Le numéro <code>idMage</code> est des deux côtés : c'est là que passe le fil."
    },
    {
      type: "requete",
      recit: "« Compris. À toutes les pattes ! » Huit aiguilles se lèvent. Attention : si tu ne lui dis pas <strong>où</strong> passer le fil, la Fileuse coudra tout avec tout.",
      demande: "Affiche le nom de chaque dragon, puis celui de son magicien.",
      tables: "DRAGON (idDragon, nom, idMage), MAGE (idMage, nom)",
      solution: "SELECT DRAGON.nom, MAGE.nom FROM DRAGON\nJOIN MAGE ON DRAGON.idMage = MAGE.idMage;",
      attendu: { colonnes: ["nom", "nom"], lignes: [["Vieux-Givre", "Barnabé"], ["Brumaille", "Anselme"], ["Cendrelune", "Isaure"], ["Dorégueule", "Fulgence"], ["Brise-Lame", "Philomène"], ["Embrun", "Eudoxie"], ["Épine", "Sidoine"]] },
      faux: [
        { t: "SELECT DRAGON.nom, MAGE.nom FROM DRAGON JOIN MAGE;", non: "Cinquante-six coutures ! Chaque dragon a sept magiciens, et Fulgence se retrouve avec Tison dans les bras. Dis où passer le fil." },
        { t: "SELECT DRAGON.nom, MAGE.nom FROM DRAGON JOIN MAGE ON DRAGON.idDragon = MAGE.idMage;", non: "Rien ne se touche : tu as pris le numéro du dragon lui-même, au lieu de celui de son magicien." },
        { t: "SELECT nom, nom FROM DRAGON JOIN MAGE ON DRAGON.idMage = MAGE.idMage;" },
        { t: "SELECT MAGE.nom, DRAGON.nom FROM DRAGON JOIN MAGE ON DRAGON.idMage = MAGE.idMage;" }
      ],
      indices: [
        "On part d'une table, et on lui en accroche une autre.",
        "<code>JOIN</code> dit quelle table accrocher, <code>ON</code> dit par quel numéro.",
        "Les deux tables ont une colonne <code>nom</code> : mets le nom de la table devant, puis un point."
      ],
      reussite: "Les fils d'or se tendent. Cendrelune lit sa ligne, et ne bouge plus. Isaure. Tout ce temps côte à côte, et aucune des deux ne le savait. Isaure cache son visage dans les écailles.",
      trouve: "On relie deux tables avec <code>JOIN</code>, et <code>ON</code> dit par quel numéro."
    },
    {
      type: "requete",
      recit: "Une grosse voix roule dans l'écho : Fulgence, resté à la tour, crie dans un coquillage. « Et le mien ? Je veux le nom du mien ! Pas toute la tapisserie, je n'ai pas mes lunettes ! »",
      demande: "Affiche seulement le nom du dragon de Fulgence.",
      tables: "DRAGON (idDragon, nom, idMage), MAGE (idMage, nom)",
      solution: "SELECT d.nom FROM DRAGON d\nJOIN MAGE m ON d.idMage = m.idMage\nWHERE m.nom = 'Fulgence';",
      attendu: { colonnes: ["nom"], lignes: [["Dorégueule"]] },
      faux: [
        { t: "SELECT d.nom FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage;", non: "Tous les dragons à la fois ! Fulgence hurle qu'il n'a pas ses lunettes. Ne garde que sa ligne." },
        { t: "SELECT m.nom FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage WHERE m.nom = 'Fulgence';", non: "« Merci, je connais mon nom », gronde le coquillage. C'est celui du dragon qu'il veut." },
        { t: "SELECT d.nom FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage WHERE d.nom = 'Fulgence';", non: "Aucun dragon ne s'appelle Fulgence. C'est le nom du magicien qu'il faut tester." },
        { t: "SELECT d.nom FROM DRAGON d WHERE nom = 'Fulgence';" }
      ],
      indices: [
        "La même couture que tout à l'heure, puis un filtre.",
        "Le filtre se met à la fin, et porte sur la table des magiciens.",
        "Pour écrire moins, donne une lettre à chaque table : <code>DRAGON d</code>, <code>MAGE m</code>."
      ],
      reussite: "« Dorégueule ? Le gros doré qui a mangé mon chapeau ? » Un silence dans le coquillage. Puis un reniflement. « Dites-lui… dites-lui qu'il peut garder le chapeau. »",
      trouve: "Une fois les tables reliées, on filtre avec <code>WHERE</code>, comme d'habitude."
    },
    {
      type: "requete",
      recit: "« Un fil retient, dit la Fileuse. Deux fils ne lâchent jamais. Il me faut aussi leurs souvenirs. » Elle tire de l'ombre une troisième tapisserie. Au loin, un nuage blanc avale les étoiles.",
      demande: "Relie les trois tables : affiche le nom du magicien, celui de son dragon, puis leur souvenir.",
      tables: "MAGE (idMage, nom), DRAGON (idDragon, nom, idMage), SOUVENIR (idSouvenir, idDragon, souvenir)",
      solution: "SELECT m.nom, d.nom, s.souvenir FROM DRAGON d\nJOIN MAGE m ON d.idMage = m.idMage\nJOIN SOUVENIR s ON s.idDragon = d.idDragon;",
      attendu: { colonnes: ["nom", "nom", "souvenir"], lignes: [["Sidoine", "Épine", "une rose en plein hiver"], ["Fulgence", "Dorégueule", "un chapeau avalé"], ["Isaure", "Cendrelune", "une course sous la pluie"], ["Eudoxie", "Embrun", "une addition fausse, un fou rire"], ["Barnabé", "Vieux-Givre", "un feu, une nuit de gel"], ["Philomène", "Brise-Lame", "une soupe renversée"], ["Anselme", "Brumaille", "un livre lu à voix haute"]] },
      faux: [
        { t: "SELECT m.nom, d.nom, s.souvenir FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage JOIN SOUVENIR s;", non: "Chaque dragon a reçu les huit souvenirs, et ils se disputent. Il manque l'endroit où passer le deuxième fil." },
        { t: "SELECT d.nom, m.nom, s.souvenir FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage JOIN SOUVENIR s ON s.idDragon = d.idDragon;" },
        { t: "SELECT m.nom, d.nom, s.souvenir FROM DRAGON d JOIN MAGE m ON d.idMage = m.idMage JOIN SOUVENIR s ON s.idSouvenir = m.idMage;", non: "Les souvenirs sont mélangés : tu as cousu avec le numéro du souvenir. Prends celui du dragon." }
      ],
      indices: [
        "Une deuxième couture s'ajoute après la première, avec son propre <code>ON</code>.",
        "Le magicien se relie au dragon par <code>idMage</code>, le souvenir au dragon par <code>idDragon</code>.",
        "Un <code>FROM</code>, puis deux fois <code>JOIN … ON …</code>, une fois par table ajoutée."
      ],
      reussite: "Une course sous la pluie. Une soupe renversée. Un fou rire sur une addition fausse. Les souvenirs remontent le long des fils, et la gorge entière s'éclaire."
    }
  ],
  fin: "Sept dragons, sept magiciens, sept souvenirs. Au loin, dans la tour, six personnes se réveillent en même temps, une main sur le cœur. Isaure, elle, ne lâche plus le cou de Cendrelune. La Fileuse range ses aiguilles, une à une. « C'est cousu, dit-elle. Tout ce qui pouvait l'être. »",
  acquis: "Tu sais relier deux ou trois tables, et choisir ce que tu montres du résultat.",
  suite: "Tout ce qui pouvait l'être ? Tu recomptes. Il y avait huit dragons. Sur la tapisserie, tu en lis sept. La Fileuse hausse ses huit épaules : « Pas de correspondance, pas de point. » Quelqu'un manque dans ton résultat, et tu ne l'avais pas vu. Tison est devenu très silencieux."
};
