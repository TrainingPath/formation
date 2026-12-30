/* Leçon 15 — « Où tombe la fièvre », épisode 15 : clé étrangère, CHECK, ON DELETE CASCADE, et une table qui tient toutes ses règles.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "À côté de lui",
  decor: "fievre-tableau",
  decorFin: "fievre-deux",
  moteur: "sqlserver",
  avant: "Bouillotte est plein : cent ans de fièvres dans une case trop petite. La Doyenne lui a pris une pile d'assiettes brûlantes, et ne l'a pas lâchée. On ne peut rien contre sa fièvre. Mais la nuit, il marche seul.",
  base: "CREATE TABLE VEILLEUR (idVeilleur INT PRIMARY KEY, nom NVARCHAR(30) NOT NULL);\nINSERT INTO VEILLEUR VALUES (1, N'Brisquard'), (2, N'Anisette'), (3, N'Camphre'), (4, N'Tison'), (5, N'Margotin');",
  debut: "« On ne l'empêchera pas de tourner, dit la Doyenne. Il est têtu comme une bouilloire. Mais on tournera avec lui. Une nuit, une personne. » Elle n'a demandé l'avis de personne, bien sûr. Toute la salle a levé la main. Tubercule a levé les deux, sans savoir pourquoi.",
  but: "Fabrique un tour de garde qui ne laisse aucun trou.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« En face de chaque nuit, je veux quelqu'un qui existe. Au dernier tour de garde, « Personne » s'était inscrit. Et personne n'est venu. » Tison regarde ses pieds. C'était son écriture.",
      demande: "Quelle règle n'accepte que les veilleurs de la table <code>VEILLEUR</code> ?",
      montre: ["CREATE TABLE GARDE (", "  nuit DATE PRIMARY KEY,", "  idVeilleur INT NOT NULL,", "  CONSTRAINT FK_Garde_Veilleur", "    @", ");"],
      choix: [
        { t: "CHECK (idVeilleur > 0)", non: "Quatre-vingt-dix-neuf est plus grand que zéro. Et il n'y a pas de veilleur quatre-vingt-dix-neuf." },
        { t: "UNIQUE (idVeilleur)", non: "Chacun une seule nuit, d'accord, mais avec n'importe quel numéro. Ce n'est pas ce qu'on cherche." },
        { t: "FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur)", oui: true },
        { t: "PRIMARY KEY (idVeilleur)", non: "La page a déjà sa clé : c'est la nuit. Deux clés, c'est une de trop." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "BEGIN TRY", "  INSERT INTO GARDE VALUES ('2027-01-24', 99);", "  PRINT N'accepté';", "END TRY", "BEGIN CATCH", "  PRINT N'refusé';", "END CATCH;"], sortie: "refusé" },
      indices: [
        "Il faut un lien vers une autre table.",
        "On parle de clé <em>étrangère</em>.",
        "Elle dit à quoi elle se réfère : la table, et la colonne."
      ],
      reussite: "« Personne » essaie de s'inscrire. Refusé. Tison trouve cela vexant pour Personne. Mais il n'insiste pas : Brisquard attend son tour derrière lui, et quand Brisquard attend, cela se voit.",
      trouve: "<code>FOREIGN KEY (c) REFERENCES T(c)</code> : seulement une valeur qui existe là-bas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison s'est inscrit pour zéro heure. « Comme ça, je suis sur la liste, et je dors. » Brisquard, lui, a mis vingt-quatre. La Doyenne leur reprend le crayon à tous les deux.",
      demande: "Écris la condition : <code>heures</code> va de 1 à 8, l'un et l'autre compris.",
      montre: ["CREATE TABLE GARDE (", "  nuit DATE PRIMARY KEY,", "  heures INT NOT NULL DEFAULT 2", "    CHECK (@)", ");"],
      reponses: ["heures BETWEEN 1 AND 8", "heures >= 1 AND heures <= 8"],
      faux: [
        { t: "heures > 0", non: "Tison est refusé, c'est bien. Mais Brisquard veille vingt-quatre heures par jour. Il manque l'autre bord." },
        { t: "heures BETWEEN 0 AND 8", non: "Avec zéro, Tison dort dans la légalité. La première valeur permise, c'est 1." },
        { t: "heures >= 1 OR heures <= 8", non: "N'importe quel nombre est plus grand que 1 <em>ou</em> plus petit que 8. Il faut les deux à la fois." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "BEGIN TRY", "  INSERT INTO GARDE VALUES ('2027-01-24', 0);", "  PRINT N'zéro';", "END TRY", "BEGIN CATCH", "  PRINT N'refusé';", "END CATCH;", "BEGIN TRY", "  INSERT INTO GARDE VALUES ('2027-01-25', 24);", "  PRINT N'vingt-quatre';", "END TRY", "BEGIN CATCH", "  PRINT N'refusé';", "END CATCH;", "INSERT INTO GARDE VALUES ('2027-01-26', 1);", "INSERT INTO GARDE VALUES ('2027-01-27', 8);", "INSERT INTO GARDE (nuit) VALUES ('2027-01-28');", "SELECT heures FROM GARDE ORDER BY nuit;"] },
      indices: [
        "Deux bords, et les deux sont permis.",
        "Un mot de la leçon 5 dit « entre ».",
        "La colonne, ce mot, les deux nombres reliés par <code>AND</code>."
      ],
      reussite: "Zéro, refusé. Vingt-quatre, refusé. Et pour qui ne précise rien, ce sera deux heures. « C'est peu, dit Brisquard. — C'est chacun », répond Anisette. Il réfléchit très longtemps à cette phrase.",
      trouve: "<code>CHECK</code> refuse ce qui sort de la règle. <code>DEFAULT</code> remplit ce qu'on n'a pas dit."
    },
    {
      type: "toucher", code: true,
      recit: "Margotin s'est inscrit pour deux nuits, « pour voir enfin avec quoi vous vous chauffez ». Mais son âne s'ennuie, et il doit rentrer. Il faut le rayer des veilleurs.",
      demande: "Que faut-il ajouter au lien, pour que ses gardes s'effacent en même temps que lui ?",
      montre: ["CREATE TABLE GARDE (", "  nuit DATE PRIMARY KEY,", "  idVeilleur INT NOT NULL,", "  CONSTRAINT FK_Garde_Veilleur", "    FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur)", "    @", ");"],
      choix: [
        { t: "ON DELETE NO ACTION", non: "C'est ce qui se passe quand on ne dit rien : le registre refuse de rayer Margotin, tant qu'une nuit porte son numéro." },
        { t: "ON DELETE CASCADE", oui: true },
        { t: "CASCADE", non: "Quand ? Il faut dire à quelle occasion cela tombe en cascade." },
        { t: "ON UPDATE CASCADE", non: "Celui-là suit un <em>changement</em> de numéro. Margotin ne change pas de numéro : il rentre chez lui." }
      ],
      preuve: { lang: "sqlserver", dans: ["@", "INSERT INTO GARDE VALUES ('2027-01-24', 5);", "INSERT INTO GARDE VALUES ('2027-01-25', 2);", "INSERT INTO GARDE VALUES ('2027-01-26', 5);", "DELETE FROM VEILLEUR WHERE idVeilleur = 5;", "SELECT nuit, idVeilleur FROM GARDE;"], sortie: "2027-01-25 | 2" },
      indices: [
        "« Quand on efface… » : cela commence comme ça.",
        "Et l'on dit ensuite ce qui arrive aux lignes qui en dépendaient.",
        "Elles tombent l'une après l'autre, comme de l'eau."
      ],
      reussite: "Margotin repart, et sa charrette est toujours pleine. Ses deux nuits se libèrent aussitôt. Quatorze mains se lèvent. Bergamote dort, mais elle a levé la sienne aussi.",
      trouve: "<code>ON DELETE CASCADE</code> : la ligne mère s'en va, ses lignes filles aussi. Prudence."
    },
    {
      type: "requete",
      recit: "« Maintenant, écris la page. Toute. Avec toutes ses règles. » La Doyenne recule d'un pas, pour ne pas te gêner. Dans le couloir, Bouillotte cherche ses chemises. On les lui a cachées.",
      demande: "Crée <code>GARDE</code> : <code>nuit</code> (<code>DATE</code>, clé primaire), <code>idVeilleur</code> (obligatoire, lié à <code>VEILLEUR</code>), <code>heures</code> (obligatoire, de 1 à 8, 2 par défaut).",
      tables: "VEILLEUR (idVeilleur, nom)",
      solution: "CREATE TABLE GARDE (\n  nuit DATE PRIMARY KEY,\n  idVeilleur INT NOT NULL,\n  heures INT NOT NULL DEFAULT 2 CHECK (heures BETWEEN 1 AND 8),\n  CONSTRAINT FK_Garde_Veilleur FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur)\n);",
      ensuite: {
        titre: "On ouvre les inscriptions",
        ordres: [
          { nom: "Brisquard, le 24, sans dire combien d'heures", t: "INSERT INTO GARDE (nuit, idVeilleur) VALUES ('2027-01-24', 1);" },
          { nom: "Anisette, le 24 aussi", t: "INSERT INTO GARDE (nuit, idVeilleur, heures) VALUES ('2027-01-24', 2, 3);" },
          { nom: "Tison, le 25, zéro heure", t: "INSERT INTO GARDE (nuit, idVeilleur, heures) VALUES ('2027-01-25', 4, 0);" },
          { nom: "« Personne », le 26, sous le numéro 99", t: "INSERT INTO GARDE (nuit, idVeilleur, heures) VALUES ('2027-01-26', 99, 4);" },
          { nom: "la Doyenne, le 27, huit heures", t: "INSERT INTO GARDE (nuit, idVeilleur, heures) VALUES ('2027-01-27', 3, 8);" }
        ]
      },
      voir: "SELECT nuit, idVeilleur, heures FROM GARDE;",
      faux: [
        { t: "CREATE TABLE GARDE (\n  nuit DATE PRIMARY KEY,\n  idVeilleur INT NOT NULL,\n  heures INT NOT NULL CHECK (heures BETWEEN 1 AND 8),\n  CONSTRAINT FK_Garde_Veilleur FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur)\n);", non: "Brisquard n'a pas précisé ses heures, et la page l'a renvoyé. Quarante et un ans d'attente, pour ça ! Il manque la valeur par défaut." },
        { t: "CREATE TABLE GARDE (\n  nuit DATE PRIMARY KEY,\n  idVeilleur INT NOT NULL,\n  heures INT NOT NULL DEFAULT 2,\n  CONSTRAINT FK_Garde_Veilleur FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur)\n);", non: "Tison est inscrit pour zéro heure, et il ronfle déjà. Il manque la règle sur les heures." },
        { t: "CREATE TABLE GARDE (\n  nuit DATE PRIMARY KEY,\n  idVeilleur INT NOT NULL,\n  heures INT NOT NULL DEFAULT 2 CHECK (heures BETWEEN 1 AND 8)\n);", non: "« Personne » est de garde le 26. Donc, le 26, il n'y aura personne. Il manque le lien." },
        { t: "CREATE TABLE GARDE (\n  nuit DATE NOT NULL,\n  idVeilleur INT NOT NULL,\n  heures INT NOT NULL DEFAULT 2 CHECK (heures BETWEEN 1 AND 8),\n  CONSTRAINT FK_Garde_Veilleur FOREIGN KEY (idVeilleur) REFERENCES VEILLEUR(idVeilleur)\n);", non: "Deux personnes pour la même nuit, et la suivante est vide. Une nuit ne doit apparaître qu'une fois : c'est elle, la clé." }
      ],
      indices: [
        "Trois colonnes, puis le lien.",
        "Pour les heures, trois choses sur la même ligne : obligatoire, par défaut, vérifié.",
        "<code>CONSTRAINT nom FOREIGN KEY (…) REFERENCES …(…)</code>"
      ],
      reussite: "Brisquard signe le premier. À côté de son nom, quelqu'un avait écrit « malade ». Il barre, et il met : « veilleur ». Quarante et un ans qu'il attendait une case pour ça."
    }
  ],
  fin: "Cette nuit-là, Bouillotte sort faire ses tours, et quelqu'un marche près de lui. Il ne sait pas quoi en faire. « Rentre, tu vas prendre froid. — À côté de toi ? » dit Anisette. Il rit. C'est un tout petit rire, un peu rouillé. Il n'avait pas servi depuis 1930.",
  acquis: "Tu sais lier deux tables, borner une valeur, prévoir un départ, et écrire une table qui se défend toute seule.",
  suite: "Mais Pépite a sept degrés, et sa flamme penche. À dix, une petite flamme s'éteint, et ne se rallume pas. Il faut soigner. Il faut donc de la place. La Doyenne a une idée, une idée simple. Méfie-toi des idées simples."
};
