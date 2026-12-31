/* Leçon 5 — « Le méchant ne salue pas », épisode 5 : {id}, ActionResult, NotFound, la query string.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "Cette place est prise",
  decor: "scene-places",
  decorFin: "scene-dame",
  avant: "Au premier rang, une vieille dame occupe la place 7 tous les soirs, depuis toujours. La place 8, à côté d'elle, est payée tous les soirs, elle aussi. Personne ne s'y assied jamais.",
  serveur: {
    hote: "belle-mort.example", enveloppe: true, versions: { api: {} },
    tables: { places: [{ numero: 6, payee: false, occupee: false }, { numero: 7, payee: true, occupee: true }, { numero: 8, payee: true, occupee: false }, { numero: 9, payee: true, occupee: true }] }
  },
  debut: "« Une erreur de caisse », dit Siphon. « Je ne fais pas d'erreurs de caisse », dit la caisse. Il faut en avoir le cœur net. Tu demanderas la place 8, toute seule, par son numéro. Et une autre, pour comparer : la 900. Dans un théâtre de quatre cents places.",
  but: "Retrouve une place par son numéro, et comprends ce qu'est une absence.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« La 8, s'il vous plaît. » Le guichet te tend les quatre cents. Il ne sait faire que cela. Il lui faut une deuxième fenêtre, dont l'adresse finit par un numéro. N'importe quel numéro.",
      demande: "Quelle étiquette laisse un trou pour le numéro ?",
      montre: ["// GET api/places/8", "@", "public ActionResult<Place> ParId(int id)"],
      choix: [
        { t: "[HttpGet(\"id\")]", non: "Sans accolades, c'est un mot. Cette fenêtre n'ouvre que pour l'adresse <code>api/places/id</code>." },
        { t: "[HttpGet(\"{id}\")]", oui: true },
        { t: "[HttpGet(\"8\")]", non: "Une fenêtre pour la 8. Il t'en faudra trois cent quatre-vingt-dix-neuf autres." }
      ],
      preuve: { lang: "dotnet", sortie: "place 8\nplace 7", dans: ["// Controllers/PlacesController.cs", "public class Place { public int Numero { get; set; } }", "[ApiController, Route(\"api/places\")]", "public class PlacesController : ControllerBase", "{", "@", "    { return Content(\"place \" + id); }", "}", "// console", "Lire(\"GET /api/places/8\", \"GET /api/places/7\");"] },
      indices: [
        "Le numéro change à chaque fois : il ne s'écrit pas en dur.",
        "Le trou porte le nom du paramètre de la méthode.",
        "Un trou, dans une adresse, se note entre accolades."
      ],
      reussite: "« Place 8 », répond la petite fenêtre. Tison en fait défiler dix, pour le plaisir. À la 7, il s'arrête. « Elle est toujours assise, dit-il tout bas. Même maintenant. Il est dix heures du matin. »",
      trouve: "<code>[HttpGet(\"{id}\")]</code> : ce qui est à cette place dans l'adresse arrive dans le paramètre <code>id</code>."
    },
    {
      type: "toucher", code: true,
      recit: "La 900, maintenant. Elle n'existe pas. Le guichet fouille, ne trouve rien, et te regarde. Que dit-on, poliment, à quelqu'un qui demande une chose qui n'existe pas ?",
      demande: "Complète la réponse.",
      montre: ["public ActionResult<Place> ParId(int id)", "{", "    var place = _places.ParId(id);", "    if (place == null)", "        return @;", "    return place;", "}"],
      choix: [
        { t: "Ok()", non: "« Tout va bien ! » Et rien dans la main. Le client cherche encore." },
        { t: "BadRequest()", non: "« Vous avez mal demandé. » Non : la demande était parfaite. C'est la place qui manque." },
        { t: "NotFound()", oui: true },
        { t: "null", non: "Le guichet s'étrangle : 500. Une absence, cela se dit, avec un mot fait pour cela." }
      ],
      preuve: { lang: "dotnet", sortie: "200 {\"numero\":8}\n404", dans: ["// Controllers/PlacesController.cs", "public class Place { public int Numero { get; set; } }", "public class Salle { public Place? ParId(int id) => id <= 400 ? new Place { Numero = id } : null; }", "[ApiController, Route(\"api/places\")]", "public class PlacesController(Salle _places) : ControllerBase", "{", "[HttpGet(\"{id}\")]", "@", "}", "// services", "builder.Services.AddSingleton<Salle>();", "// console", "Visiter(\"GET /api/places/8\", \"GET /api/places/900\");"] },
      indices: [
        "Le code attendu commence par un 4 : ce n'est pas une réussite.",
        "404, tu l'as déjà vu ce matin.",
        "En anglais : « pas trouvé »."
      ],
      reussite: "La 900 : introuvable. La 8 : deux cents, parfaitement trouvée. « Donc elle existe, dit Tison. Il y a une chaise, il y a un billet. Il ne manque que la personne. »",
      trouve: "Une ressource absente répond <code>NotFound()</code> : 404. Jamais <code>null</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Y en a-t-il d'autres, des places payées et vides ? Là, on ne vise plus <em>une</em> place : on trie la liste. Et cela se demande après un point d'interrogation. Le vrai guichet est ouvert. Vas-y, frappe.",
      demande: "La requête qui lit les places dont <code>payee</code> vaut <code>true</code> <em>et</em> <code>occupee</code> vaut <code>false</code>.",
      montre: ["GET /api/places@"],
      reponses: ["?payee=true&occupee=false", "?occupee=false&payee=true"],
      faux: [
        { t: "/payee/occupee", non: "Le chemin dit <em>quelle</em> chose. Les options, elles, viennent après un <code>?</code>." },
        { t: "?payee=true", non: "Trois places. Dont deux avec quelqu'un dessus. Il manque la deuxième option." },
        { t: "?payee=true?occupee=false", non: "Un seul point d'interrogation. Entre deux options, on met <code>&amp;</code>." },
        { t: "?payee=true&occupee=true", non: "Celles-là vont bien : quelqu'un a payé, quelqu'un est assis." }
      ],
      preuve: { lang: "http", codes: "200" },
      indices: [
        "Un <code>?</code>, puis <code>nom=valeur</code>.",
        "Deux options se séparent par <code>&amp;</code>.",
        "Les noms sont <code>payee</code> et <code>occupee</code>."
      ],
      reussite: "Une seule ligne. Une seule place, sur quatre cents, payée pour rien. La 8. « Quand on achète une chaise vide, dit Pacotille, c'est qu'on attend quelqu'un. »",
      trouve: "L'identité est dans le chemin, <code>/api/places/8</code> ; les options, après le <code>?</code> : <code>?payee=true</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à l'apprendre au guichet. L'option arrive dans un paramètre, <code>bool? payee</code>. Avec son point d'interrogation : on a le droit de ne rien demander, et alors on veut toute la salle.",
      demande: "Si <code>payee</code> est fourni, ne garde que les places dont <code>EstPayee</code> lui est égal (lambda : <code>p</code>).",
      montre: ["[HttpGet]", "public List<Place> Toutes(bool? payee)", "{", "    var places = _places.Toutes().AsEnumerable();", "    @", "    return places.ToList();", "}"],
      reponses: ["if (payee != null)\n    places = places.Where(p => p.EstPayee == payee);", "if (payee != null) { places = places.Where(p => p.EstPayee == payee); }", "if (payee.HasValue)\n    places = places.Where(p => p.EstPayee == payee);", "if (payee is not null)\n    places = places.Where(p => p.EstPayee == payee);"],
      faux: [
        { t: "places = places.Where(p => p.EstPayee == payee);", non: "Et si l'on ne demande rien ? Aucune place n'est « égale à rien » : la salle disparaît." },
        { t: "if (payee != null)\n    places.Where(p => p.EstPayee == payee);", non: "Tu tries, et tu jettes le résultat. Range-le dans <code>places</code>." },
        { t: "if (payee != null)\n    places = places.Where(p => p.EstPayee);", non: "Celui qui demande les places <em>non</em> payées reçoit les autres. Compare avec <code>payee</code>." },
        { t: "if (payee == null)\n    places = places.Where(p => p.EstPayee == payee);", non: "À l'envers : tu ne tries que lorsqu'on ne t'a rien demandé." }
      ],
      preuve: { lang: "dotnet", sortie: "[7,8]\n[6]\n[6,7,8]", dans: ["// Controllers/PlacesController.cs", "public class Place { public int Numero { get; set; } public bool EstPayee { get; set; } }", "public class Salle { public List<Place> Toutes() => new() { new() { Numero = 6 }, new() { Numero = 7, EstPayee = true }, new() { Numero = 8, EstPayee = true } }; }", "[ApiController, Route(\"api/places\")]", "public class PlacesController(Salle _places) : ControllerBase", "{", "@", "}", "// services", "builder.Services.AddSingleton<Salle>();", "// console", "foreach (var q in new[] { \"?payee=true\", \"?payee=false\", \"\" }) Console.WriteLine(\"[\" + string.Join(\",\", Service<Salle>().Toutes().Select(p => p.Numero).Where(n => Texte(\"GET /api/places\" + q).Contains(\"\\\"numero\\\":\" + n))) + \"]\");"] },
      indices: [
        "D'abord un test : a-t-on demandé quelque chose ?",
        "Puis <code>Where</code>, avec une comparaison entre la place et l'option.",
        "Et le résultat de <code>Where</code> remplace <code>places</code>."
      ],
      reussite: "Le guichet répond juste. Il reste une question, à laquelle aucun guichet ne répondra. Alors, ce soir, tu quittes la régie. Tu descends dans la salle. Et tu t'assieds à la place 8."
    }
  ],
  fin: "Le fauteuil grince comme un meuble neuf. À ta gauche, la vieille dame n'a pas tourné la tête. « Cette place est prise », dit-elle, très doucement. « Pardon. Par qui ? — Par quelqu'un qui est en retard. »",
  acquis: "Tu sais viser une ressource par son adresse, dire qu'elle n'existe pas, et filtrer une liste.",
  suite: "Sur la scène, le dragon vacille. Premier râle. « En retard de combien ? » souffles-tu en te levant. Elle ne quitte pas le rideau des yeux. « Cinquante ans », dit-elle."
};
