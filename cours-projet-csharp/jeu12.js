/* Leçon 12 — « L'habit fait le dragon », épisode 12 : la transaction, le rollback, le 409, CommitAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "La dernière signature",
  decor: "habit-cheval",
  decorFin: "habit-moitie",
  avant: "Le comte sait que le dragon loue le même costume tous les dimanches, depuis douze ans. Il sait aussi, pour Tison. Et il attend.",
  debut: "Vendredi. « Thème du bal : <em>les dragons !</em> » crie le héraut. Le roi trouve que les écailles attrapent bien la lumière. Le comte blêmit. Puis il réfléchit. À minuit, tous les costumes tomberont. Tous, sauf <em>un</em>. En ville, c'est la ruée. Tison, lui, est l'arrière d'un cheval. On n'a pas retrouvé l'avant.",
  but: "Louer sans jamais se tromper : tout, ou rien du tout.",
  etapes: [
    {
      type: "toucher",
      recit: "Louer, c'est écrire deux choses : le ticket, et un dragon de moins au stock. Ourlet a fait le ticket. Il lève la patte vers le stock, et <em>clac</em> : plus de lumière dans tout le quartier.",
      demande: "On rallume. Que reste-t-il dans la Penderie ?",
      montre: ["using var tx = await _db.Database.BeginTransactionAsync();", "_db.Locations.Add(new Location { CostumeId = dragon.Id });", "await _db.SaveChangesAsync();", "throw new Exception(\"clac\");", "// dragon.StockLocation--; SaveChanges, puis CommitAsync"],
      choix: [
        { t: "1 ticket, 1 dragon au stock", non: "Un ticket fantôme : le dragon serait loué, et toujours là. C'est ce que la transaction empêche." },
        { t: "0 ticket, 1 dragon au stock", oui: true },
        { t: "0 ticket, 0 dragon au stock", non: "Personne n'a touché au stock. Il n'a pas eu le temps." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); garnir.Costumes.Add(new Costume { Nom = \"Dragon de gala\", PrixAchat = 40, PrixLocation = 5, StockLocation = 1, StockVente = 2 }); garnir.SaveChanges();", "try { await Louer(); } catch (Exception) { }", "var apres = new Maison(); Console.WriteLine($\"{apres.Locations.Count()} ticket, {apres.Costumes.Single().StockLocation} dragon au stock\");", "async Task Louer() { var _db = new Maison(); var dragon = _db.Costumes.Single();", "@", "}"] },
      indices: [
        "Le ticket est parti vers la base. Mais la transaction était ouverte.",
        "Sans la dernière ligne, elle défait <em>tout</em>.",
        "Comme si la soirée n'avait pas eu lieu."
      ],
      reussite: "Zéro ticket, un dragon. Comme si rien ne s'était passé. « Alors on recommence », dit Ourlet, avec une bougie. Dehors, M. Nankin rallume la rue. Il n'a même pas sorti d'allumettes.",
      trouve: "Une erreur avant le <em>commit</em> : tout est défait. Tout."
    },
    {
      type: "toucher", code: true,
      recit: "Il reste un dragon de gala. Il l'a vendu à Mme Cretonne, la marchande de marrons. Juste derrière elle, le roi Jabot veut le même. Il est roi. Il y a zéro au stock.",
      demande: "Quelle vérification arrête le roi ?",
      montre: ["var costume = await _db.Costumes.FindAsync(id)", "    ?? throw new KeyNotFoundException(\"Introuvable\");", "if (@)", "    throw new StockInsuffisantException(\"Plus de dragon\");", "costume.StockLocation--;"],
      choix: [
        { t: "costume.StockLocation < 0", non: "Zéro n'est pas plus petit que zéro. Le roi repart avec un dragon qui n'existe pas." },
        { t: "costume.StockLocation <= 0", oui: true },
        { t: "costume == null", non: "La ligne d'avant s'en est déjà chargée. Le dragon existe. Il est pris." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); garnir.Costumes.Add(new Costume { Nom = \"Dragon de gala\", PrixAchat = 40, PrixLocation = 5, StockLocation = 1, StockVente = 2 }); garnir.SaveChanges();", "var _db = new Maison(); int id = _db.Costumes.Single().Id;", "foreach (string qui in new[] { \"Mme Cretonne\", \"le roi\" }) try { await Prendre(); await _db.SaveChangesAsync(); Console.WriteLine(qui + \" : loué\"); } catch (StockInsuffisantException e) { Console.WriteLine(qui + \" : \" + e.Message); }", "async Task Prendre() {", "@", "}", "public class StockInsuffisantException(string m) : Exception(m);"], sortie: "Mme Cretonne : loué\nle roi : Plus de dragon" },
      indices: [
        "Quand il en reste <em>zéro</em>, c'est déjà trop tard.",
        "Plus petit que zéro, ou <em>égal</em>.",
        "<code>&lt;=</code>"
      ],
      reussite: "« Plus de dragon », dit l'écran au roi. <code>409</code>. On n'a pas l'habitude de lui dire non. Il devient très rouge, puis très intéressé. Il se rabat sur un homard.",
      trouve: "Plus de stock : le <em>service</em> refuse, avec une exception à lui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On sort le dragon, on l'emballe, on fait le nœud. « Vous n'oubliez rien ? » demande Mme Cretonne. Au stock, il y en a toujours un. La Penderie croit que le dragon dort sur son cintre.",
      demande: "Retire un exemplaire du stock de location.",
      montre: ["_db.Locations.Add(new Location {", "    ClientId = email, CostumeId = id,", "    DateDebut = DateTime.UtcNow, NbJours = 7", "});", "@", "await _db.SaveChangesAsync();"],
      reponses: ["costume.StockLocation--;", "costume.StockLocation -= 1;", "costume.StockLocation = costume.StockLocation - 1;", "--costume.StockLocation;"],
      faux: [
        { t: "costume.StockVente--;", non: "Tu viens d'en <em>vendre</em> un. Elle ne le rendra jamais." },
        { t: "costume.StockLocation = 0;", non: "Le jour où il y en aura trois, tu en perdras deux." },
        { t: "costume.StockLocation - 1;", non: "Tu as fait le calcul, et tu ne l'as écrit nulle part. Le compilateur soupire." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); garnir.Costumes.Add(new Costume { Nom = \"Dragon de gala\", PrixAchat = 40, PrixLocation = 5, StockLocation = 1, StockVente = 2 }); garnir.SaveChanges();", "var _db = new Maison(); var costume = _db.Costumes.Single(); costume.StockLocation = 3; costume.StockVente = 2; _db.SaveChanges(); int id = costume.Id; string email = \"cretonne@marrons.cf\";", "@", "var apres = new Maison(); Console.WriteLine($\"{apres.Locations.Count()} ticket, {apres.Costumes.Single().StockLocation} au stock, {apres.Costumes.Single().StockVente} à vendre\");"], sortie: "1 ticket, 2 au stock, 2 à vendre" },
      indices: [
        "Il sort de l'écurie des <em>locations</em>.",
        "« Un de moins » : deux petits signes, collés.",
        "<code>costume.Stock…--;</code>"
      ],
      reussite: "Mme Cretonne emporte son dragon sous le bras. Elle fait griller ses marrons sans feu, disent les gens. Les gens disent n'importe quoi. Les bassets, eux, la raccompagnent jusque chez elle.",
      trouve: "Deux écritures : le ticket, et le stock. Toujours ensemble."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le ticket est fait, le stock aussi. Le soir, pourtant, la Penderie a tout oublié. Les deux écritures étaient parfaites. Il manquait la dernière ligne, celle qui dit : <em>c'est fait, et pour de bon</em>.",
      demande: "Valide la transaction <code>tx</code>.",
      montre: ["using var tx = await _db.Database.BeginTransactionAsync();", "_db.Locations.Add(ticket);", "costume.StockLocation--;", "await _db.SaveChangesAsync();", "@"],
      reponses: ["await tx.CommitAsync();"],
      faux: [
        { t: "await tx.RollbackAsync();", non: "« Défais tout. » C'est justement ce qui se passe déjà quand on l'oublie." },
        { t: "await _db.CommitAsync();", non: "Ce n'est pas Faufil qui signe. C'est la transaction : <code>tx</code>." },
        { t: "tx.Commit;", non: "Tu montres le stylo. Il faut <em>signer</em> : des parenthèses." },
        { t: "await _db.SaveChangesAsync();", non: "Deux fois la même phrase, un peu plus fort. Il manque toujours la signature." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); garnir.Costumes.Add(new Costume { Nom = \"Dragon de gala\", PrixAchat = 40, PrixLocation = 5, StockLocation = 1, StockVente = 2 }); garnir.SaveChanges();", "await Louer();", "var apres = new Maison(); Console.WriteLine($\"{apres.Locations.Count()} ticket, {apres.Costumes.Single().StockLocation} au stock\");", "async Task Louer() { var _db = new Maison(); var costume = _db.Costumes.Single(); var ticket = new Location { CostumeId = costume.Id };", "@", "}"], sortie: "1 ticket, 0 au stock" },
      indices: [
        "La transaction s'appelle <code>tx</code>. C'est à elle qu'on parle.",
        "« Valider », en anglais : c'est aussi le mot de Git.",
        "<code>await tx.Com…Async();</code>"
      ],
      reussite: "Écrit, et pour de bon. Ourlet pose sa plume. « Sans la dernière signature, dit-il, <em>rien n'a eu lieu</em>. Même si l'on a payé. Même si l'on est parti avec. »"
    }
  ],
  fin: "Madame Popeline s'est arrêtée de coudre. « Même si l'on est parti avec ? » répète-t-elle. Elle a l'air de compter, tout bas, très loin en arrière. Puis elle secoue la tête, et reprend son ourlet. Vers minuit, on gratte à la porte. Quelqu'un rapporte l'avant du cheval.",
  acquis: "Tu sais écrire plusieurs choses à la fois, ou pas du tout.",
  suite: "Tison peut enfin galoper. Pas dans le même sens que l'autre moitié, mais c'est un début. Samedi, un client demande : « Et si je veux le garder <em>pour toujours</em> ? » Madame Popeline retire toutes ses épingles, l'une après l'autre."
};
