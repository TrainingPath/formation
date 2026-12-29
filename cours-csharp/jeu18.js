/* Leçon 18 — « La Fausse Note », épisode 18 : une clé remplace, TryGetValue, Count, Where et Sum, parcourir un dictionnaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Une boîte, une voix",
  decor: "coulisses",
  avant: "Le petit violoniste moqué au premier concert, c'était le Maestro lui-même. Les voix volées sont maintenant dans sa loge, dans quinze boîtes identiques.",
  debut: "Croche a passé une heure sous le lit du Maestro, sans faire couic. Elle revient avec un numéro par boîte, écrit dans sa paume, à l'envers. « Aria, la 3. Grave, la 11. Ou deux fois la 1. » Une seule erreur, et Piccolo se retrouve avec la voix de Grave. L'idée plaît beaucoup à Tison.",
  but: "Relie chaque voix à sa boîte, sans en confondre une seule.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un dictionnaire : on lui donne un nom, il répond un numéro. Croche dicte, hésite, se corrige. « Grave, la 1. Non ! La 11. »",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Dictionary<string, int> boites = new Dictionary<string, int>();", "boites[\"Aria\"] = 3;", "boites[\"Grave\"] = 1;", "boites[\"Grave\"] = 11;", "Console.WriteLine(boites[\"Grave\"]);", "Console.WriteLine(boites.Count);", "Console.WriteLine(boites.ContainsKey(\"Tison\"));"],
      reponses: ["11\n2\nFalse"],
      faux: [
        { t: "1\n3\nFalse", non: "Une clé n'a qu'une place : la correction remplace la première réponse." },
        { t: "11\n3\nFalse", non: "Trois rangements, mais deux noms différents. « Grave » ne compte qu'une fois." },
        { t: "11\n2\nTrue", non: "Personne n'a rangé « Tison » dans ce dictionnaire. Il le regrette." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Ranger deux fois sous la même clé, c'est remplacer.",
        "Combien de clés différentes ?",
        "<code>ContainsKey</code> répond vrai ou faux."
      ],
      reussite: "Grave, la 11. Tison demande s'il peut figurer dans le dictionnaire quand même, par politesse. On lui répond <code>False</code>.",
      trouve: "Dans un dictionnaire, chaque clé n'a qu'une valeur."
    },
    {
      type: "toucher", code: true,
      recit: "« Et la loge 9 ? » Croche ne sait plus si ce dragon a été volé. Demander une clé absente, avec les crochets, ferait tout sauter. Il faut une question prudente.",
      demande: "Quelle question cherche, et ne fait jamais tout sauter ?",
      montre: ["if (@)", "{", "    Console.WriteLine($\"boîte {n}\");", "}", "else", "{", "    Console.WriteLine(\"sa voix va bien\");", "}"],
      choix: [
        { t: "boites.ContainsKey(\"Triolet\")", non: "Elle répond bien oui ou non. Mais elle ne remplit pas <code>n</code>, et on en a besoin juste après." },
        { t: "boites[\"Triolet\"]", non: "KeyNotFoundException, si la clé manque. Et puis un <code>if</code> veut vrai ou faux." },
        { t: "boites.TryGetValue(\"Triolet\", out int n)", oui: true },
        { t: "boites.TryGetValue(\"Triolet\", n)", non: "La boîte de sortie s'annonce avec un petit mot devant. Comme pour <code>int.TryParse</code>." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "sa voix va bien", dans: ["var boites = new Dictionary<string, int> { [\"Aria\"] = 3, [\"Grave\"] = 11 };", "@"] },
      indices: [
        "Il faut à la fois une réponse vrai ou faux, et le numéro s'il existe.",
        "Tu connais déjà la même idée, pour les nombres : elle commence par <code>Try</code>.",
        "La clé, une virgule, puis <code>out int n</code>."
      ],
      reussite: "Sa voix va bien. « Heureusement, dit Soupir. Triolet est une chorale à lui tout seul. » Il parle d'un dragon à trois têtes. On le croise peu : il chante le matin.",
      trouve: "<code>TryGetValue(clé, out int n)</code> cherche sans jamais tout arrêter."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la même poche, Croche a trouvé des notes. Le Maestro note tout le monde, sur dix. Les parfaits sont en boîte. Les autres, il les laisse tranquilles.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["int[] notes = { 10, 4, 10, 7, 10 };", "Console.WriteLine(notes.Count(n => n == 10));", "Console.WriteLine(notes.Where(n => n < 10).Sum());", "Console.WriteLine(notes.Min());"],
      reponses: ["3\n11\n4"],
      faux: [
        { t: "5\n11\n4", non: "Avec une condition, <code>Count</code> ne compte que ceux qui la passent." },
        { t: "3\n2\n4", non: "<code>Sum</code> additionne les valeurs gardées. Il ne les compte pas." },
        { t: "30\n11\n4", non: "La première compte combien il y a de 10. Elle ne les additionne pas." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>n => n == 10</code> se lit : « pour chaque n, est-ce 10 ? »",
        "<code>Where</code> garde 4 et 7. Que fait <code>Sum</code> ?",
        "Combien de dix ? Quatre et sept, ensemble ? Et la plus petite note ?"
      ],
      reussite: "Trois parfaits, et le reste. « Le quatre, c'est qui ? » demande Tison. Croche retourne le papier. « C'est toi. Il avait mis deux. Il a corrigé. » Tison est très touché.",
      trouve: "<code>Where</code> garde, <code>Count</code> compte, <code>Sum</code> additionne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est temps de tout relire, une dernière fois, à voix basse. Chaque nom, chaque numéro. Croche a remis de l'encre dans sa paume, au cas où.",
      demande: "Avec un <code>foreach</code> et <code>var paire</code>, affiche la clé, puis <code>\" : \"</code>, puis la valeur, pour tout <code>boites</code>.",
      montre: ["// boites : un nom → un numéro", "@"],
      reponses: ["foreach (var paire in boites)\n{\n    Console.WriteLine($\"{paire.Key} : {paire.Value}\");\n}", "foreach (var paire in boites)\n{\n    Console.WriteLine(paire.Key + \" : \" + paire.Value);\n}", "foreach (var paire in boites)\n    Console.WriteLine($\"{paire.Key} : {paire.Value}\");"],
      faux: [
        { t: "foreach (var paire in boites)\n{\n    Console.WriteLine(paire);\n}", non: "C# afficherait <code>[Aria, 3]</code>. Demande la clé, puis la valeur, séparément." },
        { t: "foreach (var paire in boites)\n{\n    Console.WriteLine($\"{paire.Cle} : {paire.Valeur}\");\n}", non: "Les propriétés portent des noms anglais : clé, c'est <code>Key</code>. Et valeur ?" },
        { t: "foreach (var paire in boites)\n{\n    Console.WriteLine($\"{paire[0]} : {paire[1]}\");\n}", non: "Une paire n'est pas un tableau : elle a deux propriétés, avec des noms." },
        { t: "foreach (var paire in boites)\n{\n    Console.WriteLine($\"{paire.Key} : {boites}\");\n}", non: "Tu affiches le dictionnaire entier. Il te faut la valeur de cette paire-là." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "S. : 0\nAria : 3\nGrave : 11", dans: ["var boites = new Dictionary<string, int> { [\"S.\"] = 0, [\"Aria\"] = 3, [\"Grave\"] = 11 };", "@"] },
      indices: [
        "La boucle te tend une paire. Elle a deux morceaux.",
        "La clé s'appelle <code>Key</code>, la valeur <code>Value</code>.",
        "<code>foreach (var paire in boites) {</code>, puis <code>$\"{paire.Key} : {paire.Value}\"</code>"
      ],
      reussite: "Et la toute première ligne, que personne n'avait dictée : « S. : 0 ». La vieille boîte, couverte de poussière. Avant de voler qui que ce soit, il avait commencé par lui."
    }
  ],
  fin: "« Mais il parle, dit Tison. Il n'arrête pas. Qu'est-ce qu'il s'est pris ? » Croche regarde la petite chaise, dans son souvenir. « Il riait tout le temps, dit-elle lentement. Et puis, un soir, plus jamais. » Quelque part au-dessus, une manivelle grince, et s'arrête aussitôt.",
  acquis: "Tu sais associer un nom à une valeur, chercher sans danger, et poser une question à toute une collection.",
  suite: "« Il reste combien de temps ? » demande Croche. Tout le monde se tourne vers Contretemps, le seul à avoir un calendrier. « Oui », dit-il. Il va falloir compter les jours. Et surveiller les rondes : le Maestro ne dort plus."
};
