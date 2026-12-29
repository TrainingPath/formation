/* Leçon 29 — « La Fausse Note », épisode 29 : reconnaître du JSON, Deserialize, une clé inconnue, sauvegarder une liste.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "De trappe en trappe",
  decor: "boites",
  avant: "Le do dièse casse les boîtes. Mais les voix pourraient se perdre avec elles. Avant le concert, il faut en mettre une copie à l'abri.",
  debut: "Une voix ne tient pas dans une poche. Mais tout objet peut devenir du texte, et le texte, c'est le métier du Souffleur. « Dictez-moi les boîtes, dit-il. Je souffle à la trappe suivante, qui souffle à la suivante. Au bout, Tison écrit. » Un silence. « Je sais écrire ! » dit Tison.",
  but: "Change les voix en texte, et reconstruis-les à l'autre bout de l'opéra.",
  etapes: [
    {
      type: "toucher",
      recit: "Première voix, premier essai. Contretemps dicte, le Souffleur souffle, Tison écrit. À l'arrivée, quatre feuilles, quatre versions. Une seule est du vrai JSON.",
      demande: "Qu'affiche ce programme ?",
      montre: ["Voix v = new Voix { Nom = \"Grave\", Boite = 11 };", "Console.WriteLine(JsonSerializer.Serialize(v));", "", "class Voix", "{", "    public string Nom { get; set; }", "    public int Boite { get; set; }", "}"],
      choix: [
        { t: "{Nom:Grave,Boite:11}", non: "Et les guillemets ? En JSON, les clés et les textes en portent toujours." },
        { t: "{\"Nom\":\"Grave\",\"Boite\":\"11\"}", non: "<code>Boite</code> est un nombre : il s'écrit sans guillemets." },
        { t: "{\"Nom\":\"Grave\",\"Boite\":11}", oui: true },
        { t: "Nom=Grave;Boite=11", non: "Ça se comprend. Mais ce n'est pas du JSON : il manque les accolades et les deux-points." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Un objet JSON commence et finit par une accolade.",
        "Clé, deux-points, valeur. Les clés sont entre guillemets.",
        "Un texte a des guillemets, un nombre n'en a pas."
      ],
      reussite: "Accolade, guillemets, deux-points : le Souffleur souffle chaque signe, sans en avaler un seul. Tison a tout noté, et ajouté une fleur. On enlève la fleur.",
      trouve: "En JSON : des guillemets aux clés et aux textes, aucun aux nombres."
    },
    {
      type: "toucher", code: true,
      recit: "À l'autre bout, il faut faire l'inverse : du texte, refaire une voix. Et dire à C# ce qu'on espère trouver dedans. Il ne devine pas. Lui non plus.",
      demande: "Comment reconstruire la voix à partir du texte ?",
      montre: ["// json : {\"Nom\":\"Grave\",\"Boite\":11}", "Voix v = JsonSerializer.@(json);", "Console.WriteLine($\"{v.Nom}, boîte {v.Boite}\");"],
      choix: [
        { t: "Deserialize", non: "Reconstruire, oui, mais en quoi ? Donne le type entre chevrons." },
        { t: "Serialize<Voix>", non: "C'est l'aller. On veut le retour." },
        { t: "Deserialize<Voix>", oui: true },
        { t: "Parse<Voix>", non: "Ça marchait pour les nombres. Pour le JSON, la méthode porte un autre nom." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Grave, boîte 11", dans: ["string json = \"{\\\"Nom\\\":\\\"Grave\\\",\\\"Boite\\\":11}\";", "@", "class Voix { public string Nom { get; set; } public int Boite { get; set; } }"] },
      indices: [
        "Transformer un objet en texte, c'est « sérialiser ». Et le contraire ?",
        "Il faut aussi annoncer le type attendu.",
        "Le type se met entre chevrons, juste après le nom de la méthode."
      ],
      reussite: "« Grave, boîte 11. » La voix est là, entière, à l'autre bout de l'opéra, alors qu'elle n'a pas bougé. Tison regarde sa feuille avec un respect tout neuf.",
      trouve: "<code>Deserialize&lt;T></code> refait un objet à partir du texte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Aria a dicté elle-même, et ajouté un détail que personne n'avait demandé. Elle a oublié, en revanche, le plus important. Que donne sa fiche, une fois reconstruite ?",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["string json = \"{\\\"Nom\\\":\\\"Aria\\\",\\\"Collier\\\":\\\"argent\\\"}\";", "Voix v = JsonSerializer.Deserialize<Voix>(json);", "Console.WriteLine(v.Nom);", "Console.WriteLine(v.Boite);", "", "class Voix", "{", "    public string Nom { get; set; }", "    public int Boite { get; set; }", "}"],
      reponses: ["Aria\n0"],
      faux: [
        { t: "Aria\nargent", non: "<code>Collier</code> ne correspond à aucune propriété de <code>Voix</code> : la clé est ignorée." },
        { t: "Aria\nnull", non: "<code>Boite</code> est un <code>int</code> : il a toujours une valeur, même quand on n'en donne pas." },
        { t: "Aria\n3", non: "On le sait, nous. Mais dans ce texte-là, personne ne l'a écrit." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Une clé inconnue est simplement ignorée.",
        "Une propriété absente du texte garde sa valeur de départ.",
        "Que vaut un <code>int</code> auquel personne n'a rien donné ?"
      ],
      reussite: "« Aria. Zéro. » Son collier est perdu en route, et elle ne s'en remet pas. On corrige le numéro à la main : 3. Le zéro, lui, est déjà pris. Par quelqu'un d'autre.",
      trouve: "Une clé inconnue est ignorée, une clé absente laisse la valeur par défaut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Plus que dix minutes. Toutes les voix à la fois, dans un seul fichier, et Soupir le gardera contre lui, là où il y a de la place : juste à côté du ressort.",
      demande: "Mets la liste <code>voix</code> en JSON dans <code>json</code>, un texte. Puis écris-le dans le fichier \"voix.json\".",
      montre: ["// voix : une List<Voix>", "@"],
      reponses: ["string json = JsonSerializer.Serialize(voix);\nFile.WriteAllText(\"voix.json\", json);", "var json = JsonSerializer.Serialize(voix);\nFile.WriteAllText(\"voix.json\", json);"],
      faux: [
        { t: "string json = voix.ToString();\nFile.WriteAllText(\"voix.json\", json);", non: "<code>ToString</code> d'une liste ne donne que son type. Il faut la sérialiser." },
        { t: "string json = JsonSerializer.Serialize(voix);\nFile.WriteAllText(json, \"voix.json\");", non: "D'abord le nom du fichier, ensuite ce qu'on y met." },
        { t: "string json = JsonSerializer.Deserialize(voix);\nFile.WriteAllText(\"voix.json\", json);", non: "Ça, c'est le retour. Pour l'aller, on enlève le début du mot." },
        { t: "string json = JsonSerializer.Serialize(voix);\nFile.ReadAllText(\"voix.json\");", non: "« Read », c'est lire. Il n'y a encore rien à lire." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "[{\"Nom\":\"Aria\",\"Boite\":3},{\"Nom\":\"Grave\",\"Boite\":11}]", dans: ["var voix = new List<Voix> { new Voix { Nom = \"Aria\", Boite = 3 }, new Voix { Nom = \"Grave\", Boite = 11 } };", "@", "Console.WriteLine(File.ReadAllText(\"voix.json\"));", "class Voix { public string Nom { get; set; } public int Boite { get; set; } }"] },
      indices: [
        "Deux lignes : changer en texte, puis écrire le fichier.",
        "La première utilise <code>JsonSerializer</code>, la seconde <code>File</code>.",
        "<code>string json = JsonSerializer.Serialize(…);</code>, puis <code>File.WriteAllText(…, …);</code>"
      ],
      reussite: "Une liste de voix, entre deux crochets. Soupir ouvre sa petite porte, glisse le fichier contre le ressort, referme. « Ça chante un peu », dit-il, gêné. On fait semblant de ne pas entendre."
    }
  ],
  fin: "À l'autre bout du réseau, Tison lève sa feuille : toutes les voix y sont, accolades comprises, avec une seule tache de confiture. Au même instant, les lumières baissent. La salle se tait d'un coup. Trois coups, sur le sol de glace. « Commençons », dit une voix très douce.",
  acquis: "Tu sais changer un objet en texte, le reconstruire ailleurs, et mettre une collection à l'abri.",
  suite: "Pas « Reprenons ». « Commençons. » C'est la première fois qu'il le dit. Dans la fosse, cent archets se lèvent exactement ensemble, et le plus petit des cent ne grince pas. Dehors, dans tout le royaume, il fait si froid que les étoiles tintent."
};
