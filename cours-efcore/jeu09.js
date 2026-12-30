/* Leçon 9 — « Encore mardi », épisode 9 : la relation 1-N, l'ordre des INSERT, la collection qui ment.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Zéro lettre",
  decor: "mardi-casier",
  decorFin: "mardi-pont",
  avant: "Au banquet, tous les fils tiennent. Mais un monsieur vert pâle demande chaque jour son courrier, et chaque jour, on lui répond zéro.",
  debut: "Il s'appelle Céladon. C'est un magicien, il invente des émaux, surtout des verts. Il dit « pardon » aux portes. Chaque matin, le facteur consulte le registre : <code>celadon.Lettres.Count</code>. Zéro. « C'est bien normal, dit Céladon. On n'écrit pas à quelqu'un comme moi. »",
  but: "Vérifie ce zéro.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, le moule. Hier, un invité avait <em>une</em> table. Aujourd'hui, on prend le fil par l'autre bout : une personne a <em>plusieurs</em> lettres. Il lui faut un casier, prêt à servir.",
      demande: "Quelle ligne permet d'y glisser une lettre tout de suite ?",
      montre: ["public class Invite", "{", "    public int Id { get; set; }", "    @", "}"],
      choix: [
        { t: "public List<Lettre> Lettres { get; set; }", non: "Un casier que personne n'a fabriqué vaut <code>null</code>. La première lettre tombe par terre, et le programme avec." },
        { t: "public List<Lettre> Lettres { get; set; } = new();", oui: true },
        { t: "public Lettre Lettres { get; set; } = new();", non: "Une seule lettre, pour toute la vie. C'est peu." }
      ],
      preuve: { lang: "dotnet", sortie: "dans le casier : 1", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } }", "@", "// Program.cs", "var lui = new Invite();", "lui.Lettres.Add(new Lettre());", "Console.WriteLine(\"dans le casier : \" + lui.Lettres.Count);"] },
      indices: [
        "Plusieurs lettres : il faut une liste.",
        "Une liste qu'on déclare sans la créer n'existe pas encore.",
        "Regarde la fin de la ligne."
      ],
      reussite: "Un beau casier, avec son nom dessus. « Mais il en a déjà un, dit le facteur. Je regarde dedans tous les matins. Zéro, zéro, zéro. C'est triste, mais c'est bien tenu. »",
      trouve: "<code>List&lt;Lettre> … = new()</code> : une collection de navigation, jamais <code>null</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Pendant ce temps, Barbotine charge le plateau : une salle, sa table, son invité, tout neufs, accrochés l'un à l'autre. Un seul <code>Add</code>. EF Core décide lui-même qui passe en premier.",
      demande: "Dans quel ordre le four les reçoit-il ?",
      montre: ["var salle = new Salle { Nom = \"du haut\" };", "var table = new Table { Nom = \"des cousins\", Salle = salle };", "jour.Invites.Add(new Invite { Nom = \"Tesson\", Table = table });", "jour.SaveChanges();", "string[] recus =", "[", "    @", "];"],
      morceaux: ["\"INSERT INTO Salles (Nom) VALUES ('du haut')\",", "\"INSERT INTO Tables (Nom, SalleId) VALUES ('des cousins', 1)\",", "\"INSERT INTO Invites (Nom, TableId) VALUES ('Tesson', 1)\","],
      intrus: [{ t: "\"INSERT INTO Invites (Nom, TableId) VALUES ('Tesson', NULL)\",", non: "Un invité sans table ? EF Core attend que la table ait un numéro, et il le recopie." }],
      preuve: { lang: "dotnet", sortie: "c'est bien dans cet ordre-là", dans: ["// Laveille.cs", "public class Salle { public int Id { get; set; } public string Nom { get; set; } = \"\"; }", "public class Table { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int SalleId { get; set; } public Salle Salle { get; set; } = null!; }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int TableId { get; set; } public Table Table { get; set; } = null!; }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Table> Tables => Set<Table>(); public DbSet<Salle> Salles => Set<Salle>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\").Ecouter(); }", "// Program.cs", "new Laveille().Database.EnsureCreated();", "using var jour = new Laveille();", "@", "Console.WriteLine(recus.SequenceEqual(Ordres) ? \"c'est bien dans cet ordre-là\" : \"ce n'est pas dans cet ordre-là\");"] },
      indices: [
        "Pour écrire <code>TableId</code>, il faut que la table ait déjà un numéro.",
        "Et la table elle-même a besoin du numéro de sa salle.",
        "On commence par celle qui n'a besoin de personne."
      ],
      reussite: "« D'abord celle dont les autres ont besoin, dit Barbotine. Sinon, à quoi s'accrocheraient-elles ? Il y en a toujours une qui passe la première. <em>Toujours.</em> » Elle n'a jamais vu le contraire.",
      trouve: "EF Core insère d'abord l'objet dont les autres dépendent, puis recopie son numéro."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et maintenant, Céladon. En bas, dans la réserve, tu as vu de tes yeux une pile à son nom : quarante lettres. Le facteur, lui, a son registre. Tu poses donc la question deux fois.",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["var celadon = jour.Invites.First(i => i.Nom == \"Céladon\");", "Console.WriteLine(celadon.Lettres.Count);", "Console.WriteLine(jour.Lettres.Count(l => l.InviteId == celadon.Id));"],
      reponses: ["0\n40"],
      faux: [
        { t: "40\n40", non: "La première ne descend pas dans la réserve : elle regarde ce qu'on a chargé. Et on n'a chargé que Céladon." },
        { t: "0\n0", non: "La deuxième, elle, interroge la base. Et en bas, il y a la pile." },
        { t: "40\n0", non: "C'est l'inverse. Laquelle des deux passe par la base ?" }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } public int InviteId { get; set; } }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Lettre> Lettres { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Lettre> Lettres => Set<Lettre>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.Add(new Invite { Nom = \"Céladon\", Lettres = Enumerable.Range(1, 40).Select(_ => new Lettre()).ToList() }); avant.SaveChanges();", "using var jour = new Laveille();", "@"] },
      indices: [
        "Qu'a-t-on chargé à la première ligne ? Une personne. Et rien d'autre.",
        "Son casier existe, mais personne ne l'a rempli.",
        "La dernière ligne passe par <code>jour.Lettres</code> : elle compte dans la base."
      ],
      reussite: "Le casier n'est pas vide : <em>personne ne l'a ouvert</em>. Le facteur devient blanc comme du kaolin. « Quarante… dit-il. Et moi, je lui réponds zéro. Tous les matins. »",
      trouve: "Une collection vide peut vouloir dire « pas chargée » : EF Core ne charge pas les liens tout seul."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ouvrir un casier, tu ne sais pas encore. Y glisser une lettre, si. Par la collection : EF Core écrira tout seul le numéro du destinataire. Ça en fera une de plus.",
      demande: "En deux lignes : ajoute à <code>celadon.Lettres</code> une <code>Lettre</code> dont le <code>Texte</code> est « Regardez mieux. », puis enregistre.",
      montre: ["var celadon = jour.Invites.First(i => i.Nom == \"Céladon\");", "@"],
      reponses: ["celadon.Lettres.Add(new Lettre { Texte = \"Regardez mieux.\" });\njour.SaveChanges();", "celadon.Lettres.Add(new() { Texte = \"Regardez mieux.\" });\njour.SaveChanges();"],
      faux: [
        { t: "celadon.Lettres.Add(new Lettre { Texte = \"Regardez mieux.\" });", non: "Elle est dans ta main, contre le casier. Il manque l'envoi." },
        { t: "jour.Lettres.Add(new Lettre { Texte = \"Regardez mieux.\" });\njour.SaveChanges();", non: "À qui est-elle adressée ? À personne, et le four la refuse. Passe par le casier de Céladon." },
        { t: "celadon.Lettres = new Lettre { Texte = \"Regardez mieux.\" };\njour.SaveChanges();", non: "On n'échange pas le casier contre une lettre : on la met <em>dedans</em>." },
        { t: "celadon.Lettres.Add(\"Regardez mieux.\");\njour.SaveChanges();", non: "Un bout de texte n'est pas une lettre. Il lui faut une enveloppe : une <code>Lettre</code>." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "« Regardez mieux. », pour l'invité n° 2", dans: ["// Laveille.cs", "public class Lettre { public int Id { get; set; } public string Texte { get; set; } = \"\"; public int InviteId { get; set; } }", "public class Invite { public int Id { get; set; } public string Nom { get; set; } = \"\"; public List<Lettre> Lettres { get; set; } = new(); }", "public class Laveille : DbContext { public DbSet<Invite> Invites => Set<Invite>(); public DbSet<Lettre> Lettres => Set<Lettre>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "var avant = new Laveille(); avant.Database.EnsureCreated(); avant.AddRange(new Invite { Id = 1, Nom = \"Barbotine\" }, new Invite { Id = 2, Nom = \"Céladon\" }); avant.SaveChanges();", "using var jour = new Laveille();", "@", "foreach (var l in new Laveille().Lettres) Console.WriteLine($\"« {l.Texte} », pour l'invité n° {l.InviteId}\");"] },
      indices: [
        "Une collection se remplit comme n'importe quelle liste.",
        "On y ajoute un objet neuf : <code>new Lettre { … }</code>.",
        "Et rien ne part sans la deuxième ligne."
      ],
      reussite: "Elle est partie avec son numéro, sans que tu l'aies écrit. Demain, le facteur dira encore zéro, mais moins fort. À huit heures, Tison te tire par la manche. « Viens voir. Sous le pont. »"
    }
  ],
  fin: "Sous le pont, un monsieur en vert parle tout seul. « Mademoiselle Faïence, je… Non. Faïence, il se trouve que… Non plus. » Il recommence. Il a un petit papier, tout doux, usé aux plis. Il le range dans sa poche. Il ne l'a jamais donné à personne.",
  acquis: "Tu sais prendre un lien par l'autre bout, écrire à travers une collection, et te méfier d'un zéro.",
  suite: "« Il faut l'aider, dit Tison. Je suis très fort, en amour. » Il redresse son nœud papillon. « Mais pour ça, il faudrait que je sois <em>quelqu'un</em>, ici. Tout le monde a un rôle, à ce mariage. Moi, je n'ai même pas de chaise. »"
};
