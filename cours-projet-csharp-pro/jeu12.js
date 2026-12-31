/* Leçon 12 — « Contre vents et petites marées », épisode 12 : l'essai du prix figé, couvrir n'est pas prouver, le cliquet, Montant.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Une moitié de mot",
  decor: "marees-bouchons",
  decorFin: "marees-mistral",
  avant: "Une patte a joué avec <em>L'Insubmersible</em>. Pavois, vexé, ne veut plus louer de vents : il veut les <em>acheter</em>.",
  debut: "Mercredi. Sur l'île, des lettres brûlées, hautes comme des mâts. Il en manque la moitié : <strong>TEAU</strong>. « Bateau, dit la capitaine. — Château, dit Vigie. — On voit bien que tu ne connais rien à la mer. » Pavois débarque avec un sac d'or. Il achète le Mistral. Pour toujours. Mistral ne dit rien. Il regarde ses copains.",
  but: "Vendre un vent, et figer sur la facture le prix du jour.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Aujourd'hui, Mistral coûte 1250,50 écus. Demain, avec cette histoire de patte, ce sera 2000. La facture, elle, dira toujours le prix d'aujourd'hui. On écrit l'essai <em>avant</em> le code : on achète, on fait monter le prix, on relit.",
      demande: "Range l'essai.",
      morceaux: ["var achat = await _service.AcheterAsync(pavois, mistral.Id);", "mistral.PrixAchat = 2000m; await _db.SaveChangesAsync();", "(await _db.Achats.FindAsync(achat.Id))!.Montant.Should().Be(1250.50m);"],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Achat { public static bool Fige = true; decimal montant; public long Id { get; set; } public string ClientId { get; set; } = \"\"; public long VentId { get; set; } public Vent Vent { get; set; } = null!; [NotMapped] public decimal Montant { get => Fige ? montant : Vent.PrixAchat; set => montant = value; } }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "public class AchatService(RegateContext _db) { public async Task<Achat> AcheterAsync(string clientId, long ventId) { var vent = await _db.Vents.SingleAsync(v => v.Id == ventId); vent.StockVente--; var achat = new Achat { ClientId = clientId, Vent = vent, Montant = vent.PrixAchat }; _db.Achats.Add(achat); await _db.SaveChangesAsync(); return achat; } }", "// Program.cs", "new RegateContext().Database.EnsureCreated();", "foreach (bool fige in new[] { true, false }) { Achat.Fige = fige; Console.WriteLine((fige ? \"prix copié : \" : \"prix relu au catalogue : \") + Essais.Couleur(typeof(Essai))); }", "// Essai.cs", "public class Essai { [Fact] public async Task Prix_fige() {", "var _db = new RegateContext(); _db.Database.EnsureCreated(); var mistral = new Vent { Nom = \"Mistral\", PrixAchat = 1250.50m, StockVente = 1 }; _db.Vents.Add(mistral); _db.SaveChanges(); var _service = new AchatService(_db); string pavois = \"pavois\";", "@", "} }"], sortie: "prix copié : vert\nprix relu au catalogue : rouge" },
      indices: [
        "Il faut une facture avant de pouvoir la relire.",
        "Si le prix monte avant l'achat, la facture dira 2000, et elle aura raison.",
        "On relit à la toute fin, quand le catalogue a changé."
      ],
      reussite: "L'essai est prêt, et rouge : le code n'existe pas encore. C'est la bonne couleur. L'île pivote doucement. On a le soleil dans l'autre œil, sans avoir bougé.",
      trouve: "Acheter, changer le catalogue, relire la facture."
    },
    {
      type: "toucher", code: true,
      recit: "Radoub mesure aussi la <em>couverture</em> : combien de lignes ont été parcourues par les essais. Pavois a fait écrire les siens par un cousin. Cent pour cent ! Et pourtant, son tarif oublie les jours en trop.",
      demande: "Lequel de ces essais parcourt la ligne, sans rien prouver ?",
      montre: ["[Fact] public void Dix_jours()", "{", "    @", "}"],
      choix: [
        { t: "svc.PrixLocation(bise, 10).Should().Be(6.50m);", non: "Celui-là attend 6,50, il a reçu 5, et il l'a dit très fort." },
        { t: "svc.PrixLocation(bise, 10);", oui: true },
        { t: "svc.PrixLocation(bise, 10).Should().BeGreaterThan(5m);", non: "Il n'est pas bien sévère, mais il a quand même vu que le prix n'avait pas bougé." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Vent { public decimal PrixLocation { get; set; } }", "public class VentService { public decimal PrixLocation(Vent v, int jours) => v.PrixLocation; }", "public class Essai { VentService svc = new(); Vent bise = new() { PrixLocation = 5m };", "@", "}", "// Program.cs", "Console.WriteLine(\"avec le tarif faux du cousin : \" + Essais.Couleur(typeof(Essai)));"], sortie: "avec le tarif faux du cousin : vert" },
      indices: [
        "Un essai qui prouve <em>exige</em> quelque chose.",
        "Cherche celui qui n'a pas de « devrait ».",
        "Il appelle la méthode, et il s'en va."
      ],
      reussite: "Il passe dans la pièce, il ne regarde rien, et il coche « visité ». Radoub range sa règle. « Cent pour cent de quoi ? » demande-t-il. Le cousin est parti.",
      trouve: "La couverture montre ce qu'on n'a <em>jamais</em> essayé. Pas ce qui est juste."
    },
    {
      type: "toucher",
      recit: "Chez nous, le seuil est à 80 : en dessous, c'est l'aile rouge. Avec tes nouveaux essais, on est monté à 86. L'île tourne. Radoub, lui, ne tourne pas.",
      demande: "Que fait-on du seuil ?",
      choix: [
        { t: "On le laisse à 80 : ça fait de la marge", non: "De la marge pour <em>reculer</em>. Dans un mois, on est revenus à 80, et personne n'a rien entendu." },
        { t: "On le monte à 86", oui: true },
        { t: "On le met à 100, pour être tranquilles", non: "Rouge ce soir, rouge demain, et vendredi quelqu'un l'éteint." }
      ],
      indices: [
        "Pense à une roue crantée. <em>Clac.</em>",
        "Elle avance, elle ne revient pas.",
        "Le seuil suit le progrès : vert aujourd'hui, rouge si l'on recule."
      ],
      reussite: "<em>Clac.</em> Un cran de plus. C'est comme remonter une ancre : on souffle, elle ne redescend pas. Tison souffle beaucoup.",
      trouve: "Un cliquet : le seuil monte avec nous, et ne redescend jamais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pavois voulait aussi la <em>Coquille</em>. (« Bernique ! ») Il compte ses pièces. L'essai attend, tout rouge. La facture doit prendre une photo du prix, là, maintenant. Pas une flèche vers le catalogue : une copie.",
      demande: "Dans la facture, fige le Montant au prix d'achat du vent.",
      montre: ["vent.StockVente--;", "var achat = new Achat { ClientId = clientId, VentId = vent.Id, @ };", "_db.Achats.Add(achat);"],
      reponses: ["Montant = vent.PrixAchat"],
      faux: [
        { t: "Montant = vent.PrixLocation", non: "Le prix d'une <em>semaine</em> ! Pavois signe très vite, et s'enfuit." },
        { t: "Vent = vent", non: "Une flèche vers le catalogue. Demain, il change, et la facture avec. Et le montant, lui, reste à zéro." },
        { t: "Montant == vent.PrixAchat", non: "Deux signes « égal », c'est une question. Il faut un ordre." }
      ],
      preuve: { lang: "dotnet", dans: ["// mysql", "// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixAchat { get; set; } public int StockVente { get; set; } public int StockLocation { get; set; } }", "public class Achat { public long Id { get; set; } public string ClientId { get; set; } = \"\"; public long VentId { get; set; } public Vent Vent { get; set; } = null!; public decimal Montant { get; set; } }", "public class RegateContext : DbContext { public DbSet<Vent> Vents => Set<Vent>(); public DbSet<Achat> Achats => Set<Achat>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseMySql(\"Server=127.0.0.1;Database=Regate\", null); }", "public class AchatService(RegateContext _db) { public async Task<Achat> AcheterAsync(string clientId, long ventId) { var vent = await _db.Vents.SingleAsync(v => v.Id == ventId);", "@", "await _db.SaveChangesAsync(); return achat; } }", "public class Essai { [Fact] public async Task Prix_fige() {", "var _db = new RegateContext(); _db.Database.EnsureCreated(); var mistral = new Vent { Nom = \"Mistral\", PrixAchat = 1250.50m, StockVente = 1 }; _db.Vents.Add(mistral); _db.SaveChanges(); var _service = new AchatService(_db); string pavois = \"pavois\";", "var achat = await _service.AcheterAsync(pavois, mistral.Id);", "mistral.PrixAchat = 2000m; await _db.SaveChangesAsync();", "(await _db.Achats.FindAsync(achat.Id))!.Montant.Should().Be(1250.50m); } }", "// Program.cs", "Console.WriteLine(Essais.Couleur(typeof(Essai)));"], sortie: "vert" },
      indices: [
        "À gauche, la case de la facture.",
        "À droite, la valeur à recopier : elle est sur <code>vent</code>.",
        "Un seul signe « égal » entre les deux."
      ],
      reussite: "Vert. Le même prix, pour toujours. Le bouchon saute. Mistral sort, immense, et suit Pavois sans se retourner. Un vent acheté ne rentre plus. Il ne sait pas encore ce que ça veut dire."
    }
  ],
  fin: "Ce soir, il y a un trou sur l'étagère. « On n'achète pas un vent, dit la capitaine. On marche un moment avec lui. » Elle a le nez dehors, et les joues rouges. Elle a tenu la barre toute la journée, à deux mains, et personne ne le lui avait demandé. <em>Fffff.</em>",
  acquis: "Tu sais figer un prix, et ce que vaut une couverture.",
  suite: "Jeudi, plus une vague. La mer est en argent, plate, polie, sans une ride. On se voit dedans : la <em>Coquille</em> à l'endroit, la <em>Coquille</em> à l'envers. Et entre les deux, Vigie, très pâle. Elle regarde le reflet du ciel."
};
