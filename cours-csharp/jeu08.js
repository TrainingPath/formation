/* Leçon 8 — « La Fausse Note », épisode 8 : passage par valeur, corps en flèche, deux retours, valeur par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Les douze leviers",
  decor: "coulisses",
  avant: "Chaque tuyau du Grand Orgue est relié à une loge. Devant le clavier, douze leviers sans étiquette, et personne ne sait ce qu'ils font.",
  debut: "Vous revenez la nuit, en chaussettes. Sauf Contretemps, qui a compris « en chaussures ». Le premier levier ouvre une trappe sous Soupir. Le deuxième la referme, un peu tard. « Il faudrait savoir, dit Croche, ce que chacun prend, et ce qu'il rend. » Une voix monte de la trappe : « Rien. Il ne rend rien. »",
  but: "Comprends les gestes de la machine, et ajoute le tien.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux leviers jumeaux. L'un semble tourner la vis numéro 5, mais la vis ne bouge pas. L'autre ne touche à rien, et donne pourtant un nombre.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["static void Tourner(int cran) { cran = cran + 10; }", "static int Doubler(int cran) { return cran * 2; }", "", "int vis = 5;", "Tourner(vis);", "Console.WriteLine(vis);", "Console.WriteLine(Doubler(vis));", "Console.WriteLine(vis);"],
      reponses: ["5\n10\n5"],
      faux: [
        { t: "15\n30\n15", non: "<code>Tourner</code> reçoit une copie de <code>vis</code>. C'est la copie qu'elle change." },
        { t: "5\n10\n10", non: "Le résultat de <code>Doubler</code> est affiché, pas rangé. <code>vis</code> n'a pas bougé." },
        { t: "15\n10\n15", non: "Une méthode ne peut pas changer un <code>int</code> qu'on lui prête : elle en reçoit une copie." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Quand on donne un <code>int</code> à une méthode, elle en reçoit une copie.",
        "L'une ne rend rien, l'autre rend un nombre. Est-il rangé quelque part ?",
        "La vis garde sa valeur du début à la fin."
      ],
      reussite: "La vis n'a jamais bougé. « Il travaille sur une copie », dit Croche. Du fond de la trappe, Soupir demande si sa chute aussi était une copie. Personne ne répond.",
      trouve: "Une méthode reçoit une copie des nombres. <code>return</code> rend un résultat."
    },
    {
      type: "toucher", code: true,
      recit: "Le levier 5 porte une étiquette, la seule. Quelqu'un aimait les choses courtes : tout le geste tient en une flèche. La fin est usée.",
      demande: "Que faut-il derrière la flèche ?",
      montre: ["static int Tripler(int n) => @;", "Console.WriteLine(Tripler(4));"],
      choix: [
        { t: "return n * 3", non: "La flèche dit déjà « rends ». Avec elle, plus besoin de <code>return</code>." },
        { t: "{ n * 3 }", non: "Pas d'accolades après la flèche : juste l'expression." },
        { t: "n * 3", oui: true },
        { t: "Console.WriteLine(n * 3)", non: "Elle afficherait, mais ne rendrait rien. Et elle a promis un <code>int</code>." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "12" },
      indices: [
        "La méthode promet un <code>int</code>. Après la flèche vient directement ce qu'elle rend.",
        "Ni accolades, ni <code>return</code>.",
        "Trois fois <code>n</code>, tout simplement."
      ],
      reussite: "Douze. Le levier s'abaisse tout seul, trois fois, comme s'il était content qu'on le comprenne. Un soufflet triple de volume. Ça sert à aspirer plus fort.",
      trouve: "<code>=></code> remplace les accolades et <code>return</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Le levier 9 commande un clapet, dans chaque tuyau. Tant que le souffle est faible, il reste ouvert. Dès que quelque chose d'assez fort entre, il se rabat. Clac.",
      demande: "Remets le geste en ordre : au-dessus de 3, il rend \"fermé\". Sinon, \"ouvert\".",
      morceaux: ["static string Clapet(int souffle)", "{", "    if (souffle > 3) { return \"fermé\"; }", "    return \"ouvert\";", "}"],
      preuve: { lang: "csharp", sortie: "ouvert fermé", dans: ["@", "Console.WriteLine(Clapet(2) + \" \" + Clapet(8));"] },
      indices: [
        "La première ligne annonce le geste : ce qu'il reçoit, ce qu'il rend.",
        "On teste d'abord. Un <code>return</code> termine la méthode sur-le-champ.",
        "Le cas général vient en dernier, juste avant l'accolade."
      ],
      reussite: "Clac. Ce qui entre assez fort ne ressort plus. « Comme une souricière », dit Croche. Tison regarde le clapet, puis sa propre queue, et recule d'un pas.",
      trouve: "Le clapet se ferme derrière tout ce qui chante assez fort."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste un emplacement vide. Un levier bien à toi, pour régler la force sans tout casser. Si on ne précise rien, elle vaut 2 : c'est le réglage le plus doux.",
      demande: "Écris <code>Souffle</code>, statique : elle reçoit <code>loges</code> et <code>force</code>, deux entiers, et rend leur produit. Par défaut, <code>force</code> vaut 2.",
      montre: ["@", "Console.WriteLine(Souffle(10));", "Console.WriteLine(Souffle(10, 3));"],
      reponses: ["static int Souffle(int loges, int force = 2) => loges * force;", "static int Souffle(int loges, int force = 2)\n{\n    return loges * force;\n}"],
      faux: [
        { t: "static void Souffle(int loges, int force = 2)\n{\n    Console.WriteLine(loges * force);\n}", non: "Elle affiche au lieu de rendre. Et <code>void</code> promet… rien du tout." },
        { t: "static int Souffle(int loges, int force) => loges * force;", non: "Avec une seule valeur, <code>Souffle(10)</code>, elle ne saurait pas quoi faire. Donne une valeur par défaut." },
        { t: "static int Souffle(int loges, force = 2) => loges * force;", non: "Même avec une valeur par défaut, un paramètre annonce son type." },
        { t: "static int Souffle(int loges, int force) \n{\n    force = 2;\n    return loges * force;\n}", non: "Là, <code>force</code> vaut toujours 2, même quand on demande 3. Le réglage par défaut se met dans les parenthèses." }
      ],
      preuve: { lang: "csharp", sortie: "20\n30" },
      indices: [
        "<code>static</code>, le type rendu, le nom, puis les deux paramètres.",
        "Une valeur par défaut s'écrit dans les parenthèses, avec un <code>=</code>.",
        "<code>static int Souffle(int loges, int force = 2)</code>, puis la flèche et le produit."
      ],
      reussite: "C'est propre, c'est net, et ça marche du premier coup. « Quel talent », dit une voix très douce, juste derrière vous. Le Maestro. En chaussettes."
    }
  ],
  fin: "« Je ne dormais pas, dit-il. Je cherchais une fausse note. » Il pose un doigt ganté sur ton levier. « Laissez-le en place. » Et il s'éloigne, sans un bruit. Croche attend longtemps avant de parler. « Il est parti par là, dit-elle. Or, par là, il n'y a rien. Que la cave. »",
  acquis: "Tu sais lire une méthode, dire ce qu'elle rend, et en écrire une avec une valeur par défaut.",
  suite: "Sur le clavier, il a oublié un petit livre relié : les paroles du Grand Concert. Une berceuse, sept vers, très doux. Croche la lit à voix haute, et baisse la voix à chaque ligne, sans le faire exprès. « Il y a quelque chose de caché là-dedans », souffle la trappe."
};
