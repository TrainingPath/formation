/* Leçon 16 — « Le méchant ne salue pas », épisode 16 : JWT, claims, signature, UseAuthentication, [Authorize].
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Un nom qu'on ne peut pas gratter",
  decor: "scene-cire",
  decorFin: "scene-ticket",
  avant: "Filigrane, la doublure, protège Firmin depuis le début : chaque jour, elle remet l'épée de bois à sa place. Celui qui met la vraie possède une clé.",
  debut: "« Qui êtes-vous ? » demande le guichet. Et il croit ce qu'on lui répond. Le nuage s'est présenté trois fois, sous trois noms. Pacotille sort une boîte de cire. « Un billet <em>signé</em>. Il dit qui tu es, tout le monde peut le lire, et si l'on y change une virgule, la cire se brise. »",
  but: "Donne à chacun un nom qu'on ne puisse pas falsifier.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a eu le premier. Il l'a léché : c'est de la vraie cire. Au milieu du billet, il y a ce qu'on affirme de lui. Des <em>claims</em>. Le guichet les relit, et les range sous des noms à lui.",
      demande: "Tison frappe, son billet à la main. Que répond le guichet ?",
      montre: ["// dans le jeton : { \"sub\": \"3\", \"name\": \"Tison\", \"role\": \"arbre\" }", "[Authorize]", "[HttpGet(\"moi\")]", "public string Moi() =>", "    User.FindFirstValue(ClaimTypes.NameIdentifier) + \" \" + User.FindFirstValue(ClaimTypes.Role);"],
      reponses: ["3 arbre"],
      faux: [
        { t: "Tison arbre", non: "<code>NameIdentifier</code>, ce n'est pas le nom : c'est l'<em>identifiant</em>, <code>sub</code>." },
        { t: "3 Tison", non: "Le deuxième, c'est le rôle." },
        { t: "3", non: "Il y a deux claims dans la réponse, séparés par une espace." }
      ],
      preuve: { lang: "dotnet", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Guichet.cs", "[ApiController, Route(\"api\")]", "public class GuichetController : ControllerBase", "{", "@", "}", "// console", "Porter(Jeton(\"3\", \"Tison\", \"arbre\"));", "Lire(\"GET /api/moi\");"] },
      indices: [
        "<code>sub</code>, c'est le <em>sujet</em> : son identifiant.",
        "Deux morceaux, collés avec une espace au milieu.",
        "L'identifiant, puis le rôle."
      ],
      reussite: "« Trois, arbre », dit le guichet. Tison bombe le torse. C'est officiel. C'est signé. Il demande s'il peut l'encadrer. « Il expire dans une heure », dit Pacotille. Tison l'encadre quand même.",
      trouve: "Un jeton porte des <em>claims</em> signés : <code>sub</code> (l'identifiant), <code>role</code>, une date d'expiration."
    },
    {
      type: "toucher", code: true,
      recit: "À l'entrée, deux étages. L'un regarde ton billet, et dit <em>qui tu es</em>. L'autre décide si tu peux passer. Pacotille les a livrés dans deux boîtes identiques, sans étiquette, évidemment.",
      demande: "Dans quel ordre les poses-tu ?",
      montre: ["var app = builder.Build();", "@", "app.MapControllers();"],
      choix: [
        { t: "app.UseAuthentication();\napp.UseAuthorization();", oui: true },
        { t: "app.UseAuthorization();\napp.UseAuthentication();", non: "« Vous pouvez passer ? — Je ne sais pas qui je suis, monsieur. » 401 pour tout le monde." },
        { t: "app.AddAuthentication();\napp.AddAuthorization();", non: "<code>Add…</code>, c'est pour déclarer, du côté de <code>builder</code>. Ici, on pose des étages : <code>Use…</code>" }
      ],
      preuve: { lang: "dotnet", sortie: "200 entrez", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "builder.Services.AddAuthentication(\"billets\").AddScheme<Microsoft.AspNetCore.Authentication.AuthenticationSchemeOptions, Portier>(\"billets\", null);", "@", "app.Run();", "// Portier.cs", "public class Portier(IOptionsMonitor<Microsoft.AspNetCore.Authentication.AuthenticationSchemeOptions> o, ILoggerFactory l, System.Text.Encodings.Web.UrlEncoder e) : Microsoft.AspNetCore.Authentication.AuthenticationHandler<Microsoft.AspNetCore.Authentication.AuthenticationSchemeOptions>(o, l, e)", "{ protected override Task<Microsoft.AspNetCore.Authentication.AuthenticateResult> HandleAuthenticateAsync() => Task.FromResult(Microsoft.AspNetCore.Authentication.AuthenticateResult.Success(new(new ClaimsPrincipal(new ClaimsIdentity(\"billets\")), \"billets\"))); }", "[ApiController, Route(\"api\")]", "public class GuichetController : ControllerBase { [Authorize, HttpGet(\"loge\")] public string Loge() => \"entrez\"; }", "// console", "Console.WriteLine(Texte(\"GET /api/loge\") is var r && r == \"entrez\" ? \"200 entrez\" : r);"] },
      indices: [
        "On ne peut pas décider pour quelqu'un qu'on n'a pas reconnu.",
        "<em>Authentication</em> : qui es-tu ? <em>Authorization</em> : as-tu le droit ?",
        "L'ordre des lignes, c'est l'ordre des étages."
      ],
      reussite: "Le premier lit, le second décide. Galéjade montre son billet à l'envers. On le reconnaît quand même. « C'est le métier », dit le portier, qui l'a vu s'évanouir quatre fois cette semaine.",
      trouve: "<code>UseAuthentication()</code> (qui es-tu ?) <em>avant</em> <code>UseAuthorization()</code> (as-tu le droit ?)."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois visiteurs. Le nuage, sans billet. Tison, avec le sien. Et le nuage encore, avec celui de Tison, où il a gratté « arbre » pour écrire « directeur ». La cire, elle, n'a pas été refaite.",
      demande: "Les trois codes, l'un sous l'autre ?",
      montre: ["[Authorize]", "[HttpGet(\"coulisses\")]", "public IActionResult Coulisses() => Ok();"],
      reponses: ["401\n200\n401"],
      faux: [
        { t: "401\n200\n200", non: "La signature est calculée sur le contenu. On l'a changé : elle ne correspond plus." },
        { t: "401\n200\n403", non: "403, c'est « je sais qui tu es, et c'est non ». Là, on ne sait même pas qui c'est." },
        { t: "404\n200\n401", non: "Les coulisses existent. Sans billet, on répond : « qui êtes-vous ? »" }
      ],
      preuve: { lang: "dotnet", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Guichet.cs", "[ApiController, Route(\"api\")]", "public class GuichetController : ControllerBase", "{", "@", "}", "// console", "string bon = Jeton(\"3\", \"Tison\", \"arbre\"), autre = Jeton(\"3\", \"Tison\", \"directeur\", cle: \"une-autre-cire-tout-a-fait-quelconque\");", "string gratte = bon.Split('.')[0] + \".\" + autre.Split('.')[1] + \".\" + bon.Split('.')[2];", "Visiter(\"GET /api/coulisses\"); Porter(bon); Visiter(\"GET /api/coulisses\"); Porter(gratte); Visiter(\"GET /api/coulisses\");"] },
      indices: [
        "Sans billet : « je ne sais pas qui tu es ».",
        "La signature protège tout ce qu'il y a dans le billet.",
        "Un billet gratté ne vaut pas mieux que pas de billet du tout."
      ],
      reussite: "La cire se fend avec un petit bruit sec. Le nuage pleut un peu, de honte. « Mais alors, dit Tison lentement, si quelqu'un a un billet… c'est <em>vraiment</em> lui. — Toujours », dit Pacotille.",
      trouve: "Contenu modifié : la signature ne correspond plus, 401. On peut lire un jeton, pas le falsifier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ce soir, chaque spectateur recevra le sien, à l'entrée, et le montrera au premier rang. Tu te places près de la rampe. Il ne te manque que la fenêtre qui lira les billets.",
      demande: "En trois lignes : exige un jeton ; réponds à GET <code>\"moi\"</code> ; méthode <code>string Moi()</code>, qui rend le claim <code>\"name\"</code> de <code>User</code>.",
      montre: ["[ApiController]", "[Route(\"api/billets\")]", "public class BilletsController : ControllerBase", "{", "    @", "}"],
      reponses: ["[Authorize]\n[HttpGet(\"moi\")]\npublic string Moi() => User.FindFirstValue(\"name\");", "[Authorize]\n[HttpGet(\"moi\")]\npublic string Moi() => User.FindFirstValue(\"name\")!;", "[HttpGet(\"moi\")]\n[Authorize]\npublic string Moi() => User.FindFirstValue(\"name\");", "[Authorize]\n[HttpGet(\"moi\")]\npublic string Moi()\n{\n    return User.FindFirstValue(\"name\");\n}", "[Authorize, HttpGet(\"moi\")]\npublic string Moi() => User.FindFirstValue(\"name\");"],
      faux: [
        { t: "[HttpGet(\"moi\")]\npublic string Moi() => User.FindFirstValue(\"name\");", non: "La fenêtre s'ouvre à n'importe qui, même sans billet. Il manque l'étiquette qui l'exige." },
        { t: "[Authorize]\n[HttpGet(\"moi\")]\npublic string Moi(string name) => name;", non: "Tu crois le visiteur sur parole ! Lis le nom dans le <em>jeton</em>." },
        { t: "[Authorize]\n[HttpGet(\"moi\")]\npublic string Moi() => User.FindFirstValue(ClaimTypes.Role);", non: "Ça, c'est le rôle. On te demande le nom." },
        { t: "[AllowAnonymous]\n[HttpGet(\"moi\")]\npublic string Moi() => User.FindFirstValue(\"name\");", non: "« Entrée libre. » C'est exactement le contraire." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "sans billet : 401\nplace 12 : Monsieur le Maire\nplace 7 : Églantine Siphon", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Guichet.cs", "@", "// console", "Console.WriteLine(\"sans billet : \" + Texte(\"GET /api/billets/moi?name=nuage\"));", "Porter(Jeton(\"12\", \"Monsieur le Maire\", \"spectateur\")); Console.WriteLine(\"place 12 : \" + Texte(\"GET /api/billets/moi\"));", "Porter(Jeton(\"7\", \"Églantine Siphon\", \"spectatrice\")); Console.WriteLine(\"place 7 : \" + Texte(\"GET /api/billets/moi\"));"] },
      indices: [
        "L'étiquette qui exige un jeton valide : <code>[Authorize]</code>.",
        "Puis celle du verbe, avec l'adresse entre guillemets.",
        "Et dans la méthode : <code>User.FindFirstValue(…)</code>."
      ],
      reussite: "La vieille dame te tend son billet, sans quitter la scène des yeux. Tu le passes à la fenêtre. Tu lis. Tu relis. Tu regardes la cire : elle est intacte. C'est vraiment elle."
    }
  ],
  fin: "<em>Églantine Siphon.</em> É. S. Au fond de la salle, près de la sortie de secours, debout comme tous les soirs, un pompier regarde le dragon mourir. Il s'appelle Placide. C'est brodé sur sa veste. <em>P. Siphon.</em>",
  acquis: "Tu sais lire un jeton, comprendre ce que protège sa signature, et fermer une route à qui n'en a pas.",
  suite: "P. S. Il est là. Il n'est pas en retard : il est debout, à douze mètres de sa place, tous les soirs depuis six ans. Et elle ne le sait pas. Elle garde son manteau, une chaise, et un billet, pour quelqu'un qui est déjà dans la salle."
};
