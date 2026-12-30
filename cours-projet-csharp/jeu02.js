/* Leçon 2 — « L'habit fait le dragon », épisode 2 : dotnet new webapi, la chaîne de connexion, la configuration en couches, MapGet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Qui est là ?",
  decor: "habit-melon",
  decorFin: "habit-bassets",
  avant: "À Comme-Il-Faut, les dragons sont interdits. Tison se cache donc, déguisé, chez Madame Popeline, qui loue des costumes.",
  debut: "Mardi. Tison est un tout petit monsieur, avec un melon et une moustache. « Très convenable », dit-il à la glace. On installe la sonnette : un programme qui écoute à la porte, et qui répond quand on frappe. Toc, toc. Rien. C'est normal : il n'existe pas encore.",
  but: "Faire vivre l'application, et lui donner la bonne adresse.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Personne ne part de rien. <code>dotnet</code> a des patrons tout prêts, comme Madame Popeline : on en choisit un, il est déjà coupé, il n'y a plus qu'à coudre. Le nôtre doit savoir répondre à la porte.",
      demande: "Quelle commande taille une API nommée Maison.Api ?",
      montre: ["@"],
      choix: [
        { t: "dotnet new webapi -n Maison.Api", oui: true },
        { t: "dotnet new console -n Maison.Api", non: "Celui-là parle tout seul, dans une fenêtre noire. On peut frapper longtemps." },
        { t: "dotnet run webapi", non: "« Cours », lui dis-tu. Il n'a pas encore de jambes. D'abord, on crée." }
      ],
      preuve: { lang: "bash", dans: ["{", "@", "} > /dev/null", "grep -q 'Sdk=\"Microsoft.NET.Sdk.Web\"' Maison.Api/Maison.Api.csproj && echo \"une API, qui attend qu'on frappe\""], sortie: "une API, qui attend qu'on frappe" },
      indices: [
        "On veut quelque chose de <em>neuf</em>.",
        "Une API pour le <em>web</em>.",
        "« Nouveau », puis le nom du patron, puis <code>-n</code> et le tien."
      ],
      reussite: "Une API toute neuve, un peu raide, qui sent l'amidon. Tison lui met un coup de chapeau. Elle ne répond pas. Elle n'a pas été présentée.",
      trouve: "<code>dotnet new webapi -n Nom</code> : un projet tout prêt, qui démarre déjà."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Faufil part chercher un loup, et revient avec un balai. « J'ai ouvert l'armoire ! — <em>Quelle</em> armoire ? » Sur cette machine, il y en a dix. La bonne s'appelle Maison. L'adresse a oublié de le dire.",
      demande: "Dis à quelle base on veut parler.",
      montre: ["// appsettings.json", "\"ConnectionStrings\": {", "  \"Default\": \"Server=localhost;@;Trusted_Connection=True;TrustServerCertificate=True\"", "}"],
      reponses: ["Database=Maison"],
      faux: [
        { t: "Base=Maison", non: "Elle ne comprend que l'anglais. Et elle grince quand on insiste." },
        { t: "Maison", non: "Maison… quoi ? Son nom, son prix, son mot de passe ? Une étiquette d'abord, puis <code>=</code>." },
        { t: "Database:Maison", non: "Presque. Les autres morceaux de l'adresse montrent l'exemple : un signe égal." },
        { t: "Server=Maison", non: "Le serveur, c'est l'immeuble. On l'a déjà. Il manque l'armoire." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class AppDbContext : DbContext { public AppDbContext(DbContextOptions<AppDbContext> o) : base(o) { } }", "// services", "builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(Regler(builder.Configuration.GetConnectionString(\"Default\")!)));", "static string Regler(string s) => s.Split(';').Any(x => !System.Text.RegularExpressions.Regex.IsMatch(x, \"^(Server|Database|Trusted_Connection|TrustServerCertificate)=\\\\w+$\")) || s.Split(';').GroupBy(x => x.Split('=')[0]).Any(g => g.Count() > 1) ? throw new ArgumentException(\"Keyword not supported\") : s;", "// app", "// appsettings.json", "{", "@", "}", "// console", "Console.WriteLine(Service<AppDbContext>().Database.GetDbConnection().DataSource!.Split('/').Last().Replace(\".db\", \"\"));"], sortie: "Maison" },
      indices: [
        "Les morceaux ont tous la même forme : un mot, <code>=</code>, une valeur.",
        "« Base de données », en anglais, d'un seul mot.",
        "<code>Data…=…</code>"
      ],
      reussite: "Cette fois, Faufil revient avec un loup. Un vrai costume de loup, plié en quatre, l'air vexé d'avoir attendu.",
      trouve: "La chaîne de connexion dit où : le serveur, la base, et comment entrer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur la consigne imprimée, la sonnette fait <em>ding dong</em>. Dessus, au crayon, le serveur a écrit autre chose. ASP.NET Core lit les deux, dans l'ordre : le papier d'abord, le crayon ensuite.",
      demande: "On visite /sonnette. Que lit-on ?",
      montre: ["// appsettings.json", "{ \"Sonnette\": \"ding dong\" }", "// env Sonnette=toc toc", "// app", "app.MapGet(\"/sonnette\",", "    (IConfiguration c) => c[\"Sonnette\"]);"],
      reponses: ["toc toc"],
      faux: [
        { t: "ding dong", non: "C'est ce qui était imprimé. Le crayon est passé dessus." },
        { t: "ding dong toc toc", non: "Elles ne sonnent pas ensemble. La dernière venue remplace l'autre." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "// console", "Visiter(\"GET /sonnette\");"] },
      indices: [
        "Deux réponses pour la même question. Laquelle l'emporte ?",
        "Une note à la main corrige un formulaire imprimé.",
        "La variable d'environnement passe en dernier."
      ],
      reussite: "Toc toc. Le papier n'a pas changé, c'est le serveur qui a eu le dernier mot. C'est comme ça qu'on glissera les secrets, plus tard. Sans les écrire nulle part.",
      trouve: "Une variable d'environnement l'emporte sur <code>appsettings.json</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et maintenant, sa première phrase. Quand on frappe à l'adresse <code>/toc</code>, l'application doit demander, comme toute porte bien élevée : <em>Qui est là ?</em>",
      demande: "Quand on visite /toc, réponds « Qui est là ? ».",
      montre: ["var app = builder.Build();", "@", "app.Run();"],
      reponses: ["app.MapGet(\"/toc\", () => \"Qui est là ?\");"],
      faux: [
        { t: "app.MapPost(\"/toc\", () => \"Qui est là ?\");", non: "405. Il voulait <em>déposer</em> un paquet, lui ? Non : il visite." },
        { t: "app.MapGet(\"/toc\", \"Qui est là ?\");", non: "Tu lui donnes une phrase. Elle veut quelque chose à <em>faire</em> : la petite flèche." },
        { t: "app.MapGet(() => \"Qui est là ?\");", non: "Elle sait quoi dire. À quelle porte ?" },
        { t: "MapGet(\"/toc\", () => \"Qui est là ?\");", non: "Qui écoute ? C'est l'application : commence par elle." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "@", "// console", "Visiter(\"GET /toc\");"], sortie: "Qui est là ?" },
      indices: [
        "« Quand on fait un GET sur… » : <code>app.Map…</code>",
        "L'adresse d'abord, puis une petite fonction sans rien à recevoir : <code>() =&gt;</code>",
        "<code>app.MapGet(\"/…\", () =&gt; \"…\");</code>"
      ],
      reussite: "Elle parle ! Tison recule de trois pas, ajuste son melon, et frappe. « Qui est là ? » demande la porte. « Un monsieur », dit Tison. Il est très content de lui."
    }
  ],
  fin: "Toc, toc. « Qui est là ? — Quelqu'un. — Quelqu'un <em>qui ?</em> — Quelqu'un. » Tison lève les yeux au ciel, et ouvre. Personne. Sur le paillasson, deux tasses de thé. Brûlantes, par ce froid ! Puis on frappe autrement : trois coups, très droits. « Qui est là ? — La loi. »",
  acquis: "Tu sais créer une API, la relier à sa base, et la faire répondre.",
  suite: "Un homme gris, sans un pli, boutonné jusqu'au menton. Le comte de Revers, Grand Veneur du roi. Derrière lui, deux bassets. « Il y a un dragon dans cette ville, dit-il. Un vrai. Et il est client <em>chez vous</em>. »"
};
