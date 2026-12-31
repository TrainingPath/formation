/* Jour 4 — « Il ne manque rien », épisode 4 : <<include>> et <<extend>>, le sens des flèches, alternatif ou exception, une condition.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Le biscuit de trois heures",
  decor: "voeux-biscuit",
  decorFin: "voeux-assiette",
  avant: "On sait qui se sert de la banque. Sauf un. Celui-là, on ne sait que ce qu'il laisse derrière lui.",
  debut: "Samedi. Les gardiens ont passé la nuit à quatre pattes, avec des loupes. Ils n'ont vu personne, mais ils ont trouvé des traces, et elles se répètent. À chaque tiroir, il fait toujours la même chose. Et puis, de temps en temps, autre chose. « Un biscuit », dit Blindé, bouleversé.",
  but: "Séparer ce qui arrive toujours de ce qui arrive parfois.",
  etapes: [
    {
      type: "ecrire",
      recit: "Sur les carnets, en vrac : des miettes, une goutte de cire, des traces de tabouret. Autour de la table : trois gardiens, Mlle Pie, un petit garçon, la directrice. On compte. Six cent quarante fois pour ceci. Onze pour cela.",
      demande: "Pour chaque ligne : I si c'est toujours, comme un <code>&lt;&lt;include>></code> ; E si c'est parfois, comme un <code>&lt;&lt;extend>></code>.",
      montre: ["# 1  allume une bougie :", "#    640 sur 640", "# 2  prend un biscuit :", "#    11 sur 640", "# 3  approche le tabouret :", "#    640 sur 640", "# 4  replie le papier :", "#    640 sur 640", "# 5  éternue : 3 sur 640"],
      reponses: ["IEIIE", "I E I I E", "I, E, I, I, E"],
      faux: [
        { t: "IEEIE", non: "Le tabouret, c'est six cent quarante sur six cent quarante. Même pour les tiroirs du milieu, d'ailleurs. C'est curieux." },
        { t: "EIEEI", non: "À l'envers : on inclut ce qui arrive toujours." }
      ],
      preuve: { lang: "python", dans: ["import re", "lignes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"I\" if re.search(r\"(\\d+) sur \\1\\b\", l) else \"E\" for l in lignes))"], sortie: "IEIIE" },
      indices: [
        "Un include est obligatoire : sans lui, le cas de base est incomplet.",
        "Un extend est optionnel : sans lui, tout va très bien quand même.",
        "Compare les deux nombres, sur chaque ligne."
      ],
      reussite: "Une bougie, un tabouret, et il replie toujours le papier dans ses plis. « C'est quelqu'un de très soigneux », dit la directrice. Blindé note : « Dangereux. Soigneux. Enrhumé. »",
      trouve: "Toujours : include. Parfois, sous condition : extend."
    },
    {
      type: "toucher", code: true,
      recit: "Le tabouret, donc. Il l'approche à chaque tiroir, puis il le remet en place, bien droit, contre le mur. « Alors il est poli », dit Tison.",
      demande: "Comment dit-on qu'ouvrir un tiroir comprend toujours ce geste-là ?",
      montre: ["usecase \"Ouvrir un tiroir\" as UC2", "usecase \"Approcher le tabouret\" as UC3", "@"],
      choix: [
        { t: "UC2 ..> UC3 : <<include>>", oui: true },
        { t: "UC3 ..> UC2 : <<include>>", non: "Là, chaque fois qu'on déplace un tabouret, un tiroir s'ouvre. La femme de ménage démissionnerait." },
        { t: "UC2 ..> UC3 : <<extend>>", non: "On lirait : ouvrir un tiroir s'ajoute, parfois, au tabouret. Le tabouret n'en demande pas tant." }
      ],
      preuve: { lang: "uml", sortie: "on ouvre un tiroir | Ouvrir un tiroir + Approcher le tabouret\non approche le tabouret, et c'est tout | Approcher le tabouret", file: [
        { dit: "on ouvre un tiroir", lance: "Ouvrir un tiroir" },
        { dit: "on approche le tabouret, et c'est tout", lance: "Approcher le tabouret" }
      ] },
      indices: [
        "La flèche part de celui qui connaît l'autre.",
        "Lis la phrase dans le sens de la flèche : « … inclut … ».",
        "Le tabouret ne sait pas ce qu'on va faire, debout sur lui."
      ],
      reussite: "Le cas de base pointe vers ce qu'il inclut. Personne n'est relié au tabouret : on ne vient pas dans une banque pour cela. C'est un cas interne.",
      trouve: "Include : du cas de base vers le cas inclus. La flèche part de celui qui connaît l'autre."
    },
    {
      type: "ecrire",
      recit: "La directrice veut tout par écrit : la description du cas « Ouvrir un tiroir ». Son but à lui, on ne le connaît pas. On sait seulement que, chaque fois, il finit par lire le papier. Ou pas.",
      demande: "Pour chaque ligne : N, enchaînement nominal ; A, alternatif, il lit quand même ; X, exception, il ne lit pas.",
      montre: ["# 1  il ouvre, il déplie, il lit", "# 2  plus de bougie : il lit", "#    à la lune", "# 3  le tiroir est coincé :", "#    il renonce", "# 4  un gardien passe : il attend,", "#    puis il lit"],
      reponses: ["NAXA", "N A X A", "N, A, X, A"],
      faux: [
        { t: "NXXA", non: "Sans bougie, il lit quand même. Un chemin inhabituel n'est pas un échec : regarde si le but est atteint." },
        { t: "NAAA", non: "Coincé, il renonce. Celui-là, il ne l'a pas lu." }
      ],
      preuve: { lang: "python", dans: ["import re", "lignes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"X\" if \"renonce\" in l else \"A\" if \":\" in l else \"N\" for l in lignes))"], sortie: "NAXA" },
      indices: [
        "Le nominal, c'est quand tout va bien, sans rien de spécial.",
        "Ne demande pas « est-ce bizarre ? », mais « à la fin, a-t-il lu ? ».",
        "Une seule des quatre finit sans lecture."
      ],
      reussite: "« Il les lit, dit Mlle Pie, toute blanche sous ses plumes noires. Tous. » Un vœu lu est un vœu perdu. Elle ouvre son grand livre. Pas un seul n'a été perdu. Il ne manque rien.",
      trouve: "Alternatif : un autre chemin, le but est atteint. Exception : il ne l'est pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et le biscuit ? La boîte est dans le tiroir de Blindé. Vers trois heures du matin, s'il en reste un, il en manque un. S'il n'en reste pas, on continue, et l'on ne se plaint pas.",
      demande: "Ajoute cette extension, et sa condition dans une note, comme pour le rhume : <code>il reste un biscuit</code>.",
      montre: ["usecase \"Ouvrir un tiroir\" as UC2", "usecase \"Éternuer\" as UC6", "usecase \"Prendre un biscuit\" as UC5", "UC6 ..> UC2 : <<extend>>", "note on link", "  condition : {il y a un courant d'air}", "end note", "@"],
      reponses: ["UC5 ..> UC2 : <<extend>>\nnote on link\n  condition : {il reste un biscuit}\nend note"],
      faux: [
        { t: "UC2 ..> UC5 : <<extend>>\nnote on link\n  condition : {il reste un biscuit}\nend note", non: "La flèche part de l'extension, vers le cas qu'elle complète. Le tiroir, lui, n'a jamais entendu parler de biscuits." },
        { t: "UC5 ..> UC2 : <<extend>>", non: "Sans condition, il en mange un à chaque tiroir. Six cent quarante biscuits par nuit. Blindé s'est mis en boule." },
        { t: "UC2 ..> UC5 : <<include>>", non: "Obligatoire ? Et les nuits où la boîte est vide ? Il continue quand même." }
      ],
      preuve: { lang: "uml", sortie: "trois heures, la boîte est pleine | Ouvrir un tiroir + Prendre un biscuit\nla boîte est vide | Ouvrir un tiroir\nla boîte est vide, et il y a un courant d'air | Ouvrir un tiroir + Éternuer", file: [
        { dit: "trois heures, la boîte est pleine", lance: "Ouvrir un tiroir", vrai: ["il reste un biscuit"] },
        { dit: "la boîte est vide", lance: "Ouvrir un tiroir" },
        { dit: "la boîte est vide, et il y a un courant d'air", lance: "Ouvrir un tiroir", vrai: ["il y a un courant d'air"] }
      ] },
      indices: [
        "Quatre lignes, bâties comme les quatre du rhume.",
        "La flèche part de l'extension : c'est elle qui sait où elle se greffe.",
        "La condition s'écrit entre accolades, dans la note."
      ],
      reussite: "« Donc, résume Tison, il lit tout, il range tout, et il ne prend que des biscuits. S'il en reste. » Personne ne sait quoi écrire dans la case « motif »."
    }
  ],
  fin: "Le soir, avant de fermer, la directrice pose une assiette sur le comptoir. Deux biscuits, et un mouchoir plié. « Vous nourrissez le voleur ? » s'étrangle Blindé. Elle remet son manteau. « Il est enrhumé », dit-elle.",
  acquis: "Tu sais séparer l'obligatoire de l'optionnel, et mettre les flèches dans le bon sens.",
  suite: "« Il faut une procédure ! » décide Blindé. Elle tient en une page, avec des flèches et des losanges : tiroir ouvert, courir ; tiroir fermé, marcher. Il la suivra à la lettre, il l'a juré. Mais que fait-on, devant un tiroir ni tout à fait ouvert, ni tout à fait fermé ?"
};
