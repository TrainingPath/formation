/* Leçon 10 — « Contre vents et petites marées », épisode 10 : l'IDOR, filtrer par propriétaire, l'essai croisé, une policy.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Dix collines d'encre",
  decor: "marees-plaine",
  decorFin: "marees-encre",
  avant: "La nuit, deux lunes vertes viennent boire la mer. Chacun, à bord, a maintenant son compte. Pavois a essayé celui de Tison.",
  debut: "Lundi. Une plaine toute blanche, plate comme la main. Neuf signes noirs, en file, hauts comme des collines : un trait court qui descend, un trait long qui remonte. Et un dixième. Il brille. Tison y pose une patte : c'est <em>mouillé</em>. « Il n'était pas là quand on a jeté l'ancre », dit la capitaine.",
  but: "Montrer à chacun ses affaires, et jamais celles du voisin.",
  etapes: [
    {
      type: "toucher",
      recit: "Pavois est connecté, avec son vrai compte. Il ouvre sa location, à l'adresse <code>/locations/41</code>. Puis il a une idée. Il change un seul chiffre. La 42, c'est celle de la <em>Moule</em>.",
      demande: "Que reçoit Pavois ?",
      montre: ["[Authorize]", "[HttpGet(\"/locations/{id}\")]", "public async Task<IActionResult> Voir(long id)", "{", "    var loc = await _db.Locations.FindAsync(id);", "    return loc is null ? NotFound() : Ok($\"{loc.Vent}, loué par la {loc.Bateau}\");", "}"],
      choix: [
        { t: "Zéphyr, loué par la Moule", oui: true },
        { t: "403 : ce n'est pas à toi", non: "Qui le lui dirait ? Cherche la ligne qui regarde <em>à qui</em> est la location. Il n'y en a pas." },
        { t: "401 : qui êtes-vous ?", non: "On sait très bien qui il est. C'est justement tout ce qu'on lui a demandé." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public string Vent { get; set; } = \"\"; public string Bateau { get; set; } = \"\"; }", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(RegateContext _db) : ControllerBase {", "[NonAction] public IActionResult Rien() => _db is null ? NotFound() : Ok();", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers(); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization(o => o.AddPolicy(\"GererCatalogue\", p => p.RequireRole(\"Vendeur\", \"Admin\")));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// console", "var d = Service<RegateContext>(); d.Database.EnsureCreated(); d.Locations.AddRange(new Location { Id = 41, ClientId = \"pavois\", Vent = \"Mistral\", Bateau = \"Insubmersible\" }, new Location { Id = 42, ClientId = \"moule\", Vent = \"Zéphyr\", Bateau = \"Moule\" }); d.SaveChanges();", "Porter(Jeton(\"pavois\", \"Pavois\")); Lire(\"GET /locations/42\");"] },
      indices: [
        "L'étiquette vérifie une chose : est-il connecté ?",
        "Ensuite, on cherche par le numéro. Seulement par le numéro.",
        "Donc n'importe quel numéro fait l'affaire."
      ],
      reussite: "Un chiffre de plus, et il lit chez le voisin. C'est la faille la plus répandue du monde, et la plus bête. Elle a un nom : IDOR. Pavois l'appelle « curiosité ».",
      trouve: "Connecté ne veut pas dire chez soi. Il faut <em>deux</em> contrôles."
    },
    {
      type: "ecrire", comme: "code",
      recit: "<code>uid</code>, c'est le numéro de celui qui demande. Il ne vient pas de l'adresse : il vient de son compte, et il ne peut pas le changer. On va donc chercher <em>cette</em> location, à condition qu'elle soit à lui.",
      demande: "Complète la condition, avec ClientId.",
      montre: ["var loc = await _db.Locations", "    .FirstOrDefaultAsync(l => l.Id == id @);"],
      reponses: ["&& l.ClientId == uid", "&& uid == l.ClientId"],
      faux: [
        { t: "|| l.ClientId == uid", non: "« Ou » : le bon numéro suffit encore. Pavois rit." },
        { t: "&& l.ClientId == id", non: "Tu compares un client à un numéro de location. Ils n'ont jamais été présentés." },
        { t: "&& uid", non: "Et quoi, avec <code>uid</code> ? Il faut le comparer à quelqu'un." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public string Vent { get; set; } = \"\"; public string Bateau { get; set; } = \"\"; }", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(RegateContext _db) : ControllerBase {", "[NonAction] public IActionResult Rien() => _db is null ? NotFound() : Ok();", "[Authorize] [HttpGet(\"/locations/{id}\")] public async Task<IActionResult> Voir(long id)", "{", "var uid = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue(\"sub\");", "@", "return loc is null ? NotFound() : Ok(loc.Vent);", "} }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers(); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization(o => o.AddPolicy(\"GererCatalogue\", p => p.RequireRole(\"Vendeur\", \"Admin\")));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// console", "var d = Service<RegateContext>(); d.Database.EnsureCreated(); d.Locations.AddRange(new Location { Id = 41, ClientId = \"pavois\", Vent = \"Mistral\", Bateau = \"Insubmersible\" }, new Location { Id = 42, ClientId = \"moule\", Vent = \"Zéphyr\", Bateau = \"Moule\" }); d.SaveChanges();", "Porter(Jeton(\"pavois\", \"Pavois\")); Lire(\"GET /locations/42\", \"GET /locations/41\"); Porter(Jeton(\"moule\", \"Moule\")); Lire(\"GET /locations/42\");"], sortie: "404\nMistral\nZéphyr" },
      indices: [
        "Les deux conditions doivent être vraies ensemble.",
        "« Et », en C#, s'écrit avec deux signes.",
        "Le client <em>de</em> la location, c'est <code>l.ClientId</code>."
      ],
      reussite: "Pavois demande la 42 : 404. Pas « interdit » : <em>introuvable</em>. Il ne saura même pas qu'elle existe. Il recompte ses doigts, au cas où.",
      trouve: "On cherche par le numéro <em>et</em> par le propriétaire. Sinon, 404."
    },
    {
      type: "toucher", code: true,
      recit: "Maître Radoub se tient au pied de la dixième colline. Il a une tache noire sur la patte. « Tout marche ! » lui dit-on. « Ça ne m'intéresse pas. » Ce qu'il veut voir, c'est la porte <em>refuser</em>.",
      demande: "Pavois doit demander laquelle, dans l'essai ?",
      montre: ["var client = ConnecterEnTantQue(pavois);", "var r = await client.GetAsync($\"/locations/{@.Id}\");", "r.StatusCode.Should().BeOneOf(HttpStatusCode.NotFound, HttpStatusCode.Forbidden);"],
      choix: [
        { t: "locationDePavois", non: "Celle-là est à lui : elle s'ouvre, et l'essai est rouge. Il attendait un refus." },
        { t: "locationDeLaMoule", oui: true },
        { t: "pavois", non: "Pavois n'est pas une location. Il en est surpris, mais c'est comme ça." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public string Vent { get; set; } = \"\"; public string Bateau { get; set; } = \"\"; }", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(RegateContext _db) : ControllerBase {", "[NonAction] public IActionResult Rien() => _db is null ? NotFound() : Ok();", "[Authorize] [HttpGet(\"/locations/{id}\")] public async Task<IActionResult> Voir(long id) { var uid = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue(\"sub\"); var loc = await _db.Locations.FirstOrDefaultAsync(l => l.Id == id && l.ClientId == uid); return loc is null ? NotFound() : Ok(loc.Vent); } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers(); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization(o => o.AddPolicy(\"GererCatalogue\", p => p.RequireRole(\"Vendeur\", \"Admin\")));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// Essai.cs", "public record Compte(string Id);", "public class Essai(WebApplicationFactory<Program> usine) : IClassFixture<WebApplicationFactory<Program>>", "{", "    Compte pavois = new(\"pavois\"); Location locationDePavois = new() { Id = 41 }, locationDeLaMoule = new() { Id = 42 };", "    HttpClient ConnecterEnTantQue(Compte c) { var h = usine.CreateClient(); h.DefaultRequestHeaders.Authorization = new(\"Bearer\", Jeton(c.Id, c.Id)); return h; }", "    [Fact] public async Task Chez_le_voisin() { using (var s = usine.Services.CreateScope()) { var d = s.ServiceProvider.GetRequiredService<RegateContext>(); d.Database.EnsureDeleted(); d.Database.EnsureCreated(); d.Locations.AddRange(new Location { Id = 41, ClientId = \"pavois\" }, new Location { Id = 42, ClientId = \"moule\" }); d.SaveChanges(); }", "@", "} }", "// console", "Console.WriteLine(Essais.Couleur(typeof(Essai)));"], sortie: "vert" },
      indices: [
        "A essaie d'ouvrir la porte de B.",
        "On doit être refusé. Sur quoi peut-on l'être ?",
        "Sur ce qui est à quelqu'un d'autre."
      ],
      reussite: "Vert, parce que c'est fermé. À chaque changement, quelqu'un essaiera la poignée du voisin. Le jour où elle cède, l'aile rouge se lève.",
      trouve: "L'essai croisé : A tente la chose de B, et doit échouer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière porte : ajouter un vent au catalogue. Seuls les vendeurs en ont le droit. La règle est déjà écrite, une fois pour toutes, sous un nom : <code>GererCatalogue</code>. Il n'y a plus qu'à la poser sur l'action.",
      demande: "Pose cette règle, au-dessus de la méthode.",
      montre: ["@", "[HttpPost(\"/vents\")]", "public IActionResult Creer() => StatusCode(201);"],
      reponses: ["[Authorize(Policy = \"GererCatalogue\")]", "[Authorize(\"GererCatalogue\")]"],
      faux: [
        { t: "[Authorize]", non: "Il suffit d'être connecté. Pavois vient d'ajouter un vent nommé Pavois." },
        { t: "[Authorize(Roles = \"GererCatalogue\")]", non: "Personne n'a ce <em>rôle</em> : même les vendeurs restent dehors. C'est le nom d'une règle." },
        { t: "[Policy(\"GererCatalogue\")]", non: "L'étiquette s'appelle comme d'habitude. La règle se glisse dedans." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Location { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public string Vent { get; set; } = \"\"; public string Bateau { get; set; } = \"\"; }", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(RegateContext _db) : ControllerBase {", "[NonAction] public IActionResult Rien() => _db is null ? NotFound() : Ok();", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers(); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization(o => o.AddPolicy(\"GererCatalogue\", p => p.RequireRole(\"Vendeur\", \"Admin\")));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// console", "Porter(Jeton(\"pavois\", \"Pavois\", \"Client\")); Lire(\"POST /vents {}\"); Porter(Jeton(\"tison\", \"Tison\", \"Vendeur\")); Lire(\"POST /vents {}\");"], sortie: "403\n201" },
      indices: [
        "L'étiquette, c'est <code>Authorize</code>, entre crochets.",
        "Entre parenthèses, on précise ce qu'on applique : une politique, en anglais.",
        "<code>[Authorize(Policy = \"…\")]</code>"
      ],
      reussite: "Pavois : 403. Tison, vendeur assermenté : 201. La règle vit à un seul endroit. Le jour où l'on embauche un singe, on ne change qu'une ligne."
    }
  ],
  fin: "Vigie a grimpé sur le dixième signe. « Il y a des mots ! Énormes ! Il y a écrit… — Descends, tu es toute noire. — Mais il y a écrit… — Bernique ! À table. » Elle descend. Elle dit seulement : « Dix signes. Et on est le dix. » <em>Fffff.</em>",
  acquis: "Tu sais vérifier qui l'on est, et à qui est la chose.",
  suite: "Mardi, trois heures du matin. Les deux lunes sont revenues, très près. Il n'y a plus un bruit. Puis quelque chose descend du ciel, lentement, sans un son. C'est rond. C'est doux. C'est grand comme la baie."
};
