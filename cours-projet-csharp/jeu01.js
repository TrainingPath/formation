/* Leçon 1 — « L'habit fait le dragon », épisode 1 : les couches, le trajet d'une requête, le DTO.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Soyez quelqu'un",
  decor: "habit-landau",
  decorFin: "habit-penderie",
  debut: "Lundi. Comme-Il-Faut, ville très convenable. À la porte, un écriteau : <strong>NI ÉCAILLES, NI AILES, NI FEU</strong>. Tison lit, pâlit, et saute dans un landau. Un bonnet, une tétine : un beau bébé, avec une queue. Il pleut. Devant la Maison Popeline, costumes à louer, quelqu'un te tient la porte. Dessus, en lettres d'or : <em>Soyez quelqu'un.</em>",
  but: "Donner à chacun son étage, du comptoir jusqu'à la Penderie.",
  etapes: [
    {
      type: "ordonner",
      recit: "« Mmf », dit Madame Popeline, des épingles plein la bouche. Ici, on enfile un costume, et pour tout le monde, on <em>l'est</em>. Sept jours. Justement, un notaire entre. Il voudrait être pirate.",
      demande: "Range ce qui se passe, depuis la porte.",
      morceaux: [
        "Tison, au comptoir, prend la demande : <strong>Controller</strong>",
        "Ourlet, le hérisson, décide si l'on peut : <strong>Service</strong>",
        "Faufil, le furet, file entre les cintres : <strong>DbContext</strong>",
        "La Penderie s'ouvre, en grinçant : <strong>SQL Server</strong>"
      ],
      indices: [
        "Chacun ne parle qu'à son voisin du dessous.",
        "Celui qui décide vient avant celui qui court.",
        "Le client voit d'abord le comptoir. Il ne voit jamais l'armoire."
      ],
      reussite: "La Penderie est une armoire grande comme une gare. Elle rend un crochet, un bandeau, une jambe de bois. Le notaire les enfile. « À l'abordage », dit-il, tout bas, pour essayer.",
      trouve: "Controller, Service, DbContext, base : chacun ne parle qu'à son voisin."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut aller vite. Il a mis, dans le code du comptoir, une petite ligne à lui. Ourlet la voit, et toutes ses épingles se dressent. « On ne crie pas dans la Penderie par-dessus <em>ma</em> tête. »",
      demande: "Touche la ligne qui saute un étage.",
      montre: ["// CostumesController.cs, le comptoir", "var prix = _service.Prix(3);", "var libre = _service.EstLibre(3);", "var c = _db.Costumes.Find(3);", "return $\"{c.Nom}, {prix} écus, {libre}\";"],
      choix: [
        { t: "var prix = _service.Prix(3);", non: "Il demande le prix à Ourlet. C'est très bien élevé." },
        { t: "var libre = _service.EstLibre(3);", non: "Encore une question à Ourlet. Rien à redire." },
        { t: "var c = _db.Costumes.Find(3);", oui: true }
      ],
      preuve: { lang: "dotnet", corrige: "var c = _service.ParId(3);", dans: ["// Maison.cs", "public record Costume(string Nom);", "public class CostumeService { public int Prix(int id) => 4; public string EstLibre(int id) => \"libre\"; public Costume ParId(int id) => new(\"Loup\"); }", "[ApiController] public class CostumesController(CostumeService _service) : ControllerBase { [HttpGet(\"/loup\")] public string Loup() {", "@", "} }", "// services", "builder.Services.AddScoped<CostumeService>();", "// console", "Visiter(\"GET /loup\");"], sortie: "Loup, 4 écus, libre" },
      indices: [
        "Au comptoir, on ne connaît qu'un seul collègue.",
        "Deux lignes parlent à <code>_service</code>. La troisième ?",
        "<code>_db</code>, c'est l'affaire de Faufil."
      ],
      reussite: "La ligne s'en va. Tison demande donc à Ourlet, qui demande à Faufil, qui demande à l'armoire. C'est plus long de trois pas. Et le loup sort sans avoir mordu qui que ce soit.",
      trouve: "Le contrôleur ne parle <strong>jamais</strong> à la base. Il passe par le service."
    },
    {
      type: "toucher",
      recit: "Reste la vitrine, sur la rue. On y colle une fiche par costume. Tison en a préparé trois. « Plus on en dit, mieux ça se loue ! » Madame Popeline retire une épingle, ce qui est très mauvais signe.",
      demande: "Laquelle peut-on montrer à toute la ville ?",
      choix: [
        { t: "Marquise : 5 écus, libre", oui: true },
        { t: "Marquise : payée 40 écus, 3 en réserve", non: "Ce qu'on a payé, ce qu'on a en réserve : c'est la cuisine. La rue ne lit que le menu." },
        { t: "Marquise : louée par Mlle Percale, rue du Puits", non: "Et son adresse avec ! Dans cette ville, un certain comte serait <em>ravi</em> de lire ça." }
      ],
      indices: [
        "Que veut savoir un client, devant la vitrine ?",
        "Le reste ne regarde que la maison.",
        "Un nom, un prix, un « oui » ou un « non »."
      ],
      reussite: "Une fiche courte, faite exprès pour dehors. On appelle ça un DTO. Tison range les deux autres dans son landau. Il dort dessus, par précaution.",
      trouve: "Un DTO montre ce qu'il faut. Le reste ne sort pas de la maison."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut un dossier par métier : <code>Controllers</code>, <code>Data</code>, <code>Models</code>, <code>DTOs</code>… Le règlement d'Ourlet, lui, traîne encore sur le comptoir, au milieu des tétines : <em>sept jours, pas un de plus</em>. Il a droit à son étage.",
      demande: "Nomme le dossier où vont les règles.",
      montre: ["namespace Maison.Api.@;", "", "public class LocationService", "{", "    // sept jours, pas un de plus", "    public int Jours => 7;", "}"],
      reponses: ["Services"],
      faux: [
        { t: "Controllers", non: "Tison dit oui à tout le monde. Le règlement ne survivrait pas jusqu'à midi." },
        { t: "Models", non: "Un costume dit ce qu'il est. Pas combien de temps on le garde." },
        { t: "Ourlet", non: "Il serait flatté. Mais un dossier porte le nom du métier." }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "@", "// Program.cs", "Console.WriteLine(typeof(Maison.Api.Services.LocationService).Namespace + \" : \" + new Maison.Api.Services.LocationService().Jours + \" jours\");"], sortie: "Maison.Api.Services : 7 jours" },
      indices: [
        "C'est l'étage entre le comptoir et les données.",
        "Celui qui <em>décide</em>.",
        "En anglais, au pluriel : S… s."
      ],
      reussite: "Cinq dossiers, cinq métiers. Ourlet accroche son règlement, tout droit, et il s'installe dessous. Il ne pique plus. Enfin, un peu moins."
    }
  ],
  fin: "« Le registre a brûlé il y a trente ans, dit Madame Popeline. Depuis, tout est dans ma tête. Et dans quarante mille tickets. » Or le roi Jabot donne un bal, le 21. Toute la ville en costume. À minuit, bas les masques ! Trois semaines pour tout ranger. Ourlet renifle le landau. « Il fume, votre bébé. »",
  acquis: "Tu sais ranger une application par étages, et ce que chacun a le droit de faire.",
  suite: "Demain, on branche la sonnette. D'ailleurs, on frappe déjà. « Qui est là ? » crie Tison, du fond de son landau. Une voix très douce répond : « Quelqu'un. » Tison attend la suite. Il n'y en a pas."
};
