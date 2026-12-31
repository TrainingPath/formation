/* Jour 14 — « Il ne manque rien », épisode 14 : la clé étrangère du bon côté, ON DELETE CASCADE, trois stratégies d'héritage, une multiplicité tenue par la base.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "La dernière ligne",
  decor: "voeux-tableau",
  decorFin: "voeux-sept",
  moteur: "mysql",
  avant: "La machine avait tout appris, et une prise a suffi. Il lui faut une mémoire qui reste.",
  base: "CREATE TABLE tiroir (tiroir_id INT PRIMARY KEY);\nINSERT INTO tiroir VALUES (5), (6), (7), (8);",
  debut: "Mardi. Quarante kilos de registre, à recopier depuis le début. « Dans une base, cette fois, dit Mlle Pie. Une classe, une table. Un attribut, une colonne. Un objet, une ligne. — Et les opérations ? — Une table ne fait rien, dit-elle. C'est très reposant. »",
  but: "Faire descendre le plan jusqu'à une base qui sait refuser.",
  etapes: [
    {
      type: "toucher",
      recit: "On dessine au tableau noir. Assis par terre, ils copient tous : trois gardiens, un petit garçon, la directrice, le chien. <code>Client \"1\" -- \"0..*\" Voeu</code> : un client peut avoir plusieurs vœux, un vœu n'a qu'un client.",
      demande: "Où va la clé étrangère ?",
      choix: [
        { t: "Dans <code>client</code> : une colonne <code>voeu_id</code>", non: "Josette en a déposé onze. Dans une case, on n'écrit qu'une valeur." },
        { t: "Dans les deux tables, pour être sûr", non: "Écrit deux fois, un jour cela dira deux choses différentes." },
        { t: "Dans <code>voeu</code> : une colonne <code>client_id</code>", oui: true },
        { t: "Dans une troisième table", non: "C'est pour « plusieurs » des deux côtés. Ici, d'un côté, il n'y en a qu'un." }
      ],
      indices: [
        "Combien de valeurs faudrait-il écrire dans la case ?",
        "La clé va du côté qui n'a qu'un seul partenaire.",
        "Un vœu n'a qu'un client. Un client a parfois onze vœux."
      ],
      reussite: "Du côté « plusieurs ». Chaque vœu sait à qui il est, et tient dans une ligne. Le chien aussi a tout copié. On n'ose pas regarder sa feuille.",
      trouve: "Association 1 à plusieurs : une clé étrangère, du côté « plusieurs »."
    },
    {
      type: "toucher", code: true,
      recit: "Et le losange plein ? Le vœu 12 a fait pousser une chevelure, et fourni la brosse. S'il s'en va, elles s'en vont. En Python, il fallait y penser. Une base, elle, peut s'en charger.",
      demande: "Que faut-il au bout de la clé ?",
      base: "CREATE TABLE voeu (voeu_id INT PRIMARY KEY);\nINSERT INTO voeu VALUES (12), (13);",
      montre: ["CREATE TABLE effet (", "  effet_id INT PRIMARY KEY,", "  nom VARCHAR(60) NOT NULL,", "  voeu_id INT NOT NULL,", "  FOREIGN KEY (voeu_id)", "    REFERENCES voeu (voeu_id)", "    @", ");"],
      choix: [
        { t: "ON DELETE RESTRICT", non: "Elle refuserait d'effacer un vœu tant qu'il fait quelque chose. C'est ce qu'on choisit pour un losange creux." },
        { t: "ON DELETE CASCADE", oui: true },
        { t: "ON UPDATE CASCADE", non: "Cela suit un vœu qui change de numéro. Ici, il s'en va." }
      ],
      preuve: { lang: "mysql", voir: "INSERT INTO effet VALUES (1, 'une chevelure', 12), (2, 'une brosse', 12), (3, 'un air à siffler', 13); DELETE FROM voeu WHERE voeu_id = 12; SELECT nom FROM effet;" },
      indices: [
        "Quand on efface le tout, ses parties doivent disparaître avec lui.",
        "Effacer se dit <code>DELETE</code>.",
        "Et de proche en proche, comme de l'eau dans un escalier."
      ],
      reussite: "On l'essaie sur une copie. La chevelure et la brosse s'en vont, l'air à siffler reste. Au guichet, le monsieur fait son nœud de cravate. Il ne saura jamais.",
      trouve: "Composition : clé étrangère <code>NOT NULL</code>, et <code>ON DELETE CASCADE</code>."
    },
    {
      type: "ecrire",
      recit: "Reste l'héritage : <code>VoeuPourSoi</code> et <code>VoeuPourAutrui</code> sont des <code>Voeu</code>. Une base ne connaît pas cela. Il faut choisir entre trois façons, et chacune a son défaut. « Comme les tantes », dit Tison.",
      demande: "À qui ce défaut ? 1 : une table par classe concrète. 2 : une seule table. 3 : une par classe, clé partagée.",
      montre: ["# a  beaucoup de cases vides", "# b  une jointure à chaque", "#    lecture", "# c  les colonnes communes", "#    sont recopiées partout"],
      reponses: ["231", "2 3 1", "2, 3, 1"],
      faux: [
        { t: "321", non: "Une seule table pour tous : chaque ligne traîne les colonnes des autres. Vides." },
        { t: "213", non: "Pour lire un vœu entier, quand il est coupé entre deux tables, il faut les joindre." }
      ],
      preuve: { lang: "python", dans: ["import re", "defauts = re.split(r\"# [abc]  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"2\" if \"vides\" in d else \"3\" if \"jointure\" in d else \"1\" for d in defauts))"], sortie: "231" },
      indices: [
        "Imagine tout le monde dans la même table. Que mettre dans les colonnes des autres ?",
        "Imagine un vœu coupé en deux : le commun d'un côté, le particulier de l'autre.",
        "Celle qui reste recopie <code>texte</code> et <code>depot</code> deux fois."
      ],
      reussite: "Aucune n'est la bonne. « Il faut savoir quel défaut on préfère, dit la directrice. C'est vrai pour beaucoup de choses. » Elle regarde Blindé, qui lustre une poignée.",
      trouve: "Trois stratégies, trois défauts : colonnes recopiées, cases vides, jointures."
    },
    {
      type: "requete",
      recit: "Et la règle de la maison : <code>Tiroir \"1\" -- \"0..1\" Voeu</code>. Toujours un tiroir, jamais deux vœux dans le même. Mlle Pie a ouvert le registre à la dernière page du 26 mai 1968. Elle dictera.",
      demande: "Crée <code>voeu</code> : <code>voeu_id</code>, clé primaire ; <code>depot</code>, une date ; <code>nom</code> ; <code>tiroir_id</code>, lié à <code>tiroir</code>. Tout est obligatoire.",
      tables: "tiroir (tiroir_id)",
      solution: "CREATE TABLE voeu (\n  voeu_id INT PRIMARY KEY,\n  depot DATE NOT NULL,\n  nom VARCHAR(60) NOT NULL,\n  tiroir_id INT NOT NULL UNIQUE,\n  FOREIGN KEY (tiroir_id) REFERENCES tiroir (tiroir_id)\n);",
      ensuite: {
        titre: "La dernière page du 26 mai 1968",
        ordres: [
          { nom: "Abel Couture, tiroir 5", t: "INSERT INTO voeu VALUES (1, '1968-05-26', 'Abel Couture', 5);" },
          { nom: "Mme Couture, tiroir 6", t: "INSERT INTO voeu VALUES (2, '1968-05-26', 'Mme Couture', 6);" },
          { nom: "son cousin, tiroir 6 aussi", t: "INSERT INTO voeu VALUES (3, '1968-05-26', 'son cousin', 6);" },
          { nom: "un distrait, tiroir 99", t: "INSERT INTO voeu VALUES (4, '1968-05-26', 'un distrait', 99);" },
          { nom: "« Désiré, 7 », et pas de tiroir", t: "INSERT INTO voeu VALUES (5, '1968-05-26', 'Désiré, 7', NULL);" }
        ]
      },
      voir: "SELECT nom, tiroir_id FROM voeu ORDER BY voeu_id;",
      faux: [
        { t: "CREATE TABLE voeu (\n  voeu_id INT PRIMARY KEY,\n  depot DATE NOT NULL,\n  nom VARCHAR(60) NOT NULL,\n  tiroir_id INT NOT NULL,\n  FOREIGN KEY (tiroir_id) REFERENCES tiroir (tiroir_id)\n);", non: "Le cousin s'est glissé dans le tiroir 6, avec Mme Couture. Il manque un mot qui dit : pas deux fois." },
        { t: "CREATE TABLE voeu (\n  voeu_id INT PRIMARY KEY,\n  depot DATE NOT NULL,\n  nom VARCHAR(60) NOT NULL,\n  tiroir_id INT NOT NULL UNIQUE\n);", non: "Le tiroir 99 n'existe pas, et il est occupé. Rien ne relie la colonne aux vrais tiroirs." },
        { t: "CREATE TABLE voeu (\n  voeu_id INT PRIMARY KEY,\n  depot DATE NOT NULL,\n  nom VARCHAR(60) NOT NULL,\n  tiroir_id INT UNIQUE,\n  FOREIGN KEY (tiroir_id) REFERENCES tiroir (tiroir_id)\n);", non: "Un vœu sans tiroir vient d'entrer. Le plan dit « 1 » : la case ne peut pas rester vide." }
      ],
      indices: [
        "Quatre colonnes, toutes interdites de rester vides, puis la clé étrangère.",
        "« Jamais deux vœux dans le même » : un seul mot, au bout de la dernière colonne.",
        "La base refuse alors les doublons : <code>UNIQUE</code>."
      ],
      reussite: "La base refuse la dernière. « C'est mal écrit, dit Blindé. Désiré, 7… Le numéro désiré : le 7 ! » On corrige la page, on la met au 7, et la base est contente."
    }
  ],
  fin: "On descend ouvrir le tiroir 7, pour être sûr. Il est tout en bas, tout petit, très ancien. Et il est vide. « C'est celui-là, murmure la directrice. Le seul. » Samedi, on avait juré de ne plus jamais corriger la réalité pour qu'elle rentre dans le plan. Personne n'y pense.",
  acquis: "Tu sais traduire un plan de classes en tables, avec des refus qui tiennent tout seuls.",
  suite: "« Et si on lui demandait, tout simplement ? » dit Tison. Tout le monde se retourne. À qui ? À lui. Depuis le temps, personne n'y avait pensé. « À voix haute ? — Ou par écrit. Tout dépend si l'on peut attendre la réponse, dis-tu, ou si l'on a autre chose à faire. »"
};
