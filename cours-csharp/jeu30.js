/* Leçon 30 — « La Fausse Note », épisode 30 : le projet : l'indice vérifié, ToString, charger-boucler-sauver, une requête.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Le Grand Concert",
  decor: "salle",
  decorFin: "salle0",
  avant: "Le Grand Concert commence. Les voix sont copiées, le do dièse est prêt. Et Croche joue, parfaite, sous la baguette du Maestro.",
  debut: "Deux cent quarante loges, et le froid le plus pur de l'année. La berceuse s'élève. C'est si beau que personne ne se méfie. Sous la scène, vous assemblez le dernier programme, pièce par pièce : une classe pour une voix, une autre pour le plan, et la boucle. « Mesure 12 », souffle la trappe. Il y en a cent.",
  but: "Assemble le programme qui rendra toutes les voix, avant la centième mesure.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Mesure 20. Chaque boîte a son numéro. Mais dans la panique, quelqu'un en criera sûrement un qui n'existe pas. Contretemps, par exemple. Il ne faut pas que tout s'arrête pour ça.",
      demande: "Quelle vérification protège <code>voix[i]</code> dans tous les cas ?",
      montre: ["class Plan", "{", "    private List<Voix> voix = new List<Voix>();", "", "    public void Liberer(int i)", "    {", "        if (@) { voix[i].Libre = true; }", "    }", "}"],
      choix: [
        { t: "i > 0 && i < voix.Count", non: "Tu oublies le numéro zéro. La plus vieille boîte. C'est justement celle qu'on ne veut pas oublier." },
        { t: "i >= 0 && i <= voix.Count", non: "La case numéro <code>Count</code> n'existe pas : la dernière porte un numéro de moins." },
        { t: "i >= 0 && i < voix.Count", oui: true },
        { t: "i >= 0 || i < voix.Count", non: "Avec « ou », moins un passerait aussi : il est bien plus petit que <code>Count</code>." }
      ],
      preuve: { lang: "csharp", sortie: "S., Triolet", dans: ["Plan p = new Plan(); var f = typeof(Plan).GetField(\"voix\", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance);", "var l = new List<Voix>(); foreach (string n in new[] { \"S.\", \"Aria\", \"Triolet\" }) l.Add(new Voix { Nom = n }); f.SetValue(p, l);", "foreach (int i in new[] { -1, 0, 2, 3 }) p.Liberer(i);", "Console.WriteLine(string.Join(\", \", l.Where(v => v.Libre).Select(v => v.Nom)));", "@", "class Voix { public string Nom; public bool Libre; }"] },
      indices: [
        "Il faut deux conditions, et les deux à la fois.",
        "Le premier numéro valable est 0. Et le dernier ?",
        "Plus grand ou égal à zéro, et strictement plus petit que <code>Count</code>."
      ],
      reussite: "« Numéro quarante-douze ! » crie Contretemps, comme prévu. Le programme hausse les épaules, et passe au suivant. Mesure 35. Au-dessus, les violons montent.",
      trouve: "On vérifie l'indice avant de toucher la case."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Mesure 48. Pour savoir où l'on en est, chaque voix doit pouvoir le dire en une ligne. Tu l'essaies sur la plus ancienne, pour voir. Tison croise les griffes.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Voix v = new Voix(\"S.\");", "Console.WriteLine(v);", "v.Libre = true;", "Console.WriteLine(v);", "", "class Voix", "{", "    public string Nom { get; set; }", "    public bool Libre { get; set; }", "    public Voix(string nom) { Nom = nom; }", "    public override string ToString()", "    {", "        return Nom + (Libre ? \" : libre\" : \" : en boîte\");", "    }", "}"],
      reponses: ["S. : en boîte\nS. : libre"],
      faux: [
        { t: "S. : libre\nS. : libre", non: "À la naissance, personne n'a dit que <code>Libre</code> était vrai. Un <code>bool</code> commence à faux." },
        { t: "Voix\nVoix", non: "La classe redéfinit <code>ToString</code> : c'est elle qui choisit ce qui s'affiche." },
        { t: "S. : False\nS. : True", non: "Le <code>? :</code> choisit entre deux textes. Il n'affiche pas vrai ou faux." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Que vaut un <code>bool</code> auquel on n'a rien donné ?",
        "<code>condition ? si vrai : si faux</code>.",
        "Avant : en boîte. Après : libre."
      ],
      reussite: "En boîte. Libre. Ça tient en une ligne, et ça tiendrait dans une main. Mesure 60. La salle entière se balance, les yeux fermés. Même l'ouvreur.",
      trouve: "<code>ToString</code> et un <code>? :</code> : l'état d'un objet, en une ligne."
    },
    {
      type: "ordonner", code: true,
      recit: "Mesure 71. Maintenant, le cœur du programme. On relit le fichier que Soupir garde contre lui. On libère, une voix après l'autre. Et on note où on en est, au cas où.",
      demande: "Remets le programme principal en ordre.",
      montre: ["Plan plan = new Plan();", "@"],
      morceaux: ["plan.Charger(\"voix.json\");", "do {", "    plan.LibererLaSuivante();", "} while (plan.ResteQuelquun());", "plan.Sauver(\"voix.json\");"],
      preuve: { lang: "csharp", sortie: "On relit.\nLibre : Aria\nLibre : Grave\nLibre : Piccolo\nOn note.", dans: ["@", "class Plan { Queue<string> reste = new Queue<string>(); int tours; public void Charger(string f) { Console.WriteLine(\"On relit.\"); foreach (string n in new[] { \"Aria\", \"Grave\", \"Piccolo\" }) reste.Enqueue(n); } public void LibererLaSuivante() { Console.WriteLine(\"Libre : \" + reste.Dequeue()); } public bool ResteQuelquun() { if (++tours > 50) throw new Exception(\"sans fin\"); return reste.Count > 0; } public void Sauver(string f) { Console.WriteLine(\"On note.\"); } }"] },
      indices: [
        "Avant d'avoir relu, le plan est vide : personne à libérer.",
        "<code>do</code>, le geste, puis la question.",
        "On note une seule fois, quand tout est fini."
      ],
      reussite: "On relit, on libère, on note. Le Souffleur répète chaque étape, de trappe en trappe, jusqu'à l'autre bout de l'opéra. Mesure 88. Le Maestro sourit. L'orgue, derrière lui, prend son élan.",
      trouve: "Charger, boucler, sauver : le plan de tout le programme."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Mesure 95. Il manque une seule chose : savoir, à tout moment, qui est encore enfermé. Une question, une ligne, une liste. Soupir accorde son violoncelle. Ses mains tremblent.",
      demande: "Écris <code>EnBoite</code>, publique : elle rend la liste des <code>v</code> de <code>voix</code> qui ne sont pas <code>Libre</code>. Avec LINQ.",
      montre: ["class Plan", "{", "    private List<Voix> voix = new List<Voix>();", "", "    @", "}"],
      reponses: ["public List<Voix> EnBoite() => voix.Where(v => !v.Libre).ToList();", "public List<Voix> EnBoite()\n{\n    return voix.Where(v => !v.Libre).ToList();\n}", "public List<Voix> EnBoite() => voix.Where(v => v.Libre == false).ToList();"],
      faux: [
        { t: "public List<Voix> EnBoite() => voix.Where(v => v.Libre).ToList();", non: "Celles-là sont déjà sorties. Il manque la négation." },
        { t: "public List<Voix> EnBoite() => voix.Where(v => !v.Libre);", non: "La question est posée, mais pas la liste. Fige-la, à la fin." },
        { t: "public void EnBoite() => voix.Where(v => !v.Libre).ToList();", non: "Elle doit rendre la liste. <code>void</code> la jetterait." },
        { t: "public List<Voix> EnBoite() => voix.Select(v => !v.Libre).ToList();", non: "<code>Select</code> transforme : tu obtiendrais une liste de vrai et de faux. On veut garder, pas transformer." }
      ],
      preuve: { lang: "csharp", sortie: "S., Aria", dans: ["Plan p = new Plan(); var f = typeof(Plan).GetField(\"voix\", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance);", "f.SetValue(p, new List<Voix> { new Voix { Nom = \"S.\" }, new Voix { Nom = \"Piccolo\", Libre = true }, new Voix { Nom = \"Aria\" } });", "Console.WriteLine(string.Join(\", \", p.EnBoite().Select(v => v.Nom)));", "@", "class Voix { public string Nom; public bool Libre; }"] },
      indices: [
        "Elle rend une <code>List&lt;Voix></code>, et ne reçoit rien.",
        "Dedans : garder ceux qui ne sont <strong>pas</strong> libres, puis figer.",
        "<code>public List&lt;Voix> EnBoite() => voix.Where(…).ToList();</code>"
      ],
      reussite: "Tout est prêt. Mesure 99. Soupir lève l'archet pour jouer le do dièse. Croche tourne la tête vers lui, et, très poliment, très parfaitement, lui retire l'archet des mains."
    }
  ],
  fin: "La baguette se lève. L'orgue inspire. Deux cent quarante voix s'envolent des loges comme de la neige à l'envers, et disparaissent dans les tuyaux. Clac. Les lampes s'éteignent. Dehors, le vent s'arrête. Dans tout le royaume, plus un son. Pas même un couic.",
  acquis: "Tu sais découper un programme en classes, le protéger des mauvais numéros, et tout faire marcher ensemble.",
  suite: "Le Maestro ferme les yeux. Ses lèvres disent « parfait ». On n'entend rien. C'est exactement ce qu'il voulait. Mais tout au bout de la liste des abonnés, après les violons, les lampes et l'orgue, il en restait un. Il a une moustache de travers."
};
