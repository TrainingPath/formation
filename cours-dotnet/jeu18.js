/* Leçon 18 — « Le méchant ne salue pas », épisode 18 : Razor Pages, échappement, OnPost, Post/Redirect/Get.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Au crayon",
  decor: "scene-livre",
  decorFin: "scene-crayon",
  avant: "À cinq ans, Placide Siphon a vu un dragon mort se relever, et il a couru. Il court encore. C'est lui qui pose la vraie épée : pour la « trouver », et fermer le théâtre.",
  debut: "Le roi vient dans trois soirs. Madame Tringle veut un livre d'or : une vraie page, avec un titre et des mots gentils, « pas tes accolades, là ». Le guichet parle aux machines. Pour les gens, il faut du HTML. « Et qu'on puisse écrire dedans. » Tison a déjà écrit dedans. Au feutre.",
  but: "Fabrique une page où les gens peuvent écrire sans la casser.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La page a deux moitiés : du HTML, et le code qui lui donne ses mots. Un <code>@</code>, et l'on passe de l'une à l'autre. Dans <code>Model.Mots</code>, il y a la liste des messages. Il faut en faire des puces.",
      demande: "Une boucle Razor, qui met chaque mot <code>m</code> de <code>Model.Mots</code> dans un <code>&lt;li&gt;</code>.",
      montre: ["@page", "@model LivreModel", "<h1>Le livre d'or</h1>", "<ul>", "@", "</ul>"],
      reponses: ["@foreach (var m in Model.Mots)\n{\n    <li>@m</li>\n}", "@foreach (string m in Model.Mots)\n{\n    <li>@m</li>\n}"],
      faux: [
        { t: "@foreach (var m in Model.Mots)\n{\n    <li>m</li>\n}", non: "La page affiche la lettre « m », trois fois. Sans <code>@</code>, c'est du texte." },
        { t: "foreach (var m in Model.Mots)\n{\n    <li>@Model.Mots.Count</li>\n}", non: "Sans <code>@</code> devant <code>foreach</code>, Razor croit que tu écris une phrase, et la page l'affiche." },
        { t: "@foreach (var m in Mots)\n{\n    <li>@m</li>\n}", non: "La page ne connaît que son modèle : <code>Model.Mots</code>." },
        { t: "<li>@Model.Mots</li>", non: "Toute la liste d'un coup ? La page affiche le nom de son type. Ce n'est pas très gentil." }
      ],
      preuve: { lang: "razor", page: true, sortie: "<h1>Le livre d'or</h1>\n<ul>\n    <li>Bravo.</li>\n    <li>Le lustre brille.</li>\n    <li>Tison</li>\n</ul>", dans: ["// Pages/Livre.cshtml", "@", "// Pages/Livre.cshtml.cs", "public class LivreModel : PageModel { public List<string> Mots => new() { \"Bravo.\", \"Le lustre brille.\", \"Tison\" }; public void OnGet() { } }", "// console", "Visiter(\"GET /Livre\");"] },
      indices: [
        "En C#, une boucle sur une liste : <code>foreach</code>.",
        "Devant le premier mot de code, un <code>@</code>.",
        "Et devant la valeur, dans le <code>&lt;li&gt;</code>, encore un."
      ],
      reussite: "Trois mots. « Bravo », du maire, sans doute réveillé par les applaudissements. « Le lustre brille », de Pacotille. Et « Tison », de Tison, qui estime que cela suffit.",
      trouve: "<code>@</code> passe du HTML au C# : <code>@foreach</code> pour une boucle, <code>@m</code> pour une valeur."
    },
    {
      type: "toucher", code: true,
      recit: "Dans la nuit, quelqu'un a laissé un drôle de mot. Avec des balises dedans : <code>&lt;h1&gt;RELÂCHE&lt;/h1&gt;</code>. Si la page l'avale tel quel, elle annoncera elle-même, en énorme, qu'on ne joue pas.",
      demande: "Quelle ligne montre ce mot sans lui obéir ?",
      montre: ["@page", "@model LivreModel", "<ul>", "@foreach (var m in Model.Mots)", "{", "    @", "}", "</ul>"],
      choix: [
        { t: "<li>@Html.Raw(m)</li>", non: "<em>Raw</em>, c'est « cru ». Le titre s'affiche en géant, et les gens repartent." },
        { t: "<li>@m</li>", oui: true },
        { t: "<li><b>@m</b></li>", non: "En gras ? C'est lui faire beaucoup d'honneur." }
      ],
      preuve: { lang: "razor", page: true, sortie: "<ul>\n    <li>Bravo.</li>\n    <li>&lt;h1&gt;REL&#xC2;CHE&lt;/h1&gt;</li>\n</ul>", dans: ["// Pages/Livre.cshtml", "@", "// Pages/Livre.cshtml.cs", "public class LivreModel : PageModel { public List<string> Mots => new() { \"Bravo.\", \"<h1>RELÂCHE</h1>\" }; public void OnGet() { } }", "// console", "Visiter(\"GET /Livre\");"] },
      indices: [
        "Razor se méfie tout seul : il désarme les balises qu'on lui donne.",
        "Une seule de ces lignes lui demande de ne <em>pas</em> se méfier.",
        "La plus simple est la bonne."
      ],
      reussite: "Le mot s'affiche, avec ses balises, tout penaud, comme un cambrioleur coincé dans une vitrine. Tison le montre du doigt à tout le monde.",
      trouve: "<code>@m</code> désarme les balises. <code>Html.Raw</code> les laisse agir : jamais sur ce qu'un visiteur a écrit."
    },
    {
      type: "toucher", code: true,
      recit: "On peut écrire, maintenant. Galéjade envoie : « Le chevalier est sublime. » La page se réaffiche. Il actualise, pour se relire. Et encore. À la fin du jour, le chevalier est sublime quarante fois.",
      demande: "Par quoi finir, pour qu'actualiser ne renvoie pas le mot ?",
      montre: ["public IActionResult OnPost()", "{", "    if (!ModelState.IsValid) return Page();", "    _livre.Add(Mot);", "    return @;", "}"],
      choix: [
        { t: "Page()", non: "La page s'affiche en réponse à l'envoi. Actualiser, c'est renvoyer. Sublime, sublime, sublime." },
        { t: "RedirectToPage()", oui: true },
        { t: "Content(\"Merci !\")", non: "Poli. Mais actualiser, c'est toujours renvoyer. Et le livre a disparu." }
      ],
      preuve: { lang: "dotnet", sortie: "mots dans le livre : 1", dans: ["// Pages/Livre.cshtml", "@page", "@model LivreModel", "<form method=\"post\"><input asp-for=\"Mot\" /></form>", "// Pages/Livre.cshtml.cs", "public class LivreModel : PageModel", "{", "    public static readonly List<string> _livre = new();", "    [BindProperty, Required] public string Mot { get; set; } = \"\";", "    public void OnGet() { }", "@", "}", "// console", "Frapper(\"GET /Livre\", \"POST /Livre Mot=Sublime\", \"ACTUALISER\");", "Console.WriteLine(\"mots dans le livre : \" + LivreModel._livre.Count);"] },
      indices: [
        "Actualiser refait la <em>dernière</em> demande. Laquelle veut-on que ce soit ?",
        "Il faut envoyer le navigateur relire la page, avec un GET.",
        "Une redirection."
      ],
      reussite: "Une fois. Le chevalier est sublime <em>une</em> fois. Il trouve cela mesquin. « On retiendra l'essentiel », dit Madame Tringle, sans préciser lequel.",
      trouve: "Après un POST réussi, on <em>redirige</em> : <code>RedirectToPage()</code>. Actualiser refait alors un simple GET."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque la toute première chose : la case où l'on écrit. Une propriété, que le formulaire remplit tout seul. Obligatoire, et de trois lettres au moins : le nuage a envoyé « … » onze fois.",
      demande: "Avant <code>Mot</code>, deux étiquettes, sur deux lignes : liée au formulaire ; puis obligatoire, 3 à 200 caractères.",
      montre: ["public class LivreModel : PageModel", "{", "    @", "    public string Mot { get; set; } = \"\";", "    public IActionResult OnPost()", "    {", "        if (!ModelState.IsValid) return Page();", "        Livre.Mots.Add(Mot);", "        return RedirectToPage();", "    }", "}"],
      reponses: ["[BindProperty]\n[Required, StringLength(200, MinimumLength = 3)]", "[BindProperty]\n[Required]\n[StringLength(200, MinimumLength = 3)]", "[BindProperty, Required, StringLength(200, MinimumLength = 3)]"],
      faux: [
        { t: "[Required, StringLength(200, MinimumLength = 3)]", non: "La règle est là, et la case reste vide : rien ne la relie au formulaire." },
        { t: "[BindProperty]", non: "Reliée. Et le nuage t'envoie des points de suspension toute la nuit." },
        { t: "[FromRoute]\n[Required, StringLength(200, MinimumLength = 3)]", non: "Depuis l'adresse ? Le mot arrive par le formulaire. On <em>lie</em> la propriété." },
        { t: "[BindProperty]\n[Required, Range(3, 200)]", non: "<code>Range</code>, c'est pour les nombres. Un mot a une <em>longueur</em>." }
      ],
      preuve: { lang: "dotnet", affiche: true, sortie: "« … » : refusé\n« Il est fatigué, votre dragon. » : noté", dans: ["// Pages/Livre.cshtml", "@page", "@model LivreModel", "<form method=\"post\"><input asp-for=\"Mot\" /></form>", "// Pages/Livre.cshtml.cs", "@", "public static class Livre { public static readonly List<string> Mots = new(); }", "// console", "Frapper(\"GET /Livre\");", "foreach (string mot in new[] { \"…\", \"Il est fatigué, votre dragon.\" }) { int n = Livre.Mots.Count; Frapper(\"POST /Livre Mot=\" + Uri.EscapeDataString(mot)); Console.WriteLine($\"« {mot} » : \" + (Livre.Mots.Count > n ? \"noté\" : \"refusé\")); }"] },
      indices: [
        "« Lier la propriété » : <code>BindProperty</code>.",
        "Les règles sont celles de l'épisode 12.",
        "Le maximum d'abord, puis <code>MinimumLength = …</code>"
      ],
      reussite: "La page est prête. Le soir même, un mot arrive. Tu en lis le début, et tu cours chercher le papier du premier soir, celui de la régie. Tu poses les deux côte à côte."
    }
  ],
  fin: "« Il est fatigué, votre dragon. Chaque soir, le rideau tombe, et je rentre sans savoir s'il s'est relevé. Alors je reviens voir. <em>Place 7.</em> » C'est la même main. Celle qui tremble. « Un soir, il ne se relèvera pas » : ce n'était pas une menace.",
  acquis: "Tu sais fabriquer une page, la protéger de ce qu'on y écrit, et recevoir un formulaire proprement.",
  suite: "C'était une inquiétude. « Mais il se relève toujours ! » dit Tison. Oui. Derrière le rideau. « Le méchant ne salue pas. » Alors, dans la salle, en cinquante ans, personne ne l'a jamais vu debout. Et elle a applaudi un mort dix-huit mille fois, sans savoir."
};
