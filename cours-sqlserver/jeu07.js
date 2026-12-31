/* Leçon 7 — « Où tombe la fièvre », épisode 7 : DATEDIFF et GETDATE, ISNULL, IIF, CONVERT et le format 103.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Joyeux anniversaire, toi",
  decor: "fievre-gateau",
  decorFin: "fievre-part",
  moteur: "sqlserver",
  avant: "Au bout de la salle, là où devrait être le lit 0, il y a un clou, et une chemise trempée, qui fume. Quelqu'un venait d'en changer. Et quelqu'un borde les malades avant toi.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL, entree DATE NOT NULL, dernierSoin DATE);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767, '1927-01-15', NULL), (10961, N'Brisquard', 1, 0, '1986-02-03', '2026-12-24'), (10994, N'Pépite', 7, 5, '2026-12-28', '2027-01-05'), (10997, N'Grêlon', 9, 5, '2027-01-02', '2027-01-05'), (11002, N'Tubercule', 12, 2, '2027-01-04', '2027-01-04'), (11003, N'Zinzolin', 3, 4, '2027-01-11', NULL), (11004, N'Bergamote', 5, 3, '2027-01-11', NULL);",
  debut: "Au matin, tu rouvres le registre à la ligne numéro 1. Date d'entrée : le 15 janvier 1927. Dehors, il neige. Le calendrier de la cuisine, lui, est ouvert au 15 janvier 2027. Tison regarde l'un, puis l'autre. Il ne sait pas compter jusque-là, mais il sait très bien ce que ça veut dire.",
  but: "Prépare une fête pour quelqu'un que personne ne connaît.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Demande-lui ! Demande-lui ! » Tison saute sur le registre, et laisse deux petites traces roussies. Nous sommes le 15 janvier 2027. Elle est entrée le 15 janvier 1927.",
      demande: "Que répond le registre ?",
      montre: ["SELECT DATEDIFF(year, entree, GETDATE()) AS annees", "FROM PATIENT", "WHERE idPatient = 1;"],
      reponses: ["100"],
      faux: [
        { t: "36525", non: "En jours, on n'en serait pas loin. Mais la fonction compte ce qu'on lui demande en premier : <code>year</code>." },
        { t: "2027", non: "C'est l'année où l'on est. On cherche ce qui sépare les deux dates." },
        { t: "-100", non: "La bonne distance, dans le mauvais sens. Elle va de la première date à la seconde." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "<code>DATEDIFF</code> mesure la distance entre deux dates.",
        "L'unité est le premier mot entre les parenthèses.",
        "De 1927 à 2027, en années."
      ],
      reussite: "Cent ans. Jour pour jour. Et dans l'entrée, sous la plaque, tu retrouves la même date, gravée toute petite : le jour de l'ouverture. « Un anniversaire ! » hurle Tison. Il voit déjà le gâteau.",
      trouve: "<code>DATEDIFF(unité, début, fin)</code> compte. <code>GETDATE()</code> dit l'instant présent."
    },
    {
      type: "toucher", code: true,
      recit: "Le gâteau a trois étages. Bouillotte l'a fait cuire, tu ne sais pas trop comment : il est resté assis à côté. Reste à écrire dessus. Mais à qui ? La case <code>nom</code> est vide.",
      demande: "Que mettre à la place du nom, quand il n'y en a pas ?",
      montre: ["SELECT CONCAT(N'Joyeux anniversaire, ', @) AS gateau", "FROM PATIENT", "WHERE idPatient = 1;"],
      choix: [
        { t: "nom", non: "« Joyeux anniversaire, »… et puis rien. On dirait que le pâtissier s'est enfui." },
        { t: "UPPER(nom)", non: "Une absence en majuscules reste une absence." },
        { t: "ISNULL(nom, N'toi')", oui: true },
        { t: "LEN(nom)", non: "La longueur d'un nom absent. Elle est absente aussi." }
      ],
      preuve: { lang: "sqlserver", sortie: "Joyeux anniversaire, toi" },
      indices: [
        "Il faut une fonction qui a un plan de secours.",
        "Elle prend deux valeurs : la première, et celle qui la remplace.",
        "Son nom veut dire « est absent »."
      ],
      reussite: "« Joyeux anniversaire, toi. » En sucre rose, un peu de travers. Bouillotte lit la phrase deux fois. « C'est joli », dit-il, et il va chercher des assiettes qui étaient déjà là.",
      trouve: "<code>ISNULL(x, y)</code> : <code>x</code>, ou <code>y</code> s'il est absent. <code>COALESCE</code> en accepte plusieurs."
    },
    {
      type: "requete",
      recit: "« Du gâteau pour ceux qui ont trois degrés ou moins, dit la Doyenne. Pour les autres, du bouillon. » Pépite gonfle les joues. Elle en a cinq, depuis avant-hier.",
      demande: "Montre le <code>nom</code>, puis <code>gâteau</code> si la <code>fievre</code> est d'au plus 3, et sinon <code>bouillon</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre, entree, dernierSoin)",
      solution: "SELECT nom, IIF(fievre <= 3, N'gâteau', N'bouillon') AS part\nFROM PATIENT;",
      faux: [
        { t: "SELECT nom, IIF(fievre < 3, N'gâteau', N'bouillon') AS part\nFROM PATIENT;", non: "Bergamote a trois degrés tout juste, et on lui retire son assiette. « Au plus trois », c'est trois compris." },
        { t: "SELECT nom, IIF(fievre <= 3, N'bouillon', N'gâteau') AS part\nFROM PATIENT;", non: "Tout à l'envers. Pépite trouve ça très bien. Le premier choix est pour quand c'est vrai." },
        { t: "SELECT nom, IF fievre <= 3 N'gâteau' ELSE N'bouillon' AS part\nFROM PATIENT;", non: "Dans une colonne, il faut une valeur. <code>IIF(…, …, …)</code> en rend une ; <code>CASE WHEN … THEN … ELSE … END</code> aussi." }
      ],
      indices: [
        "Une question, puis la réponse si c'est vrai, puis la réponse si c'est faux.",
        "<code>IIF</code> avec trois choses entre parenthèses, ou <code>CASE</code> en toutes lettres.",
        "« Au plus » : la limite est dedans."
      ],
      reussite: "Pour la ligne sans nom : bouillon. « Le jour de son anniversaire ? dit Tison. C'est triste. » Il coupe une seizième part, la pose au bout de la table, et plante l'étiquette dedans : « toi ».",
      trouve: "<code>IIF(condition, si vrai, si faux)</code>. <code>CASE</code> fait pareil, avec autant de cas qu'on veut."
    },
    {
      type: "requete", nomme: true,
      recit: "Tu as gardé une colonne pour la fin : la date du dernier soin. La Doyenne soigne tout le monde, chaque soir, sans exception. Elle y met un point d'honneur.",
      demande: "Montre le <code>nom</code> et, sous le nom <code>soin</code>, le <code>dernierSoin</code> au format jj/mm/aaaa (103), ou <code>jamais</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre, entree, dernierSoin)",
      solution: "SELECT nom, ISNULL(CONVERT(NVARCHAR, dernierSoin, 103), N'jamais') AS soin\nFROM PATIENT;",
      faux: [
        { t: "SELECT nom, CONVERT(NVARCHAR, dernierSoin, 103) AS soin\nFROM PATIENT;", non: "Les dates sont belles, mais les absences restent vides. Donne-leur un mot de secours." },
        { t: "SELECT nom, ISNULL(dernierSoin, N'jamais') AS soin\nFROM PATIENT;", non: "« jamais » n'est pas une date, et la colonne n'accepte que ça. Change d'abord la date en texte." },
        { t: "SELECT nom, ISNULL(CONVERT(NVARCHAR, dernierSoin), N'jamais') AS soin\nFROM PATIENT;", non: "Presque ! Il manque le numéro du format : ici, la date sort dans l'ordre du registre, l'année devant." }
      ],
      indices: [
        "D'abord changer la date en texte : <code>CONVERT(type, valeur, format)</code>.",
        "Le résultat peut être absent : tu sais quoi faire de ça.",
        "Deux fonctions, l'une dans l'autre."
      ],
      reussite: "Le 5 janvier pour Pépite, le 5 pour Grêlon. Pour Zinzolin et Bergamote : jamais. Et depuis dix jours, pas un seul soin. Quant à la ligne numéro 1… en cent ans : jamais."
    }
  ],
  fin: "« Jamais ? dit la Doyenne. » Elle s'arrête : c'était presque une question. « Jamais, reprend-elle plus bas. Je les ai tous soignés hier soir, un par un. Je dis la formule, et elle me répond. » Le registre, lui, ne ment pas. Au bout de la table, personne n'a touché à la seizième part.",
  acquis: "Tu sais mesurer le temps, remplacer une absence, choisir selon un cas, et habiller une date.",
  suite: "Le soir, la part a disparu, et l'assiette est propre. Tison a la bouche pleine, mais ce n'est pas lui. Il repose sa question. La fièvre, quand elle tombe, elle va bien quelque part. Et si on additionnait ?"
};
