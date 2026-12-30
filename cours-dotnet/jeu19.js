/* Leçon 19 — « Le méchant ne salue pas », épisode 19 : ILogger, logging structuré, niveaux, secrets, mise en production.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le méchant ne salue pas",
  titre: "La boîte noire",
  decor: "scene-boite",
  decorFin: "scene-ordre",
  avant: "Le papier du premier soir n'était pas une menace. La dame du 7 s'inquiète : depuis cinquante ans, le rideau tombe avant qu'elle sache si le dragon s'est relevé. Le méchant ne salue pas.",
  debut: "« Et votre frère ? » voudrais-tu lui demander. Mais il manque un morceau : que s'est-il passé, le premier soir ? La page a été arrachée. « Le papier, oui, dit Pacotille. Pas la boîte. » Tout en haut des cintres, il y a une boîte noire. Elle note tout ce qui se passe. Personne n'a jamais su la lire.",
  but: "Apprends la langue de la boîte noire, puis rembobine.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il y a l'ordinaire. Il y a le bizarre, dont on s'est tiré. Et il y a ce qui a vraiment cassé. Filigrane a retrouvé, une fois de plus, une vraie épée. Elle l'a remplacée.",
      demande: "Ni ordinaire, ni catastrophe. Quel niveau ?",
      montre: ["_logger.@(\"Vraie épée trouvée à la place {Place}\", place);"],
      choix: [
        { t: "LogInformation", non: "« Tout va bien. » Une vraie épée sur scène ? Tu as une drôle de définition de l'ordinaire." },
        { t: "LogWarning", oui: true },
        { t: "LogError", non: "Rien n'a cassé : elle est arrivée à temps. Garde celui-là pour le jour où elle arrivera trop tard." }
      ],
      preuve: { lang: "dotnet", sortie: "warn: Vraie épée trouvée à la place 3", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "var _logger = app.Services.GetRequiredService<ILogger<Doublure>>(); int place = 3;", "@", "// Doublure.cs", "public class Doublure { }"] },
      indices: [
        "Trois niveaux : <code>Information</code>, <code>Warning</code>, <code>Error</code>.",
        "Anormal, mais géré.",
        "Celui du milieu : un avertissement."
      ],
      reussite: "La boîte clignote orange. Elle a déjà vingt lignes orange, l'une sous l'autre, toutes de la main de Filigrane. « Je ne voulais déranger personne », dit-elle.",
      trouve: "<code>LogInformation</code> : l'ordinaire. <code>LogWarning</code> : anormal, mais géré. <code>LogError</code> : ça a cassé."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans une note, on laisse des trous, entre accolades, et l'on donne les valeurs après, dans l'ordre. La boîte garde chaque valeur à part : on pourra lui demander « tout ce qu'a fait Untel ». C'est cela, son secret.",
      demande: "Que lit-on dans la boîte ?",
      montre: ["// Affichage : le niveau, deux-points, le message", "_logger.LogInformation(\"Porte {Porte} ouverte par {Qui}\", \"du Magasin\", \"le pompier\");"],
      reponses: ["info: Porte du Magasin ouverte par le pompier"],
      faux: [
        { t: "info: Porte {Porte} ouverte par {Qui}", non: "Les trous se remplissent avec ce qui suit, dans l'ordre." },
        { t: "info: Porte le pompier ouverte par du Magasin", non: "Le premier trou prend la première valeur." },
        { t: "warn: Porte du Magasin ouverte par le pompier", non: "C'est <code>LogInformation</code> : le niveau ordinaire, <code>info</code>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "var _logger = app.Services.GetRequiredService<ILogger<Boite>>();", "@", "// Boite.cs", "public class Boite { }"] },
      indices: [
        "<code>LogInformation</code> s'écrit <code>info:</code> dans la boîte.",
        "Le premier trou reçoit la première valeur.",
        "Recopie la phrase, trous remplis."
      ],
      reussite: "« Tout ce qu'a fait le pompier », demandes-tu. Midi vingt. Seize heures cinquante. Dix-sept heures dix. Et, plus haut, tous les matins à six heures : « Vérifie qu'aucune flamme ne traîne. »",
      trouve: "<code>\"… {Qui}\", qui</code> : des trous nommés, jamais de <code>$\"…\"</code>. On peut ensuite chercher par nom."
    },
    {
      type: "toucher", code: true,
      recit: "En fouillant, Tison tombe sur une ligne qui le gêne. Le mot de passe de Madame Tringle y est écrit en toutes lettres. C'est « rideau ». Quelqu'un l'a fait noter, sans penser à mal.",
      demande: "Touche la ligne qui n'aurait jamais dû exister.",
      montre: ["_logger.LogInformation(\"Connexion de {Nom}\", nom);", "_logger.LogInformation(\"Connexion : {Nom}, {MotDePasse}\", nom, motDePasse);", "_logger.LogWarning(\"Connexion refusée pour {Nom}\", nom);"],
      choix: [
        { t: "_logger.LogInformation(\"Connexion de {Nom}\", nom);", non: "Savoir qui se connecte, c'est justement le travail de la boîte." },
        { t: "_logger.LogInformation(\"Connexion : {Nom}, {MotDePasse}\", nom, motDePasse);", oui: true },
        { t: "_logger.LogWarning(\"Connexion refusée pour {Nom}\", nom);", non: "Utile, et discret : elle dit qui, elle ne dit pas avec quoi." }
      ],
      preuve: { lang: "dotnet", corrige: "// (rien)", sortie: "info: Connexion de Tringle\nwarn: Connexion refusée pour Tringle", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "var _logger = app.Services.GetRequiredService<ILogger<Boite>>(); string nom = \"Tringle\", motDePasse = \"rideau\";", "@", "// Boite.cs", "public class Boite { }"] },
      indices: [
        "Beaucoup de gens lisent les journaux.",
        "Que ne donnerais-tu jamais à un inconnu ?",
        "Ni mot de passe, ni jeton, ni secret."
      ],
      reussite: "Ligne effacée, mot de passe changé. Le nouveau est « rideau2 ». On ne peut pas tout régler le même jour. Tu tournes la manivelle, et la boîte se met à rembobiner. Longtemps.",
      trouve: "Jamais de mot de passe, de jeton ni de secret dans un journal : il est lu, copié, conservé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Demain, le roi sera là. La boîte doit crier si une vraie épée approche de la scène, <em>et</em> dire qui la portait. En anormal, mais géré. Enfin, tu l'espères.",
      demande: "En une ligne : un avertissement, <code>\"Vraie épée portée par {Qui}\"</code>, avec la variable <code>qui</code>.",
      montre: ["public void Signaler(string qui)", "{", "    @", "}"],
      reponses: ["_logger.LogWarning(\"Vraie épée portée par {Qui}\", qui);"],
      faux: [
        { t: "_logger.LogWarning($\"Vraie épée portée par {qui}\");", non: "Ça s'affiche pareil. Mais la boîte reçoit une phrase déjà cousue : elle ne saura plus chercher par nom." },
        { t: "_logger.LogWarning(\"Vraie épée portée par {Qui}\");", non: "Un trou, et rien à y mettre." },
        { t: "_logger.LogInformation(\"Vraie épée portée par {Qui}\", qui);", non: "« Information » ? En vert, au milieu des autres ? Personne ne la verra." },
        { t: "Console.WriteLine(\"Vraie épée portée par \" + qui);", non: "Tu parles tout seul. La boîte n'a rien noté." }
      ],
      preuve: { lang: "dotnet", sortie: "warn: Vraie épée portée par Siphon\ncherchable : Siphon", dans: ["// Program.cs", "var app = WebApplication.CreateBuilder(args).Build();", "new Boite(app.Services.GetRequiredService<ILogger<Boite>>()).Signaler(\"Siphon\");", "var noteur = new Noteur(); new Boite(noteur).Signaler(\"Siphon\"); Console.WriteLine(\"cherchable : \" + noteur.Qui);", "// Boite.cs", "public class Boite(ILogger<Boite> _logger)", "{", "@", "}", "public class Noteur : ILogger<Boite> { public string Qui = \"non\"; public IDisposable? BeginScope<T>(T s) where T : notnull => null; public bool IsEnabled(LogLevel n) => true; public void Log<T>(LogLevel n, EventId i, T etat, Exception? e, Func<T, Exception?, string> f) { foreach (var x in (etat as IEnumerable<KeyValuePair<string, object?>>)!) if (x.Key == \"Qui\") Qui = x.Value + \"\"; } }"] },
      indices: [
        "Le journal s'appelle <code>_logger</code>. Le niveau du milieu.",
        "Le message entre guillemets, avec son trou.",
        "Puis la variable, après la virgule. Pas de <code>$</code>."
      ],
      reussite: "C'est posé. Clac, fait la boîte : la manivelle est arrivée au bout. Première ligne, premier soir, vingt-deux heures. L'encre est rouge. C'est la seule erreur que la boîte ait jamais notée."
    }
  ],
  fin: "« Le dragon mort se relève et salue. Panique. Quatre cents personnes aux portes. Un petit garçon, place 8, emporté par la foule. Une petite fille, place 7, ne bouge pas. Elle répète : <em>si on se perd, on se retrouve à nos places.</em> »",
  acquis: "Tu sais faire parler ton application, au bon niveau, et sans trahir personne.",
  suite: "Elle y est toujours. C'est tout. Elle n'attendait pas la fin de la pièce : elle attendait son frère, là où ils avaient dit. Tu dévales l'échelle. En bas, il y a Siphon, un papier à la main. « Demain soir, si je trouve une vraie épée, je ferme. »"
};
