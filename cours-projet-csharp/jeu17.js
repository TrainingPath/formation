/* Leçon 17 — « L'habit fait le dragon », épisode 17 : [InlineData], new Mock<I…>(), ReturnsAsync, Assert.ThrowsAsync.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'habit fait le dragon",
  titre: "Des doublures",
  decor: "habit-dragon",
  decorFin: "habit-miroir",
  avant: "Dimanche, à minuit, les coutures d'Écarlate lâcheront devant toute la ville. Le comte attend cela. Ourlet propose une forêt.",
  debut: "Mercredi. Tison s'est déguisé en dragon. « Enfin moi ! » On le regarde, la tête penchée. « Pas très ressemblant », dit Faufil. Voici la forêt : cinq cents dragons de carton, et au milieu, une vraie, sans costume. À onze heures, elle reloue le sien, et minuit peut sonner. Mais un plan, ça s'essaie. Sans rien casser.",
  but: "Essayer les règles une par une, sans toucher à la Penderie.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première règle : s'il en reste au moins un au cintre, on peut le louer. Ourlet a écrit trois cas, et la machine les essaie. Elle vire au rouge. C'est l'un des trois cas qui se trompe, pas la règle.",
      demande: "Touche le cas qui se trompe.",
      montre: ["[Theory]", "[InlineData(0, false)]", "[InlineData(1, false)]", "[InlineData(5, true)]", "public void EstLouable_DependDuStock(int stock, bool attendu) =>", "    Assert.Equal(attendu,", "        new Costume { StockLocation = stock }.EstLouable);"],
      choix: [
        { t: "[InlineData(0, false)]", non: "Aucun au cintre, donc non. C'est juste, et c'est triste." },
        { t: "[InlineData(1, false)]", oui: true },
        { t: "[InlineData(5, true)]", non: "Cinq au cintre, donc oui. Il y a même le choix." }
      ],
      preuve: { lang: "dotnet", corrige: "[InlineData(1, true)]", dans: ["// Regles.cs", "public class Costume { public int StockLocation { get; set; } public bool EstLouable => StockLocation > 0; }", "public class CostumeTests {", "@", "}", "// console", "Console.WriteLine(Essais.Couleur(typeof(CostumeTests)));"], sortie: "vert" },
      indices: [
        "Lis chaque ligne : « avec tant de costumes, peut-on louer ? ».",
        "« Au moins un. » Et quand il y en a exactement un ?",
        "Zéro, non. Un, … Cinq, oui."
      ],
      reussite: "Un seul, cela suffit. Écarlate en sait quelque chose : « Quelqu'un » n'a jamais existé qu'en un exemplaire. Ourlet corrige. La machine passe au vert.",
      trouve: "<code>[Theory]</code> : la même règle, essayée sur plusieurs cas."
    },
    {
      type: "toucher", code: true,
      recit: "Pour la suite, il faudrait ouvrir la Penderie. Elle est lente, elle grince, et l'on dérangerait tout. Alors on prend une <em>doublure</em> : elle a l'air de l'armoire, elle répond comme l'armoire, et il n'y a rien derrière.",
      demande: "Comment coud-on une doublure ?",
      montre: ["var armoire = @;", "var ourlet = new LocationService(armoire.Object);"],
      choix: [
        { t: "new CostumeRepository()", non: "C'est la vraie ! On l'entend grincer d'ici." },
        { t: "new ICostumeRepository()", non: "Une interface est un patron de papier. On ne l'enfile pas." },
        { t: "new Mock<ICostumeRepository>()", oui: true }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int StockLocation { get; set; } public int StockVente { get; set; } }", "public class StockInsuffisantException(string m) : Exception(m);", "public interface ICostumeRepository { Task<Costume?> TrouverAsync(int id); }", "public class CostumeRepository : ICostumeRepository { public Task<Costume?> TrouverAsync(int id) => throw new Exception(\"la vraie armoire grince\"); }", "public class LocationService(ICostumeRepository armoire) { public async Task<string> LouerAsync(string client, int id) { var c = await armoire.TrouverAsync(id) ?? throw new KeyNotFoundException(\"Costume introuvable\"); if (c.StockLocation <= 0) throw new StockInsuffisantException(\"Plus au cintre\"); c.StockLocation--; return \"loué\"; } }", "// console", "@", "Console.WriteLine(armoire.Object is ICostumeRepository and not CostumeRepository ? \"une doublure\" : \"la vraie\");"], sortie: "une doublure" },
      indices: [
        "Une doublure imite ce que dit l'<em>interface</em>.",
        "L'outil s'appelle Moq. Sa doublure, <em>Mock</em>.",
        "<code>new Mock&lt;…&gt;()</code>, avec le nom qui commence par I."
      ],
      reussite: "Une armoire plate, légère, qui ne grince pas. Faufil s'y cogne deux fois avant de comprendre. « Elle est très bien », dit-il, un peu vexé.",
      trouve: "<code>new Mock&lt;IX&gt;()</code> : une fausse dépendance, qui obéit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si, à onze heures, le costume n'est plus là ? Il faut voir ce qui arrive. On n'attend pas dimanche : une doublure répond ce qu'on lui dit de répondre.",
      demande: "Fais-lui répondre un costume 312 dont le stock de location est vide.",
      montre: ["armoire.Setup(a => a.TrouverAsync(312))", "    .ReturnsAsync(new Costume { Id = 312, @ });"],
      reponses: ["StockLocation = 0"],
      faux: [
        { t: "StockLocation = 1", non: "Il en reste un : tout va bien, et l'on n'apprend rien. Imagine le pire." },
        { t: "StockLocation == 0", non: "Deux signes égal : tu poses la question. Ici, on remplit la fiche." },
        { t: "Stock = 0", non: "Lequel ? Il y en a deux, et ils ne se mélangent pas." }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int StockLocation { get; set; } public int StockVente { get; set; } }", "public class StockInsuffisantException(string m) : Exception(m);", "public interface ICostumeRepository { Task<Costume?> TrouverAsync(int id); }", "public class CostumeRepository : ICostumeRepository { public Task<Costume?> TrouverAsync(int id) => throw new Exception(\"la vraie armoire grince\"); }", "public class LocationService(ICostumeRepository armoire) { public async Task<string> LouerAsync(string client, int id) { var c = await armoire.TrouverAsync(id) ?? throw new KeyNotFoundException(\"Costume introuvable\"); if (c.StockLocation <= 0) throw new StockInsuffisantException(\"Plus au cintre\"); c.StockLocation--; return \"loué\"; } }", "// console", "var armoire = new Mock<ICostumeRepository>();", "@", "try { await new LocationService(armoire.Object).LouerAsync(\"x\", 312); Console.WriteLine(\"loué\"); } catch (StockInsuffisantException) { Console.WriteLine(\"refusé\"); }"], sortie: "refusé" },
      indices: [
        "On fabrique une fiche : une propriété, <code>=</code>, une valeur.",
        "Le stock de <em>location</em>, celui de la classe.",
        "Vide : zéro."
      ],
      reussite: "La doublure prend l'air désolé, et répond : zéro. Elle joue très bien. Écarlate, qui regarde, a cessé de boire son thé.",
      trouve: "<code>Setup(…).ReturnsAsync(…)</code> : on lui souffle sa réplique."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Zéro au cintre : Ourlet doit <em>refuser</em>. Un refus, ici, c'est une réussite. Il faut donc un essai qui soit content quand l'alarme sonne, et seulement si c'est la bonne alarme.",
      demande: "Vérifie que <code>StockInsuffisantException</code> est bien lancée.",
      montre: ["await @(", "    () => ourlet.LouerAsync(\"ecarlate@maison.cf\", 312));"],
      reponses: ["Assert.ThrowsAsync<StockInsuffisantException>"],
      faux: [
        { t: "Assert.ThrowsAsync<KeyNotFoundException>", non: "Une autre alarme : « introuvable ». Le costume existe, il n'est plus au cintre." },
        { t: "Assert.Throws<StockInsuffisantException>", non: "Louer prend du temps, et celui-là n'attend pas. Il a un frère, en <code>Async</code>." },
        { t: "Assert.Equal<StockInsuffisantException>", non: "Comparer deux alarmes ? On veut l'entendre sonner." },
        { t: "ThrowsAsync<StockInsuffisantException>", non: "Qui vérifie ? Le mot du début est toujours le même." }
      ],
      preuve: { lang: "dotnet", dans: ["// Maison.cs", "public class Costume { public int Id { get; set; } public string Nom { get; set; } = \"\"; public int StockLocation { get; set; } public int StockVente { get; set; } }", "public class StockInsuffisantException(string m) : Exception(m);", "public interface ICostumeRepository { Task<Costume?> TrouverAsync(int id); }", "public class CostumeRepository : ICostumeRepository { public Task<Costume?> TrouverAsync(int id) => throw new Exception(\"la vraie armoire grince\"); }", "public class LocationService(ICostumeRepository armoire) { public async Task<string> LouerAsync(string client, int id) { var c = await armoire.TrouverAsync(id) ?? throw new KeyNotFoundException(\"Costume introuvable\"); if (c.StockLocation <= 0) throw new StockInsuffisantException(\"Plus au cintre\"); c.StockLocation--; return \"loué\"; } }", "// Essai.cs", "public class LocationTests { public static int Stock; [Fact] public async Task Louer_StockNul_Refuse() { var armoire = new Mock<ICostumeRepository>(); armoire.Setup(a => a.TrouverAsync(312)).ReturnsAsync(new Costume { Id = 312, StockLocation = Stock }); var ourlet = new LocationService(armoire.Object);", "@", "} }", "// console", "foreach (int reste in new[] { 0, 1 }) { LocationTests.Stock = reste; Console.WriteLine($\"il en reste {reste} : {Essais.Couleur(typeof(LocationTests))}\"); }"], sortie: "il en reste 0 : vert\nil en reste 1 : rouge" },
      indices: [
        "Tous les essais commencent par le même mot : « affirme ».",
        "« Lance », en anglais, avec un <em>s</em>, et <code>Async</code> au bout.",
        "<code>Assert.Throws…&lt;…&gt;</code>"
      ],
      reussite: "Vert. Ourlet refuse, exactement comme il faut. C'est la règle, elle est juste, et pour la première fois, personne ici ne la trouve très gentille."
    }
  ],
  fin: "« Mais qui donc voudrait être <em>quelqu'un</em> ? » dit Tison. Personne, on est d'accord. Alors Écarlate s'essaie, elle-même, devant le grand miroir. Douze ans qu'elle ne s'était pas vue. Elle tourne d'un côté, de l'autre. « Ça se porte encore ? » demande-t-elle. Tison a une poussière dans l'œil. Dans les deux, en fait.",
  acquis: "Tu sais essayer une règle toute seule, avec une fausse dépendance.",
  suite: "Chaque pièce du plan marche. Une par une, posées sur un coussin. « Et toutes ensemble ? » demande Faufil. Demain, on répète pour de bon, de la porte jusqu'à l'armoire. Il faudra un gâteau. Tison lève la patte."
};
