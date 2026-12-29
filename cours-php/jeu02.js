/* Leçon 2 — « Le Col-qui-Gronde », épisode 2 : le dollar, les guillemets doubles et les apostrophes, les constantes, isset.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Le bocal sans nom",
  decor: "cuisine",
  avant: "Une ogresse qui se cache de ses clients, un fourneau qui n'obéit qu'au PHP, et une montagne qui gronde à sept heures.",
  debut: "Cannelle, vinaigre, muscade, persil : toutes les étiquettes gisent par terre. Dans les bocaux, il ne reste que des poudres brunes. « On n'a qu'à goûter », a dit Tison. Il pleure encore. Six heures du soir. Dans une heure, les bons tomberont. « En PHP, dit Aldegonde, une étiquette commence toujours par un dollar. »",
  but: "Rends un nom à chaque bocal avant que la montagne gronde.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Avant les épices, il faut le plus important : combien de couverts, ce soir ? Le fourneau attend un nombre, dans une boîte bien étiquetée.",
      demande: "Quelle ligne range 29 dans une variable, pour que <code>echo</code> la retrouve ?",
      montre: ["@", "echo $couverts;"],
      choix: [
        { t: "couverts = 29;", non: "Sans son dollar, <code>couverts</code> n'est pas une variable. Le fourneau crache un peu de suie." },
        { t: "$couverts <- 29;", non: "C'est la flèche du pseudocode. Le fourneau, lui, lit : « couverts est-il plus petit que moins 29 ? »" },
        { t: "$couverts = 29;", oui: true },
        { t: "int $couverts = 29;", non: "En PHP, on n'annonce pas le type : il suit la valeur." }
      ],
      preuve: { lang: "php", sortie: "29" },
      indices: [
        "Le nom d'une variable commence toujours par le même signe.",
        "Pour ranger, PHP n'a pas de flèche.",
        "Pas de type devant : juste le nom, le signe égal, la valeur."
      ],
      reussite: "Vingt-neuf. Hier, ils étaient trente. « Quelqu'un aura pris froid », dit Aldegonde. Elle garde quand même la trentième assiette au chaud.",
      trouve: "Une variable : un dollar, un nom, puis <code>=</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier bon de la soirée, signé Madame Cannelle. Tison veut écrire lui-même le mot d'accueil. Il s'y reprend à deux fois, avec deux sortes de guillemets.",
      demande: "Qu'est-ce que la cliente lit, exactement ? Tout tient sur une ligne.",
      montre: ["$nom = \"Madame Cannelle\";", "echo \"Bonsoir $nom. \";", "echo 'Bonsoir $nom.';"],
      reponses: ["Bonsoir Madame Cannelle. Bonsoir $nom."],
      faux: [
        { t: "Bonsoir Madame Cannelle. Bonsoir Madame Cannelle.", non: "La seconde fois, Tison a mis des apostrophes. Elles prennent tout au pied de la lettre." },
        { t: "Bonsoir $nom. Bonsoir Madame Cannelle.", non: "C'est l'inverse : regarde quels guillemets remplacent la variable." },
        { t: "Bonsoir $nom. Bonsoir $nom.", non: "Entre guillemets doubles, la variable est remplacée par ce qu'elle contient." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Deux lignes presque pareilles. Presque.",
        "Les guillemets doubles remplacent les variables.",
        "Les apostrophes ne remplacent rien : le client reçoit le dollar."
      ],
      reussite: "De l'autre côté du rideau, un silence. Puis un bon glisse dessous : « Qui est Dollar Nom ? Est-il gentil ? » Tison disparaît dans le foyer.",
      trouve: "Guillemets doubles : la variable est remplacée. Apostrophes : non."
    },
    {
      type: "toucher", code: true,
      recit: "Un plat coûte deux pièces d'or, depuis toujours. Tison, qui aime l'or, a déjà essayé trois fois de changer le prix. Aldegonde veut le graver une bonne fois.",
      demande: "Quelle ligne déclare un prix que rien ne pourra plus changer ?",
      montre: ["@", "echo \"Un plat : \" . PRIX . \" pièces\";"],
      choix: [
        { t: "$PRIX = 2;", non: "Une variable en majuscules reste une variable. Et plus bas, on demande <code>PRIX</code>, sans dollar." },
        { t: "const PRIX = 2;", oui: true },
        { t: "const $PRIX = 2;", non: "Une constante ne porte jamais de dollar : c'est à cela qu'on la reconnaît." },
        { t: "PRIX = 2;", non: "Il manque le mot qui promet que rien ne changera." }
      ],
      preuve: { lang: "php", sortie: "Un plat : 2 pièces" },
      indices: [
        "Ce qui ne change jamais n'est pas une variable.",
        "Regarde comment <code>PRIX</code> est écrit à la ligne suivante.",
        "Un mot-clé, un nom sans dollar, une valeur."
      ],
      reussite: "C'est gravé. Tison boude, puis renifle la soucoupe. « Deux pièces d'or. Pour de la soupe. Qui a de l'or à ce point ? »",
      trouve: "<code>const PRIX = 2;</code> : sans dollar, et pour toujours."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sept heures. La montagne gronde, et les bons tombent. La table 29 commande. La table 30, rien. Aldegonde interroge le fourneau, l'air de ne pas y tenir.",
      demande: "Qu'affiche ce programme ? <code>var_dump</code> va à la ligne après chaque réponse.",
      montre: ["$table29 = \"soupe\";", "var_dump(isset($table29));", "var_dump(isset($table30));"],
      reponses: ["bool(true)\nbool(false)"],
      faux: [
        { t: "true\nfalse", non: "C'est l'idée ! Mais <code>var_dump</code> donne aussi le type, avec la valeur entre parenthèses." },
        { t: "bool(true)\nbool(true)", non: "Personne n'a jamais rien rangé dans <code>$table30</code>. Elle n'existe pas." },
        { t: "string(5) \"soupe\"\nNULL", non: "On ne regarde pas ce que contient la table, on demande si elle existe." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>isset</code> répond par oui ou non : c'est un booléen.",
        "<code>var_dump</code> écrit le type, puis la valeur entre parenthèses.",
        "Une ligne pour ce qui existe, une ligne pour ce qui n'existe pas."
      ],
      reussite: "Table 30 : rien. L'ogresse hoche la tête, remet la trentième assiette au chaud, et essuie une larme avec un poireau.",
      trouve: "<code>isset</code> dit si une variable existe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le tableau noir de la salle attend sa phrase. Aldegonde la dicte à voix basse. Demain, il faudra changer le nombre : autant n'avoir qu'un seul endroit à toucher.",
      demande: "Range 29 dans <code>$couverts</code>, puis envoie <code>Ce soir : 29 couverts</code> en te servant de la variable.",
      reponses: ["$couverts = 29;\necho \"Ce soir : $couverts couverts\";", "$couverts = 29;\necho \"Ce soir : {$couverts} couverts\";", "$couverts = 29;\necho \"Ce soir : \" . $couverts . \" couverts\";", "$couverts = 29;\nprint \"Ce soir : $couverts couverts\";"],
      faux: [
        { t: "$couverts = 29;\necho 'Ce soir : $couverts couverts';", non: "Avec des apostrophes, la salle va lire « $couverts couverts ». Dollar Nom a un cousin." },
        { t: "$couverts = 29;\necho \"Ce soir : 29 couverts\";", marche: true, non: "Ça marche… ce soir. Demain, tu devras changer la phrase aussi : sers-toi de la variable." },
        { t: "couverts = 29;\necho \"Ce soir : couverts couverts\";", non: "Le dollar ! Dans la première ligne, et dans la phrase." },
        { t: "$couverts = 29;\necho \"Ce soir : \" + $couverts + \" couverts\";", non: "En PHP, le plus additionne, toujours. Pour coller du texte, c'est un point." },
        { t: "echo \"Ce soir : $couverts couverts\";\n$couverts = 29;", non: "Le fourneau lit de haut en bas : à la première ligne, la boîte est encore vide." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Ce soir : 29 couverts" },
      indices: [
        "Deux instructions : ranger, puis envoyer.",
        "Dans la phrase, mets la variable à la place du nombre.",
        "Et choisis les guillemets qui remplacent."
      ],
      reussite: "La phrase s'écrit toute seule sur le tableau noir. Une craie grince, de l'autre côté. Quelqu'un vient d'ajouter dessous : « Merci. »"
    }
  ],
  fin: "Les vingt-neuf assiettes reviennent, propres comme des lunes. Aldegonde ferme le registre : « Vingt-neuf. C'est encore très bien, vingt-neuf. » Sous l'étagère, Tison a rangé les pièces d'or en pile. Elles sont tièdes, comme hier. « Comme si elles sortaient d'un lit », dit-il.",
  acquis: "Tu sais nommer une valeur, l'afficher dans une phrase, et vérifier qu'elle existe.",
  suite: "Le lendemain, un plat reste sur le passe-plat. La table 12 a commandé sa soupe « avec 0 grain de sel ». Le fourneau, lui, a compris : « avec rien ». Il n'a donc rien fait. Et ce soir-là, la montagne ne s'est pas tue."
};
