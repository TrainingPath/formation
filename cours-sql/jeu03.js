/* Leçon 3 — « Le Registre », épisode 3 : ajouter des lignes, une ou plusieurs, et dans le bon ordre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Registre",
  titre: "Un dragon par ligne",
  decor: "tour",
  avant: "Tu as fabriqué FORTERESSE, une table dont les règles repoussent la Main grise. Mais elle est vide, et quatre dragons attendent dehors.",
  debut: "Cendrelune est coincée dans l'escalier. Vieux-Givre éternue des glaçons. Brise-Lame inonde le tapis. Tous les trois rentrent des grottes, et ils tombent de sommeil. « Un dragon inscrit dans le coffre, personne ne peut l'effacer », dit Isaure en te tendant sa plume. Dehors, la nuit tombe. Et la Main grise, elle aussi, sait écrire.",
  but: "Inscris les quatre dragons dans FORTERESSE avant minuit, sans une seule faute.",
  base: `
    CREATE TABLE FORTERESSE (numero INT PRIMARY KEY, dragon VARCHAR(40) NOT NULL UNIQUE, braises INT DEFAULT 100);`,
  etapes: [
    {
      type: "requete",
      recit: "Tison passe devant tout le monde. « Numéro un. Évidemment. » Et ses braises ? Isaure hausse les épaules : la table connaît déjà la valeur par défaut, inutile de la donner.",
      demande: "Ajoute la ligne de Tison, numéro 1, sans parler de ses braises.",
      tables: "FORTERESSE (numero, dragon, braises)",
      solution: "INSERT INTO FORTERESSE (numero, dragon)\nVALUES (1, 'Tison');",
      voir: "SELECT numero, dragon, braises FROM FORTERESSE;",
      attendu: { colonnes: ["numero", "dragon", "braises"], lignes: [[1, "Tison", 100]] },
      faux: [
        { t: "INSERT INTO FORTERESSE (numero, dragon) VALUES (1, 'tison');", non: "« tison », sans majuscule ? Le registre obéit à la lettre : pour lui, c'est quelqu'un d'autre." },
        { t: "INSERT INTO FORTERESSE (numero, dragon) VALUES (1, Tison);" },
        { t: "INSERT INTO FORTERESSE VALUES (1, 'Tison');" },
        { t: "INSERT INTO FORTERESSE (dragon) VALUES ('Tison');", non: "Tison est entré, mais sans numéro. Nomme aussi la colonne <code>numero</code>." }
      ],
      indices: [
        "Une seule commande ajoute des lignes. Le journal de la première nuit l'avait notée, à 23 h 55.",
        "Après le nom de la table, mets entre parenthèses les deux colonnes que tu remplis.",
        "Puis <code>VALUES</code>, et les deux valeurs dans le même ordre. Un texte se met entre apostrophes."
      ],
      reussite: "L'encre prend. Tison saute dans le coffre à pieds joints. « Cent braises ! Il fait bon, ici. Fermez derrière moi. »",
      trouve: "On nomme les colonnes qu'on remplit ; les autres prennent leur valeur par défaut."
    },
    {
      type: "toucher",
      recit: "Pour Cendrelune, Isaure avait préparé l'ordre. Mais sur la table, il y en a maintenant quatre. Trois ont été écrits par une autre main. L'encre tire sur le gris.",
      demande: "Touche le seul ordre qui inscrira Cendrelune, numéro 2, avec 80 braises.",
      tables: "FORTERESSE (numero, dragon, braises)",
      base: "INSERT INTO FORTERESSE VALUES (1, 'Tison', 100);",
      code: true,
      choix: [
        { t: "INSERT INTO FORTERESSE (numero, dragon, braises) VALUES (1, 'Cendrelune', 80);", non: "Le numéro 1 est celui de Tison. La clé primaire refuse." },
        { t: "INSERT INTO FORTERESSE (numero, dragon, braises) VALUES (2, 80, 'Cendrelune');", non: "Les valeurs suivent l'ordre des colonnes : avec celui-ci, le dragon s'appellerait « 80 »." },
        { t: "INSERT INTO FORTERESSE (numero, braises, dragon) VALUES (2, 80, 'Cendrelune');", oui: true },
        { t: "INSERT INTO FORTERESSE (numero, braises) VALUES (2, 80);", non: "Une ligne sans nom de dragon ? La colonne est obligatoire, la table refuse." }
      ],
      preuve: { lang: "sql", voir: "SELECT numero, dragon, braises FROM FORTERESSE;", attendu: { colonnes: ["numero", "dragon", "braises"], lignes: [[1, "Tison", 100], [2, "Cendrelune", 80]] } },
      indices: [
        "Pour chaque ordre, mets chaque valeur en face de la colonne qui a le même rang.",
        "L'un prend un numéro déjà servi, un autre oublie une colonne obligatoire.",
        "Les colonnes peuvent changer de place, tant que les valeurs les suivent."
      ],
      reussite: "Les trois autres papiers s'enflamment tout seuls. Cendrelune passe enfin l'escalier. Elle emporte la rampe.",
      trouve: "Les valeurs suivent l'ordre des colonnes nommées, quel que soit cet ordre."
    },
    {
      type: "requete",
      recit: "Vingt-trois heures. Vieux-Givre et Brise-Lame se bousculent devant la porte. Elle ne s'ouvrira plus qu'une fois. « Ensemble, dit Isaure. D'un seul ordre. »",
      demande: "Inscris les deux dragons de la liste, d'un seul ordre.",
      tables: "FORTERESSE (numero, dragon, braises)",
      compare: { titre: "À inscrire", colonnes: ["numero", "dragon", "braises"], lignes: [[3, "Vieux-Givre", 5], [4, "Brise-Lame", 40]] },
      base: "INSERT INTO FORTERESSE VALUES (1, 'Tison', 100), (2, 'Cendrelune', 80);",
      solution: "INSERT INTO FORTERESSE (numero, dragon, braises)\nVALUES (3, 'Vieux-Givre', 5), (4, 'Brise-Lame', 40);",
      voir: "SELECT numero, dragon, braises FROM FORTERESSE;",
      attendu: { colonnes: ["numero", "dragon", "braises"], lignes: [[1, "Tison", 100], [2, "Cendrelune", 80], [3, "Vieux-Givre", 5], [4, "Brise-Lame", 40]] },
      faux: [
        { t: "INSERT INTO FORTERESSE (numero, dragon, braises) VALUES (3, 'Vieux-Givre', 5);", non: "La porte s'est refermée trop tôt : Brise-Lame est resté dehors, et il le fait savoir." },
        { t: "INSERT INTO FORTERESSE (numero, dragon, braises) VALUES (3, 'Vieux-Givre', 40), (4, 'Brise-Lame', 5);", non: "Tu as échangé leurs braises. Vieux-Givre est en train de fondre !" },
        { t: "INSERT INTO FORTERESSE (numero, dragon, braises) VALUES (3, 'Vieux-Givre', 5) (4, 'Brise-Lame', 40);" }
      ],
      indices: [
        "Un seul <code>INSERT INTO</code> peut porter plusieurs lignes.",
        "Chaque ligne a sa propre paire de parenthèses, avec ses trois valeurs.",
        "Un seul <code>VALUES</code>, et une virgule entre les deux paires de parenthèses."
      ],
      reussite: "Ils passent de front, dans un grand bruit d'écailles. Quatre dragons, quatre lignes. Le coffre ferme un œil, puis l'autre.",
      trouve: "Un seul <code>INSERT</code> peut ajouter plusieurs lignes, séparées par des virgules."
    },
    {
      type: "ordonner",
      recit: "Reste la garde de nuit. Une lanterne appartient à un veilleur, un veilleur à un étage. Et le registre refuse tout ce qui s'accroche dans le vide.",
      demande: "Mets les trois ordres dans le seul sens que le registre acceptera.",
      tables: "VEILLEUR.idEtage → ETAGE, et LANTERNE.idVeilleur → VEILLEUR",
      base: `PRAGMA foreign_keys = ON;
        CREATE TABLE ETAGE (idEtage INT PRIMARY KEY, nom VARCHAR(40));
        CREATE TABLE VEILLEUR (idVeilleur INT PRIMARY KEY, nom VARCHAR(40), idEtage INT, FOREIGN KEY (idEtage) REFERENCES ETAGE(idEtage));
        CREATE TABLE LANTERNE (idLanterne INT PRIMARY KEY, idVeilleur INT, FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur));`,
      code: true,
      morceaux: [
        "INSERT INTO ETAGE (idEtage, nom) VALUES (12, 'Combles');",
        "INSERT INTO VEILLEUR (idVeilleur, nom, idEtage) VALUES (6, 'Barnabé', 12);",
        "INSERT INTO LANTERNE (idLanterne, idVeilleur) VALUES (1, 6);"
      ],
      preuve: { lang: "sql", voir: "SELECT idLanterne, idVeilleur FROM LANTERNE;", attendu: { colonnes: ["idLanterne", "idVeilleur"], lignes: [[1, 6]] } },
      indices: [
        "Une ligne ne peut pas montrer du doigt une ligne qui n'existe pas encore.",
        "Cherche la table qui ne dépend d'aucune autre : on commence par elle.",
        "La lanterne attend son veilleur, et le veilleur attend son étage."
      ],
      reussite: "Étage, veilleur, lanterne : tout s'accroche. Là-haut, une lumière s'allume, et le vieux Barnabé agite la main.",
      trouve: "On écrit d'abord la ligne dont les autres dépendent."
    },
    {
      type: "requete",
      recit: "Minuit moins une. Des pas dans l'escalier. « Il manque un gardien ! souffle Isaure. Toi ! » Sur la liste, le numéro 8 est resté vide depuis toujours. Personne ne sait pourquoi.",
      demande: "Ajoute ta ligne : numéro 9, le nom de magicien de ton choix, et le serment « je veille ».",
      tables: "GARDIEN (numero, nom, serment)",
      base: `CREATE TABLE GARDIEN (numero INT PRIMARY KEY, nom VARCHAR(40) NOT NULL, serment VARCHAR(40));
        INSERT INTO GARDIEN VALUES (1, 'Isaure', 'je veille'), (2, 'Fulgence', 'je veille'), (3, 'Eudoxie', 'je veille'), (4, 'Anselme', 'je veille'), (5, 'Philomène', 'je veille'), (6, 'Barnabé', 'je veille'), (7, 'Sidoine', 'je veille');`,
      solution: "INSERT INTO GARDIEN (numero, nom, serment)\nVALUES (9, 'Nuit-Claire', 'je veille');",
      voir: "SELECT numero, CASE WHEN numero < 8 THEN nom ELSE 'toi' END AS nom, lower(trim(serment, ' .')) AS serment FROM GARDIEN;",
      attendu: { colonnes: ["numero", "nom", "serment"], lignes: [[1, "Isaure", "je veille"], [2, "Fulgence", "je veille"], [3, "Eudoxie", "je veille"], [4, "Anselme", "je veille"], [5, "Philomène", "je veille"], [6, "Barnabé", "je veille"], [7, "Sidoine", "je veille"], [9, "toi", "je veille"]] },
      faux: [
        { t: "INSERT INTO GARDIEN (numero, nom, serment) VALUES (8, 'Nuit-Claire', 'je veille');", non: "Le 8 ? La plume glisse, et l'encre s'efface à mesure. On dirait que ce numéro est à quelqu'un. Prends le 9." },
        { t: "INSERT INTO GARDIEN (numero, nom) VALUES (9, 'Nuit-Claire');", non: "Ta ligne est là, mais sans serment. Sans serment, la porte ne te connaît pas." },
        { t: "INSERT INTO GARDIEN (numero, serment) VALUES (9, 'je veille');" },
        { t: "INSERT INTO GARDIEN (numero, nom, serment) VALUES (9, Nuit-Claire, 'je veille');" }
      ],
      indices: [
        "Trois colonnes, trois valeurs, dans le même ordre.",
        "Le nombre s'écrit tel quel. Les deux textes, chacun entre apostrophes.",
        "Comme pour Tison : <code>INSERT INTO</code>, la table, les colonnes, <code>VALUES</code>, les valeurs."
      ],
      reussite: "Ton nom sèche sur la page. Dans l'escalier, les pas s'arrêtent. Un long silence. Puis ils redescendent, un à un."
    }
  ],
  fin: "À l'aube, les quatre dragons ronflent si fort que les vitres tremblent. Sur le couvercle, des dizaines de griffures grises : elle a tout essayé, et rien n'a cédé. Tison dort sur le dos, la couronne de travers. « J'étais immense, marmonne-t-il. Immense. »",
  acquis: "Tu sais ajouter des lignes, une ou plusieurs, et dans le bon ordre.",
  suite: "Son nom est à l'abri. Mais lui, qui le protège ? Au matin, les gardes vident leurs carnets sur la table : des traces grises partout, des colonnes à n'en plus finir, cent fois les mêmes mots. Pour deviner où elle frappera ce soir, il faudra ne garder que l'essentiel."
};
