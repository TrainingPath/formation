/* Leçon 2 — « La Fausse Note », épisode 2 : les types, decimal, l'affectation, var qui ne change pas de type, déclarer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Les loges",
  decor: "salle",
  avant: "À l'Opéra des Glaces, tu as réveillé l'orchestre d'automates de Maestro Sordino. Le Grand Concert aura lieu dans trente jours.",
  debut: "Deux cent quarante loges, toutes en glace, toutes pareilles, et des dragons qui se trompent de porte depuis ce matin. « Une étiquette par loge, dit le Maestro. Qui, où, combien. » Croche trottine à côté de toi, couic, couic. Elle te prête des gants : ici, tout le monde en porte. Le cuivre prend les traces de doigts.",
  but: "Étiquette les loges, et fais la connaissance de la grande Aria.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Loge 7. Une dragonne blanche, un collier d'argent, le menton très haut. « Aria, dit-elle. Vous avez entendu parler de moi. » Ce n'est pas une question. Sur sa porte, l'étiquette refuse de tenir.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "string nom = \"Aria\";", non: "Un texte, entre guillemets doubles. Rien à redire." },
        { t: "int loge = 7;", non: "Un entier dans un <code>int</code>. Parfait." },
        { t: "char rang = \"A\";", oui: true },
        { t: "bool arrivee = true;", non: "En C#, le type s'appelle bien <code>bool</code>, et il accepte <code>true</code>." },
        { t: "double taille = 12.5;", non: "Un nombre à virgule, avec un point : c'est ainsi qu'on l'écrit." }
      ],
      preuve: { lang: "csharp", refuse: true },
      indices: [
        "Pour chaque ligne : le type et la valeur vont-ils ensemble ?",
        "Un des types n'accepte qu'un seul caractère, et il a ses propres guillemets.",
        "Guillemets pour un texte, apostrophes pour un seul caractère."
      ],
      reussite: "Un <code>char</code> s'écrit entre apostrophes : 'A'. L'étiquette tient. Aria la relit deux fois, et trouve son nom un peu petit.",
      trouve: "Aria, la plus grande voix du royaume, occupe la loge 7."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le billet coûte 19,99 écus. « Exactement, insiste le Maestro. Pas un arrondi. Jamais. » Il dit « arrondi » comme d'autres diraient « rat crevé ».",
      demande: "Déclare <code>prix</code>, avec le type fait pour l'argent, celui qui n'arrondit rien. Il vaut 19,99.",
      montre: ["@", "// trois billets : 59,97 écus, tout juste"],
      reponses: ["decimal prix = 19.99m;", "decimal prix = 19.99M;"],
      faux: [
        { t: "double prix = 19.99;", non: "Un <code>double</code> arrondit, en cachette, très loin après la virgule. Pour l'argent, il y a mieux." },
        { t: "decimal prix = 19.99;", non: "Presque. Sans son petit suffixe, C# prend 19.99 pour un <code>double</code>, et refuse." },
        { t: "decimal prix = 19,99m;", non: "Dans le code, la virgule s'écrit avec un point." },
        { t: "decimal prix = \"19.99\";", non: "Entre guillemets, c'est du texte. On veut un nombre." }
      ],
      preuve: { lang: "csharp", dans: ["@", "Console.WriteLine(prix + prix + prix == 59.97m);"], sortie: "True" },
      indices: [
        "Ce n'est ni <code>int</code>, ni <code>double</code>. Son nom ressemble à « décimal ».",
        "Le type, le nom, <code>=</code>, la valeur avec un point…",
        "…et une lettre collée au nombre : <code>m</code>."
      ],
      reussite: "Tout juste. Le Maestro vérifie à la loupe, trois fois, et ne trouve rien à redire. On dirait que ça le contrarie. « Bien », dit-il quand même.",
      trouve: "Pour l'argent : <code>decimal</code>, et un <code>m</code> derrière le nombre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« J'avais noté deux cents invités, dit Soupir. Puis quarante de plus sont arrivés. » Il soupire. « Et il faudrait ne pas confondre un mot avec ce qu'il y a dedans. »",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["var invites = 200;", "invites = invites + 40;", "Console.WriteLine(invites);", "Console.WriteLine(\"invites\");"],
      reponses: ["240\ninvites"],
      faux: [
        { t: "200\ninvites", non: "La deuxième ligne range une nouvelle valeur dans la boîte. L'ancienne est remplacée." },
        { t: "240\n240", non: "Entre guillemets, ce n'est plus la variable : c'est le mot lui-même." },
        { t: "20040\ninvites", non: "<code>invites</code> contient un nombre. <code>+</code> additionne, il ne colle pas." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "À droite du <code>=</code> d'abord, puis on range à gauche.",
        "200, et 40 de plus. Et des guillemets sur la dernière ligne…",
        "Un nombre, puis un mot recopié tel quel."
      ],
      reussite: "« Deux cent quarante, répète Soupir. Autant que de loges. Ça tombe juste. » Il réfléchit. « C'est inquiétant, quand ça tombe juste. »",
      trouve: "240 loges, 240 invités."
    },
    {
      type: "toucher", code: true,
      recit: "Une porte bat dans le couloir. Quelqu'un vient de griffonner sur l'étiquette d'Aria, et C# proteste. Par terre, un petit fil de coton, tout blanc.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "var loge = 7;", non: "<code>var</code> regarde la valeur, et devine : un entier." },
        { t: "loge = 8;", non: "Un entier remplace un entier. C'est permis." },
        { t: "loge = \"sept\";", oui: true },
        { t: "double poids = loge;", non: "Un entier tient sans rien perdre dans un <code>double</code>. C# le fait tout seul." },
        { t: "Console.WriteLine(poids);", non: "Cette ligne affiche, tout simplement." }
      ],
      preuve: { lang: "csharp", refuse: true },
      indices: [
        "<code>var</code> choisit un type à la première ligne. Lequel ?",
        "Ce type est choisi une fois pour toutes.",
        "Une des lignes essaie d'y ranger autre chose qu'un nombre."
      ],
      reussite: "<code>var</code> devine le type une seule fois, et n'en change plus : <code>loge</code> est un entier pour toujours. Croche ramasse le fil blanc, et le glisse dans sa boîte à violon.",
      trouve: "Devant la loge d'Aria, un fil de coton blanc."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut refaire l'étiquette avant qu'Aria la voie. On entend déjà son collier tinter au bout du couloir. Deux boîtes, deux noms, deux valeurs.",
      demande: "Crée <code>nom</code>, un texte qui vaut \"Aria\", puis <code>loge</code>, un entier qui vaut 7.",
      montre: ["@", "Console.WriteLine(nom);", "Console.WriteLine(loge);"],
      reponses: ["string nom = \"Aria\";\nint loge = 7;", "var nom = \"Aria\";\nvar loge = 7;", "string nom = \"Aria\";\nvar loge = 7;", "var nom = \"Aria\";\nint loge = 7;"],
      faux: [
        { t: "String nom = Aria;\nint loge = 7;", non: "Sans guillemets, C# cherche une variable nommée <code>Aria</code>. Il n'y en a pas." },
        { t: "string nom = 'Aria';\nint loge = 7;", non: "Les apostrophes ne tiennent qu'un seul caractère. Aria en a quatre, et elle y tient." },
        { t: "nom = \"Aria\";\nloge = 7;", non: "Ces boîtes n'existent pas encore. Annonce leur type." },
        { t: "string nom = \"Aria\"\nint loge = 7", non: "Chaque instruction se termine par un point-virgule." }
      ],
      preuve: { lang: "csharp", sortie: "Aria\n7" },
      indices: [
        "Deux lignes. Pour chacune : un type, un nom, <code>=</code>, une valeur.",
        "En C#, le type des textes s'écrit tout en minuscules.",
        "<code>string</code> avec des guillemets, puis <code>int</code> sans rien autour."
      ],
      reussite: "Juste à temps. Aria approuve d'un battement de cils, prend sa respiration, et chante une seule note pour te remercier. Trois lustres éclatent de bonheur."
    }
  ],
  fin: "Le soir, deux cent quarante petites fenêtres dorées brillent dans la glace. Tison a choisi la sienne : celle qui touche au buffet. La voix d'Aria résonne encore dans les couloirs, longtemps après qu'elle s'est tue. « La glace garde les sons, dit Croche. Parfois des années. »",
  acquis: "Tu sais choisir un type, déclarer une variable, et ne pas te laisser piéger par <code>var</code>.",
  suite: "« Demain, le Grand Orgue », dit le Maestro. Il tire un rideau. Derrière la scène, mille tuyaux de glace, hauts comme des sapins, tordus comme des racines. « Il manque de souffle. Vous savez diviser, j'espère ? » Tison lève la tête. « On dirait des oreilles », dit-il."
};
