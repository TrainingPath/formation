/* Leçon 16 — « Où tombe la fièvre », épisode 16 : ALTER COLUMN, ajouter une colonne, un index, et une vue.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Un peu plus de place",
  decor: "fievre-idee",
  decorFin: "fievre-fete",
  moteur: "sqlserver",
  avant: "Bouillotte ne marche plus seul, la nuit. Il a même ri. Mais il est plein, et l'on ne peut plus soigner. Pépite a sept degrés. À dix, sa flamme s'éteindra pour de bon.",
  base: "CREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT, fievre SMALLINT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767), (10961, N'Brisquard', 1, 0), (10970, N'Anisette', 2, 1), (10971, N'Galipot', 4, 1), (10972, N'Cornebique', 6, 1), (10994, N'Pépite', 7, 7), (10997, N'Grêlon', 9, 5), (10998, N'Radis', 11, 1), (11007, N'Radis', 16, 0), (10999, N'Nénuphar', 13, 1), (11000, N'Potiron', 14, 1), (11001, N'Mirliton', 15, 1), (11002, N'Tubercule', 12, 2), (11003, N'Zinzolin', 3, 4), (11004, N'Bergamote', 5, 3), (11005, N'Marmotin', 10, 3), (11006, N'Μέλι', 8, 1);\nGO\nCREATE TRIGGER trg_Fievre ON PATIENT AFTER UPDATE AS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE PATIENT SET fievre = fievre + (SELECT SUM(d.fievre - i.fievre) FROM deleted AS d INNER JOIN inserted AS i ON i.idPatient = d.idPatient) WHERE nom IS NULL;\nEND;\nGO\nCREATE PROCEDURE Soigner @lit INT, @degres INT AS\nBEGIN\n  SET NOCOUNT ON;\n  BEGIN TRY\n    UPDATE PATIENT SET fievre = fievre - @degres WHERE lit = @lit;\n    PRINT N'Soigné.';\n  END TRY\n  BEGIN CATCH\n    PRINT ERROR_MESSAGE();\n  END CATCH;\nEND;\nGO",
  debut: "« La case est trop petite, dit la Doyenne. On l'agrandit. » Elle n'a pas dormi, elle a des taches d'encre jusqu'aux coudes. Un <code>INT</code> monte à deux milliards : de quoi ranger des fièvres pendant six millions d'années. Bouillotte hoche la tête. « Oh, moi, vous savez, ça ne me dérange pas. »",
  but: "Fais de la place, et que tout le monde guérisse.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La table existe, elle est pleine de gens, et l'on ne va pas la refaire. On change une seule colonne, sans réveiller personne. Puis on essaie aussitôt, sur Grêlon : lit 9, cinq degrés.",
      demande: "Complète : quels mots changent le <em>type</em> d'une colonne ?",
      montre: ["ALTER TABLE PATIENT", "  @ fievre INT NOT NULL;"],
      reponses: ["ALTER COLUMN"],
      faux: [
        { t: "MODIFY", non: "C'est le mot de MySQL. Le registre d'ici répète celui de la première ligne." },
        { t: "ADD", non: "Il croit que tu veux une seconde colonne du même nom. Celle-là existe, il faut la changer." },
        { t: "ALTER", non: "Changer quoi ? Dans une table, il n'y a pas que des colonnes." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "EXEC Soigner 9, 5;"] },
      indices: [
        "Deux mots.",
        "Le premier est déjà sur la ligne du dessus.",
        "Le second veut dire « colonne »."
      ],
      reussite: "« <em>Soigné.</em> » Le mot tombe dans la salle comme une pièce dans un puits. Dix-neuf nuits qu'on ne l'avait plus entendu. Grêlon cesse de goutter. Il pleure de joie, et ça gèle.",
      trouve: "<code>ALTER TABLE t ALTER COLUMN c TYPE NOT NULL;</code> : la case change, les lignes restent."
    },
    {
      type: "requete",
      recit: "Anisette, Galipot, Cornebique… <em>Soigné, soigné, soigné.</em> Chacun refait son sac. « Que l'on note le jour où ils partent, dit la Doyenne. C'est si agréable à noter. » Il n'y a pas de colonne pour cela.",
      demande: "Ajoute à <code>PATIENT</code> une colonne <code>sortie</code>, de type <code>DATE</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "ALTER TABLE PATIENT ADD sortie DATE;",
      ensuite: { titre: "Le premier qui s'en va", ordres: [{ nom: "Grêlon signe son départ", t: "UPDATE PATIENT SET sortie = '2027-01-24' WHERE lit = 9;" }] },
      voir: "SELECT nom, sortie FROM PATIENT;",
      faux: [
        { t: "ALTER TABLE PATIENT ADD COLUMN sortie DATE;", non: "Ici, on ajoute sans dire quoi : c'est forcément une colonne. Un mot de trop." },
        { t: "ALTER TABLE PATIENT ALTER COLUMN sortie DATE;", non: "On ne change pas une colonne qui n'existe pas encore. Celle-là, on l'<em>ajoute</em>." },
        { t: "CREATE TABLE PATIENT (sortie DATE);", non: "Il y a déjà une table de ce nom, avec des gens dedans. On la complète, on ne la remplace pas." }
      ],
      indices: [
        "La même première partie : on modifie la table.",
        "Puis un mot de trois lettres.",
        "Puis la colonne et son type, sans rien d'autre."
      ],
      reussite: "Grêlon signe : 24 janvier. Il laisse son seau en souvenir. Zinzolin éternue une dernière fois, par politesse. La Doyenne devient violette. Elle se regarde dans le seau, et garde la couleur.",
      trouve: "<code>ALTER TABLE t ADD colonne TYPE;</code> : les lignes déjà là reçoivent <code>NULL</code>."
    },
    {
      type: "toucher", code: true,
      recit: "La nouvelle a couru. Des familles entières sont à la porte, et chacun crie un prénom. Onze mille lignes à feuilleter, chaque fois. « Il y a deux Radis, prévient Tison. Le grand et le petit. »",
      demande: "Quel ordre fait trouver un nom plus vite ?",
      montre: ["@", "PRINT N'prêt';"],
      choix: [
        { t: "CREATE UNIQUE INDEX IX_Patient_Nom ON PATIENT(nom);", non: "Il irait vite, mais il interdit deux fois le même nom. Et les Radis ? Ils sont deux." },
        { t: "CREATE INDEX IX_Patient_Nom ON PATIENT(nom);", oui: true },
        { t: "CREATE INDEX IX_Patient_Nom;", non: "Un index de quoi ? Il lui faut une table, et une colonne." },
        { t: "ALTER TABLE PATIENT ADD INDEX (nom);", non: "MySQL accepterait quelque chose de ce genre. Ici, un index se <em>crée</em>." }
      ],
      preuve: { lang: "sqlserver", sortie: "prêt" },
      indices: [
        "Comme à la fin d'un livre : une liste triée, qui dit où aller.",
        "Il porte un nom, et vise une colonne d'une table.",
        "Attention à celui qui n'accepte pas les doublons."
      ],
      reussite: "« Radis ! — Lequel ? » On ouvre à la bonne page, du premier coup, et les deux Radis se retrouvent dans les bras de la même grand-mère. Tison s'essuie l'œil. « C'est la poussière. »",
      trouve: "<code>CREATE INDEX nom ON table(colonne);</code> : on cherche plus vite. Avec <code>UNIQUE</code>, sans doublon."
    },
    {
      type: "requete",
      base: "ALTER TABLE PATIENT ALTER COLUMN fievre INT NOT NULL;\nUPDATE PATIENT SET fievre = 0 WHERE lit NOT IN (0, 7);",
      recit: "« Une dernière chose, avant la fête. Je voudrais une vue de la salle : ceux qui sont encore malades. La ligne sans nom, tu ne la mets pas. Cela inquiéterait les familles. »",
      demande: "Crée la vue <code>v_Malades</code> : <code>nom</code>, <code>lit</code> et <code>fievre</code> de ceux qui <em>ont</em> un nom, et plus de zéro degré.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "CREATE VIEW v_Malades AS\nSELECT nom, lit, fievre\nFROM PATIENT\nWHERE nom IS NOT NULL AND fievre > 0;",
      voir: "SELECT * FROM v_Malades;",
      faux: [
        { t: "CREATE VIEW v_Malades AS\nSELECT nom, lit, fievre\nFROM PATIENT\nWHERE fievre > 0;", non: "En haut de la vue : une ligne sans nom, 32 792 degrés. Une grand-mère s'est évanouie. Il manque une condition." },
        { t: "CREATE VIEW v_Malades AS\nSELECT nom, lit, fievre\nFROM PATIENT\nWHERE nom IS NOT NULL;", non: "Tout le monde est là, même ceux qui dansent déjà. On ne veut que les malades." },
        { t: "CREATE VIEW v_Malades\nSELECT nom, lit, fievre\nFROM PATIENT\nWHERE nom IS NOT NULL AND fievre > 0;", non: "Entre le nom de la vue et sa requête, il manque un petit mot." }
      ],
      indices: [
        "Une vue, c'est une requête qui porte un nom.",
        "<code>CREATE VIEW nom AS</code>, puis la requête.",
        "Deux conditions, et il faut les deux."
      ],
      reussite: "Une seule ligne : Pépite. Tous les autres sont guéris. Une vue ne montre que ce qu'on lui a dit de montrer. Celui qu'on a laissé dehors, elle n'en parle pas. Personne ne le remarque."
    }
  ],
  fin: "On danse jusqu'au matin. Anisette fait valser Brisquard, qui prend toute la place. Dehors, les pâquerettes courent jusqu'à la colline. Tu cherches Bouillotte des yeux. Il sert à boire. Ses chaussons fument. « Ça va ? » demande-t-il en passant. Et pour la première fois, il n'attend pas la réponse.",
  acquis: "Tu sais changer une table sans la refaire, accélérer une recherche, et donner un nom à une requête.",
  suite: "Il ne reste qu'une malade : Pépite. C'est la plus petite, on l'a gardée pour la fin. C'est pour demain soir, et elle a posé une condition : elle veut regarder comment on fait."
};
