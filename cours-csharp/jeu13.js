/* Leçon 13 — « La Fausse Note », épisode 13 : private set, une propriété, une validation dans le set, redéfinir ToString.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Le tiroir de Croche",
  decor: "coulisses",
  avant: "Croche se souvient d'un enfant qui jouait du violon à côté d'elle. Son nom est resté dans un tiroir de cuivre, derrière une vitre.",
  debut: "On voit un papier plié, à travers la vitre. « <code>get</code>, c'est lire, épelle Croche. <code>private set</code>, c'est écrire, mais seulement moi, et de l'intérieur. » Sur le bord du tiroir, des traces de tournevis. Quelqu'un a essayé d'effacer ce qu'il y a dedans. Il n'a pas pu.",
  but: "Lis ce que garde le tiroir de Croche, sans rien abîmer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison veut essayer. On le laisse faire : si quelqu'un doit se tromper, autant que ce soit lui. Il colle le nez à la vitre, et tape au hasard.",
      demande: "Touche la ligne que C# refuse.",
      choix: [
        { t: "Automate c = new Automate(\"un violon rouge\");", non: "Le constructeur reçoit le souvenir, et le range. C'est son rôle." },
        { t: "Console.WriteLine(c.Souvenir);", non: "Lire est permis à tout le monde : <code>get</code>." },
        { t: "c.Souvenir = \"rien du tout\";", oui: true },
        { t: "c.Ressort = 6;", non: "<code>Ressort</code> a un <code>set</code> ordinaire : on a le droit de l'écrire." }
      ],
      preuve: { lang: "csharp", refuse: true, dans: ["@", "class Automate { public string Souvenir { get; private set; } public int Ressort { get; set; } public Automate(string s) { Souvenir = s; } }"] },
      indices: [
        "Une propriété peut se lire, s'écrire, ou les deux.",
        "<code>Souvenir</code> est déclarée <code>{ get; private set; }</code>.",
        "Une seule ligne essaie d'écrire là où c'est privé."
      ],
      reussite: "On lit, on n'efface pas. « Un violon rouge », dit le papier, de ce côté-ci. Le reste est écrit au dos. Croche penche la tête dans un sens, puis dans l'autre.",
      trouve: "<code>{ get; private set; }</code> : tout le monde lit, seul l'objet écrit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Fais-lui une fiche, à cet enfant, demande-t-elle. Une vraie. Pour qu'on ne le perde plus. » Elle réfléchit. « Et que personne ne puisse changer son nom après coup. »",
      demande: "Ajoute la propriété <code>Nom</code>, un texte : tout le monde peut la lire, seule la classe peut l'écrire.",
      montre: ["class Enfant", "{", "    @", "", "    public Enfant(string nom) { Nom = nom; }", "}"],
      reponses: ["public string Nom { get; private set; }"],
      faux: [
        { t: "public string Nom { get; set; }", non: "N'importe qui pourrait la changer de l'extérieur. Protège l'écriture." },
        { t: "public string Nom;", non: "Un simple champ public : tout le monde le lit, et tout le monde l'écrase." },
        { t: "private string Nom { get; set; }", non: "Trop fermé : personne ne pourrait même la lire." },
        { t: "public string Nom { private get; set; }", non: "À l'envers : tout le monde l'écrit, et personne ne la lit." }
      ],
      preuve: { lang: "csharp", sortie: "S. True", dans: ["var p = typeof(Enfant).GetProperty(\"Nom\"); Console.WriteLine(new Enfant(\"S.\").Nom + \" \" + (p != null && p.SetMethod != null && p.SetMethod.IsPrivate));", "@"] },
      indices: [
        "Publique, de type texte, puis son nom, puis des accolades.",
        "Entre les accolades : une façon de lire, une façon d'écrire.",
        "<code>get;</code> ouvert à tous, et devant <code>set;</code>, le mot qui ferme."
      ],
      reussite: "Une fiche, un nom, une vitre. Croche passe le doigt dessus. « Là, dit-elle, il ne s'en ira plus. » Il ne manque que ce qu'il faut écrire dessus.",
      trouve: "Une propriété : la simplicité d'un champ, avec un gardien."
    },
    {
      type: "toucher", code: true,
      recit: "Au dos du papier, un chiffre à moitié mangé. « Sept ans », lit Croche. « Moins sept », lit Soupir, qui trouve ça plus triste. Il faut que la fiche refuse les bêtises.",
      demande: "Quelle condition refuse un âge négatif ?",
      montre: ["private int age;", "public int Age", "{", "    get => age;", "    set { if (@) { age = value; } }", "}"],
      choix: [
        { t: "age >= 0", non: "Tu vérifies l'ancien âge, pas celui qu'on essaie d'entrer." },
        { t: "value >= 0", oui: true },
        { t: "value = 0", non: "Un seul <code>=</code> range, il ne compare pas. Et C# attend vrai ou faux." },
        { t: "value < 0", non: "À l'envers : tu ne laisses entrer que les bêtises." }
      ],
      preuve: { lang: "csharp", sortie: "7", dans: ["Fiche f = new Fiche(); f.Age = 7; f.Age = -7; Console.WriteLine(f.Age);", "class Fiche {", "@", "}"] },
      indices: [
        "Dans un <code>set</code>, la nouvelle valeur porte toujours le même nom.",
        "Ce nom, c'est <code>value</code>.",
        "On accepte zéro et tout ce qui est au-dessus."
      ],
      reussite: "Sept ans. Moins sept rebondit sur la vitre, et retombe dans la poussière. Soupir la ramasse, au cas où. « Sept ans, répète Croche. Il avait toujours les genoux écorchés. »",
      trouve: "Dans un <code>set</code>, <code>value</code> est la valeur qu'on essaie d'entrer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Maintenant, demande-lui de se présenter. » Pour l'instant, la fiche affichée ne dit que « Enfant ». C'est juste. Mais on peut faire mieux, pour quelqu'un qu'on a tant cherché.",
      demande: "Écris <code>ToString</code>, publique et redéfinie : elle rend <code>$\"{Nom}, {Age} ans\"</code>.",
      montre: ["class Enfant", "{", "    public string Nom { get; private set; }", "    public int Age { get; private set; }", "", "    @", "}"],
      reponses: ["public override string ToString()\n{\n    return $\"{Nom}, {Age} ans\";\n}", "public override string ToString() => $\"{Nom}, {Age} ans\";"],
      faux: [
        { t: "public string ToString()\n{\n    return $\"{Nom}, {Age} ans\";\n}", non: "Sans le mot qui dit « je remplace celle de la mère », C# garde l'ancienne quand il affiche." },
        { t: "public override void ToString()\n{\n    Console.WriteLine($\"{Nom}, {Age} ans\");\n}", non: "<code>ToString</code> ne crie pas : elle rend un texte." },
        { t: "public override string toString()\n{\n    return $\"{Nom}, {Age} ans\";\n}", non: "En C#, les méthodes prennent une majuscule. Celle-là n'existe pas chez la mère." },
        { t: "public override string ToString()\n{\n    return \"{Nom}, {Age} ans\";\n}", non: "Il manque le <code>$</code> : les accolades s'afficheraient telles quelles." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "S., 7 ans", dans: ["Enfant e = new Enfant(); typeof(Enfant).GetProperty(\"Nom\").SetValue(e, \"S.\"); typeof(Enfant).GetProperty(\"Age\").SetValue(e, 7); Console.WriteLine(e);", "@"] },
      indices: [
        "Toute classe hérite déjà d'une <code>ToString</code>. On la remplace.",
        "Le mot qui remplace se met entre <code>public</code> et le type.",
        "<code>public override string ToString()</code>, puis elle rend le texte avec <code>$</code>."
      ],
      reussite: "« S., 7 ans. » Le reste du prénom est sous une tache d'encre. Dans un coin, une date : il y a cent ans, le soir du premier concert."
    }
  ],
  fin: "Un enfant dont le prénom commence par S. Toutes les têtes se tournent vers Soupir. Il regarde ses énormes mains. « Je n'ai jamais eu sept ans, dit-il. J'aurais bien aimé. » Croche se penche au-dessus de la trappe. « Et toi, Souffleur ? » Pour une fois, la trappe ne souffle rien.",
  acquis: "Tu sais protéger une donnée, vérifier ce qui entre, et apprendre à un objet à se présenter.",
  suite: "« Et l'orgue, il vient d'où ? » demande Contretemps, à propos de tout autre chose. C'est pourtant une bonne question. Chaque instrument porte une plaque, qui dit de quelle famille il descend. Sous le Grand Orgue, il y en a une aussi. Vissée à l'envers."
};
