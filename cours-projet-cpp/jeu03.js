/* Leçon 3 — « Sans filet », épisode 3 : où range-t-on un lien, une clé étrangère qui peut rester vide, DEFAULT, la table du Carnet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Sans filet",
  titre: "À trouver",
  decor: "filet-plan",
  decorFin: "filet-table",
  moteur: "mysql",
  avant: "Mardi, quelqu'un l'a rattrapée, à douze mètres. Ce n'est aucun des douze artistes.",
  base: "CREATE TABLE spectacle (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(100) NOT NULL);\nINSERT INTO spectacle (nom) VALUES ('La Grande Voltige'), ('Cent kilos'), ('Le Chapeau');",
  debut: "On fouille la Malle. Tout au fond, sous les chapeaux, le premier plan du cirque, dessiné par Grand-mère Patatras : des cases, des traits, des ronds de café. Une case <em>Numéro</em>. Une case <em>Artiste</em>. Et d'une case à l'autre, un trait, avec trois mots écrits dessus : <em>est rattrapé par</em>.",
  but: "Passer du dessin à la vraie base, sans rien perdre en route.",
  etapes: [
    {
      type: "toucher",
      recit: "Le plan est clair. Un artiste peut en rattraper plusieurs. Un numéro, lui, n'a qu'une personne pour le rattraper, ou bien personne. Au cirque, on dit : un porteur. Dans une base, pas de traits : des colonnes.",
      demande: "Que devient le trait ?",
      choix: [
        { t: "Une colonne <code>porteur_id</code>, dans <code>numero</code>", oui: true },
        { t: "Une colonne <code>numero_id</code>, dans <code>artiste</code>", non: "Un artiste qui porte trois numéros aurait besoin de trois colonnes. Et demain, d'une quatrième." },
        { t: "Le nom du porteur, recopié dans <code>numero</code>", non: "Le jour où il change de nom de scène, le plan ment. On note son numéro, pas son nom." },
        { t: "Rien : un trait, cela ne se range pas", non: "Alors on ne saura jamais qui rattrape qui. C'est un peu le problème, en ce moment." }
      ],
      indices: [
        "De quel côté n'y en a-t-il qu'un, au plus ?",
        "Chaque numéro n'a qu'un porteur : une seule case suffit.",
        "Cette case va donc à côté du nom du numéro."
      ],
      reussite: "Un porteur, c'est celui qui attend en bas, les bras ouverts. Son numéro ira dans une case, à côté de chaque saut. On déplie la suite du plan. Elle sent le café et la violette.",
      trouve: "Le lien se range du côté où il n'y en a qu'un."
    },
    {
      type: "toucher", code: true,
      recit: "On recopie. <em>Les Barres jumelles. Porteur : Biscoteau père. La Grande Voltige. Porteur : à trouver.</em> À trouver ! Vingt ans après, c'est encore écrit. La base, elle, veut une valeur qu'elle comprend.",
      demande: "Que mets-tu dans la case ?",
      montre: ["CREATE TABLE numero (", "  id INT AUTO_INCREMENT PRIMARY KEY,", "  nom VARCHAR(100) NOT NULL,", "  porteur_id INT,", "  FOREIGN KEY (porteur_id) REFERENCES artiste(id)", ");", "INSERT INTO numero (nom, porteur_id)", "VALUES ('La Grande Voltige', @);"],
      choix: [
        { t: "0", non: "Zéro, c'est encore quelqu'un : la base cherche l'artiste numéro 0. Il n'existe pas, et elle refuse." },
        { t: "'à trouver'", non: "Un texte, dans une case à nombres. Elle refuse." },
        { t: "13", non: "Ils sont douze. Un lien vers personne, la base n'en veut pas." },
        { t: "NULL", oui: true }
      ],
      preuve: { lang: "mysql", dans: ["CREATE TABLE artiste (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(50) NOT NULL);", "INSERT INTO artiste (nom) VALUES ('Zéphyrine'), ('Avalanche'), ('Biscoteau'), ('Sornette'), ('Lance'), ('Rattrape'), ('Baguette'), ('Mme Louche'), ('Clou'), ('Pinceau'), ('Bobine'), ('Seau');", "@"], voir: "SELECT nom, porteur_id FROM numero;", sortie: "La Grande Voltige | NULL" },
      indices: [
        "Le lien doit mener à quelqu'un qui existe. Ou bien à rien du tout.",
        "La colonne <code>nom</code> est obligatoire. Celle-ci, non.",
        "Une case vide a un nom, en SQL."
      ],
      reussite: "La base accepte. Une case vide, depuis vingt ans. La directrice retourne le contrat. « On n'a jamais embauché personne. Quelqu'un la rattrape tous les soirs, et on ne le paie même pas ! »",
      trouve: "Une clé étrangère mène à une ligne qui existe, ou bien reste vide : <code>NULL</code>."
    },
    {
      type: "ecrire",
      recit: "Chaque numéro a deux réserves, qu'on ne mélange pas : des places à louer, des affiches à vendre. Maître Sornette, magicien, inscrit le sien. Il donne le nom, les places, et il oublie le reste. Il oublie souvent.",
      demande: "Combien d'affiches la base lui compte-t-elle ? En chiffres.",
      montre: ["CREATE TABLE numero (", "  id INT AUTO_INCREMENT PRIMARY KEY,", "  nom VARCHAR(100) NOT NULL,", "  places INT NOT NULL DEFAULT 0,", "  affiches INT NOT NULL DEFAULT 0", ");", "INSERT INTO numero (nom, places) VALUES ('Le Chapeau', 60);"],
      reponses: ["0"],
      faux: [
        { t: "60", non: "Ce sont les places. Deux réserves, deux colonnes." },
        { t: "NULL", non: "<code>NOT NULL</code> l'interdit. Le plan a prévu les gens distraits : relis la fin de la ligne." }
      ],
      preuve: { lang: "mysql", voir: "SELECT affiches FROM numero;", sortie: "0" },
      indices: [
        "Il n'a rien dit des affiches. La base ne reste pas pour autant sans réponse.",
        "Un mot, au bout de la colonne, dit quoi mettre quand on ne dit rien.",
        "<code>DEFAULT</code>."
      ],
      reussite: "Zéro. Pas vide : zéro. « J'avais bien une affiche, dit Maître Sornette. Je l'ai fait disparaître. Je ne sais plus où. »",
      trouve: "<code>DEFAULT</code> : la valeur que l'on met quand personne ne dit rien."
    },
    {
      type: "requete",
      recit: "« Et chaque soir, dit la directrice, on note tout dans le Carnet. La hauteur où on la rattrape. Et le nombre de places louées. — Pour quoi faire, les places ? — Pour le maïs », dit Tison. Au Carnet, il faut une table.",
      demande: "Crée <code>carnet</code> : <code>id</code>, clé primaire automatique ; <code>hauteur</code>, quatre chiffres dont deux décimales, obligatoire ; <code>places</code>, un entier obligatoire, 0 par défaut.",
      tables: "spectacle (id, nom)",
      solution: "CREATE TABLE carnet (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  hauteur DECIMAL(4,2) NOT NULL,\n  places INT NOT NULL DEFAULT 0\n);",
      ensuite: {
        titre: "On recopie les deux premiers soirs, et l'on essaie de se tromper",
        ordres: [
          { nom: "mardi : 12 mètres, 600 places", t: "INSERT INTO carnet (hauteur, places) VALUES (12, 600);" },
          { nom: "lundi : 0 mètre, et on ne dit rien des places", t: "INSERT INTO carnet (hauteur) VALUES (0);" },
          { nom: "un soir à 6 mètres 50", t: "INSERT INTO carnet (hauteur, places) VALUES (6.5, 800);" },
          { nom: "un soir sans hauteur", t: "INSERT INTO carnet (places) VALUES (600);" }
        ]
      },
      voir: "SELECT hauteur, places FROM carnet ORDER BY id;",
      faux: [
        { t: "CREATE TABLE carnet (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  hauteur INT NOT NULL,\n  places INT NOT NULL DEFAULT 0\n);", non: "Six mètres cinquante sont devenus sept. Il te faut un type qui garde les centimètres." },
        { t: "CREATE TABLE carnet (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  hauteur DECIMAL(4,2),\n  places INT NOT NULL DEFAULT 0\n);", non: "Un soir est entré sans hauteur. C'est pourtant la seule chose qu'on lui demande." },
        { t: "CREATE TABLE carnet (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  hauteur DECIMAL(4,2) NOT NULL,\n  places INT NOT NULL\n);", non: "Lundi n'est pas entré : personne n'avait rien dit des places. Donne à la base de quoi remplir la case toute seule." },
        { t: "CREATE TABLE carnet (\n  id INT PRIMARY KEY,\n  hauteur DECIMAL(4,2) NOT NULL,\n  places INT NOT NULL DEFAULT 0\n);", non: "Aucun soir n'est entré. Qui donne les numéros ? Il manque le mot qui les fait compter tout seuls." }
      ],
      indices: [
        "Trois colonnes. La première compte toute seule.",
        "Des centimètres, au plus juste : un nombre exact, avec le total de ses chiffres, puis ceux d'après la virgule.",
        "La troisième est obligatoire, et finit par ce qu'on y met quand personne ne dit rien."
      ],
      reussite: "Le Carnet a sa table. Mardi : douze mètres, six cents places. Lundi : zéro, zéro. « Un tout petit lundi », dit Tison, et il tourne la page."
    }
  ],
  fin: "Dehors, un jeune monsieur très sérieux déplie une petite table. Chapeau gris, jumelles autour du cou. Il pose une pancarte : <em>LE TRUC, ENFIN EXPLIQUÉ. 1 ÉCU.</em> « C'est tout vu, dit-il. Personne ne rattrape onze tonnes. Il y a un truc. Il y a <em>toujours</em> un truc. »",
  acquis: "Tu sais passer d'un plan à des tables, avec leurs liens, leurs types et leurs valeurs par défaut.",
  suite: "Il s'appelle Monsieur Toutvu, et il vend des enveloppes cachetées. « Il me rappelle quelqu'un, dit Tison. Quelqu'un de pressé. » Cent personnes en achètent, et entrent en souriant. Ce soir-là : « Dix… — …mètres », disent les jumelles. Avalanche dit merci quand même."
};
