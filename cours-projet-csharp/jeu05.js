/* Leçon 5 — « L'habit fait le dragon », épisode 5 : Where et la lambda, SaveChangesAsync, Include, CountAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Tous les dimanches",
  decor: "habit-pirate",
  decorFin: "habit-pave",
  avant: "Un grand dragon rouge se cache en ville : Faufil a trouvé une de ses écailles dans un costume. Le comte de Revers le cherche aussi.",
  debut: "Vendredi. Tison est un pirate. Bandeau sur l'œil, crochet, et trois bosses : il ne voit plus les portes. On apprend à parler à la Penderie. Une phrase de C#, et Faufil traduit en SQL. L'armoire grince, réfléchit, et la réponse tombe. « Demandez-lui si elle a froid », dit Tison. On a des questions plus urgentes.",
  but: "Interroger la base en LINQ, et lui faire enregistrer quelque chose.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une dame veut louer, là, tout de suite. Peu importe quoi. Il faut donc savoir ce qui reste au cintre. Pas ce qu'on <em>vend</em> : ce qu'on <em>loue</em>.",
      demande: "Quel filtre donnes-tu à Faufil ?",
      montre: ["var libres = await _db.Costumes", "    .Where(@)", "    .ToListAsync();"],
      choix: [
        { t: "c => c.StockVente > 0", non: "Ceux-là sont à vendre. Elle repartirait avec un éléphant pour la vie." },
        { t: "StockLocation > 0", non: "Le stock… de quel costume ? Dis d'abord : « pour chaque c »." },
        { t: "c => c.StockLocation > 0", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Location { public int Id { get; set; } public string Jour { get; set; } = \"\"; }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); var betes = new Categorie { Libelle = \"Bêtes\" };", "garnir.Costumes.AddRange(new Costume { Nom = \"Loup\", Categorie = betes, StockLocation = 2, PrixLocation = 4 }, new Costume { Nom = \"Corsaire\", Categorie = new Categorie { Libelle = \"Pirates\" }, StockLocation = 1, PrixLocation = 5 }, new Costume { Nom = \"Éléphant\", Categorie = betes, StockVente = 3, PrixLocation = 9 }); garnir.SaveChanges();", "var _db = new Maison();", "@", "Console.WriteLine(string.Join(\", \", libres.Select(c => c.Nom)));"], sortie: "Loup, Corsaire" },
      indices: [
        "« Pour chaque costume <code>c</code>, garde-le si… »",
        "Chaque jeu de cintres a son stock : l'un pour la vente, l'autre pour la location.",
        "La petite flèche, puis <code>c.</code>, puis le bon stock, plus grand que zéro."
      ],
      reussite: "Loup, corsaire. La dame prend le loup. Elle est notaire, elle aussi. On commence à se demander ce qui se passe, dans cette étude.",
      trouve: "<code>Where(c =&gt; …)</code> : ne garder que ce qui répond « oui »."
    },
    {
      type: "toucher", code: true,
      recit: "Le corsaire baisse à quatre écus cinquante. Faufil le sort, gratte l'étiquette, écrit le nouveau prix, et le raccroche. Le lendemain, l'étiquette dit encore cinq. Il a tout fait. Sauf une chose.",
      demande: "Quelle ligne manque ?",
      montre: ["var c = await _db.Costumes", "    .FirstAsync(x => x.Nom == \"Corsaire\");", "c.PrixLocation = 4.50m;", "@"],
      choix: [
        { t: "_db.Costumes.Update(c);", non: "« Je <em>sais</em> qu'il a changé, dit Faufil, je l'ai vu. J'attends qu'on me dise d'écrire. »" },
        { t: "await _db.SaveChangesAsync();", oui: true },
        { t: "await _db.Costumes.ToListAsync();", non: "Tu relis tout le catalogue. Lire n'a jamais rien écrit." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Location { public int Id { get; set; } public string Jour { get; set; } = \"\"; }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); var betes = new Categorie { Libelle = \"Bêtes\" };", "garnir.Costumes.AddRange(new Costume { Nom = \"Loup\", Categorie = betes, StockLocation = 2, PrixLocation = 4 }, new Costume { Nom = \"Corsaire\", Categorie = new Categorie { Libelle = \"Pirates\" }, StockLocation = 1, PrixLocation = 5 }, new Costume { Nom = \"Éléphant\", Categorie = betes, StockVente = 3, PrixLocation = 9 }); garnir.SaveChanges();", "var _db = new Maison();", "@", "Console.WriteLine((await new Maison().Costumes.FirstAsync(x => x.Nom == \"Corsaire\")).PrixLocation.ToString(\"0.00\", System.Globalization.CultureInfo.InvariantCulture));"], sortie: "4.50" },
      indices: [
        "Faufil retient tout ce qu'on change. Il n'écrit que sur ordre.",
        "« Enregistre les changements », en anglais.",
        "Save, Changes, et <code>Async</code> au bout."
      ],
      reussite: "Quatre cinquante, écrit pour de bon. Un seul ordre, et tout ce qu'on a changé part ensemble. Tout, ou rien.",
      trouve: "Sans <code>SaveChangesAsync()</code>, rien n'est écrit."
    },
    {
      type: "toucher", code: true,
      recit: "On imprime les étiquettes : le nom, et le rayon. « Loup, rayon… » Faufil s'arrête, la bouche ouverte. Il a rapporté le loup. Personne ne lui avait demandé de rapporter le rayon.",
      demande: "Que faut-il ajouter à la demande ?",
      montre: ["var liste = await _db.Costumes", "    .@", "    .ToListAsync();", "foreach (var c in liste)", "    Console.WriteLine($\"{c.Nom}, {c.Categorie!.Libelle}\");"],
      choix: [
        { t: "Include(c => c.Categorie)", oui: true },
        { t: "Where(c => c.Categorie != null)", non: "Il choisit ceux qui <em>ont</em> un rayon. Il ne le rapporte toujours pas." },
        { t: "Select(c => c.Categorie)", non: "Cette fois, il rapporte les rayons, et il a laissé les costumes là-bas." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Location { public int Id { get; set; } public string Jour { get; set; } = \"\"; }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); var betes = new Categorie { Libelle = \"Bêtes\" };", "garnir.Costumes.AddRange(new Costume { Nom = \"Loup\", Categorie = betes, StockLocation = 2, PrixLocation = 4 }, new Costume { Nom = \"Corsaire\", Categorie = new Categorie { Libelle = \"Pirates\" }, StockLocation = 1, PrixLocation = 5 }, new Costume { Nom = \"Éléphant\", Categorie = betes, StockVente = 3, PrixLocation = 9 }); garnir.SaveChanges();", "var _db = new Maison();", "@"], sortie: "Loup, Bêtes\nCorsaire, Pirates\nÉléphant, Bêtes" },
      indices: [
        "« Et rapporte aussi… »",
        "Faufil ne va chercher que ce qu'on nomme.",
        "« Inclure », en anglais."
      ],
      reussite: "Loup et rayon, en un seul voyage. Sans cette ligne, le rayon est vide, et l'on trébuche dessus. Avec elle, Faufil revient les deux bras pleins. Il a de tout petits bras.",
      trouve: "<code>Include</code> : la fiche <em>et</em> sa voisine, en un seul voyage."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La maison est fermée le dimanche. C'est affiché. Par curiosité, on interroge quand même les vieux tickets. Combien de locations, ce jour-là ? On ne veut pas la liste. Juste le nombre.",
      demande: "Demande à la base de compter.",
      montre: ["var combien = await _db.Locations", "    .Where(l => l.Jour == \"dimanche\")", "    .@;"],
      reponses: ["CountAsync()"],
      faux: [
        { t: "ToListAsync()", non: "Faufil revient avec une brouette de tickets. On voulait un <em>nombre</em>." },
        { t: "AnyAsync()", non: "« Oui », dit la Penderie. Oui, il y en a. Combien ?" },
        { t: "Count()", non: "Celui-là bloque tout le monde pendant qu'il compte, et <code>await</code> ne sait pas quoi en faire. Il existe un frère, en <code>Async</code>." },
        { t: "SumAsync()", non: "Additionner… quoi ? On ne veut pas une somme, on veut <em>combien</em>." }
      ],
      preuve: { lang: "dotnet", affiche: true, dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Location { public int Id { get; set; } public string Jour { get; set; } = \"\"; }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Categorie> Categories => Set<Categorie>(); public DbSet<Location> Locations => Set<Location>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); var betes = new Categorie { Libelle = \"Bêtes\" };", "garnir.Costumes.AddRange(new Costume { Nom = \"Loup\", Categorie = betes, StockLocation = 2, PrixLocation = 4 }, new Costume { Nom = \"Corsaire\", Categorie = new Categorie { Libelle = \"Pirates\" }, StockLocation = 1, PrixLocation = 5 }, new Costume { Nom = \"Éléphant\", Categorie = betes, StockVente = 3, PrixLocation = 9 }); garnir.SaveChanges();", "var _db = new Maison();", "for (int i = 0; i < 700; i++) _db.Locations.Add(new Location { Jour = i < 626 ? \"dimanche\" : \"mardi\" });", "await _db.SaveChangesAsync();", "@", "Console.WriteLine(combien);"], sortie: "626" },
      indices: [
        "« Compter », en anglais.",
        "Et le même suffixe que tous les autres.",
        "<code>C…Async()</code>"
      ],
      reussite: "Six cent vingt-six. Un dimanche fermé ! Six cent vingt-six fois ! Madame Popeline avale une épingle."
    }
  ],
  fin: "« J'ouvre la petite porte, avoue-t-elle. Pour une habituée. Toujours sept jours. Jamais une heure de retard. » Six cent vingt-six dimanches : douze ans. « Et l'écaille ? » demande Tison. Elle ne répond pas. Dehors, quelqu'un a déneigé tout le trottoir. Jusqu'au pavé. Il fume encore.",
  acquis: "Tu sais filtrer, enregistrer, rapporter la fiche voisine, et compter.",
  suite: "Samedi, la file fait le tour de la fontaine. Tison dit oui à tout le monde. « Dix jours ? Oui ! Deux moitiés ? Oui ! » Derrière lui, on entend un petit bruit. Ce sont les épingles d'Ourlet qui se dressent, une par une."
};
