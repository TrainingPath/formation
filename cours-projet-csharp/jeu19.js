/* Leçon 19 — « L'habit fait le dragon », épisode 19 : les logs structurés, HasIndex, une variable d'environnement pour le secret.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Vendu",
  decor: "habit-facteur",
  decorFin: "habit-banc",
  avant: "Dimanche, à onze heures, Écarlate doit relouer « Quelqu'un ». Le comte de Revers a tout entendu. Et il fait la queue, avec de la monnaie.",
  debut: "Vendredi. Tison est un facteur. M. Galon lui a prêté sa casquette, et le regarde trier de travers. La file est longue, le comte est tout au bout. On a donc le temps d'ouvrir un journal : chaque geste de la maison y laissera une ligne. On le lira ce soir. Un journal dit ce qui s'est passé. C'est son défaut.",
  but: "Tenir le journal de la maison, et mettre ses secrets à l'abri.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Ce soir, on voudra pouvoir demander : « tout ce qui est arrivé au costume 7 ». Pas au 17, ni au 70, ni mardi 7. Pour cela, le numéro doit garder sa case à lui.",
      demande: "Quelle ligne laisse au numéro sa propre case ?",
      montre: ["int id = 7;", "@"],
      choix: [
        { t: "_logger.LogInformation($\"Location du costume {id}\");", non: "Pour l'œil, c'est pareil. Mais le <code>$</code> a déjà tout collé : le journal ne voit qu'une phrase." },
        { t: "_logger.LogInformation(\"Location du costume {Id}\", id);", oui: true },
        { t: "_logger.LogInformation(\"Location du costume \" + id);", non: "Collé avec un <code>+</code>. Cherche 7, et tu trouveras aussi le 17." }
      ],
      preuve: { lang: "dotnet", dans: ["// Carnet.cs", "public class Carnet : ILogger { public static bool Bavard; public static readonly List<IReadOnlyList<KeyValuePair<string, object?>>> Lignes = new(); public static ILogger Ouvrir() => new Carnet(); public IDisposable? BeginScope<T>(T s) where T : notnull => null; public bool IsEnabled(LogLevel n) => true;", "public void Log<T>(LogLevel n, EventId e, T etat, Exception? x, Func<T, Exception?, string> dire) { if (etat is IReadOnlyList<KeyValuePair<string, object?>> cases) Lignes.Add(cases); if (Bavard) Console.WriteLine((n == LogLevel.Information ? \"info\" : \"attention\") + \" : \" + dire(etat, x)); } }", "// console", "var _logger = Carnet.Ouvrir();", "@", "Console.WriteLine(\"lignes dont la case Id vaut 7 : \" + Carnet.Lignes.Count(l => l.Any(c => c.Key == \"Id\" && Equals(c.Value, 7))));"], sortie: "lignes dont la case Id vaut 7 : 1" },
      indices: [
        "Une phrase à trou, et le numéro donné <em>à part</em>.",
        "Pas de colle : ni <code>+</code>, ni <code>$</code>.",
        "La virgule sépare la phrase de ce qui la remplit."
      ],
      reussite: "Une phrase, et une case étiquetée <code>Id</code>. M. Galon approuve : « Une adresse, ça ne se met pas dans la lettre. Ça se met sur l'enveloppe. »",
      trouve: "<code>\"… {Id}\", id</code> : dans le journal, chaque valeur garde sa case."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On cherche un costume par son nom mille fois par heure. Et mille fois par heure, la Penderie se relit tout entière, du premier cintre au dernier. Elle a des courbatures.",
      demande: "Donne-lui un index sur le nom.",
      montre: ["protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "    modelBuilder.Entity<Costume>().@(c => c.Nom);", "}"],
      reponses: ["HasIndex"],
      faux: [
        { t: "HasKey", non: "Une clé ? Alors deux loups ne pourraient plus porter le même nom. L'un des deux a déjà commencé à grogner." },
        { t: "Index", non: "Presque. EF Core dit « <em>a</em> un index », en anglais." },
        { t: "OrderBy", non: "Ranger, c'est pour une réponse. Ici, on installe un répertoire, une fois pour toutes." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\");", "@", "}", "// Program.cs", "var _db = new Maison(); _db.Database.EnsureCreated(); _db.Costumes.AddRange(new Costume { Nom = \"Loup\" }, new Costume { Nom = \"Loup\" }); _db.SaveChanges(); _db.Database.OpenConnection();", "using var plan = _db.Database.GetDbConnection().CreateCommand(); plan.CommandText = \"EXPLAIN QUERY PLAN SELECT * FROM Costumes WHERE Nom = 'Loup'\"; using var l = plan.ExecuteReader(); l.Read();", "Console.WriteLine(l.GetString(3).StartsWith(\"SEARCH\") ? \"elle va droit aux deux loups\" : \"elle relit tout\");"], sortie: "elle va droit aux deux loups" },
      indices: [
        "C'est comme l'index d'un livre : on va droit à la page.",
        "« A un index », en anglais, en un seul mot.",
        "<code>Has…</code>"
      ],
      reussite: "Elle va droit au loup, à présent. Aux deux loups. Pour fêter cela, elle ne grince presque plus. On ne savait pas qu'elle pouvait s'arrêter.",
      trouve: "<code>HasIndex</code> : droit au but, sur ce que l'on cherche souvent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'adresse de l'armoire, avec son mot de passe, traîne dans <code>appsettings.json</code>. Or tous les vendeurs peuvent le lire. Tous. Le serveur la soufflera lui-même : même chemin, mais les deux points s'écrivent avec deux tirets bas.",
      demande: "Quelle variable remplace ConnectionStrings:Default ?",
      montre: ["// appsettings.json", "{ \"ConnectionStrings\": { \"Default\": \"demander au serveur\" } }", "// env @=Server=coffre;Password=****"],
      reponses: ["ConnectionStrings__Default"],
      faux: [
        { t: "ConnectionStrings_Default", non: "Un seul tiret, c'est un nom comme un autre. Il en faut deux pour faire « : »." },
        { t: "ConnectionStrings:Default", non: "Le terminal n'accepte pas de « : » dans un nom de variable. C'est justement pour cela qu'on l'écrit autrement." },
        { t: "Default", non: "Default de quoi ? Il manque le chemin." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "// app", "app.MapGet(\"/\", (IConfiguration c) => c.GetConnectionString(\"Default\")!.Split(';')[0]);", "// console", "Visiter(\"GET /\");"], sortie: "Server=coffre" },
      indices: [
        "Le chemin a deux morceaux : la section, puis le nom.",
        "Entre les deux : tiret bas, tiret bas.",
        "<code>ConnectionStrings__…</code>"
      ],
      reussite: "Dans le fichier, il n'y a plus rien à voler. Il n'y a plus que « demander au serveur ». Tison demande au serveur. Le serveur ne répond pas à Tison.",
      trouve: "Un secret vit sur le serveur, jamais dans un fichier partagé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le comte arrive au comptoir. Il désigne quelque chose sur une liste, il paie, il salue. Tison tamponne sans lire : aujourd'hui, il tamponne tout. La maison, elle, doit prendre note.",
      demande: "Écris au journal <em>Achat du costume {Id}</em>, avec le numéro <code>id</code>.",
      montre: ["public void Acheter(int id)", "{", "    @", "}"],
      reponses: ["_logger.LogInformation(\"Achat du costume {Id}\", id);"],
      faux: [
        { t: "_logger.LogInformation(\"Achat du costume {Id}\");", non: "La phrase a un trou, et tu n'as rien mis dedans." },
        { t: "_logger.LogInformation(\"Achat du costume {Id}\", Id);", non: "Dans la phrase, c'est le nom de la case. Après la virgule, c'est la valeur : <code>id</code>, en petit." },
        { t: "_logger.LogInformation($\"Achat du costume {id}\");", marche: true, non: "On lirait bien la phrase. Mais le <code>$</code> a tout collé : le numéro n'a plus sa case." },
        { t: "Console.WriteLine(\"Achat du costume {Id}\", id);", non: "Tu parles tout seul dans la boutique. Le journal, c'est <code>_logger</code>." }
      ],
      preuve: { lang: "dotnet", affiche: true, dans: ["// Carnet.cs", "public class Carnet : ILogger { public static bool Bavard; public static readonly List<IReadOnlyList<KeyValuePair<string, object?>>> Lignes = new(); public static ILogger Ouvrir() => new Carnet(); public IDisposable? BeginScope<T>(T s) where T : notnull => null; public bool IsEnabled(LogLevel n) => true;", "public void Log<T>(LogLevel n, EventId e, T etat, Exception? x, Func<T, Exception?, string> dire) { if (etat is IReadOnlyList<KeyValuePair<string, object?>> cases) Lignes.Add(cases); if (Bavard) Console.WriteLine((n == LogLevel.Information ? \"info\" : \"attention\") + \" : \" + dire(etat, x)); } }", "// Achats.cs", "public class AchatService(ILogger _logger) {", "    public void Ajuster(int id, int vente, string qui) => _logger.LogInformation(\"Stock du costume {Id} : {Vente} à vendre, par {Qui}\", id, vente, qui);", "@", "}", "// console", "Carnet.Bavard = true; var ourlet = new AchatService(Carnet.Ouvrir());", "ourlet.Ajuster(312, 1, \"revers\"); ourlet.Acheter(312);"], sortie: "info : Stock du costume 312 : 1 à vendre, par revers\ninfo : Achat du costume 312" },
      indices: [
        "Le journal s'appelle <code>_logger</code>. C'est une information.",
        "D'abord la phrase, avec sa case entre accolades. Ensuite, la valeur.",
        "<code>_logger.Log…(\"Achat du costume {Id}\", …);</code>"
      ],
      reussite: "Le soir, on lit. <em>Costume 312 : un à vendre, par revers.</em> Vendeur d'honneur, il en avait le droit. Et juste en dessous : <em>Achat du costume 312.</em> La casquette tombe par terre."
    }
  ],
  fin: "Le 312, c'est « Quelqu'un ». Payé, signé, <em>validé</em>. Quand Écarlate le rendra, dimanche, il sera au comte, pour toujours. À onze heures, il n'y aura rien sur le cintre. Dehors, il se remet à neiger. Quelqu'un rentre le banc de la boutique, pour qu'il ne prenne pas froid. Elle ne sait pas encore.",
  acquis: "Tu sais tenir un journal, accélérer une recherche, et cacher un secret.",
  suite: "Samedi, veille du bal. Tison est un cadeau, avec un nœud, et personne n'a le cœur à l'ouvrir. Tout au fond de la Penderie, derrière le dernier cintre, Faufil a trouvé autre chose. Une page très vieille. À moitié brûlée."
};
