/* Leçon 8 — « L'habit fait le dragon », épisode 8 : [Range], [ApiController], les codes 409 et 500 dans le gestionnaire d'erreurs.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Moins douze",
  decor: "habit-juge",
  decorFin: "habit-marrons",
  avant: "L'API ne dit rien des clients. Le comte de Revers va donc lui envoyer n'importe quoi, et attendre qu'elle s'écroule.",
  debut: "Lundi. Tison est un juge, avec la perruque. « Coupable ! » dit-il à tout hasard. Les formulaires du comte arrivent par paquets de cent. Costume sans nom. Prix : moins douze. Rayon : peut-être. Quand une application tombe, elle crie parfois le nom de ses fichiers, de ses tables, de ses clients. C'est ce cri-là qu'il attend.",
  but: "Refuser ce qui est mal rempli, et tomber en silence.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Moins douze écus. » À ce prix-là, c'est la maison qui paie le client pour qu'il emporte le loup. Le loup trouve cela vexant.",
      demande: "Quelle étiquette refuse un prix pareil ?",
      montre: ["public class CreationDto", "{", "    [Required]", "    public string Nom { get; set; } = \"\";", "    [@]", "    public decimal PrixLocation { get; set; }", "}"],
      choix: [
        { t: "Required", non: "« Il doit y avoir un prix. » Il y en a un. Moins douze." },
        { t: "StringLength(4)", non: "Elle compte des lettres. Devant un nombre, elle s'effondre toute seule. Le comte applaudit." },
        { t: "Range(0.01, 9999)", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "@", "[ApiController] public class CostumesController : ControllerBase { [HttpPost(\"/api/costumes\")] public ActionResult Creer(CreationDto dto) => StatusCode(201); }", "// console", "foreach (string prix in new[] { \"-12\", \"4\" }) Console.WriteLine($\"{prix} écus : {Texte(\"POST /api/costumes {\\\"nom\\\":\\\"Loup\\\",\\\"prixLocation\\\":\" + prix + \"}\")[..3]}\");"], sortie: "-12 écus : 400\n4 écus : 201" },
      indices: [
        "Le prix est bien là. C'est sa <em>valeur</em> qui ne va pas.",
        "Du plus petit prix permis au plus grand.",
        "« Intervalle », en anglais."
      ],
      reussite: "<code>400</code> : mauvaise demande. Le loup reste à quatre écus. Il en vaut cinq, d'après lui.",
      trouve: "<code>[Range(min, max)]</code> : ni moins, ni plus."
    },
    {
      type: "toucher",
      recit: "Le formulaire suivant n'a pas de nom du tout. Au-dessus du contrôleur, il y a <code>[ApiController]</code>. Dans la méthode <code>Creer</code>, il n'y a pas le moindre <code>if</code>. Le comte tend l'oreille.",
      demande: "Que se passe-t-il ?",
      montre: ["[ApiController]", "public class CostumesController : ControllerBase", "{", "    [HttpPost(\"/api/costumes\")]", "    public ActionResult Creer(CreationDto dto)", "    {", "        Console.WriteLine(\"Creer commence\");", "        return StatusCode(201);", "    }", "}"],
      choix: [
        { t: "201 : un costume sans nom entre dans la base", non: "Ce serait vrai sans la première ligne. C'est elle qui relit." },
        { t: "400 : la méthode n'a même pas commencé", oui: true },
        { t: "La méthode commence, puis elle tombe", non: "Elle dort. Personne ne l'a réveillée pour si peu." }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "@", "public class CreationDto { [Required] public string Nom { get; set; } = \"\"; }", "// console", "Console.WriteLine(Texte(\"POST /api/costumes {\\\"nom\\\":\\\"\\\"}\")[..3]);"], sortie: "400" },
      indices: [
        "Qui lit les étiquettes de la fiche ? Pas la méthode.",
        "Le vigile est à la porte. Pas dans le salon.",
        "<code>[ApiController]</code> relit la fiche <em>avant</em> d'appeler."
      ],
      reussite: "La méthode dort encore. Le vigile a relu, froncé le sourcil, et renvoyé le papier. Le comte tend l'oreille plus fort. On entend ronfler. C'est le juge.",
      trouve: "<code>[ApiController]</code> refuse une fiche invalide avant d'appeler la méthode."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il change de méthode : il loue la dernière licorne, puis il la reloue, encore et encore. « Plus de stock ! » crie Ourlet. L'adresse existe, la fiche est bien remplie. C'est le cintre qui dit non.",
      demande: "Quel code pour ce conflit ?",
      montre: ["ctx.Response.StatusCode = ex switch", "{", "    KeyNotFoundException => 404,", "    StockInsuffisantException => @,", "    _ => 500", "};"],
      reponses: ["409"],
      faux: [
        { t: "404", non: "La licorne existe. Elle est simplement en promenade." },
        { t: "400", non: "Sa fiche est bien remplie. Pour une fois." },
        { t: "200", non: "« Tout va bien », et il repart sans licorne." },
        { t: "500", non: "Ça, c'est quand <em>nous</em> tombons. Personne n'est tombé." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.UseExceptionHandler(a => a.Run(async ctx => {", "var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;", "@", "await ctx.Response.WriteAsJsonAsync(new { erreur = \"requête non aboutie\" });", "}));", "int licornes = 1;", "app.MapPost(\"/licorne\", () => { if (licornes <= 0) throw new StockInsuffisantException(\"Plus de licorne\"); licornes--; return \"louée\"; });", "app.Run();", "public class StockInsuffisantException(string m) : Exception(m);", "// console", "foreach (int fois in new[] { 1, 2 }) Console.WriteLine(Texte(\"POST /licorne\").Split(' ')[0]);"], sortie: "louée\n409" },
      indices: [
        "Un code en quatre cents et quelques : la demande ne peut pas aboutir.",
        "Dans la leçon : « conflit d'état, stock épuisé ».",
        "Entre 408 et 410."
      ],
      reussite: "<code>409</code>, une fois, dix fois, cent fois. Toujours le même numéro, bien calme. Il y a de quoi devenir fou. Il remet ses gants. Il ne les avait pas enlevés.",
      trouve: "Stock épuisé : 409, un conflit. Introuvable : 404."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Restent les pannes qu'on n'a pas prévues. Il y en a toujours une. Pour celles-là, un seul code, et le même petit message : <em>requête non aboutie</em>. Le détail reste chez nous.",
      demande: "Ajoute la dernière ligne : tous les autres cas donnent 500.",
      montre: ["ctx.Response.StatusCode = ex switch", "{", "    KeyNotFoundException => 404,", "    StockInsuffisantException => 409,", "    @", "};"],
      reponses: ["_ => 500"],
      faux: [
        { t: "else => 500", non: "<code>else</code> va avec <code>if</code>. Ici, « tout le reste » n'a pas de nom : juste un petit trait, par terre." },
        { t: "_ => 200", non: "« Tout va très bien », dit la maison en feu." },
        { t: "500", non: "500… dans quel cas ? À gauche de la flèche, il faut dire : « tous les autres »." }
      ],
      preuve: { lang: "dotnet", affiche: true, dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.UseExceptionHandler(a => a.Run(async ctx => {", "var ex = ctx.Features.Get<IExceptionHandlerFeature>()?.Error;", "@", "await ctx.Response.WriteAsJsonAsync(new { erreur = \"requête non aboutie\" });", "}));", "app.MapGet(\"/panne\", string () => throw new InvalidOperationException(\"Impossible d'ouvrir la table Locations, chez Madame Popeline\"));", "app.Run();", "public class StockInsuffisantException(string m) : Exception(m);", "// console", "Visiter(\"GET /panne\");"], sortie: "500 {\"erreur\":\"requête non aboutie\"}" },
      indices: [
        "Un signe tout bas, qui veut dire « n'importe quoi d'autre ».",
        "Le tiret du bas, la flèche, le nombre.",
        "<code>_ =&gt; …</code>"
      ],
      reussite: "Elle est tombée. Une vraie panne ! Le comte se penche, gourmand. Il lit un numéro, et trois mots. C'est tout. Pas un nom, pas une table. Une chute très bien élevée."
    }
  ],
  fin: "Dans le bureau du comte, il fait si froid que l'encre a gelé. Il n'allume jamais le poêle. « Alors j'entrerai par la grande porte, dit-il. Avec une <em>clé</em>. » Sur le rebord de sa fenêtre, quelqu'un a posé un cornet de marrons chauds. Il le regarde longtemps.",
  acquis: "Tu sais refuser une fiche mal remplie, et traduire chaque erreur en un code.",
  suite: "Mardi, chacun aura son compte : un nom, un mot de passe, un badge. Le comte remplit déjà le sien. Profession : <em>Grand Veneur</em>. Rôle souhaité : <em>Administrateur</em>. Il a souligné deux fois."
};
