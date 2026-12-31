/* Leçon 2 — « Personne au numéro 47 », épisode 2 : les types, CREATE TABLE, AUTO_INCREMENT, le moteur InnoDB, la clé étrangère.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Dos à dos",
  decor: "veilleuse-jumelles",
  moteur: "mysql",
  avant: "La Veilleuse part à minuit, et la table des passagers a été arrachée du registre. Agrafe, la contrôleuse, t'a mis une casquette sur la tête. Il reste deux minutes pour en refaire une. Sa jumelle, Flâne, trouve que tout cela n'est pas bien grave.",
  base: "CREATE TABLE WAGON (numero INT PRIMARY KEY, nom VARCHAR(30));\nINSERT INTO WAGON VALUES (1, 'salon'), (2, 'musique'), (3, 'couchettes'), (4, 'bar'), (5, 'couchettes'), (6, 'fourgon');",
  debut: "Elles partagent un bureau, dos à dos, et ne se parlent pas. Agrafe vérifie tout. Flâne dit oui à tout. « Un registre, c'est une promesse », dit l'une. « C'est du papier », dit l'autre. Entre les deux : toi, un porte-plume, et une page blanche.",
  but: "Fabrique la table des passagers avant minuit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un trajet coûte douze pièces, parfois et demie. « À quelque chose près, ça ira, dit Flâne. — Pas avec de l'argent », dit Agrafe, sans se retourner. C'est la première fois qu'elle lui répond.",
      demande: "Quel type garde un prix au centime près ?",
      montre: ["CREATE TABLE BILLET (", "  numero INT PRIMARY KEY,", "  prix @", ");"],
      choix: [
        { t: "INT", non: "Des pièces entières, et rien d'autre : dix centimes et vingt centimes, cela ferait zéro." },
        { t: "DOUBLE", non: "0.10 et 0.20 feraient 0.30000000000000004. Un nombre approché ne se met pas dans une caisse." },
        { t: "DECIMAL(6,2)", oui: true },
        { t: "DATE", non: "Une date n'a jamais payé un billet." }
      ],
      preuve: { lang: "mysql", voir: "INSERT INTO BILLET VALUES (1, 0.10), (2, 0.20); SELECT SUM(prix) AS caisse FROM BILLET;" },
      indices: [
        "Il faut des chiffres après la virgule.",
        "Et il faut qu'ils soient exacts.",
        "Ce type-là veut deux nombres : combien de chiffres en tout, combien après la virgule."
      ],
      reussite: "La caisse dit 0.30, tout rond. Avec un nombre approché, elle aurait dit 0.30000000000000004. « Et ça, dit Agrafe, au bout d'un an, c'est une dette. »",
      trouve: "<code>DECIMAL(6,2)</code> : six chiffres en tout, deux après la virgule, et rien d'approché."
    },
    {
      type: "requete",
      recit: "« Chaque passager reçoit un numéro. C'est le registre qui le donne, pas toi : un, deux, trois… Et un numéro donné n'est jamais redonné. » Elle te regarde. « Jamais. »",
      demande: "Crée <code>PASSAGER</code> : <code>idPassager</code>, un entier numéroté tout seul, clé primaire ; <code>nom</code>, un texte de 60 signes au plus, obligatoire.",
      solution: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR(60) NOT NULL\n);",
      voir: "DESCRIBE PASSAGER;",
      faux: [
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT PRIMARY KEY,\n  nom VARCHAR(60) NOT NULL\n);", non: "Qui donnera les numéros ? Il manque le mot qui les fait compter tout seuls." },
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR(60)\n);", non: "Un passager sans nom pourrait monter. Rends le nom obligatoire." },
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT,\n  nom VARCHAR(60) NOT NULL\n);", non: "Une colonne qui compte toute seule doit être une clé : dis que c'est la clé primaire." },
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR NOT NULL\n);", non: "Combien de signes, au plus ? <code>VARCHAR</code> attend un nombre entre parenthèses." }
      ],
      indices: [
        "On annonce la table, puis on décrit ses colonnes entre parenthèses, séparées par une virgule.",
        "Pour la première colonne : son type, le mot qui numérote, puis les deux mots de la clé primaire.",
        "Pour la seconde : du texte, sa taille, et l'interdiction d'être vide."
      ],
      reussite: "<code>PRI</code>, <code>auto_increment</code> : la table compte toute seule. Tison réclame le numéro 1. « Tu ne paies pas, dit Agrafe. — Je suis avec le chapeau », dit Tison.",
      trouve: "<code>INT AUTO_INCREMENT PRIMARY KEY</code> : le registre donne les numéros. <code>NOT NULL</code> : obligatoire."
    },
    {
      type: "toucher", code: true,
      recit: "« Et les bagages ? — J'ai fait leur table, dit Flâne. À ma façon : je note tout, je ne vérifie rien. — Donc une valise peut voyager dans un wagon qui n'existe pas », dit Agrafe.",
      demande: "Avec quel moteur le lien vers <code>WAGON</code> sera-t-il vraiment respecté ?",
      montre: ["CREATE TABLE BAGAGE (", "  idBagage INT PRIMARY KEY,", "  wagon INT,", "  FOREIGN KEY (wagon) REFERENCES WAGON(numero)", ") ENGINE=@;"],
      choix: [
        { t: "MyISAM", non: "C'est le moteur de Flâne. Il lit la ligne <code>FOREIGN KEY</code>, il sourit, et il l'oublie." },
        { t: "InnoDB", oui: true },
        { t: "utf8mb4", non: "Ça, c'est la façon d'écrire les lettres : les accents, les petits dessins. Pas un moteur." }
      ],
      preuve: { lang: "mysql", exception: "a foreign key constraint fails", voir: "INSERT INTO BAGAGE VALUES (1, 99); SELECT * FROM BAGAGE;" },
      indices: [
        "Deux moteurs, comme deux jumelles.",
        "L'un des deux sait tenir une promesse entre deux tables.",
        "C'est aussi celui que MySQL prend aujourd'hui, si on ne dit rien."
      ],
      reussite: "Le wagon 99 n'existe pas : la valise n'entre pas. Agrafe a un tout petit sourire. « La table des bagages restera comme elle est, dit Flâne. C'est signé. »",
      trouve: "<code>ENGINE=InnoDB</code> tient les clés étrangères. MyISAM les lit, et les oublie."
    },
    {
      type: "requete",
      recit: "Trente secondes. Dehors, on tape aux portes. « Et leur wagon ! crie Agrafe. Chaque passager a un wagon, et ce wagon existe ! » Tison souffle sur l'encre pour qu'elle sèche. La page roussit.",
      demande: "Refais <code>PASSAGER</code>, avec en plus <code>wagon</code> : un entier obligatoire, lié à la colonne <code>numero</code> de <code>WAGON</code>.",
      tables: "WAGON (numero, nom)",
      solution: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR(60) NOT NULL,\n  wagon INT NOT NULL,\n  FOREIGN KEY (wagon) REFERENCES WAGON(numero)\n) ENGINE=InnoDB;",
      ensuite: {
        titre: "Les portes s'ouvrent",
        ordres: [
          { nom: "Hector Sourdine, au wagon 2", t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Hector Sourdine', 2);" },
          { nom: "quelqu'un, au wagon 99", t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Quelqu''un', 99);" },
          { nom: "Zéphirine, sans wagon", t: "INSERT INTO PASSAGER (nom) VALUES ('Zéphirine');" },
          { nom: "Zéphirine, au wagon 5", t: "INSERT INTO PASSAGER (nom, wagon) VALUES ('Zéphirine', 5);" }
        ]
      },
      voir: "SELECT idPassager, nom, wagon FROM PASSAGER ORDER BY idPassager;",
      faux: [
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR(60) NOT NULL,\n  wagon INT NOT NULL\n) ENGINE=InnoDB;", non: "Quelqu'un voyage au wagon 99 ! Ou bien rien ne relie cette colonne aux wagons, ou bien le moteur est celui de Flâne, qui lit le lien et l'oublie." },
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR(60) NOT NULL,\n  wagon INT NOT NULL,\n  FOREIGN KEY (wagon) REFERENCES WAGON(numero)\n) ENGINE=MyISAM;", non: "Quelqu'un voyage au wagon 99 ! Ou bien rien ne relie cette colonne aux wagons, ou bien le moteur est celui de Flâne, qui lit le lien et l'oublie." },
        { t: "CREATE TABLE PASSAGER (\n  idPassager INT AUTO_INCREMENT PRIMARY KEY,\n  nom VARCHAR(60) NOT NULL,\n  wagon INT,\n  FOREIGN KEY (wagon) REFERENCES WAGON(numero)\n) ENGINE=InnoDB;", non: "Zéphirine est montée deux fois, dont une sans wagon. Rends cette colonne obligatoire." }
      ],
      indices: [
        "Reprends la table de tout à l'heure, et ajoute-lui une troisième colonne.",
        "Après les colonnes, une ligne de plus dit : cette colonne-ci pointe vers cette colonne-là.",
        "Elle commence par deux mots anglais, « clé étrangère », et contient « fait référence à »."
      ],
      reussite: "Le wagon 99 est resté sur le quai. Et regarde les numéros : 1, puis 3. Le 2 a été donné à quelqu'un qu'on a refusé. Il ne sera pas redonné."
    }
  ],
  fin: "La table est prête, l'encre encore tiède. Flâne ouvre toutes les portes sans rien demander à personne. Quarante-six billets se tendent en même temps. Un gros monsieur en gilet te glisse une praline dans la main. « Courage ! » Tison mange la praline.",
  acquis: "Tu sais choisir un type, laisser le registre numéroter, et lier une table à une autre.",
  suite: "Au même moment, dans le fourgon, une valise rouge a trouvé sa place. Personne ne l'a portée. Personne ne l'a vue entrer. Sur la table de Flâne, pourtant, elle est notée. Flâne note tout."
};
