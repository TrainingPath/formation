/* Leçon 12 — « Le méchant ne salue pas », épisode 12 : DataAnnotations, validation automatique, DTO.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "La fiche de sécurité",
  decor: "scene-fiche",
  decorFin: "scene-corde",
  avant: "La dame du 7, « É. S. », paie chaque soir la place 8 pour un certain « P. S. », qui n'est jamais venu. Siphon, le pompier, exige soudain une fiche de sécurité pour chaque accessoire.",
  debut: "Le guichet des fiches ouvre à neuf heures. À neuf heures cinq, il a reçu : une fiche vide, une fiche signée « moi », et une fiche pour un nuage, tranchant : 9. « On ne fait jamais confiance à ce qui arrive », dit Siphon. Il a raison. C'est agaçant, un pompier qui a raison.",
  but: "Fais refuser par le guichet ce qui ne tient pas debout.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le tranchant, d'abord. Zéro : une plume. Un : du carton. Deux : un biscuit. Au-delà, on se coupe, et le pompier ferme. La règle se colle sur la propriété, comme une étiquette sur un bocal.",
      demande: "Quelle étiquette refuse tout ce qui dépasse 2 ?",
      montre: ["public class FicheDto", "{", "    public string Nom { get; set; } = \"\";", "    @", "    public int Tranchant { get; set; }", "}"],
      choix: [
        { t: "[Required]", non: "« Il en faut un. » Neuf, c'est un tranchant. Il est même excellent." },
        { t: "[StringLength(2)]", non: "Celle-là mesure les textes. Un nombre n'a pas de longueur : le guichet s'emmêle." },
        { t: "[Range(0, 2)]", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "200\n400", dans: ["// Fiches.cs", "@", "[ApiController, Route(\"api/fiches\")]", "public class FichesController : ControllerBase { [HttpPost] public IActionResult Deposer(FicheDto dto) => Ok(); }", "// console", "foreach (int t in new[] { 1, 9 }) Console.WriteLine(Texte(\"POST /api/fiches {\\\"nom\\\":\\\"nuage\\\",\\\"tranchant\\\":\" + t + \"}\") is var r && r.StartsWith(\"400\") ? \"400\" : r == \"\" ? \"200\" : r);"] },
      indices: [
        "C'est une valeur, entre un plus petit et un plus grand.",
        "En anglais : « étendue ».",
        "Deux nombres entre parenthèses."
      ],
      reussite: "Le nuage revient, vexé. Tranchant déclaré : 9. Il voulait se rendre intéressant. Pacotille lui remplit une nouvelle fiche, en lui tapotant la joue.",
      trouve: "<code>[Range(0, 2)]</code> borne un nombre ; <code>[Required]</code> exige ; <code>[StringLength]</code> mesure un texte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque étiquette peut porter son petit mot. Et tu n'as rien à écrire dans la méthode : <code>[ApiController]</code> vérifie tout seul, <em>avant</em> d'appeler ton code. Galéjade dépose sa fiche. Il a rempli la première case seulement en partie.",
      demande: "Que lui répond le guichet ? Le code, puis les messages, dans l'ordre.",
      montre: ["public class FicheDto", "{", "    [Required(ErrorMessage = \"Un nom.\")]", "    [StringLength(40, MinimumLength = 3, ErrorMessage = \"Trop court.\")]", "    public string Nom { get; set; } = \"\";", "    [Range(0, 2, ErrorMessage = \"Trop pointu.\")]", "    public int Tranchant { get; set; }", "}", "// reçu : { \"nom\": \"Ép\", \"tranchant\": 1 }"],
      reponses: ["400 Trop court."],
      faux: [
        { t: "400 Un nom.", non: "Il y en a un. Deux lettres, mais il y en a un." },
        { t: "400 Trop court. Trop pointu.", non: "Un tranchant de 1, c'est du carton : ça passe." },
        { t: "200", non: "Compte les lettres de <code>Ép</code>. Il en faut au moins trois." }
      ],
      preuve: { lang: "dotnet", dans: ["// Fiches.cs", "@", "[ApiController, Route(\"api/fiches\")]", "public class FichesController : ControllerBase { [HttpPost] public IActionResult Deposer(FicheDto dto) => Ok(); }", "// console", "string r = Texte(\"POST /api/fiches {\\\"nom\\\":\\\"Ép\\\",\\\"tranchant\\\":1}\");", "Console.WriteLine((r + \" \").Split(' ')[0] + \" \" + string.Join(\" \", JsonDocument.Parse(r[4..]).RootElement.EnumerateObject().SelectMany(p => p.Value.EnumerateArray()).Select(x => x.GetString())));"] },
      indices: [
        "Un code qui commence par 4 : la faute vient de ce qu'on a reçu.",
        "Prends les étiquettes une par une. Laquelle est violée ?",
        "Recopie son message, point compris."
      ],
      reussite: "« Trop court ? s'indigne Galéjade. C'est l'épée qui est courte ! » Il ajoute un « ée » à contrecœur. La fiche passe. Siphon tamponne, sans joie.",
      trouve: "<code>[ApiController]</code> valide tout seul : si une règle est violée, 400, et ton code n'est pas appelé."
    },
    {
      type: "toucher", code: true,
      recit: "À midi, une fiche arrive déjà… <em>vérifiée</em>. Personne ne l'a vérifiée. Le déposant l'a simplement écrit lui-même, dans le JSON : <code>\"verifiee\": true</code>. Et le guichet l'a cru.",
      demande: "Touche la ligne qui n'a rien à faire dans ce qu'on reçoit.",
      montre: ["public class FicheDto", "{", "    [Required] public string Nom { get; set; } = \"\";", "    [Range(0, 2)] public int Tranchant { get; set; }", "    public bool Verifiee { get; set; }", "}"],
      choix: [
        { t: "[Required] public string Nom { get; set; } = \"\";", non: "Le nom, c'est bien au déposant de le dire." },
        { t: "[Range(0, 2)] public int Tranchant { get; set; }", non: "Il le déclare, et l'étiquette le borne. C'est son rôle." },
        { t: "public bool Verifiee { get; set; }", oui: true }
      ],
      preuve: { lang: "dotnet", corrige: "// Verifiee : c'est le serveur qui décide", sortie: "vérifiée : False", dans: ["// Fiches.cs", "@", "public class Fiche { public string Nom { get; set; } = \"\"; public bool Verifiee { get; set; } }", "[ApiController, Route(\"api/fiches\")]", "public class FichesController : ControllerBase { [HttpPost] public string Deposer(FicheDto dto) => \"vérifiée : \" + (dto.GetType().GetProperty(\"Verifiee\")?.GetValue(dto) ?? false); }", "// console", "Lire(\"POST /api/fiches {\\\"nom\\\":\\\"épée\\\",\\\"tranchant\\\":1,\\\"verifiee\\\":true}\");"] },
      indices: [
        "Qui a le droit de dire qu'une fiche est vérifiée ?",
        "Tout ce qui est dans cette classe peut être rempli par n'importe qui.",
        "Ce que le serveur décide n'y a pas sa place."
      ],
      reussite: "Un <em>DTO</em>, c'est le formulaire qu'on tend au visiteur. On n'y imprime pas la case « approuvé par le chef ». Siphon regarde la fiche fautive. L'accessoire déclaré : « épée ».",
      trouve: "Un DTO ne contient que ce que le client a le droit d'envoyer. Le reste, le serveur le décide."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le formulaire définitif. Pour le nom, plus de discussion : il est obligatoire, trois lettres au moins, quarante au plus. Le nuage avait écrit un poème.",
      demande: "Les étiquettes de <code>Nom</code>, sur deux lignes : d'abord obligatoire, puis entre 3 et 40 caractères.",
      montre: ["public class FicheDto", "{", "    @", "    public string Nom { get; set; } = \"\";", "}"],
      reponses: ["[Required]\n[StringLength(40, MinimumLength = 3)]", "[Required, StringLength(40, MinimumLength = 3)]", "[Required]\n[MinLength(3)]\n[MaxLength(40)]"],
      faux: [
        { t: "[Required]\n[StringLength(3, 40)]", non: "Pas comme <code>Range</code> : le plus grand d'abord, puis <code>MinimumLength = 3</code>." },
        { t: "[Required]\n[Range(3, 40)]", non: "<code>Range</code> compare des nombres. Ici, on mesure un texte." },
        { t: "[Required]", non: "Obligatoire, oui. Mais « É. » passe, et le poème aussi. Il manque la longueur." },
        { t: "[Required]\n[StringLength(40)]", non: "« É. » passerait. Il manque la longueur minimale." }
      ],
      preuve: { lang: "dotnet", sortie: "épée 200\nÉ. 400\n(rien) 400\npoème 400", dans: ["// Fiches.cs", "@", "[ApiController, Route(\"api/fiches\")]", "public class FichesController : ControllerBase { [HttpPost] public IActionResult Deposer(FicheDto dto) => Ok(); }", "// console", "foreach (var (n, j) in new[] { (\"épée\", \"{\\\"nom\\\":\\\"épée\\\"}\"), (\"É.\", \"{\\\"nom\\\":\\\"É.\\\"}\"), (\"(rien)\", \"{\\\"nom\\\":null}\"), (\"poème\", \"{\\\"nom\\\":\\\"\" + new string('o', 60) + \"\\\"}\") }) { string r = Texte(\"POST /api/fiches \" + j); Console.WriteLine(n + \" \" + (r.StartsWith(\"400\") ? \"400\" : r == \"\" ? \"200\" : r)); }"] },
      indices: [
        "« Obligatoire », en anglais, entre crochets.",
        "La longueur d'un texte : <code>StringLength</code>, le maximum d'abord.",
        "Le minimum se nomme : <code>MinimumLength = 3</code>."
      ],
      reussite: "La fiche de l'épée est parfaite. Nom : épée. Tranchant : 1. Vérifiée par Pacotille en personne, à seize heures. Le guichet dit oui. Tout le monde dit oui. Le rideau se lève."
    }
  ],
  fin: "Acte trois. Galéjade fait un moulinet, frôle un cordage. Le cordage tombe, tranché net. Un mur entier descend en sifflant, et s'arrête à un doigt de la queue du dragon. Silence. « La fiche était juste, murmure Pacotille. C'est l'épée qui mentait. »",
  acquis: "Tu sais poser des règles sur ce qui entre, et ne laisser au client que ce qui le regarde.",
  suite: "À seize heures, elle était en bois. À vingt et une heures, elle coupe. Il ne vient donc plus la nuit : il a changé d'heure. Valider une fiche, c'est vérifier qu'elle est bien remplie. Pas qu'elle dit la vérité."
};
