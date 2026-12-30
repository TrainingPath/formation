/* Leçon 7 — « Encore mardi », épisode 7 : la Fluent API, les index uniques, qui l'emporte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Une chaise, un derrière",
  decor: "mardi-chaises",
  decorFin: "mardi-rate",
  avant: "Si une seule pièce éclate, toute la fournée est perdue. Une seule chose, quelque part, détruit donc chaque mardi depuis onze ans.",
  debut: "Le registre a des règles, et une pièce qui en enfreint une est refusée. Elles sont gravées dans une salle où personne ne descend, <code>OnModelCreating</code>. Barbotine en a perdu la clé. Elle la cherche partout. Elle était dans le nœud papillon de Tison. Il ne s'explique pas comment.",
  but: "Trouve la règle que le village enfreint chaque soir.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première règle, au-dessus de la porte, en lettres de grès : « Une chaise, un derrière. » Autrement dit, jamais deux invités avec le même numéro de chaise. C'est la base elle-même qui doit y veiller.",
      demande: "Quelle ligne grave cette règle ?",
      montre: ["modelBuilder.Entity<Invite>()", "    @;"],
      choix: [
        { t: ".HasIndex(i => i.Chaise)", non: "Un index, pour retrouver vite une chaise. Mais deux derrières dessus ne le gênent pas." },
        { t: ".Property(i => i.Chaise).IsRequired()", non: "Chacun a une chaise, d'accord. Rien n'empêche d'avoir la même." },
        { t: ".HasIndex(i => i.Chaise).IsUnique()", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "le premier s'assied\nle deuxième : refusé", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public int Chaise { get; set; } }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "@", "}", "}", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Add(new Invite { Chaise = 40 }); jour.SaveChanges(); Console.WriteLine(\"le premier s'assied\");", "jour.Add(new Invite { Chaise = 40 });", "try { jour.SaveChanges(); Console.WriteLine(\"le deuxième s'assied dessus\"); } catch (DbUpdateException) { Console.WriteLine(\"le deuxième : refusé\"); }"] },
      indices: [
        "C'est un index, mais pas n'importe lequel.",
        "Il faut un mot de plus, qui interdit les doublons.",
        "« Est unique », en anglais."
      ],
      reussite: "« Une chaise, un derrière », relit Tison avec respect. Vous remontez à la salle du banquet. Trois cent douze invités, trois cent douze chaises. Et pourtant, à la table du fond, ça se chamaille.",
      trouve: "<code>HasIndex(…).IsUnique()</code> : la base refuse les doublons."
    },
    {
      type: "toucher",
      recit: "Barbotine enfourne les tablettes dans l'ordre des numéros. Grand-Feu les examine l'une après l'autre, et il applique la règle à la lettre. L'une d'elles va lui rester en travers de la gorge.",
      demande: "Laquelle sera refusée ?",
      titre: "Invites", colonnes: ["Id", "Nom", "Chaise"],
      choix: [
        { t: [11, "oncle Grès", 40], non: "Quand il arrive, la 40 est encore libre. Il s'assied." },
        { t: [12, "tante Argile", 41], non: "Seule sur la 41. Enfin, avec sa charrette." },
        { t: [13, "le facteur", 40], oui: true },
        { t: [14, "Colombine", 42], non: "Seule sur la 42, les pieds dans le vide." }
      ],
      indices: [
        "Compare la dernière colonne, ligne après ligne.",
        "Deux tablettes portent le même numéro de chaise.",
        "La première des deux passe. C'est l'autre qui dérange."
      ],
      reussite: "Le facteur, assis sur les genoux de l'oncle Grès. Depuis onze ans. « Je ne voulais pas déranger », dit-il. On lui trouve la 43. « On l'a ! crie Tison. C'était le <em>facteur</em> ! »",
      trouve: "Même valeur dans une colonne unique : la deuxième ligne est refusée."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant de crier victoire, un doute. En entier, tante Argile s'écrit en cent douze lettres. L'étiquette du moule dit une chose, et la salle des machines en dit une autre. Laquelle des deux Grand-Feu écoute-t-il ?",
      demande: "Combien de lettres la base accepte-t-elle ? Un nombre.",
      montre: ["public class Invite", "{", "    public int Id { get; set; }", "    [MaxLength(50)]", "    public string Nom { get; set; }", "}", "", "public class InviteConfiguration : IEntityTypeConfiguration<Invite>", "{", "    public void Configure(EntityTypeBuilder<Invite> builder)", "    {", "        builder.Property(i => i.Nom).HasMaxLength(200);", "    }", "}"],
      reponses: ["200"],
      faux: [
        { t: "50", non: "L'étiquette dit 50. Mais quand la Fluent API parle, l'étiquette se tait." },
        { t: "250", non: "On n'additionne pas les consignes. L'une des deux l'emporte." },
        { t: "112", non: "Ça, c'est tante Argile. On te demande la limite." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "@", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); protected override void OnModelCreating(ModelBuilder m) => m.ApplyConfigurationsFromAssembly(typeof(Laveille).Assembly); }", "// Program.cs", "Console.WriteLine(new Laveille().Model.FindEntityType(typeof(Invite))!.FindProperty(\"Nom\")!.GetMaxLength());"] },
      indices: [
        "Trois voix : les conventions, les étiquettes, la Fluent API.",
        "Il y a un ordre entre elles, et la plus explicite a le dernier mot.",
        "La salle des machines passe avant l'étiquette."
      ],
      reussite: "Elle passe, avec tous ses prénoms. Entre les conventions, les étiquettes et la salle des machines, c'est la salle des machines qui a le dernier mot. Tante Argile sourit en cent douze lettres.",
      trouve: "Fluent API, puis étiquettes, puis conventions : la première qui parle l'emporte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque une règle, celle que la mère de Barbotine avait oubliée. Un invité sans nom, c'est un trou dans la fournée. On la grave, on vérifie tout, et ce soir, il n'y aura plus un seul défaut.",
      demande: "Pour l'entité <code>Invite</code> (lambda <code>i</code>) : la propriété <code>Nom</code> est obligatoire, et fait 200 lettres au plus.",
      montre: ["protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "    @", "}"],
      reponses: ["modelBuilder.Entity<Invite>().Property(i => i.Nom).IsRequired().HasMaxLength(200);", "modelBuilder.Entity<Invite>().Property(i => i.Nom).HasMaxLength(200).IsRequired();"],
      faux: [
        { t: "modelBuilder.Entity<Invite>().Property(i => i.Nom).HasMaxLength(200);", non: "Il ne dépassera pas. Mais il pourra ne pas avoir de nom du tout." },
        { t: "modelBuilder.Entity<Invite>().IsRequired().HasMaxLength(200);", non: "Qu'est-ce qui est obligatoire ? Désigne d'abord la propriété." },
        { t: "modelBuilder.Property(i => i.Nom).IsRequired().HasMaxLength(200);", non: "De quelle entité parles-tu ? Commence par ouvrir celle-là." },
        { t: "modelBuilder.Entity<Invite>().HasIndex(i => i.Nom).IsUnique();", non: "Ça interdit d'avoir deux fois le même nom. On veut qu'il y en ait <em>un</em>." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Nom : obligatoire, 200 lettres au plus", dans: ["// Laveille.cs", "#nullable disable", "public class Invite { public int Id { get; set; } public string Nom { get; set; } }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "@", "}", "// Program.cs", "var nom = new Laveille().Model.FindEntityType(typeof(Invite)).FindProperty(\"Nom\");", "Console.WriteLine($\"Nom : {(nom.IsNullable ? \"facultatif\" : \"obligatoire\")}, {nom.GetMaxLength()} lettres au plus\");"] },
      indices: [
        "On ouvre l'entité, puis la propriété, puis on enchaîne les règles.",
        "<code>modelBuilder.Entity&lt;…>().Property(…)</code>",
        "« Est obligatoire » : <code>IsRequired()</code>. « A pour longueur maximale » : <code>HasMaxLength(…)</code>."
      ],
      reussite: "Tu vérifies tout toi-même. Chaque chaise, chaque nom. Trois cent douze tablettes sans un défaut. À minuit, tout le village pousse le plateau avec toi. Même Grand-Feu a l'air d'y croire."
    }
  ],
  fin: "BOUM. Le blanc. Le coq. Tison s'assied par terre. « Ce n'était pas le facteur », dit-il. Et, au bout d'un moment : « Attends. Une règle enfreinte, c'est le <em>four</em> qui la refuse. Et le four, à minuit, il n'a rien reçu. Tu l'as vu sur l'ardoise. Rien du tout. »",
  acquis: "Tu sais graver les règles en Fluent API, et tu sais qui a le dernier mot.",
  suite: "Donc, ce n'est pas une règle. C'est quelque chose qui arrive <em>avant</em> : au moment de ranger les tablettes sur le plateau, l'une derrière l'autre. Surtout celles qui se tiennent par la main."
};
