/* Leçon 4 — « Contre vents et petites marées », épisode 4 : du MCD à la migration, Restrict, une migration partie ne se réécrit pas, HasPrecision.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Au cordeau",
  decor: "marees-foret",
  decorFin: "marees-journal",
  avant: "D'île en île, la <em>Coquille</em> loue des vents. Tison éclaire, Vigie regarde, et la capitaine Bernique, qui ne voulait pas partir, commence à fredonner.",
  debut: "Mardi. Des arbres à perte de vue, tous de la même taille, tous penchés du même côté. « C'est le vent », dit la capitaine. Il n'y a pas de vent. Elle tient la barre d'une main, et elle fredonne une très vieille chanson : <em>« Qui tire la Chaîne emporte la mer. »</em> « Quelle chaîne ? » demande Tison. Elle s'arrête aussitôt.",
  but: "Dessiner la réserve des vents, puis la faire naître dans la base.",
  etapes: [
    {
      type: "ordonner",
      recit: "Les arbres poussent par touffes. Chaque touffe a son trou, bien rond. Quelqu'un a <em>dessiné</em> cette forêt avant de la planter. Les vents, c'est pareil : une famille a plusieurs vents, et chaque vent, une seule famille.",
      demande: "Range le travail, de l'idée jusqu'aux tables.",
      morceaux: [
        "Dessiner les objets et leurs liens : le MCD",
        "Écrire les classes C#, et le <code>DbContext</code>",
        "Générer la migration",
        "L'appliquer : les tables existent"
      ],
      intrus: [
        { t: "Créer les tables à la main, vite fait", non: "Et demain, sur une base vide, qui saura refaire les mêmes ? Pas toi." }
      ],
      indices: [
        "On commence avec un crayon. Pas avec un clavier.",
        "Une migration se déduit des classes. Il faut donc qu'elles existent.",
        "Générer écrit un fichier. Appliquer touche à la base."
      ],
      reussite: "Un trou, une touffe ; une famille, ses vents. « Regardez, dit Vigie, les arbres n'ont pas de racines. — Mange ta soupe », dit la capitaine. Mais elle a regardé.",
      trouve: "Le plan, les classes, la migration, la base. Dans cet ordre."
    },
    {
      type: "toucher", code: true,
      recit: "Le commodore Pavois achète la moitié de la forêt, pour ses mâts. Il empoigne un trou, et tire. Rien ne vient : la touffe est dedans. Que la base fasse pareil : pas question d'arracher une famille qui a encore des vents.",
      demande: "Quel comportement, à la suppression ?",
      montre: ["e.HasOne(v => v.Famille).WithMany()", " .OnDelete(@);"],
      choix: [
        { t: "DeleteBehavior.Cascade", non: "La famille s'en va, et ses vents avec elle. Bise, Tramontane, Mistral : d'un seul coup." },
        { t: "false", non: "« Non » à quoi ? La base veut le nom d'un comportement." },
        { t: "DeleteBehavior.Restrict", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Famille { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public long FamilleId { get; set; } public Famille Famille { get; set; } = null!; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Famille> Familles => Set<Famille>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null);", "protected override void OnModelCreating(ModelBuilder b) { b.Entity<Vent>(e => {", "@", "}); } }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); var nord = new Famille { Nom = \"Vents du nord\" };", "foreach (string n in new[] { \"Bise\", \"Tramontane\", \"Mistral\" }) _db.Vents.Add(new Vent { Nom = n, Famille = nord, PrixAchat = 1250.50m }); _db.SaveChanges(); _db.ChangeTracker.Clear();", "_db.Familles.Remove(_db.Familles.Single());", "try { _db.SaveChanges(); Console.Write(\"accepté\"); } catch (DbUpdateException) { Console.Write(\"refusé\"); }", "Console.WriteLine($\", {new RegateContext().Vents.Count()} vents\");"], sortie: "refusé, 3 vents" },
      indices: [
        "On ne veut ni tout perdre, ni laisser des orphelins.",
        "La base doit dire non.",
        "« Restreindre », en anglais."
      ],
      reussite: "La base a dit non, et les vents n'ont pas bougé. Pavois est tombé assis. Il achète aussi l'endroit où il est assis.",
      trouve: "<code>Restrict</code> : on n'efface pas ce dont quelqu'un dépend encore."
    },
    {
      type: "toucher",
      recit: "Vexé, Pavois rature son journal du 1er mai : il y serait parti premier. Trop tard, les onze autres ont recopié la page. Une migration, c'est pareil. <code>Initial</code> est partie, et l'on y a oublié la <code>Force</code>.",
      demande: "On ajoute Force dans Initial, puis on relance. Quelles colonnes trouve-t-on ?",
      montre: ["# Initial est déjà appliquée ; on vient d'y ajouter Force", "dotnet ef database update"],
      choix: [
        { t: "Id, Nom, Force", non: "On l'aurait bien voulu. Mais EF a un carnet, et il y a déjà coché <code>Initial</code>." },
        { t: "Id, Nom", oui: true },
        { t: "Aucune : tout est à refaire", non: "Rien n'est effacé. Rien n'est ajouté non plus. EF a jeté un œil à son carnet, et il est reparti." }
      ],
      preuve: { lang: "bash", dans: ["# terminal", "mkdir regate; cd regate", "page Modele.cs 'public class Vent { public int Id { get; set; } public string Nom { get; set; } = \"\"; }' 'public class Regate(DbContextOptions<Regate> o) : DbContext(o) { public DbSet<Vent> Vents => Set<Vent>(); }'", "page Program.cs 'var builder = WebApplication.CreateBuilder(args);' 'builder.Services.AddDbContext<Regate>(o => o.UseSqlServer(\"Server=localhost;Database=Regate\"));' 'builder.Build().Run();'", "(dotnet ef migrations add Initial; dotnet ef database update) > /dev/null 2>&1", "sed -i 's/\\( *\\)\\(Nom = table.Column.*\\)/\\1\\2,\\n\\1Force = table.Column<int>(nullable: true)/; s/,,/,/' Migrations/*_Initial.cs", "grep -c \"Force = \" Migrations/*_Initial.cs > /dev/null || echo \"rien d'ajouté\"", "(", "@", ") > /dev/null 2>&1", "python3 -c 'import sqlite3; print(\", \".join(l[1] for l in sqlite3.connect(\"Regate.db\").execute(\"PRAGMA table_info(Vents)\")))'"] },
      indices: [
        "EF note dans une table les migrations déjà faites.",
        "Une migration cochée n'est jamais rejouée.",
        "La base n'a donc pas changé."
      ],
      reussite: "Une page partie ne se rature pas : on en écrit une autre, <code>AjoutForce</code>. Les douze bateaux la recevront. Pavois, lui, colle une page par-dessus la page. Ça se voit.",
      trouve: "Une migration partie ne change plus. On corrige avec une nouvelle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste l'argent. Pavois veut déjà <em>acheter</em> le Mistral : mille deux cent cinquante écus, et cinquante centimes. Ni flottant, ni à peu près : une colonne exacte. Six chiffres en tout, dont deux après la virgule.",
      demande: "Donne sa précision au prix d'achat.",
      montre: ["e.Property(v => v.PrixAchat).@;"],
      reponses: ["HasPrecision(6, 2)"],
      faux: [
        { t: "HasPrecision(4, 2)", non: "Quatre en tout, dont deux après : il n'en reste que deux devant. Le Mistral n'entre pas." },
        { t: "HasPrecision(2, 6)", non: "Le total d'abord, les décimales ensuite. Là, c'est tête-bêche." },
        { t: "HasMaxLength(6)", non: "Ça, c'est la longueur d'un <em>texte</em>. Ici, on compte des chiffres." },
        { t: "HasPrecision(6)", non: "Six chiffres, et combien après la virgule ? Les centimes attendent." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Famille { public long Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public long FamilleId { get; set; } public Famille Famille { get; set; } = null!; }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Famille> Familles => Set<Famille>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null);", "protected override void OnModelCreating(ModelBuilder b) { b.Entity<Vent>(e => {", "@", "}); } }", "// Program.cs", "var _db = new RegateContext(); _db.Database.EnsureCreated(); var nord = new Famille { Nom = \"Vents du nord\" };", "foreach (string n in new[] { \"Bise\", \"Tramontane\", \"Mistral\" }) _db.Vents.Add(new Vent { Nom = n, Famille = nord, PrixAchat = 1250.50m }); _db.SaveChanges(); _db.ChangeTracker.Clear();", "var prix = _db.Model.FindEntityType(typeof(Vent))!.FindProperty(\"PrixAchat\")!;", "Console.WriteLine($\"{prix.GetPrecision()} chiffres, dont {prix.GetScale() ?? 0} après la virgule ; Mistral : {_db.Vents.Single(v => v.Nom == \"Mistral\").PrixAchat.ToString(\"0.00\", System.Globalization.CultureInfo.InvariantCulture)}\");"], sortie: "6 chiffres, dont 2 après la virgule ; Mistral : 1250.50" },
      indices: [
        "La méthode commence par <code>Has</code>, comme <code>HasIndex</code> et <code>HasOne</code>.",
        "Le mot est presque le même en français : la « précision ».",
        "Deux nombres : le total, puis les décimales."
      ],
      reussite: "Au centime. Au pied des arbres, le sol est en bois, verni, sans un grain de terre. Radoub lève l'aile verte. On ne l'a toujours pas vu arriver."
    }
  ],
  fin: "Le soir, Vigie redescend du mât. « Au bout de la forêt, il y a un trou ! — Un trou ? — Tout au bout. Pour accrocher la forêt. — On n'accroche pas les forêts, Vigie. Montre tes mains. » Propres. Toutes propres. Neuf heures : <em>fffff</em>, et ça sent la bougie.",
  acquis: "Tu sais passer d'un plan à des tables, et ne jamais réécrire ce qui est parti.",
  suite: "Mercredi, une tour. Haute, ronde, en argent, sans porte ni fenêtre, et creusée de mille petites niches. « Pour les oiseaux », dit la capitaine. Il n'y a pas d'oiseaux. Il n'y a que Radoub, et il est au pied."
};
