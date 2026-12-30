/* Leçon 18 — « Encore mardi », épisode 18 : le problème N+1, Include, AsNoTracking, la projection.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Onze ans en une soirée",
  decor: "mardi-panier",
  decorFin: "mardi-cheminee",
  avant: "Il suffirait que l'un des deux parle le premier. Personne n'ose. Et chaque matin, tout le monde a oublié qu'il fallait oser.",
  debut: "Alors, il faut leur <em>montrer</em>. À tout le village, ce soir : leurs bocaux, leurs oiseaux, leurs onze ans. Trois cent douze personnes à convaincre, entre huit heures et minuit. Grand-Feu va chercher les souvenirs. Un par un. Très consciencieux. À ce rythme, on aura fini jeudi. S'il y a un jeudi.",
  but: "Fais tenir onze ans en une soirée.",
  etapes: [
    {
      type: "ecrire",
      recit: "Tu comptes ses voyages. D'abord, il descend chercher la liste. Ensuite, pour <em>chaque</em> personne, il redescend chercher ses souvenirs. C'est un essai : il n'y a que quatre invités.",
      demande: "Combien d'ordres Grand-Feu reçoit-il ?",
      montre: ["var invites = jour.Invites.ToList();", "foreach (var i in invites)", "    jour.Entry(i).Collection(x => x.Souvenirs).Load();"],
      reponses: ["5", "cinq"],
      faux: [
        { t: "4", non: "Tu oublies le premier voyage : celui de la liste." },
        { t: "1", non: "Et la boucle ? Il redescend à chaque tour." },
        { t: "8", non: "Un voyage par personne, pas deux." }
      ],
      preuve: { lang: "dotnet", sortie: "5", dans: ["// Laveille.cs", "public class Souvenir { public int Id { get; set; } public int InviteId { get; set; } }", "public class Invite { public int Id { get; set; } public List<Souvenir> Souvenirs { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(Enumerable.Range(1, 4).Select(_ => new Invite { Souvenirs = { new Souvenir(), new Souvenir() } })); avant.SaveChanges(); Ordres.Clear();", "using var jour = new Laveille();", "@", "Console.WriteLine(Ordres.Count);"] },
      indices: [
        "La première ligne envoie un ordre.",
        "La dernière en envoie un aussi, à chaque tour de boucle.",
        "Un pour la liste, plus un par personne."
      ],
      reussite: "Pour quatre personnes ! Pour trois cent douze : trois cent treize allers-retours. Grand-Feu a la langue qui pend jusqu'aux chenets. Il ne se plaint pas. Il ne se plaint jamais. Il est neuf heures.",
      trouve: "Une requête pour la liste, puis une par ligne : c'est le problème N+1."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a plus malin : tout demander en une fois, pour qu'il ne descende qu'une seule fois, avec un grand panier. Tison a déjà trouvé le panier. Il est dedans.",
      demande: "Quelle ligne ramène tout en un seul voyage ?",
      montre: ["var invites = @;"],
      choix: [
        { t: "jour.Invites.AsNoTracking().ToList()", non: "Il court plus léger. Mais il revient sans les souvenirs." },
        { t: "jour.Invites.Include(i => i.Souvenirs).ToList()", oui: true },
        { t: "jour.Invites.OrderBy(i => i.Souvenirs.Count).ToList()", non: "Les gens arrivent bien rangés, du moins chargé au plus chargé. Et les souvenirs sont restés en bas." }
      ],
      preuve: { lang: "dotnet", sortie: "1 voyage, 8 souvenirs", dans: ["// Laveille.cs", "public class Souvenir { public int Id { get; set; } public int InviteId { get; set; } }", "public class Invite { public int Id { get; set; } public List<Souvenir> Souvenirs { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(Enumerable.Range(1, 4).Select(_ => new Invite { Souvenirs = { new Souvenir(), new Souvenir() } })); avant.SaveChanges(); Ordres.Clear();", "using var jour = new Laveille();", "@", "Console.WriteLine($\"{Ordres.Count} voyage, {invites.Sum(i => i.Souvenirs.Count)} souvenirs\");"] },
      indices: [
        "Il faut que les souvenirs embarquent avec les personnes.",
        "Tu as déjà fait ça à la poste, avec les lettres.",
        "« Inclure », en anglais."
      ],
      reussite: "Un seul voyage. Il remonte avec un panier plus gros que lui, l'air tout surpris d'être déjà revenu. Barbotine lui gratte le front. « On ne t'avait jamais demandé comme ça, hein ? »",
      trouve: "<code>Include</code> remplace N voyages par un seul."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La chouette, elle, s'affole : des milliers de portraits à prendre, clic clic clic clic. Ce soir, on ne change rien, on ne fait que <em>montrer</em>. Tison lui pose un chapeau sur l'œil. Est-ce qu'elle voit encore quelque chose ?",
      demande: "Colombine a sept ans en base. Qu'est-ce qui s'affiche ?",
      montre: ["var colombine = jour.Invites.AsNoTracking().First(i => i.Nom == \"Colombine\");", "colombine.Age = 8;", "Console.WriteLine(jour.SaveChanges());"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Sans portrait, pas de comparaison : EF Core ne sait pas que quelque chose a changé." },
        { t: "8", non: "<code>SaveChanges</code> rend un nombre de lignes, pas un âge." },
        { t: "7", non: "On affiche ce que rend <code>SaveChanges</code>, pas son âge." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Age { get; set; } }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Nom = \"Colombine\", Age = 7 }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "<em>No tracking</em> : pas de suivi.",
        "Pas de suivi, donc pas de portrait. À quoi comparer ?",
        "Combien de lignes seront écrites ?"
      ],
      reussite: "Rien. Sous son chapeau, la chouette ronfle : on lit vite, et rien ne s'enregistre. Parfait pour montrer. Désastreux pour modifier. Tison lui chuchote bonne nuit.",
      trouve: "<code>AsNoTracking</code> : lecture seule, plus rapide, et aucun changement n'est suivi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et le mieux, pour un simple affichage : ne même pas ramener les souvenirs. Que la base les compte, et ne remonte que deux choses par personne, son nom et le nombre de ses mardis.",
      demande: "Range dans <code>soiree</code> une liste d'objets anonymes, un par <code>Invite</code> (lambda <code>i</code>) : <code>Nom</code>, et <code>Combien</code>, le nombre de ses <code>Souvenirs</code>.",
      montre: ["var soiree = @;"],
      reponses: ["jour.Invites.Select(i => new { i.Nom, Combien = i.Souvenirs.Count }).ToList()", "jour.Invites.Select(i => new { Nom = i.Nom, Combien = i.Souvenirs.Count }).ToList()", "jour.Invites.Select(i => new { i.Nom, Combien = i.Souvenirs.Count() }).ToList()", "jour.Invites.Select(i => new { Nom = i.Nom, Combien = i.Souvenirs.Count() }).ToList()"],
      faux: [
        { t: "jour.Invites.ToList().Select(i => new { i.Nom, Combien = i.Souvenirs.Count }).ToList()", non: "Le premier <code>ToList()</code> arrive trop tôt : les souvenirs ne sont pas chargés. Zéro pour tout le monde." },
        { t: "jour.Invites.Include(i => i.Souvenirs).ToList()", non: "Un seul voyage, mais avec tout le déménagement. On ne veut que deux choses par personne." },
        { t: "jour.Invites.Select(i => new { i.Nom, Combien = i.Souvenirs }).ToList()", non: "Ça, ce sont les souvenirs eux-mêmes. On veut leur <em>nombre</em>." },
        { t: "jour.Invites.Select(i => new { i.Nom, Combien = i.Souvenirs.Count })", non: "La question est écrite. Et elle attend, comme Céladon." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "Barbotine : 4035 mardis\nColombine : 4035 mardis\nCéladon : 4035 mardis\nen 1 voyage", dans: ["// Laveille.cs", "public class Souvenir { public int Id { get; set; } public int InviteId { get; set; } }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Souvenir> Souvenirs { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Invite { Nom = \"Barbotine\" }, new Invite { Nom = \"Céladon\" }, new Invite { Nom = \"Colombine\" }); avant.SaveChanges();", "avant.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 4035) INSERT INTO Souvenir (InviteId) SELECT Invites.Id FROM n, Invites\"); Ordres.Clear();", "using var jour = new Laveille();", "@", "soiree.Sort((a, b) => string.CompareOrdinal(a.Nom, b.Nom));", "foreach (var x in soiree) { int combien = x.Combien; Console.WriteLine($\"{x.Nom} : {combien} mardis\"); }", "Console.WriteLine($\"en {Ordres.Count} voyage\");"] },
      indices: [
        "On ne ramène pas des invités : on <em>projette</em>.",
        "Dans l'objet anonyme, deux cases : le nom, et un nombre.",
        "Le nombre d'une collection : <code>.Count</code>. La base sait le calculer toute seule."
      ],
      reussite: "Un seul ordre, et onze ans sortent de la gueule du four, comme un vol d'étourneaux. Chacun reconnaît ses mardis. Personne ne parle. Colombine compte sur ses doigts. « J'ai… dix-neuf ans ? »"
    }
  ],
  fin: "« Non, dit Barbotine, et elle la serre très fort. Tu as sept ans. Depuis trop longtemps. » Alors Grand-Feu pousse un petit bruit. Il ouvre la gueule, et il en sort un carton, roussi dans un coin. Une invitation. « Mercredi. Venez. » Il en a toute une pile.",
  acquis: "Tu sais repérer un N+1, le soigner, et lire léger quand on ne fait que montrer.",
  suite: "C'était lui. Chaque nuit, depuis onze ans, juste avant l'explosion, il en souffle une par la cheminée. Quatre mille trente-cinq appels au secours. Un seul est arrivé : le tien. Puis le coq a chanté, et il ne restait que toi pour le savoir."
};
