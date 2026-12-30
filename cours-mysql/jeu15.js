/* Leçon 15 — « Personne au numéro 47 », épisode 15 : UNIQUE, CHECK, la clé étrangère nommée, ON DELETE CASCADE, InnoDB et MyISAM.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Onze ans dos à dos",
  decor: "veilleuse-jumelles",
  moteur: "mysql",
  avant: "Madame Tiède n'est pas une voleuse : là où elle passe, les œufs éclosent. C'est Agrafe qui l'a fait venir. Mais l'œuf de Vesprée a bel et bien disparu, et quelqu'un, dans le noir du tunnel, a effacé la page des visites. Exprès.",
  base: "CREATE TABLE PASSAGER (idPassager INT PRIMARY KEY, nom VARCHAR(40) NOT NULL);\nINSERT INTO PASSAGER VALUES (1, 'Oncle Praline'), (3, 'Zéphirine'), (45, 'Docteur Ouate'), (48, 'Madame Tiède');",
  debut: "Trois heures et quart. « Refais-moi ces tables, dit Agrafe. Avec des règles. De vraies règles. » Flâne range ses crayons par couleur, le dos tourné. « Des règles, dit-elle au mur, il y en a déjà. Personne ne les suit. — Les tiennes, non », dit Agrafe au mur d'en face.",
  but: "Refais les tables pour que plus rien n'y entre de travers.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Cette nuit, deux passagers ont reçu la même couchette. Ils se sont excusés pendant vingt minutes, et aucun des deux n'a dormi. Avec une bonne règle, le registre aurait dit non tout seul.",
      demande: "Quelle règle interdit de donner deux fois la même couchette ?",
      montre: ["CREATE TABLE LIT (", "  idPassager INT PRIMARY KEY,", "  couchette INT @", ");"],
      choix: [
        { t: "NOT NULL", non: "Elle oblige à en donner une. Elle n'empêche pas de donner la même à deux personnes." },
        { t: "UNIQUE", oui: true },
        { t: "DEFAULT 1", non: "Tout le monde au numéro 1, si on oublie de le dire. C'est pire." },
        { t: "CHECK (couchette > 0)", non: "Elle vérifie que le numéro a un sens. Pas qu'il est libre." }
      ],
      preuve: { lang: "mysql", exception: "Duplicate entry '12'", voir: "INSERT INTO LIT VALUES (1, 12); INSERT INTO LIT VALUES (3, 12); SELECT * FROM LIT;" },
      indices: [
        "On veut que chaque valeur ne serve qu'une fois.",
        "Ce n'est pas la clé primaire : elle est déjà prise.",
        "Le mot est presque le même en français."
      ],
      reussite: "« Duplicate entry '12' » : la couchette 12 est déjà prise, et le registre refuse la seconde. Pas d'excuses, pas de vingt minutes. Agrafe caresse la page du plat de la main.",
      trouve: "<code>UNIQUE</code> : jamais deux fois la même valeur dans la colonne."
    },
    {
      type: "requete",
      recit: "« Les bagages, maintenant. » Un bagage qui pèse moins que rien, cela s'est vu. Flâne avait noté : « moins trois kilos, un ballon ». Agrafe ne trouve toujours pas cela drôle. Tison, si.",
      demande: "Crée <code>BAGAGE</code> : <code>idBagage</code>, entier, clé primaire ; <code>dit</code>, texte de 40 signes, obligatoire ; <code>kilos</code>, <code>DECIMAL(5,1)</code>, toujours plus grand que 0.",
      solution: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40) NOT NULL,\n  kilos DECIMAL(5,1) CHECK (kilos > 0)\n);",
      ensuite: {
        titre: "Au guichet",
        ordres: [
          { nom: "une malle de 38 kilos", t: "INSERT INTO BAGAGE VALUES (4, 'malle', 38);" },
          { nom: "un ballon de −3 kilos", t: "INSERT INTO BAGAGE VALUES (5, 'ballon', -3);" },
          { nom: "un bagage sans nom", t: "INSERT INTO BAGAGE VALUES (6, NULL, 2);" }
        ]
      },
      voir: "SELECT idBagage, dit, kilos FROM BAGAGE;",
      faux: [
        { t: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40) NOT NULL,\n  kilos DECIMAL(5,1)\n);", non: "Le ballon est passé. Il manque la règle qui vérifie." },
        { t: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40),\n  kilos DECIMAL(5,1) CHECK (kilos > 0)\n);", non: "Un bagage sans nom est entré. Rends <code>dit</code> obligatoire." },
        { t: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40) NOT NULL,\n  kilos DECIMAL(5,1) CHECK kilos > 0\n);", non: "La condition se met entre parenthèses, après le mot." }
      ],
      indices: [
        "Trois colonnes, chacune avec son type, puis sa règle.",
        "La règle des kilos est une condition, comme dans un <code>WHERE</code>.",
        "Elle suit un mot anglais qui veut dire « vérifie », et elle est entre parenthèses."
      ],
      reussite: "Seule la malle est entrée. « Et mon ballon ? » dit Flâne. Personne ne répond. Mais, dans le dos d'Agrafe, quelque chose a bougé. On aurait dit un rire qu'on avale.",
      trouve: "<code>CHECK (condition)</code> : la ligne n'entre que si la condition est vraie."
    },
    {
      type: "toucher", code: true,
      recit: "Quand un passager descend, ses bagages descendent avec lui. On ne garde pas la malle d'un docteur qui n'est plus là. « Ça, c'est de moi », dit Flâne, fièrement. Agrafe ouvre la bouche, et la referme.",
      demande: "Que fait la base des bagages, quand on efface leur propriétaire ? Choisis pour qu'ils partent ensemble.",
      montre: ["CREATE TABLE BAGAGE (", "  idBagage INT PRIMARY KEY,", "  idPassager INT,", "  CONSTRAINT fk_bagage FOREIGN KEY (idPassager)", "    REFERENCES PASSAGER(idPassager)", "    ON DELETE @", ");"],
      choix: [
        { t: "RESTRICT", non: "Elle refuserait de l'effacer : le docteur resterait dans le train, à cause de sa malle." },
        { t: "CASCADE", oui: true },
        { t: "UNIQUE", non: "Ce mot-là parle de doublons. Ici, on dit ce qui arrive quand on efface." }
      ],
      preuve: { lang: "mysql", voir: "INSERT INTO BAGAGE VALUES (4, 45), (3, 3); DELETE FROM PASSAGER WHERE idPassager = 45; SELECT * FROM BAGAGE;" },
      indices: [
        "Un effacement qui en entraîne un autre, et encore un autre.",
        "Comme de l'eau qui tombe de marche en marche.",
        "Le mot est presque le même en français."
      ],
      reussite: "Le docteur descend, sa malle le suit toute seule, en cognant sur chaque marche. Il ne reste que le carton de Zéphirine.",
      trouve: "<code>ON DELETE CASCADE</code> : effacer la ligne visée efface aussi celles qui pointent vers elle."
    },
    {
      type: "requete",
      recit: "« Et maintenant, tout ensemble, dit Agrafe. Un bagage appartient à quelqu'un qui existe. Toujours. Sans exception. » Flâne a cessé de ranger ses crayons.",
      demande: "Crée <code>BAGAGE</code> : <code>idBagage</code>, clé primaire ; <code>dit</code>, 40 signes ; <code>idPassager</code>. Nomme <code>fk_bagage</code> le lien vers <code>PASSAGER</code>, et prends le moteur qui le tient.",
      tables: "PASSAGER (idPassager, nom)",
      solution: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40),\n  idPassager INT,\n  CONSTRAINT fk_bagage FOREIGN KEY (idPassager)\n    REFERENCES PASSAGER(idPassager)\n) ENGINE=InnoDB;",
      ensuite: {
        titre: "On recommence le départ",
        ordres: [
          { nom: "le carton de Zéphirine, numéro 3", t: "INSERT INTO BAGAGE VALUES (3, 'carton à chapeaux', 3);" },
          { nom: "une valise rouge, numéro 47", t: "INSERT INTO BAGAGE VALUES (7, 'valise rouge', 47);" }
        ]
      },
      voir: "SELECT idBagage, dit, idPassager FROM BAGAGE;",
      faux: [
        { t: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40),\n  idPassager INT,\n  CONSTRAINT fk_bagage FOREIGN KEY (idPassager)\n    REFERENCES PASSAGER(idPassager)\n) ENGINE=MyISAM;", non: "La valise est passée. Ou bien le lien n'est pas écrit, ou bien c'est l'autre moteur, celui qui lit les liens et les oublie." },
        { t: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40),\n  idPassager INT\n) ENGINE=InnoDB;", non: "La valise est passée. Ou bien le lien n'est pas écrit, ou bien c'est l'autre moteur, celui qui lit les liens et les oublie." },
        { t: "CREATE TABLE BAGAGE (\n  idBagage INT PRIMARY KEY,\n  dit VARCHAR(40),\n  idPassager INT,\n  CONSTRAINT fk_bagage FOREIGN KEY (idPassager)\n    REFERENCES PASSAGER(nom)\n) ENGINE=InnoDB;", non: "Le lien doit viser la clé de l'autre table : un numéro vers un numéro." }
      ],
      exige: { motif: "constraint\\s+`?fk_bagage", non: "Le lien tient. Donne-lui son nom : <code>fk_bagage</code>. Le jour où il dira non, on saura lequel a parlé." },
      indices: [
        "Trois colonnes, puis la règle du lien, puis le moteur.",
        "La règle commence par le mot qui donne un nom, suivi de ce nom.",
        "Ensuite : clé étrangère, sa colonne, « fait référence à », la table et sa colonne."
      ],
      reussite: "La valise rouge est refusée : personne ne porte le 47. Agrafe regarde la réponse, longtemps. « Avec mes règles, dit-elle, il n'aurait jamais pu monter. »"
    }
  ],
  fin: "« C'est bien pour cela que tu me l'as demandé à moi », dit Flâne. Elle s'est retournée. Agrafe aussi. Elles ont le même nez, les mêmes taches de rousseur, et onze ans de choses à dire. « J'ai noté la valise. Je n'ai rien vérifié. Je n'ai rien demandé. Pour une fois, c'était utile. »",
  acquis: "Tu sais poser des règles qui tiennent toutes seules : unique, vérifiée, liée, et ce qui arrive quand on efface.",
  suite: "« Mais tu as laissé monter quelqu'un d'autre, dit Agrafe, sans colère. Sans rien vérifier non plus. » Flâne pâlit. « Il était si gentil. Il m'a demandé un petit service. Une fenêtre, dans le registre. »"
};
