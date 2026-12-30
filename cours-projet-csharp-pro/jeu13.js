/* Leçon 13 — « Contre vents et petites marées », épisode 13 : Razor échappe, Html.Raw non, await next(), X-Frame-Options.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "La mer a un cadre",
  decor: "marees-miroir",
  decorFin: "marees-poutres",
  avant: "Pavois a acheté le Mistral, qui ne rentrera plus. La capitaine tient la barre à deux mains, et Vigie voit des choses qu'on n'écoute pas.",
  debut: "Jeudi. On glisse sur de l'argent poli. Les <em>Coquille</em> sont deux, quille contre quille. Tison salue le Tison d'en dessous, qui salue en même temps. Au loin, un rebord doré, sculpté de feuilles, fait tout le tour. « La mer a un cadre », dit Vigie. Pour une fois, personne ne lui parle de soupe.",
  but: "Montrer une page à tous, sans qu'elle obéisse à n'importe qui.",
  etapes: [
    {
      type: "toucher",
      recit: "Le Comptoir a sa page, avec un tableau et des boutons. Pavois a racheté un vent, et l'a rebaptisé <code>&lt;b&gt;PAVOIS&lt;/b&gt;</code>. Il espère bien s'y voir en gras.",
      demande: "Que lit le visiteur ?",
      montre: ["<td>@vent.Nom</td>"],
      choix: [
        { t: "<strong>PAVOIS</strong>, en gras", non: "C'est ce qu'il voulait. Mais Razor se méfie de tout ce qui a des chevrons." },
        { t: "&lt;b&gt;PAVOIS&lt;/b&gt;, avec les chevrons", oui: true },
        { t: "Rien : Razor efface les balises", non: "Il n'efface rien. Il montre tout, et n'obéit à rien." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Vent { public string Nom { get; set; } = \"\"; public string Description { get; set; } = \"\"; public decimal PrixLocation { get; set; } }", "// Controllers/VentsController.cs", "public class VentsController : Controller { public IActionResult Index() => View(new List<Vent> { new() { Nom = \"<b>PAVOIS</b>\", Description = \"<script>alert(1)</script>\", PrixLocation = 3 } }); }", "// Views/_ViewImports.cshtml", "@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers", "// Views/Vents/Index.cshtml", "@model List<Vent>", "@{ var vent = Model[0]; }", "@", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllersWithViews(); var app = builder.Build(); app.MapControllerRoute(\"d\", \"{controller}/{action=Index}/{id?}\"); app.Run();", "// console", "Lire(\"GET /Vents\");"], sortie: "<b>PAVOIS</b>" },
      indices: [
        "L'arobase colle une valeur, mais en la neutralisant.",
        "Un chevron devient un simple dessin de chevron.",
        "Le nom est donc écrit tel quel."
      ],
      reussite: "Au milieu du tableau, Pavois est là, tout nu, avec ses chevrons. Les visiteurs demandent ce que c'est. « Un nom à particules », dit Tison.",
      trouve: "<code>@valeur</code> : Razor échappe. Ce qui est écrit s'affiche, et n'agit pas."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque client peut décrire le vent qu'il a loué. Le <em>Bigorneau</em> a écrit un poème. Quelqu'un d'autre a écrit un script. Et quelque part dans la page, une ligne lui a <em>obéi</em>.",
      demande: "Touche la ligne qui obéit.",
      montre: ["@foreach (var vent in Model)", "{", "    <p>@vent.Nom</p>", "    <p>@Html.Raw(vent.Description)</p>", "    <p>@vent.PrixLocation écus</p>", "}"],
      choix: [
        { t: "<p>@vent.Nom</p>", non: "Pavois a déjà essayé par là. Il s'est cogné." },
        { t: "<p>@Html.Raw(vent.Description)</p>", oui: true },
        { t: "<p>@vent.PrixLocation écus</p>", non: "Un nombre. On n'a encore jamais vu un nombre faire le mur." }
      ],
      preuve: { lang: "dotnet", corrige: "<p>@vent.Description</p>", dans: ["// Modele.cs", "public class Vent { public string Nom { get; set; } = \"\"; public string Description { get; set; } = \"\"; public decimal PrixLocation { get; set; } }", "// Controllers/VentsController.cs", "public class VentsController : Controller { public IActionResult Index() => View(new List<Vent> { new() { Nom = \"<b>PAVOIS</b>\", Description = \"<script>alert(1)</script>\", PrixLocation = 3 } }); }", "// Views/_ViewImports.cshtml", "@addTagHelper *, Microsoft.AspNetCore.Mvc.TagHelpers", "// Views/Vents/Index.cshtml", "@model List<Vent>", "@", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllersWithViews(); var app = builder.Build(); app.MapControllerRoute(\"d\", \"{controller}/{action=Index}/{id?}\"); app.Run();", "// console", "var ecran = Console.Out; var page = new StringWriter(); Console.SetOut(page); Visiter(\"GET /Vents\"); Console.SetOut(ecran);", "Console.WriteLine(page.ToString().Contains(\"<script>\") ? \"le script part tel quel\" : \"le script est neutralisé\");"], sortie: "le script est neutralisé" },
      indices: [
        "Une seule de ces lignes demande de <em>ne pas</em> neutraliser.",
        "« Brut », « cru », en anglais.",
        "Elle montre un texte écrit par un client."
      ],
      reussite: "On retire <code>Html.Raw</code>. Le script s'affiche maintenant en toutes lettres, inoffensif, juste sous le poème. Le poème est moins bon, à vrai dire.",
      trouve: "<code>Html.Raw</code>, jamais sur ce qu'un visiteur a écrit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur chaque réponse, on colle une consigne, comme une étiquette sur un colis. Celle-ci : « Ne devine pas le type des fichiers. » Depuis, toutes nos pages sont blanches. Polies, mais blanches. Cette étape garde tout pour elle.",
      demande: "Fais-lui passer la main à l'étape suivante.",
      montre: ["app.Use(async (ctx, next) =>", "{", "    ctx.Response.Headers[\"X-Content-Type-Options\"] = \"nosniff\";", "    @", "});"],
      reponses: ["await next();", "await next(ctx);"],
      faux: [
        { t: "return;", non: "Elle s'arrête poliment. La page est toujours blanche." },
        { t: "await ctx.Next();", non: "La suite n'est pas dans la demande. On te l'a donnée à part : regarde les parenthèses du haut." },
        { t: "next;", non: "Tu la nommes, tu ne l'appelles pas." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "@", "app.MapGet(\"/\", () => \"Les vents du jour\");", "app.Run();", "// console", "Console.WriteLine(\"on lit : \" + Texte(\"GET /\"));"], sortie: "on lit : Les vents du jour" },
      indices: [
        "La fonction en reçoit deux : la demande, et la suite.",
        "On appelle la suite, et on l'attend.",
        "« Suivant », en anglais, avec des parenthèses."
      ],
      reussite: "Les vents du jour reviennent. Une chaîne, dit la capitaine, ça ne tient que si chacun passe la main. Puis elle regarde l'eau, longtemps, et ne dit plus rien.",
      trouve: "Une étape qui n'appelle pas la suivante arrête tout le monde."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette nuit, quelqu'un a découpé notre page, et l'a glissée sous la sienne. On croit cliquer chez lui, on clique chez nous. Que plus personne ne nous mette dans un cadre. L'en-tête s'appelle <code>X-Frame-Options</code>.",
      demande: "Donne-lui la valeur DENY, dans la réponse.",
      montre: ["app.Use(async (ctx, next) =>", "{", "    ctx.Response.Headers[\"Content-Security-Policy\"] = \"default-src 'self'\";", "    @", "    await next();", "});"],
      reponses: ["ctx.Response.Headers[\"X-Frame-Options\"] = \"DENY\";", "ctx.Response.Headers.XFrameOptions = \"DENY\";"],
      faux: [
        { t: "ctx.Response.Headers[\"X-Frame-Options\"] = DENY;", non: "Sans guillemets, c'est une variable. Personne ne la connaît." },
        { t: "ctx.Request.Headers[\"X-Frame-Options\"] = \"DENY\";", non: "Tu écris sur la <em>demande</em>. Le navigateur, lui, lit la réponse." },
        { t: "ctx.Response[\"X-Frame-Options\"] = \"DENY\";", non: "Une réponse n'est pas un tiroir. Les en-têtes, eux, ont le leur." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.Use(async (ctx, next) => { await next(); Console.WriteLine(\"cadre : \" + ctx.Response.Headers[\"X-Frame-Options\"]); });", "@", "app.MapGet(\"/\", () => \"Les vents du jour\");", "app.Run();", "// console", "Frapper(\"GET /\");"], sortie: "cadre : DENY" },
      indices: [
        "La ligne du dessus fait la même chose, avec un autre en-tête.",
        "Entre crochets, le nom de l'en-tête, en texte.",
        "À droite du signe « égal », « refuser », en anglais, entre guillemets."
      ],
      reussite: "Refusé. Personne ne nous encadrera. Tout au bout, le rebord doré brille quand même. « On est déjà dedans », dit Vigie."
    }
  ],
  fin: "La capitaine se penche. Sous la <em>Coquille</em> d'en bas, là où devrait être le ciel, il y a des poutres. Énormes, avec des toiles d'araignée. Elle lève la tête : trop de lumière. Elle la baisse : des poutres. « Vigie… qu'est-ce que tu vois <em>d'autre</em> ? » Vigie ouvre la bouche. <em>Fffff.</em>",
  acquis: "Tu sais montrer sans obéir, et poser tes consignes sur chaque réponse.",
  suite: "Vendredi, un mât planté droit dans la mer. Pas de bateau dessous. Tout en haut, une perle grosse comme une maison. Et sur la perle, bien sûr, Radoub. À bord, on cherche partout : la carte a disparu."
};
