/* Leçon 12 — « Personne au numéro 47 », épisode 12 : ROW_NUMBER, RANK, les ex æquo, PARTITION BY, le premier de chaque groupe.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Personne au numéro 47",
  titre: "Seize minutes",
  decor: "veilleuse-fourgon",
  decorFin: "veilleuse-jumelles",
  moteur: "mysql",
  avant: "Le 47, c'est un œuf de dragon : l'œuf de Vesprée, celle qui tire le train. Il doit éclore à l'aube. Il était dans la valise rouge, au chaud. Le nid est encore tiède, et il est vide. Quelqu'un l'a pris.",
  base: "CREATE TABLE VISITE (idVisite INT PRIMARY KEY, nom VARCHAR(40) NOT NULL, arrivee INT NOT NULL, duree INT NOT NULL);\nINSERT INTO VISITE VALUES (1, 'Agrafe', 5, 4), (2, 'Madame Tiède', 12, 3), (3, 'Hector Sourdine', 20, 2), (4, 'Madame Tiède', 47, 3), (5, 'Agrafe', 60, 4), (6, 'Hector Sourdine', 71, 2), (7, 'Agrafe', 118, 16), (8, 'Madame Tiède', 118, 5), (9, 'Tison', 151, 1);",
  debut: "Deux heures quarante. « Un œuf de dragon, dit Agrafe, cela vit quatre heures hors du nid. Pas une de plus. » Elle est entrée sans qu'on l'entende. Elle regarde la valise ouverte, et elle s'appuie au mur. « Qui ? » dit-elle. Flâne ouvre son carnet : les visites, à la minute.",
  but: "Trouve qui est venu, et dans quel ordre.",
  etapes: [
    {
      type: "requete", trie: true,
      recit: "Les visites sont notées en minutes depuis minuit. On va remonter le temps : la plus récente porte le numéro 1, celle d'avant le 2. Flâne note tout, mais jamais dans l'ordre.",
      demande: "Montre <code>nom</code>, <code>arrivee</code>, et un <code>numero</code> donné par <code>ROW_NUMBER</code>, de la visite la plus récente à la plus ancienne. Range par <code>numero</code>.",
      base: "DELETE FROM VISITE WHERE idVisite = 8;",
      tables: "VISITE (idVisite, nom, arrivee, duree)",
      solution: "SELECT nom, arrivee, ROW_NUMBER() OVER (ORDER BY arrivee DESC) AS numero FROM VISITE ORDER BY numero;",
      faux: [
        { t: "SELECT nom, arrivee, ROW_NUMBER() OVER (ORDER BY arrivee) AS numero FROM VISITE ORDER BY numero;", non: "Le numéro 1 est la visite la plus ancienne. On remonte le temps : dis au classement de descendre." },
        { t: "SELECT nom, arrivee, ROW_NUMBER() AS numero FROM VISITE ORDER BY arrivee DESC;", non: "Numéroter, mais d'après quoi ? Ce genre de fonction a toujours besoin de <code>OVER</code>." },
        { t: "SELECT nom, arrivee, COUNT(*) AS numero FROM VISITE GROUP BY nom, arrivee ORDER BY arrivee DESC;", non: "Tu comptes, et tu trouves 1 partout. Ici, on numérote." }
      ],
      indices: [
        "Trois colonnes, dont la dernière est une fonction.",
        "Après la fonction, <code>OVER</code>, et entre parenthèses : dans quel ordre on numérote.",
        "Le plus récent, c'est le plus grand nombre de minutes."
      ],
      reussite: "Numéro 1 : Tison, à la minute 151. Tout le monde rit, même Agrafe. « J'étais avec vous ! dit Tison. On était tous là ! » C'est vrai. On passe au numéro 2.",
      trouve: "<code>ROW_NUMBER() OVER (ORDER BY …)</code> numérote les lignes, sans en fondre aucune."
    },
    {
      type: "toucher", code: true,
      recit: "« Attends, dit Flâne. J'ai sauté une page. » Une visite de plus, à la minute 118. La même minute qu'Agrafe. Deux personnes ensemble : il leur faut le même rang, et le suivant doit sauter un numéro.",
      demande: "Quelle fonction donne 1, 2, 2, 4 ?",
      montre: ["SELECT nom, arrivee,", "  @ OVER (ORDER BY arrivee DESC) AS rang", "FROM VISITE", "ORDER BY arrivee DESC, nom LIMIT 4;"],
      choix: [
        { t: "ROW_NUMBER()", non: "Elle donne 1, 2, 3, 4 : elle départage tout le monde, même à la même minute." },
        { t: "RANK()", oui: true },
        { t: "DENSE_RANK()", non: "1, 2, 2, 3 : le même rang pour les deux, mais elle ne saute rien." },
        { t: "COUNT()", non: "Une parenthèse vide ne se compte pas." }
      ],
      preuve: { lang: "mysql" },
      indices: [
        "Trois fonctions classent. Une seule fait les deux choses qu'on demande.",
        "Celle qui numérote ne connaît pas les ex æquo.",
        "Celle qui est « dense » ne laisse pas de trou."
      ],
      reussite: "Agrafe et Madame Tiède. Deuxièmes ensemble. Le silence tombe comme une bâche. « Vous vous connaissez ? » demandes-tu. Agrafe regarde ses chaussures.",
      trouve: "À égalité, <code>RANK</code> : 1, 2, 2, 4. <code>DENSE_RANK</code> : 1, 2, 2, 3. <code>ROW_NUMBER</code> : 1, 2, 3, 4."
    },
    {
      type: "requete",
      recit: "« Une visite de fourgon, cela dure trois ou quatre minutes », dit Flâne. Pour chaque visite, on veut voir la durée habituelle de la même personne, juste à côté. Sans perdre une seule ligne.",
      demande: "Montre <code>nom</code>, <code>duree</code>, et la moyenne des <code>duree</code> de cette personne, sur chaque ligne.",
      tables: "VISITE (idVisite, nom, arrivee, duree)",
      solution: "SELECT nom, duree, AVG(duree) OVER (PARTITION BY nom) AS habitude FROM VISITE;",
      faux: [
        { t: "SELECT nom, AVG(duree) AS duree, AVG(duree) AS habitude FROM VISITE GROUP BY nom;", non: "<code>GROUP BY</code> a fondu les visites. Il en reste une ligne par personne : on ne voit plus laquelle est bizarre." },
        { t: "SELECT nom, duree, AVG(duree) OVER () AS habitude FROM VISITE;", non: "La moyenne de tout le monde mélangé. Découpe la fenêtre : une partie par personne." },
        { t: "SELECT nom, duree, AVG(duree) FROM VISITE;", non: "Une moyenne, et plusieurs visites en face : MySQL ne sait pas quoi montrer. Il manque la fenêtre." }
      ],
      indices: [
        "Une moyenne, mais avec <code>OVER</code>.",
        "Dans la parenthèse, on dit comment découper, pas comment ranger.",
        "« Découper par », en anglais : deux mots, dont le premier ressemble à « partition »."
      ],
      reussite: "Agrafe : quatre minutes, quatre minutes, seize minutes. Seize. « J'ai rangé », dit-elle. Tout est rangé, oui. Tout l'était déjà.",
      trouve: "<code>AVG(x) OVER (PARTITION BY nom)</code> : la moyenne du groupe, sur chaque ligne, sans rien fondre."
    },
    {
      type: "requete", trie: true,
      recit: "Une dernière liste, pour ne plus tourner en rond : la dernière visite de chacun, et elle seule. « On prend la première de chaque pile », dit Flâne. Tison, sur son coussin, regarde ailleurs. Il a très chaud.",
      demande: "Montre <code>nom</code>, <code>arrivee</code> et <code>duree</code> de la visite la plus récente de chaque personne, de la plus récente à la plus ancienne.",
      tables: "VISITE (idVisite, nom, arrivee, duree)",
      solution: "WITH pile AS (\n  SELECT nom, arrivee, duree,\n    ROW_NUMBER() OVER (PARTITION BY nom ORDER BY arrivee DESC) AS r\n  FROM VISITE\n)\nSELECT nom, arrivee, duree FROM pile WHERE r = 1 ORDER BY arrivee DESC, nom;",
      faux: [
        { t: "WITH pile AS (\n  SELECT nom, arrivee, duree,\n    ROW_NUMBER() OVER (PARTITION BY nom ORDER BY arrivee) AS r\n  FROM VISITE\n)\nSELECT nom, arrivee, duree FROM pile WHERE r = 1 ORDER BY arrivee DESC, nom;", non: "Tu as la première visite de chacun. Dans chaque pile, la plus récente doit être dessus." },
        { t: "WITH pile AS (\n  SELECT nom, arrivee, duree,\n    ROW_NUMBER() OVER (ORDER BY arrivee DESC) AS r\n  FROM VISITE\n)\nSELECT nom, arrivee, duree FROM pile WHERE r = 1 ORDER BY arrivee DESC, nom;", non: "Une seule pile pour tout le monde, donc une seule ligne. Fais une pile par personne." },
        { t: "SELECT nom, arrivee, duree FROM VISITE WHERE ROW_NUMBER() OVER (PARTITION BY nom ORDER BY arrivee DESC) = 1;", non: "<code>WHERE</code> passe avant la fenêtre. Numérote dans un brouillon, filtre ensuite." }
      ],
      indices: [
        "Deux temps : on numérote dans un <code>WITH</code>, puis on garde les numéros 1.",
        "La fenêtre a deux phrases : découper par personne, et ranger du plus récent au plus ancien.",
        "Après le brouillon, il ne reste qu'à filtrer, et à ranger la réponse."
      ],
      reussite: "Tison, 151. Agrafe, 118. Madame Tiède, 118. Hector, 71. Le nid s'est vidé entre la minute 118 et maintenant. Il n'y a pas beaucoup de monde sur cette liste."
    }
  ],
  fin: "« Je n'ai pas pris l'œuf », dit Agrafe. Elle a les larmes aux yeux, et elle est furieuse de les avoir. « Mais vous saviez. — Oui, je savais. » Sa voix se casse. « Et je ne dirai rien de plus tant qu'il est là. » Elle montre du menton quelque chose derrière toi.",
  acquis: "Tu sais numéroter, classer, comparer une ligne à son groupe, et prendre le premier de chacun.",
  suite: "Tu te retournes. Il y a Oncle Praline, qui se mouche. Et Tison, sur son coussin, les yeux ronds. « Qui, moi ? » disent-ils en même temps."
};
