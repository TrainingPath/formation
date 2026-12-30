/* Leçon 11 — « L'habit fait le dragon », épisode 11 : 401 et 403, [Authorize(Roles = …)], cacher un bouton ne protège rien, l'identité vient du jeton.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Un nom, ça s'efface",
  decor: "habit-theiere",
  decorFin: "habit-carnet",
  avant: "Le comte de Revers a un vrai jeton, et le badge Client. Dans l'adresse de sa page, il a lu : ?client=revers.",
  debut: "Jeudi. Tison est une théière. On lui a déjà versé de l'eau deux fois. Le comte efface <em>revers</em>, et tape <em>percale</em> : l'institutrice, une dompteuse, sept jours. Il efface. Il tape <em>galon</em>. Le facteur, une autruche. Il sort un carnet, l'ouvre à la première page, et lèche son crayon. Il a toute la ville à lire.",
  but: "Fermer chaque porte à qui n'a rien à y faire, et chaque page à qui n'est pas dessus.",
  etapes: [
    {
      type: "toucher",
      recit: "Avant de lire, il a tenté autre chose. Avec son jeton de client, bien valable, il a demandé les <em>stocks</em>. C'est réservé aux vendeurs. Le serveur l'a très bien reconnu.",
      demande: "Que lui répond-on ?",
      montre: ["[Authorize(Roles = Roles.Vendeur)]", "[HttpGet(\"/api/stocks\")]", "public string Stocks() => \"huit mille cintres\";"],
      choix: [
        { t: "401 : on ne sait pas qui vous êtes", non: "On ne le sait que trop. Son jeton est bon." },
        { t: "403 : on sait qui vous êtes, et c'est non", oui: true },
        { t: "404 : il n'y a pas de stocks", non: "Ce serait plus poli. Mais c'est faux, et tout le monde les voit par la fenêtre." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "[ApiController] public class StocksController : ControllerBase {", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "// console", "Porter(Jeton(\"1\", \"revers@chasse.cf\", \"Client\")); Console.WriteLine(Texte(\"GET /api/stocks\")[..3]);"], sortie: "403" },
      indices: [
        "Il y a deux façons de rester dehors : sans nom, ou sans le droit.",
        "Ici, le nom est connu. C'est le badge qui ne va pas.",
        "« Interdit » : <em>Forbidden</em>."
      ],
      reussite: "<code>403</code>. Il hoche la tête. C'est exactement ce qu'il aurait fait à notre place. On commence à croire que cet homme aime les portes fermées.",
      trouve: "401 : qui êtes-vous ? 403 : je sais, et c'est non."
    },
    {
      type: "toucher", code: true,
      recit: "Ourlet est vendeur, il entre. Toi, tu as le grand badge, et te voilà dehors, devant la même porte ! Il faut accepter l'un <em>ou</em> l'autre. L'attribut veut une liste, dans un seul texte, avec des virgules.",
      demande: "Comment s'écrit cette liste ?",
      montre: ["[Authorize(Roles = @)]", "[HttpGet(\"/api/stocks\")]", "public string Stocks() => \"huit mille cintres\";"],
      choix: [
        { t: "Roles.Vendeur + \",\" + Roles.Administrateur", oui: true },
        { t: "Roles.Vendeur + Roles.Administrateur", non: "<em>VendeurAdministrateur</em>. Personne ne porte ce badge-là. Tout le monde dehors." },
        { t: "Roles.Client", non: "Toute la ville dans les stocks, et vous deux sur le trottoir." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "public static class Roles { public const string Client = \"Client\"; public const string Vendeur = \"Vendeur\"; public const string Administrateur = \"Administrateur\"; }", "[ApiController] public class StocksController : ControllerBase {", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "// console", "foreach (string badge in new[] { \"Vendeur\", \"Administrateur\", \"Client\" }) { Porter(Jeton(\"1\", \"x\", badge)); string r = Texte(\"GET /api/stocks\"); Console.WriteLine($\"{badge} : {(r[0] == 'h' ? \"entre\" : r[..3])}\"); }"], sortie: "Vendeur : entre\nAdministrateur : entre\nClient : 403" },
      indices: [
        "Colle les deux mots sans rien, et cela n'en fait plus qu'un.",
        "Entre les deux, il faut ce qui sépare les mots d'une liste.",
        "Un <code>+</code>, une virgule entre guillemets, un <code>+</code>."
      ],
      reussite: "Vous entrez tous les deux. Ourlet te fait visiter. « Ici, les plumes. Ici, les écailles, en carton. Ici, on ne touche à rien. » Tu ne touches à rien. Tison touche à tout.",
      trouve: "Plusieurs rôles : un seul texte, séparés par des virgules."
    },
    {
      type: "toucher",
      recit: "« J'ai caché le bouton <em>Supprimer un compte</em> aux clients ! » annonce Tison, par son bec. Le comte n'a donc pas le bouton. Il a une plume, du papier, et il envoie la demande lui-même, à la main.",
      demande: "Le compte de l'institutrice est-il effacé ?",
      montre: ["// la page : le bouton ne se dessine que pour l'administrateur", "// le serveur :", "[HttpDelete(\"/api/comptes/{nom}\")]", "public string Supprimer(string nom) => \"effacé : \" + nom;"],
      choix: [
        { t: "Non : il n'a pas le bouton", non: "Un bouton est un dessin. Derrière, il y a une porte, et elle est grande ouverte." },
        { t: "Oui : le serveur n'a rien demandé", oui: true },
        { t: "Non : 403, il n'est pas administrateur", non: "Il faudrait que la porte le dise. Regarde au-dessus : pas une étiquette." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "[ApiController] public class ComptesController : ControllerBase {", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "// console", "Porter(Jeton(\"1\", \"revers@chasse.cf\", \"Client\")); Lire(\"DELETE /api/comptes/percale\");"], sortie: "effacé : percale" },
      indices: [
        "Le bouton est dans la page. La porte est sur le serveur.",
        "On peut frapper à une porte sans passer par le jardin.",
        "Cherche <code>[Authorize]</code>. Il n'y est pas."
      ],
      reussite: "Mlle Percale n'existe plus. Elle est debout au milieu de la boutique, très étonnée. On la réinscrit, on colle l'étiquette sur la porte, et Tison, vexé, siffle : il est l'heure du thé.",
      trouve: "Cacher un bouton n'arrête personne. C'est le <em>serveur</em> qui protège."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste son carnet. Trente noms, déjà. L'adresse dit <code>?client=</code>, et l'on croit ce qu'elle dit. Or n'importe qui écrit n'importe quoi dans une adresse. Le jeton, lui, est signé : il porte le vrai nom.",
      demande: "Lis l'adresse e-mail du visiteur dans son jeton, avec <code>ClaimTypes.Name</code>.",
      montre: ["[Authorize]", "[HttpGet(\"/api/mes-locations\")]", "public string MesLocations(string? client)", "{", "    var email = @;", "    return _service.LocationsDe(email);", "}"],
      reponses: ["User.FindFirstValue(ClaimTypes.Name)", "User.FindFirstValue(ClaimTypes.Name)!", "User.Identity!.Name", "User.Identity?.Name", "User.Identity!.Name!"],
      faux: [
        { t: "client", non: "C'est l'adresse qui parle. Il y a écrit <em>percale</em>, puis <em>galon</em>, puis tout l'annuaire." },
        { t: "Request.Query[\"client\"]", non: "Tu relis l'adresse, avec d'autres lunettes. C'est toujours lui qui l'a écrite." },
        { t: "User.FindFirstValue(ClaimTypes.Role)", non: "Son badge. Il lirait les locations de M. « Client ». Il nous faut son <em>nom</em>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "public class LocationService { public string LocationsDe(string? email) => email switch { \"revers@chasse.cf\" => \"revers : un manteau gris\", \"percale\" => \"percale : une dompteuse\", _ => \"rien pour \" + email }; }", "[ApiController] public class LocationsController(LocationService _service) : ControllerBase {", "@", "}", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers();", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new() { ValidateIssuerSigningKey = true, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(\"une-cle-de-theatre-de-trente-deux-signes\")), ValidateIssuer = false, ValidateAudience = false });", "builder.Services.AddAuthorization();", "builder.Services.AddScoped<LocationService>();", "var app = builder.Build(); app.UseAuthentication(); app.UseAuthorization(); app.MapControllers(); app.Run();", "// console", "Porter(Jeton(\"1\", \"revers@chasse.cf\", \"Client\")); Lire(\"GET /api/mes-locations?client=percale\");"], sortie: "revers : un manteau gris" },
      indices: [
        "Le visiteur, dans un contrôleur, s'appelle <code>User</code>.",
        "« Trouve la première valeur » de telle information.",
        "<code>User.FindFirst…(ClaimTypes.…)</code>"
      ],
      reussite: "Il tape <em>percale</em>. Il lit : <em>revers, un manteau gris</em>. Il tape <em>galon</em>. <em>Revers, un manteau gris.</em> Il peut taper ce qu'il veut, il ne lira plus que lui."
    }
  ],
  fin: "Trop tard : dans son carnet, une phrase y est déjà. « <em>Un même costume. Tous les dimanches. Depuis douze ans.</em> » Au fond, quelqu'un cesse de tourner sa cuillère. Le comte se penche sur la théière. « Ce n'est pas vous que je cherche. Vous n'êtes là que depuis lundi. » La théière se met à bouillir.",
  acquis: "Tu sais donner à chacun ses droits, et rien que ses propres données.",
  suite: "« Il <em>sait</em> pour moi ! » siffle Tison, tout le soir. Vendredi matin, un héraut traverse la place, avec un tambour. Le roi Jabot a choisi le thème du bal. On entend distinctement le mot « écailles »."
};
