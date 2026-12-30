/* Leçon 18 — « L'habit fait le dragon », épisode 18 : CreateClient, la base de test, HttpStatusCode.Unauthorized, EnsureSuccessStatusCode.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "La répétition",
  decor: "habit-gateau",
  decorFin: "habit-nappe",
  avant: "Écarlate ira au bal sans costume, parmi cinq cents faux dragons. À onze heures, elle relouera « Quelqu'un », et minuit pourra sonner.",
  debut: "Jeudi. Tison est un gâteau, à trois étages. On lui a déjà pris une cerise. Aujourd'hui, on répète tout le plan, d'un bout à l'autre : la porte, les gardes, Ourlet, Faufil, l'armoire. Une maison entière, montée dans la mémoire de l'ordinateur. Rien de tout cela n'existe. Les demandes, elles, sont vraies.",
  but: "Faire jouer toute l'application ensemble, sans abîmer la vraie.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il faut quelqu'une pour frapper à la porte de la fausse maison. Pas une vraie passante : elle sortirait dans la rue, et ne trouverait rien. La <em>fabrique</em> sait en fournir une, déjà branchée.",
      demande: "D'où vient celle qui frappe ?",
      montre: ["public class Repetition : IClassFixture<WebApplicationFactory<Program>>", "{", "    private readonly HttpClient _client;", "    public Repetition(WebApplicationFactory<Program> factory)", "        => _client = @;"],
      choix: [
        { t: "new HttpClient()", non: "Celle-là part dans la rue, avec son panier. Elle cherche une vraie porte." },
        { t: "factory.CreateClient()", oui: true },
        { t: "factory", non: "Tu demandes à l'usine entière de venir frapper. Elle ne passe pas sur le trottoir." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build(); app.MapGet(\"/toc\", () => \"Qui est là ?\"); app.Run();", "public partial class Program { }", "// Essai.cs", "@", "    [Fact] public async Task Frapper() => Assert.Equal(\"Qui est là ?\", await _client.GetStringAsync(\"/toc\")); }", "// console", "Console.WriteLine(Essais.Couleur(typeof(Repetition)));"], sortie: "vert" },
      indices: [
        "La fabrique est arrivée dans le constructeur. Sers-t'en.",
        "« Crée un client. »",
        "Une méthode de <code>factory</code>, avec ses parenthèses."
      ],
      reussite: "Toc, toc. « Qui est là ? » répond la fausse porte. Le son est parfait. Tison, d'émotion, perd une deuxième cerise.",
      trouve: "<code>factory.CreateClient()</code> : de vraies demandes, sans ouvrir la maison."
    },
    {
      type: "toucher", code: true,
      recit: "Faufil a déjà la patte sur la poignée. « Je sors combien de costumes ? — Attends ! C'est <em>laquelle</em>, cette armoire ? » S'il se trompe, on répète avec les vrais tickets.",
      demande: "Quelle base donne-t-on à la répétition ?",
      montre: ["services.RemoveAll<DbContextOptions<AppDbContext>>();", "services.AddDbContext<AppDbContext>(o =>", "    o.UseSqlServer(@));"],
      choix: [
        { t: "\"Server=localhost;Database=Maison\"", non: "La vraie ! Trois répétitions, trois vrais tickets, et une vraie dame qui attend sa licorne." },
        { t: "\"Server=localhost\"", non: "Un immeuble, et pas d'armoire. Faufil attend sur le palier." },
        { t: "\"Server=localhost;Database=MaisonTest\"", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } }", "public class AppDbContext(DbContextOptions<AppDbContext> o) : DbContext(o) { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(AppDbContext _db) : ControllerBase { [Authorize] [HttpPost(\"/api/locations/{id}\")] public async Task<ActionResult> Louer(int id) { var c = await _db.Costumes.FindAsync(id); if (c is null) return NotFound(); if (c.StockLocation <= 0) return Conflict(); c.StockLocation--; _db.Locations.Add(new Location { ClientId = User.FindFirstValue(ClaimTypes.Name)!, CostumeId = id }); await _db.SaveChangesAsync(); return StatusCode(201); } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\"));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// Essai.cs", "public class Fabrique : WebApplicationFactory<Program> { protected override void ConfigureWebHost(IWebHostBuilder b) => b.ConfigureServices(services => {", "@", "}); }", "// console", "using var fabrique = new Fabrique(); using (var s = fabrique.Services.CreateScope()) { var d = s.ServiceProvider.GetRequiredService<AppDbContext>(); d.Database.EnsureCreated(); d.Costumes.Add(new Costume { Nom = \"Quelqu'un\", StockLocation = 1 }); d.SaveChanges(); }", "var client = fabrique.CreateClient(); client.DefaultRequestHeaders.Authorization = new(\"Bearer\", Jeton(\"1\", \"ecarlate@maison.cf\", \"Client\")); await client.PostAsync(\"/api/locations/1\", null);", "var o = new DbContextOptionsBuilder<AppDbContext>().UseSqlServer(\"Server=localhost;Database=Maison\").Options; using var vraie = new AppDbContext(o); vraie.Database.EnsureCreated();", "Console.WriteLine($\"tickets dans la vraie maison : {vraie.Locations.Count()}\");"], sortie: "tickets dans la vraie maison : 0" },
      indices: [
        "On répète. Il ne doit rien rester de la répétition dans la vraie maison.",
        "Il faut une armoire <em>à part</em>, qu'on videra après.",
        "Son nom dit à quoi elle sert."
      ],
      reussite: "Une armoire en papier, remise à neuf avant chaque essai. La vraie Penderie n'entend rien. Elle dort, en grinçant un peu.",
      trouve: "Les essais ont leur base à eux. Jamais la vraie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Scène un. Une inconnue frappe, et veut louer. Elle n'a pas de jeton. La fausse maison doit la renvoyer, comme la vraie, avec le bon numéro. En C#, chaque numéro a un <em>nom</em>.",
      demande: "Quel nom porte le code 401 ?",
      montre: ["var reponse = await _client.PostAsync(\"/api/locations/1\", null);", "Assert.Equal(HttpStatusCode.@, reponse.StatusCode);"],
      reponses: ["Unauthorized"],
      faux: [
        { t: "Forbidden", non: "Celui-là, c'est 403 : « je sais qui vous êtes, et c'est non ». Ici, on ne sait pas." },
        { t: "NotFound", non: "404. La porte existe, elle est même juste devant." },
        { t: "401", non: "Le numéro, tu l'as. C'est son nom qu'on demande." },
        { t: "OK", non: "On la laisserait entrer ? Le gendarme avait pourtant bien sifflé." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } }", "public class AppDbContext(DbContextOptions<AppDbContext> o) : DbContext(o) { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(AppDbContext _db) : ControllerBase { [Authorize] [HttpPost(\"/api/locations/{id}\")] public async Task<ActionResult> Louer(int id) { var c = await _db.Costumes.FindAsync(id); if (c is null) return NotFound(); if (c.StockLocation <= 0) return Conflict(); c.StockLocation--; _db.Locations.Add(new Location { ClientId = User.FindFirstValue(ClaimTypes.Name)!, CostumeId = id }); await _db.SaveChangesAsync(); return StatusCode(201); } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\"));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// Essai.cs", "public class Fabrique : WebApplicationFactory<Program> { protected override void ConfigureWebHost(IWebHostBuilder b) => b.ConfigureServices(s => { s.RemoveAll<DbContextOptions<AppDbContext>>(); s.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=MaisonTest\")); }); }", "public class Repetition(Fabrique factory) : IClassFixture<Fabrique> { readonly HttpClient _client = factory.CreateClient();", "[Fact] public async Task Louer_SansJeton_EstRefuse() {", "@", "} }", "// console", "Console.WriteLine(Essais.Couleur(typeof(Repetition)));"], sortie: "vert" },
      indices: [
        "C'est la méthode que le contrôleur appelait, le jour du gendarme.",
        "« Non autorisé », en anglais, en un mot.",
        "<code>Un…ed</code>"
      ],
      reussite: "Refusée, et c'est vert. L'inconnue de papier s'en va, son panier au bras. Tison applaudit. Il perd la troisième cerise.",
      trouve: "La sécurité se répète aussi : sans jeton, 401."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Scène deux. Onze heures. Écarlate frappe, avec son jeton, et reloue le 312. Il en reste un. Peu importe le numéro exact, du moment que c'est un <em>succès</em>. Sinon, l'essai doit s'écrouler.",
      demande: "Exige que <code>reponse</code> soit un succès.",
      montre: ["var reponse = await _client.PostAsync(\"/api/locations/312\", null);", "@"],
      reponses: ["reponse.EnsureSuccessStatusCode();", "Assert.True(reponse.IsSuccessStatusCode);"],
      faux: [
        { t: "reponse.StatusCode;", non: "Tu regardes le numéro, et tu n'en fais rien. Le compilateur te le fait remarquer." },
        { t: "EnsureSuccessStatusCode();", non: "Le succès de qui ? De la <code>reponse</code>." },
        { t: "Assert.Equal(200, reponse.StatusCode);", non: "Elle répond 201 : un ticket vient de naître. Tout succès doit convenir." },
        { t: "Assert.True(reponse);", non: "Une réponse n'est ni vraie, ni fausse. Elle <em>réussit</em>, ou non." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } }", "public class AppDbContext(DbContextOptions<AppDbContext> o) : DbContext(o) { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); }", "[ApiController] public class LocationsController(AppDbContext _db) : ControllerBase { [Authorize] [HttpPost(\"/api/locations/{id}\")] public async Task<ActionResult> Louer(int id) { var c = await _db.Costumes.FindAsync(id); if (c is null) return NotFound(); if (c.StockLocation <= 0) return Conflict(); c.StockLocation--; _db.Locations.Add(new Location { ClientId = User.FindFirstValue(ClaimTypes.Name)!, CostumeId = id }); await _db.SaveChangesAsync(); return StatusCode(201); } }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\"));", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "public partial class Program { }", "// Essai.cs", "public class Fabrique : WebApplicationFactory<Program> { protected override void ConfigureWebHost(IWebHostBuilder b) => b.ConfigureServices(s => { s.RemoveAll<DbContextOptions<AppDbContext>>(); s.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=MaisonTest\")); }); }", "public class Repetition(Fabrique factory) : IClassFixture<Fabrique> { public static int Reste; readonly HttpClient _client = factory.CreateClient();", "[Fact] public async Task OnzeHeures() { using (var s = factory.Services.CreateScope()) { var d = s.ServiceProvider.GetRequiredService<AppDbContext>(); d.Database.EnsureDeleted(); d.Database.EnsureCreated(); d.Costumes.Add(new Costume { Id = 312, Nom = \"Quelqu'un\", StockLocation = Reste }); d.SaveChanges(); }", "_client.DefaultRequestHeaders.Authorization = new(\"Bearer\", Jeton(\"1\", \"ecarlate@maison.cf\", \"Client\"));", "@", "} }", "// console", "foreach (int reste in new[] { 1, 0 }) { Repetition.Reste = reste; Console.WriteLine($\"s'il en reste {reste} : {Essais.Couleur(typeof(Repetition))}\"); }"], sortie: "s'il en reste 1 : vert\ns'il en reste 0 : rouge" },
      indices: [
        "La réponse sait le vérifier elle-même.",
        "« Assure-toi que le code est un succès », en anglais, tout collé.",
        "<code>reponse.EnsureSuccess…();</code>"
      ],
      reussite: "Onze coups de cuillère sur une casserole. Écarlate reloue. Douze coups. Les coutures tiennent ! On a tout joué, de la porte à l'armoire, et tout est vert."
    }
  ],
  fin: "On s'embrasse. On coupe le gâteau, qui proteste. Quelqu'un a déjà fait la vaisselle, et rangé les tasses par taille. « Il ne peut plus rien arriver », dit Tison. Sous la nappe, quatre oreilles dépassent. Longues. De basset. Et un peu plus loin, bien à plat sur le parquet, deux gants gris.",
  acquis: "Tu sais répéter toute une application, sans toucher à la vraie.",
  suite: "Vendredi matin, le comte de Revers fait la queue, comme tout le monde. Il a retiré son chapeau. Il a de la monnaie. Il ne vient arrêter personne. « Bonjour, dit-il. Je voudrais <em>acheter</em> un costume. »"
};
