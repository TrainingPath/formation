/* Leçon 7 — « Contre vents et petites marées », épisode 7 : compter les voyages (N+1), la liste de fiches, le MySQL jetable de la CI, un record.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Quatre puits, pas d'eau",
  decor: "marees-puits",
  decorFin: "marees-hirondelle",
  avant: "Le soleil de la Mer Ronde ne se couche jamais tout seul : à neuf heures, un souffle passe, et il s'éteint. Vigie trouve cela louche.",
  debut: "Vendredi. On s'amarre au câble. L'île est lisse, nacrée, avec un rebord tout autour. Les onze autres bateaux arrivent, et tous veulent la liste des vents, en même temps. Pavois crie plus fort que les autres. Il va falloir ouvrir un guichet. Un vrai, qui répond à des machines.",
  but: "Ouvrir le guichet des vents : une API, et une seule question à la base.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier essai du guichet. On demande la liste des vents. Puis, pour chaque vent, on retourne en cale demander le nom de sa famille. Il y a douze vents. Tison fait les voyages. Il a de petites pattes.",
      demande: "Combien de voyages à la cale, en tout ?",
      montre: ["var vents = await _db.Vents.ToListAsync();   // les douze", "foreach (var v in vents)", "{", "    var famille = await _db.Familles.AsNoTracking().FirstAsync(f => f.Id == v.FamilleId);", "    Console.WriteLine($\"{v.Nom}, {famille.Nom}\");", "}"],
      reponses: ["13", "treize"],
      faux: [
        { t: "12", non: "Et le tout premier voyage, celui de la liste ?" },
        { t: "1", non: "Ce serait beau. Mais regarde : il y a un <code>await</code> <em>dans</em> la boucle." },
        { t: "24", non: "Il ne descend qu'une fois par vent. La liste, elle, vient d'un seul coup." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Famille { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public long FamilleId { get; set; } public Famille Famille { get; set; } = null!; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Famille> Familles => Set<Famille>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).Ecouter(); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); var f = new[] { \"Vents du nord\", \"Vents du sud\", \"Vents de mer\" }.Select(n => new Famille { Nom = n }).ToArray(); int i = 0;", "foreach (string n in new[] { \"Zéphyr\", \"Autan\", \"Risée\", \"Bise\", \"Sirocco\", \"Brise\", \"Tramontane\", \"Marin\", \"Noroît\", \"Mistral\", \"Foehn\", \"Suroît\" }) _db.Vents.Add(new Vent { Nom = n, Famille = f[i++ % 3], StockLocation = i % 4 }); _db.SaveChanges(); _db.ChangeTracker.Clear(); Mots.Ordres.Clear();", "var ecran = Console.Out; Console.SetOut(TextWriter.Null);", "@", "Console.SetOut(ecran);", "Console.WriteLine(Mots.Ordres.Count);"] },
      indices: [
        "Un voyage pour la liste.",
        "Puis un voyage par vent.",
        "Une fois, plus douze fois."
      ],
      reussite: "Pour douze vents, Tison boite. Pour mille, on ne l'aurait jamais revu. On appelle ce piège « N+1 » : un voyage, et un de plus pour chacun.",
      trouve: "Jamais de question à la base dans une boucle."
    },
    {
      type: "ordonner", code: true,
      recit: "Cette fois, une seule question, bien posée. On trie les vents par nom. Puis on fait de chacun une fiche : ce que les autres ont le droit de lire, et rien d'autre. Alors, seulement, on envoie Tison.",
      demande: "Range la phrase.",
      montre: ["var fiches = await _db.Vents", "    @"],
      morceaux: [".OrderBy(v => v.Nom)", ".Select(v => new VentDto(v.Nom, v.Famille.Nom, v.StockLocation > 0))", ".ToListAsync();"],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Famille { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public long FamilleId { get; set; } public Famille Famille { get; set; } = null!; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Famille> Familles => Set<Famille>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).Ecouter(); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); var f = new[] { \"Vents du nord\", \"Vents du sud\", \"Vents de mer\" }.Select(n => new Famille { Nom = n }).ToArray(); int i = 0;", "foreach (string n in new[] { \"Zéphyr\", \"Autan\", \"Risée\", \"Bise\", \"Sirocco\", \"Brise\", \"Tramontane\", \"Marin\", \"Noroît\", \"Mistral\", \"Foehn\", \"Suroît\" }) _db.Vents.Add(new Vent { Nom = n, Famille = f[i++ % 3], StockLocation = i % 4 }); _db.SaveChanges(); _db.ChangeTracker.Clear(); Mots.Ordres.Clear();", "@", "Console.WriteLine($\"{Mots.Ordres.Count} voyage, {fiches.Count} fiches, la première : {fiches[0].Nom}, {fiches[0].Famille}\");", "// Fiche.cs", "public record VentDto(string Nom, string Famille, bool Louable);"], sortie: "1 voyage, 12 fiches, la première : Autan, Vents du sud" },
      indices: [
        "Trie les vents tant que ce sont encore des vents.",
        "La fiche vient ensuite.",
        "La dernière ligne envoie la question. Après elle, c'est trop tard."
      ],
      reussite: "Un voyage, douze fiches, et le nom de la famille est déjà dessus. La base a fait la jointure toute seule. Tison pose les fiches, et demande si c'est vraiment <em>tout</em>.",
      trouve: "Trier, transformer en fiches, puis envoyer. Une question, une réponse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Radoub ne se contente pas d'une base pour rire. Pendant son contrôle, il lui faut un vrai MySQL, posé à côté du travail, neuf, et jeté après. Dans sa liste, ces voisins-là ont leur rubrique.",
      demande: "Nomme la rubrique.",
      montre: ["name: Escale", "on: [pull_request]", "jobs:", "  tests:", "    runs-on: ubuntu-latest", "    @", "      mysql:", "        image: mysql:8.4", "        env: { MYSQL_DATABASE: regate, MYSQL_ROOT_PASSWORD: ci }", "        ports: [\"3306:3306\"]", "    steps:", "      - run: dotnet test"],
      reponses: ["services:"],
      faux: [
        { t: "steps:", non: "Elles sont plus bas. Et une base n'est pas une étape : elle reste là pendant toutes les étapes." },
        { t: "needs:", non: "« A besoin de… » un autre <em>travail</em>. Ici, c'est un voisin, pas un travail." },
        { t: "services", non: "Presque ! Une rubrique se termine par « : »." },
        { t: "bases:", non: "Le contrôleur ne connaît pas ce mot-là. Il en a un plus général, pour tout ce qui rend service." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "@", "# terminal", "act pull_request -l > sortie 2>&1 && grep -q tests sortie && echo \"la liste est bonne\" || echo \"le contrôleur ne comprend pas\""], sortie: "la liste est bonne" },
      indices: [
        "Un voisin qui rend… quelque chose.",
        "C'est le même mot en français, au pluriel.",
        "Et deux points au bout."
      ],
      reussite: "Une base toute neuve, toutes les migrations rejouées depuis la première, et tout l'essai par-dessus. Puis Radoub jette la base à l'eau. Plouf. Demain, une autre.",
      trouve: "<code>services:</code> : une vraie base, neuve, le temps du contrôle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le guichet ouvre. Il ne sort jamais le vent lui-même, ni son prix d'achat, ni ce qu'on pense de lui : une fiche, courte, et figée. Personne ne doit pouvoir gribouiller dessus.",
      demande: "Déclare la fiche VentDto : un string Nom, puis un bool Louable.",
      montre: ["// VentDto.cs", "@", "", "// Program.cs", "var fiche = new VentDto(\"Risée\", true);"],
      reponses: ["public record VentDto(string Nom, bool Louable);", "record VentDto(string Nom, bool Louable);"],
      faux: [
        { t: "public class VentDto(string Nom, bool Louable);", non: "Une classe reçoit bien les valeurs… et n'en montre aucune. La fiche est blanche." },
        { t: "public record VentDto(Nom, Louable);", non: "Et leur type ? Un texte, puis un vrai ou faux." },
        { t: "public record VentDto(bool Louable, string Nom);", non: "Dans l'autre ordre : d'abord le nom. Sinon, « Risée » est vraie, et vrai est un nom." }
      ],
      preuve: { lang: "dotnet", dans: ["@", "var app = WebApplication.CreateBuilder(args).Build();", "app.MapGet(\"/api/vents\", () => new[] { fiche });", "app.Run();", "// console", "Lire(\"GET /api/vents\");"], sortie: "[{\"nom\":\"Risée\",\"louable\":true}]" },
      indices: [
        "Un seul mot remplace <code>class</code> : « enregistrement », en anglais.",
        "Tout tient sur une ligne : le nom, puis les valeurs entre parenthèses.",
        "<code>public record VentDto(string …, bool …);</code>"
      ],
      reussite: "Le guichet répond. Onze bateaux ont leur liste, et tout en bas, une ligne : « Risée, louable ». Pavois demande ce que c'est, comme on demanderait pour une tache."
    }
  ],
  fin: "Ce soir, la capitaine parle. Son dernier bateau s'appelait <em>L'Hirondelle</em>. Tout neuf. On était pressés, on ne l'a pas essayé. Il a coulé devant le quai, avec la fanfare. Tout le monde a nagé. « C'était il y a vingt ans. Depuis, je garde. » <em>Fffff.</em>",
  acquis: "Tu sais ouvrir un guichet qui ne montre que ce qu'il faut, en un seul voyage.",
  suite: "Samedi, il pleut. Pas de l'eau. Des rochers. Dorés, énormes, légers comme du pain. L'un d'eux tombe sur le pont, et se casse en deux. Tison s'approche. Il renifle. « On ne mange pas les rochers, Tison. »"
};
