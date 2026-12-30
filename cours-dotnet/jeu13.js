/* Leçon 13 — « Le méchant ne salue pas », épisode 13 : le pipeline, UseExceptionHandler, 400 ou 500, développement et production.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Le filet",
  decor: "scene-trappe",
  decorFin: "scene-filet",
  avant: "La fiche de l'épée était parfaite, et l'épée a tranché un cordage. Un mur a failli écraser le dragon. Celui qui échange les épées ne vient plus la nuit : il a changé d'heure.",
  debut: "Par le trou, toute la salle a vu les coulisses : les poulies, un machiniste en chaussettes, et, à la craie sur un tableau, le code du coffre. « Quand quelque chose casse, dit Madame Tringle, livide, le public doit voir <em>un rideau</em>. Pas nos dessous. » Il vous faut un filet.",
  but: "Fais que tout puisse tomber sans que personne ne voie les coulisses.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque demande traverse les étages, un par un, puis la réponse remonte. La trappe est l'un de ces étages : parfois, elle s'ouvre, et tout ce qui passe tombe. Un filet ne sert que s'il est tendu <em>avant</em> la chute.",
      demande: "Dans quel ordre les installes-tu ?",
      montre: ["var app = builder.Build();", "@", "app.MapControllers();", "app.Run();"],
      choix: [
        { t: "app.UseTrappe();\napp.UseExceptionHandler(\"/erreur\");", non: "La trappe d'abord : on tombe, et le filet est resté à l'étage du dessous, bien plié." },
        { t: "app.UseExceptionHandler(\"/erreur\");\napp.UseTrappe();", oui: true },
        { t: "app.UseTrappe();", non: "Sans filet. C'est ce que faisait le théâtre d'en face. Il n'y a plus de théâtre d'en face." }
      ],
      preuve: { lang: "dotnet", sortie: "500 Un instant, s'il vous plaît.", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "@", "// Etages.cs", "public static class Etages { public static void UseTrappe(this WebApplication app) => app.Use((c, suite) => c.Request.Path == \"/scene\" ? throw new Exception(\"corde 12 coupée\") : suite(c)); }", "public class ErreurController : ControllerBase { [Route(\"/erreur\")] public ContentResult Un() => new() { StatusCode = 500, Content = \"Un instant, s'il vous plaît.\", ContentType = \"text/x\" }; }", "// console", "Visiter(\"GET /scene\");"] },
      indices: [
        "L'ordre des lignes, c'est l'ordre des étages.",
        "Le filet attrape ce qui tombe <em>après</em> lui, dans la liste.",
        "Il doit donc être le tout premier."
      ],
      reussite: "Tu tends le filet, tout en haut. Pour essayer, Tison saute. Il rebondit onze fois. « Encore ? » demande-t-il. Non. Peut-être. Bon, une fois.",
      trouve: "L'ordre des <code>app.Use…()</code> est l'ordre du passage. La gestion des erreurs se place en premier."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a deux sortes de chutes. Une règle violée : le visiteur peut comprendre, on lui dit pourquoi. Et une vraie panne : il n'a pas à savoir ce qui a cassé, ni le code du coffre. La trappe s'ouvre.",
      demande: "Que reçoit le visiteur ? Le code, puis le texte.",
      montre: ["// throw new Exception(\"corde 12 coupée, coffre : 4471\");", "var ex = context.Features.Get<IExceptionHandlerFeature>()?.Error;", "bool regle = ex is RegleMetierException;", "context.Response.StatusCode = regle ? 400 : 500;", "await context.Response.WriteAsync(regle ? ex.Message : \"Un instant.\");"],
      reponses: ["500 Un instant."],
      faux: [
        { t: "400 Un instant.", non: "Ce n'est pas une <code>RegleMetierException</code>. C'est une panne de la maison." },
        { t: "500 corde 12 coupée, coffre : 4471", non: "Voilà le code du coffre dans le journal du soir. Seules les règles montrent leur message." },
        { t: "400 corde 12 coupée, coffre : 4471", non: "L'exception lancée est une <code>Exception</code> toute simple. Suis la valeur de <code>regle</code>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "var app = builder.Build();", "app.UseExceptionHandler(a => a.Run(async context =>", "{", "@", "}));", "app.Map(\"/scene\", (Action)(() => throw new Exception(\"corde 12 coupée, coffre : 4471\")));", "app.Run();", "// Regles.cs", "public class RegleMetierException(string m) : Exception(m) { }", "// console", "Visiter(\"GET /scene\");"] },
      indices: [
        "L'exception est-elle une <code>RegleMetierException</code> ?",
        "Alors <code>regle</code> vaut <code>false</code>.",
        "Prends, chaque fois, ce qui est après les deux-points."
      ],
      reussite: "« Un instant. » Le public attend, poli, en froissant des bonbons. Derrière, c'est l'apocalypse. Devant, un rideau rouge. « Voilà, dit Madame Tringle. C'est exactement cela, le théâtre. »",
      trouve: "Règle violée : 400 et son message. Panne : 500 et un texte neutre. Les détails vont dans les journaux."
    },
    {
      type: "toucher", code: true,
      recit: "Pour réparer, pourtant, il faut tout voir : la corde, la ligne, l'heure. Pendant les répétitions, on laisse donc les coulisses ouvertes. Mais seulement pendant les répétitions. Ce soir, on joue : l'environnement est <code>Production</code>.",
      demande: "À quelle condition montre-t-on tous les détails ?",
      montre: ["if (@)", "    app.UseDeveloperExceptionPage();", "else", "    app.UseExceptionHandler(\"/erreur\");"],
      choix: [
        { t: "app.Environment.IsProduction()", non: "Les détails pour le roi, le rideau pour les machinistes. C'est l'inverse." },
        { t: "app.Environment.IsDevelopment()", oui: true },
        { t: "true", non: "Toujours, donc ce soir aussi. Le journal du soir te remercie pour le code du coffre." }
      ],
      preuve: { lang: "dotnet", sortie: "500 Un instant.", dans: ["// env ASPNETCORE_ENVIRONMENT=Production", "// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "builder.Services.AddControllers();", "var app = builder.Build();", "@", "app.MapControllers();", "app.Run();", "// Scene.cs", "public class SceneController : ControllerBase { [HttpGet(\"/scene\")] public string Jouer() => throw new Exception(\"coffre : 4471\"); [Route(\"/erreur\")] public ContentResult Un() => new() { StatusCode = 500, Content = \"Un instant.\", ContentType = \"text/x\" }; }", "// console", "Visiter(\"GET /scene\");"] },
      indices: [
        "Les détails sont pour celui qui développe.",
        "L'environnement a un nom : <code>Development</code> ou <code>Production</code>.",
        "Une méthode de <code>app.Environment</code> pose la question."
      ],
      reussite: "En répétition, tout est ouvert. Le soir, tout est fermé. Le machiniste en chaussettes te serre la main. Il a acheté des souliers, au cas où.",
      trouve: "<code>IsDevelopment()</code> : page détaillée. Sinon, réponse neutre. Une trace en production livre ta maison."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te reste la ligne qui décide. La règle « le méchant ne salue pas » lance une <code>RegleMetierException</code> : c'est la faute du visiteur, il aurait dû le savoir. Tout le reste est la faute de la maison.",
      demande: "En une ligne : le <code>StatusCode</code> de <code>context.Response</code> vaut 400 si <code>ex</code> est une <code>RegleMetierException</code>, sinon 500.",
      montre: ["var ex = context.Features.Get<IExceptionHandlerFeature>()?.Error;", "@"],
      reponses: ["context.Response.StatusCode = ex is RegleMetierException ? 400 : 500;", "if (ex is RegleMetierException) context.Response.StatusCode = 400; else context.Response.StatusCode = 500;"],
      faux: [
        { t: "context.Response.StatusCode = ex is RegleMetierException ? 500 : 400;", non: "Inversé : tu t'accuses des règles, et tu accuses le public des pannes." },
        { t: "context.Response.StatusCode = ex == RegleMetierException ? 400 : 500;", non: "On compare un objet à un <em>type</em> : le mot, c'est <code>is</code>." },
        { t: "context.StatusCode = ex is RegleMetierException ? 400 : 500;", non: "Le code appartient à la réponse : <code>context.Response</code>." },
        { t: "context.Response.StatusCode = 500;", non: "Tout est ta faute ? C'est généreux. Mais le visiteur a droit à un vrai 400." }
      ],
      preuve: { lang: "dotnet", sortie: "400\n500", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "var app = builder.Build();", "app.UseExceptionHandler(a => a.Run(async context =>", "{", "@", "    await context.Response.CompleteAsync();", "}));", "app.Map(\"/saluer\", (Action)(() => throw new RegleMetierException(\"Le méchant ne salue pas.\")));", "app.Map(\"/scene\", (Action)(() => throw new Exception(\"corde\")));", "app.Run();", "// Regles.cs", "public class RegleMetierException(string m) : Exception(m) { }", "// console", "Visiter(\"GET /saluer\", \"GET /scene\");"] },
      indices: [
        "À gauche : <code>context.Response.StatusCode =</code>",
        "Pour demander « est-ce une… », le mot est <code>is</code>.",
        "Puis <code>? 400 : 500</code>."
      ],
      reussite: "Le filet est tendu, le rideau est neuf. Ce soir, le dragon meurt normalement. Sauf qu'au troisième râle, la vraie trappe, celle de bois, cède sous ses six mètres. Personne ne l'avait vérifiée."
    }
  ],
  fin: "La salle n'a rien vu : un rideau, un instant. En bas, dans le noir, le filet se balance avec un dragon dedans. Tu descends l'aider. « Merci, chuchote-t-il. Dites. Vésuve, c'est pour l'affiche. En vrai, je m'appelle Firmin. »",
  acquis: "Tu sais tendre un filet au sommet, traduire une exception en code, et cacher les coulisses.",
  suite: "« Personne ne me l'avait jamais demandé, dit Firmin. Remarquez, vous non plus. » Il démêle une aile. « Cinquante ans que la salle applaudit parce que je suis mort, dit-il. On finit par croire qu'on leur fait plaisir. »"
};
