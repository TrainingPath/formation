/* Leçon 21 — « Le méchant ne salue pas », épisode 21, le dernier : tout le cours, pour changer une règle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Saluer",
  decor: "scene-silence",
  decorFin: "scene-salut",
  avant: "Devant le roi, le pompier Placide Siphon s'est jeté entre la vraie épée et le dragon. Au premier rang, une voix a dit son prénom : celle de sa sœur, perdue depuis cinquante ans.",
  debut: "Personne ne bouge. Le chevalier est évanoui. Le dragon est mort, un œil ouvert. Madame Tringle tient la corde du rideau, et ne la tire pas. « La règle », souffle-t-elle. Le tube de cuivre grésille au-dessus de ta tête. « <em>Régie. C'est à vous.</em> »",
  but: "Change la règle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, que répond la maison, là, tout de suite ? Tu relis le bureau, à toute vitesse, pendant que quatre cents personnes retiennent leur souffle. Le guichet et le filet, tu les connais : c'est toi qui les as faits.",
      demande: "On demande à saluer pour l'arbre, le dragon, puis le lustre. Quels codes, l'un sous l'autre ?",
      montre: ["public Salut? Saluer(string role)", "{", "    var acteur = _troupe.ParRole(role);", "    if (acteur == null) return null;", "    if (acteur.EstLeMechant)", "        throw new RegleMetierException(\"Le méchant ne salue pas.\");", "    return new Salut(acteur.Nom);", "}"],
      reponses: ["200\n400\n404"],
      faux: [
        { t: "200\n500\n404", non: "Ce n'est pas une panne : le filet reconnaît une <code>RegleMetierException</code>." },
        { t: "200\n404\n404", non: "Le dragon est là, il fait six mètres. Pour lui, le bureau lance une exception." },
        { t: "200\n400\n400", non: "Le lustre n'est pas dans la troupe : <code>null</code>, et le guichet traduit." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers(); builder.Services.AddSingleton<Troupe>(); builder.Services.AddScoped<SalutService>();", "var app = builder.Build();", "app.UseExceptionHandler(a => a.Run(async c => { c.Response.StatusCode = c.Features.Get<IExceptionHandlerFeature>()?.Error is RegleMetierException ? 400 : 500; await c.Response.CompleteAsync(); }));", "app.MapControllers(); app.Run();", "// Saluts.cs", "public class RegleMetierException(string m) : Exception(m) { }", "public record Acteur(string Nom, bool EstLeMechant); public record Salut(string Nom);", "public class Troupe { public Acteur? ParRole(string r) => r switch { \"arbre\" => new(\"Tison\", false), \"dragon\" => new(\"Firmin\", true), _ => null }; }", "public class SalutService(Troupe _troupe)", "{", "@", "}", "[ApiController, Route(\"api/roles\")]", "public class RolesController(SalutService _service) : ControllerBase { [HttpPost(\"{role}/saluer\")] public ActionResult<Salut> Saluer(string role) { var s = _service.Saluer(role); return s == null ? NotFound() : s; } }", "// console", "foreach (var r in new[] { \"arbre\", \"dragon\", \"lustre\" }) Console.WriteLine(Texte(\"POST /api/roles/\" + r + \"/saluer {}\") is var t && t.StartsWith('4') ? t : \"200\");"] },
      indices: [
        "L'arbre a toujours eu le droit.",
        "Une règle violée, dans le filet, c'est 400.",
        "Un <code>null</code>, au guichet, c'est 404."
      ],
      reussite: "Quatre cents. « Vous n'auriez pas dû demander. » Voilà ce que ce théâtre répond à Firmin, depuis cinquante ans, chaque fois qu'il a envie de dire merci.",
      trouve: "La règle tient en deux lignes, dans le bureau."
    },
    {
      type: "toucher", code: true,
      recit: "On ne change pas une règle à tâtons. D'abord, on écrit ce qu'on veut. Ce sera rouge, puis, quand ce sera juste, ce sera vert. Filigrane te tend la plume. Sa patte ne tremble pas.",
      demande: "Quel test dit ce que tu veux, maintenant ?",
      montre: ["[Fact]", "public void Tout_le_monde_salue()", "{", "    var service = new SalutService(new Troupe());", "    @", "}"],
      choix: [
        { t: "Assert.Throws<RegleMetierException>(() => service.Saluer(\"dragon\"));", non: "Ça, c'est l'ancien. Il est vert depuis cinquante ans." },
        { t: "Assert.Null(service.Saluer(\"dragon\"));", non: "« Introuvable » ? Il est là. Regarde-le." },
        { t: "Assert.NotNull(service.Saluer(\"dragon\"));", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "avec la règle : rouge\nsans la règle : vert", dans: ["// Tests.cs", "public class RegleMetierException(string m) : Exception(m) { }", "public record Salut(string Nom); public class Troupe { }", "public class SalutService(Troupe t) { public static bool Regle = true; public Salut? Saluer(string role) => Regle ? throw new RegleMetierException(\"Le méchant ne salue pas.\") : new Salut(\"Firmin\"); }", "public class SalutTests", "{", "@", "}", "// Program.cs", "Console.WriteLine(\"avec la règle : \" + Essais.Couleur(typeof(SalutTests)));", "SalutService.Regle = false;", "Console.WriteLine(\"sans la règle : \" + Essais.Couleur(typeof(SalutTests)));"] },
      indices: [
        "Que doit rendre le bureau, quand le dragon salue ?",
        "Un vrai salut. Pas une exception, pas rien.",
        "« N'est pas nul. »"
      ],
      reussite: "Rouge. Évidemment, rouge : rien n'a encore changé. Mais c'est écrit. Quelque part dans cette maison, noir sur blanc, quelqu'un veut que Firmin salue.",
      trouve: "Écrire le test d'abord : rouge, on change le code, vert."
    },
    {
      type: "toucher", code: true,
      recit: "Dans le tiroir du bureau, Pacotille a préparé une copie propre : <code>SalutDeCeSoir</code>. Elle est identique à l'ancienne. Il ne reste qu'à y barrer quelque chose. Tout le monde regarde ta main.",
      demande: "Touche la ligne qui fait taire Firmin.",
      montre: ["var acteur = _troupe.ParRole(role);", "if (acteur == null) return null;", "if (acteur.EstLeMechant) throw new RegleMetierException(\"Le méchant ne salue pas.\");", "return new Salut(acteur.Nom);"],
      choix: [
        { t: "if (acteur == null) return null;", non: "Celle-là répond au lustre. Garde-la : il insiste beaucoup." },
        { t: "if (acteur.EstLeMechant) throw new RegleMetierException(\"Le méchant ne salue pas.\");", oui: true },
        { t: "return new Salut(acteur.Nom);", non: "C'est le salut lui-même ! C'est tout ce qu'on veut garder." }
      ],
      preuve: { lang: "dotnet", corrige: "// (barré)", sortie: "Firmin", dans: ["// Saluts.cs", "public class RegleMetierException(string m) : Exception(m) { }", "public record Acteur(string Nom, bool EstLeMechant); public record Salut(string Nom);", "public class Troupe { public Acteur? ParRole(string r) => new(\"Firmin\", true); }", "public class SalutDeCeSoir(Troupe _troupe) { public Salut? Saluer(string role)", "{", "@", "} }", "// Program.cs", "Console.WriteLine(new SalutDeCeSoir(new Troupe()).Saluer(\"dragon\")!.Nom);"] },
      indices: [
        "Laquelle pose une condition sur le méchant ?",
        "Celle qui lance.",
        "Elle est soulignée deux fois, au dos du papier."
      ],
      reussite: "Un trait. La plume grince. Dans les coulisses, on entend Madame Tringle renifler. « Ma mère l'avait écrite, dit-elle. Après la panique. Elle croyait protéger les gens. »",
      trouve: "La règle barrée, le reste ne bouge pas : ni le guichet, ni le filet, ni les archives."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le registre du Magasin est ouvert. C'est ici que tout a commencé : une nuit, une seule ligne changée, et une épée s'est mise à couper. Une seule ligne suffit aussi pour réparer.",
      demande: "Avec <code>AddScoped</code> : quand on demande un <code>ISalut</code>, donner désormais <code>SalutDeCeSoir</code>.",
      reponses: ["builder.Services.AddScoped<ISalut, SalutDeCeSoir>();"],
      faux: [
        { t: "builder.Services.AddScoped<SalutDeCeSoir, ISalut>();", non: "D'abord ce qu'on demande, ensuite ce qu'on donne. Respire." },
        { t: "builder.Services.AddScoped<ISalut, SalutService>();", non: "C'est l'ancien bureau, avec sa vieille règle. C'est le <em>nouveau</em> qu'on veut." },
        { t: "ISalut salut = new SalutDeCeSoir();", non: "Tu le fabriques toi-même. Le guichet, lui, demandera toujours l'ancien." },
        { t: "builder.Services.AddScoped<SalutDeCeSoir>();", non: "Il est au Magasin, mais personne ne le demandera sous ce nom." }
      ],
      preuve: { lang: "dotnet", sortie: "Firmin salue", dans: ["// services", "@", "// Saluts.cs", "public interface ISalut { string Saluer(); }", "public class SalutService : ISalut { public string Saluer() => \"Le méchant ne salue pas.\"; }", "public class SalutDeCeSoir : ISalut { public string Saluer() => \"Firmin salue\"; }", "// console", "Console.WriteLine(Service<ISalut>().Saluer());"] },
      indices: [
        "C'est la ligne de l'épisode 2.",
        "Entre chevrons : le contrat, puis la classe.",
        "<code>ISalut</code>, puis la copie propre."
      ],
      reussite: "Toutes les lampes de la boîte noire passent au vert, l'une après l'autre, comme des fenêtres qui s'allument. Rien n'a encore bougé, sur la scène. Il attend. Ici, on attend d'être appelé.",
      trouve: "Changer d'implémentation, c'est une ligne. Pour le pire, comme pour le meilleur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors, appelle-le. C'est ton métier. Le guichet attend un POST. Son adresse : <code>/api/roles</code>, puis le rôle, puis le geste. Pour l'arbre, c'était <code>/api/roles/arbre/saluer</code>.",
      demande: "La requête qui demande au dragon de saluer.",
      reponses: ["POST /api/roles/dragon/saluer"],
      faux: [
        { t: "GET /api/roles/dragon/saluer", non: "GET ne fait que regarder. Cinquante ans qu'on le regarde." },
        { t: "POST /api/roles/arbre/saluer", non: "Tison salue. Quatorze fois. Ce n'est pas lui qu'on attend." },
        { t: "POST /api/roles/saluer/dragon", non: "Le rôle d'abord, le geste ensuite." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "200 {\"nom\":\"Firmin\"}", dans: ["// Saluts.cs", "public record Salut(string Nom);", "[ApiController, Route(\"api/roles\")]", "public class RolesController : ControllerBase { [HttpPost(\"{role}/saluer\")] public ActionResult<Salut> Saluer(string role) => role == \"dragon\" ? new Salut(\"Firmin\") : role == \"arbre\" ? new Salut(\"Tison\") : NotFound(); }", "// console", "Visiter(\"@ {}\");"] },
      indices: [
        "Un verbe, une espace, une adresse.",
        "La même que pour l'arbre, à un mot près.",
        "<code>dragon</code>."
      ],
      reussite: "Deux cents. Le tube de cuivre se penche vers la scène. « <em>Firmin</em>, dit-il. <em>C'est à vous.</em> » Six mètres d'écailles frémissent. Une patte se pose. Puis l'autre."
    }
  ],
  fin: "Le dragon se relève. Personne ne crie. Personne ne court. Il baisse la tête, tout de travers : il n'a jamais appris. Place 7, une vieille dame est debout, et applaudit toute seule. Puis le roi. Puis tous. « Vous vous êtes relevé », dit-elle. « Tous les soirs, madame. »",
  acquis: "Tu sais bâtir une API ASP.NET Core, de la première ligne de Program.cs jusqu'au dernier salut.",
  suite: "Place 8, quelqu'un s'assied, un seau cabossé sur les genoux, un manteau bleu trop petit sur l'épaule. « Tu es en retard », dit Églantine. Le lendemain soir, leurs deux places étaient vides. Ils étaient en coulisses, à boire du chocolat avec un dragon."
};
