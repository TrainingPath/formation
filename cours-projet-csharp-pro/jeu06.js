/* Leçon 6 — « Contre vents et petites marées », épisode 6 : Mock.Of, une exception métier et son message, le decimal exact, le tarif prolongé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Défense d'éternuer",
  decor: "marees-radeau",
  decorFin: "marees-braise",
  avant: "Au Comptoir des Vents, personne n'a jamais loué Risée, la plus petite. Et depuis hier, la mer a baissé d'un cran.",
  debut: "Jeudi. Les troncs sont carrés, tous pareils, et les têtes rouges ne ronflent même pas. « Elles dorment, souffle la capitaine. Surtout, que rien ne frotte. » Ça sent la poudre. Tison s'éloigne sur la pointe des pieds, les deux pattes sur le museau. Il n'a pas respiré depuis le petit déjeuner.",
  but: "Écrire les règles du Comptoir, et les essayer sans rien allumer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Les règles vivent dans le service. Pour l'essayer, il lui faut une réserve de vents. Ouvrir les vraies bouteilles, <em>ici</em> ? Il suffit d'une fausse réserve, qui ressemble à la vraie de loin.",
      demande: "Donne au service une fausse réserve.",
      montre: ["// VentService(IVentRepository repo)", "var svc = new VentService(@);"],
      choix: [
        { t: "new IVentRepository()", non: "Une interface est une promesse. On n'habite pas dans une promesse." },
        { t: "Mock.Of<IVentRepository>()", oui: true },
        { t: "new Mock<IVentRepository>()", non: "Ça, c'est l'atelier du faussaire, pas encore le faux. Le service ne sait pas quoi en faire." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixLocation { get; set; } public int StockLocation { get; set; } }", "public class StockInsuffisantException : Exception { public StockInsuffisantException(string message) : base(message) { } }", "public interface IVentRepository { Vent Trouver(long id); }", "public class VentService { private readonly IVentRepository _repo; public VentService(IVentRepository repo) => _repo = repo; public decimal PrixLocation(Vent vent) => vent.PrixLocation; }", "// Program.cs", "@", "Console.WriteLine(svc.PrixLocation(new Vent { PrixLocation = 5m }));"], sortie: "5" },
      indices: [
        "Un outil fabrique des faux qui respectent une interface.",
        "On veut le faux lui-même, tout de suite.",
        "« Un faux <em>de</em>… », en anglais : <code>Of</code>."
      ],
      reussite: "Pas une bouteille ouverte, pas une base réveillée. L'essai a duré moins d'une milliseconde. Derrière ses pattes, Tison lève un pouce. Il commence à devenir bleu.",
      trouve: "<code>Mock.Of&lt;IVentRepository&gt;()</code> : un faux, prêt à l'emploi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pavois veut louer Zéphyr. Zéphyr est déjà loué. Il ne suffit pas de dire « erreur » : le commodore demande toujours <em>quoi</em>, et il crie. Ici, ce n'est pas l'endroit. Que le message donne le nom.",
      demande: "Écris le message : Plus de, puis le nom du vent.",
      montre: ["public void VerifierStock(Vent vent)", "{", "    if (vent.StockLocation <= 0)", "        throw new StockInsuffisantException(@);", "}"],
      reponses: ["$\"Plus de {vent.Nom}\"", "\"Plus de \" + vent.Nom"],
      faux: [
        { t: "\"Plus de {vent.Nom}\"", non: "Pavois lit : « Plus de {vent.Nom} ». Il demande qui est ce monsieur. Il manque un signe, devant les guillemets." },
        { t: "$\"Plus de vent.Nom\"", non: "Les accolades ! Sans elles, c'est du texte comme un autre." },
        { t: "vent.Nom", non: "« Zéphyr ! » Oui, et alors ? Dis-lui d'abord ce qui se passe." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixLocation { get; set; } public int StockLocation { get; set; } }", "public class StockInsuffisantException : Exception { public StockInsuffisantException(string message) : base(message) { } }", "public interface IVentRepository { Vent Trouver(long id); }", "public class VentService", "{", "    @", "}", "// Program.cs", "try { new VentService().VerifierStock(new Vent { Nom = \"Zéphyr\" }); } catch (StockInsuffisantException e) { Console.WriteLine(e.Message); }"], sortie: "Plus de Zéphyr" },
      indices: [
        "Un texte à trous : le nom vient se mettre à sa place.",
        "Le trou se marque avec des accolades : <code>{vent.Nom}</code>.",
        "Et devant le premier guillemet, un dollar."
      ],
      reussite: "Pavois a compris, et surtout, il a chuchoté. Une erreur qui porte un nom se rattrape. Une erreur anonyme, on la regarde passer. Une tête rouge a roulé, d'un quart de tour. Elle s'arrête.",
      trouve: "Une exception au nom du métier, avec un message qui dit quoi."
    },
    {
      type: "toucher", code: true,
      recit: "On peut garder un vent plus d'une semaine. Chaque jour de plus coûte cinquante centimes. Le tarif est un <code>decimal</code>. Mélange-le avec autre chose, et… disons que ça <em>frotte</em>.",
      demande: "Comment écrire cinquante centimes ?",
      montre: ["decimal supplement = 3 * @;"],
      choix: [
        { t: "0.50", non: "Sans suffixe, c'est un <code>double</code>. Le compilateur refuse de les ranger dans la même boîte. Il a bien raison." },
        { t: "0.50m", oui: true },
        { t: "0,50m", non: "En C#, la virgule sépare deux choses. Le compilateur en voit deux, et il n'en attendait qu'une." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "@", "Console.WriteLine(supplement.ToString(System.Globalization.CultureInfo.InvariantCulture));"], sortie: "1.50" },
      indices: [
        "Il faut dire, au bout du nombre, de quel genre il est.",
        "Un point, à l'anglaise. Puis une lettre.",
        "La lettre de <em>money</em>."
      ],
      reussite: "Un et demi. Tout rond, si l'on peut dire. Une goutte d'eau tombe sur la dernière tête rouge. <em>Pschhh</em>, fait-elle. Elle ne dormait donc pas tout à fait.",
      trouve: "<code>0.50m</code> : le <code>m</code> en fait un <code>decimal</code>, exact."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La règle entière, maintenant. Sept jours au plus : le tarif, tel quel. Au-delà : le tarif, et cinquante centimes par jour <em>en plus</em> des sept. Le commodore voudrait compter tous les jours. Le commodore n'a pas lu le contrat.",
      demande: "Écris ce qui vient après le « sinon ».",
      montre: ["public decimal PrixLocation(Vent vent, int nbJours = 7) =>", "    nbJours <= 7 ? vent.PrixLocation", "                 : @;"],
      reponses: ["vent.PrixLocation + (nbJours - 7) * 0.50m", "(nbJours - 7) * 0.50m + vent.PrixLocation", "vent.PrixLocation + 0.50m * (nbJours - 7)"],
      faux: [
        { t: "vent.PrixLocation + nbJours * 0.50m", non: "Les sept premiers jours sont déjà payés. On ne les fait pas payer deux fois." },
        { t: "vent.PrixLocation + nbJours - 7 * 0.50m", non: "La multiplication passe devant tout le monde. Il faut des parenthèses pour la retenir." },
        { t: "(nbJours - 7) * 0.50m", non: "Et le tarif de base ? Tu viens d'offrir une semaine de Mistral à Pavois." },
        { t: "vent.PrixLocation + (nbJours - 7) * 0.50", non: "Le suffixe ! Ça frotte." }
      ],
      preuve: { lang: "dotnet", dans: ["// Modele.cs", "public class Vent { public long Id { get; set; } public string Nom { get; set; } = \"\"; public decimal PrixLocation { get; set; } public int StockLocation { get; set; } }", "public class StockInsuffisantException : Exception { public StockInsuffisantException(string message) : base(message) { } }", "public interface IVentRepository { Vent Trouver(long id); }", "public class VentService", "{", "    @", "}", "public class Essai", "{", "    VentService svc = new(); Vent bise = new() { PrixLocation = 5m };", "    [Theory] [InlineData(3, 5.0)] [InlineData(7, 5.0)] [InlineData(8, 5.5)] [InlineData(10, 6.5)] public void Tarif(int jours, double attendu) => svc.PrixLocation(bise, jours).Should().Be((decimal)attendu);", "}", "// Program.cs", "Console.WriteLine(Essais.Couleur(typeof(Essai)));"], sortie: "vert" },
      indices: [
        "Commence par le tarif de base, puis ajoute.",
        "Les jours en trop : <code>nbJours - 7</code>, entre parenthèses.",
        "Le tout, fois cinquante centimes, avec leur suffixe."
      ],
      reussite: "Trois jours, sept, huit, dix : quatre fois juste, sans une base, sans une étincelle. On s'éloigne sur la pointe des rames. Tison respire. On l'entend respirer jusqu'à la nuit."
    }
  ],
  fin: "La capitaine rit. C'est un petit bruit rouillé, elle en est la première surprise. Il fait encore grand jour, et le soleil n'a pas bougé de la journée. Il sent l'huile. « D'habitude, dit Vigie, les soleils, ça se couche. — Pas ici. » <em>Fffff.</em>",
  acquis: "Tu sais écrire une règle, la nommer, et la vérifier en une milliseconde.",
  suite: "Vendredi, l'île la plus ronde qu'on ait vue. Quatre puits en carré, sans eau et sans fond. Un câble gros comme une maison sort de l'un, et plonge dans l'autre. « Qui l'a tendu ? » demande Tison. Bonne question."
};
