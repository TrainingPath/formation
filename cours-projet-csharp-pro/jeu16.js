/* Leçon 16 — « Contre vents et petites marées », épisode 16 : l'étiquette sur la classe, [Authorize] seul, RedirectToAction, le rôle Admin.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Cent places, un câble blanc",
  decor: "marees-port",
  decorFin: "marees-greve",
  avant: "Mistral est de retour à bord, essoufflé, et Risée lui réapprend à souffler. La mer baisse toujours.",
  debut: "Dimanche. Chacun sa place, entre deux jetées. Il y en aurait pour cent bateaux, et l'on est douze. Le câble blanc est si long qu'on n'en voit pas le bout. « Il est tombé d'une tête », dit Vigie, à voix basse, à la capitaine. À voix basse, la capitaine répond : « D'une tête qui se coiffe. »",
  but: "Donner à chacun son espace, et fermer celui des autres.",
  etapes: [
    {
      type: "toucher",
      recit: "Trois espaces, dans le site du Comptoir : <code>/Client</code>, <code>/Vendeur</code>, <code>/Gestion</code>. Hier, Tison a ajouté une page à la Gestion, et il a oublié l'étiquette. Toute la journée, elle est restée ouverte. Personne n'est entré, sauf une mouette.",
      demande: "Où poser l'étiquette, pour que cela n'arrive plus ?",
      choix: [
        { t: "Sur chaque méthode, sans en oublier", non: "C'est exactement ce que Tison avait prévu de faire." },
        { t: "Sur la classe du contrôleur", oui: true },
        { t: "Dans le menu : on cache le lien", non: "La mouette n'a pas utilisé le menu. Elle connaissait l'adresse." }
      ],
      indices: [
        "Pense à la page qu'on écrira demain.",
        "Une étiquette, une seule, qui couvre tout l'espace.",
        "Toutes les méthodes habitent dans la même…"
      ],
      reussite: "Une seule étiquette, à l'entrée de la jetée. Tout ce qu'on y construira sera fermé d'office. La mouette repart, l'air important, avec un crayon.",
      trouve: "L'étiquette sur la classe ferme toutes ses pages, même les futures."
    },
    {
      type: "toucher",
      recit: "Voici l'espace client. Trois personnes connectées s'avancent sur la jetée : Pavois, simple client. Tison, vendeur. La capitaine, qui a le rôle Admin. Elle dit qu'elle vient « juste voir ».",
      demande: "Qui peut entrer dans /Client ?",
      montre: ["[Authorize]", "public class ClientController : Controller", "{", "    public IActionResult Index() => Content(\"vos locations\");", "}"],
      choix: [
        { t: "Pavois seulement", non: "Rien n'exige le rôle Client. Relis l'étiquette : elle est très courte." },
        { t: "Les trois", oui: true },
        { t: "Personne : il manque un rôle", non: "Sans rôle demandé, il suffit d'être connecté. Ils le sont." }
      ],
      preuve: { lang: "dotnet", dans: ["// Controllers.cs", "@", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllersWithViews();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false }); builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllerRoute(\"d\", \"{controller}/{action=Index}/{id?}\"); app.Run();", "// console", "int n = 0; foreach (var (qui, role) in new[] { (\"Pavois\", \"Client\"), (\"Tison\", \"Vendeur\"), (\"Bernique\", \"Admin\") }) { Porter(Jeton(qui, qui, role)); if (Texte(\"GET /Client\") == \"vos locations\") n++; }", "Porter(null); Console.WriteLine(n == 3 && Texte(\"GET /Client\").StartsWith(\"401\") ? \"Les trois\" : n == 1 ? \"Pavois seulement\" : \"Personne : il manque un rôle\");"] },
      indices: [
        "Que demande l'étiquette, exactement ?",
        "Elle ne parle d'aucun rôle.",
        "Être connecté suffit. Ensuite, chacun ne voit que ses affaires."
      ],
      reussite: "Les trois entrent, et chacun n'y trouve que <em>ses</em> locations. La capitaine en a une. Elle a loué Risée, hier, pour une semaine. « Il fallait bien que quelqu'un commence », grogne-t-elle.",
      trouve: "<code>[Authorize]</code> tout seul : connecté, et rien de plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La capitaine nomme Vigie vendeuse. Le bouton envoie un <code>POST</code>, et le rôle est donné. Mais si l'on rend une page ici, recharger renverrait tout l'ordre. Il faut faire un détour par la liste.",
      demande: "Renvoie vers l'action Index.",
      montre: ["[HttpPost]", "public IActionResult Promouvoir(string id)", "{", "    _roles[id] = \"Vendeur\";", "    return @;", "}"],
      reponses: ["RedirectToAction(\"Index\")", "RedirectToAction(nameof(Index))"],
      faux: [
        { t: "View(\"Index\")", non: "La page s'affiche ici même, au bout du <code>POST</code>. On recharge, et tout repart." },
        { t: "RedirectToAction(Index)", non: "Sans guillemets, ce n'est pas un nom : c'est la méthode elle-même. Elle ne tient pas dans l'enveloppe." },
        { t: "Redirect(\"Index\")", non: "Une adresse à moitié écrite. Donne le nom de l'<em>action</em>, ASP.NET trouvera l'adresse." }
      ],
      preuve: { lang: "dotnet", dans: ["// Controllers.cs", "public class GestionController : Controller", "{", "    static Dictionary<string, string> _roles = new();", "    public IActionResult Index() => Content(string.Join(\", \", _roles.Select(r => r.Key + \" : \" + r.Value)));", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllersWithViews();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false }); builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllerRoute(\"d\", \"{controller}/{action=Index}/{id?}\"); app.Run();", "// console", "Visiter(\"POST /Gestion/Promouvoir/vigie\", \"ACTUALISER\");"], sortie: "→ /Gestion\nvigie : Vendeur" },
      indices: [
        "« Rediriger vers l'action », en anglais, tout attaché.",
        "Entre parenthèses, le nom de l'action, en texte.",
        "<code>RedirectTo…(\"…\")</code>"
      ],
      reussite: "On recharge, on recharge : la liste, rien que la liste. Vigie, vendeuse, descend du mât pour la première fois sans qu'on l'appelle à table. Elle a mis un nœud papillon.",
      trouve: "Écrire, puis rediriger : recharger ne recommence rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la jetée du fond, la Gestion : les comptes, les rôles, les promotions. Pavois y a passé la tête, « par curiosité ». Un seul rôle peut entrer ici. Il s'appelle <code>Admin</code>.",
      demande: "Ferme toute la classe, sauf à ce rôle.",
      montre: ["@", "public class GestionController : Controller", "{", "    public IActionResult Index() => Content(\"les comptes\");", "}"],
      reponses: ["[Authorize(Roles = \"Admin\")]"],
      faux: [
        { t: "[Authorize]", non: "Pavois est connecté. Il entre, il s'assoit, il lit." },
        { t: "[Authorize(Policy = \"Admin\")]", non: "Aucune <em>règle</em> ne porte ce nom. Celui-là, c'est un rôle." },
        { t: "[Authorize(\"Admin\")]", non: "Écrit comme ça, ASP.NET cherche une règle nommée Admin. Dis-lui que c'est un rôle." },
        { t: "[Admin]", non: "L'étiquette a un nom, et le rôle se glisse dedans." }
      ],
      preuve: { lang: "dotnet", dans: ["// Controllers.cs", "@", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllersWithViews();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false }); builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllerRoute(\"d\", \"{controller}/{action=Index}/{id?}\"); app.Run();", "// console", "foreach (var (qui, role) in new[] { (\"Pavois\", \"Client\"), (\"Tison\", \"Vendeur\"), (\"Bernique\", \"Admin\") }) { Porter(Jeton(qui, qui, role)); Console.WriteLine($\"{qui} : {Texte(\"GET /Gestion\")}\"); }"], sortie: "Pavois : 403\nTison : 403\nBernique : les comptes" },
      indices: [
        "Toujours la même étiquette, entre crochets.",
        "On lui précise les rôles, au pluriel, en anglais.",
        "<code>[Authorize(Roles = \"…\")]</code>"
      ],
      reussite: "Pavois : dehors. Tison : dehors, et un peu vexé. La capitaine : dedans. Elle regarde la liste des marins, elle en compte trois, et elle se mouche."
    }
  ],
  fin: "La mer a tant baissé qu'il y a une plage. Elle est grise, lisse, froide, et elle sonne quand on marche dessus. Pavois, assis sur un seau, regarde la Chaîne, là-bas. Il fredonne. « <em>Qui tire la Chaîne emporte la mer.</em> » Il se tait. Il <em>réfléchit</em>. C'est nouveau. <em>Fffff.</em>",
  acquis: "Tu sais donner un espace à chacun, et le fermer d'une seule ligne.",
  suite: "Lundi, un grand raclement réveille tout le monde. La <em>Coquille</em> touche le fond. Il n'y a plus assez d'eau pour un trois-mâts aussi chargé. Il faut choisir : ce qui nous fait avancer, et ce qui n'a servi qu'à construire."
};
