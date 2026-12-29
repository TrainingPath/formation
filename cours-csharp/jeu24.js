/* Leçon 24 — « La Fausse Note », épisode 24 : l'ordre autour d'un await, l'await oublié, Task.WhenAll, écrire une méthode async.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "L'écho",
  decor: "opera",
  avant: "Croche a laissé un mot : « écoute la glace ». Au fond du glacier, les sons tournent pendant des années. Vous cherchez celui du premier concert.",
  debut: "Un puits bleu, si profond que la lumière s'y perd. « On appelle, et on attend, dit le Souffleur. — Combien de temps ? — Ça dépend de ce qu'on a perdu. » Contretemps crie « Ohé ! », et s'assoit pour attendre la réponse. Au milieu du passage. Plus personne ne peut avancer.",
  but: "Appelle la glace, attends sa réponse, et ne bloque pas tout le monde.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Vous déplacez Contretemps. Puis vous essayez, pour voir, avec un petit bonjour. Dans quel ordre les choses arrivent-elles, quand on attend vraiment ?",
      demande: "Qu'affiche ce programme ? Écris les trois lignes, dans l'ordre.",
      montre: ["Console.WriteLine(\"On appelle.\");", "string echo = await EcouterAsync();", "Console.WriteLine(echo);", "", "async Task<string> EcouterAsync()", "{", "    Console.WriteLine(\"La glace cherche.\");", "    await Task.Delay(200);", "    return \"…jour …jour.\";", "}"],
      reponses: ["On appelle.\nLa glace cherche.\n…jour …jour."],
      faux: [
        { t: "On appelle.\n…jour …jour.\nLa glace cherche.", non: "L'écho n'arrive qu'à la fin de la recherche, quand la méthode rend son résultat." },
        { t: "La glace cherche.\nOn appelle.\n…jour …jour.", non: "La méthode ne commence qu'au moment où on l'appelle, à la deuxième ligne." },
        { t: "On appelle.\n…jour …jour.", non: "En chemin, la méthode affiche quelque chose, elle aussi." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Suis le programme : une ligne, puis l'appel, puis l'intérieur de la méthode.",
        "<code>await</code> attend que le résultat soit là avant de continuer.",
        "L'appel, la recherche, et enfin l'écho."
      ],
      reussite: "« …jour …jour. » Ça marche ! La glace a cherché, trouvé, rendu. « Bonjour », répond Contretemps, vingt secondes plus tard. Elle lui répond aussi.",
      trouve: "<code>await</code> attend le résultat, sans bloquer le reste."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut l'écho tout de suite. Il tend la patte, et ne reçoit qu'un petit ticket de vestiaire, avec un numéro dessus. « On ne mange pas un ticket », dit Soupir.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "Console.WriteLine(\"On appelle.\");", non: "Appeler, ça, tout le monde y arrive." },
        { t: "Task<string> ticket = EcouterAsync();", non: "Sans <code>await</code>, on reçoit un ticket : une <code>Task</code>. Et c'est bien ce type qui est écrit." },
        { t: "string echo = EcouterAsync();", oui: true },
        { t: "string vrai = await ticket;", non: "Un ticket, et <code>await</code> devant : on récupère bien le texte." }
      ],
      preuve: { lang: "csharp", refuse: true, dans: ["@", "async Task<string> EcouterAsync() { await Task.Delay(1); return \"…\"; }"] },
      indices: [
        "Que rend <code>EcouterAsync()</code>, exactement, au moment où on l'appelle ?",
        "Une promesse de texte n'est pas un texte.",
        "Une des lignes a oublié d'attendre."
      ],
      reussite: "Sans <code>await</code>, on n'a que la promesse. Tison regarde son ticket, le retourne, le lèche. Puis il s'assoit à côté de Soupir, et apprend à attendre. Trois secondes.",
      trouve: "Une <code>Task&lt;string></code> est un ticket. <code>await</code> l'échange contre le texte."
    },
    {
      type: "toucher", code: true,
      recit: "Deux grandes fissures, deux réponses possibles. L'une après l'autre, on y passera l'hiver. Soupir prend la gauche, Contretemps la droite. En même temps, si possible.",
      demande: "Qu'attend-on, pour avoir les deux échos ensemble ?",
      montre: ["Task<string> a = EcouterAsync(\"gauche\");", "Task<string> b = EcouterAsync(\"droite\");", "string[] echos = await @;", "Console.WriteLine(string.Join(\" et \", echos));"],
      choix: [
        { t: "a, b", non: "<code>await</code> n'attend qu'une seule chose à la fois. Il faut les réunir en une seule tâche." },
        { t: "Task.WhenAll(a, b)", oui: true },
        { t: "Task.WhenAny(a, b)", non: "« Any » : n'importe laquelle, la première arrivée. L'autre resterait dans la glace." },
        { t: "Task.Delay(a, b)", non: "Celle-là attend un certain temps. Pas quelqu'un." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "des pas et des rires", dans: ["@", "async Task<string> EcouterAsync(string cote) { await Task.Delay(cote == \"gauche\" ? 60 : 20); return cote == \"gauche\" ? \"des pas\" : \"des rires\"; }"] },
      indices: [
        "Il faut attendre que toutes les tâches soient finies.",
        "« Quand toutes… », en anglais.",
        "<code>Task.WhenAll</code>, avec les deux tickets entre parenthèses."
      ],
      reussite: "« Des pas, à gauche. — Des rires, à droite », dit Contretemps. À l'heure. Vous collez tous l'oreille à la fissure de droite. C'est là. C'est ce soir-là.",
      trouve: "<code>Task.WhenAll</code> attend plusieurs tâches à la fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette fois, tu poses la bonne question, tout doucement, au bord du puits. Et vous attendez. Personne ne parle. Même Tison. La glace remonte cent ans, une couche après l'autre.",
      demande: "Écris la méthode <code>NoteAsync</code> : asynchrone, elle attend 100 ms avec <code>Task.Delay</code>, puis rend le texte \"do dièse\".",
      montre: ["Console.WriteLine(await NoteAsync());", "", "@"],
      reponses: ["async Task<string> NoteAsync()\n{\n    await Task.Delay(100);\n    return \"do dièse\";\n}", "static async Task<string> NoteAsync()\n{\n    await Task.Delay(100);\n    return \"do dièse\";\n}"],
      faux: [
        { t: "async string NoteAsync()\n{\n    await Task.Delay(100);\n    return \"do dièse\";\n}", non: "Une méthode <code>async</code> rend un ticket, pas le texte lui-même : <code>Task</code>, avec le type entre chevrons." },
        { t: "Task<string> NoteAsync()\n{\n    await Task.Delay(100);\n    return \"do dièse\";\n}", non: "Pour avoir le droit d'utiliser <code>await</code>, la méthode doit porter un mot devant elle." },
        { t: "async Task<string> NoteAsync()\n{\n    Task.Delay(100);\n    return \"do dièse\";\n}", marche: true, non: "Elle répond trop vite : tu as lancé l'attente, sans attendre. Il manque un mot devant <code>Task.Delay</code>." },
        { t: "async Task NoteAsync()\n{\n    await Task.Delay(100);\n    return \"do dièse\";\n}", non: "<code>Task</code> toute seule ne rend rien. Précise ce qu'elle rapportera." }
      ],
      preuve: { lang: "csharp", sortie: "do dièse" },
      indices: [
        "Devant : <code>async</code>, puis le ticket, avec le type du résultat.",
        "Dedans, deux lignes : attendre, puis rendre.",
        "<code>async Task&lt;string> NoteAsync() {</code>, puis <code>await Task.Delay(100);</code>, puis <code>return</code>"
      ],
      reussite: "Un tout petit son. Un peu à côté. On dirait quelqu'un qui trébuche dans un escalier et qui, au lieu de tomber, se met à danser. Personne n'avait entendu ça depuis cent ans."
    }
  ],
  fin: "Et juste après, la salle. Trois cents dragons qui éclatent de rire. Un rire énorme, qui roule, qui n'en finit pas, et qui s'éteint au loin. Puis des petits pas d'enfant, qui courent, et une porte. « Pauvre gosse », dit Soupir. On comprend qu'il soit parti.",
  acquis: "Tu sais lancer une tâche, l'attendre sans tout bloquer, et en attendre plusieurs à la fois.",
  suite: "« Cette note, demande Tison, on peut la refaire ? » Il essaie. Une stalactite tombe. Soupir accorde son violoncelle, cherche entre le do et le ré, et secoue la tête : à cet endroit, sa corde se tait. « Il faudrait la fabriquer, dit le Souffleur. À partir d'une autre. »"
};
