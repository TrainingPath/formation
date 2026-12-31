/* Leçon 20 — « Où tombe la fièvre », épisode 20 : tout le cours en une nuit. Deux totaux, le premier par village, THROW, et une procédure tout ou rien.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Personne ne porte tout",
  decor: "fievre-foule",
  decorFin: "fievre-seuil",
  moteur: "sqlserver",
  avant: "On a écrit à tous ceux que la maison a guéris, en cent ans. « Quelqu'un a gardé votre fièvre. Venez. » Ils sont venus. La plaine est couverte de lanternes.",
  base: "CREATE TABLE PORTE (qui NVARCHAR(30) PRIMARY KEY, degres INT NOT NULL);\nINSERT INTO PORTE VALUES (N'Bouillotte', 32792), (N'Pépite', 6), (N'Tison', 1), (N'le bocal', 1);\nCREATE TABLE VENU (famille NVARCHAR(30) PRIMARY KEY, village NVARCHAR(30) NOT NULL, combien INT NOT NULL, chacun INT);\nINSERT INTO VENU VALUES (N'Sapin', N'Haut-Givre', 14302, NULL), (N'Grêlon', N'Haut-Givre', 9077, NULL), (N'Ursule', N'Trois-Congères', 11031, NULL), (N'Zinzolin', N'Trois-Congères', 8209, NULL), (N'Marmotin', N'Bas-Chandail', 12212, NULL), (N'Margotin', N'Bas-Chandail', 10768, NULL);",
  debut: "Il y en a jusqu'à la colline, et derrière la colline. Des trolls, des sorcières, des dragons de toutes les tailles. Personne ne parle fort. Bouillotte court d'un bout à l'autre avec son plateau, affolé : il n'aura jamais assez de tasses. « Dedans, vite, dit la Doyenne. On n'a que cette nuit. »",
  but: "Prépare le partage, sans oublier personne.",
  etapes: [
    {
      type: "requete", nomme: true,
      recit: "Un demi-degré chacun : il faut donc deux fois plus de monde que de degrés. Dans <code>PORTE</code>, il y a les siens, ceux de Pépite, celui de Tison, et celui du bocal.",
      demande: "Sur une ligne : <code>besoin</code>, deux fois la somme des <code>degres</code> de <code>PORTE</code>, et <code>venus</code>, la somme des <code>combien</code> de <code>VENU</code>.",
      tables: "PORTE (qui, degres) · VENU (famille, village, combien, chacun)",
      solution: "SELECT\n  (SELECT SUM(degres) * 2 FROM PORTE) AS besoin,\n  (SELECT SUM(combien) FROM VENU) AS venus;",
      faux: [
        { t: "SELECT\n  (SELECT SUM(degres) FROM PORTE) AS besoin,\n  (SELECT SUM(combien) FROM VENU) AS venus;", non: "Un degré entier chacun ? On se couche, avec un degré. Il en faut deux fois plus, pour n'en prendre que la moitié." },
        { t: "SELECT\n  (SELECT SUM(degres) * 2 FROM PORTE) AS besoin,\n  (SELECT COUNT(*) FROM VENU) AS venus;", non: "Six familles, d'accord. Mais dans une famille, il y a du monde. Additionne les personnes." },
        { t: "SELECT SUM(degres) * 2 AS besoin, SUM(combien) AS venus\nFROM PORTE, VENU;", non: "Chaque ligne de l'une se colle à toutes les lignes de l'autre, et tout est compté plusieurs fois. Fais deux sommes séparées." }
      ],
      indices: [
        "Deux sommes, chacune dans sa requête.",
        "Une requête entre parenthèses peut tenir lieu de colonne.",
        "La première se multiplie par deux."
      ],
      reussite: "65 600. Et ils sont 65 599. Il manque une personne. On recompte, on regarde sous les lits. C'est Tison qui trouve. Il te montre du bout de sa griffe. « Toi. »",
      trouve: "Une requête entre parenthèses, dans un <code>SELECT</code>, vaut une colonne."
    },
    {
      type: "requete",
      recit: "65 600, tout juste. Il faut un chef de file par village, sinon tout le monde éternuera dans le désordre. « La famille la plus nombreuse », décide la Doyenne. Tison voulait l'être pour les trois villages.",
      demande: "Pour chaque <code>village</code>, montre le village et la <code>famille</code> qui a le plus grand <code>combien</code>.",
      tables: "VENU (famille, village, combien, chacun)",
      solution: "WITH classe AS (\n  SELECT village, famille,\n    ROW_NUMBER() OVER (PARTITION BY village ORDER BY combien DESC) AS r\n  FROM VENU\n)\nSELECT village, famille FROM classe WHERE r = 1;",
      faux: [
        { t: "SELECT village, MAX(famille) AS famille\nFROM VENU\nGROUP BY village;", non: "La dernière par ordre alphabétique. Ce n'est pas la plus nombreuse, même si elle le croit." },
        { t: "WITH classe AS (\n  SELECT village, famille,\n    ROW_NUMBER() OVER (ORDER BY combien DESC) AS r\n  FROM VENU\n)\nSELECT village, famille FROM classe WHERE r = 1;", non: "Un seul chef pour trois villages. Le classement doit repartir de un dans chacun." },
        { t: "WITH classe AS (\n  SELECT village, famille,\n    ROW_NUMBER() OVER (PARTITION BY village ORDER BY combien) AS r\n  FROM VENU\n)\nSELECT village, famille FROM classe WHERE r = 1;", non: "Voilà les moins nombreuses. Trie dans l'autre sens." }
      ],
      indices: [
        "Un classement par village, du plus grand au plus petit.",
        "On le range avec <code>WITH</code>, sous un nom.",
        "On ne garde que les premiers."
      ],
      reussite: "Les Sapin, les Ursule, les Marmotin. Trois lanternes se lèvent, et le murmure s'arrête d'un coup. Soixante-cinq mille personnes retiennent leur souffle. On n'entend plus que des tasses.",
      trouve: "<code>WITH</code>, <code>ROW_NUMBER</code>, <code>PARTITION BY</code>, <code>r = 1</code> : le premier de chaque groupe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« S'il manque une seule personne, on ne commence pas. » La Doyenne pense à tout. « Que la formule refuse, et qu'elle le crie. Pas de trappe muette. Plus jamais. »",
      demande: "Écris la ligne qui lève l'erreur 50020, avec le texte <code>N'Il manque du monde'</code> et l'état 1.",
      montre: ["BEGIN TRY", "  IF (SELECT SUM(combien) FROM VENU) + 1 < 70000", "    @", "  PRINT N'On commence';", "END TRY", "BEGIN CATCH", "  PRINT ERROR_MESSAGE();", "END CATCH;"],
      reponses: ["THROW 50020, N'Il manque du monde', 1;"],
      faux: [
        { t: "PRINT N'Il manque du monde';", non: "Elle le dit, et elle commence quand même. Une erreur doit <em>arrêter</em>." },
        { t: "THROW N'Il manque du monde';", non: "Il manque le numéro devant, et l'état derrière." },
        { t: "THROW 20, N'Il manque du monde', 1;", non: "Ce numéro-là est au registre. Les nôtres partent de 50 000." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Un mot, puis trois choses séparées par des virgules.",
        "Le numéro, le texte, l'état.",
        "Le mot veut dire « lancer »."
      ],
      reussite: "On essaie avec un nombre trop grand, pour voir. « Il manque du monde. » Et tout s'arrête net. Parfait. On remet le vrai nombre. Dehors, quelqu'un a commencé une chanson, très bas.",
      trouve: "<code>THROW</code> saute tout de suite dans le <code>CATCH</code>. Ce qui suit n'est pas exécuté."
    },
    {
      type: "requete",
      base: "GO\nCREATE TRIGGER trg_CaVa ON PORTE INSTEAD OF UPDATE AS\nBEGIN\n  THROW 50010, N'Moi ? Oh, ça va.', 1;\nEND;\nGO",
      recit: "La dernière formule. Chacun prend un demi-degré, <em>et</em> ceux qui portaient n'ont plus rien. Les deux, ou aucun des deux. Sinon, on fabrique de la fièvre. Ou l'on en perd, et tu sais où elle tombe.",
      demande: "Crée <code>Partager</code> : en une transaction, <code>chacun</code> = 0.5 dans <code>VENU</code>, puis <code>degres</code> = 0 dans <code>PORTE</code>. Si l'un échoue, on annule tout.",
      tables: "PORTE (qui, degres) · VENU (famille, village, combien, chacun)",
      solution: "CREATE PROCEDURE Partager AS\nBEGIN\n  BEGIN TRY\n    BEGIN TRANSACTION;\n    UPDATE VENU SET chacun = 0.5;\n    UPDATE PORTE SET degres = 0;\n    COMMIT;\n  END TRY\n  BEGIN CATCH\n    IF @@TRANCOUNT > 0 ROLLBACK;\n    THROW;\n  END CATCH;\nEND;",
      ensuite: { titre: "À trois. Un, deux…", ordres: [{ nom: "EXEC Partager", t: "EXEC Partager;" }] },
      voir: "SELECT\n  (SELECT SUM(degres) FROM PORTE) AS encore_portes,\n  (SELECT COUNT(chacun) FROM VENU) AS familles_servies;",
      faux: [
        { t: "CREATE PROCEDURE Partager AS\nBEGIN\n  UPDATE VENU SET chacun = 0.5;\n  UPDATE PORTE SET degres = 0;\nEND;", non: "Regarde : les six familles ont pris leur part, et ceux qui portaient portent toujours tout. Tu viens de fabriquer de la fièvre. Il faut une transaction." },
        { t: "CREATE PROCEDURE Partager AS\nBEGIN\n  BEGIN TRANSACTION;\n  UPDATE PORTE SET degres = 0;\n  UPDATE VENU SET chacun = 0.5;", non: "La procédure ne se referme pas. À chaque <code>BEGIN</code>, son <code>END</code>." }
      ],
      exige: { motif: "begin\\s+tran[\\s\\S]*commit[\\s\\S]*rollback", non: "Rien n'a bougé, mais c'est de la chance. Il faut le motif entier : ouvrir, valider dans l'essai, annuler dans le rattrapage." },
      indices: [
        "Une procédure sans paramètre : <code>CREATE PROCEDURE Partager AS BEGIN … END;</code>",
        "Dedans, le motif sûr : l'essai, avec la transaction ; le rattrapage, avec l'annulation.",
        "Deux <code>UPDATE</code>, puis <code>COMMIT</code>. Dans le <code>CATCH</code> : <code>ROLLBACK</code>, puis <code>THROW</code>."
      ],
      reussite: "Refusé. Et la formule, cette fois, dit pourquoi : « <em>Msg 50010. Moi ? Oh, ça va.</em> » Quelqu'un a posé un déclencheur sur la page, cette nuit. L'encre est encore brûlante."
    }
  ],
  fin: "Il est sur le seuil, son plateau dans les mains, devant soixante-cinq mille lanternes. Il a compris. « C'est très gentil d'être venus, dit-il. Mais rentrez chez vous. Vous allez prendre froid. » Personne ne bouge. Lui non plus. Autour de ses pieds, la neige fond, fond, fond.",
  acquis: "Tu sais assembler tout le cours : compter, classer, refuser, et tout faire ou ne rien faire.",
  suite: "Un déclencheur, ça se retire. C'est une ligne. Mais on n'aide pas quelqu'un de force. Il faudrait qu'il dise oui. Et pour cela, il faudrait lui poser la question. La seule que, dans cette maison, personne n'a jamais posée."
};
