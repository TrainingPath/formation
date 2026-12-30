/* Leçon 8 — « Où tombe la fièvre », épisode 8 : SUM et GROUP BY, HAVING plutôt que WHERE, COUNT et les NULL, le grand total.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Où tombe la fièvre",
  titre: "L'addition",
  decor: "fievre-grenier",
  decorFin: "fievre-ardoise",
  moteur: "sqlserver",
  avant: "La maison a cent ans, et la ligne sans nom aussi : elle est entrée le jour de l'ouverture. En cent ans, on ne l'a jamais soignée. Et depuis dix jours, les soins de la Doyenne ne s'écrivent plus.",
  base: "CREATE TABLE SOIN (decennie SMALLINT NOT NULL, doyen NVARCHAR(30) NOT NULL, degres INT NOT NULL, reluPar NVARCHAR(30));\nINSERT INTO SOIN VALUES (1930, N'Arnica', 2860, NULL), (1940, N'Arnica', 4125, NULL), (1950, N'Arnica', 3980, NULL), (1960, N'Mélisse', 3015, NULL), (1970, N'Mélisse', 2790, NULL), (1980, N'Séné', 3340, NULL), (1990, N'Séné', 3105, NULL), (2000, N'Camphre', 3222, NULL), (2010, N'Camphre', 3190, NULL), (2020, N'Camphre', 3140, NULL);",
  debut: "Les vieux registres dorment au grenier. Tison en descend trois, et en fait tomber quatre. Une ligne par doyen et par dizaine d'années : combien de degrés on a ôtés aux malades. « C'est la seule chose que l'on note toujours », dit la Doyenne. Puis elle éternue. La poussière a cent ans, elle aussi.",
  but: "Compte tous les degrés que la maison a fait tomber.",
  etapes: [
    {
      type: "requete",
      recit: "Quatre doyens se sont succédé : Arnica, Mélisse, Séné, Camphre. « Les anciens étaient bien meilleurs que moi », dit la Doyenne. Elle le dit à quelqu'un qui a les livres sous les yeux.",
      demande: "Pour chaque <code>doyen</code>, montre son nom et la somme de ses <code>degres</code>.",
      tables: "SOIN (decennie, doyen, degres, reluPar)",
      solution: "SELECT doyen, SUM(degres) AS total\nFROM SOIN\nGROUP BY doyen;",
      faux: [
        { t: "SELECT doyen, SUM(degres) AS total\nFROM SOIN;", non: "Une seule somme, et quatre doyens. Lequel montrer à côté ? Dis-lui de faire un paquet par personne." },
        { t: "SELECT doyen, COUNT(degres) AS total\nFROM SOIN\nGROUP BY doyen;", non: "Ça, c'est le nombre de lignes de chacun. On veut les degrés, additionnés." },
        { t: "SELECT doyen, SUM(degres) AS total\nFROM SOIN\nGROUP BY doyen, decennie;", non: "Un paquet par doyen <em>et</em> par dizaine d'années : plus rien n'est additionné." }
      ],
      indices: [
        "Un paquet par doyen, et un calcul par paquet.",
        "Le calcul qui additionne a trois lettres.",
        "La dernière ligne dit comment on fait les paquets."
      ],
      reussite: "Arnica, 10 965. Camphre, 9 552, en trente ans à peine. « Hum », dit la Doyenne. Elle rosit. Tu ne savais pas que c'était possible.",
      trouve: "<code>GROUP BY</code> fait un paquet par valeur ; <code>SUM</code> additionne dans chaque paquet."
    },
    {
      type: "toucher", code: true,
      recit: "« Montre-moi seulement les plus grands, ceux qui ont dépassé six mille. » Elle a dit cela d'un air détaché. Elle a déjà vu que son nom y serait.",
      demande: "Quelle ligne ne garde que ces doyens-là ?",
      montre: ["SELECT doyen, SUM(degres) AS total", "FROM SOIN", "@", "ORDER BY total DESC;"],
      choix: [
        { t: "WHERE SUM(degres) > 6000 GROUP BY doyen", non: "Le <code>WHERE</code> passe avant les paquets : à ce moment-là, il n'y a encore rien à additionner." },
        { t: "GROUP BY doyen HAVING SUM(degres) > 6000", oui: true },
        { t: "WHERE degres > 6000 GROUP BY doyen", non: "Aucune dizaine d'années n'a dépassé six mille à elle seule. C'est l'ensemble qu'il faut regarder." },
        { t: "GROUP BY doyen WHERE SUM(degres) > 6000", non: "Après les paquets, le filtre change de mot." }
      ],
      preuve: { lang: "sqlserver", sortie: "Arnica | 10965\nCamphre | 9552\nSéné | 6445" },
      indices: [
        "On trie des paquets, pas des lignes.",
        "Il faut donc que les paquets soient déjà faits.",
        "<code>WHERE</code> avant, et l'autre après."
      ],
      reussite: "Trois noms, et le sien est le deuxième. Elle redresse son chapeau. « Pour ce que cela change », dit-elle. Mais elle recopie la liste, et la plie dans sa poche.",
      trouve: "<code>WHERE</code> filtre les lignes, avant les paquets. <code>HAVING</code> filtre les paquets."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au bout de chaque ligne, il y a une dernière case : <code>reluPar</code>. C'est là que signe celui qui vérifie. Tu tournes les pages, de 1930 à 2020. Dix lignes, dix cases vides.",
      demande: "Que répond le registre ?",
      montre: ["SELECT COUNT(reluPar) AS relues", "FROM SOIN;"],
      reponses: ["0"],
      faux: [
        { t: "10", non: "C'est le nombre de lignes : celui de <code>COUNT(*)</code>. Avec une colonne, les cases vides ne comptent pas." },
        { t: "NULL", non: "Compter, c'est toujours rendre un nombre. Même quand il n'y a rien à compter." },
        { t: "1", non: "Une absence, dix fois répétée, n'en fait pas une présence." }
      ],
      preuve: { lang: "sqlserver" },
      indices: [
        "<code>COUNT(colonne)</code> ne voit que les cases remplies.",
        "Combien y en a-t-il ?",
        "Et la réponse est un nombre."
      ],
      reussite: "En cent ans, personne n'a relu. Chacun a noté ses soins, et tourné la page. Personne n'a jamais tout additionné. « Pour quoi faire ? » dit une voix qui fume. C'est Tison. Il a trouvé un crayon.",
      trouve: "<code>COUNT(*)</code> compte les lignes. <code>COUNT(colonne)</code> saute les cases vides."
    },
    {
      type: "requete", nomme: true,
      recit: "Il n'y a plus un bruit, au grenier. Même la poussière attend. Dix lignes, cent ans, toutes les fièvres de tous ceux qui sont passés ici.",
      demande: "Sur une seule ligne, montre combien il y a de <code>lignes</code> dans <code>SOIN</code>, et le <code>total</code> de tous leurs <code>degres</code>.",
      tables: "SOIN (decennie, doyen, degres, reluPar)",
      solution: "SELECT COUNT(*) AS lignes, SUM(degres) AS total\nFROM SOIN;",
      faux: [
        { t: "SELECT COUNT(*) AS lignes, SUM(degres) AS total\nFROM SOIN\nGROUP BY doyen;", non: "Quatre lignes, une par doyen. On veut tout le monde, dans un seul grand paquet." },
        { t: "SELECT COUNT(*) AS lignes, MAX(degres) AS total\nFROM SOIN;", non: "La plus grosse dizaine d'années, seulement. On veut les additionner toutes." },
        { t: "SELECT COUNT(reluPar) AS lignes, SUM(degres) AS total\nFROM SOIN;", non: "Zéro ligne ? Tu as compté les cases remplies. Compte les lignes." }
      ],
      indices: [
        "Sans <code>GROUP BY</code>, toute la table fait un seul paquet.",
        "Deux calculs, séparés par une virgule.",
        "Et un titre pour chacun : ceux qu'on te demande."
      ],
      reussite: "32 767. Tu relis. Tison relit aussi, à l'envers. Tu connais ce nombre : toute la maison le connaît. C'est la fièvre de la ligne qu'on ne compte pas. Au degré près."
    }
  ],
  fin: "« Ce n'est pas une erreur, dit Tison, d'une toute petite voix. C'est une addition. » La fièvre ne disparaît donc pas. Elle tombe sur quelqu'un. Toutes les fièvres, de tout le monde, depuis cent ans. Toujours sur la même personne. Qui est là, quelque part, et qui n'a rien dit.",
  acquis: "Tu sais additionner par paquets, filtrer les paquets, et compter sans te laisser tromper par les cases vides.",
  suite: "Cette personne a un lit : le numéro 0. La Doyenne est formelle, il n'existe sur aucun plan. Mais le registre range tout, même ce qui n'existe pas. Il suffit de lui demander où."
};
