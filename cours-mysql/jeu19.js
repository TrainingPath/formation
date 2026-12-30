/* Leçon 19 — « Personne au numéro 47 », épisode 19 : BEFORE et AFTER, NEW et OLD, un déclencheur qui note, un autre qui répare.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Ce qui s'écrit tout seul",
  decor: "veilleuse-mallette",
  decorFin: "veilleuse-neige",
  moteur: "mysql",
  avant: "L'œuf de Vesprée doit éclore à l'aube, à l'avant du train. Mais la porte du wagon 1 est fermée à clé, et le Gobeur est derrière vous, sa glacière ouverte. Dedans, douze œufs, bleus de froid. « Donne-le-moi », a-t-il dit à Tison.",
  base: "CREATE TABLE GLACIERE (oeuf INT PRIMARY KEY, degres INT NOT NULL);\nCREATE TABLE PORTE (numero INT PRIMARY KEY, ouverte INT NOT NULL);\nINSERT INTO PORTE VALUES (1, 0), (2, 0), (3, 0);\nCREATE TABLE PASSAGER (idPassager INT PRIMARY KEY, nom VARCHAR(40), wagon INT);\nINSERT INTO PASSAGER VALUES (1, 'Oncle Praline', 3), (48, 'Madame Tiède', 2);\nCREATE TABLE ALARME (idAlarme INT AUTO_INCREMENT PRIMARY KEY, dit VARCHAR(40));\nCREATE TABLE OEUF (id INT PRIMARY KEY, degres INT NOT NULL);\nINSERT INTO OEUF VALUES (1, 2), (2, 2), (3, 2);",
  debut: "Il ne court pas. Il n'en a pas besoin. Flâne lui a donné une copie de toutes les clés, et le droit d'écrire dans le registre. « Je n'ai qu'à écrire que cet œuf est à moi », dit-il. « Eh bien, écrivez », répond Agrafe. Et, du coude, très discrètement, elle te pousse vers la machine.",
  but: "Pose des pièges dans le registre, avant qu'il n'y touche.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Tout ce qu'il met dans sa glacière, il l'écrit à deux degrés, souffle Flâne. Et si le registre le corrigeait tout seul ? Pendant qu'il écrit. Avant que l'encre ne sèche. »",
      demande: "Quand le piège doit-il se déclencher, pour pouvoir encore changer la ligne ?",
      montre: ["CREATE TRIGGER t_chaud", "  @ INSERT ON GLACIERE", "  FOR EACH ROW", "  SET NEW.degres = 38;"],
      choix: [
        { t: "AFTER", non: "Trop tard : une fois la ligne écrite, on ne la change plus. MySQL refuse." },
        { t: "BEFORE", oui: true },
        { t: "DURING", non: "Ce serait joli. Ce mot n'existe pas." },
        { t: "CALL", non: "Un piège, on ne l'appelle pas. Il attend." }
      ],
      preuve: { lang: "mysql", voir: "INSERT INTO GLACIERE VALUES (1, 2); SELECT * FROM GLACIERE;" },
      indices: [
        "Deux moments possibles : juste avant l'écriture, ou juste après.",
        "Pour corriger <code>NEW</code>, il faut qu'il ne soit pas encore écrit.",
        "« Avant », en anglais."
      ],
      reussite: "Il a écrit 2. Le registre a noté 38. Il ne s'en est pas aperçu : il ne relit jamais. « Moi non plus », dit Flâne, avec une certaine fierté.",
      trouve: "<code>BEFORE</code> peut corriger <code>NEW</code> avant l'écriture ; <code>AFTER</code> réagit une fois que c'est écrit."
    },
    {
      type: "requete",
      recit: "« Il va ouvrir les portes, dit Agrafe. Je veux le savoir à l'instant où il le fait, sans regarder. » Personne ne sera là pour appuyer sur un bouton. Il faut que cela s'écrive tout seul.",
      demande: "Crée <code>t_porte</code> : après chaque <code>UPDATE</code> sur <code>PORTE</code>, il insère le <code>numero</code> de la ligne dans <code>ALARME (dit)</code>.",
      tables: "PORTE (numero, ouverte), ALARME (idAlarme, dit)",
      solution: "CREATE TRIGGER t_porte AFTER UPDATE ON PORTE FOR EACH ROW\n  INSERT INTO ALARME (dit) VALUES (NEW.numero);",
      ensuite: { titre: "Le Gobeur prend la plume", ordres: [{ nom: "il ouvre la porte 2", t: "UPDATE PORTE SET ouverte = 1 WHERE numero = 2;" }] },
      voir: "SELECT dit FROM ALARME;",
      faux: [
        { t: "CREATE TRIGGER t_porte AFTER INSERT ON PORTE FOR EACH ROW\n  INSERT INTO ALARME (dit) VALUES (NEW.numero);", non: "Pas un bruit. Il n'a pas ajouté de porte : il en a changé une. Ton piège attend le mauvais événement." },
        { t: "CREATE TRIGGER t_porte AFTER UPDATE ON PORTE\n  INSERT INTO ALARME (dit) VALUES (NEW.numero);", non: "MySQL veut trois mots de plus : « pour chaque ligne »." },
        { t: "CREATE TRIGGER t_porte AFTER UPDATE ON PORTE FOR EACH ROW\n  INSERT INTO ALARME (dit) VALUES (NEW.ouverte);", non: "L'alarme dit 1 : la porte est ouverte, bon, mais laquelle ? Donne son numéro." }
      ],
      indices: [
        "On crée, on nomme, on dit quand, sur quoi, et « pour chaque ligne ».",
        "Puis un <code>INSERT</code> tout à fait ordinaire.",
        "Sa valeur vient de la ligne qui change : <code>NEW</code>, un point, la colonne."
      ],
      reussite: "Un sifflet. Porte 2. Il lève la tête, étonné. Il n'a fait que tourner une clé. Il ne sait pas que le registre le regarde.",
      trouve: "Un déclencheur part tout seul : <code>AFTER UPDATE ON t FOR EACH ROW …</code>. On ne l'appelle jamais."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Troisième piège : le suivre lui-même. Il est monté au wagon 3 ; il vient d'écrire qu'il passe au 2. Le registre a gardé les deux versions de sa ligne, l'ancienne et la nouvelle.",
      demande: "Qu'est-ce que l'alarme a noté ?",
      montre: ["CREATE TRIGGER t_suivre", "AFTER UPDATE ON PASSAGER", "FOR EACH ROW", "INSERT INTO ALARME (dit) VALUES", "(CONCAT(OLD.wagon, ' > ', NEW.wagon));", "", "UPDATE PASSAGER SET wagon = 2", "WHERE nom = 'Oncle Praline';", "SELECT dit FROM ALARME;"],
      reponses: ["3 > 2"],
      faux: [
        { t: "2 > 3", non: "Le voilà qui recule. <code>OLD</code>, c'est avant ; <code>NEW</code>, c'est après." },
        { t: "2 > 2", non: "<code>OLD</code> se souvient de ce qu'il y avait avant l'<code>UPDATE</code>." },
        { t: "3", non: "Il y a trois morceaux collés, dans cette parenthèse." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "<code>OLD</code> est la ligne telle qu'elle était.",
        "<code>NEW</code> est la ligne telle qu'elle devient.",
        "Entre les deux, une espace, un signe, une espace."
      ],
      reussite: "« 3 &gt; 2 ». Il est là. Exactement là où on l'attendait : entre deux portes fermées, sa glacière ouverte, à un pas du dernier piège.",
      trouve: "<code>OLD</code> : la ligne avant. <code>NEW</code> : la ligne après."
    },
    {
      type: "requete",
      recit: "Le dernier est pour les douze autres. « Quand il touchera à un œuf, dit Madame Tiède, je veux que cet œuf-là se réchauffe. » Et que cela sonne, ajoute Agrafe. Deux choses à la fois, dans un seul piège.",
      demande: "Crée <code>t_nid</code> : après un <code>INSERT</code> dans <code>GLACIERE</code>, l'œuf inséré passe à 38 dans <code>OEUF</code>, et <code>chaud</code> s'insère dans <code>ALARME (dit)</code>.",
      tables: "GLACIERE (oeuf, degres), OEUF (id, degres), ALARME (idAlarme, dit)",
      solution: "DELIMITER $$\nCREATE TRIGGER t_nid AFTER INSERT ON GLACIERE FOR EACH ROW\nBEGIN\n  UPDATE OEUF SET degres = 38 WHERE id = NEW.oeuf;\n  INSERT INTO ALARME (dit) VALUES ('chaud');\nEND$$\nDELIMITER ;",
      ensuite: { titre: "Il range ses œufs", ordres: [{ nom: "l'œuf 1", t: "INSERT INTO GLACIERE VALUES (1, 2);" }, { nom: "l'œuf 3", t: "INSERT INTO GLACIERE VALUES (3, 2);" }] },
      voir: "SELECT o.id, o.degres, a.dit FROM OEUF AS o, ALARME AS a WHERE a.idAlarme = 2;",
      faux: [
        { t: "DELIMITER $$\nCREATE TRIGGER t_nid AFTER INSERT ON GLACIERE FOR EACH ROW\nBEGIN\n  UPDATE OEUF SET degres = 38;\n  INSERT INTO ALARME (dit) VALUES ('chaud');\nEND$$\nDELIMITER ;", non: "L'œuf 2 a chauffé aussi, et personne n'y a touché. La fin de la phrase, toujours : lequel ?" },
        { t: "CREATE TRIGGER t_nid AFTER INSERT ON GLACIERE FOR EACH ROW\nBEGIN\n  UPDATE OEUF SET degres = 38 WHERE id = NEW.oeuf;\n  INSERT INTO ALARME (dit) VALUES ('chaud');\nEND;", non: "Deux ordres, donc deux points-virgules : change d'abord le signe de fin, comme pour une procédure." },
        { t: "DELIMITER $$\nCREATE TRIGGER t_nid AFTER INSERT ON GLACIERE FOR EACH ROW\nBEGIN\n  UPDATE OEUF SET degres = 38 WHERE id = NEW.oeuf;\nEND$$\nDELIMITER ;", non: "Les œufs se réchauffent, mais rien n'a sonné. Il manque la seconde écriture." }
      ],
      indices: [
        "La même enveloppe que pour une procédure : <code>DELIMITER</code>, <code>BEGIN</code>, <code>END</code>.",
        "Dedans, un <code>UPDATE</code>, puis un <code>INSERT</code>.",
        "Pour savoir quel œuf : la colonne de la ligne qui vient d'entrer, avec <code>NEW</code> devant."
      ],
      reussite: "Il pose la main sur ses œufs, un par un, pour les compter. Un par un, ils changent de couleur. Rose. Doré. Vert. Il retire sa main comme s'il s'était brûlé."
    }
  ],
  fin: "Tous les sifflets partent ensemble. À l'avant, Vesprée tourne la tête, sans ralentir, et regarde par la vitre. Elle a l'œil grand comme une porte. Il recule. Flâne ouvre la portière, très aimablement : « Trois-Soupirs. Vous descendez, je crois. » Il descend. Il neige. Le train n'a presque pas ralenti.",
  acquis: "Tu sais poser un déclencheur, avant ou après, et lui faire lire l'ancienne ligne et la nouvelle.",
  suite: "Tison court à la fenêtre, et jette quelque chose. Le sachet de pralines. « Je n'ai plus faim », crie-t-il. Il regarde le quai longtemps après que le quai a disparu. Derrière lui, dans la glacière ouverte, douze œufs commencent à s'éveiller."
};
