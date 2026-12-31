/* Leçon 11 — « Où tombe la fièvre », épisode 11 : RANK et les ex æquo, PARTITION BY, une moyenne qui garde le détail, le premier de chaque groupe.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "Quarante et une maladies",
  decor: "fievre-cahier",
  decorFin: "fievre-dos-a-dos",
  moteur: "sqlserver",
  avant: "C'est lui. La chaleur suit Bouillotte de pièce en pièce, et il est là depuis 1927. « Moi ? Oh, moi, ça va. » Il est parti plier ses draps, et la table garde la marque de ses mains.",
  base: "CREATE TABLE VEILLE (annee SMALLINT, nom NVARCHAR(30), nuits INT);\nINSERT INTO VEILLE VALUES (2023, N'Brisquard', 365), (2023, N'Camphre', 20), (2023, N'Radis', 5), (2024, N'Brisquard', 366), (2024, N'Camphre', 15), (2024, N'Anisette', 9), (2025, N'Brisquard', 365), (2025, N'Camphre', 12), (2025, N'Anisette', 12), (2025, N'Radis', 3), (2026, N'Brisquard', 365), (2026, N'Camphre', 30), (2026, N'Potiron', 2);",
  debut: "On ne marche pas cent ans dans des couloirs, la nuit, sans croiser personne. Quelqu'un d'autre le savait. Dans la cuisine, il y a un cahier : une croix par nuit sans sommeil. La Doyenne l'ouvre à l'an dernier. « Douze nuits blanches, pour moi. Je dois être la première. »",
  but: "Trouve qui, dans cette maison, ne dort jamais.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "En haut de la page 2025, il y a un très grand nombre, sous une tache de confiture. Puis la Doyenne : douze. Anisette : douze aussi. Et Radis : trois.",
      demande: "À quel rang le registre met-il Radis ?",
      montre: ["WITH classe AS (", "  SELECT nom, RANK() OVER (ORDER BY nuits DESC) AS rang", "  FROM VEILLE WHERE annee = 2025", ")", "SELECT rang FROM classe WHERE nom = N'Radis';"],
      reponses: ["4"],
      faux: [
        { t: "3", non: "<code>DENSE_RANK</code> dirait cela : il ne laisse pas de trou. <code>RANK</code>, lui, compte les gens qui sont devant." },
        { t: "2", non: "Il y a une tache de confiture, d'accord. Mais il y a quelqu'un dessous." },
        { t: "12", non: "Ce sont des nuits. On demande une place." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Qui est devant Radis ?",
        "Les ex æquo ont le même rang, mais ils prennent deux places.",
        "N'oublie pas la confiture."
      ],
      reussite: "Quatrième : il y a trois personnes devant. Et la Doyenne n'est donc que deuxième. « <em>Deuxième</em> », répète-t-elle. Elle se met à gratter la confiture avec l'ongle. La confiture tient bon.",
      trouve: "<code>RANK</code> laisse un trou après des ex æquo ; <code>DENSE_RANK</code> n'en laisse pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Regardons les autres années. Un classement par année, qui repart de un à chaque fois. » Elle hésite. « Sans les noms. Les noms, on verra ensuite. »",
      demande: "Complète, pour que chaque année ait son propre classement.",
      montre: ["SELECT annee, nuits,", "  ROW_NUMBER() OVER (@ ORDER BY nuits DESC) AS rang", "FROM VEILLE", "WHERE annee IN (2024, 2026)", "ORDER BY annee, nuits DESC;"],
      reponses: ["PARTITION BY annee"],
      faux: [
        { t: "GROUP BY annee", non: "Celui-là écrase les lignes, et il n'entre pas dans une fenêtre. On veut les garder toutes, et recompter à chaque année." },
        { t: "PARTITION BY nuits", non: "Tout le monde premier ! Tu as fait un groupe par nombre de nuits. Il en faut un par année." },
        { t: "PARTITION annee", non: "Il manque un tout petit mot, celui qu'on trouve aussi après <code>ORDER</code>." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Une fenêtre peut se découper en morceaux.",
        "Un morceau par année.",
        "Le mot ressemble à « partage », en plus savant."
      ],
      reussite: "2026 : 365 nuits. 2024 : 366. « Trois cent soixante-<em>six</em> ? — C'était une année bissextile », souffle Tison, qui a compris avant toi. Quelqu'un, ici, ne dort pas. Pas une nuit.",
      trouve: "<code>PARTITION BY annee</code> : le classement repart de 1 à chaque année."
    },
    {
      type: "requete",
      recit: "La Doyenne veut rester juste. « Mets à côté la moyenne de l'année. On verra bien si c'est si extraordinaire. » Elle le dit sans y croire. Elle parle surtout pour faire du bruit.",
      demande: "Pour chaque ligne, montre <code>annee</code>, <code>nuits</code>, et la moyenne des <code>nuits</code> de la même année. Garde toutes les lignes.",
      tables: "VEILLE (annee, nom, nuits)",
      solution: "SELECT annee, nuits,\n  AVG(nuits) OVER (PARTITION BY annee) AS moyenne\nFROM VEILLE;",
      faux: [
        { t: "SELECT annee, nuits, AVG(nuits) AS moyenne\nFROM VEILLE\nGROUP BY annee;", non: "Un groupe par année, et plusieurs nombres de nuits dedans : lequel montrer ? On veut garder chaque ligne, avec la moyenne à côté." },
        { t: "SELECT annee, nuits,\n  AVG(nuits) OVER () AS moyenne\nFROM VEILLE;", non: "Une seule moyenne pour toutes les années. Il faut découper." },
        { t: "SELECT annee, AVG(nuits) AS moyenne\nFROM VEILLE\nGROUP BY annee;", non: "La moyenne y est, mais les lignes ont disparu dedans." }
      ],
      indices: [
        "Un calcul peut regarder un groupe sans l'écraser.",
        "Le calcul, puis <code>OVER</code>, puis une parenthèse.",
        "Dans la parenthèse : le même découpage que tout à l'heure."
      ],
      reussite: "Cent trente nuits blanches en moyenne. Pourtant, presque tout le monde dort très bien. Voilà ce que dit une moyenne, quand une seule personne porte presque tout. La Doyenne referme les yeux.",
      trouve: "<code>AVG(x) OVER (PARTITION BY g)</code> : la moyenne du groupe, à côté de chaque ligne."
    },
    {
      type: "requete",
      recit: "Cette fois, il faut les noms. Pas la page entière : seulement la première ligne de chaque année. Tison s'est mis les deux pattes devant les yeux. Il regarde entre ses griffes.",
      demande: "Pour chaque <code>annee</code>, montre l'année, le <code>nom</code> et les <code>nuits</code> de la personne qui en compte le plus.",
      tables: "VEILLE (annee, nom, nuits)",
      solution: "WITH classe AS (\n  SELECT annee, nom, nuits,\n    ROW_NUMBER() OVER (PARTITION BY annee ORDER BY nuits DESC) AS r\n  FROM VEILLE\n)\nSELECT annee, nom, nuits FROM classe WHERE r = 1;",
      faux: [
        { t: "WITH classe AS (\n  SELECT annee, nom, nuits,\n    ROW_NUMBER() OVER (ORDER BY nuits DESC) AS r\n  FROM VEILLE\n)\nSELECT annee, nom, nuits FROM classe WHERE r = 1;", non: "Un seul gagnant pour quatre ans. Il en faut un par année : le classement doit repartir de un." },
        { t: "WITH classe AS (\n  SELECT annee, nom, nuits,\n    ROW_NUMBER() OVER (PARTITION BY annee ORDER BY nuits) AS r\n  FROM VEILLE\n)\nSELECT annee, nom, nuits FROM classe WHERE r = 1;", non: "Voilà les meilleurs dormeurs. On cherche l'autre bout." },
        { t: "SELECT annee, nom, nuits\nFROM VEILLE\nWHERE ROW_NUMBER() OVER (PARTITION BY annee ORDER BY nuits DESC) = 1;", non: "Au moment du <code>WHERE</code>, les places ne sont pas encore données. Range d'abord le classement dans une table, avec <code>WITH</code>." }
      ],
      indices: [
        "D'abord un classement par année, du plus grand au plus petit.",
        "On le range dans une table nommée avec <code>WITH</code>.",
        "Puis on ne garde que les premiers."
      ],
      reussite: "Brisquard. Brisquard. Brisquard. Brisquard. Le plus gros dragon de la salle, quarante et une maladies, zéro degré. Il ne ronfle donc pas, la nuit. Il fait semblant."
    }
  ],
  fin: "« Il y a quarante et un ans, je me suis cassé une griffe, dit Brisquard. Trois jours de lit. La nuit, je l'ai entendu. Il disait <em>ça va, ça va, ça va</em>. On ne dit pas ça quand ça va. » Il renifle. « Alors j'ai attrapé autre chose. Il me fallait une raison de rester. »",
  acquis: "Tu sais classer, recommencer le classement à chaque groupe, et garder le premier de chacun.",
  suite: "« Cette nuit, viens avec moi, dit Brisquard. Je vais te montrer où il va, quand il croit que tout le monde dort. Mets des bottes. »"
};
