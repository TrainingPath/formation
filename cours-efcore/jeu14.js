/* Leçon 14 — « Encore mardi », épisode 14 : agrégats, GroupBy, Where avant et après, projection.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Encore mardi",
  titre: "Jamais servi",
  decor: "mardi-comptes",
  decorFin: "mardi-gilet",
  avant: "Chaque soir, Demain souffle aux deux amoureux d'attendre l'autre. Et chaque nuit, il ramasse les miettes du jour perdu, et les met en bocal.",
  debut: "Il a oublié son gilet sur une chaise. Dans le gilet, un livre de comptes : des ventes, par centaines. « 1 jour neuf, jamais servi. » « 3 jours neufs. » Des gens pressés, des écrivains en retard, un dentiste. « Il <em>vend</em> nos mardis », dit Tison. Il relit son carnet, pour vérifier qu'il est bien fâché.",
  but: "Fais parler le livre de comptes.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première page : cinq ventes, gris sur gris, d'une belle écriture. Un écrivain, 3 jours. Le dentiste, 1 jour. Un écrivain, 5 jours. La comtesse, 2 jours. Un écrivain, 4 jours.",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["Console.WriteLine(jour.Ventes.Count());", "Console.WriteLine(jour.Ventes.Sum(v => v.Jours));"],
      reponses: ["5\n15"],
      faux: [
        { t: "15\n5", non: "<code>Count</code> compte les lignes. <code>Sum</code> additionne ce qu'il y a dedans." },
        { t: "3\n15", non: "Trois clients, oui. Mais combien de lignes ?" },
        { t: "5\n5", non: "Le total des jours, pas le plus grand." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Vente { public int Id { get; set; } public string Client { get; set; } = \"\"; public int Jours { get; set; } }", "public class Laveille : DbContext { public DbSet<Vente> Ventes => Set<Vente>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new[] { (\"un écrivain\", 3), (\"le dentiste\", 1), (\"un écrivain\", 5), (\"la comtesse\", 2), (\"un écrivain\", 4) }.Select(x => new Vente { Client = x.Item1, Jours = x.Item2 })); jour.SaveChanges();", "@"] },
      indices: [
        "La première compte les ventes.",
        "La seconde fait une addition.",
        "Additionne les jours des cinq lignes."
      ],
      reussite: "Rien que sur la première page. Quinze matins où Colombine n'a pas eu huit ans. <em>Vendus.</em> Tison compte les pages. Il y en a deux cents.",
      trouve: "<code>Count</code>, <code>Sum</code>, <code>Max</code>… : c'est la base qui calcule, un seul nombre voyage."
    },
    {
      type: "toucher", code: true,
      recit: "Qui achète le plus ? Il faut empiler les ventes, client par client, puis additionner chaque pile. On veut une ligne par client, pas une ligne par vente.",
      demande: "Quelle ligne donne le total de chacun ?",
      montre: ["var totaux = jour.Ventes", "    @", "    .ToList();"],
      choix: [
        { t: ".Select(v => new { Key = v.Client, Total = v.Jours })", non: "Une ligne par vente : l'écrivain y est trois fois." },
        { t: ".GroupBy(v => v.Client).Select(g => new { g.Key, Total = g.Sum(v => v.Jours) })", oui: true },
        { t: ".GroupBy(v => v.Jours).Select(g => new { g.Key, Total = g.Count() })", non: "Tu empiles par nombre de jours. On veut une pile par client." }
      ],
      preuve: { lang: "dotnet", sortie: "la comtesse : 2\nle dentiste : 1\nun écrivain : 12", dans: ["// Laveille.cs", "public class Vente { public int Id { get; set; } public string Client { get; set; } = \"\"; public int Jours { get; set; } }", "public class Laveille : DbContext { public DbSet<Vente> Ventes => Set<Vente>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new[] { (\"un écrivain\", 3), (\"le dentiste\", 1), (\"un écrivain\", 5), (\"la comtesse\", 2), (\"un écrivain\", 4) }.Select(x => new Vente { Client = x.Item1, Jours = x.Item2 })); jour.SaveChanges();", "@", "foreach (var t in totaux.OrderBy(t => t.Key.ToString(), StringComparer.Ordinal)) Console.WriteLine($\"{t.Key} : {t.Total}\");"] },
      indices: [
        "D'abord faire des piles, ensuite les résumer.",
        "Sur quel critère empiler ? Relis la question.",
        "Une pile par client, et dans chaque pile, une addition."
      ],
      reussite: "L'écrivain : douze jours. Il n'a toujours pas fini son livre. « Moi, j'en ferais quoi, de douze jours ? » dit Tison. Il réfléchit. « Je les passerais avec quelqu'un. »",
      trouve: "<code>GroupBy</code> fait des piles : <code>g.Key</code> est le nom de la pile, <code>g.Sum(…)</code> la résume."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième page. Cette fois, il y a deux filtres, et pas au même endroit. Le premier regarde les lignes, une par une. Le second regarde les piles.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// comtesse 4, dentiste 1, comtesse 1, écrivain 3, écrivain 6", "var qui = jour.Ventes", "    .Where(v => v.Jours >= 2)", "    .GroupBy(v => v.Client)", "    .Where(g => g.Count() >= 2)", "    .Select(g => g.Key)", "    .ToList();", "foreach (var c in qui) Console.WriteLine(c);"],
      reponses: ["écrivain"],
      faux: [
        { t: "comtesse\nécrivain", non: "La comtesse a deux ventes, mais l'une n'est que d'un jour : elle est tombée au premier filtre." },
        { t: "comtesse", non: "Après le premier filtre, il ne lui reste qu'une vente." },
        { t: "dentiste", non: "Un seul jour : il est parti dès le premier filtre." }
      ],
      preuve: { lang: "dotnet", dans: ["// Laveille.cs", "public class Vente { public int Id { get; set; } public string Client { get; set; } = \"\"; public int Jours { get; set; } }", "public class Laveille : DbContext { public DbSet<Vente> Ventes => Set<Vente>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new[] { (\"comtesse\", 4), (\"dentiste\", 1), (\"comtesse\", 1), (\"écrivain\", 3), (\"écrivain\", 6) }.Select(x => new Vente { Client = x.Item1, Jours = x.Item2 })); jour.SaveChanges();", "@"] },
      indices: [
        "Commence par rayer les ventes d'un seul jour.",
        "Empile ce qui reste. Combien de ventes dans chaque pile ?",
        "On ne garde que les piles d'au moins deux ventes."
      ],
      reussite: "Encore lui. « Avant les piles, on trie les lignes ; après, on trie les piles », résumes-tu. Tison le note. Puis il tourne la page, et il ne dit plus rien.",
      trouve: "<code>Where</code> avant <code>GroupBy</code> filtre les lignes ; après, il filtre les groupes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière page. Le grand total, client par client, depuis le début. Tu veux tout voir : qui a acheté combien de mardis. Et, tout en bas, il y a quelqu'un que tu n'attendais pas.",
      demande: "Groupe par <code>Client</code> (lambda <code>v</code>), puis projette (lambda <code>g</code>) un objet anonyme : <code>Client</code>, et <code>Total</code>, la somme des <code>Jours</code>.",
      montre: ["var comptes = jour.Ventes", "    @", "    .OrderByDescending(x => x.Total)", "    .ToList();"],
      reponses: [".GroupBy(v => v.Client).Select(g => new { Client = g.Key, Total = g.Sum(v => v.Jours) })", ".GroupBy(v => v.Client).Select(g => new { Client = g.Key, Total = g.Sum(x => x.Jours) })"],
      faux: [
        { t: ".GroupBy(v => v.Client).Select(g => new { Client = g.Key, Total = g.Count() })", non: "Ça, c'est le nombre de ventes. On veut le nombre de <em>jours</em>." },
        { t: ".GroupBy(v => v.Client).Select(g => new { g.Key, Total = g.Sum(v => v.Jours) })", non: "La première case s'appellerait <code>Key</code>. On la veut sous son vrai nom : <code>Client</code>." },
        { t: ".Select(g => new { Client = g.Key, Total = g.Sum(v => v.Jours) })", non: "Sans piles, il n'y a pas de <code>Key</code>. Empile d'abord." },
        { t: ".GroupBy(v => v.Client).Select(g => new { Client = g.Client, Total = g.Sum(v => v.Jours) })", non: "Une pile n'a pas de client : elle a une clé. C'est elle qui porte le nom." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "un écrivain en retard : 1204\nla comtesse de Plus-Tard : 860\nle dentiste : 311\nmoi : 0", dans: ["// Laveille.cs", "public class Vente { public int Id { get; set; } public string Client { get; set; } = \"\"; public int Jours { get; set; } }", "public class Laveille : DbContext { public DbSet<Vente> Ventes => Set<Vente>(); protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); }", "// Program.cs", "using var jour = new Laveille(); jour.Database.EnsureCreated(); jour.AddRange(new[] { (\"moi\", 0), (\"le dentiste\", 311), (\"un écrivain en retard\", 1000), (\"la comtesse de Plus-Tard\", 860), (\"un écrivain en retard\", 204) }.Select(x => new Vente { Client = x.Item1, Jours = x.Item2 })); jour.SaveChanges();", "@", "foreach (var c in comptes) Console.WriteLine($\"{c.Client} : {c.Total}\");"] },
      indices: [
        "Deux gestes : empiler, puis résumer.",
        "Le nom de la pile s'obtient avec <code>g.Key</code>.",
        "Dans l'objet anonyme, on choisit le nom de chaque case : <code>Nom = valeur</code>."
      ],
      reussite: "Deux mille trois cent soixante-quinze jours vendus. Et, tout en bas, d'une encre plus pâle : « moi : 0 ». Il n'en a jamais gardé un seul. Tison fronce le museau. « C'est bizarre, pour un voleur. »"
    }
  ],
  fin: "« Vous lisez bien », dit Demain, dans ton dos. Il reprend son gilet, sans hâte. « Le temps, tout le monde le perd. Moi, je le ramasse. Vous êtes la seule personne, à part moi, à vous souvenir d'hier. C'est gênant. Une petite signature, au tableau ? »",
  acquis: "Tu sais faire compter la base : totaux, groupes, et le bon filtre au bon endroit.",
  suite: "Tu as dit non. Il a soulevé son chapeau. « À demain, alors », a-t-il dit, comme tout le monde le lui dit. Cette nuit, quelqu'un est entré dans l'atelier. Il a donné un nom que personne n'a jamais porté. Il y avait une apostrophe dedans."
};
