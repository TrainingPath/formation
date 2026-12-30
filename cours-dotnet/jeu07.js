/* Leçon 7 — « Le méchant ne salue pas », épisode 7 : contrôleur, service, repository.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Une toute petite question",
  decor: "scene-toque",
  decorFin: "scene-vide",
  avant: "Quelqu'un a voulu fermer le théâtre, et a laissé un rond d'eau sur le pavé. Vésuve l'Effroyable, lui, est sorti de sa loge, la toque à la main. Il a quelque chose à demander.",
  debut: "« Est-ce que je pourrais, commence-t-il. Une fois. À la fin. » Il fait un tout petit geste de la tête. Saluer. Le chevalier salue. La princesse salue. Tison, l'arbre numéro trois, salue quatorze fois. Madame Tringle referme son livre. « Tu sais bien que non. » Il existe une règle. Écrite où ?",
  but: "Trouve à quel étage vit cette règle, et ce qu'elle dit exactement.",
  etapes: [
    {
      type: "toucher",
      recit: "Le théâtre a trois étages, et chacun son métier. Au guichet, on reçoit et l'on répond. Au bureau, on décide. Aux archives, on range et l'on retrouve. « Le méchant ne salue pas » : on n'y parle ni d'adresse, ni de papier.",
      demande: "À quel étage range-t-on cette phrase ?",
      choix: [
        { t: "Au guichet : le contrôleur", non: "Lui, il parle avec les visiteurs : adresses, codes, JSON. Il ne sait pas qui est méchant." },
        { t: "Au bureau : le service", oui: true },
        { t: "Aux archives : le repository", non: "Il lit et il écrit. Il ne juge pas ce qu'on lui donne." }
      ],
      indices: [
        "C'est une décision, pas un échange, ni un rangement.",
        "Peux-tu l'expliquer sans dire « HTTP » ni « JSON » ? Alors ce n'est pas le guichet.",
        "Les règles du métier vivent au milieu."
      ],
      reussite: "Au bureau, donc. Vous montez. Vésuve reste en bas de l'escalier. « Je vous attends, dit-il. Prenez votre temps. » Il attend depuis cinquante ans. Il est devenu très bon.",
      trouve: "Le contrôleur parle HTTP, le <em>service</em> décide, le <em>repository</em> lit et écrit."
    },
    {
      type: "toucher", code: true,
      recit: "Voici la page. Une ligne a été grattée, juste après « si c'est le méchant ». Il faut la rétablir pour comprendre. Attention : au bureau, personne ne parle la langue du guichet.",
      demande: "Que fait le service, quand la règle est violée ?",
      montre: ["public Salut? Saluer(string role)", "{", "    var acteur = _troupe.ParRole(role);", "    if (acteur == null) return null;", "    if (acteur.EstLeMechant)", "        @", "    return new Salut(acteur.Nom);", "}"],
      choix: [
        { t: "return Forbid();", non: "Du HTTP, au bureau ? Ici, on ne connaît pas ce mot. Le programme ne se construit même pas." },
        { t: "return null;", non: "« Introuvable » ? Il fait six mètres, et il attend en bas de l'escalier." },
        { t: "throw new InvalidOperationException(\"Le méchant ne salue pas.\");", oui: true }
      ],
      preuve: { lang: "dotnet", sortie: "Tison\npersonne\nLe méchant ne salue pas.", dans: ["// Services/Saluts.cs", "public record Acteur(string Nom, bool EstLeMechant);", "public record Salut(string Nom);", "public class Troupe { public Acteur? ParRole(string r) => r switch { \"arbre\" => new(\"Tison\", false), \"dragon\" => new(\"Vésuve\", true), _ => null }; }", "public class SalutService(Troupe _troupe)", "{", "@", "}", "// console", "var s = new SalutService(new Troupe());", "foreach (var r in new[] { \"arbre\", \"souffleur\", \"dragon\" }) try { Console.WriteLine(s.Saluer(r)?.Nom ?? \"personne\"); } catch (InvalidOperationException e) { Console.WriteLine(e.Message); }"] },
      indices: [
        "Ce n'est ni un code HTTP, ni une absence : c'est un refus.",
        "En C#, on refuse en lançant quelque chose.",
        "Le message, c'est la règle elle-même."
      ],
      reussite: "« LE MÉCHANT NE SALUE PAS. » Voilà. C'est écrit en grand, et souligné deux fois. Celui qui a écrit cela avait peur, dit Pacotille. On n'appuie pas si fort quand on est tranquille.",
      trouve: "Règle violée : le service lance une exception. Il ne renvoie jamais de code HTTP."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison veut essayer la règle sur tout le monde. Il a fait une liste. L'arbre, c'est lui. Le dragon, on sait. Et il a ajouté le lustre, « parce qu'il brille beaucoup, à la fin ».",
      demande: "Qu'est-ce qui s'affiche, ligne par ligne ?",
      montre: ["foreach (var role in new[] { \"arbre\", \"dragon\", \"lustre\" })", "{", "    try { Console.WriteLine(service.Saluer(role)?.Nom ?? \"personne\"); }", "    catch (InvalidOperationException e) { Console.WriteLine(\"refus\"); }", "}"],
      reponses: ["Tison\nrefus\npersonne"],
      faux: [
        { t: "Tison\nrefus\nrefus", non: "Le lustre n'est pas méchant. Il n'est même pas dans la troupe : <code>null</code>, donc « personne »." },
        { t: "Tison\nVésuve\npersonne", non: "Pour le dragon, le service lance une exception. On passe dans le <code>catch</code>." },
        { t: "Tison\nrefus", non: "L'exception est attrapée à l'intérieur de la boucle : elle continue." }
      ],
      preuve: { lang: "dotnet", dans: ["// Services/Saluts.cs", "public record Acteur(string Nom, bool EstLeMechant);", "public record Salut(string Nom);", "public class Troupe { public Acteur? ParRole(string r) => r switch { \"arbre\" => new(\"Tison\", false), \"dragon\" => new(\"Vésuve\", true), _ => null }; }", "public class SalutService(Troupe t) { public Salut? Saluer(string role) { var a = t.ParRole(role); if (a == null) return null; if (a.EstLeMechant) throw new InvalidOperationException(\"Le méchant ne salue pas.\"); return new Salut(a.Nom); } }", "// console", "var service = new SalutService(new Troupe());", "@"] },
      indices: [
        "Trois rôles, trois lignes, dans l'ordre de la liste.",
        "Trouvé et gentil : son nom. Méchant : exception. Inconnu : <code>null</code>.",
        "<code>?? \"personne\"</code> remplace un <code>null</code>."
      ],
      reussite: "« Personne ! » crie Tison au lustre, qui n'avait rien demandé. Puis il se retourne vers l'escalier. En bas, une grande ombre a entendu le mot « refus ». Elle hoche la tête. Elle le savait.",
      trouve: "Le service rend un objet, <code>null</code> ou une exception. À d'autres de traduire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le guichet, maintenant. Son seul travail : demander au bureau, puis traduire la réponse dans la langue des visiteurs. Pas de règle ici. Pas un mot sur les méchants. Deux lignes, et c'est tout.",
      demande: "Range dans <code>salut</code> ce que rend <code>_service.Saluer(role)</code> ; puis rends 404 s'il vaut <code>null</code>, sinon <code>salut</code>.",
      montre: ["[HttpPost(\"{role}/saluer\")]", "public ActionResult<Salut> Saluer(string role)", "{", "    @", "}"],
      reponses: ["var salut = _service.Saluer(role);\nreturn salut == null ? NotFound() : salut;", "var salut = _service.Saluer(role);\nif (salut == null) return NotFound();\nreturn salut;", "Salut? salut = _service.Saluer(role);\nreturn salut == null ? NotFound() : salut;", "var salut = _service.Saluer(role);\nreturn salut == null ? NotFound() : Ok(salut);", "var salut = _service.Saluer(role);\nif (salut == null) return NotFound();\nreturn Ok(salut);"],
      faux: [
        { t: "var salut = _service.Saluer(role);\nreturn salut;", non: "Et si le bureau répond <code>null</code> ? Le visiteur a droit à un vrai « introuvable »." },
        { t: "if (role == \"dragon\") return NotFound();\nreturn _service.Saluer(role);", non: "Une règle, au guichet ! Le jour où un autre guichet ouvrira, il ne la connaîtra pas." },
        { t: "var salut = _service.Saluer(role);\nreturn salut == null ? salut : NotFound();", non: "Les deux réponses sont inversées : tu renvoies tout le monde, sauf les absents." },
        { t: "return NotFound();", non: "Tu n'as même pas demandé au bureau." }
      ],
      preuve: { lang: "dotnet", sortie: "200 {\"nom\":\"Tison\"}\n404", dans: ["// Services/Saluts.cs", "public record Salut(string Nom);", "public class SalutService { public Salut? Saluer(string role) => role == \"arbre\" ? new Salut(\"Tison\") : null; }", "// Controllers/RolesController.cs", "[ApiController, Route(\"api/roles\")]", "public class RolesController(SalutService _service) : ControllerBase", "{", "@", "}", "// services", "builder.Services.AddScoped<SalutService>();", "// console", "Visiter(\"POST /api/roles/arbre/saluer {}\", \"POST /api/roles/lustre/saluer {}\");"] },
      indices: [
        "Première ligne : appeler le service, garder ce qu'il rend.",
        "Deuxième ligne : un test, et deux réponses possibles.",
        "La forme courte : <code>condition ? ceci : cela</code>."
      ],
      reussite: "Le guichet traduit, le bureau décide, les archives rangent. Et la règle est là, au milieu, bien à sa place. Il ne te reste plus qu'à demander pourquoi. Tu retournes la page."
    }
  ],
  fin: "Au dos, d'habitude, on écrit la raison. Là, rien. Rien qu'une date : celle du tout premier soir, il y a cinquante ans. « C'est comme ça », dit Madame Tringle, un peu gênée. Vésuve remet sa toque. « On s'habitue », dit-il. Et il retourne dans l'ombre.",
  acquis: "Tu sais où ranger chaque morceau de code : ce qui parle HTTP, ce qui décide, ce qui range.",
  suite: "Le spectacle est fini depuis une heure. Tu éteins les lampes, une à une. Au premier rang, quelqu'un est encore assis. La dame du 7 fixe le rideau fermé. On dirait qu'elle attend qu'il se passe quelque chose, <em>derrière</em>."
};
