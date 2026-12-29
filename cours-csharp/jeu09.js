/* Leçon 9 — « La Fausse Note », épisode 9 : indices et Substring, réaffecter, Split et Join, la première lettre de chaque vers.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Sept vers très doux",
  decor: "scene",
  decorFin: "salle2",
  avant: "Le Maestro est descendu vers la cave en pleine nuit. Sur le clavier de l'orgue, il a oublié le livret du Grand Concert : une berceuse de sept vers.",
  debut: "Croche ouvre le livret à la bougie. Les vers sont beaux, lents, et pleins de ratures. Loge 21, Piccolo siffle en dormant : c'est le plus jeune dragon de l'opéra, et il siffle tout le temps, même la bouche pleine. « Lis-moi le début, souffle la trappe. Pas les vers. Le début des vers. »",
  but: "Nettoie le livret, et trouve ce que la berceuse cache.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier mot est coupé en deux par une rature. Croche pose son petit doigt de cuivre dessus, lettre après lettre. En partant de zéro, évidemment.",
      demande: "Qu'affiche ce programme ? Écris les quatre lignes.",
      montre: ["string mot = \"DORMEZ\";", "Console.WriteLine(mot[0]);", "Console.WriteLine(mot.Substring(0, 3));", "Console.WriteLine(mot.Substring(3));", "Console.WriteLine(mot.Length);"],
      reponses: ["D\nDOR\nMEZ\n6"],
      faux: [
        { t: "D\nDORM\nMEZ\n6", non: "En C#, le second nombre de <code>Substring</code> est une longueur : trois lettres." },
        { t: "O\nDOR\nMEZ\n6", non: "La première lettre porte le numéro 0." },
        { t: "D\nDOR\nEZ\n6", non: "Avec un seul nombre, on part de cette place, elle comprise, jusqu'à la fin." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Numérote les lettres : D porte le 0, O le 1, R le 2…",
        "<code>Substring(départ, longueur)</code>, ou bien <code>Substring(départ)</code> jusqu'au bout.",
        "Une lettre, les trois premières, toutes les autres, puis combien il y en a."
      ],
      reussite: "« Dormez. » Croche étouffe un bâillement, puis s'en étonne : les automates ne bâillent pas. « C'est une berceuse très efficace », dit-elle, soudain méfiante.",
      trouve: "<code>Substring(0, 3)</code> : à partir de 0, trois caractères."
    },
    {
      type: "toucher", code: true,
      recit: "Le titre est de travers, avec des espaces autour. « Trop petit, dit Aria. » Enfin, elle l'écrit : elle n'a plus que son ardoise. « Un titre, ça se met en GRAND. »",
      demande: "Quelle ligne donne <code>[BERCEUSE]</code>, sans espaces ?",
      montre: ["string titre = \"  berceuse \";", "@", "Console.WriteLine($\"[{titre}]\");"],
      choix: [
        { t: "titre.Trim().ToUpper();", non: "Un beau titre tout neuf… aussitôt jeté. Une <code>string</code> ne change jamais : il faut ranger la nouvelle." },
        { t: "titre = titre.ToUpper();", non: "En grand, oui. Mais les espaces sont toujours là." },
        { t: "titre = titre.Trim().ToUpper();", oui: true },
        { t: "titre = titre.ToUpper().Trim;", non: "<code>Trim</code> est une méthode : il lui faut ses parenthèses, même vides." }
      ],
      preuve: { lang: "csharp", sortie: "[BERCEUSE]" },
      indices: [
        "Deux choses à faire : enlever les espaces, mettre en majuscules.",
        "Aucune méthode ne modifie une <code>string</code>. Elles en rendent une nouvelle.",
        "Cherche la ligne qui fait les deux, et qui range le résultat."
      ],
      reussite: "BERCEUSE. Aria approuve, d'un battement de cils. Elle ouvre la bouche pour l'essayer, se souvient, et la referme. Croche regarde ailleurs.",
      trouve: "Une <code>string</code> ne change pas : on range la nouvelle avec <code>=</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le sixième vers est tout attaché, avec des tirets, comme si quelqu'un l'avait écrit sans oser respirer. Il faut le découper, et le recoller proprement.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["string vers = \"chut-les-lampes\";", "string[] mots = vers.Split('-');", "Console.WriteLine(mots.Length);", "Console.WriteLine(mots[1]);", "Console.WriteLine(string.Join(\" \", mots));"],
      reponses: ["3\nles\nchut les lampes"],
      faux: [
        { t: "3\nchut\nchut les lampes", non: "Un tableau se numérote à partir de 0 : la case 1 est la deuxième." },
        { t: "15\nles\nchut les lampes", non: "<code>mots</code> est un tableau. Sa taille, c'est le nombre de morceaux." },
        { t: "3\nles\nchut-les-lampes", non: "<code>Join</code> recolle avec ce qu'on lui donne : ici, une espace." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>Split</code> coupe à chaque tiret, et range les morceaux dans un tableau.",
        "Trois morceaux, numérotés 0, 1 et 2.",
        "<code>Join</code> fait l'inverse, avec une espace entre les morceaux."
      ],
      reussite: "« Chut, les lampes. » Au même instant, au fond de la salle, une lampe s'éteint. Puis une autre. Contretemps salue, comme si c'était fini.",
      trouve: "<code>Split</code> découpe, <code>string.Join</code> recolle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Le début des vers », répète la trappe. Croche relit la page de haut en bas, et son doigt s'arrête au bord gauche. Une lettre par ligne. Il suffit de les cueillir.",
      demande: "Avec un <code>foreach</code> et <code>vers</code>, ajoute à <code>mot</code> la première lettre de chaque vers de <code>livret</code>.",
      montre: ["// livret :", "//   Sous la neige, tout s'endort.", "//   Il n'est plus d'heure ni de vent.", "//   Les voix se posent, une à une.", "//   Elles ne reviendront pas avant", "//   Nuit plus longue que les nuits.", "//   Chut, les lampes. Chut, le temps.", "//   Et le monde entier se tait.", "string mot = \"\";", "@", "Console.WriteLine(mot);"],
      reponses: ["foreach (string vers in livret)\n{\n    mot += vers[0];\n}", "foreach (string vers in livret)\n{\n    mot = mot + vers[0];\n}", "foreach (string vers in livret)\n{\n    mot += vers.Substring(0, 1);\n}", "foreach (var vers in livret)\n{\n    mot += vers[0];\n}", "foreach (string vers in livret)\n    mot += vers[0];"],
      faux: [
        { t: "foreach (string vers in livret)\n{\n    mot += vers;\n}", non: "Tu ajoutes le vers entier. Une seule lettre suffit : la première." },
        { t: "foreach (string vers in livret)\n{\n    mot += livret[0];\n}", non: "<code>livret[0]</code>, c'est tout le premier vers. La lettre, demande-la à <code>vers</code>." },
        { t: "foreach (string vers in livret)\n{\n    mot = vers[0];\n}", non: "Tu remplaces au lieu d'ajouter, et une lettre seule n'est pas une <code>string</code>." },
        { t: "foreach (string vers : livret)\n{\n    mot += vers[0];\n}", non: "Les deux-points, c'est dans un autre langage. En C#, on dit <code>in</code>." },
        { t: "foreach (string vers in livret)\n{\n    mot += vers[1];\n}", non: "Le numéro 1, c'est la deuxième lettre." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "SILENCE", dans: ["string[] livret = { \"Sous la neige, tout s'endort.\", \"Il n'est plus d'heure ni de vent.\", \"Les voix se posent, une à une.\", \"Elles ne reviendront pas avant\", \"Nuit plus longue que les nuits.\", \"Chut, les lampes. Chut, le temps.\", \"Et le monde entier se tait.\" };", "@"] },
      indices: [
        "Une boucle sur les vers. À chaque tour, une lettre de plus au bout de <code>mot</code>.",
        "La première lettre de <code>vers</code> : son nom, et un numéro entre crochets.",
        "<code>foreach (string vers in livret) {</code>, puis <code>mot += …;</code>"
      ],
      reussite: "Croche lâche le livret. Sept lettres, sous sept vers, si douces. « Un hasard », dit Contretemps. Et pour une fois, il répond à l'heure."
    }
  ],
  fin: "SILENCE. Personne n'ose le dire tout haut. Et c'est là que vous le remarquez : dans l'opéra, plus rien ne siffle. Loge 21, Piccolo a les joues gonflées, les yeux tout ronds, et pas un son qui sort. Croche ramasse un fil blanc. Elle en a trois, maintenant, dans sa boîte à violon.",
  acquis: "Tu sais découper un texte, le recoller, le cueillir lettre par lettre, et ne pas perdre le résultat.",
  suite: "« Aria, Grave, Piccolo, compte-t-elle. — Bien plus que ça, souffle la trappe. Les autres n'ont pas osé le dire. » Au matin, ils sont toute une file devant la scène, la tête basse, une petite ardoise autour du cou. Il va falloir une liste."
};
