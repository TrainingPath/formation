/* Leçon 15 — « Contre vents et petites marées », épisode 15 : Skip et Take, une requête se prépare sans partir, Reset, au plus deux requêtes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Quelqu'un tousse",
  decor: "marees-brume",
  decorFin: "marees-souffle-court",
  avant: "La capitaine et Vigie ont un secret, plié en quatre dans une poche. Le Mistral, vendu à Pavois, n'est jamais revenu.",
  debut: "Samedi. Un brouillard tiède, couleur d'ambre. Il sent le citron. Une île blanche et carrée tombe du ciel, <em>plouf</em>, et fond en deux minutes. Puis toute la brume se met à <em>tourner</em>, lentement, dans le même sens. « Quelqu'un remue », dit Vigie. La capitaine répond : « Oui. » Tison les regarde toutes les deux.",
  but: "Chercher dans la brume, page par page, et compter ses questions.",
  etapes: [
    {
      type: "toucher",
      recit: "On ne voit plus les autres bateaux. Alors chacun crie son nom, et l'on tient la liste, dans l'ordre de l'alphabet, par pages de trois. Au-delà, le papier se gondole.",
      demande: "Qui trouve-t-on sur la page 2 ?",
      montre: ["// Bigorneau, Coque, Crabe, Crevette, Moule, Oursin, Palourde", "int page = 2;", "var noms = await _db.Bateaux.OrderBy(b => b.Nom)", "    .Skip((page - 1) * 3).Take(3)", "    .Select(b => b.Nom).ToListAsync();"],
      choix: [
        { t: "Crabe, Crevette, Moule", non: "Tu en as sauté deux. On saute toute la première page." },
        { t: "Coque, Crabe, Crevette", non: "Tu n'as sauté que le <em>Bigorneau</em>. Il n'est pas content. Une page en compte trois." },
        { t: "Crevette, Moule, Oursin", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Bateau { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class RegateContext : DbContext { public DbSet<Bateau> Bateaux => Set<Bateau>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); foreach (string n in new[] { \"Oursin\", \"Crabe\", \"Bigorneau\", \"Palourde\", \"Moule\", \"Coque\", \"Crevette\" }) _db.Bateaux.Add(new Bateau { Nom = n }); _db.SaveChanges();", "@", "Console.WriteLine(string.Join(\", \", noms));"] },
      indices: [
        "Pour la page 2, combien de noms saute-t-on ?",
        "Une page moins une, fois trois.",
        "On en saute trois, puis on en prend trois."
      ],
      reussite: "Tous présents. Sauf <em>L'Insubmersible</em> : il ne crie pas son nom, il attend qu'on le lui demande. Et dans un creux de silence, quelqu'un tousse. Tout petit. Tout sec.",
      trouve: "Sauter les pages d'avant, puis prendre une page."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vigie a pendu une clochette à la porte de la base. <em>Ding</em>, à chaque question. Et <code>_compteur</code> les compte. Bien au chaud, on prépare une recherche : les vents en « ise », rangés par nom.",
      demande: "Que s'affiche-t-il ?",
      montre: ["var query = _db.Vents.Where(v => v.Nom.Contains(\"ise\"));", "query = query.OrderBy(v => v.Nom);", "", "Console.WriteLine(_compteur.Requetes);"],
      reponses: ["0", "zéro"],
      faux: [
        { t: "1", non: "Tu as entendu la cloche ? Non. On a <em>préparé</em> la question. On ne l'a pas posée." },
        { t: "2", non: "Deux lignes de C#, et pas un mot à la base. Rien n'est parti." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "using Microsoft.EntityFrameworkCore.Diagnostics;", "public class Compteur : DbCommandInterceptor { public static readonly Compteur Unique = new(); public static int EnPlus; int n; public int Requetes => n + EnPlus; public void Reset() => n = 0;", "public override InterceptionResult<System.Data.Common.DbDataReader> ReaderExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r) { n++; return r; }", "public override ValueTask<InterceptionResult<System.Data.Common.DbDataReader>> ReaderExecutingAsync(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r, CancellationToken a = default) { n++; return ValueTask.FromResult(r); } }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).AddInterceptors(Compteur.Unique); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); _db.Vents.AddRange(new Vent { Nom = \"Bise\" }, new Vent { Nom = \"Brise\" }); _db.SaveChanges(); var _compteur = Compteur.Unique; _compteur.Reset();", "@"] },
      indices: [
        "Écrire une question, ce n'est pas la poser.",
        "Cherche un <code>ToListAsync</code>, ou un <code>await</code>.",
        "Il n'y en a pas."
      ],
      reussite: "Pas un <em>ding</em>. On peut donc ajouter un filtre, un tri, une page, tranquillement : la question ne part qu'à la fin, d'un seul coup. La toux reprend. Vers bâbord.",
      trouve: "Une requête se prépare. Elle ne part qu'au <code>ToListAsync()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Combien de questions coûte la page des vents ? Le compteur annonce cent quarante. Impossible ! Ah : il compte depuis ce matin, les préparatifs avec. Avant de mesurer, qu'il oublie tout.",
      demande: "Remets _compteur à zéro.",
      montre: ["@", "await _client.GetAsync(\"/vents\");", "Console.WriteLine(_compteur.Requetes);"],
      reponses: ["_compteur.Reset();"],
      faux: [
        { t: "_compteur = 0;", non: "Tu remplaces le compteur par un chiffre. La clochette tombe à l'eau." },
        { t: "_compteur.Requetes = 0;", non: "Cette case se lit, elle ne s'écrit pas. Demande-le au compteur lui-même." },
        { t: "_compteur.Reset;", non: "Tu le montres du doigt. Il manque les parenthèses, pour qu'il le fasse." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "using Microsoft.EntityFrameworkCore.Diagnostics;", "public class Compteur : DbCommandInterceptor { public static readonly Compteur Unique = new(); public static int EnPlus; int n; public int Requetes => n + EnPlus; public void Reset() => n = 0;", "public override InterceptionResult<System.Data.Common.DbDataReader> ReaderExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r) { n++; return r; }", "public override ValueTask<InterceptionResult<System.Data.Common.DbDataReader>> ReaderExecutingAsync(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r, CancellationToken a = default) { n++; return ValueTask.FromResult(r); } }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { public DbSet<Vent> Vents => Set<Vent>(); }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).AddInterceptors(Compteur.Unique));", "var app = builder.Build(); app.MapGet(\"/vents\", (RegateContext db) => db.Vents.ToListAsync()); app.Run();", "public partial class Program { }", "// console", "Service<RegateContext>().Database.EnsureCreated(); var _compteur = Compteur.Unique; var _client = new HttpClient(new HttpClientHandler { UseProxy = false }) { BaseAddress = new Uri(Service<Microsoft.AspNetCore.Hosting.Server.IServer>().Features.Get<Microsoft.AspNetCore.Hosting.Server.Features.IServerAddressesFeature>()!.Addresses.First()) };", "Service<RegateContext>().Vents.Count();", "@"], sortie: "1" },
      indices: [
        "Le compteur a une méthode pour ça.",
        "« Remettre à zéro », en anglais, en cinq lettres.",
        "Avec des parenthèses, et un point-virgule."
      ],
      reussite: "Une seule question pour toute la page. Là ! Une bouée qui flotte de travers, et dessus, assis, tout gris : Mistral. Pavois s'en est lassé. « Il faisait moins de bruit », dit-il.",
      trouve: "On remet à zéro, on mesure, on lit. Dans cet ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La page coûte une question. « Et demain ? » dit Radoub, quelque part dans la brume. Demain, quelqu'un oubliera un <code>Include</code>, et elle en posera vingt-cinq. Que l'essai s'en aperçoive avant nous.",
      demande: "Exige au plus 2 requêtes.",
      montre: ["_compteur.Reset();", "await _client.GetAsync(\"/vents\");", "@"],
      reponses: ["_compteur.Requetes.Should().BeLessThanOrEqualTo(2);", "_compteur.Requetes.Should().BeLessThan(3);"],
      faux: [
        { t: "_compteur.Requetes.Should().Be(2);", non: "Exactement deux ? Aujourd'hui, une seule suffit, et ton essai se fâche. On ne punit pas les bons." },
        { t: "_compteur.Requetes.Should().BeLessThan(2);", non: "Deux, c'est encore permis. <em>Au plus</em> deux." },
        { t: "_compteur.Should().BeLessThanOrEqualTo(2);", non: "Le compteur est une clochette. Compare son <em>nombre</em> de requêtes." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "using Microsoft.EntityFrameworkCore.Diagnostics;", "public class Compteur : DbCommandInterceptor { public static readonly Compteur Unique = new(); public static int EnPlus; int n; public int Requetes => n + EnPlus; public void Reset() => n = 0;", "public override InterceptionResult<System.Data.Common.DbDataReader> ReaderExecuting(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r) { n++; return r; }", "public override ValueTask<InterceptionResult<System.Data.Common.DbDataReader>> ReaderExecutingAsync(System.Data.Common.DbCommand c, CommandEventData e, InterceptionResult<System.Data.Common.DbDataReader> r, CancellationToken a = default) { n++; return ValueTask.FromResult(r); } }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class RegateContext(DbContextOptions<RegateContext> o) : DbContext(o) { public DbSet<Vent> Vents => Set<Vent>(); }", "// Program.cs", "var builder = WebApplication.CreateBuilder(args); builder.Services.AddDbContext<RegateContext>(o => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).AddInterceptors(Compteur.Unique));", "var app = builder.Build(); app.MapGet(\"/vents\", (RegateContext db) => db.Vents.ToListAsync()); app.Run();", "public partial class Program { }", "// console", "Service<RegateContext>().Database.EnsureCreated(); var _compteur = Compteur.Unique; var _client = new HttpClient(new HttpClientHandler { UseProxy = false }) { BaseAddress = new Uri(Service<Microsoft.AspNetCore.Hosting.Server.IServer>().Features.Get<Microsoft.AspNetCore.Hosting.Server.Features.IServerAddressesFeature>()!.Addresses.First()) };", "foreach (int n in new[] { 1, 2, 25 }) { Essai.Combien = n; Console.WriteLine($\"{n} : {Essais.Couleur(typeof(Essai))}\"); }", "// Essai.cs", "public class Essai(WebApplicationFactory<Program> usine) : IClassFixture<WebApplicationFactory<Program>>", "{", "    public static int Combien; HttpClient _client = usine.CreateClient(); Compteur _compteur = Compteur.Unique;", "    [Fact] public async Task Sans_n_plus_un() { Compteur.EnPlus = Combien - 1;", "@", "}", "}"], sortie: "1 : vert\n2 : vert\n25 : rouge" },
      indices: [
        "C'est <code>_compteur.Requetes</code> qu'on regarde.",
        "« Devrait être plus petit que, ou égal à… », en anglais.",
        "<code>Be</code>, <code>LessThan</code>, <code>OrEqualTo</code> : le tout attaché."
      ],
      reussite: "Une, deux : vert. Vingt-cinq : rouge. La vitesse, elle aussi, a désormais quelqu'un qui la surveille. On installe Mistral dans le hamac de Vigie, avec une couverture."
    }
  ],
  fin: "Un vent acheté ne rentre plus en bouteille. Il ne sait plus où aller. Au milieu de la nuit, Vigie entend un tout petit bruit de verre. Risée est sortie de la sienne. Elle s'est mise tout contre lui, et elle souffle, doucement, pour lui montrer. <em>Fffff</em>, fait le ciel.",
  acquis: "Tu sais chercher, découper en pages, et prouver que c'est rapide.",
  suite: "Dimanche, le plus grand port du monde. Cent places, séparées par cent jetées de corne, toutes pareilles, serrées, bien droites. Et pris entre deux jetées, un câble blanc, si fin qu'on dirait un fil. Il sent la lavande."
};
