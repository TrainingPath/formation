/* Leçon 4 — « L'habit fait le dragon », épisode 4 : la collection et = new(), les deux côtés d'une relation, le DbSet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Une écaille rouge",
  decor: "habit-lampe",
  decorFin: "habit-housse",
  avant: "Le comte de Revers cherche un dragon. Et Faufil, le furet qui range, vient de trouver dans une doublure une écaille rouge.",
  debut: "Jeudi. Tison est une lampe. Un abat-jour, un cordon : il ne s'allume que s'il a peur. Il éclaire très bien. L'écaille n'est pas à lui, les siennes sont vertes et tiennent sur un ongle. « Alors il y en a <em>un autre</em>, souffle-t-il. Un gros. » Madame Popeline met l'écaille dans sa poche. « D'abord, on range. »",
  but: "Relier les costumes à leur rayon, des deux côtés.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On ouvre un rayon tout neuf : Pirates. Faufil y pend une jambe de bois. Elle traverse le rayon, et tombe sur le pied d'Ourlet. Il y a un nom sur la porte, mais pas de tringle dedans.",
      demande: "Donne au rayon une liste vide, dès le départ.",
      montre: ["public class Categorie", "{", "    public int Id { get; set; }", "    public string Libelle { get; set; } = \"\";", "    public List<Costume> Costumes { get; set; }", "        @", "}"],
      reponses: ["= new();", "= new List<Costume>();", "= [];"],
      faux: [
        { t: "= null;", non: "« Rien », en toutes lettres. La jambe de bois retombe." },
        { t: "= List<Costume>;", non: "Tu nommes la tringle. Il faut encore la <em>fabriquer</em>." },
        { t: "new();", non: "Une tringle, par terre. Range-la dans la propriété : il manque un signe." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public string Nom { get; set; } = \"\"; }", "@", "// Program.cs", "var pirates = new Categorie { Libelle = \"Pirates\" };", "pirates.Costumes.Add(new Costume { Nom = \"Jambe de bois\" });", "Console.WriteLine($\"{pirates.Libelle} : {pirates.Costumes.Count}\");"], sortie: "Pirates : 1" },
      indices: [
        "Juste au-dessus, <code>Libelle</code> reçoit déjà quelque chose, pour ne pas rester sans rien.",
        "« Neuf », en anglais, suivi de deux parenthèses.",
        "Un égal, <code>new</code>, des parenthèses, un point-virgule."
      ],
      reussite: "Clac. Une tringle, vide, mais <em>là</em>. La jambe de bois s'y balance. Ourlet compte ses orteils. Il en retrouve quatre par patte, ce qui est exact.",
      trouve: "<code>= new()</code> : une liste vide vaut mieux que pas de liste."
    },
    {
      type: "toucher",
      recit: "Faufil pend un corsaire dans le rayon Pirates, et enregistre. Sur le costume lui-même, il n'a rien écrit : ni nom de rayon, ni numéro. « J'ai oublié ! » gémit-il. Relisons ce qu'il y a dans la Penderie.",
      demande: "Que trouve-t-on ?",
      montre: ["var pirates = new Categorie { Libelle = \"Pirates\" };", "pirates.Costumes.Add(new Costume { Nom = \"Corsaire\" });", "db.Categories.Add(pirates);", "await db.SaveChangesAsync();"],
      choix: [
        { t: "Corsaire, sans rayon", non: "C'est ce que craint Faufil. Mais une relation se voit des deux rives : d'un côté, elle est faite." },
        { t: "Corsaire, rayon Pirates", oui: true },
        { t: "Rien du tout : le costume n'était pas ajouté", non: "Il était dans le rayon. Quand on range le rayon, tout ce qui pend dedans vient avec." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=m.db\"); }", "// Program.cs", "var db = new Maison(); db.Database.EnsureCreated();", "@", "var c = new Maison().Costumes.Include(x => x.Categorie).FirstOrDefault();", "Console.WriteLine(c == null ? \"Rien du tout : le costume n'était pas ajouté\" : c.Categorie == null ? c.Nom + \", sans rayon\" : c.Nom + \", rayon \" + c.Categorie.Libelle);"] },
      indices: [
        "Un pont a deux rives. Si l'on y est monté d'un côté…",
        "Le costume est bien <em>dans</em> la liste du rayon.",
        "EF Core remplit lui-même le numéro du rayon."
      ],
      reussite: "Le numéro est là, écrit par EF Core. C'est la même relation, vue du costume ou vue du rayon. Faufil retrouve ses couleurs. Il en a deux.",
      trouve: "Une relation a deux côtés. EF Core tient les deux ensemble."
    },
    {
      type: "toucher", code: true,
      recit: "On demande au corsaire d'où il vient. Il tend une carte. Dessus, un chiffre : 7. « Le septième rayon, dit Tison, mais <em>lequel</em> est-ce ? » On voudrait son nom, pas son numéro.",
      demande: "Par où passe-t-on, pour lire le nom du rayon ?",
      montre: ["Console.WriteLine($\"{c.Nom} : {c.@}\");"],
      choix: [
        { t: "CategorieId", non: "7. C'est le numéro sur la porte. On le savait déjà." },
        { t: "Categorie!.Libelle", oui: true },
        { t: "Costumes!.Libelle", non: "Un costume n'a pas de costumes. Tu regardes le pont depuis l'autre rive." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "// Program.cs", "var c = new Costume { Nom = \"Corsaire\", CategorieId = 7, Categorie = new Categorie { Id = 7, Libelle = \"Pirates\" } };", "@"], sortie: "Corsaire : Pirates" },
      indices: [
        "L'une des propriétés est un numéro. L'autre mène à la fiche entière.",
        "La « navigation » : on passe d'une fiche à l'autre, avec un point.",
        "Le rayon, puis son libellé."
      ],
      reussite: "Pirates. L'un des deux est une étiquette avec un numéro, l'autre est la porte elle-même. On pousse la porte, et l'on est dans le rayon.",
      trouve: "<code>CategorieId</code> : un numéro. <code>Categorie</code> : la fiche entière."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Restent les fournisseurs. La classe est écrite, propre, amidonnée. Mais Faufil passe devant sans la voir : personne ne lui a dit que la Penderie avait une tringle à ce nom.",
      demande: "Déclare la table <code>Fournisseurs</code>, sur le modèle des deux autres.",
      montre: ["public class AppDbContext : DbContext", "{", "    public DbSet<Costume> Costumes => Set<Costume>();", "    public DbSet<Categorie> Categories => Set<Categorie>();", "    @", "}"],
      reponses: ["public DbSet<Fournisseur> Fournisseurs => Set<Fournisseur>();", "public DbSet<Fournisseur> Fournisseurs { get; set; }", "public DbSet<Fournisseur> Fournisseurs { get; set; } = null!;"],
      faux: [
        { t: "public List<Fournisseur> Fournisseurs => new();", non: "Une liste, dans ta main. Elle est vide, et la Penderie n'en saura jamais rien." },
        { t: "public DbSet<Fournisseurs> Fournisseur => Set<Fournisseurs>();", non: "À l'envers. Entre les chevrons, <em>une</em> fiche. Dehors, le nom de la table, avec son « s »." },
        { t: "DbSet<Fournisseur> Fournisseurs => Set<Fournisseur>();", non: "Il est là, mais caché : personne, dehors, ne peut s'en servir. Il manque un mot, devant." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "#nullable disable", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; }", "public class Fournisseur { public int Id { get; set; } public string Nom { get; set; } = \"\"; public string Telephone { get; set; } }", "public class Maison(DbContextOptions<AppDbContext> o) : AppDbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=m.db\"); }", "@", "// Program.cs", "var db = new Maison(null!); db.Database.EnsureCreated();", "db.Fournisseurs.Add(new Fournisseur { Nom = \"Tulle & Fils\" }); db.SaveChanges();", "Console.WriteLine(string.Join(\", \", new Maison(null!).Fournisseurs.Select(f => f.Nom)));"], sortie: "Tulle & Fils" },
      indices: [
        "Recopie la ligne du dessus, et change le nom.",
        "Il apparaît trois fois : deux fois au singulier, une fois au pluriel.",
        "<code>public DbSet&lt;…&gt; …s =&gt; Set&lt;…&gt;();</code>"
      ],
      reussite: "La tringle existe. Faufil y pend trente et un fournisseurs, et un trente-deuxième dont il n'a que le prénom. Il ne lui manque plus que son téléphone, et c'est permis."
    }
  ],
  fin: "Minuit. Tout est rangé, huit mille costumes, au cintre près. Tout au bout de la dernière tringle, il reste une housse grise, vide. « Qui l'a prise ? demande Tison. — <em>Quelqu'un</em> », lit Ourlet sur l'étiquette. Tison hausse l'abat-jour. Ça ne l'avance pas beaucoup.",
  acquis: "Tu sais relier deux tables, et passer de l'une à l'autre.",
  suite: "Vendredi, le comte a une question. « Qui loue <em>toujours</em>, sans jamais oublier ? » La Penderie le sait. Encore faut-il savoir lui parler. Elle grince. On ne lui a rien demandé depuis trente ans."
};
