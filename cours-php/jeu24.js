/* Leçon 24 — « Le Col-qui-Gronde », épisode 24 : DateTime, DateInterval, comparer, diff, l'objet immuable.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Jour pour jour",
  decor: "auberge2",
  avant: "Il ne se lasse pas de la soupe : il n'a presque plus d'or. Il a compté pour pouvoir revenir jusqu'au 30. Et le 31 est entouré au crayon.",
  debut: "Veille de Noël. Sept couverts. Il neige droit, sans bruit. Aldegonde a accroché des carottes aux poutres : elle dit que ce sont des guirlandes. Le calendrier est toujours ouvert au 31. À côté du rond, il y a un petit chiffre, à demi effacé. « Un dix, dit Tison. Dix quoi ? » Elle fait semblant d'être sourde.",
  but: "Trouve pourquoi le 31 décembre est entouré.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Combien de temps reste-t-il ? Le fourneau prend la date de ce soir, et y ajoute une petite étiquette bizarre : <code>P7D</code>.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$soir = new DateTime(\"2026-12-24\");", "$soir->add(new DateInterval(\"P7D\"));", "echo $soir->format(\"d/m/Y\");"],
      reponses: ["31/12/2026"],
      faux: [
        { t: "24/12/2026", non: "Un <code>DateTime</code> change sur place : <code>add</code> l'a bien avancé." },
        { t: "2026-12-31", non: "Le jour d'abord, avec des barres : suis le format demandé." },
        { t: "24/07/2027", non: "D, c'est pour <em>day</em> : sept jours, pas sept mois." }
      ],
      preuve: { lang: "php" },
      indices: [
        "P pour période, puis un nombre et une unité.",
        "D pour <em>day</em>, le jour.",
        "24 plus 7."
      ],
      reussite: "Sept jours. Sept, six, cinq, quatre, trois, deux, un. Tison compte aussi les couverts : ce sont les mêmes nombres.",
      trouve: "<code>P7D</code> : une période de sept jours."
    },
    {
      type: "toucher", code: true,
      recit: "Dix-huit heures cinquante-neuf. Le four a besoin de cinq minutes de plus, pour une tarte qui n'était pas prévue. Il faut l'ajouter à l'heure de service.",
      demande: "Comment dit-on « cinq minutes » ?",
      montre: ["$heure = new DateTime(\"2026-12-24 18:59\");", "$heure->add(new DateInterval(@));", "echo $heure->format(\"d/m H:i\");"],
      choix: [
        { t: "\"P5M\"", non: "Avant le T, M veut dire <em>mois</em>. La tarte sera prête fin mai." },
        { t: "\"PT5M\"", oui: true },
        { t: "\"PT5H\"", non: "H, ce sont les heures. Il aura le temps d'avoir faim." },
        { t: "\"P5D\"", non: "Cinq jours. La tarte arrivera après Noël." }
      ],
      preuve: { lang: "php", sortie: "24/12 19:04" },
      indices: [
        "M veut dire deux choses, selon sa place.",
        "Il y a une lettre qui sépare les jours des heures.",
        "Les minutes viennent après le T."
      ],
      reussite: "19 h 04. La montagne patiente. Elle ne gronde presque pas. On dirait qu'elle a senti les pommes.",
      trouve: "<code>P1M</code> : un mois. <code>PT1M</code> : une minute."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Aldegonde reporte la date du dernier bon payé, le 30, puis celle du lendemain. Elle a pris un calendrier qui ne se laisse pas gribouiller : une date immuable.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$dernier = new DateTimeImmutable(\"2026-12-30\");", "$apres = $dernier->add(new DateInterval(\"P1D\"));", "echo $dernier->format(\"d\") . \" puis \" . $apres->format(\"d\");"],
      reponses: ["30 puis 31"],
      faux: [
        { t: "31 puis 31", non: "Celle-ci est immuable : <code>add</code> rend une nouvelle date, et l'ancienne ne bouge pas." },
        { t: "30 puis 30", non: "La nouvelle date est bien rangée dans <code>$apres</code>." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Immuable : qui ne change jamais.",
        "<code>add</code> rend alors une autre date.",
        "La première est restée où elle était."
      ],
      reussite: "Le 30, il lui restera zéro pièce. Le 31, il ne pourra pas s'asseoir. Il lui en manquera deux.",
      trouve: "Une date immuable ne bouge pas : <code>add</code> en rend une neuve."
    },
    {
      type: "toucher", code: true,
      recit: "L'inspecteur a écrit sa convocation à la main : « 31/12/2026 ». Le fourneau, lui, lit les dates à l'américaine. Il croit que le 31 est un mois, et refuse.",
      demande: "Comment lui faire lire une date écrite jour, mois, année ?",
      montre: ["$d = @;", "echo $d->format(\"Y-m-d\");"],
      choix: [
        { t: "new DateTime(\"31/12/2026\")", non: "Il lit : mois 31. Il n'y a pas de mois 31, même au col." },
        { t: "DateTime::createFromFormat(\"d/m/Y\", \"31/12/2026\")", oui: true },
        { t: "DateTime::createFromFormat(\"31/12/2026\", \"d/m/Y\")", non: "Le format d'abord, le texte ensuite." },
        { t: "date(\"d/m/Y\", \"31/12/2026\")", non: "<code>date</code> met en forme des secondes. Elle ne lit pas ce qu'un inspecteur a griffonné." }
      ],
      preuve: { lang: "php", sortie: "2026-12-31" },
      indices: [
        "Il faut lui donner deux choses : la forme, et le texte.",
        "La méthode dit « créer d'après un format ».",
        "La forme vient en premier."
      ],
      reussite: "2026-12-31. Tison compare avec la toute première page du journal. Il regarde l'une, puis l'autre. Ses oreilles se dressent, lentement.",
      trouve: "<code>createFromFormat(format, texte)</code> lit une date écrite autrement."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le premier soir, c'était un 31 décembre, lui aussi. Aldegonde s'est arrêtée de décorer. Elle attend que tu fasses le compte. Elle le connaît par cœur.",
      demande: "Range dans <code>$soirs</code> le nombre total de jours entre les dates <code>$premier</code> et <code>$dernier</code>.",
      montre: ["$premier = new DateTime(\"2016-12-31\");", "$dernier = new DateTime(\"2026-12-31\");", "@", "echo \"$soirs soirs\";"],
      reponses: ["$soirs = $premier->diff($dernier)->days;", "$ecart = $premier->diff($dernier);\n$soirs = $ecart->days;", "$soirs = $dernier->diff($premier)->days;"],
      faux: [
        { t: "$soirs = $dernier - $premier;", non: "On ne soustrait pas des objets. Il y a une méthode pour l'écart entre deux dates." },
        { t: "$soirs = $premier->diff($dernier);", non: "Tu tiens tout l'écart. Il faut lui demander son nombre total de jours." },
        { t: "$soirs = $premier->diff($dernier)->d;", non: "Ça, ce sont les jours qui restent une fois les années et les mois retirés : zéro." },
        { t: "$soirs = $premier->days($dernier);", non: "Une date ne sait pas ça toute seule. D'abord l'écart, ensuite ses jours." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "3652 soirs\nEn tout : 10 ans, 0 mois, 0 jour", dans: ["@", "$x = (new DateTime(\"2016-12-31\"))->diff(new DateTime(\"2026-12-31\")); echo \"\\nEn tout : $x->y ans, $x->m mois, $x->d jour\";"] },
      indices: [
        "Une méthode mesure la différence entre deux dates.",
        "Elle rend un écart, pas un nombre.",
        "Et cet écart a une propriété : tous les jours, au total."
      ],
      reussite: "3 652 soirs. Dix ans, zéro mois, zéro jour. L'inspecteur a choisi, sans le savoir, l'anniversaire du tout premier soir."
    }
  ],
  fin: "Dix ans, jour pour jour, qu'une ogresse a pleuré devant trente assiettes, et qu'un dragon a écrit trente bons. « Il s'en souvient, dit Aldegonde. Il a compté pour venir jusque-là. » Sa voix se casse. « Il lui manque juste un soir. »",
  acquis: "Tu sais avancer dans le temps, comparer deux dates, et mesurer ce qui les sépare.",
  suite: "Elle se mouche. Elle se redresse, et sa tête cogne une carotte. « Bon. Ça suffit. » Elle attrape une lanterne et ouvre la trappe du cellier. « Venez. J'ai quelque chose à vous montrer, sous la farine. Et n'allez pas dire que je suis avare. »"
};
