/* Leçon 4 — « Un mont et une merveille », épisode 4 : plusieurs des deux côtés, un numéro qui ne resservira pas, compter un rayon, la table qui note ce que dit la voix.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Elle suit",
  decor: "mont-bon",
  decorFin: "mont-soupe",
  avant: "Personne de perdu, dit la concierge. Et la petite voix ne sait pas ce que c'est que voir.",
  debut: "Jeudi, Mme Niveau relit le bon. « Livrés : un mont, une merveille. Je vois le mont. » Il prend la moitié du ciel. « La merveille suit, dit Mme Merveille. — Depuis lundi ? » La maire porte un niveau à bulle autour du cou. La bulle n'a jamais bougé de sa vie. Mme Niveau fronce les sourcils, et la regarde de plus près.",
  but: "Ranger le catalogue dans des tables, et regarder ce qu'il y a vraiment dedans.",
  moteur: "mysql",
  base: "CREATE TABLE categorie (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(50) NOT NULL);\nCREATE TABLE article (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(100) NOT NULL, categorie_id INT NOT NULL, FOREIGN KEY (categorie_id) REFERENCES categorie(id));\nINSERT INTO categorie (nom) VALUES ('Monts'), ('Merveilles'), ('Souvenirs');\nINSERT INTO article (nom, categorie_id) VALUES ('Grand Mont', 1), ('Petit Mont', 1), ('Mont pour débuter', 1), ('Mont pliant', 1), ('Boule à neige', 3);",
  etapes: [
    {
      type: "toucher",
      recit: "Un client peut louer plusieurs monts, un hiver après l'autre. Un mont peut partir chez plusieurs clients, chacun son tour. Sur le plan, entre les deux cases, il y a un trait, et « plusieurs » écrit aux deux bouts.",
      demande: "Que devient ce trait, dans la base ?",
      choix: [
        { t: "Une colonne <code>client_id</code>, dans <code>mont</code>", non: "Il n'y a de place que pour un client. Au deuxième hiver, on efface le premier." },
        { t: "Une colonne <code>mont_id</code>, dans <code>client</code>", non: "Un seul mont par client, pour toute la vie ? Le second ne saurait où se mettre." },
        { t: "Une table de plus, <code>location</code> : un client et un mont par ligne", oui: true },
        { t: "Une colonne où l'on écrit « 3, 7 et 12 »", non: "Et pour retrouver le 7 ? La base ne lit pas les listes griffonnées dans une case." }
      ],
      indices: [
        "Une colonne ne garde qu'une chose à la fois.",
        "Aucun des deux côtés ne peut porter ce trait tout seul.",
        "Entre les deux, il faut un endroit où l'on note chaque rencontre."
      ],
      reussite: "Une ligne par rencontre : tel client, tel mont, tel hiver. « Comme dans un carnet de bal », dit Mme Merveille. Elle avait un carnet de bal. Personne ne l'avait rempli.",
      trouve: "« Plusieurs » des deux côtés : une table de liaison, entre les deux."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque article reçoit son numéro tout seul : 1, 2, 3. Cette nuit, quelqu'un a ajouté « Tison, guide, gratuit » au catalogue. C'est le 3. On l'efface. Puis on inscrit la boule à neige. MySQL ne revient jamais en arrière.",
      demande: "Quel numéro porte la boule à neige ? En chiffres.",
      montre: ["INSERT INTO article (nom) VALUES ('Grand Mont'), ('Petit Mont'), ('Tison');", "DELETE FROM article WHERE nom = 'Tison';", "INSERT INTO article (nom) VALUES ('Boule à neige');", "", "SELECT id FROM article WHERE nom = 'Boule à neige';"],
      reponses: ["4"],
      faux: [
        { t: "3", non: "C'était celui de Tison. Il ne resservira plus : un numéro donné l'est pour toujours." },
        { t: "2", non: "Le 2, c'est le Petit Mont. Il est toujours là." }
      ],
      preuve: { lang: "mysql", dans: ["DROP TABLE article;", "CREATE TABLE article (id INT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(100) NOT NULL);", "@"] },
      indices: [
        "Les trois premiers ont pris trois numéros.",
        "Effacer la ligne ne rend pas son numéro.",
        "Le compteur en était à 3. Il continue."
      ],
      reussite: "Le 4. Le 3 restera vide à jamais, comme une chaise où quelqu'un s'est assis. Tison trouve cela très flatteur.",
      trouve: "<code>AUTO_INCREMENT</code> : la base compte toute seule, et ne redonne pas un numéro."
    },
    {
      type: "requete",
      recit: "Au catalogue, trois rayons : 1, les Monts ; 2, les Merveilles ; 3, les souvenirs. « C'est quoi, merveille ? » demande la petite voix, dehors. Mme Merveille fait comme si elle n'avait pas entendu. Elle classe des papiers. Toi, tu vas voir.",
      demande: "Compte les articles dont <code>categorie_id</code> vaut 2.",
      tables: "categorie (id, nom), article (id, nom, categorie_id)",
      solution: "SELECT COUNT(*) FROM article WHERE categorie_id = 2;",
      faux: [
        { t: "SELECT COUNT(*) FROM categorie WHERE id = 2;", non: "Un : le rayon existe bien. Tu as compté l'étiquette, pas ce qu'il y a dessus." },
        { t: "SELECT COUNT(*) FROM article;", non: "Tout le magasin à la fois. On ne regarde qu'un rayon." },
        { t: "SELECT COUNT(*) FROM article WHERE categorie_id = 1;", non: "Ça, ce sont les Monts. Il y en a. L'autre rayon." }
      ],
      indices: [
        "On ne veut pas les lignes : on veut savoir combien il y en a.",
        "Les articles sont dans <code>article</code>, et chacun dit à quel rayon il est.",
        "<code>SELECT COUNT(*)</code>, la bonne table, et une condition sur le rayon."
      ],
      reussite: "Zéro. « En rupture, dit Mme Merveille, sans se retourner. — Depuis quand ? » Tu remontes tout le catalogue. Il n'y en a jamais eu. Pas une. Elle classe encore plus vite.",
      trouve: "Une étiquette sur un rayon ne remplit pas le rayon. On compte."
    },
    {
      type: "requete",
      recit: "« Cette montagne dit des choses, dit Tison. Il faudrait les noter. On comprendra peut-être plus tard. » C'est l'idée la plus intelligente de la semaine. Il en est le premier surpris.",
      demande: "Crée <code>phrase</code> : <code>id</code>, clé primaire automatique ; <code>jour</code>, une <code>DATE</code> obligatoire ; <code>texte</code>, deux cents signes au plus, obligatoire.",
      tables: "categorie (id, nom), article (id, nom, categorie_id)",
      solution: "CREATE TABLE phrase (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  jour DATE NOT NULL,\n  texte VARCHAR(200) NOT NULL\n);",
      ensuite: {
        titre: "On note les premières phrases, et l'on essaie de se tromper",
        ordres: [
          { nom: "lundi", t: "INSERT INTO phrase (jour, texte) VALUES ('2028-01-03', 'C''est qui ?');" },
          { nom: "mardi", t: "INSERT INTO phrase (jour, texte) VALUES ('2028-01-04', 'Moi !');" },
          { nom: "une phrase sans jour", t: "INSERT INTO phrase (texte) VALUES ('Toi.');" },
          { nom: "un jour sans phrase", t: "INSERT INTO phrase (jour) VALUES ('2028-01-05');" }
        ]
      },
      voir: "SELECT id, jour, texte FROM phrase ORDER BY id;",
      faux: [
        { t: "CREATE TABLE phrase (\n  id INT PRIMARY KEY,\n  jour DATE NOT NULL,\n  texte VARCHAR(200) NOT NULL\n);", non: "Rien n'est entré. Qui donne les numéros ? Il manque le mot qui fait compter la base toute seule." },
        { t: "CREATE TABLE phrase (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  jour DATE,\n  texte VARCHAR(200) NOT NULL\n);", non: "Une phrase est entrée sans son jour. On ne saura plus jamais quand elle a été dite." },
        { t: "CREATE TABLE phrase (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  jour DATE NOT NULL,\n  texte VARCHAR(200)\n);", non: "Mercredi est entré, avec du vide à la place de la phrase. Le texte aussi est obligatoire." }
      ],
      indices: [
        "Trois colonnes, séparées par des virgules. La première compte toute seule.",
        "Une date a son type à elle. Un texte de longueur variable aussi, avec sa longueur entre parenthèses.",
        "« Obligatoire » s'écrit en deux mots, au bout de la ligne : jamais vide."
      ],
      reussite: "« C'est qui ? » « Moi ! » Deux lignes. Il reste beaucoup de place en dessous. Tison taille un crayon, au cas où la base se fatiguerait."
    }
  ],
  fin: "Le soir, dans la baraque, la marmite est vide et les bols sont pleins. Tison regarde le sien. Il penche la tête. La soupe est de travers. Oh, à peine : d'un côté, elle monte un cheveu plus haut. Il tourne le bol. C'est toujours du même côté.",
  acquis: "Tu sais traduire un plan en tables, et laisser la base refuser ce qui n'a pas de sens.",
  suite: "Il ne dit rien à personne. Un guide ne s'affole pas pour une soupe. Dehors, Colline est assise dans la neige, sa luge sur les genoux. Elle dit à la montagne tous les mots qu'elle connaît. Et la petite voix les prend, un par un, comme des bonbons."
};
