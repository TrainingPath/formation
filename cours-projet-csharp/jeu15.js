/* Leçon 15 — « L'habit fait le dragon », épisode 15 : Contains, OrderBy avant de paginer, Math.Ceiling, Skip et Take.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "C'était quelqu'un",
  decor: "habit-poule",
  decorFin: "habit-tasses",
  avant: "Sur l'étiquette de l'habituée du dimanche, Tison a lu : « Quelqu'un. Taille unique. » Et si c'était le nom d'un costume ?",
  debut: "Lundi. Tison est une poule, et il court partout. « Qui a tenu la porte, le premier jour ? — Quelqu'un. — Qui a rapporté le chapeau du comte ? — Quelqu'un. — Qui a déneigé le trottoir ? — Quelq… oh. » On s'assoit. Il y a huit mille costumes au catalogue. Il faut trouver celui-là.",
  but: "Chercher dans le catalogue, et le feuilleter page par page.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Tison a tout crié, puis tout oublié : une mémoire de poule. « Il y avait <em>qu</em>. Au début. Ou au milieu. » On garde les noms où ce bout-là se trouve, n'importe où.",
      demande: "Ne garde que les noms dans lesquels il y a <code>mot</code>.",
      montre: ["string mot = \"qu\";", "q = q.Where(c => c.Nom.@(mot));"],
      reponses: ["Contains"],
      faux: [
        { t: "Equals", non: "Il faudrait le nom entier, à la lettre près. On n'en a que deux." },
        { t: "Include", non: "<code>Include</code> rapporte la fiche d'à côté. Ici, on regarde dans les lettres." },
        { t: "Contient", non: "Presque ! Mais la Penderie ne parle pas français." },
        { t: "Has", non: "Court, et faux. Le verbe anglais est celui des boîtes et des bouteilles." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var _db = new Maison(); _db.Database.EnsureCreated();", "void Garnir(params string[] noms) { foreach (string n in noms) { _db.Costumes.Add(new Costume { Nom = n }); _db.SaveChanges(); } _db.ChangeTracker.Clear(); }", "Garnir(\"Loup\", \"Marquise\", \"Corsaire\", \"Perruque\", \"Licorne\");", "IQueryable<Costume> q = _db.Costumes.AsNoTracking();", "@", "Console.WriteLine(string.Join(\", \", await q.Select(c => c.Nom).ToListAsync()));"], sortie: "Marquise, Perruque" },
      indices: [
        "En C#, on demande à un texte s'il <em>renferme</em> un autre texte.",
        "En anglais, avec un <em>s</em> à la fin : il renferme.",
        "<code>Con…s</code>"
      ],
      reussite: "Marquise, perruque, banquier, croquette… Vingt-trois noms avec <em>qu</em>. La poule picore la liste du bout du bec. C'est beaucoup, mais c'est moins que huit mille.",
      trouve: "<code>Contains(mot)</code> : le mot peut être n'importe où."
    },
    {
      type: "toucher", code: true,
      recit: "On les lira par petits paquets. Seulement, la Penderie les rend comme ils lui tombent sous le cintre. Demain, ce sera un autre ordre, et l'on reverrait, sur la page 2, ceux de la page 1.",
      demande: "Quelle ligne faut-il, avant de couper en pages ?",
      montre: ["var premiers = await q", "    @", "    .Take(3)", "    .ToListAsync();"],
      choix: [
        { t: ".AsNoTracking()", non: "C'est plus léger, c'est vrai. Mais c'est toujours en vrac." },
        { t: ".Where(c => c.Nom != \"\")", non: "<code>Where</code> garde ou jette. Il ne range pas." },
        { t: ".OrderBy(c => c.Nom)", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var _db = new Maison(); _db.Database.EnsureCreated();", "void Garnir(params string[] noms) { foreach (string n in noms) { _db.Costumes.Add(new Costume { Nom = n }); _db.SaveChanges(); } _db.ChangeTracker.Clear(); }", "Garnir(\"Quenelle\", \"Marquise\", \"Banquier\", \"Croquette\", \"Perruque\");", "IQueryable<Costume> q = _db.Costumes;", "@", "Console.WriteLine(string.Join(\", \", premiers.Select(c => c.Nom)));"], sortie: "Banquier, Croquette, Marquise" },
      indices: [
        "Il ne s'agit pas de choisir, mais de <em>ranger</em>.",
        "Un ordre qui ne change pas d'un jour à l'autre : l'alphabet.",
        "« Ordonner par », en anglais."
      ],
      reussite: "Banquier, croquette, marquise : l'alphabet, comme à l'école. Mlle Percale serait fière. D'ailleurs elle passe, elle regarde, et elle est fière.",
      trouve: "On trie <em>toujours</em> avant de paginer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vingt-trois costumes, dix par page. Sous la liste, on veut les petits numéros sur lesquels on clique. <code>Ceiling</code>, c'est le plafond.",
      demande: "Combien de pages ?",
      montre: ["int total = 23, taille = 10;", "Console.WriteLine((int)Math.Ceiling(total / (double)taille));"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "Et les trois derniers ? Ils dormiraient dehors. On arrondit vers le haut." },
        { t: "2.3", non: "Deux pages, et un petit bout ? Une page existe, ou n'existe pas." },
        { t: "10", non: "Ça, c'est ce qu'on met <em>sur</em> une page." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "@"] },
      indices: [
        "Vingt-trois divisé par dix : deux, et quelque chose.",
        "Le plafond est toujours au-dessus.",
        "Dix, dix, et trois."
      ],
      reussite: "Trois pages, dont une presque vide. La poule va s'y installer : elle aime avoir de la place.",
      trouve: "<code>Math.Ceiling</code> : le reste a droit à sa page."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Première page : banquier, coquelicot, marquise… Rien. On tourne. Pour lire la deuxième, il faut sauter les dix premiers, et en prendre dix. Pour la troisième, en sauter vingt.",
      demande: "Saute les pages d'avant, puis prends-en <code>taille</code>.",
      montre: ["int page = 2, taille = 10;", "var lus = await q.OrderBy(c => c.Nom)", "    @", "    .ToListAsync();"],
      reponses: [".Skip((page - 1) * taille).Take(taille)"],
      faux: [
        { t: ".Skip(page * taille).Take(taille)", non: "Tu sautes une page de trop. La première commencerait au onzième." },
        { t: ".Take(taille).Skip((page - 1) * taille)", non: "Tu en prends dix, puis tu sautes ces dix-là. Il ne te reste rien dans les ailes." },
        { t: ".Skip((page - 1) * taille)", non: "Tu sautes très bien. Mais tu ne t'arrêtes plus." },
        { t: ".Take(taille)", non: "Les dix premiers. Tu viens de les lire." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var _db = new Maison(); _db.Database.EnsureCreated();", "void Garnir(params string[] noms) { foreach (string n in noms) { _db.Costumes.Add(new Costume { Nom = n }); _db.SaveChanges(); } _db.ChangeTracker.Clear(); }", "Garnir(\"Quille\", \"Banquier\", \"Marquise\", \"Requin\", \"Biquette\", \"Turquoise\", \"Quelqu'un\", \"Bouquetin\", \"Manque-de-peau\", \"Croquette\", \"Coquelicot\", \"Vainqueur\", \"Pique-nique\", \"Perroquet\", \"Moustique\", \"Coquillage\", \"Mousquetaire\", \"Quenelle\", \"Perruque\", \"Paquebot\", \"Quetsche\", \"Croque-mitaine\", \"Truqueur\");", "IQueryable<Costume> q = _db.Costumes;", "@", "Console.WriteLine($\"{lus.Count} noms, du n° 11 au n° 20 : {(lus.Count == 10 && lus[0].Nom == \"Moustique\" && lus.Any(c => c.Nom == \"Quelqu'un\") ? \"il est là\" : \"raté\")}\");"], sortie: "10 noms, du n° 11 au n° 20 : il est là" },
      indices: [
        "Deux verbes : « saute », puis « prends ».",
        "Page 1, on saute 0. Page 2, on saute 10 : la page, <em>moins un</em>, fois la taille.",
        "<code>.Skip((page - 1) * …).Take(…)</code>"
      ],
      reussite: "Page 2, juste avant la quenelle. <em>N° 312. Quelqu'un. Un chapeau, un parapluie. On ne se souviendra pas de vous. Un écu.</em> La poule pond un œuf. Chacun regarde ailleurs."
    }
  ],
  fin: "Et <em>qui</em> le loue ? La fiche ne le dit pas. « C'est toi qui l'as voulu », te rappelle Ourlet. C'est vrai. Alors Tison fait une chose très raisonnable, pour une poule. Il pose trois tasses de thé sur le comptoir, et il attend. À la troisième gorgée, on frappe. « Qui est là ? »",
  acquis: "Tu sais chercher, trier, et découper en pages.",
  suite: "« Quelqu'un », répond une voix très douce. Cette fois, Tison ne demande pas <em>quelqu'un qui</em>. Il lisse ses plumes, il ouvre, et il lève la tête. Puis il la lève encore. La porte n'est pas assez grande."
};
