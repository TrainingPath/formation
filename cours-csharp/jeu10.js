/* Leçon 10 — « La Fausse Note », épisode 10 : Add, Insert, RemoveAt, Count, retirer dans une boucle, parcourir une liste.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Les ardoises",
  decor: "salle2",
  avant: "La berceuse du Grand Concert cache un mot : SILENCE. Et ce matin, toute une file de dragons muets attend devant la scène.",
  debut: "Ils avancent sur la pointe des griffes. « Plus de voix », dit une ardoise. « Moi non plus », dit la suivante. Personne n'avait osé en parler. Croche ouvre un carnet à cinq lignes, écrit cinq noms, et regarde la file, qui sort de l'opéra et fait le tour du glacier. « Il me faudrait une liste qui s'allonge », dit-elle.",
  but: "Dresse la liste des voix perdues, et trouve ce qu'elles ont en commun.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Aria se trouve en deuxième position, et tend aussitôt son ardoise : « Je ne suis deuxième nulle part. Rayez-moi. » Croche obéit, sans discuter. Elle tient à son archet.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["List<string> muets = new List<string>();", "muets.Add(\"Aria\");", "muets.Add(\"Grave\");", "muets.Insert(0, \"Piccolo\");", "muets.RemoveAt(1);", "Console.WriteLine(muets[0]);", "Console.WriteLine(muets[1]);", "Console.WriteLine(muets.Count);"],
      reponses: ["Piccolo\nGrave\n2"],
      faux: [
        { t: "Aria\nPiccolo\n2", non: "<code>Insert(0, …)</code> glisse Piccolo tout devant. Aria recule d'une place." },
        { t: "Piccolo\nAria\n2", non: "<code>RemoveAt(1)</code> enlève la case numéro 1. Qui s'y trouve, à ce moment-là ?" },
        { t: "Piccolo\nGrave\n3", non: "Trois entrées, une sortie. <code>Count</code> compte ce qui reste." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Dessine la liste après chaque ligne.",
        "Après <code>Insert</code> : Piccolo, Aria, Grave.",
        "La case 1 disparaît, et ceux qui suivent se serrent."
      ],
      reussite: "Piccolo, puis Grave. Aria exige une liste à part, avec un seul nom, au milieu. Croche la lui fait. C'est plus simple pour tout le monde.",
      trouve: "Quand un élément s'en va, les suivants reculent d'une place."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reprenons depuis le début, proprement. Une liste vide, un premier nom, et le compte. Le petit Piccolo attend, l'ardoise à l'envers, les joues gonflées pour rien.",
      demande: "Crée <code>muets</code>, une liste de textes, vide. Ajoutes-y \"Piccolo\". Puis affiche combien elle a d'éléments.",
      reponses: ["List<string> muets = new List<string>();\nmuets.Add(\"Piccolo\");\nConsole.WriteLine(muets.Count);", "var muets = new List<string>();\nmuets.Add(\"Piccolo\");\nConsole.WriteLine(muets.Count);", "List<string> muets = new();\nmuets.Add(\"Piccolo\");\nConsole.WriteLine(muets.Count);"],
      faux: [
        { t: "List<string> muets = new List<string>();\nmuets.Add(\"Piccolo\");\nConsole.WriteLine(muets.Length);", non: "<code>Length</code>, c'est pour les tableaux et les textes. Une liste a son mot à elle." },
        { t: "List<string> muets;\nmuets.Add(\"Piccolo\");\nConsole.WriteLine(muets.Count);", non: "Tu as annoncé la liste, mais personne ne l'a fabriquée. Il manque <code>new</code>." },
        { t: "List muets = new List();\nmuets.Add(\"Piccolo\");\nConsole.WriteLine(muets.Count);", non: "Une liste de quoi ? Dis-le entre chevrons." },
        { t: "List<string> muets = new List<string>();\nmuets[0] = \"Piccolo\";\nConsole.WriteLine(muets.Count);", non: "La liste est vide : la case 0 n'existe pas encore. On ajoute avec une méthode." }
      ],
      preuve: { lang: "csharp", sortie: "1" },
      indices: [
        "Trois lignes : fabriquer, ajouter, afficher le compte.",
        "Le type s'écrit <code>List&lt;string></code>, des deux côtés du <code>=</code>.",
        "<code>new List&lt;string>();</code>, puis <code>.Add(…)</code>, puis <code>.Count</code>."
      ],
      reussite: "Un. Piccolo hoche la tête, soulagé d'être quelque part. Derrière lui, la file avance d'un pas. Un pas de dragon, c'est long.",
      trouve: "Un tableau a une <code>Length</code>, une liste a un <code>Count</code>."
    },
    {
      type: "toucher", code: true,
      recit: "On sert du miel aux muets. Alors certains trichent. Croche les reconnaît tout de suite : ils disent merci. Il faut les retirer, sans en laisser passer un seul.",
      demande: "Quand deux tricheurs se suivent, le second lui échappe. Quelle ligne manque ?",
      montre: ["for (int i = 0; i < file.Count; i++)", "{", "    if (file[i] == \"tricheur\")", "    {", "        file.RemoveAt(i);", "        @", "    }", "}", "Console.WriteLine(file.Count);"],
      choix: [
        { t: "i++;", non: "Tu avances deux fois : encore plus de tricheurs t'échappent." },
        { t: "i--;", oui: true },
        { t: "break;", non: "Tu t'arrêtes au premier. Les autres reprennent du miel." },
        { t: "continue;", non: "Le tour suivant commence… une place trop loin, comme avant." }
      ],
      preuve: { lang: "csharp", sortie: "2", dans: ["List<string> file = new List<string> { \"Aria\", \"tricheur\", \"tricheur\", \"Grave\", \"tricheur\" };", "@"] },
      indices: [
        "Quand on retire quelqu'un, qui prend sa place ?",
        "Le suivant glisse à la place numéro <code>i</code>. Et la boucle, elle, avance.",
        "Il faut donc reculer d'un pas, juste après avoir retiré."
      ],
      reussite: "Trois tricheurs s'en vont, les moustaches pleines de miel. L'un d'eux chante en partant, juste pour montrer. Il chante divinement. Croche le note, sans savoir pourquoi.",
      trouve: "Quand on retire en avançant, on recule d'un pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste onze noms, onze vrais. À côté de chacun, Croche a recopié la remarque du Maestro, le jour où il les a entendus chanter. Elle voudrait tout relire à voix haute.",
      demande: "Avec un <code>foreach</code> et <code>nom</code>, affiche chaque élément de <code>muets</code>, suivi de <code>\" : parfait\"</code>.",
      montre: ["// muets : onze noms", "@"],
      reponses: ["foreach (string nom in muets)\n{\n    Console.WriteLine(nom + \" : parfait\");\n}", "foreach (string nom in muets)\n{\n    Console.WriteLine($\"{nom} : parfait\");\n}", "foreach (var nom in muets)\n{\n    Console.WriteLine($\"{nom} : parfait\");\n}", "foreach (var nom in muets)\n{\n    Console.WriteLine(nom + \" : parfait\");\n}", "foreach (string nom in muets)\n    Console.WriteLine($\"{nom} : parfait\");"],
      faux: [
        { t: "foreach (string nom in muets)\n{\n    Console.WriteLine(muets + \" : parfait\");\n}", non: "Tu affiches la liste entière, et C# n'en montre que le type. Le nom du tour, c'est <code>nom</code>." },
        { t: "foreach (string nom in muets)\n{\n    Console.WriteLine(\"nom : parfait\");\n}", non: "Entre guillemets, sans <code>$</code>, « nom » n'est que le mot « nom »." },
        { t: "foreach (nom in muets)\n{\n    Console.WriteLine($\"{nom} : parfait\");\n}", non: "Quel est le type de <code>nom</code> ? Annonce-le dans la parenthèse." },
        { t: "foreach (string nom : muets)\n{\n    Console.WriteLine($\"{nom} : parfait\");\n}", non: "En C#, on ne met pas deux-points, on met <code>in</code>." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Aria : parfait\nGrave : parfait\nPiccolo : parfait\n…", dans: ["List<string> muets = new List<string> { \"Aria\", \"Grave\", \"Piccolo\" };", "@", "Console.WriteLine(\"…\");"] },
      indices: [
        "Une boucle qui te tend les noms un par un.",
        "<code>foreach</code>, le type, <code>nom</code>, <code>in</code>, la liste.",
        "Dans le bloc : afficher <code>nom</code>, puis le texte entre guillemets."
      ],
      reussite: "Parfait. Parfait. Parfait. Onze fois. « On ne vole que les voix sans défaut », dit Croche. Tison relit la liste, deux fois. Il n'y est pas. « C'est un oubli », dit-il."
    }
  ],
  fin: "« Je chante très bien ! » Et, pour le prouver, il chante. Une stalactite se décroche, un lustre s'éteint. Et derrière la cloison, quelque chose fait crac, comme un verre qui se fend. « Vous voyez ? dit Tison. L'émotion. » Le Maestro surgit, livide, les mains sur les oreilles.",
  acquis: "Tu sais faire grandir une liste, y retirer sans rien oublier, et la parcourir.",
  suite: "« Qui… a fait… ça ? » C'est la première fois qu'il élève la voix. Puis il lisse ses gants, un doigt après l'autre. « Ce petit ne chantera plus jamais ici. » Il se tourne vers l'orgue. « Accordez-le. Ce soir. Tous les tuyaux, note par note. »"
};
