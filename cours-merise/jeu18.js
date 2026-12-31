/* Leçon 18 — « Ça vient d'en haut », épisode 18 : clé primaire, clé étrangère, ou les deux ; RESTRICT, CASCADE, SET NULL ; ce qu'on n'efface pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Tant que quelqu'un tient à toi",
  decor: "cases-cascade",
  decorFin: "cases-lanternes",
  avant: "Quatre cent douze fiches, toutes justes. Et il pleut toujours. M. Point les a rangées dans une boîte noire.",
  debut: "Samedi. M. Point explique, patiemment. On n'efface pas quatre cent douze lignes. On en efface une. « Tout est relié, maintenant, grâce à vous. La première tombe, et les autres suivent. C'est très propre. » Il appelle cela une cascade. Il dit que cela fait un joli bruit. Point.",
  but: "Empêcher qu'on efface ce à quoi quelqu'un tient.",
  etapes: [
    {
      type: "ecrire",
      recit: "Avant d'empêcher quoi que ce soit, il faut savoir qui tient qui. Autre s'assied à côté de toi, avec une loupe. On suit les flèches, du doigt.",
      demande: "Pour chacune : P, clé primaire ; E, clé étrangère ; D, les deux à la fois ; R, ni l'une ni l'autre.",
      montre: ["CREATURE( #billet, nom, #idVillage -> VILLAGE )", "FEE( #billet -> CREATURE, baguette )", "", "# 1  billet, dans CREATURE", "# 2  idVillage, dans CREATURE", "# 3  billet, dans FEE", "# 4  baguette, dans FEE"],
      reponses: ["PEDR", "P E D R", "P, E, D, R"],
      faux: [
        { t: "PEPR", non: "Dans <code>FEE</code>, le billet identifie la ligne, et il montre aussi la mère. Il fait deux métiers." },
        { t: "PPDR", non: "Vingt gnomes ont le même <code>idVillage</code>. Il n'identifie personne." }
      ],
      preuve: { lang: "python", dans: ["import re", "texte = \"\"\"", "@", "\"\"\"", "tables = {n: [c.strip() for c in cs.split(\",\")] for n, cs in re.findall(r\"([A-Z]+)\\((.*?)\\)\", texte)}", "def role(colonne, table):", "    i, c = next((i, c) for i, c in enumerate(tables[table]) if re.match(\"#?\" + colonne + r\"\\b\", c))", "    primaire, etrangere = i == 0, \"->\" in c", "    return \"D\" if primaire and etrangere else \"P\" if primaire else \"E\" if etrangere else \"R\"", "print(\"\".join(role(c, t) for c, t in re.findall(r\"# \\d  (\\w+), dans (\\w+)\", texte)))"], sortie: "PEDR" },
      indices: [
        "Une flèche : c'est une clé étrangère.",
        "La première, dans la parenthèse, avec son signe : c'est la clé primaire.",
        "L'une des quatre a les deux."
      ],
      reussite: "Autre a trouvé la troisième toute seule. « Elle dit qui elle est, et à qui elle est. En même temps. » Oui. C'est rare, et c'est commode.",
      trouve: "Clé primaire : qui je suis. Clé étrangère : vers qui je mène. Quelquefois, les deux."
    },
    {
      type: "toucher", code: true,
      recit: "M. Point fait une démonstration, sur un village. Il efface Vaux, d'un tout petit coup de tampon. Vaux n'a rien senti. Mais onze créatures, dans la file, sont soudain un peu transparentes.",
      demande: "Qu'aurait-il fallu écrire, au bout de la flèche, pour que la base refuse ?",
      montre: ["VILLAGE( #idVillage, nom )", "CREATURE( #billet, nom,", "  #idVillage -> VILLAGE @ )"],
      choix: [
        { t: "CASCADE", non: "C'est ce qui est écrit en ce moment. On efface un village, et ses habitants tombent avec." },
        { t: "SET NULL", non: "Les créatures restent, mais elles ne viennent plus de nulle part. Flamberge cherche Vaux dans toutes ses poches." },
        { t: "RESTRICT", oui: true }
      ],
      preuve: { lang: "merise", file: [
        { dit: "le village 1, Vaux", dans: "VILLAGE", idVillage: 1, nom: "Vaux" },
        { dit: "billet 3, Flamberge, de Vaux", dans: "CREATURE", billet: 3, nom: "Flamberge", idVillage: 1 },
        { dit: "billet 31, Pistache, de Vaux", dans: "CREATURE", billet: 31, nom: "Pistache", idVillage: 1 },
        { dit: "M. Point efface Vaux", efface: "VILLAGE", idVillage: 1, non: true },
        { dit: "créatures restantes", compte: "CREATURE" }
      ] },
      indices: [
        "Trois options : interdire, effacer aussi, ou vider la case.",
        "On veut que rien ne bouge.",
        "Un mot qui ressemble à « restreindre »."
      ],
      reussite: "Le tampon s'arrête en l'air, avec un bruit de ressort. <em>Encore utilisé.</em> Il recommence. <em>Encore utilisé.</em> Les onze reprennent des couleurs. M. Point regarde sous son tampon. « Il n'a jamais fait cela. Point. »",
      trouve: "<code>RESTRICT</code> : on n'efface pas ce qu'on utilise encore. <code>CASCADE</code> : on efface aussi ce qui en dépend."
    },
    {
      type: "toucher",
      recit: "Le Phénix éternue. La tente 4 prend feu. Ses trois dormeurs vont très bien : ils sont dehors, et ils applaudissent. Il faut rayer la tente du registre. Et eux ?",
      demande: "Qu'écrit-on au bout de la flèche <code>idTente -> TENTE</code>, dans leurs fiches ?",
      choix: [
        { t: "<code>SET NULL</code> : la case se vide, la créature reste", oui: true },
        { t: "<code>CASCADE</code> : la créature part avec la tente", non: "Ils applaudissent un peu moins." },
        { t: "<code>RESTRICT</code> : on interdit à la tente d'avoir brûlé", non: "C'est un point de vue. Mais elle a vraiment brûlé." },
        { t: "Rien : on garde le numéro 4, en souvenir", non: "Une flèche qui mène à un tas de cendres. La base appelle cela une clé orpheline, et n'en veut pas." }
      ],
      indices: [
        "Dormir sous une tente, c'est facultatif : la case a le droit d'être vide.",
        "La tente disparaît. Pas les gens.",
        "Il y a une option qui vide la case."
      ],
      reussite: "Trois cases vides, trois créatures entières. « Vous pouvez dormir dans la baignoire », dit la Sirène. C'est la première fois qu'elle propose. Elle pousse même un peu la mousse.",
      trouve: "<code>SET NULL</code> : le lien se vide, la ligne reste. Il faut que la case ait le droit d'être vide."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Alors, dit Autre lentement, on ne peut pas effacer quelqu'un, si une flèche le montre ? » Tout le monde se tait. « Il suffit d'une flèche par personne. » La vieille dame a posé son crayon. Elle te regarde.",
      demande: "Ajoute la table <code>TENIR</code>. Sa clé : <code>qui</code>, un simple nom, et <code>numero</code>, qui montre <code>FICHE</code>, avec l'option qui interdit d'effacer.",
      montre: ["FICHE( #numero, nom )", "@"],
      reponses: ["TENIR( #qui, #numero -> FICHE RESTRICT )", "TENIR( #qui, #numero )\nnumero -> FICHE RESTRICT"],
      exige: { motif: "RESTRICT|restrict", non: "Sans l'option, MySQL refuse aussi : c'est son habitude. Mais écris-la. Ce soir, on ne compte pas sur les habitudes." },
      faux: [
        { t: "TENIR( #qui, #numero -> FICHE CASCADE )", non: "On efface Pistache, et l'on efface aussi que quelqu'un tenait à elle. Comme si de rien n'était." },
        { t: "TENIR( #qui, #numero )", non: "Sans flèche, le tampon ne verra rien. Il passera au travers." },
        { t: "TENIR( #numero -> FICHE RESTRICT, qui )", non: "Une seule personne aurait le droit de tenir à chacun. Tison et la vieille dame se regardent. Il faut les deux dans la clé." }
      ],
      preuve: { lang: "merise", file: [
        { dit: "les fiches 31, Pistache, et 412, Autre", dans: "FICHE", numero: [31, 412], nom: ["Pistache", "Autre"] },
        { dit: "Gaspard tient à la 31", dans: "TENIR", qui: "Gaspard", numero: 31 },
        { dit: "Tison tient à la 412", dans: "TENIR", qui: "Tison", numero: 412 },
        { dit: "Tison tient aussi à la 31", dans: "TENIR", qui: "Tison", numero: 31 },
        { dit: "Tison tient encore à la 412", dans: "TENIR", qui: "Tison", numero: 412, non: true },
        { dit: "la vieille dame tient aussi à la 412", dans: "TENIR", qui: "la vieille dame", numero: 412 },
        { dit: "M. Point efface la 31", efface: "FICHE", numero: 31, non: true },
        { dit: "M. Point efface la 412", efface: "FICHE", numero: 412, non: true },
        { dit: "fiches restantes", compte: "FICHE" }
      ] },
      indices: [
        "Une table d'association : deux propriétés, toutes deux dans la clé.",
        "Une seule des deux a une flèche.",
        "L'option se met juste après la table montrée."
      ],
      reussite: "Le tampon rebondit. Une fois, deux fois. M. Point relit la règle. « C'est permis, dit-il enfin. C'est même très propre. Il ne tombera que sur les fiches libres. Point. »"
    }
  ],
  fin: "Toute la nuit, on passe de tente en tente, avec des lanternes. « Qui tient à qui ? » D'abord, personne n'ose. Puis un Gaspard lève la main, pour un autre Gaspard. Trente ans qu'ils se disent bonjour. À l'aube, il y a une flèche vers chacune des quatre cent douze.",
  acquis: "Tu sais choisir entre RESTRICT, CASCADE et SET NULL, et protéger ce qui est montré.",
  suite: "« Et vous ? demande Autre à M. Point. Qui est-ce qui tient à vous ? » Il range ses crayons, du plus grand au plus petit. « Il reste trois jours, dit-il. Point. » La vieille dame l'a regardé sortir. « Au dernier niveau, maintenant », dit-elle. Et elle montre l'armoire."
};
