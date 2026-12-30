/* Leçon 8 — « Contre vents et petites marées », épisode 8 : dire ce qui est permis, Range, un message neutre, le couple (code, message).
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "On ne mange pas les rochers",
  decor: "marees-averse",
  decorFin: "marees-chaine",
  avant: "Le guichet des vents est ouvert aux douze bateaux. La capitaine a perdu <em>L'Hirondelle</em>, il y a vingt ans, faute de l'avoir essayée.",
  debut: "Samedi. <em>Crac. Crac. Crac.</em> Ça vient d'en haut. De gros rochers dorés tombent dans la mer, et ils flottent. « L'orage a la bouche pleine, dit Vigie. — Mets ton casque. » Tison jure qu'il n'a rien goûté. Il a des miettes jusqu'aux oreilles.",
  but: "Trier ce qui entre au guichet, et n'en dire que le nécessaire.",
  etapes: [
    {
      type: "toucher",
      recit: "Depuis hier, on dépose de tout au guichet : des vents sans nom, des prix négatifs, un poisson. Tison dresse la liste des choses interdites. Il en est à la page neuf.",
      demande: "Quelle pancarte faut-il accrocher ?",
      choix: [
        { t: "Interdit : les poissons, les rochers, les prix négatifs…", non: "Et les trompettes ? Et les chaussures ? Cette liste-là n'a pas de fin." },
        { t: "On prend un nom, un prix, un stock. Rien d'autre", oui: true },
        { t: "Merci de faire attention", non: "Pavois a lu la pancarte. Il revient avec un second poisson." }
      ],
      indices: [
        "Ce qui est dangereux ne se compte pas.",
        "Ce qui est permis, si.",
        "Dis ce que tu acceptes, et refuse tout le reste."
      ],
      reussite: "La pancarte tient sur une ligne. Les neuf pages de Tison servent à éponger le pont. Le poisson est rendu à la mer, vexé, mais en bonne santé.",
      trouve: "On décrit ce qui est permis. Tout le reste est refusé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un vent existe en douze exemplaires au plus, un par bateau. Zéro, c'est permis : il n'y en a plus, voilà tout. Mais « moins un », ça ne veut rien dire, et la <em>Moule</em> vient de l'écrire.",
      demande: "Écris l'étiquette qui borne le stock.",
      montre: ["public record CreerVentDto(", "    [Required, StringLength(200)] string Nom,", "    [@] int StockLocation);"],
      reponses: ["Range(0, 12)"],
      faux: [
        { t: "Range(1, 12)", non: "Zéro est permis ! Un vent tout sorti reste un vent." },
        { t: "Range(12)", non: "Une borne en haut, d'accord. Et en bas ? La <em>Moule</em> insiste." },
        { t: "StringLength(12)", non: "Elle mesure les <em>textes</em>. Un nombre n'a pas de longueur. Elle s'étrangle." },
        { t: "Required", non: "« Moins un » est bien rempli. Il est seulement absurde." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "@", "[ApiController, Route(\"api/vents\")] public class VentsController : ControllerBase { [HttpPost] public IActionResult Creer(CreerVentDto dto) => StatusCode(201); }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddControllers(); var app = builder.Build(); app.MapControllers(); app.Run();", "// console", "Console.WriteLine(string.Join(\", \", new[] { 0, 12, -1, 13 }.Select(n => n + \" : \" + Texte(\"POST /api/vents {\\\"nom\\\":\\\"Bise\\\",\\\"stockLocation\\\":\" + n + \"}\")[..3])));"], sortie: "0 : 201, 12 : 201, -1 : 400, 13 : 400" },
      indices: [
        "« Intervalle », en anglais.",
        "Deux nombres entre parenthèses : le plus petit permis, le plus grand permis.",
        "Le plus petit, c'est « plus rien »."
      ],
      reussite: "Moins un : 400, et la méthode n'a même pas commencé. La <em>Moule</em> s'excuse : elle voulait <em>rendre</em> un vent. On lui montre l'autre guichet.",
      trouve: "<code>[Range(a, b)]</code> : hors des bornes, c'est 400, sans rien écrire de plus."
    },
    {
      type: "toucher", code: true,
      recit: "La base a eu une absence. Une seconde. Elle en revient avec une erreur très, très détaillée : son adresse, son port, et même son mot de passe. Au guichet, le client tend le cou.",
      demande: "Que lui répond-on ?",
      montre: ["var (code, msg) = ex switch {", "    KeyNotFoundException => (404, \"Introuvable\"),", "    _                    => (500, @)", "};"],
      choix: [
        { t: "ex.Message", non: "« Refusé à bdd:3306, mot de passe embruns. » Merci, dit le client. Il a noté." },
        { t: "ex.ToString()", non: "Le message, et en prime le plan de la maison, pièce par pièce." },
        { t: "\"Erreur interne\"", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class StockInsuffisantException : Exception { public StockInsuffisantException(string message) : base(message) { } }", "// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.UseExceptionHandler(a => a.Run(async ctx => { var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;", "@", "ctx.Response.StatusCode = code; await ctx.Response.WriteAsJsonAsync(new { erreur = msg }); }));", "app.MapGet(\"/vents\", string () => throw new Exception(\"Refusé à bdd:3306, mot de passe embruns\"));", "app.Run();", "// console", "Lire(\"GET /vents\");"], sortie: "500 {\"erreur\":\"Erreur interne\"}" },
      indices: [
        "Le détail t'est utile, à toi. Pas à lui.",
        "Pour toi, il y a le journal du bord.",
        "Une phrase qui n'apprend rien à personne."
      ],
      reussite: "Le client hausse les épaules, et s'en va. Le détail est au journal, où la capitaine le lira. « Un bon marin ne crie pas où est le trou », dit-elle.",
      trouve: "L'inattendu : un message neutre dehors, le détail au journal."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Zéphyr est encore sorti : il est timide, mais très demandé. Là, au contraire, il faut tout dire. C'est un <em>conflit</em>, et l'on répète mot pour mot ce que dit l'exception. Celle-là, on l'a écrite nous-mêmes.",
      demande: "Écris le couple : le code du conflit, puis le message de e.",
      montre: ["var (code, msg) = ex switch {", "    StockInsuffisantException e => @,", "    KeyNotFoundException        => (404, \"Introuvable\"),", "    _                           => (500, \"Erreur interne\")", "};"],
      reponses: ["(409, e.Message)"],
      faux: [
        { t: "409, e.Message", non: "Un couple se tient par les parenthèses." },
        { t: "(404, e.Message)", non: "Zéphyr existe ! Il est seulement sorti. C'est un autre code." },
        { t: "(409, \"Erreur interne\")", non: "Le bon code, mais tu caches ce que le client <em>doit</em> savoir." },
        { t: "(e.Message, 409)", non: "Dans l'autre ordre : d'abord le nombre." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class StockInsuffisantException : Exception { public StockInsuffisantException(string message) : base(message) { } }", "// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.UseExceptionHandler(a => a.Run(async ctx => { var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;", "@", "ctx.Response.StatusCode = code; await ctx.Response.WriteAsJsonAsync(new { erreur = msg }); }));", "app.MapGet(\"/zephyr\", string () => throw new StockInsuffisantException(\"Plus de Zéphyr\"));", "app.Run();", "// console", "Lire(\"GET /zephyr\");"], sortie: "409 {\"erreur\":\"Plus de Zéphyr\"}" },
      indices: [
        "Regarde les deux lignes d'en dessous : même forme.",
        "Le conflit, c'est dans les quatre cents, un peu après « introuvable ».",
        "Puis <code>e.Message</code>."
      ],
      reussite: "« Plus de Zéphyr », lit le client. Il a l'air presque content : au moins, il sait. Il demande Bise. Elle l'embrasse, et il s'envole avec son chapeau."
    }
  ],
  fin: "La pluie cesse d'un coup. « <em>Qui tire la Chaîne…</em> » La capitaine s'arrête net, et la montre du doigt. Au milieu de la mer, une chaîne, à grosses boules d'argent, plonge tout droit. Personne n'en a vu le bout. « On n'y touche pas. » <em>Fffff.</em>",
  acquis: "Tu sais dire ce qui est permis, et te taire quand il le faut.",
  suite: "Dans la nuit de samedi à dimanche, une lune se lève. Elle est verte. Puis une autre, juste à côté. Elles sont rondes, elles sont belles. Elles <em>regardent</em>."
};
