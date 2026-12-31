/* Leçon 8 — « Le méchant ne salue pas », épisode 8 : EF Core, l'entité, le DbContext, la chaîne de connexion.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "De l'eau jusqu'aux genoux",
  decor: "scene-cave",
  decorFin: "scene-manteau",
  avant: "« Le méchant ne salue pas. » Cette règle date du tout premier soir, il y a cinquante ans, et personne ne sait pourquoi. S'il existe une réponse, elle est à la cave, dans les archives.",
  debut: "Tu descends avec une lampe. Splotch. Tu descends encore. Il y a de l'eau jusqu'aux genoux, et dedans, cinquante ans de registres qui flottent le ventre en l'air. « Un exercice d'incendie, dit Siphon, navré. J'ai laissé un robinet ouvert. » L'encre s'en va. Il faut tout mettre au sec. Dans une base.",
  but: "Sauve les archives avant qu'elles ne deviennent de la soupe.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Pour chaque soir, une fiche », dit Pacotille. Un <em>ORM</em> transforme une classe toute simple en table. Il lui faut seulement une propriété qui distingue une fiche d'une autre. Et il la reconnaît à son nom.",
      demande: "Laquelle deviendra la clé primaire, sans que tu dises rien ?",
      montre: ["public class Soir", "{", "    public int Numero { get; set; }", "    public int Id { get; set; }", "    public string Meteo { get; set; } = \"\";", "}"],
      choix: [
        { t: "public int Numero { get; set; }", non: "Ce serait logique. Mais EF Core ne devine pas la logique : il cherche un nom précis." },
        { t: "public int Id { get; set; }", oui: true },
        { t: "public string Meteo { get; set; } = \"\";", non: "Il a plu deux soirs de suite. Tu en perdrais un." }
      ],
      preuve: { lang: "dotnet", sortie: "Id", dans: ["// Archives.cs", "@", "public class Archives(DbContextOptions<Archives> o) : DbContext(o) { public DbSet<Soir> Soirs => Set<Soir>(); }", "// Program.cs", "var a = new Archives(new DbContextOptionsBuilder<Archives>().UseSqlite(\"Data Source=x.db\").Options);", "Console.WriteLine(a.Model.FindEntityType(typeof(Soir))!.FindPrimaryKey()!.Properties[0].Name);"] },
      indices: [
        "EF Core suit une convention.",
        "Deux lettres.",
        "Celle qui veut dire « identifiant »."
      ],
      reussite: "Une fiche par soir, un numéro par fiche. Tison te passe les registres un par un, en les tenant par un coin, avec la mine de quelqu'un qui a trouvé un poisson.",
      trouve: "Une entité est une classe ordinaire. La propriété <code>Id</code> devient sa clé primaire, par convention."
    },
    {
      type: "toucher", code: true,
      recit: "Les fiches sont prêtes. Il faut la porte des nouvelles archives : le <code>DbContext</code>. Chaque table a sa propriété, sur cette porte. Sans elle, EF Core ne sait pas que tes fiches existent.",
      demande: "Quelle ligne ouvre la table <code>Soirs</code> ?",
      montre: ["public class Archives : DbContext", "{", "    public Archives(DbContextOptions<Archives> options) : base(options) { }", "    @", "}"],
      choix: [
        { t: "public List<Soir> Soirs { get; set; } = new();", non: "Une liste, en mémoire. Elle s'éteindra avec la lampe." },
        { t: "public DbSet<Soir> Soirs => Set<Soir>();", oui: true },
        { t: "public DbSet<Soir> Soirs = new DbSet<Soir>();", non: "Une table ne se fabrique pas avec <code>new</code> : on la demande au contexte." }
      ],
      preuve: { lang: "dotnet", sortie: "Soirs", dans: ["// Archives.cs", "public class Soir { public int Id { get; set; } }", "@", "// Program.cs", "var a = new Archives(new DbContextOptionsBuilder<Archives>().UseSqlite(\"Data Source=x.db\").Options);", "a.Database.EnsureCreated();", "Console.WriteLine(string.Join(\", \", a.Model.GetEntityTypes().Select(t => t.GetTableName())));"] },
      indices: [
        "Une table, ici, a un type à elle : ce n'est pas une <code>List</code>.",
        "<code>DbSet&lt;…&gt;</code>, avec le nom de l'entité.",
        "Et le contexte la fournit lui-même : <code>Set&lt;…&gt;()</code>."
      ],
      reussite: "Une porte en métal, étanche, avec une seule étiquette : « Soirs ». Pacotille est ravi. « Elle ferme ! C'est la première chose vraie que je donne depuis longtemps. »",
      trouve: "Le <code>DbContext</code> est la porte vers la base ; chaque <code>DbSet&lt;T&gt;</code>, une table."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Où poser la base ? Pas à la cave. L'adresse ne s'écrit jamais dans le code : elle est dans <code>appsettings.json</code>. Il y en a deux. Lis bien laquelle on demande, il est trop tard pour les regrets humides.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// appsettings.json", "{ \"ConnectionStrings\": {", "    \"Cave\": \"Data Source=cave.db\",", "    \"Defaut\": \"Data Source=grenier.db\" } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "Console.WriteLine(builder.Configuration.GetConnectionString(\"Defaut\"));"],
      reponses: ["Data Source=grenier.db"],
      faux: [
        { t: "Data Source=cave.db", non: "Splotch. On a demandé <code>\"Defaut\"</code>, pas <code>\"Cave\"</code>." },
        { t: "grenier.db", non: "Presque. On reçoit la chaîne entière, telle qu'elle est écrite." },
        { t: "Defaut", non: "C'est le nom de la clé. On veut ce qu'il y a derrière." }
      ],
      preuve: { lang: "dotnet" },
      indices: [
        "Cherche le nom demandé dans le fichier.",
        "Ce qu'on reçoit, c'est le texte à droite des deux-points.",
        "En entier, sans les guillemets."
      ],
      reussite: "Le grenier. Au sec, sous le lustre, à côté des vieux nuages en carton. Tison monte les registres quatre à quatre, en laissant derrière lui une rivière et une grenouille.",
      trouve: "La chaîne de connexion vit dans <code>appsettings.json</code> : <code>GetConnectionString(\"Defaut\")</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout est prêt, sauf une chose : au Magasin, personne ne connaît encore les <code>Archives</code>. Inscris-les au registre, et dis dans quelle base elles vivent. L'eau monte. Pacotille a remonté ses pantalons, et ses six manches.",
      demande: "Enregistre le contexte <code>Archives</code> (lambda : <code>options</code>), avec SQLite et la chaîne <code>\"Defaut\"</code> de la configuration.",
      montre: ["var builder = WebApplication.CreateBuilder(args);", "@"],
      reponses: ["builder.Services.AddDbContext<Archives>(options => options.UseSqlite(builder.Configuration.GetConnectionString(\"Defaut\")));"],
      faux: [
        { t: "builder.Services.AddDbContext<Archives>(options => options.UseSqlite(\"Defaut\"));", non: "Tu donnes le nom de la chaîne, pas la chaîne. Va la chercher dans la configuration." },
        { t: "builder.Services.AddDbContext<Archives>();", non: "Une porte sans mur autour : quelle base ? Il manque les options." },
        { t: "builder.Services.AddScoped<Archives>(options => options.UseSqlite(builder.Configuration.GetConnectionString(\"Defaut\")));", non: "Un contexte a son verbe à lui : <code>AddDbContext</code>. Lui sait quoi faire des options." },
        { t: "builder.Services.AddDbContext<Soir>(options => options.UseSqlite(builder.Configuration.GetConnectionString(\"Defaut\")));", non: "<code>Soir</code> est une fiche. On inscrit la porte : <code>Archives</code>." }
      ],
      preuve: { lang: "dotnet", sortie: "soirs au sec : 1, dans grenier.db", dans: ["// Archives.cs", "public class Soir { public int Id { get; set; } }", "public class Archives(DbContextOptions<Archives> o) : DbContext(o) { public DbSet<Soir> Soirs => Set<Soir>(); }", "// appsettings.json", "{ \"ConnectionStrings\": { \"Defaut\": \"Data Source=grenier.db\" } }", "// Program.cs", "@", "var app = builder.Build();", "app.Run();", "// console", "var a = Service<Archives>(); a.Database.EnsureCreated(); a.Soirs.Add(new Soir()); a.SaveChanges();", "Console.WriteLine($\"soirs au sec : {Service<Archives>().Soirs.Count()}, dans {string.Join(\" \", Directory.GetFiles(\".\", \"*.db\").Select(Path.GetFileName))}\");"] },
      indices: [
        "<code>builder.Services.AddDbContext&lt;…&gt;(…)</code>",
        "Dedans, une lambda : <code>options =&gt; options.UseSqlite(…)</code>",
        "Et dans <code>UseSqlite</code>, la ligne que tu viens de lire à l'étape d'avant."
      ],
      reussite: "Il est quatre heures du matin. Plus de dix-huit mille soirs, au sec, l'un après l'autre. La cave ne contient plus que de l'eau, une grenouille, et Siphon, qui ferme le robinet. Très lentement."
    }
  ],
  fin: "Il manque une page. Une seule : la première. Elle n'a pas fondu, elle a été <em>arrachée</em>, proprement, il y a longtemps. Il ne reste que le talon. « Soir 1. Vestiaire : un manteau non réclamé. Taille : cinq ans. »",
  acquis: "Tu sais décrire une table par une classe, ouvrir un DbContext, et le brancher sur une base.",
  suite: "Le manteau existe toujours. La dame du vestiaire n'a jamais osé le jeter. Il est minuscule, bleu, avec un bouton qui manque. On l'a pendu, le premier soir, au crochet de sa place. Le crochet numéro 8."
};
