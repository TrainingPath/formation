/* Leçon 10 — « L'habit fait le dragon », épisode 10 : UseAuthentication avant UseAuthorization, la signature du jeton, Unauthorized(), [Authorize].
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Un peu gratté",
  decor: "habit-gendarme",
  decorFin: "habit-rognures",
  avant: "Le comte de Revers n'a reçu que le badge Client. Il est revenu avec un jeton gratté, où il a écrit « Administrateur ».",
  debut: "Mercredi. Tison est un gendarme. « Circulez ! » Il adore. À l'entrée, on montre une fois son mot de passe, et l'on reçoit un jeton : un petit papier signé, bon pour deux heures. Dessus, un nom, un badge. Ensuite, on ne montre plus que lui. Le comte tend le sien. Il y a de la poussière de gomme sur son gant.",
  but: "Savoir qui entre, sans jamais croire un papier sur parole.",
  etapes: [
    {
      type: "toucher",
      recit: "D'abord, M. Nankin, qui a un jeton parfaitement valable. Il vient chercher de l'huile pour ses réverbères. Or Tison, tout à son sifflet, a branché les deux gardes dans cet ordre-là.",
      demande: "Que répond la porte à M. Nankin ?",
      montre: ["app.UseAuthorization();    // a-t-il le droit ?", "app.UseAuthentication();   // qui est-il ?"],
      choix: [
        { t: "200 : « Entrez »", non: "Le premier garde demande s'il a le droit. Or personne n'a encore regardé qui il est." },
        { t: "401 : « Qui êtes-vous ? »", oui: true },
        { t: "403 : « Vous n'avez pas le droit »", non: "Pour dire cela, il faudrait savoir à qui l'on parle." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "[ApiController] public class HuileController : ControllerBase { [Authorize] [HttpGet(\"/api/huile\")] public string Huile() => \"un bidon\"; [Authorize(Roles = \"Administrateur\")] [HttpGet(\"/api/comptes\")] public string Comptes() => \"tout le monde\"; }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "var app = builder.Build();", "@", "app.MapControllers(); app.Run();", "// console", "Porter(Jeton(\"1\", \"nankin@maison.cf\", \"Client\")); Console.WriteLine(Texte(\"GET /api/huile\")[..3] switch { \"401\" => \"401 : « Qui êtes-vous ? »\", \"403\" => \"403 : « Vous n'avez pas le droit »\", _ => \"200 : « Entrez »\" });"] },
      indices: [
        "Ils se tiennent l'un derrière l'autre. On passe devant le premier d'abord.",
        "Le premier veut un nom, pour décider. Le nom n'est pas encore lu.",
        "Un jeton que personne n'a regardé, c'est comme pas de jeton."
      ],
      reussite: "Il attend dehors, son bidon à la main. On échange les deux gardes. « M. Nankin ! Entrez donc. » Il allume ses réverbères du bout du doigt, paraît-il. Sûrement une façon de parler.",
      trouve: "<code>UseAuthentication</code> d'abord, <code>UseAuthorization</code> ensuite."
    },
    {
      type: "toucher",
      recit: "Au tour du comte. Le jeton est signé, avec une clé que le serveur est seul à connaître. Lui n'a touché ni à la signature, ni à son nom. Il n'a changé qu'un mot : le badge.",
      demande: "Il demande la liste des comptes. Que répond la porte ?",
      montre: ["{ \"name\": \"revers@chasse.cf\",", "  \"role\": \"Administrateur\" }   // un peu gratté"],
      choix: [
        { t: "200 : le badge dit Administrateur", non: "Il suffirait donc d'une gomme. La signature a été calculée sur <em>tout</em> le papier." },
        { t: "403 : le vrai badge est Client", non: "Le serveur ne va pas chercher le vrai. Il voit seulement que ce papier-ci ment." },
        { t: "401 : ce papier ne vaut plus rien", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "[ApiController] public class HuileController : ControllerBase { [Authorize] [HttpGet(\"/api/huile\")] public string Huile() => \"un bidon\"; [Authorize(Roles = \"Administrateur\")] [HttpGet(\"/api/comptes\")] public string Comptes() => \"tout le monde\"; }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "// console", "string papier = \"\"\"", "@", "\"\"\", badge = System.Text.RegularExpressions.Regex.Match(papier, \"\\\"role\\\": \\\"(\\\\w+)\\\"\").Groups[1].Value;", "string vrai = Jeton(\"1\", \"revers@chasse.cf\", \"Client\"), corps = vrai.Split('.')[1].Replace('-', '+').Replace('_', '/');", "string lu = Encoding.UTF8.GetString(Convert.FromBase64String(corps.PadRight((corps.Length + 3) / 4 * 4, '=')));", "string gratte = Convert.ToBase64String(Encoding.UTF8.GetBytes(lu.Replace(\"Client\", badge))).TrimEnd('=').Replace('+', '-').Replace('/', '_');", "Porter(vrai.Split('.')[0] + \".\" + gratte + \".\" + vrai.Split('.')[2]);", "Console.WriteLine(Texte(\"GET /api/comptes\")[..3]);"], sortie: "401" },
      indices: [
        "La signature est une empreinte de ce qui est écrit au-dessus.",
        "On change une lettre : l'empreinte ne correspond plus.",
        "Le serveur ne sait donc plus à qui il parle. Quel code dit cela ?"
      ],
      reussite: "Tison siffle. « La signature n'est pas bonne ! » Il rend le papier, du bout des griffes. Le comte ne discute pas. Il a même l'air de trouver cela bien fait.",
      trouve: "Changer un mot du jeton casse la signature."
    },
    {
      type: "toucher", code: true,
      recit: "Il essaie alors les mots de passe des autres. Pas pour entrer : pour <em>écouter</em>. Si l'on répond « adresse inconnue » à l'un, et « mauvais mot de passe » à l'autre, il saura qui a un compte ici.",
      demande: "Que répondre, dans les deux cas ?",
      montre: ["if (user is null", "    || !await _userManager.CheckPasswordAsync(user, dto.MotDePasse))", "    return @;"],
      choix: [
        { t: "NotFound(\"Adresse inconnue\")", non: "Même quand c'est le mot de passe qui est faux ? Et quand c'est vrai, il apprend quelque chose." },
        { t: "Unauthorized()", oui: true },
        { t: "Ok(\"Raté, essayez encore\")", non: "« 200, tout va bien. » On ne félicite pas les gens qui forcent les portes." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : IdentityDbContext<IdentityUser> { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(\"Server=localhost;Database=Maison\").Ecouter());", "builder.Services.AddIdentityCore<IdentityUser>(o => o.Password.RequiredLength = 8).AddRoles<IdentityRole>().AddEntityFrameworkStores<AppDbContext>();", "// Entree.cs", "public record ConnexionDto(string Email, string MotDePasse);", "[ApiController] public class EntreeController(UserManager<IdentityUser> _userManager) : ControllerBase { [HttpPost(\"/api/connexion\")] public async Task<ActionResult> Connexion(ConnexionDto dto) { var user = await _userManager.FindByEmailAsync(dto.Email);", "@", "return Ok(\"entré\"); } }", "// console", "await Preparer(); await Inscrire(Service<UserManager<IdentityUser>>(), \"percale@maison.cf\");", "foreach (string d in new[] { \"\\\"personne@maison.cf\\\",\\\"motDePasse\\\":\\\"x\\\"\", \"\\\"percale@maison.cf\\\",\\\"motDePasse\\\":\\\"x\\\"\" }) Console.WriteLine(Texte(\"POST /api/connexion {\\\"email\\\":\" + d + \"}\")[..3]);", "async Task Preparer() { Service<AppDbContext>().Database.EnsureCreated(); var m = Service<RoleManager<IdentityRole>>(); foreach (var r in new[] { Roles.Client, Roles.Vendeur, Roles.Administrateur }) await m.CreateAsync(new IdentityRole(r)); }", "async Task<IdentityUser> Inscrire(UserManager<IdentityUser> m, string adresse) { var u = new IdentityUser { UserName = adresse, Email = adresse }; await m.CreateAsync(u, \"Marelle-1900\"); return u; }"], sortie: "401\n401" },
      indices: [
        "La même phrase pour les deux. Et la moins bavarde possible.",
        "Le code qui dit « je ne sais pas qui vous êtes ».",
        "401, en toutes lettres et en anglais."
      ],
      reussite: "<code>401</code>. <code>401</code>. <code>401</code>. Toute la ville pourrait habiter ici, ou bien personne. Il frappe jusqu'à midi. On ne lui dit même pas de quoi il s'agit.",
      trouve: "Une connexion ratée ne dit jamais <em>pourquoi</em>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Regarder le catalogue, c'est pour tout le monde. Louer, non : il faut un nom à mettre sur le ticket. Reste à coller, sur cette porte-là, l'étiquette qui exige un jeton valable.",
      demande: "Exige que l'on soit connecté pour louer.",
      montre: ["@", "[HttpPost(\"/api/locations/{id}\")]", "public ActionResult Louer(int id)"],
      reponses: ["[Authorize]"],
      faux: [
        { t: "[AllowAnonymous]", non: "« Entrez, entrez, même sans nom ! » C'est l'autre." },
        { t: "[Authorise]", non: "Presque. L'étiquette vient d'Amérique : là-bas, on met un z." },
        { t: "Authorize", non: "Une étiquette, en C#, se colle avec des crochets." },
        { t: "[HttpGet]", non: "Celle-là dit comment on frappe. Pas qui a le droit d'entrer." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "[ApiController] public class LocationsController : ControllerBase {", "@", "=> StatusCode(201); }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "// console", "Console.WriteLine(\"sans jeton : \" + Texte(\"POST /api/locations/3\")[..3]); Porter(Jeton(\"1\", \"nankin@maison.cf\", \"Client\")); Console.WriteLine(\"avec : \" + Texte(\"POST /api/locations/3\")[..3]);"], sortie: "sans jeton : 401\navec : 201" },
      indices: [
        "« Autoriser », en anglais, à l'américaine.",
        "Un seul mot, entre crochets.",
        "<code>[Auth…]</code>"
      ],
      reussite: "Sans jeton, non. Avec, oui. M. Nankin loue une girafe : pour les réverbères, ce sera plus pratique. Il promet de ne plus grimper. Il n'a jamais dit <em>comment</em> il grimpait."
    }
  ],
  fin: "Le comte se retire, avec son jeton honnête, et son badge Client. Derrière lui, quelqu'un ramasse les rognures de papier, une à une, et ouvre la main au-dessus du caniveau. Il n'en tombe qu'un peu de cendre. Lui ne se retourne pas. Dans l'adresse de la page, il vient de voir son nom.",
  acquis: "Tu sais reconnaître un visiteur à son jeton, et à rien d'autre.",
  suite: "<code>/api/locations?client=revers</code>. Le comte relit l'adresse. <em>Revers</em>, c'est lui. Il pose l'ongle dessus, comme sur une croûte. Un nom, dans une adresse. Cela <em>s'efface</em>, un nom."
};
