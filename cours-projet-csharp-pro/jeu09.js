/* Leçon 9 — « Contre vents et petites marées », épisode 9 : Identity, la longueur exigée, le verrouillage, HttpOnly, CreateAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Deux lunes vertes",
  decor: "marees-lunes",
  decorFin: "marees-moustaches",
  avant: "Au milieu de la mer, une Chaîne descend tout droit, et la capitaine défend d'y toucher. Chaque jour, l'eau baisse un peu.",
  debut: "Dimanche, avant l'aube. <em>Flap, flap, flap.</em> Quelqu'un boit la mer. Les deux lunes sont toujours là, vertes, côte à côte. Elles clignent. « Les lunes ne clignent pas », dit la capitaine, d'une voix qu'on ne lui connaît pas. « On ferme tout. Et l'on demande son nom à chacun, même à Tison. »",
  but: "Donner un compte à chaque marin, et une bonne serrure à la porte.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un mot de passe court, la nuit le devine avant le matin. Tison propose des signes bizarres. Vigie propose : « Long ! » Vigie a raison : la longueur l'emporte. On exige douze caractères, au moins.",
      demande: "Nomme le réglage : la longueur exigée.",
      montre: ["builder.Services.AddIdentity<Marin, IdentityRole>(o => {", "    o.Password.@ = 12;", "    o.Lockout.MaxFailedAccessAttempts = 5;", "}).AddEntityFrameworkStores<RegateContext>();"],
      reponses: ["RequiredLength"],
      faux: [
        { t: "Length", non: "Elle mesure. Elle n'exige rien. Il manque un mot devant." },
        { t: "MinLength", non: "L'idée y est. Identity dit plutôt « exigé », en anglais." },
        { t: "RequiredUniqueChars", non: "Ce réglage existe : il demande douze signes <em>différents</em>. Ce n'est pas la même chose, et c'est bien plus pénible." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Marin : IdentityUser { }", "public class RegateContext(DbContextOptions<RegateContext> o) : IdentityDbContext<Marin>(o) { }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "@", "var app = builder.Build();", "app.Run();", "// console", "Service<RegateContext>().Database.EnsureCreated();", "async Task<string> Essayer(string mot) => (await Service<UserManager<Marin>>().CreateAsync(new Marin { UserName = \"tison\" }, mot)).Succeeded ? \"accepté\" : \"refusé\";", "Console.WriteLine(\"court : \" + await Essayer(\"Zephyr-1\") + \", long : \" + await Essayer(\"Bisebisebisebise-1\"));"], sortie: "court : refusé, long : accepté" },
      indices: [
        "Deux mots collés : « exigé », puis « longueur ».",
        "En anglais, avec une majuscule à chacun.",
        "<code>Required…</code>"
      ],
      reussite: "Tison doit en trouver un neuf. Il tape longtemps. Il murmure ce qu'il tape. Tout le pont sait désormais que c'est une recette de gâteau.",
      trouve: "<code>RequiredLength = 12</code> : la longueur d'abord."
    },
    {
      type: "toucher",
      recit: "Quelqu'un essaie la porte. C'est Pavois : il s'ennuie, et il veut voir nos vents. Il tape « Insubmersible ». Puis « Moi ». Cinq fois raté. À la sixième, par hasard, il tombe sur le bon.",
      demande: "Que répond la porte ?",
      montre: ["o.Lockout.MaxFailedAccessAttempts = 5;"],
      choix: [
        { t: "Entrez", non: "Au hasard, il aurait donc suffi d'insister ? Une nuit, et l'on ouvre tout." },
        { t: "Mauvais mot de passe", non: "Il est bon, pourtant. Mais la porte ne l'écoute déjà plus." },
        { t: "Verrouillée, même avec le bon", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Marin : IdentityUser { }", "public class RegateContext(DbContextOptions<RegateContext> o) : IdentityDbContext<Marin>(o) { }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddIdentity<Marin, IdentityRole>(o => {", "@", "}).AddEntityFrameworkStores<RegateContext>();", "var app = builder.Build();", "app.Run();", "// console", "Service<RegateContext>().Database.EnsureCreated();", "async Task<string> Essayer(string mot) => (await Service<UserManager<Marin>>().CreateAsync(new Marin { UserName = \"tison\" }, mot)).Succeeded ? \"accepté\" : \"refusé\";", "await Essayer(\"Bisebisebisebise-1\");", "var porte = Service<SignInManager<Marin>>(); var tison = (await porte.UserManager.FindByNameAsync(\"tison\"))!;", "foreach (string s in new[] { \"Insubmersible\", \"Moi\", \"insubmersible\", \"MOI\", \"Pavois\", \"Bisebisebisebise-1\" }) { var r = await porte.CheckPasswordSignInAsync(tison, s, lockoutOnFailure: true); if (s.StartsWith(\"Bise\")) Console.WriteLine(r.IsLockedOut ? \"Verrouillée, même avec le bon\" : r.Succeeded ? \"Entrez\" : \"Mauvais mot de passe\"); }"] },
      indices: [
        "Lis le réglage : combien d'échecs permis ?",
        "Après, le compte se ferme. Pour tout le monde.",
        "Même la bonne clé ne tourne plus."
      ],
      reussite: "Un quart d'heure de porte close. Qui essaie mille mots par seconde n'ira pas loin. Pavois va s'asseoir plus loin, l'air de n'être jamais venu.",
      trouve: "Cinq échecs, et le compte se verrouille : insister ne sert à rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une fois entré, chacun reçoit un petit carton, le <em>cookie</em>, et le montre à chaque porte. Un script caché dans une page pourrait le lire, et en faire une copie. On veut un carton que seul le navigateur puisse tenir.",
      demande: "Rends le cookie illisible aux scripts.",
      montre: ["builder.Services.ConfigureApplicationCookie(o => {", "    o.Cookie.@ = true;", "    o.Cookie.SecurePolicy = CookieSecurePolicy.Always;", "});"],
      reponses: ["HttpOnly"],
      faux: [
        { t: "HttpsOnly", non: "Ça, c'est la ligne d'en dessous : ne voyager que chiffré. Ici, on parle des scripts." },
        { t: "NoScript", non: "L'idée est claire, le nom est faux. On dit plutôt par <em>où</em> il a le droit de passer." },
        { t: "Secret", non: "Un secret que n'importe quel script peut lire n'en est pas un." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Marin : IdentityUser { }", "public class RegateContext(DbContextOptions<RegateContext> o) : IdentityDbContext<Marin>(o) { }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddIdentity<Marin, IdentityRole>().AddEntityFrameworkStores<RegateContext>();", "@", "var app = builder.Build();", "app.MapGet(\"/entrer\", async (SignInManager<Marin> porte, HttpContext c) => { await porte.SignInAsync(new Marin { UserName = \"vigie\" }, false); return c.Response.Headers.SetCookie.ToString().ToLower().Contains(\"httponly\") ? \"les scripts n'y touchent pas\" : \"à la portée de tous\"; });", "app.Run();", "// console", "Service<RegateContext>().Database.EnsureCreated(); Visiter(\"GET /entrer\");"], sortie: "les scripts n'y touchent pas" },
      indices: [
        "Il ne voyage que par les demandes HTTP, et par rien d'autre.",
        "« Seulement », en anglais, collé derrière.",
        "<code>Http…</code>"
      ],
      reussite: "Chacun son carton, au fond de la poche du navigateur. Dehors, le clapotis s'est arrêté. Les lunes se sont fermées, d'abord l'une, puis l'autre. Comme pour dormir.",
      trouve: "<code>HttpOnly</code> : les scripts de la page ne voient pas ce cookie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à inscrire Vigie. On n'écrit pas son mot de passe dans le registre : on n'en garde qu'une empreinte, impossible à relire à l'envers. <code>_userManager</code> sait la fabriquer. Encore faut-il lui confier le mot.",
      demande: "Crée le compte user, avec motDePasse.",
      montre: ["var user = new Marin { UserName = \"vigie\" };", "@"],
      reponses: ["await _userManager.CreateAsync(user, motDePasse);"],
      faux: [
        { t: "await _userManager.CreateAsync(user);", non: "Un compte sans mot de passe. Vigie ne pourra jamais y entrer. Elle a l'habitude." },
        { t: "await _userManager.CreateAsync(user, \"motDePasse\");", non: "Avec les guillemets, tu lui donnes le <em>mot</em> « motDePasse ». Trop court, d'ailleurs." },
        { t: "await _userManager.AddAsync(user, motDePasse);", non: "On n'ajoute pas un marin : on le <em>crée</em>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Marin : IdentityUser { }", "public class RegateContext(DbContextOptions<RegateContext> o) : IdentityDbContext<Marin>(o) { }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null));", "builder.Services.AddIdentity<Marin, IdentityRole>(o => o.Password.RequiredLength = 12).AddEntityFrameworkStores<RegateContext>();", "var app = builder.Build();", "app.Run();", "// console", "Service<RegateContext>().Database.EnsureCreated(); var _userManager = Service<UserManager<Marin>>(); var motDePasse = \"Il-y-a-un-bord-1\";", "@", "var relu = await _userManager.FindByNameAsync(\"vigie\");", "Console.WriteLine(relu == null ? \"pas de compte\" : relu.PasswordHash == null ? \"pas de mot de passe\" : \"en clair : \" + (relu.PasswordHash.Contains(motDePasse) ? \"oui\" : \"non\") + \", la porte s'ouvre : \" + (await _userManager.CheckPasswordAsync(relu, motDePasse) ? \"oui\" : \"non\"));"], sortie: "en clair : non, la porte s'ouvre : oui" },
      indices: [
        "C'est long à faire : on attend, avec <code>await</code>.",
        "« Créer », en anglais, et <code>Async</code> au bout.",
        "Entre les parenthèses : le compte, puis le mot de passe."
      ],
      reussite: "Vigie a un compte. Son mot de passe est long, et personne ne le connaît. Elle propose de le dire à la capitaine, « parce que c'est important ». On lui explique que justement, non."
    }
  ],
  fin: "Au jour, l'eau a baissé de trois doigts. « Trois doigts de qui ? » dit Tison. « Allons, dit la capitaine, ce n'est pas la mer à boire. » Personne ne répond. Vigie a dessiné les deux lunes. Elle leur a mis des moustaches. <em>Fffff.</em>",
  acquis: "Tu sais donner un compte, fermer une porte, et ne rien garder en clair.",
  suite: "Lundi, une plaine blanche, sans un arbre. Des lignes bleues, droites, à perte de vue. Et de grands signes noirs, hauts comme des collines. Tous pareils. Vigie les compte : il y en a neuf. On est le dix."
};
