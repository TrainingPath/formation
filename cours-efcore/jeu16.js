/* Leçon 16 — « Encore mardi », épisode 16 : OrderBy, Skip, Take, le nombre de pages.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "L'allée des mardis",
  decor: "mardi-entrepot",
  decorFin: "mardi-bocal",
  avant: "Demain a laissé tomber la clé de son entrepôt : c'est là que dorment les jours perdus, en bocaux, un par nuit depuis onze ans.",
  debut: "Des étagères jusqu'au plafond, vingt bocaux par étagère. Dans chaque bocal, les miettes d'un mardi : en se penchant, on l'entend. « On cherche lequel ? » demande Tison, qui te connaît depuis une heure. Le premier. Celui où tout a commencé. Mais on ne remue pas quatre mille bocaux d'un coup.",
  but: "Retrouve le tout premier mardi.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Quatre mille trente-trois bocaux, vingt par étagère. « Ça fait combien d'étagères ? » Tison a commencé à compter à voix haute. Il en est à sept. Tu connais plus rapide.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["int total = jour.Mardis.Count();              // 4033", "int taille = 20;", "int pages = (int)Math.Ceiling(total / (double)taille);", "Console.WriteLine(pages);"],
      reponses: ["202"],
      faux: [
        { t: "201", non: "Et les derniers bocaux ? Par terre ? <code>Ceiling</code> arrondit vers le haut." },
        { t: "201.65", non: "On ne construit pas les deux tiers d'une étagère. <code>Ceiling</code> arrondit." },
        { t: "4033", non: "Ça, c'est le nombre de bocaux." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Mardi { public int Id { get; set; } public DateTime Date { get; set; } }", "public class Laveille : DbContext { public DbSet<Mardi> Mardis => Set<Mardi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 4032) INSERT INTO Mardis (Date) SELECT datetime('2015-06-16', i || ' days') FROM n\");", "@"] },
      indices: [
        "Divise 4033 par 20.",
        "Ça ne tombe pas juste : il reste quelques bocaux.",
        "Ils ont droit à leur étagère, eux aussi. <em>Ceiling</em>, c'est le plafond."
      ],
      reussite: "La dernière étagère n'est qu'à moitié pleine. Il y reste de la place pour ce soir. Et pour demain soir. Et pour après. « Il a prévu large », dit Tison.",
      trouve: "Nombre de pages : le total divisé par la taille, arrondi <em>vers le haut</em>."
    },
    {
      type: "toucher", code: true,
      recit: "« Ne pas mélanger », dit l'étiquette. C'est pourtant mélangé : Demain pose ses bocaux au petit bonheur. Avril, décembre, juin… Il faut l'étagère des vingt plus anciens.",
      demande: "Quelle ligne la donne à coup sûr ?",
      montre: ["var anciens = @;"],
      choix: [
        { t: "jour.Mardis.Take(20).ToList()", non: "Vingt bocaux, oui. Lesquels ? Sans tri, la base n'en promet aucun." },
        { t: "jour.Mardis.OrderBy(m => m.Date).Take(20).ToList()", oui: true },
        { t: "jour.Mardis.Take(20).ToList().OrderBy(m => m.Date).ToList()", non: "Vingt bocaux pris au hasard, puis rangés sur la table. C'est joli, mais ce ne sont pas les bons." }
      ],
      preuve: { lang: "dotnet", sortie: "20 bocaux, du 16/06/2015 au 05/07/2015", dans: ["// Laveille.cs", "public class Mardi { public int Id { get; set; } public DateTime Date { get; set; } }", "public class Laveille : DbContext { public DbSet<Mardi> Mardis => Set<Mardi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 4032) INSERT INTO Mardis (Date) SELECT datetime('2015-06-16', ((i * 1009 + 500) % 4033) || ' days') FROM n\");", "@", "Console.WriteLine($\"{anciens.Count} bocaux, du {anciens.First().Date:dd'/'MM'/'yyyy} au {anciens.Last().Date:dd'/'MM'/'yyyy}\");"] },
      indices: [
        "Une table n'est pas une étagère : elle n'a pas d'ordre à elle.",
        "Il faut donc trier. Mais à quel moment ?",
        "Trier d'abord, couper ensuite."
      ],
      reussite: "Trier, <em>puis</em> couper. Les bocaux se mettent à glisser tout seuls le long des étagères, en tintant, chacun à sa place. Ça sent la poussière et le gâteau.",
      trouve: "Pas de pagination sans <code>OrderBy</code> : sinon, rien ne garantit ce qu'on reçoit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Par curiosité, tu vas voir tout au bout, l'étagère 202, la plus récente. Il y a là les bocaux de <em>tes</em> mardis à toi : l'oiseau, la chouette, le clic.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["int page = 202, taille = 20;                  // 4033 bocaux en tout", "var fin = jour.Mardis", "    .OrderBy(m => m.Date)", "    .Skip((page - 1) * taille)", "    .Take(taille)", "    .ToList();", "Console.WriteLine(fin.Count);"],
      reponses: ["13"],
      faux: [
        { t: "20", non: "<code>Take</code> en prend vingt <em>au plus</em>. Combien en reste-t-il, une fois les autres sautés ?" },
        { t: "0", non: "On saute les 201 étagères d'avant, pas les 202." },
        { t: "33", non: "Compte ce qu'on saute : 201 fois 20." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Mardi { public int Id { get; set; } public DateTime Date { get; set; } }", "public class Laveille : DbContext { public DbSet<Mardi> Mardis => Set<Mardi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 4032) INSERT INTO Mardis (Date) SELECT datetime('2015-06-16', i || ' days') FROM n\");", "@"] },
      indices: [
        "Combien de bocaux saute-t-on ? <code>(202 - 1) * 20</code>.",
        "On en a sauté 4020, sur 4033.",
        "Il en reste moins de vingt."
      ],
      reussite: "Tu reconnais celui de l'autre soir : en se penchant, on entend Céladon parler au pilier. Et un autre, où Tison te demande si tu viens pour le mariage. Celui-là, tu le reposes.",
      trouve: "<code>Skip((page - 1) * taille)</code> saute les pages d'avant. La dernière peut être courte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Assez tourné autour. L'étagère du tout début est en bas, à gauche, derrière une toile d'araignée. Tison tient la lampe. Il ne sait pas ce qu'on cherche. Il la tient très bien.",
      demande: "Rends la page <code>page</code> des <code>Mardis</code>, triés par <code>Date</code>, à raison de <code>taille</code> par page (lambda <code>m</code>).",
      montre: ["List<Mardi> Etagere(int page, int taille)", "{", "    return @;", "}"],
      reponses: ["jour.Mardis.OrderBy(m => m.Date).Skip((page - 1) * taille).Take(taille).ToList()"],
      faux: [
        { t: "jour.Mardis.OrderBy(m => m.Date).Skip(page * taille).Take(taille).ToList()", non: "Tu sautes aussi la page que tu voulais. Pour la première, on ne saute rien." },
        { t: "jour.Mardis.OrderBy(m => m.Date).Take(taille).Skip((page - 1) * taille).ToList()", non: "Tu en prends vingt, puis tu les sautes. Dès la deuxième étagère, il n'y a plus rien." },
        { t: "jour.Mardis.Skip((page - 1) * taille).Take(taille).ToList()", non: "Et le tri ? Sans lui, l'étagère change à chaque visite." },
        { t: "jour.Mardis.OrderByDescending(m => m.Date).Skip((page - 1) * taille).Take(taille).ToList()", non: "Tu commences par la fin. C'est le tout <em>premier</em> qu'on cherche." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "étagère 1 : 16/06/2015\nétagère 2 : 06/07/2015", dans: ["// Laveille.cs", "public class Mardi { public int Id { get; set; } public DateTime Date { get; set; } }", "public class Laveille : DbContext { public DbSet<Mardi> Mardis => Set<Mardi>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated();", "jour.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 4032) INSERT INTO Mardis (Date) SELECT datetime('2015-06-16', ((i * 1009 + 500) % 4033) || ' days') FROM n\");", "@", "foreach (int n in new[] { 1, 2 }) Console.WriteLine($\"étagère {n} : {Etagere(n, 20).First().Date:dd'/'MM'/'yyyy}\");"] },
      indices: [
        "Quatre gestes : trier, sauter, prendre, faire partir.",
        "Pour la page 1, on saute zéro bocal. Pour la page 2, une étagère.",
        "On saute donc une page de moins que le numéro demandé."
      ],
      reussite: "Le premier bocal est tout petit, tout gris. « 16 juin 2015. » Tison l'essuie du bout de la queue. Vous vous penchez. On entend de l'eau. Des pas. Un pont. Et deux voix."
    }
  ],
  fin: "« J'ai quelque chose à vous dire, fait Céladon. — Moi aussi, dit Faïence. — Oh ! Après vous. — Non, non. Après <em>vous</em>. — Je n'en ferai rien. — J'insiste. » Et ainsi de suite, jusqu'à minuit. Pas d'autre voix. Demain n'était même pas là.",
  acquis: "Tu sais servir une table page par page : trier, sauter, prendre, compter.",
  suite: "« Après vous. » C'est donc <em>ça</em> ? Sous le chiffon de Barbotine, il y a deux promesses. Tu les retournes. Au dos de celle de Céladon : « à cuire après celle de Faïence ». Et au dos de celle de Faïence…"
};
