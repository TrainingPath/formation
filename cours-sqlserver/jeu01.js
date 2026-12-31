/* Leçon 1 — « Où tombe la fièvre », épisode 1 : ouvrir une base, sonner la fin d'un lot (GO), et TOP avec ORDER BY.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "La ligne qu'on ne compte pas",
  decor: "fievre-plaine",
  decorFin: "fievre-tasse",
  moteur: "sqlserver",
  base: "CREATE DATABASE sixpoints;\nGO\nUSE sixpoints;\nGO\nCREATE TABLE PLAQUE (texte NVARCHAR(40));\nINSERT INTO PLAQUE VALUES (N'ON NE DEMANDE RIEN');\nCREATE TABLE PATIENT (idPatient INT PRIMARY KEY, nom NVARCHAR(40), lit INT NOT NULL, fievre SMALLINT NOT NULL);\nINSERT INTO PATIENT VALUES (1, NULL, 0, 32767), (10961, N'Brisquard', 1, 0), (10994, N'Pépite', 7, 4), (10997, N'Grêlon', 9, 5), (11002, N'Tubercule', 12, 2);\nGO\nUSE master;\nGO",
  debut: "Une plaine blanche, une seule maison, et tout autour, un chemin d'herbe verte. En plein hiver. C'est l'infirmerie des Six-Points, et ce soir, la garde de nuit, c'est toi. La Doyenne Camphre te tend les clés. « Depuis trois nuits, plus personne ne guérit. Tu vas ouvrir le registre. » Derrière elle, Tison tousse. Il n'a rien.",
  but: "Trouve qui il faut soigner en premier.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le registre est une armoire à cinq tiroirs. Quatre sont à lui : <code>master</code>, <code>model</code>, <code>msdb</code>, <code>tempdb</code>. « Ceux-là, on n'y touche jamais. » Le dernier porte le nom de la maison : <code>sixpoints</code>.",
      demande: "Quel ordre ouvre le bon tiroir ?",
      montre: ["@", "SELECT texte FROM PLAQUE;"],
      choix: [
        { t: "CREATE DATABASE sixpoints;", non: "Ce tiroir existe déjà. On n'en fabrique pas un pour l'ouvrir." },
        { t: "USE master;", non: "Celui-là est au registre lui-même. On vient de te le dire, et sur un drôle de ton." },
        { t: "USE sixpoints;", oui: true },
        { t: "SELECT sixpoints;", non: "<code>SELECT</code> montre des colonnes. Il n'ouvre rien." }
      ],
      preuve: { lang: "sqlserver", sortie: "ON NE DEMANDE RIEN" },
      indices: [
        "Ce tiroir est déjà fabriqué.",
        "On ne lit pas encore : on dit où l'on travaille.",
        "En anglais, ce mot veut dire « utiliser »."
      ],
      reussite: "Dedans, une copie de la plaque de l'entrée : ON NE DEMANDE RIEN. « C'est la règle de la maison », dit la Doyenne. Elle la suit : tu ne l'as pas encore entendue poser une seule question.",
      trouve: "<code>USE base;</code> : tout ce qui suit travaille dans cette base-là."
    },
    {
      type: "toucher", code: true,
      recit: "« Le registre écoute par lots. Quand le tien est prêt, sonne. » Elle te montre une petite cloche de cuivre, gravée de deux lettres. La cloche n'est pas au registre : elle est à l'outil qui lui porte tes phrases.",
      demande: "Comment sonne-t-on, entre ces deux lots ?",
      montre: ["USE sixpoints;", "@", "SELECT TOP 1 nom, lit", "FROM PATIENT", "ORDER BY lit DESC;"],
      choix: [
        { t: "GO;", non: "Avec un point-virgule, ce n'est plus la cloche : l'outil le lit au registre, et le registre ne connaît pas ce mot." },
        { t: "GO", oui: true },
        { t: "SELECT GO;", non: "Le registre cherche une colonne de ce nom. Il n'y en a pas : la cloche n'est pas à lui." },
        { t: "ENVOYER;", non: "Il ne parle pas français. Et ce n'est pas à lui qu'on s'adresse." }
      ],
      preuve: { lang: "sqlserver", sortie: "Tubercule | 12" },
      indices: [
        "Deux lettres.",
        "Seules sur leur ligne. Vraiment seules.",
        "En anglais : « vas-y »."
      ],
      reussite: "<em>Dong.</em> Le dernier lit de la salle répond : Tubercule, un troll, au numéro 12. Il est vert, mais il a toujours été vert. Il ne sait pas qu'il est malade. Personne n'ose le lui dire.",
      trouve: "<code>GO</code>, seul sur sa ligne, envoie le lot. Il est à l'outil, pas au T-SQL."
    },
    {
      type: "requete", trie: true,
      base: "USE sixpoints;",
      recit: "« On commence par les plus brûlants. » Dans la table <code>PATIENT</code>, la colonne <code>fievre</code> compte les degrés <em>de trop</em>. À zéro, on rentre chez soi.",
      demande: "Montre <code>nom</code> et <code>fievre</code> des trois patients les plus chauds, du plus brûlant au moins brûlant.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "SELECT TOP 3 nom, fievre\nFROM PATIENT\nORDER BY fievre DESC;",
      faux: [
        { t: "SELECT TOP 3 nom, fievre\nFROM PATIENT\nORDER BY fievre;", non: "Ceux-là vont le mieux. Sans rien préciser, on trie du plus petit au plus grand." },
        { t: "SELECT TOP 3 nom, fievre\nFROM PATIENT;", non: "Trois lignes, d'accord, mais ce sont les premières venues. « Les trois plus » demande un tri." },
        { t: "SELECT nom, fievre\nFROM PATIENT\nORDER BY fievre DESC\nLIMIT 3;", non: "<code>LIMIT</code>, c'est le mot d'un autre registre. Ici, on dit combien tout de suite, juste après <code>SELECT</code>." }
      ],
      indices: [
        "Ici, le nombre de lignes se dit juste après <code>SELECT</code>.",
        "« Les trois plus chauds » n'a de sens qu'avec un tri.",
        "Quatre lettres, à la fin du tri, pour partir du plus grand."
      ],
      reussite: "En tête, une ligne sans nom : 32 767 degrés de trop. « On ne la compte pas, dit la Doyenne. Elle a toujours été là. On prend les suivants. » Grêlon, cinq. Pépite, quatre.",
      trouve: "<code>SELECT TOP 3 … ORDER BY … DESC</code> : les trois plus grands."
    },
    {
      type: "requete",
      base: "USE sixpoints;",
      recit: "Grêlon est un dragon des glaces : il fond, on lui a mis un seau. Pépite est toute petite, et sa flamme aussi. Il faudrait un lit libre avant l'aube. Quelqu'un, dans cette salle, n'a peut-être plus besoin du sien.",
      demande: "Trouve le patient qui a le <em>moins</em> de fièvre : montre son <code>nom</code>, son <code>lit</code> et sa <code>fievre</code>.",
      tables: "PATIENT (idPatient, nom, lit, fievre)",
      solution: "SELECT TOP 1 nom, lit, fievre\nFROM PATIENT\nORDER BY fievre;",
      faux: [
        { t: "SELECT TOP 1 nom, lit, fievre\nFROM PATIENT\nORDER BY fievre DESC;", non: "Encore la ligne qu'on ne compte pas. Lit 0 ? Il n'y a pas de lit 0. On cherche l'autre bout." },
        { t: "SELECT TOP 1 nom, lit, fievre\nFROM PATIENT\nORDER BY lit DESC;", non: "Tu as trié les lits, pas les fièvres. Tubercule a deux degrés, et une envie de rester couché." },
        { t: "SELECT nom, lit, fievre\nFROM PATIENT\nORDER BY fievre;", non: "Tout le monde est là. On n'en veut qu'un : le premier." }
      ],
      indices: [
        "Combien de lignes, cette fois ?",
        "Le moins de fièvre d'abord : dans quel sens trie-t-on ?",
        "C'est le sens que prend le tri quand on ne lui dit rien."
      ],
      reussite: "Brisquard, lit 1, zéro degré : le plus gros dragon de la salle. « Quarante et une maladies en quarante et un ans, soupire la Doyenne. Et jamais un degré. » Brisquard gémit très fort."
    }
  ],
  fin: "« Quand la fièvre tombe, demande Tison, elle tombe où ? » La Doyenne souffle sa lampe et s'en va. Un petit vieux en manches de chemise pose une tasse devant toi : c'est Bouillotte. Il fait le thé, les lits, tout. « Ça va ? » demande-t-il. Et il attend la réponse. C'est rare.",
  acquis: "Tu sais ouvrir une base, sonner la fin d'un lot, et ne garder que les premières lignes.",
  suite: "Cette nuit, il neige des malades. Il en arrive par la porte, par la fenêtre, et un par la gouttière. Le registre n'a plus de place : il va falloir lui fabriquer une page. Et bien choisir le tissu."
};
