/* Leçon 11 — « Contre vents et petites marées », épisode 11 : FromSqlInterpolated, FOR UPDATE, le jeton antiforgery, un refus ne laisse rien.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Elle joue",
  decor: "marees-patte",
  decorFin: "marees-toc",
  avant: "Dix signes d'encre, le dixième jour. Personne n'a laissé Vigie dire ce qui était écrit. Et cette nuit, les lunes vertes sont tout près.",
  debut: "Mardi. C'est une patte. Elle descend du ciel, ronde, douce, et elle pousse <em>L'Insubmersible</em> d'un côté. Puis de l'autre. « Elle joue, dit Vigie. — Elle JOUE ? » hurle Pavois, la tête en bas. Les autres bateaux se ruent au Comptoir : un vent, vite, n'importe lequel !",
  but: "Louer un seul vent à la fois, même quand tout le monde crie.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On ira chercher la bouteille en SQL : tout à l'heure, il nous faudra deux mots que LINQ ne connaît pas. Mais le nom vient du client. Collé tel quel dans la phrase, il pourrait contenir un ordre.",
      demande: "Quelle méthode range le nom dans une case à part ?",
      montre: ["var vent = await _db.Vents", "    .@($\"SELECT * FROM Vents WHERE Nom = {nom}\")", "    .SingleAsync();"],
      choix: [
        { t: "FromSqlRaw", non: "« Brut » : le nom est collé dans la phrase, et la base obéit à tout ce qu'on y écrit. Là, elle cherche une colonne nommée Zéphyr." },
        { t: "Where", non: "Elle attend une condition en C#. Pas une phrase en SQL." },
        { t: "FromSqlInterpolated", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public long VentId { get; set; } }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated();", "_db.Vents.AddRange(new Vent { Nom = \"Zéphyr\", StockLocation = 1 }, new Vent { Nom = \"Bise\", StockLocation = 3 }); _db.SaveChanges(); string nom = \"Zéphyr\";", "@", "Console.WriteLine($\"{vent.Nom}, reste {vent.StockLocation}\");"], sortie: "Zéphyr, reste 1" },
      indices: [
        "Regarde le dollar : la phrase a un trou.",
        "On veut que le trou devienne une valeur, jamais du SQL.",
        "Le mot anglais ressemble à « interpolée »."
      ],
      reussite: "Le nom voyage à part, comme un colis sans ouverture. Tison court chercher la bouteille. Il court dans tous les sens, en fait. La patte aussi.",
      trouve: "<code>FromSqlInterpolated</code> : la valeur part à côté de la phrase, jamais dedans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste <em>un</em> Zéphyr. La <em>Moule</em> et le <em>Bigorneau</em> tendent la main à la même seconde. Si tous deux lisent « il en reste un », tous deux partiront avec. Que le premier ferme la porte derrière lui.",
      demande: "Pose le verrou, au bout de la phrase SQL.",
      montre: ["await using var tx = await _db.Database.BeginTransactionAsync();", "var vent = await _db.Vents.FromSqlInterpolated(", "    $\"SELECT * FROM Vents WHERE Id = {ventId} @ \").SingleAsync();"],
      reponses: ["FOR UPDATE", "for update"],
      faux: [
        { t: "FOR SHARE", non: "« Pour partager » : ils entrent tous les deux, et chacun attend que l'autre sorte. La base finit par en jeter un dehors." },
        { t: "LOCK", non: "Le mot y est, mais SQL le dit autrement : je lis <em>pour</em>…" },
        { t: "FOR ME", non: "C'est l'esprit. Ce n'est pas la langue." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public long VentId { get; set; } }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated();", "_db.Vents.Add(new Vent { Id = 1, Nom = \"Zéphyr\", StockLocation = 1 }); _db.SaveChanges();", "async Task<string> Louer(string bateau, long ventId)", "{", "    await Task.Yield(); using var _db = new RegateContext();", "    @", "    await Task.Delay(200);", "    if (vent.StockLocation <= 0) return \"trop tard\";", "    vent.StockLocation--; _db.Locations.Add(new Location { ClientId = bateau, VentId = ventId }); await _db.SaveChangesAsync(); await tx.CommitAsync(); return \"loué\";", "}", "var r = await Task.WhenAll(Louer(\"Moule\", 1), Louer(\"Bigorneau\", 1));", "Console.WriteLine($\"{r.Count(x => x == \"loué\")} loué, {r.Count(x => x == \"trop tard\")} trop tard, reste {new RegateContext().Vents.Single().StockLocation}\");"], sortie: "1 loué, 1 trop tard, reste 0" },
      indices: [
        "On lit la ligne dans une intention bien précise.",
        "Deux mots anglais : « pour », puis « mettre à jour ».",
        "Le second est aussi le nom de l'ordre SQL qui modifie une ligne."
      ],
      reussite: "La <em>Moule</em> a Zéphyr. Le <em>Bigorneau</em> a attendu, relu le stock, et trouvé zéro. Il l'a très bien pris : c'est un coquillage de peu de mots.",
      trouve: "<code>FOR UPDATE</code> : le second attend, relit, et voit la vérité."
    },
    {
      type: "toucher", code: true,
      recit: "Un parchemin arrive, signé la <em>Moule</em> : « Louez-moi dix Sirocco. » Elle est bien connectée, mais elle n'a rien écrit. Quelqu'un a préparé le formulaire ailleurs, et l'a envoyé à sa place.",
      demande: "Quelle étiquette exige un formulaire venu de chez nous ?",
      montre: ["[HttpPost, @]", "public IActionResult Louer(long id) => RedirectToAction(\"MesLocations\");"],
      choix: [
        { t: "Authorize", non: "Elle est connectée ! C'est même pour cela que le piège fonctionne." },
        { t: "ValidateAntiForgeryToken", oui: true },
        { t: "AllowAnonymous", non: "Tout le monde peut entrer ? C'était exactement le contraire." }
      ],
      preuve: { lang: "dotnet", dans: ["// Controllers/VentsController.cs", "public class VentsController : Controller {", "public IActionResult Index() => View(); public IActionResult MesLocations() => Content(\"ok\");", "@", "}", "// Views/Vents/Index.cshtml", "<form asp-action=\"Louer\" asp-route-id=\"4\" method=\"post\"><button>Louer</button></form>", "// Views/_ViewImports.cshtml", "@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllersWithViews(); var app = builder.Build(); app.MapControllerRoute(\"d\", \"{controller}/{action=Index}/{id?}\"); app.Run();", "// console", "Console.WriteLine(\"venu d'ailleurs : \" + Texte(\"POST /Vents/Louer/4\")); Frapper(\"GET /Vents\"); Console.WriteLine(\"venu de chez nous : \" + Texte(\"POST /Vents/Louer/4\"));"], sortie: "venu d'ailleurs : 400\nvenu de chez nous : → /Vents/MesLocations" },
      indices: [
        "Nos formulaires portent un jeton caché.",
        "L'étiquette vérifie ce jeton.",
        "« Contre la contrefaçon » : <code>AntiForgery</code>."
      ],
      reussite: "Pas de jeton : 400. Les dix Sirocco restent dans leur bouteille. La <em>Moule</em> soupire : elle aurait eu très chaud.",
      trouve: "Un <code>POST</code> qui change quelque chose exige son jeton."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Radoub, cramponné à son rocher, veut voir le refus de près. Le service crie, c'est bien. « Et derrière le cri, que reste-t-il ? » Il ne doit rien rester. Pas un ticket. Pas une miette.",
      demande: "Exige que la table Locations soit vide.",
      montre: ["var act = async () => await _service.LouerAsync(bateau, ventEpuise.Id);", "await act.Should().ThrowAsync<StockInsuffisantException>();", "@"],
      reponses: ["(await _db.Locations.CountAsync()).Should().Be(0);", "(await _db.Locations.AnyAsync()).Should().BeFalse();"],
      faux: [
        { t: "_db.Locations.CountAsync().Should().Be(0);", non: "Tu compares une promesse à un nombre. Attends d'abord la réponse, entre parenthèses." },
        { t: "(await _db.Locations.CountAsync()).Should().Be(1);", non: "Un ticket, pour un refus ? C'est justement lui, le fantôme." },
        { t: "(await _db.Locations.CountAsync()).Be(0);", non: "Il manque le verbe : « devrait »." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public long VentId { get; set; } }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated();", "foreach (bool bavard in new[] { false, true }) { Essai.Bavard = bavard; Console.WriteLine((bavard ? \"un service qui écrit trop tôt : \" : \"un service juste : \") + Essais.Couleur(typeof(Essai))); }", "// Essai.cs", "public class StockInsuffisantException : Exception { }", "public class LocationService(RegateContext db, bool bavard) { public async Task LouerAsync(string client, long id) { if (bavard) { db.Locations.Add(new Location { ClientId = client, VentId = id }); await db.SaveChangesAsync(); } var v = await db.Vents.SingleAsync(x => x.Id == id); if (v.StockLocation <= 0) throw new StockInsuffisantException(); } }", "public class Essai { public static bool Bavard;", "[Fact] public async Task Refus() { var _db = new RegateContext(); _db.Locations.RemoveRange(_db.Locations); var ventEpuise = new Vent { Nom = \"Zéphyr\" }; _db.Vents.Add(ventEpuise); _db.SaveChanges(); var _service = new LocationService(_db, Bavard); string bateau = \"Bigorneau\";", "@", "} }"], sortie: "un service juste : vert\nun service qui écrit trop tôt : rouge" },
      indices: [
        "Demande à la base de compter, et attends-la : <code>(await _db.Locations.…())</code>",
        "La méthode qui compte sans bloquer finit par <code>Async</code>.",
        "Puis la phrase habituelle : « devrait », « être »."
      ],
      reussite: "Zéro. Un refus, ça ne laisse pas de fantôme : ni ticket, ni stock entamé. L'aile verte se lève, tremblante, au-dessus des vagues."
    }
  ],
  fin: "La patte remonte comme elle est venue. Pavois a perdu deux drapeaux et son aplomb. Sur le rocher, Radoub est tombé à la renverse, tout raide, les deux ailes en l'air. Tison l'a redressé. Radoub a fait <em>toc</em>. « Ça ne m'intéresse pas », dit-il. <em>Fffff.</em>",
  acquis: "Tu sais servir un seul client à la fois, et refuser sans laisser de trace.",
  suite: "Mercredi, des îles qui dansent. Rondes, brunes, légères, jamais deux fois au même endroit. On jette l'ancre dans la plus grosse. Elle s'enfonce comme dans du pain, et l'île part avec nous."
};
