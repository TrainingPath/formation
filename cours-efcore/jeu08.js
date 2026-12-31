/* Leçon 8 — « Encore mardi », épisode 8 : la relation N-1, clé étrangère et navigation, Restrict.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "La table douze",
  decor: "mardi-banquet",
  decorFin: "mardi-chaise-vide",
  avant: "Aucune règle n'est enfreinte, et la fournée éclate quand même, avant d'entrer au four. Restent les liens : tout ce qui tient à quelque chose d'autre.",
  debut: "Huitième mardi. La salle du banquet : quarante tables, trois cent douze invités, et un fil entre chacun et sa table. Si un seul fil pend dans le vide, crac. « Qui a fait le plan ? — Demain. — Non, <em>qui</em> ? — Demain ! dit Barbotine. C'est son nom. L'organisateur. Le monsieur au balai. »",
  but: "Suis chaque fil, de l'invité jusqu'à sa table.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur la tablette d'un invité, le lien est écrit deux fois. Une fois pour toi, en objet : tu sautes de l'un à l'autre. Une fois pour la base, en chiffres.",
      demande: "Quelle ligne devient la clé étrangère ?",
      montre: ["public class Invite", "{", "    public int Id { get; set; }", "    public string Nom { get; set; }", "    public int TableId { get; set; }", "    public Table Table { get; set; }", "}"],
      choix: [
        { t: "public int Id { get; set; }", non: "Son numéro à lui. On cherche celui de sa table." },
        { t: "public int TableId { get; set; }", oui: true },
        { t: "public Table Table { get; set; }", non: "Ça, c'est la table entière, avec sa nappe. Elle n'entre pas dans une case." }
      ],
      preuve: { lang: "dotnet", sortie: "TableId", dans: ["// Laveille.cs", "public class Table { public int Id { get; set; } }", "@", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "Console.WriteLine(new Laveille().Model.FindEntityType(typeof(Invite))!.GetForeignKeys().Single().Properties[0].Name);"] },
      indices: [
        "Dans la base, une case ne contient qu'une valeur simple.",
        "C'est un numéro, mais pas le sien.",
        "Son nom dit quelle table il désigne."
      ],
      reussite: "Un numéro pour la base, un objet pour toi. Tison suit un fil du bout de la griffe, de Colombine à la table 12. <em>Ding.</em> Il en reste trois cent onze. Il les fait tous.",
      trouve: "<code>TableId</code> : la clé étrangère. <code>Table</code> : la navigation, l'objet lié."
    },
    {
      type: "toucher", code: true,
      recit: "Comme tous les mardis, un cousin arrive sans prévenir : Tesson, une valise, pas de place. « Mettez-moi n'importe où. » Il reste un bout de banc à la douze. Inutile d'aller chercher la table.",
      demande: "Comment l'asseoir en un seul ordre ?",
      montre: ["jour.Invites.Add(@);", "jour.SaveChanges();"],
      choix: [
        { t: "new Invite { Nom = \"Tesson\", Table = new Table { Id = 12 } }", non: "Une <em>deuxième</em> table 12 ? EF Core veut la fabriquer, et le four refuse : le numéro est pris." },
        { t: "new Invite { Nom = \"Tesson\", Table = 12 }", non: "Un nombre n'est pas une table. Il y a une autre propriété, faite pour les numéros." },
        { t: "new Invite { Nom = \"Tesson\", TableId = 12 }", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Tesson, table 12, en 1 ordre", dans: ["// Laveille.cs", "public class Table { public int Id { get; set; } public List<Invite> Invites { get; set; } = new(); }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int TableId { get; set; } public Table Table { get; set; } = null!; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Table> Tables => Set<Table>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Table { Id = 12 }); avant.SaveChanges(); Ordres.Clear();", "using var jour = new Laveille();", "@", "int combien = Ordres.Count;", "var lui = new Laveille().Invites.Single();", "Console.WriteLine($\"{lui.Nom}, table {lui.TableId}, en {combien} ordre\");"] },
      indices: [
        "Tu connais déjà le numéro de la table.",
        "Le lien est écrit deux fois : une fois en objet, une fois en chiffres.",
        "Remplis la clé étrangère."
      ],
      reussite: "« La douze ? C'est parfait », dit Tesson. Il s'assied. Puis il se relève d'un bond : quelqu'un vient de donner un grand coup de balai dans les pieds de la table.",
      trouve: "Avec la clé étrangère, inutile de charger l'objet lié : son numéro suffit."
    },
    {
      type: "toucher", code: true,
      recit: "« Oh, pardon, dit Demain. Je voulais seulement <em>retirer</em> cette table. » Avec neuf personnes assises autour. Tu connais une règle qui rend ce genre de maladresse impossible.",
      demande: "Quelle ligne interdit de supprimer une table occupée ?",
      montre: ["modelBuilder.Entity<Invite>()", "    .HasOne(i => i.Table).WithMany(t => t.Invites)", "    @;"],
      choix: [
        { t: ".OnDelete(DeleteBehavior.Cascade)", non: "La table disparaît, et les neuf personnes avec. Sans un bruit." },
        { t: ".OnDelete(DeleteBehavior.Restrict)", oui: true },
        { t: ".HasForeignKey(i => i.TableId)", non: "Le lien est dit, mais pas ce qui arrive quand on supprime. Par défaut, ici, les invités partent avec la table." }
      ],
      preuve: { lang: "dotnet", sortie: "refusé ; encore assis : 9", dans: ["// Laveille.cs", "public class Table { public int Id { get; set; } public List<Invite> Invites { get; set; } = new(); }", "public class Invite { public int Id { get; set; } public int TableId { get; set; } public Table Table { get; set; } = null!; }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Table> Tables => Set<Table>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "@", "}", "}", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Table { Id = 12, Invites = Enumerable.Range(1, 9).Select(_ => new Invite()).ToList() }); avant.SaveChanges();", "using var jour = new Laveille(); jour.Tables.Remove(jour.Tables.Find(12)!);", "string reponse; try { jour.SaveChanges(); reponse = \"supprimée\"; } catch (DbUpdateException) { reponse = \"refusé\"; }", "Console.WriteLine($\"{reponse} ; encore assis : {new Laveille().Invites.Count()}\");"] },
      indices: [
        "On parle de ce qui arrive au moment de supprimer.",
        "En cascade, tout part. On veut l'inverse.",
        "« Restreindre », en anglais."
      ],
      reussite: "« Supprimer la table 12 : refusé. » Demain sourit. Il époussette son gant. « Comme c'est prudent », dit-il. Il regarde la chaise tout au bout. Juste un instant. Puis il s'en va.",
      trouve: "<code>Restrict</code> : on ne supprime pas ce à quoi quelqu'un tient encore."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La nuit tombe. Barbotine veut tout graver noir sur blanc, pour que plus aucun fil ne se perde : qui tient à qui, par quelle clé, et ce qu'on interdit.",
      demande: "Un invité a une <code>Table</code>, qui a plusieurs <code>Invites</code> ; clé <code>TableId</code> ; suppression interdite. Lambdas <code>i</code>, <code>t</code>, <code>i</code>.",
      montre: ["modelBuilder.Entity<Invite>()", "    @"],
      reponses: [".HasOne(i => i.Table).WithMany(t => t.Invites).HasForeignKey(i => i.TableId).OnDelete(DeleteBehavior.Restrict);", ".HasOne(i => i.Table).WithMany(t => t.Invites).OnDelete(DeleteBehavior.Restrict).HasForeignKey(i => i.TableId);"],
      faux: [
        { t: ".HasMany(i => i.Table).WithOne(t => t.Invites).HasForeignKey(i => i.TableId).OnDelete(DeleteBehavior.Restrict);", non: "À l'envers ! Un invité n'est assis qu'à une table à la fois." },
        { t: ".HasOne(i => i.Table).WithOne(t => t.Invites).HasForeignKey(i => i.TableId).OnDelete(DeleteBehavior.Restrict);", non: "Une table pour un seul invité ? Le banquet va manquer de place." },
        { t: ".HasOne(i => i.Table).WithMany(t => t.Invites).HasForeignKey(i => i.TableId);", non: "Et la dernière consigne ? Pour l'instant, un coup de balai emporte encore neuf personnes." },
        { t: ".HasOne(i => i.Table).HasForeignKey(i => i.TableId).OnDelete(DeleteBehavior.Restrict);", non: "Un lien a deux bouts. Il manque ce que la table, elle, a de son côté." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Invite.TableId → Table.Invites, suppression : Restrict", dans: ["// Laveille.cs", "public class Table { public int Id { get; set; } public List<Invite> Invites { get; set; } = new(); }", "public class Invite { public int Id { get; set; } public int TableId { get; set; } public Table Table { get; set; } = null!; }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Table> Tables => Set<Table>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "@", "}", "}", "// Program.cs", "var cle = new Laveille().Model.FindEntityType(typeof(Invite))!.GetForeignKeys().Single();", "Console.WriteLine($\"Invite.{cle.Properties[0].Name} → Table.{cle.PrincipalToDependent!.Name}, suppression : {cle.DeleteBehavior}\");"] },
      indices: [
        "Ça se lit comme une phrase : il en <em>a une</em>, qui en <em>a plusieurs</em>.",
        "<code>HasOne(…)</code>, puis <code>WithMany(…)</code>.",
        "Ensuite la clé, <code>HasForeignKey(…)</code>, puis la suppression, <code>OnDelete(…)</code>."
      ],
      reussite: "Tous les fils tiennent. Tu refais le tour, table par table. À la table d'honneur, deux chaises, et aucun nom. « C'est une surprise », dit Barbotine, et elle devient rouge brique."
    }
  ],
  fin: "À la table 12, tout au bout, il reste une chaise vide. « C'est pour qui, celle-là ? — Voyons… » Barbotine se penche sur l'étiquette, et elle la lit à voix haute. « <em>Demain.</em> Ah. On verra demain, alors. » Et elle pousse le plateau. BOUM.",
  acquis: "Tu sais relier deux entités : la clé, la navigation, et ce qu'une suppression a le droit de faire.",
  suite: "Le lendemain, tu croises un monsieur vert pâle devant le casier à lettres. « Rien pour moi ? — Zéro, dit le facteur. — Comme d'habitude », dit le monsieur. Il remercie. C'est le sourire le plus triste du village."
};
