/* Leçon 11 — « Encore mardi », épisode 11 : l'objet possédé (OwnsOne) et la relation 1-1.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "On se connaît ?",
  decor: "mardi-tison",
  decorFin: "mardi-carnet",
  avant: "Pour faire plaisir à Tison, tu l'as inscrit au registre. Depuis, chaque nuit l'efface avec tout le monde. Il ne sait plus qui tu es.",
  debut: "« Je suis garçon d'honneur, dit Tison. C'est écrit. » C'est même <em>tout</em> ce qui est écrit : son nom, son rôle, son nœud papillon. Pour ses souvenirs, le registre n'a pas de colonne. « Et vous, vous êtes ? » Tu dis ton nom. Il le répète, gentiment, comme on goûte un plat étranger.",
  but: "Laisse à Tison de quoi te reconnaître demain matin.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, regarder ce que le registre sait de lui. Son costume, par exemple : un nœud, une rosette. Personne ne cherchera jamais « le costume numéro 12 ». Il n'existe qu'avec celui qui le porte.",
      demande: "Comment le dit-on à EF Core ?",
      montre: ["modelBuilder.Entity<Invite>()", "    .@;"],
      choix: [
        { t: "HasOne(i => i.Costume).WithMany()", non: "Un costume avec sa propre table, que plusieurs personnes se partagent ? EF Core réclame sa clé. Il n'en a pas." },
        { t: "Property(i => i.Costume)", non: "Une case ne contient qu'une valeur simple. Un costume entier n'y entre pas." },
        { t: "OwnsOne(i => i.Costume)", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "1 table pour tout le monde, et le nœud de Tison est de travers", dans: ["// Laveille.cs", "public class Costume { public string Noeud { get; set; } = \"\"; public string Rosette { get; set; } = \"\"; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public Costume Costume { get; set; } = null!; }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "@", "}", "}", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Add(new Invite { Nom = \"Tison\", Costume = new Costume { Noeud = \"de travers\", Rosette = \"rouge\" } }); jour.SaveChanges();", "int tables = jour.Database.SqlQueryRaw<int>(\"SELECT COUNT(*) AS Value FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite%'\").Single();", "Console.WriteLine($\"{tables} table pour tout le monde, et le nœud de Tison est {new Laveille().Invites.Single().Costume.Noeud}\");"] },
      indices: [
        "Pas de numéro, pas de vie à lui : ce n'est pas une entité.",
        "On dit que l'invité <em>possède</em> son costume.",
        "« Posséder », en anglais : <em>to own</em>."
      ],
      reussite: "Pas de table en plus : le costume voyage avec son dragon. Tison est content que tu t'intéresses à son nœud papillon. « Personne ne le fait jamais », dit-il. Tu le fais depuis onze jours.",
      trouve: "<code>OwnsOne</code> : un objet sans identité, rangé dans la table de celui qui le possède."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu descends voir dans la base, pour vérifier qu'il n'y a rien d'autre sur lui. Le nœud est dans la table <code>Invites</code>, comme promis. Mais sa colonne a un nom composé.",
      demande: "Lequel ?",
      montre: ["public class Costume", "{", "    public string Noeud { get; set; }", "}", "", "public class Invite", "{", "    public int Id { get; set; }", "    public Costume Costume { get; set; }", "}"],
      reponses: ["Costume_Noeud"],
      faux: [
        { t: "Noeud", non: "Et si l'invité avait déjà une colonne de ce nom ? Il faut un préfixe : de quelle propriété vient-elle ?" },
        { t: "Costume.Noeud", non: "Un point, dans un nom de colonne ? EF Core met un tiret bas." },
        { t: "Invite_Noeud", non: "Le préfixe, c'est la propriété qui contient l'objet, pas la classe où l'on est." }
      ],
      preuve: { lang: "dotnet", sortie: "elle existe", dans: ["// Laveille.cs", "public class Costume { public string Noeud { get; set; } = \"\"; }", "public class Invite { public int Id { get; set; } public Costume Costume { get; set; } = null!; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); protected override void OnModelCreating(ModelBuilder m) => m.Entity<Invite>().OwnsOne(i => i.Costume); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "var colonnes = jour.Database.SqlQueryRaw<string>(\"SELECT name AS Value FROM pragma_table_info('Invites')\").ToList();", "Console.WriteLine(colonnes.Contains(\"@ \".Trim()) ? \"elle existe\" : \"elle n'existe pas\");"] },
      indices: [
        "Deux mots, reliés par un tiret bas.",
        "Le deuxième, c'est la propriété elle-même.",
        "Le premier, c'est la propriété de l'invité qui la contient."
      ],
      reussite: "« De travers. » Voilà : son nom, son rôle, son nœud. Toi, tu n'es dans aucune colonne. Tison te tapote la main. « Ça ne va pas ? Vous avez l'air triste, pour un mariage. »",
      trouve: "Un objet possédé : ses colonnes sont chez son hôte, avec un préfixe."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il lui faut autre chose : un carnet. Un par personne, dans sa propre table, parce qu'un carnet, c'est long. Tu en as glissé un dans la base, à son nom. Puis tu recharges Tison.",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["// en base : un nœud « de travers », et un carnet à son nom", "var tison = jour.Invites.First(i => i.Nom == \"Tison\");", "Console.WriteLine(tison.Costume.Noeud);", "Console.WriteLine(tison.Carnet == null ? \"rien\" : \"un carnet\");"],
      reponses: ["de travers\nrien"],
      faux: [
        { t: "de travers\nun carnet", non: "Le carnet est dans une autre table. On ne l'a pas demandé, donc EF Core ne le ramène pas." },
        { t: "rien\nun carnet", non: "C'est l'inverse : lequel des deux est dans la même table que lui ?" },
        { t: "rien", non: "Il y a deux lignes. Et le costume, lui, vient d'office." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Costume { public string Noeud { get; set; } = \"\"; }", "public class Carnet { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int InviteId { get; set; } public Invite Invite { get; set; } = null!; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public Costume Costume { get; set; } = null!; public Carnet Carnet { get; set; } = null!; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); protected override void OnModelCreating(ModelBuilder m) => m.Entity<Invite>().OwnsOne(i => i.Costume); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Nom = \"Tison\", Costume = new Costume { Noeud = \"de travers\" }, Carnet = new Carnet() }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "Le costume est possédé : il est dans la même ligne que Tison.",
        "Le carnet a sa propre table.",
        "Souviens-toi du casier : EF Core ne charge pas les liens tout seul."
      ],
      reussite: "Le costume est venu tout seul. Le carnet, lui, attend qu'on le demande. « Un carnet ? À <em>mon</em> nom ? » Tison a les yeux ronds. On ne lui a jamais rien donné, dit-il. (Si.)",
      trouve: "L'objet possédé arrive avec son hôte. L'entité liée, non : il faut la demander."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à le graver : un invité a un carnet, un carnet a un invité. Dans un tête-à-tête, EF Core ne devine pas qui porte la clé. Il faut le lui dire, entre chevrons.",
      demande: "Complète : <code>Carnet</code> en face, qui a son <code>Invite</code>, et porte la clé <code>InviteId</code>. Lambdas <code>i</code>, <code>c</code>, <code>c</code>.",
      montre: ["modelBuilder.Entity<Invite>()", "    @"],
      reponses: [".HasOne(i => i.Carnet).WithOne(c => c.Invite).HasForeignKey<Carnet>(c => c.InviteId);"],
      faux: [
        { t: ".HasOne(i => i.Carnet).WithOne(c => c.Invite).HasForeignKey(c => c.InviteId);", non: "<em>Qui</em> porte la clé ? Entre deux « un », il faut le dire, entre chevrons." },
        { t: ".HasOne(i => i.Carnet).WithOne(c => c.Invite).HasForeignKey<Invite>(i => i.Id);", non: "La clé est dans le carnet. C'est lui qui dépend de Tison, pas l'inverse." },
        { t: ".HasMany(i => i.Carnet).WithOne(c => c.Invite).HasForeignKey(c => c.InviteId);", non: "Plusieurs carnets ? Il les perdrait. Un seul de chaque côté." },
        { t: ".OwnsOne(i => i.Carnet).WithOne(c => c.Invite).HasForeignKey<Carnet>(c => c.InviteId);", non: "Un carnet a sa vie à lui, et sa table. Il n'est pas possédé, il est <em>en face</em>." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "un carnet : oui\nun deuxième : refusé", dans: ["// Laveille.cs", "public class Carnet { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int InviteId { get; set; } public Invite Invite { get; set; } = null!; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public Carnet Carnet { get; set; } = null!; }", "public class Laveille : DbContext", "{", "public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Carnet> Carnets => Set<Carnet>();", "protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\");", "protected override void OnModelCreating(ModelBuilder modelBuilder)", "{", "@", "}", "}", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Add(new Invite { Nom = \"Barbotine\" }); jour.SaveChanges();", "jour.Add(new Invite { Nom = \"Tison\", Carnet = new Carnet { Texte = \"Suis la personne qui sait ton nom.\" } }); jour.SaveChanges();", "Console.WriteLine(\"un carnet : \" + (new Laveille().Carnets.Single().InviteId == 2 ? \"oui\" : \"à quelqu'un d'autre\"));", "using var autre = new Laveille(); autre.Add(new Carnet { InviteId = 2 });", "try { autre.SaveChanges(); Console.WriteLine(\"un deuxième : aussi\"); } catch (DbUpdateException) { Console.WriteLine(\"un deuxième : refusé\"); }"] },
      indices: [
        "Un d'un côté, un de l'autre : <code>HasOne</code>, puis <code>WithOne</code>.",
        "Ensuite, la clé étrangère. Entre chevrons, la classe qui la porte.",
        "C'est le carnet qui a une propriété <code>InviteId</code>."
      ],
      reussite: "Un carnet, un seul, à son nom. Tison l'ouvre, lèche sa griffe, et écrit en tirant la langue : « Suis la personne qui sait ton nom. » Il relit. « C'est bien, dit-il. C'est mystérieux. »"
    }
  ],
  fin: "BOUM. Le blanc. Le coq. « Bonjour, dit Tison, vous venez pour… » Il s'arrête. Dans sa patte, un carnet. Il lit, en remuant les lèvres. Puis il lève les yeux, et il plisse le museau, l'air rusé. « Ah oui ? Et c'est quoi, mon nom ? »",
  acquis: "Tu sais faire un tête-à-tête entre deux tables, et reconnaître quand une seule suffit.",
  suite: "« Tison », dis-tu. Il hoche la tête. Il range le carnet, et il met sa patte dans ta main, comme si c'était réglé. Il faudra recommencer demain. Et après-demain, qui sera mardi. « On va où ? demande-t-il. — Porter du courrier. »"
};
