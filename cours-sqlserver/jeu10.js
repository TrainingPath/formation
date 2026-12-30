/* Leçon 10 — « Où tombe la fièvre », épisode 10 : sous-requête et moyenne, NOT EXISTS, MIN, et une table nommée avec WITH.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Moi ? Oh, ça va",
  decor: "fievre-couloir",
  decorFin: "fievre-mains",
  moteur: "sqlserver",
  avant: "Le lit 0, c'est « debout ». Cent ans de fièvres sont tombés sur quelqu'un qui n'a jamais eu de lit. Et Bouillotte vient de poser devant toi une tasse brûlante, dans une maison où il n'y a pas de feu.",
  base: "CREATE TABLE MESURE (heure INT, piece NVARCHAR(20), degres DECIMAL(4,1));\nINSERT INTO MESURE VALUES (20, N'cuisine', 24.0), (20, N'salle', 15.0), (20, N'entrée', 11.0), (21, N'cuisine', 14.0), (21, N'salle', 25.0), (21, N'entrée', 11.0), (22, N'cuisine', 13.0), (22, N'salle', 15.0), (22, N'entrée', 23.0);\nCREATE TABLE PRESENCE (heure INT, piece NVARCHAR(20), nom NVARCHAR(30));\nINSERT INTO PRESENCE VALUES (20, N'cuisine', N'Bouillotte'), (20, N'salle', N'Camphre'), (20, N'entrée', N'Margotin'), (21, N'cuisine', N'Tison'), (21, N'salle', N'Bouillotte'), (21, N'entrée', N'Camphre'), (22, N'cuisine', N'Tison'), (22, N'salle', N'Camphre'), (22, N'entrée', N'Bouillotte');\nCREATE TABLE PERSONNEL (idPersonne INT PRIMARY KEY, nom NVARCHAR(30), depuis SMALLINT);\nINSERT INTO PERSONNEL VALUES (1, N'Bouillotte', 1927), (14, N'Camphre', 1997), (15, N'Liseron', 2012), (16, N'Guimauve', 2020);\nCREATE TABLE CONGE (idPersonne INT, jour DATE);\nINSERT INTO CONGE VALUES (14, '2026-08-03'), (15, '2026-07-12'), (15, '2026-07-13'), (16, '2026-12-24');",
  debut: "Tu pourrais lui demander. Mais on n'annonce pas à quelqu'un qu'il a mal sans en être sûr. Il y a un thermomètre dans chaque pièce. Et Tison tient un carnet : qui était où, heure par heure. « C'est pour surveiller le gâteau », dit-il. On va croiser les deux.",
  but: "Prouve-le, avant d'aller lui parler.",
  etapes: [
    {
      type: "requete",
      recit: "Trois pièces, trois heures, neuf mesures. Certaines sont tièdes, d'autres glacées. « Dehors, il fait moins vingt, dit la Doyenne. Et personne ne chauffe. » Elle le découvre en le disant.",
      demande: "Montre <code>heure</code>, <code>piece</code> et <code>degres</code> des mesures plus chaudes que la moyenne de toutes les mesures.",
      tables: "MESURE (heure, piece, degres)",
      solution: "SELECT heure, piece, degres\nFROM MESURE\nWHERE degres > (SELECT AVG(degres) FROM MESURE);",
      faux: [
        { t: "SELECT heure, piece, degres\nFROM MESURE\nWHERE degres > AVG(degres);", non: "Dans un <code>WHERE</code>, on regarde une ligne à la fois : la moyenne n'y est pas. Va la chercher avec une autre requête, entre parenthèses." },
        { t: "SELECT heure, piece, degres\nFROM MESURE\nWHERE degres < (SELECT AVG(degres) FROM MESURE);", non: "Voilà les pièces glacées. On cherche l'inverse." },
        { t: "SELECT heure, piece, degres\nFROM MESURE\nWHERE degres > SELECT AVG(degres) FROM MESURE;", non: "La requête du dedans veut ses parenthèses. Sans elles, le registre croit que tu changes de phrase." }
      ],
      exige: { motif: "\\(\\s*select\\b", non: "Le résultat est bon, mais le nombre est écrit à la main. Demain, il aura changé. Laisse le registre le calculer." },
      indices: [
        "Une requête peut en contenir une autre.",
        "Celle du dedans rend un seul nombre : la moyenne.",
        "Elle se met entre parenthèses, après le signe « plus grand »."
      ],
      reussite: "Vingt heures : la cuisine. Vingt et une heures : la salle. Vingt-deux heures : l'entrée. La chaleur ne reste pas en place. Elle se promène.",
      trouve: "Une requête entre parenthèses rend une valeur, et l'on s'y compare."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième piste : le carnet des congés. Ici, tout le monde en prend. La Doyenne part une journée chaque été, pour aller voir la mer. Elle revient toujours avant midi.",
      demande: "Quel début trouve la personne qui n'en a jamais pris ?",
      montre: ["SELECT p.nom", "FROM PERSONNEL AS p", "WHERE @ (SELECT 1 FROM CONGE AS c", "  WHERE c.idPersonne = p.idPersonne);"],
      choix: [
        { t: "EXISTS", non: "Voilà ceux qui sont partis au moins un jour. On cherche l'autre." },
        { t: "NOT IN", non: "<code>IN</code> cherche une valeur dans une liste. Il lui faut quelque chose devant : laquelle ?" },
        { t: "NOT EXISTS", oui: true },
        { t: "p.idPersonne =", non: "Le <code>1</code> du dedans ne veut rien dire : il répond juste « il y a quelqu'un ». Ce n'est pas un numéro." }
      ],
      preuve: { lang: "sqlserver", sortie: "Bouillotte" },
      indices: [
        "Pour chaque personne, on regarde s'il existe au moins un congé.",
        "Et l'on garde celle pour qui il n'y en a pas.",
        "Deux mots : la négation d'abord."
      ],
      reussite: "Un seul nom : Bouillotte. Pas un jour. Quand on lui en parle, il répond toujours : « Et pour aller où ? » Ça fait rire tout le monde. Tu as ri, toi aussi.",
      trouve: "<code>EXISTS (…)</code> : il y a au moins une ligne. <code>NOT EXISTS (…)</code> : il n'y en a aucune."
    },
    {
      type: "requete",
      recit: "« Il était déjà là quand je suis arrivée, dit la Doyenne. Il était déjà vieux. » Elle fronce les sourcils, comme devant une addition qui ne tombe pas juste.",
      demande: "Montre le <code>nom</code> et l'année <code>depuis</code> de la personne qui est là depuis le plus longtemps.",
      tables: "PERSONNEL (idPersonne, nom, depuis)",
      solution: "SELECT nom, depuis\nFROM PERSONNEL\nWHERE depuis = (SELECT MIN(depuis) FROM PERSONNEL);",
      faux: [
        { t: "SELECT nom, MIN(depuis)\nFROM PERSONNEL;", non: "La plus petite année, oui, mais le nom de qui ? Il faut d'abord la connaître, puis chercher sa ligne." },
        { t: "SELECT nom, depuis\nFROM PERSONNEL\nWHERE depuis = (SELECT MAX(depuis) FROM PERSONNEL);", non: "Guimauve, arrivée en 2020. C'est la plus récente. Prends l'autre bout." },
        { t: "SELECT nom, depuis\nFROM PERSONNEL\nWHERE depuis = MIN(depuis);", non: "Un calcul sur toute la table ne tient pas dans un <code>WHERE</code>. Mets-le dans sa propre requête." }
      ],
      indices: [
        "L'année la plus petite : une requête la donne.",
        "On garde la ligne qui porte cette année-là.",
        "Une égalité, et une requête entre parenthèses."
      ],
      reussite: "Bouillotte, 1927. L'année de l'ouverture. « C'est une erreur, dit la Doyenne. Il aurait plus de cent ans. Il aurait… » Elle s'entend parler. Elle s'assoit.",
      trouve: "<code>WHERE x = (SELECT MIN(x) FROM t)</code> : la ligne entière du plus petit."
    },
    {
      type: "requete",
      recit: "Plus qu'à croiser. Les endroits chauds d'un côté, le carnet de Tison de l'autre. Si tu as raison, un seul nom suivra la chaleur partout où elle va.",
      demande: "Nomme <code>chaud</code>, avec <code>WITH</code>, les <code>heure</code> et <code>piece</code> au-dessus de la moyenne ; puis montre <code>heure</code>, <code>piece</code> et le <code>nom</code> de qui y était.",
      tables: "MESURE (heure, piece, degres) · PRESENCE (heure, piece, nom)",
      solution: "WITH chaud AS (\n  SELECT heure, piece FROM MESURE\n  WHERE degres > (SELECT AVG(degres) FROM MESURE)\n)\nSELECT c.heure, c.piece, p.nom\nFROM chaud AS c\nINNER JOIN PRESENCE AS p ON p.heure = c.heure AND p.piece = c.piece;",
      faux: [
        { t: "WITH chaud AS (\n  SELECT heure, piece FROM MESURE\n  WHERE degres > (SELECT AVG(degres) FROM MESURE)\n)\nSELECT c.heure, c.piece, p.nom\nFROM chaud AS c\nINNER JOIN PRESENCE AS p ON p.heure = c.heure;", non: "À vingt heures, il y avait du monde un peu partout. Il faut la même heure <em>et</em> la même pièce." },
        { t: "WITH chaud AS (\n  SELECT heure, piece FROM MESURE\n)\nSELECT c.heure, c.piece, p.nom\nFROM chaud AS c\nINNER JOIN PRESENCE AS p ON p.heure = c.heure AND p.piece = c.piece;", non: "Toutes les pièces, même les glacées. Ta table <code>chaud</code> porte mal son nom." },
        { t: "WITH chaud (\n  SELECT heure, piece FROM MESURE\n  WHERE degres > (SELECT AVG(degres) FROM MESURE)\n)\nSELECT c.heure, c.piece, p.nom\nFROM chaud AS c\nINNER JOIN PRESENCE AS p ON p.heure = c.heure AND p.piece = c.piece;", non: "Un petit mot manque, entre son nom et sa parenthèse : le même que pour un surnom." }
      ],
      exige: { motif: "^\\s*;?\\s*with\\b", non: "C'est juste. La Doyenne voudrait le lire en deux temps : d'abord ce qui est chaud, puis qui y était. Commence par <code>WITH</code>." },
      indices: [
        "Tu as déjà écrit la requête des endroits chauds. Donne-lui un nom.",
        "<code>WITH nom AS ( … )</code>, puis une requête qui s'en sert comme d'une table.",
        "Deux conditions relient les deux tables : l'heure, et la pièce."
      ],
      reussite: "Vingt heures, Bouillotte. Vingt et une heures, Bouillotte. Vingt-deux heures, Bouillotte. Tison referme son carnet tout doucement, comme on referme la porte d'une chambre."
    }
  ],
  fin: "Tu le trouves dans la buanderie, une pile de draps sur les bras. « C'est vous. » Il y a un long silence. « Moi ? dit Bouillotte. Oh, moi, ça va. » Et il s'en va plier ailleurs. Sur le bois de la table, là où il s'appuyait, il reste deux marques noires, en forme de mains.",
  acquis: "Tu sais glisser une requête dans une autre, chercher une absence, et donner un nom à une étape.",
  suite: "Il n'a pas nié. Il a changé de pièce. Quelqu'un d'autre, ici, le savait-il ? Quelqu'un qui ne le quitterait pas d'une semelle. Quelqu'un, mettons, de très encombrant."
};
