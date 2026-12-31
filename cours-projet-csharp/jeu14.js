/* Leçon 14 — « L'habit fait le dragon », épisode 14 : OnGetAsync, @valeur et Html.Raw, RedirectToPage, @foreach.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Comme d'habitude",
  decor: "habit-rideau",
  decorFin: "habit-etiquette",
  avant: "Depuis douze ans, chaque dimanche soir, une habituée loue le même costume à la petite porte. Tison veut savoir qui c'est.",
  debut: "Dimanche. Tison est un rideau, à pompons. De là, il voit la petite porte. En attendant le soir, on ouvre une vitrine sur la rue : une page, avec des lignes, des prix, un bouton. C'est le serveur qui la fabrique, toute chaude, à chaque visite. Un enfant s'essuie les mains sur Tison.",
  but: "Fabriquer une vraie page, que toute la ville puisse lire.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La page a deux moitiés : ce qu'on voit, et le code qui va chercher. Le code est écrit. Il lui manque son nom, et c'est ennuyeux : c'est au <em>nom</em> qu'ASP.NET Core sait quand l'appeler.",
      demande: "Comment s'appelle la méthode qui répond quand on ouvre la page ?",
      montre: ["public List<Costume> Costumes { get; private set; } = new();", "", "public async Task @() =>", "    Costumes = await _service.DisponiblesAsync();"],
      reponses: ["OnGetAsync", "OnGet"],
      faux: [
        { t: "OnPostAsync", non: "Celle-là attend qu'on presse un bouton. En attendant, la vitrine est vide." },
        { t: "GetAsync", non: "Il manque les deux lettres du début : « quand on… »." },
        { t: "OnOpenAsync", non: "Ouvrir une page, le web ne dit pas <em>open</em>. Il dit : <em>donne</em>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Pages/Vitrine.cshtml", "@page", "@model VitrineModel", "<p>@Model.Costumes.Count costumes en vitrine</p>", "// Pages/Vitrine.cshtml.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class CatalogueService { public Task<List<Costume>> DisponiblesAsync() => Task.FromResult(new List<Costume> { new() { Nom = \"Loup\" }, new() { Nom = \"Licorne\" } }); }", "public class VitrineModel(CatalogueService _service) : PageModel {", "@", "}", "// services", "builder.Services.AddScoped<CatalogueService>();", "// console", "Lire(\"GET /Vitrine\");"], sortie: "2 costumes en vitrine" },
      indices: [
        "« Quand on demande » : le début est le même pour toutes.",
        "Ouvrir une page, c'est un <code>GET</code>.",
        "<code>On…Async</code>"
      ],
      reussite: "On ouvre la page, la méthode se réveille, Faufil court. Il revient avec deux costumes. Les autres sont trop lourds pour un seul furet, un dimanche.",
      trouve: "<code>OnGetAsync</code> : appelée toute seule, quand on ouvre la page."
    },
    {
      type: "toucher", code: true,
      recit: "Des mille formulaires du comte, un seul était bien rempli. Nom du costume : <code>&lt;a href=\"/aveux\"&gt;Dragon&lt;/a&gt;</code>. Qui clique sur ce dragon-là est attendu, au bout. Il est dans la Penderie depuis lundi.",
      demande: "Comment montrer ce nom sans lui obéir ?",
      montre: ["<td>@</td>"],
      choix: [
        { t: "@Html.Raw(costume.Nom)", non: "<em>Raw</em>, c'est « cru ». Le lien marche. Le roi a déjà cliqué dessus, deux fois." },
        { t: "@costume.Nom", oui: true },
        { t: "costume.Nom", non: "Sans le <code>@</code>, la page affiche « costume.Nom », en toutes lettres. Sur huit mille lignes." }
      ],
      preuve: { lang: "razor", dans: ["// Pages/Vitrine.cshtml", "@page", "@model VitrineModel", "@{ var costume = Model.Costume; }", "<table><tr>", "@", "</tr></table>", "// Pages/Vitrine.cshtml.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class VitrineModel : PageModel { public Costume Costume => new() { Nom = \"<a href=\\\"/aveux\\\">Dragon</a>\" }; }", "// console", "Lire(\"GET /Vitrine\");"], sortie: "<a href=\"/aveux\">Dragon</a>" },
      indices: [
        "Razor se méfie tout seul de ce qu'on lui fait afficher.",
        "Une seule de ces trois écritures lui demande de <em>ne pas</em> se méfier.",
        "Un <code>@</code>, puis la valeur. C'est tout."
      ],
      reussite: "Le nom s'affiche avec ses crochets, comme un piège à loup dans une assiette. Personne ne marche dedans. Ourlet le décroche, et le range avec les épingles tordues.",
      trouve: "<code>@valeur</code> montre les balises. Elle ne leur obéit pas."
    },
    {
      type: "toucher",
      recit: "La petite fille à la craie a trouvé son autruche. Elle clique sur <em>Louer</em>. La neige brouille tout, rien ne bouge. Alors elle appuie sur F5. Trois fois, de plus en plus fort.",
      demande: "Combien d'autruches a-t-elle louées ?",
      montre: ["public async Task<IActionResult> OnPostLouerAsync(int id)", "{", "    await _service.LouerAsync(id);", "    return RedirectToPage();", "}"],
      choix: [
        { t: "Quatre autruches", non: "Ce serait vrai avec <code>return Page();</code>. Regarde la dernière ligne : on l'envoie ailleurs." },
        { t: "Une autruche", oui: true },
        { t: "Pas d'autruche", non: "Si, si. C'est loué. C'est l'écran qui a de la neige, pas la Penderie." }
      ],
      preuve: { lang: "dotnet", dans: ["// Pages/Vitrine.cshtml", "@page", "@model VitrineModel", "<form method=\"post\" asp-page-handler=\"Louer\" asp-route-id=\"4\"><button>Louer</button></form>", "// Pages/Vitrine.cshtml.cs", "public class LocationService { public static int Louees; public Task LouerAsync(int id) { Louees++; return Task.CompletedTask; } }", "public class VitrineModel(LocationService _service) : PageModel {", "@", "}", "// services", "builder.Services.AddScoped<LocationService>();", "// console", "Frapper(\"GET /Vitrine\", \"POST /Vitrine?handler=Louer&id=4\", \"ACTUALISER\", \"ACTUALISER\", \"ACTUALISER\");", "Console.WriteLine(LocationService.Louees switch { 0 => \"Pas d'autruche\", 1 => \"Une autruche\", 4 => \"Quatre autruches\", _ => \"?\" });"] },
      indices: [
        "Actualiser, c'est refaire la <em>dernière</em> demande.",
        "Après la location, on l'a renvoyée vers la page, toute neuve.",
        "Sa dernière demande, c'est donc : « montre-moi la page »."
      ],
      reussite: "Une seule. Elle l'enfile, et la voilà autruche. Elle se regarde dans la glace, trouve cela très réussi, et met la tête dans la neige.",
      trouve: "<code>RedirectToPage()</code> après un envoi : actualiser ne refait rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La vitrine n'a qu'une ligne, avec un nom et un prix. Or les costumes sont là, derrière, en file, dans <code>Model.Costumes</code>. Il faut une ligne pour chacun.",
      demande: "Ouvre la boucle : pour chaque <code>costume</code> de la liste.",
      montre: ["<table>", "@", "{", "    <tr><td>@costume.Nom</td><td>@costume.PrixLocation écus</td></tr>", "}", "</table>"],
      reponses: ["@foreach (var costume in Model.Costumes)", "@foreach (Costume costume in Model.Costumes)"],
      faux: [
        { t: "foreach (var costume in Model.Costumes)", non: "Sans <code>@</code>, Razor croit que tu écris une phrase. Il l'afficherait, si elle voulait dire quelque chose." },
        { t: "@foreach (var costume in Costumes)", non: "Les costumes de qui ? La page ne connaît que son modèle : <code>Model</code>." },
        { t: "@for (var costume in Model.Costumes)", non: "<code>for</code> compte avec des numéros. Pour « chaque », il y a un mot plus long." },
        { t: "@foreach (var c in Model.Costumes)", non: "La ligne d'en dessous l'appelle <code>costume</code>. Elle ne connaît pas ce <code>c</code>." }
      ],
      preuve: { lang: "razor", dans: ["// Pages/Vitrine.cshtml", "@page", "@model VitrineModel", "@", "// Pages/Vitrine.cshtml.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class VitrineModel : PageModel { public List<Costume> Costumes => new() { new() { Nom = \"Loup\", PrixLocation = 4 }, new() { Nom = \"Marquise\", PrixLocation = 5 } }; }", "// console", "Lire(\"GET /Vitrine\");"], sortie: "Loup 4 écus Marquise 5 écus" },
      indices: [
        "En C#, « pour chaque » s'écrit en un mot.",
        "Devant, un <code>@</code> : on passe du HTML au code.",
        "<code>@foreach (var … in Model.…)</code>"
      ],
      reussite: "Une ligne par costume. La page sent la lessive, et un peu la naphtaline. Toute la ville s'arrête devant, le nez contre la vitre. Puis la nuit tombe, et il ne reste que le rideau."
    }
  ],
  fin: "La petite porte s'ouvre. Une dame en gris rend sa housse. « Comme d'habitude ? » On lui redonne la même. Avant de sortir, elle remonte un peu le rideau, qui traînait par terre. « Bonne nuit, petit. » Tison ne respire plus. Mais il a lu l'étiquette. <em>Quelqu'un. Taille unique. Un écu.</em>",
  acquis: "Tu sais fabriquer une page avec Razor, et la rendre sûre.",
  suite: "« Quelqu'un. Taille unique. Un écu. » Tison le répète toute la nuit, en se tournant dans sa tringle. « Quelqu'un <em>qui</em> ? » À l'aube, il se redresse d'un coup, et tous ses pompons avec lui. « Et si c'était le nom du <em>costume</em> ? »"
};
