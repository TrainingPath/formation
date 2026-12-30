/* Leçon 13 — « Où tombe la fièvre », épisode 13 : appeler une procédure, en créer une, et lui faire rendre une valeur (OUTPUT).
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Elle répond toujours",
  decor: "fievre-formule",
  decorFin: "fievre-goutte",
  moteur: "sqlserver",
  avant: "Chaque nuit, Bouillotte tourne autour de la maison, pieds nus dans la neige, pour ne brûler personne. La fièvre des autres lui tombe dessus, et quelque chose l'y envoie. La Doyenne a accepté de t'apprendre sa formule.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767), (10961, N'Brisquard', 1, 0), (10970, N'Anisette', 2, 1), (10971, N'Galipot', 4, 1), (10972, N'Cornebique', 6, 1), (10994, N'Pépite', 7, 6), (10997, N'Grêlon', 9, 5), (10998, N'Radis', 11, 1), (10999, N'Nénuphar', 13, 1), (11000, N'Potiron', 14, 1), (11001, N'Mirliton', 15, 1), (11002, N'Tubercule', 12, 2), (11003, N'Zinzolin', 3, 4), (11004, N'Bergamote', 5, 3), (11005, N'Marmotin', 10, 3), (11006, N'Μέλι', 8, 1);\nGO\nCREATE TRIGGER trg_Fievre ON PATIENT AFTER UPDATE AS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE PATIENT SET fievre = fievre + (SELECT SUM(d.fievre - i.fievre) FROM deleted AS d INNER JOIN inserted AS i ON i.idPatient = d.idPatient) WHERE nom IS NULL;\nEND;\nGO\nCREATE PROCEDURE Soigner @lit INT, @degres INT AS\nBEGIN\n  SET NOCOUNT ON;\n  BEGIN TRY\n    UPDATE PATIENT SET fievre = fievre - @degres WHERE lit = @lit;\n    PRINT N'Soigné.';\n  END TRY\n  BEGIN CATCH\n    PRINT N'Bonne nuit.';\n  END CATCH;\nEND;\nGO",
  debut: "« Je la dis tous les soirs, depuis trente ans », dit la Doyenne. Elle remonte ses manches, et prend sa voix de cérémonie. Dans le lit 9, Grêlon ouvre un œil bleu. Son seau est plein, on lui en a mis un second. Tison s'assoit au premier rang, avec des biscuits.",
  but: "Apprends la formule, et vois ce qu'elle fait vraiment.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Elle s'appelle <code>Soigner</code>. On lui donne le numéro du lit, puis le nombre de degrés à ôter. Et elle répond, toujours. » Grêlon : lit 9, cinq degrés.",
      demande: "Fais exécuter <code>Soigner</code> : <code>@lit</code> vaut 9, et <code>@degres</code> vaut 5.",
      montre: ["@"],
      reponses: ["EXEC Soigner @lit = 9, @degres = 5;", "EXEC Soigner 9, 5;"],
      faux: [
        { t: "CALL Soigner(9, 5);", non: "Chez MySQL, on appelle. Ici, on <em>exécute</em>, et l'on se passe des parenthèses." },
        { t: "EXEC Soigner 9;", non: "Elle attend deux choses. Combien de degrés faut-il ôter ?" },
        { t: "SELECT Soigner(9, 5);", non: "Une procédure ne se lit pas comme une colonne. Elle s'exécute." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Quatre lettres, puis son nom.",
        "C'est le début du mot anglais pour « exécuter ».",
        "Ensuite les deux valeurs, avec une virgule. Leurs noms, si tu veux."
      ],
      reussite: "« Bonne nuit. » La Doyenne sourit. « Autrefois, elle répondait « Soigné. » Depuis quelque temps, elle souhaite bonne nuit. Je l'ai trouvée plus aimable. » Grêlon soupire. Une goutte tombe dans le seau.",
      trouve: "<code>EXEC Nom valeur, valeur;</code> ou <code>EXEC Nom @p = valeur, …;</code>"
    },
    {
      type: "requete",
      base: "EXEC Soigner 9, 5;",
      recit: "Une goutte, puis deux. Pour quelqu'un de guéri, il fond beaucoup. Tu voudrais vérifier. « Regarder <em>après</em>, dit la Doyenne. Tiens. On ne l'a jamais fait. »",
      demande: "Crée la procédure <code>Regarder</code> : elle reçoit <code>@lit</code> (<code>INT</code>), et montre le <code>nom</code> et la <code>fievre</code> du patient de ce lit.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "CREATE PROCEDURE Regarder\n  @lit INT\nAS\nBEGIN\n  SELECT nom, fievre FROM PATIENT WHERE lit = @lit;\nEND;",
      voir: "EXEC Regarder 9;",
      faux: [
        { t: "CREATE PROCEDURE Regarder\nAS\nBEGIN\n  SELECT nom, fievre FROM PATIENT WHERE lit = @lit;\nEND;", non: "D'où vient ce <code>@lit</code> ? Annonce-le, avec son type, avant le <code>AS</code>." },
        { t: "CREATE PROCEDURE Regarder\n  @lit INT\nAS\nBEGIN\n  SELECT nom, fievre FROM PATIENT;\nEND;", non: "Toute la salle défile. Elle reçoit un lit, et ne s'en sert pas." },
        { t: "CREATE PROCEDURE Regarder\n  @lit INT\nBEGIN\n  SELECT nom, fievre FROM PATIENT WHERE lit = @lit;\nEND;", non: "Entre ce qu'elle reçoit et ce qu'elle fait, il manque un petit mot." }
      ],
      exige: { motif: "lit\\s*=\\s*@lit|@lit\\s*=\\s*lit", non: "Elle marche pour ce lit-là, et pour aucun autre. Sers-toi de ce qu'elle reçoit." },
      indices: [
        "Trois parties : son nom, ce qu'elle reçoit, ce qu'elle fait.",
        "<code>AS</code> sépare la deuxième de la troisième.",
        "Dedans, une lecture ordinaire, avec <code>@lit</code> à la place du numéro."
      ],
      reussite: "Grêlon : cinq degrés. On vient de lui en ôter cinq. « Bonne nuit », a pourtant dit la formule. La Doyenne regarde le seau, le registre, le seau. « Recommençons », dit-elle.",
      trouve: "<code>CREATE PROCEDURE Nom @p INT AS BEGIN … END;</code> : une formule qu'on garde."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te faut un nombre à garder : la fièvre de toute la salle, avant le soin. Cette procédure-ci ne le montre pas, elle le <em>rend</em>, dans une boîte que tu lui tends. Encore faut-il le lui dire.",
      demande: "Quel mot dit que <code>@avant</code> doit <em>recevoir</em> la réponse ?",
      montre: ["CREATE PROCEDURE Total", "  @somme INT OUTPUT", "AS", "BEGIN", "  SELECT @somme = SUM(fievre) FROM PATIENT WHERE nom IS NOT NULL;", "END;", "GO", "DECLARE @avant INT;", "EXEC Total @somme = @avant @;", "PRINT @avant;"],
      reponses: ["OUTPUT", "OUT"],
      faux: [
        { t: "RETURN", non: "Celui-là termine une procédure, de l'intérieur. Toi, tu es dehors, avec ta boîte." },
        { t: "INPUT", non: "La boîte ne donne rien : elle attend. C'est l'autre sens." },
        { t: "RETURNS", non: "Une procédure n'annonce pas ce qu'elle rend de cette façon-là." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Il est déjà écrit une fois, là où la procédure est créée.",
        "Il faut le redire à l'appel.",
        "En anglais : « sortie »."
      ],
      reussite: "31 degrés, pour toute la salle. Tu notes le nombre, tu l'entoures, tu le caches sous ta tasse. Maintenant, la Doyenne va prendre sa plus belle voix. Et l'on comptera de nouveau.",
      trouve: "Un paramètre qui <em>rend</em> porte <code>OUTPUT</code> deux fois : à la création, et à l'appel."
    },
    {
      type: "requete",
      recit: "« Sur Pépite, dit la Doyenne. Six degrés d'un coup. Si elle ment, cela se verra. » Pépite se redresse, très fière. Tison a fini ses biscuits. Il ne s'en est pas aperçu.",
      demande: "Crée <code>Reste</code> : elle reçoit <code>@lit INT</code>, et rend dans <code>@reste INT</code> la <code>fievre</code> de ce lit. On s'en servira avant et après.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "CREATE PROCEDURE Reste\n  @lit INT,\n  @reste INT OUTPUT\nAS\nBEGIN\n  SELECT @reste = fievre FROM PATIENT WHERE lit = @lit;\nEND;",
      voir: "DECLARE @avant INT;\nDECLARE @apres INT;\nEXEC Reste 7, @avant OUTPUT;\nEXEC Soigner 7, 6;\nEXEC Reste 7, @apres OUTPUT;\nSELECT @avant AS avant, @apres AS apres;",
      faux: [
        { t: "CREATE PROCEDURE Reste\n  @lit INT,\n  @reste INT\nAS\nBEGIN\n  SELECT @reste = fievre FROM PATIENT WHERE lit = @lit;\nEND;", non: "La boîte revient vide. Il faut y <em>ranger</em> la fièvre, et annoncer, dès la création, que cette boîte-là ressort." },
        { t: "CREATE PROCEDURE Reste\n  @lit INT,\n  @reste INT OUTPUT\nAS\nBEGIN\n  SELECT fievre FROM PATIENT WHERE lit = @lit;\nEND;", non: "La boîte revient vide. Il faut y <em>ranger</em> la fièvre, et annoncer, dès la création, que cette boîte-là ressort." },
        { t: "CREATE PROCEDURE Reste\n  @lit INT\n  @reste INT OUTPUT\nAS\nBEGIN\n  SELECT @reste = fievre FROM PATIENT WHERE lit = @lit;\nEND;", non: "Deux paramètres se suivent : il faut une virgule entre eux." }
      ],
      indices: [
        "Deux paramètres, séparés par une virgule. Le second <em>sort</em>.",
        "Dedans, une lecture qui range au lieu de montrer.",
        "<code>SELECT @boite = colonne FROM …</code>, pour le bon lit."
      ],
      reussite: "Avant : 6. Après : 6. Pépite n'a pas perdu un degré. Ni ce soir, ni les autres soirs. La formule a souhaité bonne nuit, et elle n'a rien fait du tout."
    }
  ],
  fin: "« Elle ment », dit Tison. La Doyenne est toute pâle. Seize nuits qu'elle souhaite bonne nuit à des gens qu'elle n'a pas soignés. « Ils dormaient mieux, pourtant. — Parce que tu le leur disais », dit Bouillotte. Il est sur le seuil, avec ses tasses. Il a l'air de demander pardon.",
  acquis: "Tu sais appeler une procédure, en écrire une, et lui faire rendre une valeur.",
  suite: "Une formule, ça s'ouvre. Dedans, il y a des mots que personne n'a relus depuis cent ans. Et quelque part au milieu, une trappe. Les erreurs y tombent, et l'on n'en entend plus jamais parler."
};
