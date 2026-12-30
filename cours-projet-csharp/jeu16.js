/* Leçon 16 — « L'habit fait le dragon », épisode 16 : protéger une page ou tout un dossier, OnPostPromouvoirAsync, RequireRole.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Écarlate",
  decor: "habit-champignon",
  decorFin: "habit-ecarlate",
  avant: "« Quelqu'un » est un costume. Une habituée le porte depuis douze ans, et cherche à passer la porte.",
  debut: "Mardi. Un costume ne trompe que ceux qui ne savent pas. Maintenant, on <em>sait</em>. Elle est rouge, elle est immense, elle tient dans la boutique en rentrant le ventre. Sur sa tête, un petit chapeau gris. « Écarlate, dit-elle. Enchantée. » Tison est un champignon. Il soulève son chapeau, et ses deux cornes avec. « Moi aussi. »",
  but: "Donner un espace à chacun, et fermer celui des tickets.",
  etapes: [
    {
      type: "toucher",
      recit: "Douze ans, cela fait six cent vingt-huit tickets, pour le même costume. Ils sont dans l'espace de l'administrateur. Tison y a ajouté une page, hier soir, en courant. Le comte tape son adresse : <code>/Admin/Tickets</code>.",
      demande: "Que voit-il ?",
      montre: ["// Pages/Admin/Index.cshtml.cs", "[Authorize(Roles = Roles.Administrateur)]", "public class IndexModel : PageModel { }", "// Pages/Admin/Tickets.cshtml.cs", "public class TicketsModel : PageModel { }"],
      choix: [
        { t: "« 403 » : il n'est pas administrateur", non: "C'est ce que répond la page <em>Index</em>. Regarde au-dessus de l'autre." },
        { t: "« 401 » : il n'a pas montré son jeton", non: "Il l'a montré, et on ne le lui a même pas demandé." },
        { t: "Tous les tickets", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Roles.cs", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "@", "// Pages/Admin/Index.cshtml", "@page", "@model IndexModel", "<p>Le grand bureau</p>", "// Pages/Admin/Tickets.cshtml", "@page", "@model TicketsModel", "<p>Tous les tickets</p>", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddRazorPages();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapRazorPages(); app.Run();", "// console", "Porter(Jeton(\"1\", \"revers@chasse.cf\", \"Client\")); Lire(\"GET /Admin/Tickets\");"] },
      indices: [
        "Deux pages dans le même dossier. Compare ce qu'il y a au-dessus de chacune.",
        "L'une a une étiquette. L'autre a été ajoutée hier, en courant.",
        "Une étiquette ne protège que la page sur laquelle elle est collée."
      ],
      reussite: "Il n'a le temps d'en lire qu'un, mais c'est le bon. <em>N° 312. Tous les dimanches.</em> Il s'éloigne sur la pointe des pieds, comme on s'éloigne d'un piège qu'on vient de poser.",
      trouve: "Protéger les pages une par une, c'est en oublier une."
    },
    {
      type: "toucher", code: true,
      recit: "On ne court plus après les pages. On ferme le <em>dossier</em>, avec tout ce qu'il contient, et tout ce que Tison y mettra encore en courant.",
      demande: "Quelle ligne ferme tout l'espace admin, sauf à l'administrateur ?",
      montre: ["builder.Services.AddRazorPages(o =>", "{", "    @", "});"],
      choix: [
        { t: "o.Conventions.AuthorizeFolder(\"/Admin\");", non: "Elle demande seulement d'être connecté. Le comte l'est. Il entre en saluant." },
        { t: "o.Conventions.AuthorizeFolder(\"/Admin\", \"PolitiqueAdmin\");", oui: true },
        { t: "o.Conventions.AuthorizeFolder(\"/Client\", \"PolitiqueAdmin\");", non: "Tu as fermé l'espace des clients. L'autre bâille toujours." }
      ],
      preuve: { lang: "dotnet", dans: ["// Roles.cs", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// Pages/Admin/Tickets.cshtml", "@page", "<p>tous les tickets</p>", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddAuthorization(o => o.AddPolicy(\"PolitiqueAdmin\", p => p.RequireRole(Roles.Administrateur)));", "@", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapRazorPages(); app.Run();", "// console", "foreach (string badge in new[] { \"Client\", \"Administrateur\" }) { Porter(Jeton(\"1\", \"x\", badge)); Console.WriteLine(badge + \" : \" + Texte(\"GET /Admin/Tickets\")); }"], sortie: "Client : 403\nAdministrateur : tous les tickets" },
      indices: [
        "Quel dossier ? Celui des tickets.",
        "Et pour qui ? Être connecté ne suffit pas : il faut une <em>politique</em>.",
        "Le dossier d'abord, la politique ensuite."
      ],
      reussite: "Clac. Tout le dossier, d'un coup. Tison essaie d'y ajouter une page en courant, pour voir. Elle est fermée avant même d'être finie.",
      trouve: "<code>AuthorizeFolder(dossier, politique)</code> : tout, et même ce qui viendra."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un tambour. Le roi veut que son Grand Veneur puisse « donner un coup de main ». Il sera vendeur d'honneur, par décret. Le bouton est dessiné : <code>asp-page-handler=\"Promouvoir\"</code>. Il lui manque sa méthode.",
      demande: "Comment s'appelle la méthode que ce bouton réveille ?",
      montre: ["public async Task<IActionResult> @(string id)", "{", "    var user = await _userManager.FindByIdAsync(id);", "    if (user is not null)", "        await _userManager.AddToRoleAsync(user, Roles.Vendeur);", "    return RedirectToPage();", "}"],
      reponses: ["OnPostPromouvoirAsync", "OnPostPromouvoir"],
      faux: [
        { t: "PromouvoirAsync", non: "Elle existe, mais personne ne l'appelle. Il manque « quand on envoie », devant." },
        { t: "OnGetPromouvoirAsync", non: "Un bouton de formulaire <em>envoie</em>. Il ne visite pas." },
        { t: "OnPostAsync", marche: true, non: "C'est celle du bouton sans nom. Elle ferait l'affaire, faute de mieux. Au deuxième bouton, tout se mélange : donne-lui la sienne." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : IdentityDbContext<IdentityUser> { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddIdentityCore<IdentityUser>(o => o.Password.RequiredLength = 8).AddRoles<IdentityRole>().AddEntityFrameworkStores<AppDbContext>();", "// Pages/Comptes.cshtml", "@page", "@model ComptesModel", "<form method=\"post\" asp-page-handler=\"Promouvoir\" asp-route-id=\"@ComptesModel.Id\"><button>Promouvoir</button></form>", "// Pages/Comptes.cshtml.cs", "public class ComptesModel(UserManager<IdentityUser> _userManager) : PageModel { public static string Id = \"\";", "@", "}", "// console", "await Preparer(); var m = Service<UserManager<IdentityUser>>(); var revers = await Inscrire(m, \"revers@chasse.cf\"); ComptesModel.Id = revers.Id;", "Frapper(\"GET /Comptes\", \"POST /Comptes?handler=Promouvoir&id=\" + revers.Id);", "Console.WriteLine(string.Join(\", \", await m.GetRolesAsync(revers)));", "async Task Preparer() { Service<AppDbContext>().Database.EnsureCreated(); var m = Service<RoleManager<IdentityRole>>(); foreach (var r in new[] { Roles.Client, Roles.Vendeur, Roles.Administrateur }) await m.CreateAsync(new IdentityRole(r)); }", "async Task<IdentityUser> Inscrire(UserManager<IdentityUser> m, string adresse) { var u = new IdentityUser { UserName = adresse, Email = adresse }; await m.CreateAsync(u, \"Marelle-1900\"); return u; }"], sortie: "Vendeur" },
      indices: [
        "Le même début que l'autre jour, mais pour un envoi.",
        "« Quand on envoie », puis le nom du bouton, puis <code>Async</code>.",
        "<code>OnPost…Async</code>"
      ],
      reussite: "Un décret est un décret. Le comte range son badge <em>Vendeur</em> dans sa poche, à côté de l'autre. Il a maintenant le droit de toucher aux stocks. Personne n'y pense.",
      trouve: "<code>OnPost</code> + le nom du bouton + <code>Async</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à dire ce que vaut <em>PolitiqueAdmin</em>. Pour l'instant, ce n'est qu'un nom sur une porte. Un client n'entre pas. Un vendeur, même d'honneur, même par décret, n'entre pas non plus.",
      demande: "Exige le rôle Administrateur.",
      montre: ["builder.Services.AddAuthorization(o =>", "{", "    o.AddPolicy(\"PolitiqueAdmin\", p => @);", "});"],
      reponses: ["p.RequireRole(Roles.Administrateur)"],
      faux: [
        { t: "p.RequireRole(Roles.Vendeur)", non: "Le comte est vendeur depuis midi. Il te remercie." },
        { t: "RequireRole(Roles.Administrateur)", non: "Qui exige ? La politique : elle s'appelle <code>p</code>." },
        { t: "p.RequireRole(Administrateur)", non: "Le badge est rangé dans sa boîte, <code>Roles</code>." },
        { t: "Roles.Administrateur", non: "Tu montres le badge. Il faut l'<em>exiger</em>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Roles.cs", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// Pages/Admin/Tickets.cshtml", "@page", "<p>entre</p>", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddRazorPages(o => o.Conventions.AuthorizeFolder(\"/Admin\", \"PolitiqueAdmin\"));", "@", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapRazorPages(); app.Run();", "// console", "foreach (string badge in new[] { \"Client\", \"Vendeur\", \"Administrateur\" }) { Porter(Jeton(\"1\", \"x\", badge)); Console.WriteLine(badge + \" : \" + Texte(\"GET /Admin/Tickets\")); }"], sortie: "Client : 403\nVendeur : 403\nAdministrateur : entre" },
      indices: [
        "La politique <code>p</code>, un point, et un verbe.",
        "« Exige le rôle », en anglais, collé.",
        "<code>p.Require…(Roles.…)</code>"
      ],
      reussite: "Ni client, ni vendeur, ni comte. Tu es la seule personne de la ville à avoir ce badge-là. Tison te regarde avec respect. Écarlate aussi, d'un peu plus haut."
    }
  ],
  fin: "Trop tard pour le ticket : lui aussi <em>sait</em>, maintenant. Écarlate finit son thé. « Douze ans que je suis quelqu'un, dit-elle. C'est reposant. » Dehors, dans la neige, Mlle Percale a perdu un gant. « Excusez-moi », dit Écarlate, et elle y va. Quelqu'un ramasse le gant. C'est plus fort qu'elle.",
  acquis: "Tu sais donner un espace à chacun, et fermer un dossier entier.",
  suite: "« Je ne l'arrête pas, dit le comte. On ne verrait qu'une dame en gris. Mais dimanche, à minuit, ses coutures lâcheront. Et <em>tout le monde</em> verra. » Ourlet se gratte une épingle. « On ne cache pas un arbre, dit-il. On plante une forêt. »"
};
