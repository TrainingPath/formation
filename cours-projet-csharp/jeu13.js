/* Leçon 13 — « L'habit fait le dragon », épisode 13 : deux stocks étanches, le prix figé dans l'achat, Created, StockVente.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Pour toujours",
  decor: "habit-fantome",
  decorFin: "habit-manteau",
  avant: "Chez Madame Popeline, un costume loué lâche au septième minuit. Un client demande s'il peut garder le sien pour toujours.",
  debut: "Samedi. Tison est un fantôme : un drap, deux trous. Une oreille sort par l'un des deux. Le client, c'est le notaire. Bientôt deux semaines qu'il est pirate. « À l'étude, dit-il, j'avais le mal de mer. » Madame Popeline n'a plus une épingle dans la bouche. On comprend enfin ce qu'elle dit. « <em>Acheter</em> ? Vous êtes sûr ? »",
  but: "Vendre un costume, une bonne fois, sans toucher à ceux qu'on loue.",
  etapes: [
    {
      type: "toucher",
      recit: "Loué, on revient dans sept jours. Acheté, les coutures ne lâchent <em>jamais</em>. Le notaire a dit oui. Au rayon des locations, il reste trois pirates. Au rayon des ventes, pas un seul.",
      demande: "Que répond la maison ?",
      montre: ["// pirate.StockLocation : 3      pirate.StockVente : 0", "if (pirate.StockVente <= 0)", "    throw new StockInsuffisantException(\"Plus rien à vendre\");"],
      choix: [
        { t: "« Prenez l'un des trois »", non: "Ceux-là sont promis à d'autres, pour sept jours. Les deux rayons ne se prêtent rien." },
        { t: "409 : plus rien à vendre", oui: true },
        { t: "C'est vendu, il en reste moins un", non: "Moins un pirate ? Personne n'a jamais su le pendre à un cintre. Le <code>if</code> veille." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class StockInsuffisantException(string m) : Exception(m);", "// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "app.UseExceptionHandler(a => a.Run(async ctx => { ctx.Response.StatusCode = 409; await ctx.Response.WriteAsync(\": \" + ctx.Features.Get<IExceptionHandlerFeature>()!.Error.Message.ToLower()); }));", "app.MapPost(\"/api/achats/8\", () => { var pirate = new Costume { Id = 8, Nom = \"Pirate\", StockLocation = 3, StockVente = 0 };", "@", "return \"vendu\"; });", "app.Run();", "// console", "Console.WriteLine(Texte(\"POST /api/achats/8\"));"] },
      indices: [
        "Il y a deux stocks. Lequel la condition regarde-t-elle ?",
        "Zéro, plus petit ou égal à zéro : c'est vrai.",
        "Une exception métier devient un code, comme l'autre jour."
      ],
      reussite: "Deux rayons, deux serrures. Madame Popeline monte à l'atelier. On entend la machine jusqu'à midi. Elle redescend avec un pirate tout neuf, cousu au fil double.",
      trouve: "Louer et vendre : deux stocks, qui ne se mélangent jamais."
    },
    {
      type: "toucher", code: true,
      recit: "Quarante écus. Il paie, et l'achat est enregistré. Une heure plus tard, à cause du bal, le prix du pirate grimpe à quatre-vingt-dix. Et voilà qu'il réclame sa facture.",
      demande: "Quelle valeur la facture doit-elle lire ?",
      montre: ["costume.PrixAchat = 90;     // le nouveau prix, après l'achat", "Console.WriteLine($\"Payé : {@} écus\");"],
      choix: [
        { t: "costume.PrixAchat", non: "Quatre-vingt-dix ! C'est le prix de maintenant. Il a payé celui de ce matin." },
        { t: "costume.PrixLocation", non: "Cinq écus : c'est pour ceux qui reviennent. Lui ne reviendra pas." },
        { t: "achat.Montant", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } public int? CategorieId { get; set; } public Categorie? Categorie { get; set; } }", "public class Categorie { public int Id { get; set; } public string Libelle { get; set; } = \"\"; public List<Costume> Costumes { get; set; } = new(); }", "public class Achat { public int CostumeId { get; set; } public decimal Montant { get; set; } }", "// Program.cs", "var costume = new Costume { Id = 8, Nom = \"Pirate\", PrixAchat = 40, PrixLocation = 5, StockVente = 1 };", "var achat = new Achat { CostumeId = costume.Id, Montant = costume.PrixAchat };", "@"], sortie: "Payé : 40 écus" },
      indices: [
        "Le costume a changé d'étiquette. L'achat, lui, est fini.",
        "Au moment de payer, on a recopié le prix quelque part.",
        "La somme payée, en français, dans la classe <code>Achat</code>."
      ],
      reussite: "Quarante. Aujourd'hui, demain, dans trente ans. Une facture, c'est une photographie : personne n'y vieillit. Le notaire la plie dans son chapeau.",
      trouve: "On recopie le prix dans l'achat. Il ne bougera plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour répondre, <code>200</code> dirait : « tout va bien ». C'est peu. Il y avait un notaire, il y a maintenant un achat, tout neuf, avec son adresse à lui. Un autre code dit exactement cela : <code>201</code>.",
      demande: "Quelle méthode répond 201, avec l'adresse et la fiche ?",
      montre: ["var achat = await _service.AcheterAsync(email, id);", "return @(\"/api/mes-achats\", achat);"],
      reponses: ["Created"],
      faux: [
        { t: "Ok", non: "« Tout va bien. » Et puis elle n'a pas de poche pour l'adresse." },
        { t: "Create", non: "« Crée ! » Mais c'est déjà fait. On veut le participe passé." },
        { t: "NoContent", non: "« Rien à dire. » Il vient de changer de vie, tout de même." }
      ],
      preuve: { lang: "dotnet", dans: ["// Porte.cs", "public record AchatDto(string Costume, decimal Montant);", "public class AchatService { public Task<AchatDto> AcheterAsync(string? email, int id) => Task.FromResult(new AchatDto(\"Pirate\", 40)); }", "[ApiController] public class AchatsController(AchatService _service) : ControllerBase { [HttpPost(\"/api/achats/{id}\")] public async Task<ActionResult<AchatDto>> Acheter(int id) { string? email = \"notaire@maison.cf\";", "@", "} }", "// services", "builder.Services.AddScoped<AchatService>();", "// console", "Visiter(\"POST /api/achats/8\");"], sortie: "201 /api/mes-achats {\"costume\":\"Pirate\",\"montant\":40}" },
      indices: [
        "« Créé », en anglais.",
        "Le verbe <em>create</em>, au passé.",
        "Sept lettres, et une majuscule."
      ],
      reussite: "<code>201</code>. Le notaire veut l'encadrer. Il a vendu l'étude, à la dame au loup. Il a acheté une barque. Il n'y a pas la mer, à Comme-Il-Faut, mais il y a la fontaine.",
      trouve: "<code>Created(adresse, fiche)</code> : 201, quelque chose vient de naître."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le pirate est parti avec son sabre, sa facture et sa barque. Pourtant, au rayon des ventes, il en reste un. C'est ennuyeux : Madame Popeline n'en avait cousu qu'<em>un</em>.",
      demande: "Un exemplaire de moins à la vente.",
      montre: ["_db.Achats.Add(achat);", "@", "await _db.SaveChangesAsync();", "await tx.CommitAsync();"],
      reponses: ["costume.StockVente--;", "costume.StockVente -= 1;", "costume.StockVente = costume.StockVente - 1;", "--costume.StockVente;"],
      faux: [
        { t: "costume.StockLocation--;", non: "Celui-là se loue. Il manquera à un enfant, lundi, et personne ne comprendra." },
        { t: "StockVente--;", non: "Le stock de quoi ? Du costume : dis-le d'abord." },
        { t: "costume.StockVente = 0;", non: "Aujourd'hui, ça tombe juste. Le jour où il y en aura trois, tu en perdras deux." }
      ],
      preuve: { lang: "dotnet", dans: ["// sqlserver", "// Modele.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public decimal PrixLocation { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Location { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateDebut { get; set; } public int NbJours { get; set; } }", "public class Achat { public int Id { get; set; } public string ClientId { get; set; } = \"\"; public int CostumeId { get; set; } public DateTime DateAchat { get; set; } public decimal Montant { get; set; } }", "public class Maison : DbContext { public DbSet<Costume> Costumes => Set<Costume>(); public DbSet<Location> Locations => Set<Location>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlServer(\"Server=localhost;Database=Maison\"); }", "// Program.cs", "var garnir = new Maison(); garnir.Database.EnsureCreated(); garnir.Costumes.Add(new Costume { Nom = \"Dragon de gala\", PrixAchat = 40, PrixLocation = 5, StockLocation = 1, StockVente = 2 }); garnir.SaveChanges();", "var _db = new Maison(); var costume = _db.Costumes.Single(); var achat = new Achat { CostumeId = costume.Id, Montant = costume.PrixAchat }; using var tx = await _db.Database.BeginTransactionAsync();", "@", "var apres = new Maison(); Console.WriteLine($\"{apres.Achats.Count()} achat, {apres.Costumes.Single().StockVente} à vendre, {apres.Costumes.Single().StockLocation} à louer\");"], sortie: "1 achat, 1 à vendre, 1 à louer" },
      indices: [
        "C'est le même geste que pour une location, à l'autre rayon.",
        "Le costume, un point, son stock de <em>vente</em>, et deux petits signes.",
        "<code>costume.Stock…--;</code>"
      ],
      reussite: "Zéro à vendre, trois à louer. Le compte est bon. Du dehors monte un grand <em>plouf</em>, puis un cri de joie. La fontaine est encore gelée sur les bords."
    }
  ],
  fin: "« La dernière fois que j'ai vendu, dit Madame Popeline, c'était en une seule nuit. » Elle remet ses épingles : on n'en saura pas plus. Le comte, lui, a tout suivi. Il lisse sa manche grise. « Moi, j'ai <em>acheté</em> le mien. C'est du solide. » Quelqu'un lui tient la porte. Il frissonne.",
  acquis: "Tu sais vendre, figer un prix, et ne pas confondre deux stocks.",
  suite: "Demain, c'est dimanche. Vers minuit, une habituée frappera à la petite porte. Tison veut la voir. Il a besoin d'un déguisement qui ne bouge pas, ne parle pas, et donne sur la petite porte. Il regarde les rideaux."
};
