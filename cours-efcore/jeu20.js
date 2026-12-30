/* Leçon 20 — « Encore mardi », épisode 20 : la synthèse, des règles aux requêtes clés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Seize oiseaux",
  decor: "mardi-plateau",
  decorFin: "mardi-parapet",
  avant: "Tison se souvient de tout. Et Demain propose un marché : retirer les deux promesses du plateau, et le village aura son mercredi, sans les amoureux.",
  debut: "« Dès demain… » répète Barbotine. Tout le village regarde ses chaussures. C'est Colombine qui parle. « Et le gâteau, alors, il serait pour <em>qui</em> ? » Voilà. On cuira tout, ou rien. Une seule fournée, la dernière : trois cent douze invités, quarante tables, seize oiseaux, et deux promesses.",
  but: "Prépare le plateau du dernier mardi.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Barbotine a rangé chaque règle dans sa propre classe : les chaises, les tables, les carnets. Douze classes, dans le même projet. Il ne reste qu'à les appliquer. Toutes, d'un seul geste.",
      demande: "Lequel ?",
      montre: ["protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "    @", "}"],
      choix: [
        { t: "modelBuilder.ApplyConfiguration(new TableConfiguration());", non: "Une seule, celle des tables. Les chaises se rebiffent." },
        { t: "modelBuilder.Entity<Invite>().ToTable(\"Invites\");", non: "Un nom de table. Et les douze classes dorment toujours." },
        { t: "modelBuilder.ApplyConfigurationsFromAssembly(typeof(Laveille).Assembly);", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Invite.Nom : 200\nTable.Nom : 80", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Table { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class InviteConfiguration : IEntityTypeConfiguration<Invite> { public void Configure(EntityTypeBuilder<Invite> b) => b.Property(i => i.Nom).HasMaxLength(200); }", "public class TableConfiguration : IEntityTypeConfiguration<Table> { public void Configure(EntityTypeBuilder<Table> b) => b.Property(t => t.Nom).HasMaxLength(80); }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Table> Tables => Set<Table>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "@", "}", "// Program.cs", "var modele = new Laveille().Model;", "foreach (var t in new[] { typeof(Invite), typeof(Table) }) Console.WriteLine($\"{t.Name}.Nom : {modele.FindEntityType(t)!.FindProperty(\"Nom\")!.GetMaxLength()}\");"] },
      indices: [
        "Au pluriel : <em>toutes</em> les configurations.",
        "Elles sont dans le même projet, une fois compilé : l'<em>assembly</em>.",
        "On désigne ce projet par une de ses classes, avec <code>typeof(…)</code>."
      ],
      reussite: "Douze règles, un geste. Les tablettes se mettent au garde-à-vous. « Ma mère aurait aimé », dit Barbotine. Puis : « C'est ma première grande fournée, vous savez. » Oui. Vous savez.",
      trouve: "<code>ApplyConfigurationsFromAssembly</code> : toutes les classes de configuration, d'un coup."
    },
    {
      type: "toucher", code: true,
      recit: "Les coquelicots de la table d'honneur ne veulent pas rester. Tison les note au registre, il enregistre, il se retourne : plus de fleurs. Trois fois. Il commence à fumer.",
      demande: "Touche la ligne à corriger.",
      montre: ["using var jour = new Laveille();", "var honneur = jour.Tables.AsNoTracking().First(t => t.Nom == \"honneur\");", "honneur.Fleurs = \"coquelicots\";", "jour.SaveChanges();"],
      choix: [
        { t: "using var jour = new Laveille();", non: "Le registre s'ouvre très bien." },
        { t: "var honneur = jour.Tables.AsNoTracking().First(t => t.Nom == \"honneur\");", oui: true },
        { t: "honneur.Fleurs = \"coquelicots\";", non: "Une affectation toute simple. C'est justement ce qu'il faut faire." },
        { t: "jour.SaveChanges();", non: "L'envoi part. Il n'a rien à envoyer : pourquoi ?" }
      ],
      preuve: { lang: "dotnet", corrige: "var honneur = jour.Tables.First(t => t.Nom == \"honneur\");", sortie: "table d'honneur : coquelicots", dans: ["// Laveille.cs", "public class Table { public int Id { get; set; } public string Nom { get; set; } = \"\"; public string Fleurs { get; set; } = \"\"; }", "public class Laveille : DbContext { public DbSet<Table> Tables => Set<Table>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Table { Nom = \"honneur\", Fleurs = \"aucune\" }); avant.SaveChanges();", "@", "Console.WriteLine(\"table d'honneur : \" + new Laveille().Tables.Single().Fleurs);"] },
      indices: [
        "<code>SaveChanges</code> n'écrit que ce qui a changé. Encore faut-il que la chouette l'ait vu.",
        "Elle portait un chapeau, l'autre soir.",
        "Cherche le mot qui coupe le suivi."
      ],
      reussite: "« Elle avait gardé son <em>chapeau</em> ! » Tison le retire. La chouette ouvre son œil, vexée. <em>Clic.</em> Les coquelicots restent. Sept heures et demie sonnent. Les guirlandes s'allument toutes seules.",
      trouve: "Pour modifier une entité, il faut qu'elle soit suivie."
    },
    {
      type: "ordonner", code: true,
      recit: "Le banquet se sert par tablées de huit, table par table, et dans l'ordre alphabétique. La requête de Barbotine est tombée par terre. Elle s'est cassée en six morceaux.",
      demande: "Recolle-la, pour servir la <em>deuxième</em> tablée.",
      montre: ["@", "foreach (var i in tablee) Console.Write(i.Nom + \" \");"],
      morceaux: ["var tablee = jour.Invites", "    .OrderBy(i => i.TableId)", "    .ThenBy(i => i.Nom)", "    .Skip(8)", "    .Take(8)", "    .ToList();"],
      preuve: { lang: "dotnet", sortie: "I J K L M N O P", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int TableId { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.AddRange(\"QCXAKZFMTBOVHJSDNWEPGULIRY\".Select(c => new Invite { Nom = c.ToString(), TableId = c < 'M' ? 1 : c < 'T' ? 2 : 3 })); jour.SaveChanges();", "@"] },
      indices: [
        "On part de la table, on finit par ce qui fait partir la question.",
        "Trier, puis départager : le deuxième tri suit toujours le premier.",
        "On saute la première tablée <em>avant</em> de prendre la suivante."
      ],
      reussite: "Trier, départager, sauter, prendre, et faire partir. La soupe est servie pour huit. Personne n'y touchera avant minuit, mais c'est le principe. Dehors, le jour baisse pour la dernière fois. Peut-être.",
      trouve: "<code>OrderBy</code>, <code>ThenBy</code>, <code>Skip</code>, <code>Take</code>, <code>ToList</code> : toujours dans cet ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Huit heures moins cinq. Il te faut la liste de celles et ceux qui seront cachés autour du pont, en silence, dans l'ordre des chaises. Un nom et un numéro par personne, rien d'autre.",
      demande: "Rends les <code>Invites</code> où <code>EstLa</code> est vrai, triés par <code>Chaise</code>, projetés en <code>CacheDto</code> (<code>Nom</code>, <code>Chaise</code>). Lambda <code>i</code>.",
      montre: ["// public class CacheDto { public string Nom { get; set; } public int Chaise { get; set; } }", "var cachette = @;"],
      reponses: ["jour.Invites.Where(i => i.EstLa).OrderBy(i => i.Chaise).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise }).ToList()", "jour.Invites.OrderBy(i => i.Chaise).Where(i => i.EstLa).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise }).ToList()", "await jour.Invites.Where(i => i.EstLa).OrderBy(i => i.Chaise).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise }).ToListAsync()", "jour.Invites.Where(i => i.EstLa == true).OrderBy(i => i.Chaise).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise }).ToList()"],
      faux: [
        { t: "jour.Invites.OrderBy(i => i.Chaise).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise }).ToList()", non: "Même les absents ? Ils feront du bruit en arrivant." },
        { t: "jour.Invites.Where(i => i.EstLa).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise }).ToList()", non: "Dans l'ordre des chaises, sinon ça se bouscule dans les buissons." },
        { t: "jour.Invites.Where(i => i.EstLa).OrderBy(i => i.Chaise).ToList()", non: "Tu ramènes les gens tout entiers. On ne veut qu'un nom et un numéro." },
        { t: "jour.Invites.Where(i => i.EstLa).OrderBy(i => i.Chaise).Select(i => new CacheDto { Nom = i.Nom, Chaise = i.Chaise })", non: "Elle ne part pas ! Pas ce soir. Pas <em>ce</em> soir." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "oncle Grès (40), tante Argile (41), le facteur (43), Colombine (58)", dans: ["// Laveille.cs", "public class CacheDto { public string Nom { get; set; } = \"\"; public int Chaise { get; set; } }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Chaise { get; set; } public bool EstLa { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new Invite { Nom = \"Colombine\", Chaise = 58, EstLa = true }, new Invite { Nom = \"tante Argile\", Chaise = 41, EstLa = true }, new Invite { Nom = \"le dentiste\", Chaise = 12 }, new Invite { Nom = \"oncle Grès\", Chaise = 40, EstLa = true }, new Invite { Nom = \"le facteur\", Chaise = 43, EstLa = true }); jour.SaveChanges();", "@", "List<CacheDto> liste = cachette;", "Console.WriteLine(string.Join(\", \", liste.Select(c => $\"{c.Nom} ({c.Chaise})\")));"] },
      indices: [
        "Garder, trier, projeter, faire partir.",
        "Projeter vers une classe : <code>new CacheDto { Nom = …, Chaise = … }</code>.",
        "Et surtout, le dernier geste."
      ],
      reussite: "Trois cent douze personnes retiennent leur souffle derrière des buissons, des tonneaux, et, pour tante Argile, une charrette. Huit heures. Deux silhouettes montent sur le pont. Une de chaque côté."
    }
  ],
  fin: "« J'ai quelque chose à vous dire. — Moi aussi. — Après vous. — Non, après <em>vous</em>. » Dans les buissons, tout un village gémit. Alors Colombine sort de sa cachette, une boîte dans les bras. Elle pose ses oiseaux sur le parapet, un par un. Il y en a seize.",
  acquis: "Tu sais assembler toute une couche de données : des entités, des règles, des requêtes, et un seul enregistrement.",
  suite: "« Je les ai tous faits aujourd'hui, dit-elle. Tous les seize. Je ne m'en souviens pas. J'ai sept ans depuis onze ans. » Elle renifle. « J'aimerais bien avoir huit ans, s'il vous plaît. » Sur le pont, plus personne ne dit « après vous »."
};
