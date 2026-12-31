/* Leçon 11 — « Le méchant ne salue pas », épisode 11 : relations 1-N, Include, projection contre les cycles.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Un seul porte-monnaie",
  decor: "scene-billets",
  decorFin: "scene-ps",
  avant: "La dame de la place 7 est venue dix-huit mille deux cent trente-neuf fois. Et la doublure, Filigrane, que personne n'avait remarquée, sent la poudre de riz : comme quelqu'un qui, la nuit, dit bonsoir aux arbres.",
  debut: "« Suivez l'argent, dit Siphon. Qui paie la place 8 ? » C'est la première fois qu'il propose une bonne idée, et il a l'air de le regretter aussitôt. Un billet appartient à un spectateur. Un spectateur a plusieurs billets. Il suffit de tirer sur le fil.",
  but: "Remonte du billet jusqu'à la main qui l'a payé.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu charges la spectatrice numéro 1, la dame. Tu regardes ses billets : zéro. Zéro ! Elle en a deux tous les soirs. EF Core ne ment pas : il ne ramène que ce qu'on lui a demandé.",
      demande: "Quelle ligne fait venir ses billets avec elle ?",
      montre: ["var dame = await _archives.Spectateurs", "    @", "    .FirstAsync(s => s.Id == 1);", "Console.WriteLine(dame.Billets.Count);"],
      choix: [
        { t: ".Where(s => s.Billets.Any())", non: "« Celles qui ont des billets. » C'est bien elle. Et ses billets sont restés à la maison." },
        { t: ".Include(s => s.Billets)", oui: true },
        { t: ".OrderBy(s => s.Billets.Count)", non: "La voilà rangée par nombre de billets. On les compte, on ne les apporte pas." }
      ],
      preuve: { lang: "dotnet", sortie: "2", dans: ["// Archives.cs", "public class Spectateur { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Billet> Billets { get; set; } = new(); }", "public class Billet { public int Id { get; set; } public int Place { get; set; } public int SpectateurId { get; set; } public Spectateur? Spectateur { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Spectateur> Spectateurs => Set<Spectateur>(); public DbSet<Billet> Billets => Set<Billet>(); }", "// Program.cs", "var a = new Archives(); a.Database.EnsureCreated(); a.Add(new Spectateur { Nom = \"É. S.\", Billets = { new() { Place = 7 }, new() { Place = 8 } } }); a.SaveChanges();", "var _archives = new Archives();", "@"] },
      indices: [
        "Il ne s'agit ni de choisir, ni de ranger : il s'agit d'<em>apporter</em>.",
        "En SQL, ce serait une jointure.",
        "En anglais : « inclure »."
      ],
      reussite: "Deux. Deux billets, dans la même main. « Elle en achète deux », dit Pacotille. Il compte sur ses doigts : le 7, et un autre. Il n'a pas besoin de beaucoup de doigts.",
      trouve: "Une relation ne se charge pas toute seule : <code>.Include(s =&gt; s.Billets)</code>. Sinon, la liste est vide."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans l'autre sens, maintenant : on part du billet de la place 8, et l'on remonte vers celui qui l'a payé. Le fil s'appelle <code>SpectateurId</code>. Tison retient son souffle, ce qui, chez un dragon, fait de la fumée.",
      demande: "Quel nom s'affiche ?",
      montre: ["// Spectateurs : 1 = \"É. S.\", 2 = \"le maire\"", "// Billets, place et SpectateurId : 7 et 1, 12 et 2, 8 et 1", "var billet = await _archives.Billets", "    .Include(b => b.Spectateur)", "    .FirstOrDefaultAsync(b => b.Place == 8);", "Console.WriteLine(billet!.Spectateur!.Nom);"],
      reponses: ["É. S."],
      faux: [
        { t: "le maire", non: "Lui, il a le 12. Il ronfle au 12." },
        { t: "8", non: "On affiche le nom du spectateur, pas la place." },
        { t: "1", non: "Ça, c'est le fil. On te demande ce qu'il y a au bout." }
      ],
      preuve: { lang: "dotnet", dans: ["// Archives.cs", "public class Spectateur { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Billet> Billets { get; set; } = new(); }", "public class Billet { public int Id { get; set; } public int Place { get; set; } public int SpectateurId { get; set; } public Spectateur? Spectateur { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Spectateur> Spectateurs => Set<Spectateur>(); public DbSet<Billet> Billets => Set<Billet>(); }", "// Program.cs", "var a = new Archives(); a.Database.EnsureCreated(); a.AddRange(new Spectateur { Nom = \"É. S.\" }, new Spectateur { Nom = \"le maire\" }); a.SaveChanges(); a.AddRange(new Billet { Place = 7, SpectateurId = 1 }, new Billet { Place = 12, SpectateurId = 2 }, new Billet { Place = 8, SpectateurId = 1 }); a.SaveChanges();", "var _archives = new Archives();", "@"] },
      indices: [
        "Quel est le <code>SpectateurId</code> du billet de la place 8 ?",
        "Qui porte ce numéro, chez les spectateurs ?",
        "On affiche son <code>Nom</code>, tel quel."
      ],
      reussite: "É. S. La dame du 7. C'est elle qui paie la place vide, chaque soir, depuis cinquante ans. Siphon laisse tomber son crayon. « Je vais chercher de l'eau », dit-il. Son seau est plein.",
      trouve: "<code>SpectateurId</code> est la clé étrangère ; <code>Spectateur</code>, l'objet qui se trouve au bout du fil."
    },
    {
      type: "toucher", code: true,
      recit: "Tu veux l'afficher au guichet. Il explose : 500. La dame contient ses billets, chaque billet contient la dame, qui contient ses billets, qui… Pacotille connaît bien : il s'est coincé un jour entre deux miroirs.",
      demande: "Quelle ligne rend juste ce qu'il faut, et rien qui tourne en rond ?",
      montre: ["[HttpGet(\"{id}\")]", "public async Task<object?> Un(int id) => await _archives.Spectateurs", "    .Include(s => s.Billets).Where(s => s.Id == id)", "    @", "    .FirstOrDefaultAsync();"],
      choix: [
        { t: ".Select(s => new { s.Nom, Places = s.Billets.Select(b => b.Place) })", oui: true },
        { t: ".Select(s => s)", non: "La dame, telle quelle, avec ses miroirs. Il repart pour un tour." },
        { t: ".Select(s => s.Id)", non: "Plus de boucle, c'est vrai. Plus rien d'autre non plus : « 1 »." }
      ],
      preuve: { lang: "dotnet", sortie: "200 {\"nom\":\"É. S.\",\"places\":[7,8]}", dans: ["// Archives.cs", "public class Spectateur { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Billet> Billets { get; set; } = new(); }", "public class Billet { public int Id { get; set; } public int Place { get; set; } public int SpectateurId { get; set; } public Spectateur? Spectateur { get; set; } }", "public class Archives(DbContextOptions<Archives> o) : DbContext(o) { public DbSet<Spectateur> Spectateurs => Set<Spectateur>(); public DbSet<Billet> Billets => Set<Billet>(); }", "[ApiController, Route(\"api/spectateurs\")]", "public class SpectateursController(Archives _archives) : ControllerBase", "{", "@", "}", "// services", "builder.Services.AddDbContext<Archives>(o => o.UseSqlite(\"Data Source=t.db\"));", "// console", "var a = Service<Archives>(); a.Database.EnsureCreated(); a.Add(new Spectateur { Nom = \"É. S.\", Billets = { new() { Place = 7 }, new() { Place = 8 } } }); a.SaveChanges();", "Visiter(\"GET /api/spectateurs/1\");"] },
      indices: [
        "Le guichet n'a pas besoin de tout l'objet.",
        "On lui prépare un petit paquet, avec les seules choses utiles.",
        "Dans ce paquet, rien ne doit ramener à la dame."
      ],
      reussite: "Un nom, deux places. Le guichet respire. « Ne jamais montrer un miroir à un miroir », conclut Pacotille, qui en est revenu avec une barbe de trois semaines.",
      trouve: "Pour le JSON, on projette avec <code>Select</code> : sinon, les objets qui se contiennent tournent en rond."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur un billet, il y a une dernière chose : le nom de celui à qui il est destiné. Charge-les tous, les spectateurs et leurs billets, d'un seul coup. Une question, pas une par personne.",
      demande: "Range dans <code>tous</code> la liste des <code>Spectateurs</code>, chacun avec ses <code>Billets</code> (lambda : <code>s</code>).",
      montre: ["var tous = @;"],
      reponses: ["await _archives.Spectateurs.Include(s => s.Billets).ToListAsync()"],
      faux: [
        { t: "await _archives.Spectateurs.ToListAsync()", non: "Ils viennent les mains vides : aucun billet. Il manque de quoi les apporter." },
        { t: "await _archives.Spectateurs.ToListAsync().Include(s => s.Billets)", non: "Trop tard : la liste est déjà faite. On inclut <em>avant</em> de matérialiser." },
        { t: "await _archives.Billets.Include(s => s.Spectateur).ToListAsync()", non: "Des billets, avec leur spectateur. C'est l'autre bout du fil." },
        { t: "_archives.Spectateurs.Include(s => s.Billets)", non: "La question est belle. Elle n'est pas partie." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "É. S. : 7 pour É. S., 8 pour P. S.\nle maire : 12 pour le maire", dans: ["// Archives.cs", "public class Spectateur { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Billet> Billets { get; set; } = new(); }", "public class Billet { public int Id { get; set; } public int Place { get; set; } public string Pour { get; set; } = \"\"; public int SpectateurId { get; set; } public Spectateur? Spectateur { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Spectateur> Spectateurs => Set<Spectateur>(); public DbSet<Billet> Billets => Set<Billet>(); }", "// Program.cs", "var a = new Archives(); a.Database.EnsureCreated(); a.AddRange(new Spectateur { Nom = \"É. S.\", Billets = { new() { Place = 7, Pour = \"É. S.\" }, new() { Place = 8, Pour = \"P. S.\" } } }, new Spectateur { Nom = \"le maire\", Billets = { new() { Place = 12, Pour = \"le maire\" } } }); a.SaveChanges();", "var _archives = new Archives();", "@", "foreach (Spectateur s in (List<Spectateur>)tous) Console.WriteLine(s.Nom + \" : \" + string.Join(\", \", s.Billets.Select(b => b.Place + \" pour \" + b.Pour)));"] },
      indices: [
        "On part de la table des spectateurs.",
        "On inclut, puis on matérialise. Et l'on attend.",
        "<code>Include(…)</code>, puis <code>ToListAsync()</code>."
      ],
      reussite: "Place 7, pour É. S. Place 8, pour P. S. Tu relis. La même deuxième lettre. Ce n'est pas un inconnu que la dame attend. C'est quelqu'un qui porte le même nom qu'elle."
    }
  ],
  fin: "« P. S., dit Tison. Comme à la fin des lettres. <em>Post-scriptum</em>. » Madame Tringle sourit : « C'est ce qu'on ajoute en bas, quand on a oublié le plus important. » Dehors, on entend un robinet couler, longtemps.",
  acquis: "Tu sais relier deux tables, charger la relation, et n'en montrer que ce qu'il faut.",
  suite: "Quand Siphon revient, il a la figure mouillée, et un gros classeur sous le bras. « À partir d'aujourd'hui, une fiche de sécurité par accessoire. Avec des règles. Article 8. » Il ne regarde personne. « Surtout l'épée », dit-il."
};
