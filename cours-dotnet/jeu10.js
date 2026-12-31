/* Leçon 10 — « Le méchant ne salue pas », épisode 10 : LINQ sur la base, Where avant ToListAsync, Skip, Take, CountAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Dix-huit mille soirs",
  decor: "scene-registres",
  decorFin: "scene-filigrane",
  avant: "Chaque nuit, une main change l'épée du chevalier. Une heure plus tard, une autre la change encore. Et dans la salle, une dame revient tous les soirs. Combien de soirs, au juste ?",
  debut: "« Tous les soirs, tous les soirs, bougonne Siphon. On dit ça. » Il a raison : il faut compter. Les archives sont au sec, dans la base, et la base répond aux questions. Le roi vient dans dix soirs. Tu remontes tes manches, et tu lui en poses quatre.",
  but: "Compte ce que personne n'a jamais compté.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, les habitués. La table <code>Habitues</code> a trois lignes : « le maire », 12 soirs. « un critique », 3 soirs. « la dame du 7 », beaucoup. Tu ne gardes que ceux qui sont venus plus de dix fois.",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["var noms = await _archives.Habitues", "    .Where(h => h.Soirs > 10)", "    .OrderByDescending(h => h.Soirs)", "    .Select(h => h.Nom)", "    .ToListAsync();", "foreach (var n in noms) Console.WriteLine(n);"],
      reponses: ["la dame du 7\nle maire"],
      faux: [
        { t: "le maire\nla dame du 7", non: "<code>Descending</code> : du plus grand au plus petit. Elle d'abord." },
        { t: "la dame du 7\nle maire\nun critique", non: "Trois soirs, ce n'est pas plus de dix. Le critique a déjà fui." },
        { t: "la dame du 7", non: "Douze soirs, c'est plus de dix : le maire reste. Il dort, mais il reste." }
      ],
      preuve: { lang: "dotnet", dans: ["// Archives.cs", "public class Habitue { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int Soirs { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Habitue> Habitues => Set<Habitue>(); }", "// Program.cs", "var _archives = new Archives(); _archives.Database.EnsureCreated();", "_archives.AddRange(new Habitue { Nom = \"le maire\", Soirs = 12 }, new Habitue { Nom = \"un critique\", Soirs = 3 }, new Habitue { Nom = \"la dame du 7\", Soirs = 18239 }); _archives.SaveChanges();", "@"] },
      indices: [
        "<code>Where</code> garde, <code>OrderByDescending</code> range, <code>Select</code> ne prend que le nom.",
        "Qui a plus de dix soirs ?",
        "Le plus assidu en premier."
      ],
      reussite: "Le maire vient pour les fauteuils. Elle, on ne sait pas. « Il faut regarder ses soirs un par un », dis-tu. Tison mesure la pile de registres. Elle le dépasse. Elle dépasse aussi le lustre.",
      trouve: "Le LINQ que tu connais, sur un <code>DbSet</code> : EF Core le traduit en SQL."
    },
    {
      type: "toucher", code: true,
      recit: "Tu ne veux que ses trois premiers soirs. Trois lignes. L'une de ces façons fait monter dix-huit mille registres dans l'escalier avant de trier. Et c'est Tison qui les porte.",
      demande: "Laquelle ne fait voyager que trois lignes ?",
      montre: ["var debut = @;"],
      choix: [
        { t: "(await _archives.Soirs.ToListAsync()).Where(s => s.Place == 7).Take(3).ToList()", non: "Tout monte d'abord, on trie ensuite. Un gémissement, dans l'escalier." },
        { t: "await _archives.Soirs.Where(s => s.Place == 7).Take(3).ToListAsync()", oui: true },
        { t: "_archives.Soirs.Where(s => s.Place == 7).Take(3)", non: "La question est écrite, et elle est restée dans ta poche. Rien n'est parti." }
      ],
      preuve: { lang: "dotnet", sortie: "lignes montées : 3", dans: ["// Archives.cs", "public class Soir { public int Id { get; set; } public int Place { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Soir> Soirs => Set<Soir>(); }", "// Program.cs", "var a = new Archives(); a.Database.EnsureCreated(); a.AddRange(Enumerable.Range(1, 40).Select(i => new Soir { Place = 7 + i % 2 })); a.SaveChanges();", "var _archives = new Archives();", "@", "Console.WriteLine(\"lignes montées : \" + _archives.ChangeTracker.Entries().Count());"] },
      indices: [
        "À quel moment la question part-elle vers la base ?",
        "C'est <code>ToListAsync</code> qui la fait partir. Tout ce qui le suit se passe en mémoire.",
        "Trier et couper <em>avant</em>, matérialiser à la fin."
      ],
      reussite: "Trois feuilles descendent en planant du grenier. Tison, les bras déjà tendus pour dix-huit mille, les attrape avec une dignité admirable.",
      trouve: "<code>Where</code> et <code>Take</code> <em>avant</em> <code>ToListAsync</code> : c'est la base qui trie, et peu de lignes voyagent."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Ses soirs, page par page, dix à la fois. Tu ouvres la page trois. Les soirs sont numérotés, sans trou, à partir de 1. Pacotille parie qu'on commence au trentième. Il parie toujours, et il perd toujours.",
      demande: "Quels sont le premier et le dernier numéro affichés ?",
      montre: ["int page = 3, parPage = 10;", "var soirs = await _archives.Soirs", "    .OrderBy(s => s.Id)", "    .Skip((page - 1) * parPage)", "    .Take(parPage)", "    .ToListAsync();", "Console.WriteLine($\"{soirs.First().Id} {soirs.Last().Id}\");"],
      reponses: ["21 30"],
      faux: [
        { t: "31 40", non: "Tu as sauté trois pages. On n'en saute que deux : <code>page - 1</code>." },
        { t: "20 30", non: "On saute les vingt premiers. Le suivant est donc le vingt et unième." },
        { t: "21 31", non: "Dix lignes, pas onze." }
      ],
      preuve: { lang: "dotnet", dans: ["// Archives.cs", "public class Soir { public int Id { get; set; } public int Place { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Soir> Soirs => Set<Soir>(); }", "// Program.cs", "var _archives = new Archives(); _archives.Database.EnsureCreated(); _archives.AddRange(Enumerable.Range(1, 60).Select(i => new Soir { Place = 7 })); _archives.SaveChanges();", "@"] },
      indices: [
        "Combien de lignes saute-t-on ? Fais le calcul.",
        "On saute (3 − 1) × 10.",
        "Puis on en prend dix."
      ],
      reussite: "Pluie, pluie, neige, grève des fiacres, inondation. Et à chaque ligne : place 7, présente. Le soir de l'inondation, elle est venue en barque. C'est écrit.",
      trouve: "Page <em>n</em> : <code>OrderBy</code>, puis <code>Skip((n - 1) * taille)</code>, puis <code>Take(taille)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière question. Pas la peine de faire monter quoi que ce soit : tu ne veux qu'un nombre. Combien de soirs, en cinquante ans, la place 7 a-t-elle été occupée ? La base compte. Toute la troupe s'est rapprochée.",
      demande: "Range dans <code>fois</code> le <em>nombre</em> de <code>Soirs</code> dont la <code>Place</code> vaut 7, compté par la base (lambda : <code>s</code>).",
      montre: ["int fois = @;"],
      reponses: ["await _archives.Soirs.CountAsync(s => s.Place == 7)", "await _archives.Soirs.Where(s => s.Place == 7).CountAsync()"],
      faux: [
        { t: "await _archives.Soirs.Where(s => s.Place == 7).ToListAsync()", non: "Tu les fais tous monter ! On ne veut qu'un nombre." },
        { t: "_archives.Soirs.CountAsync(s => s.Place == 7)", non: "Il faut attendre la réponse : <code>await</code>." },
        { t: "await _archives.Soirs.CountAsync()", non: "Ça, c'est toutes les places, tous les soirs. Il manque la condition." },
        { t: "await _archives.Soirs.AnyAsync(s => s.Place == 7)", non: "« Est-elle venue, au moins une fois ? » Oui. Mais combien ?" }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "18239 soirs, sur 18239", dans: ["// Archives.cs", "public class Soir { public int Id { get; set; } public int Place { get; set; } }", "public class Archives : DbContext { protected override void OnConfiguring(DbContextOptionsBuilder o) => o.UseSqlite(\"Data Source=t.db\"); public DbSet<Soir> Soirs => Set<Soir>(); }", "// Program.cs", "var _archives = new Archives(); _archives.Database.EnsureCreated();", "_archives.Database.ExecuteSqlRaw(\"WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 18242) INSERT INTO Soirs (Place) SELECT CASE WHEN i > 18239 THEN 8 ELSE 7 END FROM n\");", "@", "Console.WriteLine($\"{fois} soirs, sur 18239\");"] },
      indices: [
        "Un verbe qui compte, et qu'on attend.",
        "La condition peut aller directement entre ses parenthèses.",
        "<code>CountAsync(s =&gt; …)</code>"
      ],
      reussite: "Dix-huit mille deux cent trente-neuf. Sur dix-huit mille deux cent trente-neuf. Personne ne dit rien. Elle n'en a pas manqué un. Pas un seul, en cinquante ans."
    }
  ],
  fin: "« On ne regarde pas mourir quelqu'un dix-huit mille fois, dit Tison. — Sauf si on le déteste », dit Siphon. « Ou le contraire », dit une voix. Tout le monde se retourne. Une dragonne, longue et pâle, était assise là, depuis le début. Personne ne l'avait vue.",
  acquis: "Tu sais interroger une base en LINQ, sans faire monter toute la table dans l'escalier.",
  suite: "« Filigrane, dit Madame Tringle, un peu gênée. Notre doublure. » Elle connaît tous les rôles. Elle n'en a jamais joué un seul. « Bonsoir », dit Filigrane. Elle sent un peu la poudre de riz."
};
