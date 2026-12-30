/* Leçon 18 — « Personne au numéro 47 », épisode 18 : CALL, DELIMITER, une procédure avec IN, une autre avec OUT.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Une phrase, dans le noir",
  decor: "veilleuse-couloir",
  decorFin: "veilleuse-lanternes",
  moteur: "mysql",
  avant: "Tison couvait l'œuf depuis deux heures, sans le dire. Madame Tiède, la sage-femme des dragons, l'a pris dans sa boîte chauffée. Il doit éclore à l'aube, dans le souffle de Vesprée, à l'avant du train. Entre les deux, il y a cinq wagons, et le Gobeur.",
  base: "CREATE TABLE OEUF (id INT PRIMARY KEY, wagon INT NOT NULL, degres INT NOT NULL);\nINSERT INTO OEUF VALUES (47, 5, 38);\nCREATE TABLE PASSAGE (idPassage INT AUTO_INCREMENT PRIMARY KEY, wagon INT NOT NULL);\nCREATE TABLE PORTE (numero INT PRIMARY KEY, entre VARCHAR(20), ouverte INT NOT NULL);\nINSERT INTO PORTE VALUES (1, '5 et 3', 1), (2, '3 et 2', 1), (3, '2 et 1', 0);\nDELIMITER $$\nCREATE PROCEDURE fermer(IN p_porte INT)\nBEGIN\n  UPDATE PORTE SET ouverte = 0 WHERE numero = p_porte;\nEND$$\nDELIMITER ;",
  debut: "Au wagon 1, une glacière claque. Des pas reviennent. Il ne marche plus comme un gros monsieur aimable. « À chaque wagon, dit Agrafe, il y a quatre choses à écrire, dans le bon ordre, sans lumière. On n'aura pas le temps. — Sauf si c'est déjà écrit », dit Flâne.",
  but: "Écris d'avance ce que tu n'auras pas le temps d'écrire.",
  etapes: [
    {
      type: "requete",
      recit: "Agrafe a rangé dans la base une procédure qui ferme une porte derrière soi. Elle s'appelle <code>fermer</code>, et veut un numéro de porte. « Il ne reste qu'à l'appeler. À voix basse. »",
      demande: "Appelle la procédure <code>fermer</code> pour la porte 1.",
      tables: "PORTE (numero, entre, ouverte)",
      solution: "CALL fermer(1);",
      voir: "SELECT * FROM PORTE;",
      faux: [
        { t: "SELECT fermer(1);", non: "<code>SELECT</code> interroge une fonction. Une procédure, on l'appelle." },
        { t: "CALL fermer;", non: "Fermer quoi ? Elle attend un numéro, entre parenthèses." },
        { t: "CALL fermer(2);", non: "Tu viens de fermer la porte de devant. Celle qu'il faut encore franchir." }
      ],
      indices: [
        "Un mot, le nom, et une valeur entre parenthèses.",
        "Ce mot veut dire « appeler ».",
        "Il n'a que quatre lettres."
      ],
      reussite: "Un déclic, derrière vous. « Trois écritures de moins, dit Agrafe. — Une seule phrase, dit Flâne. — C'est ce que je disais. — Non. » Elles sourient toutes les deux.",
      trouve: "<code>CALL nom(valeur);</code> lance une procédure déjà rangée dans la base."
    },
    {
      type: "toucher", code: true,
      recit: "« Il en faut une autre. » Agrafe la dicte, MySQL la coupe en deux et proteste : au premier point-virgule, il a cru que la phrase était finie. « Dis-lui d'abord où elle finira », dit Flâne.",
      demande: "Que mettre sur la première ligne ?",
      montre: ["@", "CREATE PROCEDURE compter()", "BEGIN", "  SELECT COUNT(*) FROM PORTE;", "END$$", "DELIMITER ;", "CALL compter();"],
      choix: [
        { t: "DELIMITER ;", non: "C'est déjà ce qu'il croit. La phrase s'arrêterait toujours au milieu." },
        { t: "BEGIN", non: "Il est déjà là, deux lignes plus bas : il ouvre le corps de la procédure. Il ne change pas le signe de fin." },
        { t: "DELIMITER $$", oui: true },
        { t: "CALL compter();", non: "On n'appelle pas ce qui n'est pas encore écrit." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Regarde la ligne <code>END$$</code> : quel est le nouveau signe de fin ?",
        "L'avant-dernière ligne remet l'ancien signe. La première fait le contraire.",
        "Le même mot, avec l'autre signe."
      ],
      reussite: "Cette fois, MySQL écoute jusqu'au bout. Trois portes. On n'entend plus de pas : il a trouvé la première fermée. Il réfléchit. C'est pire.",
      trouve: "<code>DELIMITER $$</code> avant une procédure, <code>DELIMITER ;</code> après."
    },
    {
      type: "requete",
      recit: "À chaque wagon : dire où est l'œuf, et noter le passage. Deux écritures, toujours les mêmes ; seul le wagon change. « Quatre fois à refaire, sans lumière. Une fois à écrire, avec. »",
      demande: "Crée <code>avancer(IN p_wagon INT)</code> : elle met <code>p_wagon</code> dans <code>wagon</code> de <code>OEUF</code>, puis insère <code>p_wagon</code> dans <code>PASSAGE (wagon)</code>.",
      tables: "OEUF (id, wagon, degres), PASSAGE (idPassage, wagon)",
      solution: "DELIMITER $$\nCREATE PROCEDURE avancer(IN p_wagon INT)\nBEGIN\n  UPDATE OEUF SET wagon = p_wagon;\n  INSERT INTO PASSAGE (wagon) VALUES (p_wagon);\nEND$$\nDELIMITER ;",
      ensuite: { titre: "Dans le noir", ordres: [{ nom: "CALL avancer(3)", t: "CALL avancer(3);" }, { nom: "CALL avancer(2)", t: "CALL avancer(2);" }] },
      voir: "SELECT p.idPassage, p.wagon, o.wagon AS oeuf FROM PASSAGE AS p, OEUF AS o;",
      faux: [
        { t: "CREATE PROCEDURE avancer(IN p_wagon INT)\nBEGIN\n  UPDATE OEUF SET wagon = p_wagon;\n  INSERT INTO PASSAGE (wagon) VALUES (p_wagon);\nEND;", non: "MySQL s'est arrêté au premier point-virgule. Change d'abord le signe de fin." },
        { t: "DELIMITER $$\nCREATE PROCEDURE avancer(IN p_wagon INT)\nBEGIN\n  UPDATE OEUF SET wagon = 3;\n  INSERT INTO PASSAGE (wagon) VALUES (3);\nEND$$\nDELIMITER ;", non: "Elle va toujours au wagon 3. Sers-toi de ce qu'on lui donne entre parenthèses." },
        { t: "DELIMITER $$\nCREATE PROCEDURE avancer(IN p_wagon INT)\nBEGIN\n  UPDATE OEUF SET wagon = p_wagon;\nEND$$\nDELIMITER ;", non: "L'œuf avance, mais aucun passage n'est noté. Il manque la seconde écriture." }
      ],
      indices: [
        "Le nouveau signe de fin, la procédure, l'ancien signe de fin.",
        "Le corps est entre <code>BEGIN</code> et <code>END</code> : deux ordres, chacun avec son point-virgule.",
        "Le nom entre parenthèses sert deux fois, à la place du numéro."
      ],
      reussite: "Trois. Deux. Chaque fois, une seule phrase, murmurée. Derrière vous, il enfonce une porte ; devant, l'œuf est déjà parti. « Où est-il ? » crie-t-il. Personne ne répond, évidemment.",
      trouve: "<code>CREATE PROCEDURE p(IN x INT) BEGIN … END$$</code> : on l'écrit une fois, on l'appelle cent."
    },
    {
      type: "requete",
      recit: "Madame Tiède serre la boîte. « Sa température ! Je ne vois rien. Il faut qu'on me la <em>dise</em>. » Une procédure sait aussi rendre quelque chose : elle le pose dans un tiroir qu'on lui tend.",
      demande: "Crée <code>prendre(OUT p_degres INT)</code> : elle range les <code>degres</code> de <code>OEUF</code> dans <code>p_degres</code>. Appelle-la avec <code>@t</code>, puis montre <code>@t</code>.",
      tables: "OEUF (id, wagon, degres)",
      solution: "DELIMITER $$\nCREATE PROCEDURE prendre(OUT p_degres INT)\nBEGIN\n  SELECT degres INTO p_degres FROM OEUF;\nEND$$\nDELIMITER ;\nCALL prendre(@t);\nSELECT @t;",
      faux: [
        { t: "DELIMITER $$\nCREATE PROCEDURE prendre(IN p_degres INT)\nBEGIN\n  SELECT degres INTO p_degres FROM OEUF;\nEND$$\nDELIMITER ;\nCALL prendre(@t);\nSELECT @t;", non: "Le tiroir est resté vide. Ou bien le paramètre ne sait qu'entrer, ou bien rien n'a été rangé dedans." },
        { t: "DELIMITER $$\nCREATE PROCEDURE prendre(OUT p_degres INT)\nBEGIN\n  SELECT degres FROM OEUF;\nEND$$\nDELIMITER ;\nCALL prendre(@t);\nSELECT @t;", non: "Le tiroir est resté vide. Ou bien le paramètre ne sait qu'entrer, ou bien rien n'a été rangé dedans." },
        { t: "DELIMITER $$\nCREATE PROCEDURE prendre(OUT p_degres INT)\nBEGIN\n  SELECT degres INTO p_degres FROM OEUF;\nEND$$\nDELIMITER ;\nCALL prendre(38);\nSELECT @t;", non: "Un nombre n'est pas un tiroir. Donne-lui une variable, avec son arobase." }
      ],
      indices: [
        "La même forme que la précédente, avec un paramètre qui sort.",
        "Dans le corps, un seul <code>SELECT</code>, avec le mot qui range.",
        "Ensuite, on appelle avec un tiroir vide, et on l'ouvre."
      ],
      reussite: "38. Ni plus ni moins. « Il va très bien », souffle Madame Tiède. « Il a même l'air de s'amuser. » Dans la boîte, on toque trois coups. Tison en toque trois aussi."
    }
  ],
  fin: "Wagon 2, celui de la musique. Hector est descendu, mais son tabouret est encore là, et sa partition. La porte du wagon 1 est fermée à clé. Derrière vous, celle du wagon 3 vole en éclats. Il est là, sans son gilet, sans son sourire, la glacière ouverte. Il en sort une buée blanche.",
  acquis: "Tu sais appeler une procédure, en écrire une, lui donner une valeur, et lui en demander une.",
  suite: "« Donne-le-moi, petit, dit-il à Tison. Il ne sentira rien. Il dormira. Ils dorment tous. » Dans la glacière, il y en a douze, bien rangés. Bleus de froid."
};
