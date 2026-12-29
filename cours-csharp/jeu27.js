/* Leçon 27 — « La Fausse Note », épisode 27 : file et pile, HashSet, yield return, accepter n'importe quelle suite.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Tenue correcte exigée",
  decor: "opera",
  decorFin: "salle",
  avant: "C'est le soir du Grand Concert. Vous avez la note, et la preuve que la salle riait de joie. Il ne reste qu'à entrer. Vos portraits sont affichés sur la porte.",
  debut: "Des traîneaux à perte de vue, des dragons en cape, et la nuit la plus longue de l'année. À l'entrée, un contrôleur compare chaque invité à l'affiche. Tison porte une moustache. Contretemps porte Tison. Soupir est déguisé en armoire. « Ça devrait aller », dit l'armoire.",
  but: "Entre dans l'opéra sans te faire remarquer.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On fait la queue, comme tout le monde. Au vestiaire, on empile les capes les unes sur les autres. Deux façons d'attendre, et pas le même ordre à la sortie.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Queue<string> file = new Queue<string>();", "file.Enqueue(\"Armoire\");", "file.Enqueue(\"Moustache\");", "", "Stack<string> capes = new Stack<string>();", "capes.Push(\"bleue\");", "capes.Push(\"rouge\");", "", "Console.WriteLine(file.Dequeue());", "Console.WriteLine(capes.Pop());"],
      reponses: ["Armoire\nrouge"],
      faux: [
        { t: "Moustache\nrouge", non: "Dans une file, le premier arrivé est le premier servi." },
        { t: "Armoire\nbleue", non: "Dans une pile, on reprend ce qui est au-dessus : le dernier posé." },
        { t: "Moustache\nbleue", non: "Tu as échangé la file et la pile." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Une file au guichet, une pile de capes : imagine-les.",
        "<code>Dequeue</code> prend devant. <code>Pop</code> prend au-dessus.",
        "Le premier entré dans l'une, le dernier posé sur l'autre."
      ],
      reussite: "L'armoire passe en premier, d'un pas digne, en craquant un peu. « Très beau bois », dit le contrôleur. Au vestiaire, la cape rouge glisse du haut de la pile.",
      trouve: "File : premier arrivé, premier servi. Pile : dernier posé, premier repris."
    },
    {
      type: "toucher", code: true,
      recit: "Tison essaie d'entrer deux fois, à cause du buffet. « Vous êtes déjà sur la liste », dit le contrôleur. Sa liste à lui n'accepte jamais deux fois le même nom.",
      demande: "Quelle collection ignore les doublons ?",
      montre: ["var invites = new @();", "invites.Add(\"Moustache\");", "invites.Add(\"Moustache\");", "Console.WriteLine(invites.Count);"],
      choix: [
        { t: "List<string>", non: "Une liste accepte tout, même deux fois. Il y aurait deux moustaches au buffet." },
        { t: "HashSet<string>", oui: true },
        { t: "Queue<string>", non: "Une file ne connaît pas <code>Add</code>, et elle accepterait très bien les jumeaux." },
        { t: "Stack<string>", non: "Une pile se remplit avec <code>Push</code>, et n'a rien contre les doubles." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "1" },
      indices: [
        "On cherche un ensemble, où chaque chose n'existe qu'une fois.",
        "En anglais, « ensemble » se dit <code>Set</code>.",
        "Il répond aussi très vite à la question « est-ce que tu contiens… ? »"
      ],
      reussite: "Un seul Moustache. Tison ressort, change de côté sa moustache, et retente sa chance. Le contrôleur soupire. L'armoire aussi, un peu fort, pour une armoire.",
      trouve: "Un <code>HashSet</code> ne garde jamais deux fois la même chose."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la salle, on va frapper les trois coups. Pas tous à la fois : un par un, à la demande. Celui qui frappe s'arrête après chacun, et attend qu'on lui dise « encore ».",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["foreach (int coup in Coups()) { Console.WriteLine(coup); }", "", "static IEnumerable<int> Coups()", "{", "    for (int i = 10; i <= 30; i += 10)", "    {", "        yield return i;", "    }", "}"],
      reponses: ["10\n20\n30"],
      faux: [
        { t: "10", non: "<code>yield return</code> ne termine pas la méthode : il livre une valeur, et se met en pause." },
        { t: "60", non: "Rien n'est additionné. Chaque valeur est livrée séparément." },
        { t: "10\n20", non: "30 est encore plus petit ou égal à 30 : il passe aussi." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>yield return</code> livre une valeur, puis attend le tour suivant.",
        "La boucle va de 10 à 30, de dix en dix.",
        "Une ligne par valeur livrée."
      ],
      reussite: "Un coup. Un silence. Un coup. Un silence. Le bruit remonte dans les murs, et tout le monde baisse la voix. Au troisième, ce sera trop tard pour reculer.",
      trouve: "<code>yield return</code> livre les valeurs une par une, à la demande."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un huissier annonce les invités. Certains sont dans la file, d'autres sur la liste, d'autres dans l'ensemble du contrôleur. Il lui faudrait un seul geste, qui accepte tout ce qui se parcourt.",
      demande: "Écris <code>Annoncer</code>, statique, sans retour : elle reçoit <code>noms</code>, un <code>IEnumerable</code> de textes, et affiche chaque <code>nom</code>.",
      montre: ["@", "// servira avec une List, un HashSet, une Queue…"],
      reponses: ["static void Annoncer(IEnumerable<string> noms)\n{\n    foreach (string nom in noms)\n    {\n        Console.WriteLine(nom);\n    }\n}", "static void Annoncer(IEnumerable<string> noms)\n{\n    foreach (var nom in noms)\n    {\n        Console.WriteLine(nom);\n    }\n}", "static void Annoncer(IEnumerable<string> noms)\n{\n    foreach (string nom in noms) Console.WriteLine(nom);\n}"],
      faux: [
        { t: "static void Annoncer(List<string> noms)\n{\n    foreach (string nom in noms)\n    {\n        Console.WriteLine(nom);\n    }\n}", non: "Elle n'accepterait que les listes. L'huissier resterait muet devant la file." },
        { t: "static void Annoncer(IEnumerable<string> noms)\n{\n    Console.WriteLine(noms);\n}", non: "Tu annonces la collection, pas les invités. Parcours-la." },
        { t: "static void Annoncer(IEnumerable noms)\n{\n    foreach (string nom in noms)\n    {\n        Console.WriteLine(nom);\n    }\n}", non: "Une suite de quoi ? Précise-le entre chevrons." },
        { t: "static string Annoncer(IEnumerable<string> noms)\n{\n    foreach (string nom in noms)\n    {\n        Console.WriteLine(nom);\n    }\n}", non: "Elle annonce, elle ne rend rien : c'est <code>void</code>." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Armoire\nMoustache\nTriolet", dans: ["@", "Annoncer(new Queue<string>(new[] { \"Armoire\" })); Annoncer(new HashSet<string> { \"Moustache\" }); Annoncer(new List<string> { \"Triolet\" });"] },
      indices: [
        "Le paramètre annonce juste « on peut me parcourir » : <code>IEnumerable&lt;…></code>.",
        "Dedans, une seule boucle, et un affichage.",
        "<code>static void Annoncer(IEnumerable&lt;string> noms) {</code>, puis <code>foreach</code>"
      ],
      reussite: "« Monsieur Armoire ! Monsieur Moustache ! Monsieur Triolet, trois fois ! » L'huissier s'incline. Vous êtes dedans."
    }
  ],
  fin: "Deux cent quarante loges, toutes allumées, toutes pleines. À la porte de la salle, une petite automate toute brillante distribue les programmes. « Bienvenue. Vos places sont au balcon. » Soupir tend la main, et prend le sien. Leurs doigts se touchent. Elle le regarde une seconde de trop.",
  acquis: "Tu sais choisir la bonne collection, livrer des valeurs à la demande, et accepter tout ce qui se parcourt.",
  suite: "Sur le programme, en lettres d'or : « Berceuse, pour tout le royaume. » Le concert commence dans une heure. « On n'a droit qu'à un seul essai, dit l'armoire. — Alors, on répète avant », souffle une grille d'aération. Dans un placard, le Souffleur a gardé une boîte vide."
};
