/* Leçon 7 — « L'habit fait le dragon », épisode 7 : [Route], [HttpGet("{id}")], le DTO, Select.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Rien à déclarer",
  decor: "habit-cactus",
  decorFin: "habit-parapluie",
  avant: "Le comte de Revers, qui traque un dragon, exige de pouvoir interroger la Penderie depuis son bureau.",
  debut: "Dimanche. Maison fermée, et Tison est un cactus. « Au moins, on ne me caressera pas. » Le roi l'ordonne : on ouvre une API. Une porte sur la rue, où l'on pose une question, et d'où sort une fiche. N'importe qui peut la lire. Le comte a déjà taillé trois crayons.",
  but: "Ouvrir une API qui répond à tout le monde, sans trahir personne.",
  etapes: [
    {
      type: "ecrire",
      recit: "Une porte sur la rue, il lui faut une adresse. On ne l'a pas écrite en entier : <code>[controller]</code> prend le nom de la classe, et laisse tomber son suffixe. Le facteur, M. Galon, attend, la main sur le heurtoir.",
      demande: "À quelle adresse faut-il frapper ?",
      montre: ["[ApiController]", "[Route(\"api/[controller]\")]", "public class CostumesController : ControllerBase", "{", "    [HttpGet]", "    public string Lister() => \"huit mille costumes\";", "}"],
      reponses: ["/api/costumes", "api/costumes"],
      faux: [
        { t: "/api/controller", non: "Les crochets disent : « remplace-moi ». Par le nom de la classe, sans son suffixe." },
        { t: "/api/costumescontroller", non: "Trop long. Le mot <em>Controller</em> reste au vestiaire." },
        { t: "/costumes", non: "Il manque le début : l'attribut commence par quelque chose." }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "@", "// console", "foreach (string a in new[] { \"/api/controller\", \"/api/costumescontroller\", \"/costumes\", \"/api/costumes\" }) if (Texte(\"GET \" + a) == \"huit mille costumes\") Console.WriteLine(a);"], sortie: "/api/costumes" },
      indices: [
        "L'adresse a deux morceaux, comme dans <code>[Route]</code>.",
        "Le premier est écrit tel quel. Le second vient du nom de la classe.",
        "CostumesController, sans « Controller »."
      ],
      reussite: "M. Galon frappe, et la porte lui récite huit mille costumes. Il écoute jusqu'au bout, par politesse. Les bassets se sont assis à ses pieds. Il fait bon, près de lui.",
      trouve: "<code>api/[controller]</code> : le nom de la classe, sans son suffixe."
    },
    {
      type: "toucher", code: true,
      recit: "Une petite fille veut voir le loup. Un seul, le numéro 3, pas les huit mille. Elle a dessiné l'adresse à la craie sur le trottoir : <code>/api/costumes/3</code>.",
      demande: "Quelle étiquette ouvre cette porte-là ?",
      montre: ["@", "public string Un(int id) => _service.Nom(id);"],
      choix: [
        { t: "[HttpGet]", non: "Elle ouvre la grande porte, celle de toute la liste. Le 3 reste dehors." },
        { t: "[HttpGet(\"{id}\")]", oui: true },
        { t: "[HttpPost(\"{id}\")]", non: "405. <em>Post</em>, c'est pour déposer. Elle a les mains vides : elle regarde." }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "public class CatalogueService { public string Nom(int id) => id == 3 ? \"Loup\" : \"?\"; }", "[ApiController] [Route(\"api/[controller]\")] public class CostumesController(CatalogueService _service) : ControllerBase {", "@", "}", "// services", "builder.Services.AddScoped<CatalogueService>();", "// console", "Visiter(\"GET /api/costumes/3\");"], sortie: "Loup" },
      indices: [
        "Regarder, c'est quel verbe ?",
        "Le 3 change à chaque fois. On lui garde une place, entre accolades.",
        "Le nom entre accolades est celui du paramètre."
      ],
      reussite: "Le loup. Elle lui fait coucou. Elle efface le 3, dessine un 4, et trouve une autruche. Elle y est encore à midi.",
      trouve: "<code>{id}</code> dans l'adresse devient le paramètre <code>id</code>."
    },
    {
      type: "toucher",
      recit: "Voilà le comte, enfin, à son bureau. Il souffle sur ses gants, choisit un crayon, et demande le numéro 3. Dans la base, il y a tout : ce qu'on l'a payé, ce qu'il en reste, et qui l'a pris.",
      demande: "Que reçoit-il ?",
      montre: ["CostumeDto Fiche(Costume c) => new CostumeDto(", "    c.Id, c.Nom, c.PrixLocation, c.StockLocation > 0);", "", "public record CostumeDto(int Id, string Nom,", "    decimal PrixLocation, bool Disponible);"],
      choix: [
        { t: "{\"id\":3,\"nom\":\"Loup\",\"prixLocation\":4,\"disponible\":true}", oui: true },
        { t: "{\"id\":3,\"nom\":\"Loup\",\"prixLocation\":4,\"stockLocation\":2}", non: "Il compterait les cintres, un par un, tous les soirs. La fiche dit oui ou non. Pas combien." },
        { t: "{\"id\":3,\"nom\":\"Loup\",\"prixLocation\":4,\"client\":\"Mlle Percale\"}", non: "C'est exactement ce qu'il espère. Mais la fiche n'a pas de case pour ça." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.MapGet(\"/api/costumes/{id}\", (int id) => Fiche(new Costume { Id = id, Nom = \"Loup\", PrixAchat = 40, PrixLocation = 4, StockLocation = 2, StockVente = 1 }));", "app.Run();", "@", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "// console", "Lire(\"GET /api/costumes/3\");"] },
      indices: [
        "Regarde les quatre cases du <code>record</code>.",
        "Ce qui n'a pas de case ne sort pas de la maison.",
        "La dernière case est un <code>bool</code>."
      ],
      reussite: "Un nom, un prix, un oui. Il retourne la feuille. Le dos est blanc. Il la tient devant la fenêtre, contre le jour. Rien.",
      trouve: "Ce qui n'est pas dans le DTO ne sort pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La liste entière, maintenant. Chaque costume passe sur le tapis, et ressort en fiche. « Il en reste deux » doit devenir « oui ». « Il n'en reste pas » doit devenir « non ».",
      demande: "Complète la dernière case : est-il disponible à la location ?",
      montre: ["var fiches = costumes.Select(c =>", "    new CostumeDto(c.Id, c.Nom,", "        c.PrixLocation, @));"],
      reponses: ["c.StockLocation > 0", "c.StockLocation >= 1", "c.StockLocation != 0"],
      faux: [
        { t: "c.StockLocation", non: "Tu lui donnes un nombre. La case attend <code>true</code> ou <code>false</code>." },
        { t: "StockLocation > 0", non: "Le stock de quel costume ? Celui qui passe sur le tapis s'appelle <code>c</code>." },
        { t: "c.StockVente > 0", non: "Il est à <em>vendre</em>, oui. Ce n'est pas la question." },
        { t: "true", non: "« Oui », pour tout. Tison a encore touché au code." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public record CostumeDto(int Id, string Nom, decimal PrixLocation, bool Disponible);", "// Program.cs", "var costumes = new[] { new Costume { Id = 3, Nom = \"Loup\", StockLocation = 2 }, new Costume { Id = 4, Nom = \"Autruche\", StockVente = 5 } };", "@", "foreach (var f in fiches) Console.WriteLine($\"{f.Nom} : {(f.Disponible ? \"oui\" : \"non\")}\");"], sortie: "Loup : oui\nAutruche : non" },
      indices: [
        "Une comparaison donne un « oui » ou un « non ».",
        "Le costume <code>c</code>, un point, son stock de <em>location</em>.",
        "Plus grand que zéro."
      ],
      reussite: "Huit mille fiches, huit mille oui et non. Le comte les lit toutes. À la dernière, son crayon n'a plus de mine, et il ne sait rien."
    }
  ],
  fin: "« Loup, quatre écus, disponible. Et le <em>client</em> ? » La fiche ne le dit pas. Elle ne le dira jamais. Ce soir-là, à la petite porte, Madame Popeline reprend une housse grise, et la rend aussitôt. « Comme d'habitude ? » Quelqu'un hoche la tête, sous son parapluie.",
  acquis: "Tu sais ouvrir une API, et choisir ce qu'elle montre.",
  suite: "« Puisqu'on me laisse écrire, dit le comte, j'écris. » Nom du costume : rien. Prix : moins douze. Il se moque bien qu'on accepte. Il attend que la machine <em>tombe</em>. Une machine qui tombe raconte sa vie."
};
