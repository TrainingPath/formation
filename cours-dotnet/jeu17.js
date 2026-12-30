/* Leçon 17 — « Le méchant ne salue pas », épisode 17 : rôles, 401 et 403, Forbid, vérification de propriété.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Le trousseau",
  decor: "scene-trousseau",
  decorFin: "scene-siphon",
  avant: "La dame du 7 s'appelle Églantine Siphon. Le pompier de service s'appelle Placide Siphon. Elle attend quelqu'un depuis cinquante ans. Il est debout, au fond de la salle, tous les soirs.",
  debut: "« Le pompier a toutes les clés. » Est-ce bien normal ? Chaque billet porte un rôle : spectateur, machiniste, pompier, directrice. Il ne reste qu'à dire, porte par porte, quel rôle elle attend. Et à regarder qui les a ouvertes. Tu commences par la seule qui compte : le Magasin.",
  but: "Décide qui a le droit d'ouvrir quoi, et lis la liste des passages.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Cette porte-là ne s'ouvre qu'au secours, en cas d'incendie. Donc au pompier, et à personne d'autre. Le nuage a un billet, un vrai, bien signé. Cela ne suffit pas.",
      demande: "Quelle étiquette n'ouvre qu'au pompier ?",
      montre: ["@", "[HttpGet(\"secours\")]", "public string PorteDeSecours() => \"ouverte\";"],
      choix: [
        { t: "[Authorize]", non: "« Montrez votre billet. » Le nuage en a un. Il entre, et il pleut dans le Magasin." },
        { t: "[Authorize(Roles = \"pompier\")]", oui: true },
        { t: "[AllowAnonymous]", non: "Ouverte à tous les vents. Et à tous les nuages." }
      ],
      preuve: { lang: "dotnet", sortie: "le nuage : 403\nle pompier : ouverte", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Portes.cs", "[ApiController, Route(\"api/portes\")]", "public class PortesController : ControllerBase", "{", "@", "}", "// console", "Porter(Jeton(\"9\", \"le nuage\", \"spectateur\")); Console.WriteLine(\"le nuage : \" + Texte(\"GET /api/portes/secours\"));", "Porter(Jeton(\"2\", \"Siphon\", \"pompier\")); Console.WriteLine(\"le pompier : \" + Texte(\"GET /api/portes/secours\"));"] },
      indices: [
        "Avoir un billet, ou avoir le <em>bon</em> billet : ce n'est pas pareil.",
        "L'étiquette que tu connais accepte une précision.",
        "<code>Roles = \"…\"</code>, entre parenthèses."
      ],
      reussite: "Le nuage repart en grondant. Et la porte, elle, note qui passe. Trois fois cette semaine : à dix-sept heures dix, à midi vingt, à seize heures cinquante. Toujours le même rôle.",
      trouve: "<code>[Authorize(Roles = \"pompier\")]</code> : un jeton valide <em>et</em> le bon rôle."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois personnes poussent la porte de la directrice. Un inconnu, sans billet. Tison, billet d'arbre. Et Madame Tringle, qui a oublié ses lunettes. Le portier répond à chacun, et il choisit ses mots.",
      demande: "Les trois codes, l'un sous l'autre ?",
      montre: ["[Authorize(Roles = \"directrice\")]", "[HttpGet(\"bureau\")]", "public IActionResult Bureau() => Ok();"],
      reponses: ["401\n403\n200"],
      faux: [
        { t: "403\n403\n200", non: "Le premier n'a pas de billet : on ne peut même pas dire qui il est." },
        { t: "401\n401\n200", non: "Tison, on sait très bien qui c'est. Il n'a pas le droit, voilà tout." },
        { t: "403\n401\n200", non: "Inversé. Sans billet : « qui es-tu ? » Mauvais billet : « je sais, et c'est non. »" }
      ],
      preuve: { lang: "dotnet", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Portes.cs", "[ApiController, Route(\"api/portes\")]", "public class PortesController : ControllerBase", "{", "@", "}", "// console", "Visiter(\"GET /api/portes/bureau\"); Porter(Jeton(\"3\", \"Tison\", \"arbre\")); Visiter(\"GET /api/portes/bureau\"); Porter(Jeton(\"1\", \"Madame Tringle\", \"directrice\")); Visiter(\"GET /api/portes/bureau\");"] },
      indices: [
        "« Je ne sais pas qui tu es » n'est pas « je sais, mais tu n'as pas le droit ».",
        "Le premier est 401. Le second, 403.",
        "Et la directrice entre chez elle."
      ],
      reussite: "« Interdit », dit Tison, ravi. Il préfère. Interdit, c'est qu'on sait qui il est. Il va l'encadrer aussi.",
      trouve: "401 : je ne sais pas qui tu es. 403 : je sais qui tu es, et tu n'as pas le droit."
    },
    {
      type: "toucher", code: true,
      recit: "Un rôle ne dit pas tout. Le maire et la dame ont le même : spectateur. Est-ce une raison pour que le maire échange <em>son</em> billet à elle contre un strapontin ? Il a essayé. Il trouve le premier rang « gâché ».",
      demande: "On sait qui il est, et ce billet n'est pas à lui. Que rend-on ?",
      montre: ["int moi = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);", "if (billet.SpectateurId != moi && !User.IsInRole(\"directrice\"))", "    return @;"],
      choix: [
        { t: "Unauthorized()", non: "401 : « qui êtes-vous ? » On le sait. C'est le maire. Il l'a assez répété." },
        { t: "Forbid()", oui: true },
        { t: "NoContent()", non: "« C'est fait ! » Il part, persuadé d'avoir un premier rang." }
      ],
      preuve: { lang: "dotnet", sortie: "le maire : 403\nla dame : échangé", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Billets.cs", "public record Billet(int Place, int SpectateurId);", "[ApiController, Route(\"api/billets\")]", "public class BilletsController : ControllerBase", "{", "    [Authorize, HttpPut(\"{place:int}\")] public IActionResult Echanger(int place)", "    {", "        var billet = new Billet(place, 7);", "@", "        return Content(\"échangé\");", "    }", "}", "// console", "Porter(Jeton(\"12\", \"le maire\", \"spectateur\")); Console.WriteLine(\"le maire : \" + Texte(\"PUT /api/billets/7 {}\"));", "Porter(Jeton(\"7\", \"la dame\", \"spectateur\")); Console.WriteLine(\"la dame : \" + Texte(\"PUT /api/billets/7 {}\"));"] },
      indices: [
        "Il a un billet valide. Ce n'est donc pas 401.",
        "Il faut un 403.",
        "En anglais : « interdire »."
      ],
      reussite: "« Interdit ? <em>Moi ?</em> » dit le maire. Il retourne ronfler au douze. La dame n'a rien remarqué. Elle a posé sa main sur l'accoudoir vide, comme pour empêcher qu'on l'emporte.",
      trouve: "Même avec le bon rôle, on vérifie <em>à qui</em> c'est. Sinon : <code>Forbid()</code>, 403."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la salle des machines, et ses tuyaux. Désormais, chaque réglage garde le numéro de celui qui l'a posé, dans <code>AuteurId</code>. On ne touche pas au réglage d'un autre. Pas de passe-droit. Même pour les pompiers.",
      demande: "En deux lignes : si l'<code>AuteurId</code> de <code>reglage</code> n'est pas <code>moi</code>, réponds 403.",
      montre: ["[Authorize]", "[HttpDelete(\"{id:int}\")]", "public IActionResult Effacer(int id)", "{", "    var reglage = _reglages.ParId(id);", "    if (reglage == null) return NotFound();", "    int moi = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);", "    @", "    _reglages.Retirer(reglage);", "    return NoContent();", "}"],
      reponses: ["if (reglage.AuteurId != moi)\n    return Forbid();", "if (moi != reglage.AuteurId)\n    return Forbid();", "if (reglage.AuteurId != moi) { return Forbid(); }"],
      faux: [
        { t: "if (reglage.AuteurId == moi)\n    return Forbid();", non: "Tu interdis au propriétaire, et tu laisses faire tous les autres." },
        { t: "if (reglage.AuteurId != moi)\n    return Unauthorized();", non: "401, c'est pour les inconnus. Lui, son jeton vient de donner son numéro." },
        { t: "if (id != moi)\n    return Forbid();", non: "<code>id</code>, c'est le numéro du <em>réglage</em>. Compare avec son auteur." },
        { t: "if (!User.IsInRole(\"pompier\"))\n    return Forbid();", non: "Un passe-droit pour les pompiers ! C'est précisément ce qu'on veut éviter." }
      ],
      preuve: { lang: "dotnet", sortie: "Siphon efface le réglage de Pacotille : 403\nPacotille efface le sien : 204", dans: ["// services", "builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = false, ValidateAudience = false, IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration[\"Jwt:Cle\"]!)) });", "builder.Services.AddSingleton<Reglages>();", "// app", "app.UseAuthentication(); app.UseAuthorization();", "// appsettings.json", "{ \"Jwt\": { \"Cle\": \"la-cire-du-theatre-de-la-belle-mort\" } }", "// Reglages.cs", "public record Reglage(int Id, int AuteurId);", "public class Reglages { public Reglage? ParId(int id) => id == 2 ? new Reglage(2, 5) : null; public void Retirer(Reglage r) { } }", "[ApiController, Route(\"api/reglages\")]", "public class ReglagesController(Reglages _reglages) : ControllerBase", "{", "@", "}", "// console", "Porter(Jeton(\"2\", \"Siphon\", \"pompier\")); Console.WriteLine(\"Siphon efface le réglage de Pacotille : \" + Texte(\"DELETE /api/reglages/2\"));", "Porter(Jeton(\"5\", \"Pacotille\", \"magicien\")); Console.WriteLine(\"Pacotille efface le sien : \" + Texte(\"DELETE /api/reglages/2\"));"] },
      indices: [
        "Compare l'auteur du réglage et l'identifiant lu dans le jeton.",
        "Différents : on refuse, tout de suite.",
        "La réponse 403 s'appelle <code>Forbid()</code>."
      ],
      reussite: "La porte du Magasin a dit un rôle. Le tuyau dit un numéro : 2. Placide Siphon. Tu le trouves dans l'escalier, son seau entre les genoux. « Monsieur Siphon. Vous avez une sœur ? » Le seau tombe."
    }
  ],
  fin: "« Je n'ai pas de sœur », dit-il, beaucoup trop vite. L'eau descend l'escalier, marche après marche. « Il s'est relevé, vous savez. Le premier soir. Il était mort, et il s'est <em>relevé</em>, et il nous a regardés. J'avais cinq ans. »",
  acquis: "Tu sais exiger un rôle, distinguer 401 et 403, et vérifier à qui appartient une chose.",
  suite: "« J'ai couru, dit Siphon. Je cours encore, la nuit. » Il ramasse son seau. « Une vraie épée sur cette scène, et j'ai le droit de fermer. Pour toujours. Personne ne serait blessé : je l'aurais <em>trouvée</em> avant. » Il ne te regarde pas. « Je l'aurais trouvée avant. »"
};
