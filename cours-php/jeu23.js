/* Leçon 23 — « Le Col-qui-Gronde », épisode 23 : preg_match, ancres et quantificateurs, captures, preg_replace.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Le papier brûlé",
  decor: "cuisine",
  avant: "La Bête du col, c'est le ventre d'un dragon affamé. Aldegonde le sait depuis dix ans, et n'a rien dit, de peur qu'il s'en aille.",
  debut: "Sous la huitième assiette, ce soir, il y a un papier qui n'est pas pour vous. Il a dû s'y coller par erreur. Noir de suie, à moitié brûlé, couvert de chiffres raturés. Aldegonde détourne les yeux : « Ça ne se lit pas, le courrier des autres. — Et si c'était important ? » demande Miette.",
  but: "Retrouve, sous la suie, le seul nombre qui compte.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On ne lira pas tout. On cherchera seulement un motif : une forme de texte. Le fourneau répond 1 s'il la trouve, 0 sinon. Petit essai.",
      demande: "Qu'affiche ce programme ?",
      montre: ["echo preg_match(\"/soupe/\", \"une soupe de plus\");", "echo preg_match(\"/^soupe$/\", \"une soupe de plus\");", "echo preg_match(\"/^soupe$/\", \"soupe\");"],
      reponses: ["101"],
      faux: [
        { t: "111", non: "Le chapeau et le dollar exigent que le texte soit <strong>exactement</strong> « soupe », du début à la fin." },
        { t: "100", non: "Au troisième essai, le texte est exactement celui du motif." },
        { t: "001", non: "Sans ancres, le motif peut se trouver n'importe où dans la phrase." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Trois réponses, collées l'une à l'autre.",
        "<code>^</code> veut dire « début », <code>$</code> veut dire « fin ».",
        "Entre les deux, il ne doit y avoir que le motif."
      ],
      reussite: "Un, zéro, un. Miette tend le papier à bout de pattes. Tison éclaire, les yeux fermés, par discrétion.",
      trouve: "<code>^</code> et <code>$</code> : tout le texte, rien d'autre."
    },
    {
      type: "toucher", code: true,
      recit: "D'abord, les dates. Il y en a trois, au milieu des ratures, toutes écrites pareil : deux chiffres, une barre, deux chiffres. Le reste n'est que du brouillon.",
      demande: "Quel motif ne garde que ce qui est écrit comme une date, <code>30/11</code> par exemple ?",
      montre: ["foreach ([\"30/11\", \"930\", \"3/1\", \"30/12\", \"un 30/11 triste\"] as $bout) {", "    if (preg_match(@, $bout)) { echo \"$bout, \"; }", "}"],
      choix: [
        { t: "\"/\\d+/\"", non: "Un chiffre quelque part, et c'est gagné : tout passe, même la phrase." },
        { t: "\"/^\\d\\/\\d$/\"", non: "Un seul chiffre de chaque côté : tu ne gardes que « 3/1 »." },
        { t: "\"/^\\d{2}\\/\\d{2}$/\"", oui: true },
        { t: "\"/\\d{2}\\/\\d{2}/\"", non: "Sans ancres, la phrase triste passe aussi, puisqu'elle contient une date." }
      ],
      preuve: { lang: "php", sortie: "30/11, 30/12," },
      indices: [
        "<code>\\d</code> est un chiffre, et les accolades disent combien.",
        "La barre se protège, puisqu'elle sert déjà de bord au motif.",
        "Et il ne doit rien y avoir avant, ni après."
      ],
      reussite: "30/11, 30/12. Il a écrit ça le 30 novembre. Deux soirs plus tard, il manquait une assiette.",
      trouve: "<code>\\d{2}</code> : exactement deux chiffres."
    },
    {
      type: "toucher", code: true,
      recit: "Une ligne entière est mangée par des taches de suie. Le fourneau les voit comme des dièses. Il y en a parfois une, parfois dix à la suite.",
      demande: "Quel motif remplace chaque <strong>groupe</strong> de taches par une seule espace ?",
      montre: ["$ligne = \"si##je#prand####moins\";", "echo preg_replace(@, \" \", $ligne);"],
      choix: [
        { t: "\"/#/\"", non: "Une espace par tache : la phrase a des trous partout." },
        { t: "\"/[^#]/\"", non: "C'est l'inverse : tu effaces les lettres et tu gardes la suie." },
        { t: "\"/#+/\"", oui: true },
        { t: "\"/#*/\"", non: "« Zéro fois ou plus » : le motif se trouve aussi là où il n'y a rien, entre toutes les lettres." }
      ],
      preuve: { lang: "php", sortie: "si je prand moins" },
      indices: [
        "On veut attraper toute la suite de taches d'un coup.",
        "Il y a toujours au moins une tache.",
        "« Une fois ou plus » a un petit signe à lui."
      ],
      reussite: "« Si je prand moins. » Avec un d. Aldegonde pose sa main sur sa bouche. Elle a reconnu l'écriture. Pas l'une des trente. La vraie.",
      trouve: "<code>+</code> : une fois ou plus."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La ligne continue. On peut la lire maintenant. Mais tu veux seulement le nombre, pas la phrase autour. Des parenthèses, dans le motif, pour le cueillir.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$ligne = \"ca fait encore 30 soirs\";", "preg_match(\"/(\\d+) soirs/\", $ligne, $m);", "echo $m[0] . \" | \" . $m[1];"],
      reponses: ["30 soirs | 30"],
      faux: [
        { t: "30 | 30 soirs", non: "La case 0, c'est tout ce que le motif a trouvé. Les parenthèses viennent ensuite." },
        { t: "ca fait encore 30 soirs | 30", non: "La case 0 n'est pas la phrase entière, seulement la partie qui correspond au motif." },
        { t: "30 | soirs", non: "Il n'y a qu'une paire de parenthèses, autour des chiffres." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>$m</code> reçoit les morceaux trouvés.",
        "Case 0 : tout ce qui correspond au motif.",
        "Case 1 : ce qui est dans la première paire de parenthèses."
      ],
      reussite: "Trente soirs. Du 1er au 30 décembre. Tison recompte. « Mais trente soirs de quoi ? » Il reste une ligne, tout en haut. La plus appuyée.",
      trouve: "<code>$m[1]</code> : ce que les parenthèses ont capturé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il a appuyé si fort que le papier est troué. On distingue un nombre, puis un mot, <em>pieces</em>, sans accent. C'est ce nombre-là qu'il a passé la nuit à regarder.",
      demande: "Cherche dans <code>$papier</code> des chiffres suivis de <code> pieces</code>, et range les morceaux dans <code>$m</code>, le nombre en case 1.",
      montre: ["@", "echo $m[1];"],
      reponses: ["preg_match(\"/(\\d+) pieces/\", $papier, $m);", "preg_match(\"/(\\d+)\\s*pieces/\", $papier, $m);", "preg_match(\"/(\\d+)\\s+pieces/\", $papier, $m);", "preg_match(\"/(\\d+)\\spieces/\", $papier, $m);", "preg_match(\"/([0-9]+) pieces/\", $papier, $m);"],
      faux: [
        { t: "preg_match(\"/\\d+ pieces/\", $papier, $m);", non: "Le motif trouve bien, mais sans parenthèses, rien n'est mis de côté en case 1." },
        { t: "preg_match(\"/(\\d) pieces/\", $papier, $m);", non: "Un seul chiffre : tu ne cueilles que le dernier." },
        { t: "preg_match(\"/(\\d+) pieces/\", $papier);", non: "Il faut dire où ranger les morceaux : <code>$m</code>, en troisième." },
        { t: "preg_match($papier, \"/(\\d+) pieces/\", $m);", non: "Le motif d'abord, le texte ensuite." },
        { t: "$m = preg_match(\"/(\\d+) pieces/\", $papier);", non: "Là, <code>$m</code> reçoit 1 : « trouvé ». Le tableau se demande en troisième argument." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Il me reste : 930 pieces d'or.", dans: ["$papier = \"30/11. il me reste 930 pieces d'or, cest tout. si je prand un plat de moins chaque soir ca fait encore 30 soirs.\"; $m = []; echo \"Il me reste : \";", "@", "echo \" pieces d'or.\";"] },
      indices: [
        "Trois arguments : le motif, le texte, la boîte aux morceaux.",
        "Dans le motif : des chiffres, une espace, le mot.",
        "Et les parenthèses autour des chiffres seulement."
      ],
      reussite: "Neuf cent trente. Toute sa fortune. À soixante pièces par soir, elle tenait deux semaines. Alors il a retiré un plat par soir, pour en tenir quatre."
    }
  ],
  fin: "Il ne se lasse pas de la soupe. Il n'a plus d'or. Il a compté, et recompté, une nuit entière, comment revenir le plus de soirs possible. Et il a choisi d'avoir faim. Aldegonde s'assoit sur un tabouret. Le tabouret casse. Elle reste par terre, le papier contre elle.",
  acquis: "Tu sais décrire une forme de texte, la trouver, et en cueillir un morceau.",
  suite: "« Il ne part pas, dit-elle enfin. Il fait durer. » Tison regarde le calendrier. La dernière pièce sera dépensée le 30. L'inspecteur vient le 31. Et le 31, il y a autre chose, d'écrit tout petit, au crayon. Aldegonde l'avait entouré."
};
