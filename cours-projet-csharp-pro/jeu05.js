/* Leçon 5 — « Contre vents et petites marées », épisode 5 : une propriété calculée, une méthode d'extension, l'essai qui demande une base, Should().
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Mille niches, et personne",
  decor: "marees-tour",
  decorFin: "marees-risee",
  avant: "La capitaine connaît une chanson sur une Chaîne, et n'aime pas qu'on lui demande la suite. À chaque escale, Maître Radoub contrôle le code.",
  debut: "Mercredi. La tour brille à en avoir mal aux yeux. Mille niches, rangées comme des alvéoles, et pas une plume. On l'escalade, sauf la capitaine (« Bernique ! »). Elle est creuse, avec un sommet tout rond. « À quoi sert une tour sans porte ? » dit Tison. « À ne pas se piquer », dit Vigie. Personne ne lui demande ce qu'elle veut dire.",
  but: "Écrire la règle une seule fois, et son essai le même jour.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque vent a sa niche, dans la base. Mais tout n'a pas besoin d'une niche. « Est-il louable ? » se <em>calcule</em> : il suffit de regarder le stock. On ne range pas la réponse, on la refait.",
      demande: "Combien de colonnes, dans la table Vents ?",
      montre: ["public class Vent", "{", "    public long Id { get; set; }", "    public string Nom { get; set; } = \"\";", "    public int StockLocation { get; set; }", "    [NotMapped] public bool EstLouable => StockLocation > 0;", "}"],
      reponses: ["3", "trois"],
      faux: [
        { t: "4", non: "Tu as donné une niche à la réponse. Regarde son étiquette : <code>[NotMapped]</code>." },
        { t: "2", non: "<code>Id</code> compte aussi : c'est lui qui dit de quel vent on parle." },
        { t: "0", non: "Si ! Il faut bien ranger les noms quelque part." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "@", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); _db.Database.OpenConnection();", "using var c = _db.Database.GetDbConnection().CreateCommand(); c.CommandText = \"SELECT * FROM Vents\"; using var l = c.ExecuteReader();", "Console.WriteLine(l.FieldCount);"] },
      indices: [
        "Compte les propriétés qui se rangent.",
        "Celle qui porte la petite flèche <code>=&gt;</code> ne se range pas.",
        "Un numéro, un nom, un stock."
      ],
      reussite: "Si le stock change, la réponse change avec lui. Une réponse rangée, elle, finit par mentir. Vigie en sait quelque chose : elle note tout, et personne ne la lit.",
      trouve: "Ce qui se calcule ne se range pas : <code>[NotMapped]</code>, et une flèche."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Toute la journée, on demande les vents louables. On aimerait que ce mot-là appartienne aux requêtes : <code>_db.Vents.Louables()</code>. On peut greffer une méthode sur un type qui n'est pas à soi. Il manque un tout petit mot.",
      demande: "Fais-en une méthode d'extension.",
      montre: ["public static class VentQueries", "{", "    public static IQueryable<Vent> Louables(@ IQueryable<Vent> q) =>", "        q.Where(v => v.StockLocation > 0);", "}"],
      reponses: ["this"],
      faux: [
        { t: "static", non: "La méthode l'est déjà. Il en faut un autre, qui désigne « celui sur qui on m'appelle »." },
        { t: "ref", non: "Non. On cherche le mot par lequel un objet dit « moi »." },
        { t: "extends", non: "Un autre langage, une autre île. En C#, c'est plus discret." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } [NotMapped] public bool EstLouable => StockLocation > 0; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).Ecouter(); }", "// VentQueries.cs", "@", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated();", "_db.Vents.AddRange(new Vent { Nom = \"Zéphyr\", StockLocation = 0 }, new Vent { Nom = \"Bise\", StockLocation = 3 }, new Vent { Nom = \"Risée\", StockLocation = 1 }); _db.SaveChanges(); _db.ChangeTracker.Clear(); Mots.Ordres.Clear();", "Console.WriteLine(string.Join(\", \", _db.Vents.Louables().Select(v => v.Nom)));"], sortie: "Bise, Risée" },
      indices: [
        "Quatre lettres.",
        "Une classe s'en sert pour parler d'elle-même.",
        "« Ceci », en anglais."
      ],
      reussite: "Bise et… Risée ? Au fond de l'étagère, une bouteille minuscule. C'est elle qui faisait toc, toc. Dans le registre, en face de son nom : loué par, rien. Loué par, rien.",
      trouve: "<code>this</code> devant le premier paramètre : la méthode se greffe sur ce type."
    },
    {
      type: "toucher", code: true,
      recit: "Radoub veut des essais. Il en existe de deux sortes. Les uns regardent une règle, et répondent avant qu'on ait fini de demander. Les autres interrogent une vraie base : c'est plus long, il faut la lui préparer.",
      demande: "Lequel a besoin de la base ?",
      montre: ["[Fact] public async Task Un_essai()", "{", "    @", "}"],
      choix: [
        { t: "new Vent { StockLocation = 0 }.EstLouable.Should().BeFalse();", non: "Un vent tout neuf, une règle, et c'est fini. Aucune base n'a rien senti." },
        { t: "(await _db.Vents.Louables().CountAsync()).Should().Be(2);", oui: true },
        { t: "new Vent { StockLocation = 3 }.EstLouable.Should().Be(true);", non: "Celui-là tient dans une niche. Il ne demande rien à personne." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } [NotMapped] public bool EstLouable => StockLocation > 0; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).Ecouter(); }", "public static class VentQueries { public static IQueryable<Vent> Louables(this IQueryable<Vent> q) => q.Where(v => v.StockLocation > 0); }", "// Essai.cs", "public class Essai", "{", "    RegateContext _db = new();", "    @", "}", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated();", "_db.Vents.AddRange(new Vent { Nom = \"Zéphyr\", StockLocation = 0 }, new Vent { Nom = \"Bise\", StockLocation = 3 }, new Vent { Nom = \"Risée\", StockLocation = 1 }); _db.SaveChanges(); _db.ChangeTracker.Clear(); Mots.Ordres.Clear();", "Console.WriteLine(Essais.Couleur(typeof(Essai)) + (Mots.Ordres.Count > 0 ? \", et la base a répondu\" : \", sans déranger la base\"));"], sortie: "vert, et la base a répondu" },
      indices: [
        "Cherche celui qui attend quelque chose.",
        "<code>await</code> : on parle à quelqu'un, qui met du temps à répondre.",
        "<code>_db</code>, c'est la porte de la base."
      ],
      reussite: "Celui-là parle à un vrai MySQL, le même que dans la cale. Une fausse base aurait dit oui à tout, pour faire plaisir. « Beaucoup de fidèles ont coulé par politesse », dit la capitaine.",
      trouve: "La règle seule : pas de base. La requête : une vraie base."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Risée tient dans une bouteille de parfum. On la croit trop petite, alors on ne la propose plus, et comme on ne la propose plus… Écris l'essai qui fera taire tout le monde. Il doit se lire comme une phrase.",
      demande: "Exige que risee soit louable.",
      montre: ["[Fact] public void Risee_se_loue()", "{", "    var risee = new Vent { Nom = \"Risée\", StockLocation = 1 };", "    @", "}"],
      reponses: ["risee.EstLouable.Should().BeTrue();", "risee.EstLouable.Should().Be(true);"],
      faux: [
        { t: "risee.EstLouable.Should().BeFalse();", non: "Tu exiges qu'elle ne le soit <em>pas</em>. Rouge. Elle a tapé sur le verre." },
        { t: "risee.EstLouable.BeTrue();", non: "Il manque le verbe : « devrait »." },
        { t: "risee.EstLouable;", non: "Tu lis la réponse, et tu n'exiges rien. Le compilateur te regarde avec tristesse." },
        { t: "Assert.True(risee.EstLouable);", marche: true, non: "Juste, et vert ! Mais ça ne se lit pas comme une phrase. Commence par <code>risee</code>, et sers-toi de <code>Should()</code>." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } [NotMapped] public bool EstLouable => StockLocation > 0; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null).Ecouter(); }", "// Essai.cs", "public class Essai", "{", "    @", "}", "// Program.cs", "Console.WriteLine(Essais.Couleur(typeof(Essai)));"], sortie: "vert" },
      indices: [
        "Commence par ce qu'on regarde : <code>risee.EstLouable</code>.",
        "« Devrait », en anglais, avec des parenthèses.",
        "« Être vrai », en anglais, attaché : <code>Be…()</code>"
      ],
      reussite: "Vert. C'est écrit, c'est vérifié, et ça le restera. Dans la petite bouteille, on n'entend plus rien. C'est un silence content."
    }
  ],
  fin: "La capitaine a lu le registre, elle aussi. « Personne ? — Personne. — Moi non plus, dit-elle, et elle va astiquer autre chose. » Neuf heures. <em>Fffff.</em> Juste avant la nuit, Vigie crie que l'eau a baissé, sur la tour. D'une niche. Une seule.",
  acquis: "Tu sais loger une règle à un seul endroit, avec son essai.",
  suite: "Jeudi : un radeau à la dérive. Des dizaines de troncs couchés bien serrés, et sur chacun, une énorme tête rouge. « Pas un geste, souffle la capitaine. Et toi, le dragon : pas un <em>éternuement</em>. »"
};
