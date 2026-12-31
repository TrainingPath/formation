/* Leçon 4 — « Le méchant ne salue pas », épisode 4 : le premier contrôleur, les routes, le JSON.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Le guichet",
  decor: "scene-guichet",
  decorFin: "scene-places",
  avant: "La nuit, quelqu'un entre au Magasin à 2 h 04. Quelqu'un d'autre y entre à 3 h 05. Siphon, le pompier, propose de chercher du côté des spectateurs.",
  debut: "On ne va pas interroger quatre cents personnes une par une. Ils ont tous un billet, et la caisse sait tout. Il manque seulement un guichet : une petite fenêtre, une adresse, et quelqu'un derrière qui répond. Toujours dans la même langue. Pacotille t'apporte un guichet neuf. Il est livré sans étiquettes.",
  but: "Ouvre un guichet qui sache dire qui est assis où.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On frappe au guichet : <em>GET</em>. Cela veut dire : « donnez-moi à lire. » La méthode est là, derrière la vitre, prête à répondre. Mais personne ne lui a dit que c'était pour elle.",
      demande: "Quelle étiquette colles-tu dessus ?",
      montre: ["[ApiController]", "[Route(\"api/places\")]", "public class PlacesController : ControllerBase", "{", "    @", "    public List<string> Toutes()", "    {", "        return new List<string> { \"place 1\", \"place 2\" };", "    }", "}"],
      choix: [
        { t: "[HttpPost]", non: "Celle-là, c'est pour ceux qui apportent quelque chose. On te répond : 405, pas par ici." },
        { t: "[HttpGet]", oui: true },
        { t: "[ApiController]", non: "Elle est déjà collée, sur la classe. Elle dit « je suis un guichet », pas « je réponds à qui »." }
      ],
      preuve: { lang: "dotnet", sortie: "200 [\"place 1\",\"place 2\"]", dans: ["// Controllers/PlacesController.cs", "@", "// console", "Visiter(\"GET /api/places\");"] },
      indices: [
        "Le geste du visiteur a un nom : lire.",
        "Une étiquette par verbe : <code>[Http…]</code>",
        "GET, sans majuscules : <code>Get</code>."
      ],
      reussite: "La vitre se lève. Une main tend une liste. Au guichet, tout ce qui sort est écrit en JSON : Tison trouve que cela fait beaucoup de crochets, pour deux chaises.",
      trouve: "<code>[HttpGet]</code> : cette méthode répond aux GET. Ce qu'elle rend devient du JSON, tout seul."
    },
    {
      type: "toucher", code: true,
      recit: "Le guichet est peint, vitré, étiqueté. On frappe. « 404. » On frappe plus fort. « 404. » Il est là, pourtant ! Tison passe la patte derrière : aucun couloir n'y mène.",
      demande: "Quelle ligne manque dans <code>Program.cs</code> ?",
      montre: ["var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "var app = builder.Build();", "@", "app.Run();"],
      choix: [
        { t: "app.MapControllers();", oui: true },
        { t: "app.UseRouting();", non: "Un panneau « guichets », très joli. Il ne dit toujours pas où ils sont." },
        { t: "builder.Build();", non: "Un second théâtre, derrière le premier. Le guichet n'y est pas non plus." }
      ],
      preuve: { lang: "dotnet", sortie: "200 [7,8]", dans: ["@", "// Scene.cs", "[ApiController, Route(\"api/places\")]", "public class PlacesController : ControllerBase { [HttpGet] public int[] Toutes() => new[] { 7, 8 }; }", "// console", "Visiter(\"GET /api/places\");"] },
      indices: [
        "Les contrôleurs sont déclarés. Sont-ils reliés à des adresses ?",
        "C'est une ligne que tu as écrite le premier soir.",
        "<code>Map</code> : tracer la carte."
      ],
      reussite: "Un couloir se déroule, avec des flèches au sol. « Ah, dit Madame Tringle. C'est donc à cela que servait cette ligne. » Vingt ans qu'elle faisait le tour par la cour.",
      trouve: "Sans <code>app.MapControllers()</code>, les contrôleurs existent, et aucune adresse n'y mène : 404 partout."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu demandes à voir une vraie place. En C#, les noms ont des majuscules. En JSON, le guichet les écrit à la mode des visiteurs : la première lettre devient petite. La dame de la caisse y tient beaucoup.",
      demande: "Que tend le guichet ?",
      montre: ["// Controllers/PlaceController.cs", "[ApiController]", "[Route(\"api/[controller]\")]", "public class PlaceController : ControllerBase", "{", "    [HttpGet]", "    public Place Une() => new Place { Numero = 8, EstLibre = true };", "}", "// GET api/place"],
      reponses: ["{\"numero\":8,\"estLibre\":true}"],
      faux: [
        { t: "{\"Numero\":8,\"EstLibre\":true}", non: "Presque. En JSON, la première lettre des noms est minuscule." },
        { t: "{\"numero\":8,\"estlibre\":true}", non: "Seule la première lettre change. Le <code>L</code> de <code>Libre</code> reste grand." },
        { t: "{numero:8,estLibre:true}", non: "En JSON, les noms sont entre guillemets." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "public class Place { public int Numero { get; set; } public bool EstLibre { get; set; } }", "// console", "Lire(\"GET /api/place\");"] },
      indices: [
        "Un objet : des accolades, et des paires <code>\"nom\":valeur</code>.",
        "Les noms perdent leur première majuscule, et rien d'autre.",
        "Un nombre et un booléen n'ont pas de guillemets."
      ],
      reussite: "La place 8 est libre. « Libre ? s'étonne la caisse. Elle est vendue. Tous les soirs. » Elle vérifie. « Vendue, et libre. C'est curieux, dit comme ça. »",
      trouve: "<code>[controller]</code> : le nom de la classe, sans « Controller ». Et <code>EstLibre</code> devient <code>estLibre</code> en JSON."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te faut toute la salle. La liste des places est au Magasin : le contrôleur l'a demandée dans son constructeur, comme il se doit, et l'a rangée dans <code>_places</code>. Le guichet n'a plus qu'à la transmettre.",
      demande: "En deux lignes : l'étiquette, puis la méthode <code>Toutes</code>, qui rend la <code>List&lt;Place&gt;</code> donnée par <code>_places.Toutes()</code>.",
      montre: ["[ApiController]", "[Route(\"api/places\")]", "public class PlacesController : ControllerBase", "{", "    private readonly IPlaces _places;", "    public PlacesController(IPlaces places) { _places = places; }", "", "    @", "}"],
      reponses: ["[HttpGet]\npublic List<Place> Toutes() => _places.Toutes();", "[HttpGet]\npublic List<Place> Toutes() { return _places.Toutes(); }", "[HttpGet]\npublic List<Place> Toutes()\n{\n    return _places.Toutes();\n}"],
      faux: [
        { t: "public List<Place> Toutes() => _places.Toutes();", non: "Sans étiquette, elle répond à tout le monde, même à ceux qui viennent <em>supprimer</em>. Dis-lui quel geste." },
        { t: "[HttpGet]\npublic Place Toutes() => _places.Toutes();", non: "Une seule place ? Tu rends toute la liste." },
        { t: "[HttpGet]\npublic List<Place> Toutes() => new Places().Toutes();", non: "Tu refabriques les places toi-même ! Tu les as déjà reçues." },
        { t: "[HttpGet]\nprivate List<Place> Toutes() => _places.Toutes();", non: "Privée, elle reste derrière la vitre baissée. Le guichet ne sert que le public." }
      ],
      preuve: { lang: "dotnet", sortie: "200 [{\"numero\":7,\"payee\":true,\"occupee\":true},{\"numero\":8,\"payee\":true,\"occupee\":false}]\n405", dans: ["// Controllers/PlacesController.cs", "@", "public record Place(int Numero, bool Payee, bool Occupee);", "public interface IPlaces { List<Place> Toutes(); }", "public class PlacesDuSoir : IPlaces { public List<Place> Toutes() => new() { new(7, true, true), new(8, true, false) }; }", "public class Places : IPlaces { public List<Place> Toutes() => new(); }", "// services", "builder.Services.AddSingleton<IPlaces, PlacesDuSoir>();", "// console", "Visiter(\"GET /api/places\", \"DELETE /api/places\");"] },
      indices: [
        "D'abord l'étiquette de lecture, seule sur sa ligne.",
        "Puis : <code>public</code>, ce qu'elle rend, son nom, des parenthèses vides.",
        "Une flèche <code>=&gt;</code>, et l'appel à <code>_places</code>."
      ],
      reussite: "Quatre cents lignes. Vous les lisez à deux, à plat ventre sur le tapis de la régie. Presque toutes changent chaque soir. Sauf deux, côte à côte, au premier rang."
    }
  ],
  fin: "Place 7 : payée, occupée. Tous les soirs, par la même vieille dame. Place 8 : payée, elle aussi. Tous les soirs. Et vide. Tous les soirs. « Depuis quand ? » demandes-tu à la caisse. Elle remonte sa liste. Elle remonte longtemps. « Depuis toujours », dit-elle.",
  acquis: "Tu sais ouvrir une adresse, lui faire rendre des objets, et les lire en JSON.",
  suite: "Ce soir-là, depuis la régie, tu ne regardes pas le dragon mourir. Tu regardes le premier rang. La dame du 7 est penchée en avant, les mains jointes. À côté d'elle, le fauteuil vide est relevé. Elle a posé son manteau ailleurs."
};
