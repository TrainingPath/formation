/* Leçon 6 — « L'habit fait le dragon », épisode 6 : AddScoped, ??, ?? throw, une règle dans le service.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Pas un de plus",
  decor: "habit-mariee",
  decorFin: "habit-neige",
  avant: "Une habituée loue chaque dimanche, depuis douze ans, quand la maison est fermée. Et Tison, au comptoir, dit oui à tout le monde.",
  debut: "Samedi. Tison est une mariée. Le voile cache les cornes. Pas la queue. Le bal approche, et la file fait le tour de la fontaine. « On peut le garder dix jours ? — Oui ! — On peut en louer la moitié ? — Oui ! » Ourlet, lui, est devenu une boule. « Qui <em>décide</em>, ici ? » dit la boule.",
  but: "Donner les décisions au service, et le présenter à l'application.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tout le règlement d'Ourlet tient dans une belle classe. Tison l'appelle. « <em>Unable to resolve service</em> », répond l'application. En clair : connais pas. On l'a écrit. On ne l'a pas <em>présenté</em>.",
      demande: "Quelle ligne fait les présentations ?",
      montre: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "@", "var app = builder.Build();"],
      choix: [
        { t: "var ourlet = new CatalogueService();", non: "Tu le fabriques toi-même, sans rien lui donner. Il refuse de naître les pattes vides." },
        { t: "builder.Services.AddDbContext<CatalogueService>();", non: "Ça, c'est pour présenter une armoire. Il le prendrait très mal." },
        { t: "builder.Services.AddScoped<CatalogueService>();", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "public class CatalogueService(IConfiguration c) { public string Jours() => \"sept jours, pas un de plus\"; }", "[ApiController] public class ComptoirController(CatalogueService ourlet) : ControllerBase { [HttpGet(\"/combien\")] public string Combien() => ourlet.Jours(); }", "@", "app.MapControllers();", "app.Run();", "// console", "Visiter(\"GET /combien\");"], sortie: "sept jours, pas un de plus" },
      indices: [
        "On ne le fabrique pas. On le <em>déclare</em>, et l'application le fournira.",
        "Le grand carnet d'adresses s'appelle <code>builder.Services</code>.",
        "Un exemplaire par demande : <em>Scoped</em>."
      ],
      reussite: "« Enchanté », dit Ourlet, sans se dérouler. Désormais, tout contrôleur qui le demande le reçoit. Un tout neuf à chaque client. C'est lui qui a insisté pour « neuf ».",
      trouve: "<code>AddScoped&lt;X&gt;()</code> : on le déclare une fois, il est fourni partout."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un petit garçon demande la licorne. Faufil plonge dans la Penderie. On l'entend loin, puis plus loin. Il remonte avec de la poussière, et rien d'autre. Rien, en C#, ça se dit <code>null</code>.",
      demande: "Que lit le petit garçon ?",
      montre: ["string? trouve = null;   // Faufil revient bredouille", "Console.WriteLine(trouve ?? \"pas de licorne\");"],
      reponses: ["pas de licorne"],
      faux: [
        { t: "null", non: "« Rien », justement. Et quand il n'y a rien, on lit ce qui est écrit après les deux <code>?</code>." },
        { t: "trouve", non: "C'est le nom de la boîte. Elle est vide." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "@"] },
      indices: [
        "Les deux points d'interrogation se lisent « sinon ».",
        "Ce qu'on a trouvé, <em>sinon</em>…",
        "On n'a rien trouvé."
      ],
      reussite: "Pas de licorne. C'est honnête, mais c'est triste. Le petit garçon regarde Ourlet. Ourlet regarde ailleurs. Il se déroule un tout petit peu.",
      trouve: "<code>a ?? b</code> : a, sinon b."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Rien, c'est embêtant : Tison range ce rien dans un sac, fait payer quatre écus, et souhaite une bonne soirée. Si le costume n'existe pas, il faut tirer la sonnette d'alarme, et tout de suite.",
      demande: "« Sinon, lance l'alarme » : complète.",
      montre: ["public async Task<Costume> ParIdAsync(int id) =>", "    await _db.Costumes.FindAsync(id)", "        @ new KeyNotFoundException(\"Costume introuvable\");"],
      reponses: ["?? throw"],
      faux: [
        { t: "?? return", non: "On ne <em>rend</em> pas une alarme au client, dans un joli sac. On la lance." },
        { t: "|| throw", non: "« Ou bien », c'est pour le vrai et le faux. Ici, on dit « sinon »." },
        { t: "throw", non: "Là, elle sonne à tous les coups. Il manque « sinon »." },
        { t: "??", non: "Sinon… une alarme, posée sur le comptoir. Personne n'a tiré sur la corde." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modeles.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class AppDbContext : DbContext { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); }", "public class CatalogueService(AppDbContext _db) {", "@", "}", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddScoped<CatalogueService>();", "// console", "void Garnir() { var d = Service<AppDbContext>(); d.Database.EnsureCreated(); d.Costumes.AddRange(new Costume { Nom = \"Loup\", PrixAchat = 40, PrixLocation = 4, StockLocation = 2 }, new Costume { Nom = \"Licorne\", PrixAchat = 60, PrixLocation = 5, StockLocation = 1 }, new Costume { Nom = \"Autruche\", PrixAchat = 30, PrixLocation = 3, StockVente = 5 }); d.SaveChanges(); Ordres.Clear(); }", "Garnir();", "var ourlet = Service<CatalogueService>();", "Console.WriteLine((await ourlet.ParIdAsync(1)).Nom);", "try { await ourlet.ParIdAsync(99); } catch (KeyNotFoundException e) { Console.WriteLine(e.Message); }"], sortie: "Loup\nCostume introuvable" },
      indices: [
        "Le « sinon » de tout à l'heure, puis un verbe.",
        "« Lancer », en anglais.",
        "<code>?? th…</code>"
      ],
      reussite: "Le loup sort. Le numéro 99 fait sonner toutes les cloches de la maison. Le notaire, qui passait, crie « À l'abordage ! ». C'est un réflexe, maintenant.",
      trouve: "<code>?? throw …</code> : trouvé, ou l'alarme. Jamais un sac vide."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Madame Popeline sort de l'atelier, les bras chargés de blanc : trois licornes ! Elle les a cousues dans la nuit, pour le petit garçon. Il faut les ajouter au stock. Ourlet s'en charge.",
      demande: "Ajoute <code>quantite</code> au stock de location de <code>costume</code>.",
      montre: ["public async Task AjouterAsync(int id, int quantite)", "{", "    var costume = await ParIdAsync(id);", "    @", "    await _db.SaveChangesAsync();", "}"],
      reponses: ["costume.StockLocation += quantite;", "costume.StockLocation = costume.StockLocation + quantite;"],
      faux: [
        { t: "costume.StockLocation = quantite;", non: "Il en restait une, au fond. Tu viens de l'oublier." },
        { t: "costume.StockVente += quantite;", non: "Celles-là se vendent, et ne reviennent jamais. Le petit garçon n'a que quatre écus." },
        { t: "StockLocation += quantite;", non: "Le stock de quoi ? Du costume : dis-le d'abord." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modeles.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class AppDbContext : DbContext { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); }", "public class CatalogueService(AppDbContext _db) { async Task<Costume> ParIdAsync(int id) => await _db.Costumes.FindAsync(id) ?? throw new KeyNotFoundException();", "@", "}", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddScoped<CatalogueService>();", "// console", "void Garnir() { var d = Service<AppDbContext>(); d.Database.EnsureCreated(); d.Costumes.AddRange(new Costume { Nom = \"Loup\", PrixAchat = 40, PrixLocation = 4, StockLocation = 2 }, new Costume { Nom = \"Licorne\", PrixAchat = 60, PrixLocation = 5, StockLocation = 1 }, new Costume { Nom = \"Autruche\", PrixAchat = 30, PrixLocation = 3, StockVente = 5 }); d.SaveChanges(); Ordres.Clear(); }", "Garnir();", "await Service<CatalogueService>().AjouterAsync(2, 3);", "Console.WriteLine($\"licornes : {(await Service<AppDbContext>().Costumes.FindAsync(2))!.StockLocation}\");"], sortie: "licornes : 4" },
      indices: [
        "Le costume, un point, puis <em>quel</em> stock ?",
        "« Ajoute à ce qu'il y a déjà » : un signe plus, collé à un signe égal.",
        "<code>costume.Stock… += …;</code>"
      ],
      reussite: "Quatre licornes. Le petit garçon repart au galop. Il a déjà dépassé la fontaine quand on s'aperçoit qu'il a laissé ses chaussures. Une licorne n'en porte pas."
    }
  ],
  fin: "Le règlement est au mur. <em>Sept jours, pas un de plus. Au septième minuit, les coutures lâchent.</em> « Et si l'on en a encore besoin ? demande Tison. — On revient, et on reloue. » Dans la file, l'institutrice glisse sur la neige. Quelqu'un la relève, et lui réchauffe les mains. Les deux bassets s'asseyent. Devant elles <em>deux</em>.",
  acquis: "Tu sais où vivent les règles d'une application, et comment les fournir.",
  suite: "Le comte a vu la file. « Je ne me déplacerai plus, dit-il. Ouvrez-moi une porte dans ce mur. Que je puisse interroger votre armoire depuis mon bureau. Et qu'elle me dise <em>tout</em>. »"
};
