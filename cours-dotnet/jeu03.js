/* Leçon 3 — « Le méchant ne salue pas », épisode 3 : Singleton, Scoped, Transient ; i++ et ++i.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "La liste qui s'oublie",
  decor: "scene-lustre",
  decorFin: "scene-liste",
  avant: "Quelqu'un a récrit le registre du Magasin, et l'épée du chevalier s'est mise à couper pour de vrai. Il y a bien une liste des entrées, la nuit. Mais elle est toujours blanche.",
  debut: "« Je l'ai vue se remplir ! » répète Pacotille. Il ouvre la liste : blanche. Il la referme, la rouvre : blanche. Tison regarde derrière. « Ce n'est pas la même, dit-il. Celle-ci a un coin corné. » Il a raison. Au Magasin, tout ne dure pas le même temps.",
  but: "Fais une liste qui se souvienne de la nuit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il y a un seul lustre, dit Pacotille, pour toujours. Un costume, c'est pour la soirée. Et un mouchoir, c'est chaque fois un neuf. » Deux soirées de suite. Chaque soir, Galéjade et Vésuve demandent chacun les trois.",
      demande: "En tout, combien d'objets de chaque sorte sont sortis du Magasin ?",
      montre: ["builder.Services.AddSingleton<Lustre>();", "builder.Services.AddScoped<Costume>();      // une soirée = une requête", "builder.Services.AddTransient<Mouchoir>();", "// Affichage : lustres costumes mouchoirs, sur une ligne"],
      reponses: ["1 2 4"],
      faux: [
        { t: "1 4 4", non: "Un costume est partagé par tous ceux d'une même soirée. Serré, mais partagé." },
        { t: "2 2 4", non: "Le lustre n'a pas bougé entre les deux soirs. Un seul, pour toute la vie du théâtre." },
        { t: "1 2 2", non: "Un mouchoir ne se prête pas : deux acteurs, deux soirs, à chaque fois un neuf." },
        { t: "1 1 1", non: "Seul le lustre vit aussi longtemps." }
      ],
      preuve: { lang: "dotnet", dans: ["// services", "@", "builder.Services.AddScoped<Galejade>(); builder.Services.AddScoped<Vesuve>();", "// Theatre.cs", "public class Lustre { public static int N; public Lustre() { N++; } }", "public class Costume { public static int N; public Costume() { N++; } }", "public class Mouchoir { public static int N; public Mouchoir() { N++; } }", "public class Galejade(Lustre l, Costume c, Mouchoir m) { }", "public class Vesuve(Lustre l, Costume c, Mouchoir m) { }", "[ApiController, Route(\"api/soir\")]", "public class SoirController(Galejade g, Vesuve v) : ControllerBase { [HttpGet] public string Jouer() => $\"{Lustre.N} {Costume.N} {Mouchoir.N}\"; }", "// console", "Frapper(\"GET /api/soir\");", "Lire(\"GET /api/soir\");"] },
      indices: [
        "<em>Singleton</em> : un seul, pour toute la vie de l'application.",
        "<em>Scoped</em> : un par requête. Ici, il y en a deux.",
        "<em>Transient</em> : un neuf à chaque demande. Compte les demandes."
      ],
      reussite: "« Voilà pourquoi je manque de mouchoirs », dit Pacotille. Le costume, partagé, a une manche de chevalier et une queue de dragon. Personne n'est content, mais c'est la règle.",
      trouve: "<em>Singleton</em> : un pour toujours. <em>Scoped</em> : un par requête. <em>Transient</em> : un neuf à chaque demande."
    },
    {
      type: "toucher", code: true,
      recit: "La loge numéro un, maintenant. Vésuve y range son nom et son humeur. Or, ce matin, la loge accueille Galéjade d'un « Bonsoir, Vésuve. De mauvaise humeur ? » Tout le monde partage la même.",
      demande: "Touche la ligne fautive.",
      montre: ["builder.Services.AddSingleton<Lustre>();", "builder.Services.AddSingleton<LogeDuVisiteur>();", "builder.Services.AddTransient<Mouchoir>();"],
      choix: [
        { t: "builder.Services.AddSingleton<Lustre>();", non: "Un lustre pour tous : c'est normal, il n'appartient à personne." },
        { t: "builder.Services.AddSingleton<LogeDuVisiteur>();", oui: true },
        { t: "builder.Services.AddTransient<Mouchoir>();", non: "Un mouchoir neuf à chaque fois ? On ne peut pas faire plus propre." }
      ],
      preuve: { lang: "dotnet", corrige: "builder.Services.AddScoped<LogeDuVisiteur>();", sortie: "Bonsoir, inconnu", dans: ["// services", "@", "// Theatre.cs", "public class Lustre { } public class Mouchoir { }", "public class LogeDuVisiteur { public string Nom = \"inconnu\"; }", "[ApiController, Route(\"api/loge\")]", "public class LogeController(LogeDuVisiteur loge) : ControllerBase { [HttpGet] public string Entrer(string? nom) { if (nom != null) loge.Nom = nom; return \"Bonsoir, \" + loge.Nom; } }", "// console", "Frapper(\"GET /api/loge?nom=Vesuve\");", "Lire(\"GET /api/loge\");"] },
      indices: [
        "Laquelle garde quelque chose de <em>personnel</em> ?",
        "Un seul exemplaire pour tous les visiteurs : le suivant y trouve les affaires du précédent.",
        "Elle devrait durer une requête, pas toute la vie du théâtre."
      ],
      reussite: "Chacun sa loge, le temps d'une visite. Vésuve reprend sa mauvaise humeur, Galéjade garde la sienne. « La mienne est meilleure », dit-il.",
      trouve: "Jamais de données d'un visiteur dans un <em>Singleton</em> : tout le monde les verrait."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La liste numérote ses entrées. Pacotille compte à voix haute, en se trompant de moment. « Je donne le numéro, <em>puis</em> j'avance. Ou bien j'avance, <em>puis</em> je donne ? »",
      demande: "Quels numéros s'affichent ?",
      montre: ["int prochain = 1;", "int premiere = prochain++;", "int deuxieme = prochain++;", "int troisieme = ++prochain;", "Console.WriteLine($\"{premiere} {deuxieme} {troisieme}\");"],
      reponses: ["1 2 4"],
      faux: [
        { t: "1 2 3", non: "Les deux premières, oui. Pour la dernière, les deux plus sont <em>devant</em> : il avance d'abord." },
        { t: "2 3 4", non: "Avec les deux plus <em>derrière</em>, on donne l'ancienne valeur, puis on avance." },
        { t: "1 2 2", non: "Après la deuxième, <code>prochain</code> vaut 3. Et il avance encore." }
      ],
      preuve: { lang: "dotnet" },
      indices: [
        "<code>prochain++</code> : je donne ce que j'ai, puis j'avance.",
        "<code>++prochain</code> : j'avance, puis je donne.",
        "Avant la dernière ligne, <code>prochain</code> vaut 3."
      ],
      reussite: "Un numéro sauté. « Il manque l'entrée numéro trois ! » s'affole Tison, qui cherche sous le tapis. Non. Personne n'est entré. Pacotille a seulement avancé trop tôt.",
      trouve: "<code>i++</code> donne l'ancienne valeur, puis avance. <code>++i</code> avance, puis donne la nouvelle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La liste, enfin. Elle vit dans la mémoire de <code>ListeEnMemoire</code>. Inscrite en <em>Scoped</em>, elle renaît blanche à chaque visite. Il en faut une seule, la même pour toutes les requêtes, qui survive à la nuit.",
      demande: "Inscris la bonne ligne : on demande <code>IListe</code>, on donne <code>ListeEnMemoire</code>.",
      reponses: ["builder.Services.AddSingleton<IListe, ListeEnMemoire>();"],
      faux: [
        { t: "builder.Services.AddScoped<IListe, ListeEnMemoire>();", non: "C'est ce qu'il y avait. Et demain matin, elle sera blanche." },
        { t: "builder.Services.AddTransient<IListe, ListeEnMemoire>();", non: "Pire : une liste neuve à chaque main qui se tend." },
        { t: "builder.Services.AddSingleton<ListeEnMemoire>();", non: "La bonne durée. Mais personne ne demande <code>ListeEnMemoire</code> : on demande <code>IListe</code>." }
      ],
      preuve: { lang: "dotnet", sortie: "entrées notées : 2", dans: ["// services", "@", "// Theatre.cs", "public interface IListe { void Noter(string qui); int Combien { get; } }", "public class ListeEnMemoire : IListe { readonly List<string> l = new(); public void Noter(string qui) => l.Add(qui); public int Combien => l.Count; }", "[ApiController, Route(\"api/entrees\")]", "public class EntreesController(IListe liste) : ControllerBase", "{", "    [HttpPost] public IActionResult Noter(string qui) { liste.Noter(qui); return NoContent(); }", "    [HttpGet] public string Lire() => \"entrées notées : \" + liste.Combien;", "}", "// console", "Frapper(\"POST /api/entrees?qui=a\", \"POST /api/entrees?qui=b\");", "Lire(\"GET /api/entrees\");"] },
      indices: [
        "Une seule, pour toute la vie de l'application : quel est ce mot ?",
        "La même forme qu'hier, avec un autre verbe : <code>Add…</code>",
        "Entre chevrons : ce qu'on demande, puis ce qu'on donne."
      ],
      reussite: "Tu l'accroches à la porte. Tison lui souhaite bonne nuit. Au matin, tu l'ouvres, avec précaution. Elle a un coin corné. C'est la même. Et elle n'est plus blanche."
    }
  ],
  fin: "Deux lignes, d'une encre qui n'est pas celle de Pacotille. « 2 h 04. » Puis : « 3 h 05. » Pas de nom : la liste ne demandait pas de nom. Deux visites, à une heure d'écart. Au Magasin, l'épée est à sa place. En bois.",
  acquis: "Tu sais combien de temps vit un service, et lequel doit survivre d'une requête à l'autre.",
  suite: "« Quelqu'un vient, dit Tison en comptant sur ses griffes. Et puis quelqu'un vient <em>derrière</em> quelqu'un. » Siphon referme la liste d'un coup sec. « Et si l'on cherchait plutôt dans la salle ? Il y a des spectateurs bizarres, ici. »"
};
