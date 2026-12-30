/* Leçon 12 — « Encore mardi », épisode 12 : Include, ThenInclude, l'Include filtré.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Quarante et quarante",
  decor: "mardi-poste",
  decorFin: "mardi-lettres",
  avant: "Tison t'oublie chaque nuit, mais il a un carnet. Et dans la base, quarante lettres attendent toujours Céladon, qui croit n'en avoir aucune.",
  debut: "« Suis la personne qui sait ton nom. <em>Elle a des biscuits.</em> » Le carnet s'est allongé. À la poste, une grande magicienne tape du pied : c'est Faïence. Elle casse une assiette quand elle est contente, deux quand elle est triste. « Et pour moi ? — Zéro », dit le facteur. Crac. Crac.",
  but: "Ouvre les deux casiers.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une lettre, d'abord, une seule, pour voir. « Vos verts me donnent envie de pluie. » C'est joli. Qui l'a écrite ? Tu demandes le nom, et tout s'écroule : <code>NullReferenceException</code>. La signature est restée en bas.",
      demande: "Que manque-t-il à la première ligne ?",
      montre: ["var lettre = jour.Lettres@.First(l => l.Id == 3);", "Console.WriteLine(lettre.De.Nom);"],
      choix: [
        { t: ".Where(l => l.De != null)", non: "Tu gardes les lettres signées. Elles le sont toutes. Mais la signature n'est toujours pas remontée." },
        { t: ".Include(l => l.De)", oui: true },
        { t: ".ToList()", non: "Toutes les lettres montent… et toujours aucune signature." }
      ],
      preuve: { lang: "dotnet", sortie: "Faïence", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int DeId { get; set; } public Invite De { get; set; } = null!; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Lettre> Lettres => Set<Lettre>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); var elle = new Invite { Nom = \"Faïence\" }; avant.AddRange(new Lettre { De = elle }, new Lettre { De = elle }, new Lettre { De = elle, Texte = \"Vos verts me donnent envie de pluie.\" }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "Une navigation que personne n'a demandée vaut <code>null</code>.",
        "Il faut l'embarquer dans la même requête.",
        "« Inclure », en anglais."
      ],
      reussite: "« Faïence. » L'encre est bleue, énergique, avec de petites éclaboussures. Le facteur regarde la magicienne. La magicienne regarde le plafond. Crac, fait une soucoupe.",
      trouve: "<code>Include</code> : la requête ramène aussi l'objet lié."
    },
    {
      type: "toucher", code: true,
      recit: "Et les autres lettres ? Tu demandes Céladon, avec son courrier, et pour <em>chaque</em> lettre, la personne qui l'a écrite. Il y a deux étages à descendre.",
      demande: "Quelle ligne descend au deuxième étage ?",
      montre: ["var celadon = jour.Invites", "    .Include(i => i.Lettres)", "    @", "    .First(i => i.Nom == \"Céladon\");"],
      choix: [
        { t: ".Include(l => l.De)", non: "Celle-là repart de l'invité. Un invité n'a pas d'expéditeur, une lettre si : continue <em>depuis</em> les lettres." },
        { t: ".Select(l => l.De)", non: "Tu jettes les lettres, et tu ne gardes que les signatures." },
        { t: ".ThenInclude(l => l.De)", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "40 lettres, de : Faïence", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } public int DeId { get; set; } public Invite De { get; set; } = null!; public int InviteId { get; set; } public Invite Invite { get; set; } = null!; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; [InverseProperty(\"Invite\")] public List<Lettre> Lettres { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Lettre> Lettres => Set<Lettre>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); var elle = new Invite { Nom = \"Faïence\" }; avant.Add(new Invite { Nom = \"Céladon\", Lettres = Enumerable.Range(1, 40).Select(_ => new Lettre { De = elle }).ToList() }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "Console.WriteLine($\"{celadon.Lettres.Count} lettres, de : {string.Join(\", \", celadon.Lettres.Select(l => l.De.Nom).Distinct())}\");"] },
      indices: [
        "Un seul mot change, par rapport à la ligne du dessus.",
        "On ne recommence pas depuis l'invité : on continue.",
        "« Ensuite », en anglais : <em>then</em>."
      ],
      reussite: "Quarante lettres. Quarante fois le même nom. Faïence, Faïence, Faïence. Tison compte à voix haute, de plus en plus aigu. Au comptoir, la magicienne a mis ses deux mains sur sa bouche.",
      trouve: "<code>ThenInclude</code> continue depuis ce qu'on vient d'embarquer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et son casier à elle ? Il y en a quarante aussi. Mais quarante d'un coup, c'est trop pour un cœur. Tison décide. « On commence par trois. Les plus anciennes. »",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["var faience = jour.Invites", "    .Include(i => i.Lettres.OrderBy(l => l.Id).Take(3))", "    .First(i => i.Nom == \"Faïence\");", "Console.WriteLine(faience.Lettres.Count);", "Console.WriteLine(jour.Lettres.Count(l => l.InviteId == faience.Id));"],
      reponses: ["3\n40"],
      faux: [
        { t: "40\n40", non: "On n'a pas tout embarqué : <code>Take</code>, dans l'<code>Include</code>, coupe la collection." },
        { t: "3\n3", non: "La deuxième question va jusqu'à la base, et la base n'a rien jeté." },
        { t: "0\n40", non: "Cette fois, on a bien demandé des lettres. Combien ?" }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } public int InviteId { get; set; } }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Lettre> Lettres { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Lettre> Lettres => Set<Lettre>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Nom = \"Faïence\", Lettres = Enumerable.Range(1, 40).Select(_ => new Lettre()).ToList() }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "La première ligne regarde ce qu'on a embarqué. Combien ?",
        "La seconde repose la question à la base.",
        "Embarquer une partie ne supprime pas le reste."
      ],
      reussite: "Trois devant elle, les autres en bas. La première dit : « Mademoiselle, vos assiettes ont le bruit du beau temps. » Signé Céladon. Elle s'assied sur le comptoir. Le comptoir craque.",
      trouve: "On peut trier et couper dans un <code>Include</code> : on n'embarque qu'une partie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À lui, maintenant. Il attend sur le banc, son chapeau sur les genoux, prêt à entendre zéro. Tison lui a apporté un verre d'eau. « On va avoir besoin d'eau », a-t-il dit.",
      demande: "Range dans <code>celadon</code> le premier des <code>Invites</code> nommé « Céladon », <em>avec</em> ses <code>Lettres</code> (lambda : <code>i</code>).",
      montre: ["var celadon = @;"],
      reponses: ["jour.Invites.Include(i => i.Lettres).First(i => i.Nom == \"Céladon\")", "jour.Invites.Include(i => i.Lettres).Single(i => i.Nom == \"Céladon\")", "jour.Invites.Include(i => i.Lettres).FirstOrDefault(i => i.Nom == \"Céladon\")", "jour.Invites.Include(i => i.Lettres).Where(i => i.Nom == \"Céladon\").First()", "jour.Invites.Where(i => i.Nom == \"Céladon\").Include(i => i.Lettres).First()"],
      faux: [
        { t: "jour.Invites.First(i => i.Nom == \"Céladon\")", non: "Zéro, comme tous les matins. Il manque ce qui embarque les lettres." },
        { t: "jour.Invites.First(i => i.Nom == \"Céladon\").Include(i => i.Lettres)", non: "Trop tard : la question est déjà partie. On embarque <em>avant</em> de prendre le premier." },
        { t: "jour.Invites.Include(i => i.Lettres).ToList()", non: "Tout le village, avec tout le courrier. On n'attend qu'une personne." },
        { t: "jour.Lettres.Include(i => i.Invite).First(i => i.Nom == \"Céladon\")", non: "Tu pars des lettres. Pars de lui." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Céladon : 40 lettres", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } public int InviteId { get; set; } public Invite Invite { get; set; } = null!; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Lettre> Lettres { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Lettre> Lettres => Set<Lettre>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Invite { Nom = \"Grès\", Lettres = { new Lettre() } }, new Invite { Nom = \"Céladon\", Lettres = Enumerable.Range(1, 40).Select(_ => new Lettre()).ToList() }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "Console.WriteLine($\"{celadon.Nom} : {celadon.Lettres.Count} lettres\");"] },
      indices: [
        "Pars de la table des invités.",
        "Embarque la collection avant de choisir la personne.",
        "Et termine par la recherche, avec la condition sur le nom."
      ],
      reussite: "Il ouvre la première, et devient vert tendre. À la dixième, vert pomme. À la vingtième, il s'assied par terre. À la quarantième, il est de toutes les couleurs. Sauf verte."
    }
  ],
  fin: "« Elle… m'aime ? » dit-il. Tout le village pousse un soupir. « <em>Enfin !</em> dit Barbotine. Vu le prix du gâteau ! — Quel gâteau ? dit Céladon. — Celui de votre mariage. — <em>Quel mariage ?</em> » dit Faïence. Silence. Quelqu'un, au fond, laisse tomber une guirlande.",
  acquis: "Tu sais charger les liens avec la question : <code>Include</code>, <code>ThenInclude</code>, et juste ce qu'il faut.",
  suite: "Personne ne le leur avait dit. Tout le monde savait qu'ils s'aimaient, sauf eux : on a donc tout préparé, pour leur faire la surprise. Il ne manquait qu'une chose. Qu'ils se le disent. Ce soir, à huit heures, sur le pont. Alors c'est gagné ? Hein ?"
};
