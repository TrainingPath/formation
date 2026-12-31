/* Leçon 13 — « Encore mardi », épisode 13 : Where, OrderBy, Select, et l'exécution différée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "La phrase qui ne part pas",
  decor: "mardi-pilier",
  decorFin: "mardi-souffle",
  avant: "Céladon et Faïence s'aiment, et le village a préparé leur mariage sans les prévenir. Depuis que les casiers sont ouverts, ils l'apprennent chaque matin. Il y a pire, comme mardi.",
  debut: "Huit heures moins le quart. Céladon répète sous le pont. Il a préparé ses mots : il les a filtrés, triés, raccourcis. Sa phrase est parfaite. « Et quand est-ce que vous l'envoyez ? » demande Tison. Céladon devient vert tilleul. « L'<em>envoyer</em> ? »",
  but: "Aide-le à choisir ses mots. Et à les faire partir.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la table <code>Phrases</code>, il en a quatre, et pour chacune, le courage qu'elle demande : « Pardon », 0. « Il fait beau », 1. « Restez », 7. « Je vous aime », 9.",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["var choix = jour.Phrases", "    .Where(p => p.Courage > 5)", "    .OrderByDescending(p => p.Courage)", "    .Select(p => p.Texte)", "    .ToList();", "foreach (var t in choix) Console.WriteLine(t);"],
      reponses: ["Je vous aime\nRestez"],
      faux: [
        { t: "Restez\nJe vous aime", non: "<code>Descending</code> : la plus courageuse d'abord." },
        { t: "Je vous aime\nRestez\nIl fait beau", non: "Un de courage, ce n'est pas plus de cinq." },
        { t: "9\n7", non: "<code>Select</code> ne prend que le texte. Le courage reste à l'intérieur." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Phrase { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int Courage { get; set; } }", "public class Laveille : DbContext { public DbSet<Phrase> Phrases => Set<Phrase>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new Phrase { Texte = \"Pardon\", Courage = 0 }, new Phrase { Texte = \"Il fait beau\", Courage = 1 }, new Phrase { Texte = \"Restez\", Courage = 7 }, new Phrase { Texte = \"Je vous aime\", Courage = 9 }); jour.SaveChanges();", "@"] },
      indices: [
        "D'abord, on garde. Lesquelles demandent plus de 5 ?",
        "Ensuite, on range, de la plus grande valeur à la plus petite.",
        "Enfin, on ne prend que le texte."
      ],
      reussite: "« Dans cet ordre-là ? » dit Céladon. Il essaie, tout bas, et il doit s'appuyer au pilier. « C'est violent », dit-il. « C'est <em>beau</em> », dit Tison, qui note tout dans son carnet.",
      trouve: "<code>Where</code> garde, <code>OrderBy</code> range, <code>Select</code> ne prend que ce qu'il faut."
    },
    {
      type: "toucher", code: true,
      recit: "Il a les mains qui tremblent. Moins il en transporte, mieux c'est : le texte, rien que le texte. Pas le numéro, pas le courage. Et c'est au four de trier, pas à lui.",
      demande: "Quelle ligne ne fait voyager que la colonne <code>Texte</code> ?",
      montre: ["var mots = @;"],
      choix: [
        { t: "jour.Phrases.Where(p => p.Courage > 5).ToList().Select(p => p.Texte)", non: "Trop tôt, le <code>ToList()</code> : les phrases entières sont déjà arrivées, et c'est lui qui les découpe." },
        { t: "jour.Phrases.ToList().Where(p => p.Courage > 5).Select(p => p.Texte)", non: "Toute la table sur les bras, même « Pardon ». Et il trie à la main, sous un pont." },
        { t: "jour.Phrases.Where(p => p.Courage > 5).Select(p => p.Texte).ToList()", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "SELECT Texte FROM Phrases WHERE Courage > 5", dans: ["// Laveille.cs", "public class Phrase { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int Courage { get; set; } }", "public class Laveille : DbContext { public DbSet<Phrase> Phrases => Set<Phrase>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); Ordres.Clear();", "@", "Console.WriteLine(Ordres.Single());"] },
      indices: [
        "Cherche où la question part vers la base.",
        "Ce qui est écrit avant ce moment-là devient du SQL. Ce qui est écrit après se fait à la main.",
        "<code>ToList()</code> doit arriver en dernier."
      ],
      reussite: "« <code>SELECT Texte</code> », marmonne Grand-Feu, au loin, et rien de plus. Céladon tient tous ses mots dans une seule main. L'autre main tient le pont.",
      trouve: "Avant <code>ToList()</code>, c'est du SQL. Après, c'est de la mémoire."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il est prêt. Puis il pense à une phrase de plus, la plus courageuse de toutes, et il court l'ajouter. « Mais ma question était déjà <em>écrite</em> ! » gémit-il. Avant, il y avait deux phrases courageuses.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["var courageuses = jour.Phrases.Where(p => p.Courage > 5);", "jour.Phrases.Add(new Phrase { Texte = \"Épousez-moi\", Courage = 10 });", "jour.SaveChanges();", "Console.WriteLine(courageuses.Count());"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "À la première ligne, la question est écrite, mais elle n'est pas partie. Elle part à <code>Count()</code>, et elle voit tout ce qui est arrivé entre-temps." },
        { t: "1", non: "Les deux autres n'ont pas perdu leur courage." },
        { t: "0", non: "Une question écrite n'est pas une question vide. Quand part-elle ?" }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Phrase { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int Courage { get; set; } }", "public class Laveille : DbContext { public DbSet<Phrase> Phrases => Set<Phrase>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new Phrase { Texte = \"Pardon\", Courage = 0 }, new Phrase { Texte = \"Il fait beau\", Courage = 1 }, new Phrase { Texte = \"Restez\", Courage = 7 }, new Phrase { Texte = \"Je vous aime\", Courage = 9 }); jour.SaveChanges();", "@"] },
      indices: [
        "<code>Where</code> décrit la question. Est-ce qu'il l'envoie ?",
        "Elle part à la dernière ligne, quand on demande un nombre.",
        "Qu'y a-t-il dans la table, à ce moment-là ?"
      ],
      reussite: "Une question écrite n'est pas une question posée : elle attend. « Comme vous », dit Tison, en regardant Céladon bien en face. C'est une chose très dure à entendre, sous un pont.",
      trouve: "Exécution différée : la requête ne part qu'à <code>ToList()</code>, <code>First()</code>, <code>Count()</code>, ou au <code>foreach</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Huit heures sonnent. Faïence arrive sur le pont, les bras croisés très fort. Cette fois, il faut que ça <em>parte</em>. Les mots courageux, du plus court au plus long : les plus courts sortent mieux.",
      demande: "Range dans <code>mots</code> la liste des <code>Texte</code> dont le <code>Courage</code> dépasse 5, par <code>Longueur</code> croissante (table <code>Phrases</code>, lambda <code>p</code>).",
      montre: ["var mots = @;"],
      reponses: ["jour.Phrases.Where(p => p.Courage > 5).OrderBy(p => p.Longueur).Select(p => p.Texte).ToList()", "jour.Phrases.OrderBy(p => p.Longueur).Where(p => p.Courage > 5).Select(p => p.Texte).ToList()"],
      faux: [
        { t: "jour.Phrases.Where(p => p.Courage > 5).OrderBy(p => p.Longueur).Select(p => p.Texte)", non: "Elle est parfaite. Et elle est toujours dans sa poche. Il manque ce qui la fait partir." },
        { t: "jour.Phrases.Where(p => p.Courage > 5).OrderBy(p => p.Longueur).ToList()", non: "Il en prend trop. Le texte, rien que le texte." },
        { t: "jour.Phrases.OrderBy(p => p.Longueur).Select(p => p.Texte).ToList()", non: "« Pardon. Il fait beau… » Non ! Les courageuses, seulement." },
        { t: "jour.Phrases.Where(p => p.Courage > 5).OrderByDescending(p => p.Longueur).Select(p => p.Texte).ToList()", non: "La plus longue d'abord ? Il n'aura pas assez de souffle." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Restez. Épousez-moi. Je vous aime.", dans: ["// Laveille.cs", "public class Phrase { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int Courage { get; set; } public int Longueur { get; set; } }", "public class Laveille : DbContext { public DbSet<Phrase> Phrases => Set<Phrase>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new[] { (\"Pardon\", 0), (\"Je vous aime\", 9), (\"Il fait beau\", 1), (\"Restez\", 7), (\"Épousez-moi\", 10) }.Select(x => new Phrase { Texte = x.Item1, Courage = x.Item2, Longueur = x.Item1.Length })); jour.SaveChanges();", "@", "List<string> dites = mots;", "Console.WriteLine(string.Join(\" \", dites.Select(t => t + \".\")));"] },
      indices: [
        "Quatre gestes : garder, ranger, ne prendre que le texte, faire partir.",
        "« Croissant », c'est l'ordre normal : pas de <code>Descending</code>.",
        "Le tout dernier geste, c'est celui que Céladon oublie toujours."
      ],
      reussite: "« Restez, dit Céladon, à voix haute. Épousez-moi. Je vous aime. » C'est sorti ! Il l'a dit au pilier du pont. Mais il l'a <em>dit</em>. Il se redresse, et il monte les marches. La voilà."
    }
  ],
  fin: "Ils sont face à face. Il ouvre la bouche. Un pas, derrière lui. « Permettez, souffle une voix aimable. Attendez donc que l'autre commence. C'est plus élégant. » L'instant d'après, de l'autre côté du pont, à l'oreille de Faïence, la même voix, les mêmes mots.",
  acquis: "Tu sais interroger la base en LINQ, et à quel instant la question part vraiment.",
  suite: "Ils ont attendu jusqu'à minuit. BOUM. Demain a ramassé les miettes, une par une, avec des gants. Puis il les a versées dans un bocal, et il a collé une étiquette dessus. « Il ne les jette pas », dit Tison."
};
