/* Leçon 20 — « Personne au numéro 47 », épisode 20 : le projet : la table, la question, la variable et le IF, la procédure avec sa transaction.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Un œuf chacun",
  decor: "veilleuse-nid",
  decorFin: "veilleuse-couchette",
  moteur: "mysql",
  avant: "Le Gobeur est resté sur le quai de Trois-Soupirs, dans la neige. Dans sa glacière, il y avait douze œufs de dragon. Tes pièges les ont réveillés, et maintenant, ils ont froid. Un œuf vit quatre heures hors du nid. Et il n'y a pas de nid.",
  base: "CREATE TABLE PASSAGER (idPassager INT PRIMARY KEY, nom VARCHAR(40) NOT NULL) ENGINE=InnoDB;\nINSERT INTO PASSAGER VALUES (3, 'Zéphirine'), (21, 'Capitaine Ficelle'), (45, 'Docteur Ouate'), (46, 'Mademoiselle Virgule'), (48, 'Madame Tiède');\nCREATE TABLE OEUF (idOeuf INT PRIMARY KEY, couleur VARCHAR(20) NOT NULL, degres INT NOT NULL) ENGINE=InnoDB;\nINSERT INTO OEUF VALUES (1, 'rose', 20), (2, 'doré', 20), (3, 'vert', 20), (47, 'cuivre', 38);",
  debut: "Cinq heures. « Douze, dit Madame Tiède. Je n'ai que deux mains, et une boîte. » Tison s'est déjà couché sur trois d'entre eux. Il en dépasse de partout. « Il faudrait des gens, dit Flâne. Beaucoup de gens. Bien chauds. » Vous vous regardez tous. Vous êtes dans un train qui en est plein.",
  but: "Trouve un couveur pour chaque œuf avant l'aube.",
  etapes: [
    {
      type: "requete",
      recit: "« Je veux une table, dit Agrafe. Un œuf, un couveur. Un couveur, un œuf. Pas deux : on les écraserait. Et des gens qui existent. » Flâne approuve. Elles approuvent beaucoup, depuis cette nuit.",
      demande: "Crée <code>COUVEE</code> : <code>idOeuf</code>, entier, clé primaire ; <code>idPassager</code>, entier obligatoire, jamais deux fois le même, lié à <code>PASSAGER</code>.",
      tables: "PASSAGER (idPassager, nom)",
      solution: "CREATE TABLE COUVEE (\n  idOeuf INT PRIMARY KEY,\n  idPassager INT NOT NULL UNIQUE,\n  FOREIGN KEY (idPassager) REFERENCES PASSAGER(idPassager)\n) ENGINE=InnoDB;",
      ensuite: {
        titre: "On essaie",
        ordres: [
          { nom: "l'œuf 1 à Zéphirine", t: "INSERT INTO COUVEE (idOeuf, idPassager) VALUES (1, 3);" },
          { nom: "l'œuf 2 à Zéphirine aussi", t: "INSERT INTO COUVEE (idOeuf, idPassager) VALUES (2, 3);" },
          { nom: "l'œuf 2 au passager 99", t: "INSERT INTO COUVEE (idOeuf, idPassager) VALUES (2, 99);" }
        ]
      },
      voir: "SELECT idOeuf, idPassager FROM COUVEE;",
      faux: [
        { t: "CREATE TABLE COUVEE (\n  idOeuf INT PRIMARY KEY,\n  idPassager INT NOT NULL,\n  FOREIGN KEY (idPassager) REFERENCES PASSAGER(idPassager)\n) ENGINE=InnoDB;", non: "Zéphirine en a deux sur les genoux, et elle n'ose plus respirer. Un seul œuf par personne." },
        { t: "CREATE TABLE COUVEE (\n  idOeuf INT PRIMARY KEY,\n  idPassager INT NOT NULL UNIQUE\n) ENGINE=InnoDB;", non: "Le passager 99 couve l'œuf 2. Le passager 99 n'existe pas. Il manque le lien." }
      ],
      indices: [
        "Deux colonnes, puis la ligne du lien.",
        "La seconde colonne a deux règles de suite : obligatoire, et sans doublon.",
        "Le lien : clé étrangère, sa colonne, « fait référence à », la table et sa colonne."
      ],
      reussite: "Zéphirine a un œuf rose dans son chapeau. Le chapeau est très élégant. L'œuf aussi. Le reste est refusé, poliment, par le registre lui-même.",
      trouve: "Une règle dans la table vaut mieux que dix vérifications ailleurs."
    },
    {
      type: "requete", trie: true,
      base: "CREATE TABLE COUVEE (idOeuf INT PRIMARY KEY, idPassager INT NOT NULL UNIQUE, FOREIGN KEY (idPassager) REFERENCES PASSAGER(idPassager)); INSERT INTO COUVEE VALUES (1, 3), (47, 48);",
      recit: "Il faut réveiller les autres. Mais pas ceux qui couvent déjà : on ne dérange pas un couveur. « La liste de ceux qui ont les mains libres », dit Agrafe. « Et les genoux », ajoute Tison.",
      demande: "Montre le <code>nom</code> des passagers qui n'ont pas d'œuf dans <code>COUVEE</code>, de A à Z.",
      tables: "PASSAGER (idPassager, nom), COUVEE (idOeuf, idPassager)",
      solution: "SELECT p.nom FROM PASSAGER AS p LEFT JOIN COUVEE AS c ON c.idPassager = p.idPassager WHERE c.idOeuf IS NULL ORDER BY p.nom;",
      faux: [
        { t: "SELECT p.nom FROM PASSAGER AS p INNER JOIN COUVEE AS c ON c.idPassager = p.idPassager ORDER BY p.nom;", non: "Ceux-là ont déjà un œuf. On cherche ceux qui n'ont personne en face." },
        { t: "SELECT nom FROM PASSAGER ORDER BY nom;", non: "Tu réveilles tout le train, couveurs compris." },
        { t: "SELECT p.nom FROM PASSAGER AS p LEFT JOIN COUVEE AS c ON c.idPassager = p.idPassager WHERE c.idOeuf = NULL ORDER BY p.nom;", non: "Le vide ne se compare pas avec un signe égal." }
      ],
      indices: [
        "Garde tous les passagers, même sans œuf…",
        "… puis ne retiens que ceux qui n'ont rien en face.",
        "Exactement comme pour la valise rouge."
      ],
      reussite: "Le capitaine, le docteur, Mademoiselle Virgule. On frappe aux portes. Le docteur Ouate ne se réveille pas. On lui pose l'œuf dessus. Il ronfle. C'est, de loin, le plus chaud de tous.",
      trouve: "<code>LEFT JOIN … IS NULL</code>, ou <code>NOT EXISTS</code> : ceux qui n'ont rien."
    },
    {
      type: "toucher", code: true,
      base: "CREATE TABLE COUVEE (idOeuf INT PRIMARY KEY, idPassager INT NOT NULL UNIQUE); INSERT INTO COUVEE VALUES (1, 3);",
      recit: "« Douze fois la même chose, dit Flâne. Une procédure ! » Elle compte d'abord les œufs de la personne, dans une petite variable. Puis elle hésite. Que dit-on, juste après le <code>IF</code> ?",
      demande: "Quelle condition donne l'œuf seulement à quelqu'un qui n'en a pas encore ?",
      montre: ["DELIMITER $$", "CREATE PROCEDURE donner(IN p_oeuf INT, IN p_qui INT)", "BEGIN", "  DECLARE deja INT;", "  SELECT COUNT(*) INTO deja FROM COUVEE", "    WHERE idPassager = p_qui;", "  IF @ THEN", "    INSERT INTO COUVEE VALUES (p_oeuf, p_qui);", "  END IF;", "END$$", "DELIMITER ;"],
      choix: [
        { t: "deja > 0", non: "À l'envers : tu n'en donnes qu'à ceux qui en ont déjà un." },
        { t: "deja = 0", oui: true },
        { t: "p_qui = 0", non: "C'est le numéro du passager, pas le nombre de ses œufs." },
        { t: "deja IS NULL", non: "Un compte n'est jamais vide : quand il n'y a rien, il vaut zéro." }
      ],
      preuve: { lang: "mysql", voir: "CALL donner(2, 45); SELECT idOeuf, idPassager FROM COUVEE;" },
      indices: [
        "<code>deja</code> contient un nombre : combien d'œufs cette personne couve déjà.",
        "On veut que ce nombre soit…",
        "… nul. Au sens des mathématiques, pas de MySQL."
      ],
      reussite: "« <code>DECLARE</code>, une petite boîte ; <code>INTO</code>, on y range ; <code>IF</code>, on regarde dedans », récite Flâne. Agrafe la corrige sur un point-virgule. Flâne la remercie. Tison en reste la gueule ouverte.",
      trouve: "<code>DECLARE x INT; SELECT … INTO x; IF x = 0 THEN … END IF;</code>"
    },
    {
      type: "requete",
      base: "CREATE TABLE COUVEE (idOeuf INT PRIMARY KEY, idPassager INT NOT NULL UNIQUE, FOREIGN KEY (idPassager) REFERENCES PASSAGER(idPassager)); INSERT INTO COUVEE VALUES (1, 3), (47, 48); UPDATE OEUF SET degres = 38 WHERE idOeuf = 1; INSERT INTO OEUF VALUES (4, 'gris perle', 20);",
      recit: "« Et si le train s'arrête entre deux lignes ? dit Agrafe. L'œuf serait noté chez quelqu'un, et resterait froid. » Tout ou rien, donc. Six heures moins vingt. C'est la dernière fois, cette nuit, qu'on te demande d'écrire vite.",
      demande: "Crée <code>confier(IN p_oeuf INT, IN p_qui INT)</code> : si <code>p_qui</code> ne couve rien, une transaction remplit <code>COUVEE</code> et met l'œuf à 38.",
      tables: "COUVEE (idOeuf, idPassager), OEUF (idOeuf, couleur, degres)",
      solution: "DELIMITER $$\nCREATE PROCEDURE confier(IN p_oeuf INT, IN p_qui INT)\nBEGIN\n  DECLARE deja INT;\n  SELECT COUNT(*) INTO deja FROM COUVEE WHERE idPassager = p_qui;\n  IF deja = 0 THEN\n    START TRANSACTION;\n    INSERT INTO COUVEE (idOeuf, idPassager) VALUES (p_oeuf, p_qui);\n    UPDATE OEUF SET degres = 38 WHERE idOeuf = p_oeuf;\n    COMMIT;\n  END IF;\nEND$$\nDELIMITER ;",
      ensuite: {
        titre: "De porte en porte",
        ordres: [
          { nom: "l'œuf 2 au docteur Ouate", t: "CALL confier(2, 45);" },
          { nom: "l'œuf 3 à Zéphirine, qui en a déjà un", t: "CALL confier(3, 3);" },
          { nom: "l'œuf 3 à Mademoiselle Virgule", t: "CALL confier(3, 46);" }
        ]
      },
      voir: "SELECT o.couleur, o.degres, p.nom FROM OEUF AS o LEFT JOIN COUVEE AS c ON c.idOeuf = o.idOeuf LEFT JOIN PASSAGER AS p ON p.idPassager = c.idPassager ORDER BY o.idOeuf;",
      faux: [
        { t: "DELIMITER $$\nCREATE PROCEDURE confier(IN p_oeuf INT, IN p_qui INT)\nBEGIN\n  DECLARE deja INT;\n  SELECT COUNT(*) INTO deja FROM COUVEE WHERE idPassager = p_qui;\n  IF deja = 0 THEN\n    INSERT INTO COUVEE (idOeuf, idPassager) VALUES (p_oeuf, p_qui);\n  END IF;\nEND$$\nDELIMITER ;", non: "Les œufs ont trouvé des genoux, mais ils sont restés à vingt degrés. Il manque la seconde écriture." },
        { t: "DELIMITER $$\nCREATE PROCEDURE confier(IN p_oeuf INT, IN p_qui INT)\nBEGIN\n  DECLARE deja INT;\n  SELECT COUNT(*) INTO deja FROM COUVEE WHERE idPassager = p_qui;\n  IF deja = 0 THEN\n    START TRANSACTION;\n    INSERT INTO COUVEE (idOeuf, idPassager) VALUES (p_oeuf, p_qui);\n    UPDATE OEUF SET degres = 38;\n    COMMIT;\n  END IF;\nEND$$\nDELIMITER ;", non: "Tous les œufs passent à 38, même ceux que personne ne tient. Lequel, dans l'<code>UPDATE</code> ?" },
        { t: "DELIMITER $$\nCREATE PROCEDURE confier(IN p_oeuf INT, IN p_qui INT)\nBEGIN\n  START TRANSACTION;\n  UPDATE OEUF SET degres = 38 WHERE idOeuf = p_oeuf;\n  COMMIT;\nEND$$\nDELIMITER ;", non: "Les œufs sont chauds, mais on ne sait plus qui les couve. Il manque la ligne dans <code>COUVEE</code>." }
      ],
      exige: { motif: "start\\s+transaction[\\s\\S]*commit", non: "Tout est à sa place. Mais si la lumière s'éteint entre les deux écritures ? Mets-les dans une transaction, et valide." },
      indices: [
        "Reprends la procédure de Flâne : la variable, le compte, la condition.",
        "Dans le <code>IF</code>, quatre lignes : ouvrir, insérer, mettre à jour, valider.",
        "La mise à jour vise l'œuf reçu entre parenthèses, et lui seul."
      ],
      reussite: "De porte en porte, une seule phrase. Mademoiselle Virgule demande s'il est bien utile de… On lui met l'œuf vert dans les mains. Elle ne finit pas sa phrase. Elle ne la finira jamais."
    }
  ],
  fin: "Six heures. Tu traverses le train dans l'autre sens. Dans chaque compartiment, quelqu'un, en chemise de nuit, assis très droit, qui ne bouge plus. Un œuf sur les genoux. Personne ne parle. On entend douze petits cœurs, et les roues. Un vieux monsieur chantonne une berceuse, faux.",
  acquis: "Tu sais assembler tout un cours : des tables qui se défendent, des questions, une procédure qui ne fait rien à moitié.",
  suite: "Il en reste un. Celui-là, personne ne peut le couver : il lui faut le souffle de sa mère. Et sa mère est dehors, à l'avant, dans le vent, derrière la dernière porte. À l'horizon, une ligne grise."
};
