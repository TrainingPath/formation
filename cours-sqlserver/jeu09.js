/* Leçon 9 — « Où tombe la fièvre », épisode 9 : INNER JOIN et son ON, LEFT JOIN, compter à travers un LEFT JOIN.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Le lit zéro",
  decor: "fievre-plan",
  decorFin: "fievre-debout",
  moteur: "sqlserver",
  avant: "32 767 : la somme de toutes les fièvres que la maison a fait tomber en cent ans. C'est aussi, au degré près, celle de la ligne sans nom. Tout est tombé sur la même personne. Et le registre dit qu'elle a un lit.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767), (10961, N'Brisquard', 1, 0), (10994, N'Pépite', 7, 5), (10997, N'Grêlon', 9, 5), (11002, N'Tubercule', 12, 2), (11003, N'Zinzolin', 3, 4), (11004, N'Bergamote', 5, 3), (11005, N'Marmotin', 10, 3);\nCREATE TABLE LIT (lit INT PRIMARY KEY, place NVARCHAR(40));\nINSERT INTO LIT VALUES (0, N'debout'), (1, N'contre la porte'), (3, N'près du lavabo'), (5, N'sous l''horloge'), (7, N'sous la fenêtre'), (9, N'dans le courant d''air'), (10, N'au coin'), (12, N'tout au fond');\nCREATE TABLE TASSE (idTasse INT PRIMARY KEY, lit INT, tisane NVARCHAR(20));\nINSERT INTO TASSE VALUES (1, 1, N'tilleul'), (2, 7, N'miel'), (3, 10, N'ortie'), (4, 3, N'violette'), (5, 10, N'ortie'), (6, 7, N'miel'), (7, 9, N'glaçons'), (8, 10, N'ortie'), (9, 1, N'verveine'), (10, 5, N'sans sel'), (11, 7, N'miel'), (12, 12, N'tilleul');",
  debut: "Minuit. La salle dort. Tu étales deux pages du registre sur la table : les patients d'un côté, les lits de l'autre. Tison tient la lanterne. Elle tremble un peu. « C'est le vent », dit-il. Il n'y a pas de vent. La Doyenne est restée. Elle dit qu'elle n'a pas sommeil.",
  but: "Trouve où est le lit que personne n'a jamais vu.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Une page dit qui dort dans quel lit. L'autre dit où se trouve chaque lit. Séparées, elles ne servent à rien. « Commence par quelqu'un que tu connais, chuchote Tison. Pépite. »",
      demande: "Complète : à quoi reconnaît-on que deux lignes vont ensemble ?",
      montre: ["SELECT p.nom, l.place", "FROM PATIENT AS p", "INNER JOIN LIT AS l ON @", "WHERE p.nom = N'Pépite';"],
      reponses: ["p.lit = l.lit", "l.lit = p.lit"],
      faux: [
        { t: "p.idPatient = l.lit", non: "Le numéro de Pépite n'est pas celui de son lit. Elle a le 10 994, et il n'y a pas dix mille lits." },
        { t: "lit = lit", non: "Lequel ? Les deux pages ont une colonne de ce nom. Mets devant l'initiale de chacune." },
        { t: "p.nom = l.place", non: "Elle ne s'appelle pas « sous la fenêtre ». On compare ce que les deux pages ont en commun." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Les deux pages ont une colonne en commun.",
        "On compare celle de l'une à celle de l'autre.",
        "Un surnom, un point, la colonne. De chaque côté du signe égal."
      ],
      reussite: "Pépite, sous la fenêtre. Tu lèves les yeux. Elle y est, le nez sur la vitre, à dessiner des dragons dans la buée. Elle devrait dormir. Mais au moins, le registre dit vrai.",
      trouve: "<code>INNER JOIN t ON a.cle = b.cle</code> : les lignes qui vont ensemble, et elles seules."
    },
    {
      type: "toucher", code: true,
      recit: "Autre piste. Bouillotte note chaque tasse qu'il apporte, et à quel lit. Cette semaine, quelqu'un n'en a pas eu une seule. Pour le voir, il faut garder tous les lits, même sans tasse.",
      demande: "Quelle jointure n'oublie aucun lit ?",
      montre: ["SELECT l.lit, t.tisane", "FROM LIT AS l", "@ TASSE AS t ON t.lit = l.lit", "WHERE l.lit < 2", "ORDER BY l.lit, t.tisane;"],
      choix: [
        { t: "INNER JOIN", non: "Un lit sans tasse n'a personne en face : il disparaît de la liste. Et c'est justement celui-là qu'on cherche." },
        { t: "LEFT JOIN", oui: true },
        { t: "JOIN", non: "Sans rien préciser, c'est un <code>INNER</code>. Le lit sans tasse a encore disparu." },
        { t: "LEFT", non: "La bonne direction, mais la phrase est coupée. Il manque un mot." }
      ],
      preuve: { lang: "sqlserver", sortie: "0 | NULL\n1 | tilleul\n1 | verveine" },
      indices: [
        "Les lits sont la table de gauche : celle du <code>FROM</code>.",
        "On veut toutes les lignes de gauche.",
        "En anglais, gauche se dit…"
      ],
      reussite: "Deux tasses pour Brisquard. En face du lit 0 : <code>NULL</code>. Bouillotte sert du thé à tout le monde, trois fois par jour, sans oublier personne. Sauf là. Comme s'il n'y avait pas pensé.",
      trouve: "<code>LEFT JOIN</code> garde toutes les lignes de gauche. À droite, <code>NULL</code> s'il n'y a rien."
    },
    {
      type: "requete",
      recit: "La Doyenne se penche. « Tu vas me compter les tasses, lit par lit. Tous les lits. » Elle a déjà deviné ce qu'elle va lire. Elle veut le voir écrit.",
      demande: "Pour chaque <code>lit</code> de <code>LIT</code>, montre son numéro et son nombre de tasses. Même s'il n'y en a pas.",
      tables: "LIT (lit, place) · TASSE (idTasse, lit, tisane)",
      solution: "SELECT l.lit, COUNT(t.lit) AS tasses\nFROM LIT AS l\nLEFT JOIN TASSE AS t ON t.lit = l.lit\nGROUP BY l.lit;",
      faux: [
        { t: "SELECT l.lit, COUNT(*) AS tasses\nFROM LIT AS l\nLEFT JOIN TASSE AS t ON t.lit = l.lit\nGROUP BY l.lit;", non: "Une tasse, au lit 0 ? <code>COUNT(*)</code> compte la ligne, même quand la droite est vide. Compte une colonne de droite." },
        { t: "SELECT l.lit, COUNT(t.lit) AS tasses\nFROM LIT AS l\nINNER JOIN TASSE AS t ON t.lit = l.lit\nGROUP BY l.lit;", non: "Le lit 0 s'est encore envolé. Il a pourtant droit à son zéro." },
        { t: "SELECT l.lit, COUNT(t.lit) AS tasses\nFROM LIT AS l\nLEFT JOIN TASSE AS t ON t.lit = l.lit;", non: "Compter, oui, mais par lit : il manque les paquets." }
      ],
      indices: [
        "La même jointure qu'à l'instant, qui garde tous les lits.",
        "Un paquet par lit.",
        "On compte une colonne de <code>TASSE</code> : les cases vides ne comptent pas."
      ],
      reussite: "Trois pour Pépite. Trois pour Marmotin, une par bouche. Et zéro pour le lit 0. Tu entoures le zéro. Tison l'entoure aussi, puis lui dessine des moustaches.",
      trouve: "<code>LEFT JOIN</code> et <code>COUNT(colonne de droite)</code> : zéro reste zéro."
    },
    {
      type: "requete",
      recit: "La lanterne ne tremble plus. Tison la tient à deux mains. Il ne reste qu'une chose à demander, et vous le savez tous les trois. Même la Doyenne, qui ne demande rien.",
      demande: "Montre la <code>fievre</code> du patient <em>sans nom</em>, et la <code>place</code> de son lit.",
      tables: "PATIENT (idPatient, nom, lit, fievre) · LIT (lit, place)",
      solution: "SELECT p.fievre, l.place\nFROM PATIENT AS p\nINNER JOIN LIT AS l ON p.lit = l.lit\nWHERE p.nom IS NULL;",
      faux: [
        { t: "SELECT p.fievre, l.place\nFROM PATIENT AS p\nINNER JOIN LIT AS l ON p.lit = l.lit\nWHERE p.nom = NULL;", non: "Une absence n'est égale à rien. Tu l'as appris la nuit des carnets." },
        { t: "SELECT p.fievre, l.place\nFROM PATIENT AS p\nINNER JOIN LIT AS l ON p.lit = l.lit;", non: "Toute la salle, lit par lit. Tu en cherches un seul." },
        { t: "SELECT p.fievre, l.place\nFROM PATIENT AS p, LIT AS l\nWHERE p.nom IS NULL;", non: "Une fièvre, et tous les lits de la maison. Rien ne dit lequel est le sien : il manque ce qui les relie." }
      ],
      indices: [
        "Les deux pages, reliées par le numéro du lit.",
        "Puis une condition sur le nom.",
        "Le nom est absent : on ne le compare pas, on le constate."
      ],
      reussite: "La case <code>place</code> tient en un mot : <em>debout</em>. Ce n'est pas un endroit. C'est comme ça qu'on se tient, quand on n'a pas de lit. Et qu'on n'en a jamais réclamé."
    }
  ],
  fin: "Tu relèves la tête. Dans la salle, tous les malades sont couchés. Trois personnes sont debout. La Doyenne, toi, et… Une main pose une tasse à côté du registre. Elle est brûlante. Et tu te rends compte que, dans cette maison, il n'y a pas de feu. Il n'y en a jamais eu.",
  acquis: "Tu sais relier deux tables, garder celles qui n'ont personne en face, et compter juste.",
  suite: "« Ça va ? » demande Bouillotte. Il attend ta réponse, comme toujours. Et pour la première fois, tu n'en trouves pas."
};
