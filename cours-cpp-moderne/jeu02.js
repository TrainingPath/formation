/* Leçon 2 — « La Dragonne aux vingt et un fils », épisode 2 : types, auto, accolades, const et constexpr.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Dragonne aux vingt et un fils",
  titre: "Gravé dans la pierre",
  decor: "soierie",
  avant: "À Tiens-Bon, vingt et un fils retenaient Organdi, la dragonne de soie. Cette nuit, quelqu'un en a coupé un.",
  debut: "L'atelier de Dame Faufile est plein de boîtes. Boîtes à nombres, boîtes à virgule, boîtes à lettres. « Chaque boîte a son genre, et n'en change jamais, dit-elle. Mettez de la soie dans une boîte à clous, et vous comprendrez. » Tison a déjà la patte coincée dans une boîte à clous.",
  but: "Range l'atelier, et prépare du fil solide.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Premier rouleau : douze mètres et demi. Le demi compte. Un demi-mètre de trop peu, et l'on tombe de haut.",
      demande: "Quel genre de boîte faut-il ?",
      montre: ["@ metres = 12.5;", "std::cout << metres << \"\\n\";"],
      choix: [
        { t: "int", non: "Une boîte à entiers : la virgule est restée sur l'établi. Douze." },
        { t: "bool", non: "Vrai ou faux ? Vrai, donc 1. Un mètre. C'est court." },
        { t: "double", oui: true },
        { t: "char", non: "Une boîte pour un seul caractère. Le rouleau n'entre pas." }
      ],
      preuve: { lang: "cpp", sortie: "12.5" },
      indices: [
        "Il y a une virgule, il faut la garder.",
        "Le mot veut dire « double précision ».",
        "Ce n'est ni un entier, ni un caractère, ni un vrai ou faux."
      ],
      reussite: "Douze mètres cinquante. Dame Faufile hoche la tête, et change trois épingles de côté. C'est un compliment.",
      trouve: "<code>int</code> pour compter, <code>double</code> quand il y a une virgule."
    },
    {
      type: "toucher", code: true,
      recit: "« Il y a deux façons de remplir une boîte. Avec un signe égal, elle avale tout, et perd ce qui dépasse sans le dire. Avec des accolades, elle <em>refuse</em> ce qui dépasse. Moi, je préfère qu'on me refuse. »",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "int a = 3.9;", non: "Elle passe. Il reste 3, et personne n'a prévenu. C'est bien pire." },
        { t: "double b{3.9};", non: "Une boîte à virgule, une valeur à virgule : parfait." },
        { t: "int c{3.9};", oui: true },
        { t: "int d{3};", non: "Un entier dans une boîte à entiers." }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Cherche les accolades.",
        "Laquelle de ces boîtes perdrait quelque chose ?",
        "Une valeur à virgule, dans une boîte à entiers, avec des accolades."
      ],
      reussite: "« Voilà. Elle a préféré se fermer. » Dame Faufile tapote l'accolade, comme on tapote un chien fidèle.",
      trouve: "Les accolades refusent de perdre une virgule."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur les petites boîtes, elle n'écrit même plus le genre. « <code>auto</code>. Le compilateur devine d'après ce que je mets dedans. Mais attention, il devine <em>une</em> fois. » Sept fils à partager entre deux rouleaux, donc.",
      demande: "Qu'affiche ce programme ?",
      montre: ["auto a = 7 / 2;", "auto b = 7 / 2.0;", "std::cout << a << \" \" << b << \"\\n\";"],
      reponses: ["3 3.5"],
      faux: [
        { t: "3.5 3.5", non: "Dans la première, les deux nombres sont des entiers : la division laisse tomber la virgule <em>avant</em> qu'on devine le genre." },
        { t: "3 3", non: "Un des deux nombres de la seconde a une virgule : la division la garde." },
        { t: "auto auto", non: "<code>auto</code> n'est pas une valeur. C'est au compilateur de trouver le genre." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "Calcule d'abord, devine ensuite.",
        "Un entier divisé par un entier donne un entier.",
        "Si l'un des deux a une virgule, le résultat aussi."
      ],
      reussite: "Trois, et trois et demi. « Il devine bien, dit Dame Faufile. Mais il devine ce que vous avez <em>écrit</em>, pas ce que vous vouliez. »",
      trouve: "<code>auto</code> devine le genre d'après la valeur, une fois pour toutes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Monsieur Delest arrive, essoufflé, avec un burin. Il veut faire graver le nombre de fils sur le mur de la mairie. « Pour qu'il ne change <em>plus jamais</em>, dit-il. Vingt et un, comme avant. »",
      demande: "Déclare <code>FILS</code>, un entier qui vaut 21 et que plus rien ne pourra modifier.",
      reponses: [
        "const int FILS = 21;", "constexpr int FILS = 21;", "const int FILS{21};", "constexpr int FILS{21};",
        "const auto FILS = 21;", "constexpr auto FILS = 21;", "int const FILS = 21;"
      ],
      faux: [
        { t: "int FILS = 21;", non: "N'importe qui pourrait encore le changer. Il faut un mot de plus, devant." },
        { t: "const FILS = 21;", non: "Il ne changera pas, d'accord. Mais c'est une boîte à quoi ?" },
        { t: "const int FILS;", non: "Gravé, mais vide ! Une fois fermée, on ne pourra plus rien y mettre." },
        { t: "const double FILS = 21;", non: "Des moitiés de fils ? On a demandé un entier." }
      ],
      preuve: { lang: "cpp", sortie: "gravé : 21, entier", affiche: true, dans: ["@", "std::cout << (std::is_const_v<decltype(FILS)> ? \"gravé\" : \"effaçable\") << \" : \" << FILS << (std::is_same_v<std::decay_t<decltype(FILS)>, const int> || std::is_same_v<decltype(FILS), const int> ? \", entier\" : \", à virgule\") << \"\\n\";"] },
      indices: [
        "Une déclaration ordinaire d'entier, avec un mot devant.",
        "Ce mot est l'abréviation de « constant ».",
        "Le mot, le genre, le nom, un signe égal, la valeur, un point-virgule."
      ],
      reussite: "Vingt et un, en capitales, dans la pierre. Tout le monde regarde le mur. Puis tout le monde regarde le ciel. Il y en a vingt."
    }
  ],
  fin: "« C'est la pierre qui a raison ! » dit le maire. Il dit cela très fort. En partant, il s'arrête sous Organdi, et la regarde un long moment. Une rafale passe. Il rentre la tête dans les épaules, et met la main à ses poches, comme on vérifie qu'on a ses clés.",
  acquis: "Tu sais choisir le bon genre de boîte, et la fermer quand il le faut.",
  suite: "La nuit suivante, <em>snip</em>. Dix-neuf. Cette fois, la boulangère a vu quelqu'un. Une silhouette, debout sur un fil, à trente mètres du sol. Il ne tombait pas. « Il <em>marchait</em> », dit-elle. Au four, on lui a déjà trouvé un surnom."
};
