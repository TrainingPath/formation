/* Leçon 6 — « Où tombe la fièvre », épisode 6 : trier sur deux colonnes, OFFSET … FETCH NEXT, la bonne page, et NULL en tête.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "La dernière page",
  decor: "fievre-dortoir",
  decorFin: "fievre-chemise",
  moteur: "sqlserver",
  avant: "La ligne sans nom porte le numéro 1. Elle a plus de fièvre que tout le royaume, et elle ne s'est jamais plainte. Cette nuit, c'est toi qui fais la ronde.",
  base: "CREATE TABLE PATIENT (nom NVARCHAR(40), lit INT PRIMARY KEY, fievre SMALLINT NOT NULL, bordeA NVARCHAR(5));\nINSERT INTO PATIENT VALUES (NULL, 0, 32767, NULL), (N'Brisquard', 1, 0, N'21:02'), (N'Anisette', 2, 1, N'21:04'), (N'Zinzolin', 3, 4, N'21:07'), (N'Galipot', 4, 1, N'21:09'), (N'Bergamote', 5, 3, N'21:12'), (N'Cornebique', 6, 1, N'21:15'), (N'Pépite', 7, 5, N'21:31'), (N'Μέλι', 8, 1, N'21:34'), (N'Grêlon', 9, 5, N'21:36'), (N'Marmotin', 10, 3, N'21:41'), (N'Radis', 11, 1, N'21:43'), (N'Tubercule', 12, 2, N'21:46'), (N'Nénuphar', 13, 1, N'21:48'), (N'Potiron', 14, 1, N'21:51'), (N'Mirliton', 15, 1, N'21:53');",
  debut: "Une lanterne, des chaussons, et une liste. « Seize lignes, cinq par page, dit la Doyenne. Tu les bordes, et tu souffles la lanterne. » Tison passe devant, pour te protéger. Au premier ronflement, il passe derrière. Il est dix heures du soir.",
  but: "Fais le tour de tous les lits, jusqu'à la dernière page.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "On commence par les plus fiévreux. Quand deux malades sont à égalité, on prend le premier lit sur le chemin : on ne va pas faire des zigzags dans le noir.",
      demande: "Remets en ordre la première page de la ronde.",
      morceaux: ["SELECT nom, lit", "FROM PATIENT", "ORDER BY fievre DESC, lit", "OFFSET 0 ROWS", "FETCH NEXT 5 ROWS ONLY;"],
      preuve: { lang: "sqlserver", sortie: "NULL | 0\nPépite | 7\nGrêlon | 9\nZinzolin | 3\nBergamote | 5" },
      indices: [
        "D'abord ce qu'on montre, puis d'où ça vient.",
        "On trie avant de couper en pages.",
        "On saute des lignes, puis on en prend."
      ],
      reussite: "La ligne sans nom est toujours en tête. Tu passes. Pépite dort en boule, sa petite flamme au bout du nez. Cinq degrés. Hier, c'était quatre. Elle est déjà bordée jusqu'au menton.",
      trouve: "<code>ORDER BY a DESC, b</code> : la seconde colonne ne sert qu'aux ex æquo."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Deuxième page. Tous bordés. « On est déjà passé », murmure Marmotin, à trois voix. Quelqu'un fait la ronde avant toi, sans lanterne. Tison propose de sauter tout de suite à la page 3.",
      demande: "Cinq lignes par page. Combien faut-il en sauter pour lire la page 3 ?",
      montre: ["SELECT nom, lit", "FROM PATIENT", "ORDER BY fievre DESC, lit", "OFFSET @ ROWS", "FETCH NEXT 5 ROWS ONLY;"],
      reponses: ["10"],
      faux: [
        { t: "15", non: "Trois pages sautées : te voilà à la quatrième. On ne saute que celles qu'on a déjà lues." },
        { t: "3", non: "Trois <em>lignes</em>. On saute des lignes, pas des pages." },
        { t: "5", non: "Ça, c'est la page 2. Tu en viens." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "Avant la page 3, il y a deux pages.",
        "Chaque page fait cinq lignes.",
        "La formule de la leçon : (page − 1) × taille."
      ],
      reussite: "Radis, Μέλι, Nénuphar… Bordés, eux aussi. Et les draps sont chauds, comme si l'on venait d'y passer un fer. « On m'a demandé si ça allait », dit Potiron, en bâillant. Il a l'air content.",
      trouve: "Page <em>p</em>, de <em>t</em> lignes : <code>OFFSET (p - 1) * t ROWS FETCH NEXT t ROWS ONLY</code>."
    },
    {
      type: "toucher",
      recit: "Au pied des lits, une ardoise note l'heure où chacun a été bordé. Tu les tries, pour savoir quand ce passant est venu. De 21 h 02 à 21 h 53. Mais ce n'est pas cela qui vient en premier.",
      demande: "Quelle ligne sort en tête ?",
      montre: ["SELECT lit, bordeA", "FROM PATIENT", "ORDER BY bordeA;"],
      choix: [
        { t: "Le lit 1, bordé à 21 h 02", non: "C'est l'heure la plus petite. Mais quelque chose passe encore avant : ce qui n'a pas d'heure." },
        { t: "Le lit 15, bordé à 21 h 53", non: "Celui-là est à l'autre bout : on trie du plus petit au plus grand." },
        { t: "Le lit 0, que personne n'a jamais bordé", oui: true },
        { t: "Le lit 0 n'apparaît pas : il n'a pas d'heure", non: "Un tri ne jette personne. Il range, c'est tout." }
      ],
      preuve: { lang: "sqlserver", sortie: "0 | NULL\n1 | 21:02\n2 | 21:04\n3 | 21:07\n4 | 21:09\n5 | 21:12\n6 | 21:15\n7 | 21:31\n8 | 21:34\n9 | 21:36\n10 | 21:41\n11 | 21:43\n12 | 21:46\n13 | 21:48\n14 | 21:51\n15 | 21:53" },
      indices: [
        "Une case est vide, sur l'ardoise.",
        "Où SQL Server range-t-il les absences, dans un tri croissant ?",
        "Avant tout le reste."
      ],
      reussite: "Lit 0 : rien. Quelqu'un borde tout le monde, chaque soir, un par un. Il n'y a qu'une personne qu'on n'a jamais bordée. En cent ans.",
      trouve: "Dans un tri croissant, SQL Server place les <code>NULL</code> en tête."
    },
    {
      type: "requete", trie: true,
      recit: "Reste la quatrième page. Tu reprends la liste dans l'autre sens, du dernier lit au premier, pour finir par la porte. Quinze lits, seize lignes : tu sais très bien qui tu vas y trouver.",
      demande: "Trie par <code>lit</code>, du plus grand au plus petit, et montre <code>nom</code>, <code>lit</code>, <code>bordeA</code> de la page 4 (cinq lignes par page).",
      tables: "PATIENT (nom, lit, fievre, bordeA)",
      solution: "SELECT nom, lit, bordeA\nFROM PATIENT\nORDER BY lit DESC\nOFFSET 15 ROWS\nFETCH NEXT 5 ROWS ONLY;",
      faux: [
        { t: "SELECT nom, lit, bordeA\nFROM PATIENT\nORDER BY lit\nOFFSET 15 ROWS\nFETCH NEXT 5 ROWS ONLY;", non: "Voilà Mirliton, au lit 15. Tu as trié du plus petit au plus grand." },
        { t: "SELECT nom, lit, bordeA\nFROM PATIENT\nORDER BY lit DESC\nOFFSET 20 ROWS\nFETCH NEXT 5 ROWS ONLY;", non: "Rien du tout : c'est la page 5, et il n'y en a pas. Recompte celles qu'on saute." },
        { t: "SELECT nom, lit, bordeA\nFROM PATIENT\nOFFSET 15 ROWS\nFETCH NEXT 5 ROWS ONLY;", non: "Une page sans tri n'a pas de sens, et le registre refuse de faire semblant." },
        { t: "SELECT nom, lit, bordeA\nFROM PATIENT\nORDER BY lit DESC\nLIMIT 5 OFFSET 15;", non: "Ça, c'est la façon de MySQL. Ici, on saute d'abord, on prend ensuite, et c'est écrit en toutes lettres." }
      ],
      indices: [
        "Le tri d'abord, toujours.",
        "Combien de lignes, dans les trois premières pages ?",
        "On saute, puis on prend les cinq suivantes. S'il n'y en a qu'une, tant pis."
      ],
      reussite: "Une ligne, une seule. Pas de nom, lit 0, jamais bordée. Tu lèves ta lanterne vers le bout de la salle, là où devrait être ce lit."
    }
  ],
  fin: "Il n'y a pas de lit. Il y a un clou, dans le mur, et une chemise pendue. Elle est trempée. Tu approches la main : elle est brûlante, elle fume dans le noir. Quelqu'un vient d'en changer. « Ça va ? » demande une voix douce, derrière toi. C'est Bouillotte, avec du linge propre.",
  acquis: "Tu sais trier sur deux colonnes, lire n'importe quelle page, et tu sais où se rangent les absences.",
  suite: "« Oui, oui », as-tu répondu. Il a attendu un peu, puis il est parti étendre ses draps. Demain, la maison fête un anniversaire. Personne n'est au courant, sauf le registre."
};
