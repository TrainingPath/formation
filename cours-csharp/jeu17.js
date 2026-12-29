/* Leçon 17 — « La Fausse Note », épisode 17 : WriteAllText écrase, AppendAllText ajoute, lire et découper, vérifier avant de lire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Par en dessous",
  decor: "coulisses",
  avant: "Le Maestro vole les voix, et sa machine marche parce que tu l'as réparée. Le Souffleur vous a sortis de la cave par une trappe.",
  debut: "Sous la scène, il y a un autre opéra : des couloirs, des échelles, des biscuits. Le Souffleur y vit depuis toujours. Là-haut, le Maestro annonce que les voleurs de voix sont démasqués : c'est vous. On colle des affiches avec vos portraits. Celui de Tison est très ressemblant. Il en veut une.",
  but: "Mets la main sur la partition du Grand Concert, et lis ce qu'elle prépare.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La partition ne quitte jamais le pupitre du Maestro. Croche la recopie, page après page, par un trou du plancher. Le soir, vous ouvrez la copie. Elle est très courte.",
      demande: "Qu'y a-t-il dans la copie ? Écris ce qu'affiche ce programme.",
      montre: ["File.WriteAllText(\"copie.txt\", \"première page\");", "File.WriteAllText(\"copie.txt\", \"dernière page\");", "Console.WriteLine(File.ReadAllText(\"copie.txt\"));"],
      reponses: ["dernière page"],
      faux: [
        { t: "première page\ndernière page", non: "<code>WriteAllText</code> ne complète pas : il efface tout ce qu'il y avait, et recommence." },
        { t: "première page", non: "La deuxième ligne est passée par là, et n'a rien laissé de la première." },
        { t: "première pagedernière page", non: "Rien ne se colle à la suite. Le fichier est remplacé, entièrement." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Que fait <code>WriteAllText</code> d'un fichier qui existe déjà ?",
        "C'est comme ranger une nouvelle valeur dans une variable.",
        "Seule la dernière écriture reste."
      ],
      reussite: "Cent pages recopiées, une seule survivante. Chaque fois, tout s'efface et on recommence. « On dirait lui », dit Soupir, en regardant le plafond.",
      trouve: "<code>File.WriteAllText</code> remplace tout le contenu du fichier."
    },
    {
      type: "toucher", code: true,
      recit: "Croche se remet à plat ventre, sans une plainte. Cette fois, chaque page doit venir se poser sous la précédente. Contretemps tient la lampe, avec une page de retard.",
      demande: "Quelle méthode ajoute la page 2 sans effacer la page 1 ?",
      montre: ["File.WriteAllText(\"copie.txt\", \"page 1\\n\");", "@", "Console.Write(File.ReadAllText(\"copie.txt\"));"],
      choix: [
        { t: "File.WriteAllText(\"copie.txt\", \"page 2\\n\");", non: "Encore celle qui efface tout. Adieu, page 1." },
        { t: "File.AppendAllText(\"copie.txt\", \"page 2\\n\");", oui: true },
        { t: "File.ReadAllText(\"copie.txt\", \"page 2\\n\");", non: "« Read », c'est lire. On n'écrit rien avec ça." },
        { t: "File.Add(\"copie.txt\", \"page 2\\n\");", non: "Celle-là n'existe pas. « Ajouter au bout », pour un fichier, porte un autre nom." }
      ],
      preuve: { lang: "csharp", sortie: "page 1\npage 2" },
      indices: [
        "Trois de ces méthodes existent. Une seule ajoute.",
        "« Ajouter à la suite », en anglais, commence par « ap ».",
        "<code>AppendAllText</code> : ajouter tout ce texte, à la fin."
      ],
      reussite: "Page 1, page 2, page 3. La copie s'épaissit. Au-dessus de vos têtes, on entend gratter une plume. Le Maestro corrige, lui aussi. Il corrige toujours.",
      trouve: "<code>File.AppendAllText</code> ajoute à la fin, sans effacer."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Voilà la partition complète. Trois colonnes : la mesure, qui joue, et quoi. Un seul instrument t'intéresse, et il n'a qu'une seule note, tout à la fin.",
      demande: "Qu'affiche ce programme ?",
      montre: ["// partition.txt :", "//   98;violons;ré", "//   99;tous;do", "//   100;orgue;silence", "foreach (string ligne in File.ReadAllLines(\"partition.txt\"))", "{", "    string[] champs = ligne.Split(';');", "    if (champs[1] == \"orgue\")", "    {", "        int mesure = int.Parse(champs[0]);", "        Console.WriteLine($\"{mesure + 1} : {champs[2]}\");", "    }", "}"],
      reponses: ["101 : silence"],
      faux: [
        { t: "100 : silence", non: "Regarde bien ce qu'il y a entre les accolades : la mesure, et un de plus." },
        { t: "1001 : silence", non: "<code>int.Parse</code> en a fait un vrai nombre : <code>+ 1</code> additionne." },
        { t: "101 : orgue", non: "Les morceaux se numérotent à partir de 0. Le numéro 2 est le troisième." },
        { t: "99 : ré\n100 : do\n101 : silence", non: "Le <code>if</code> ne laisse passer qu'une seule ligne : celle de l'orgue." }
      ],
      preuve: { lang: "csharp", dans: ["File.WriteAllLines(\"partition.txt\", new[] { \"98;violons;ré\", \"99;tous;do\", \"100;orgue;silence\" });", "@"] },
      indices: [
        "Trois lignes entrent dans la boucle. Combien passent le <code>if</code> ?",
        "<code>champs</code> contient « 100 », « orgue » et « silence », numérotés 0, 1, 2.",
        "100 et 1, additionnés. Deux points. Puis le troisième morceau."
      ],
      reussite: "Mesure 101 : après la fin. L'orgue ne joue rien d'autre que le silence, et une petite note en marge dit : « pour toujours ». Personne n'a envie de la relire.",
      trouve: "Après la dernière mesure, l'orgue joue le silence. Pour toujours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au fond d'une armoire du Souffleur, un carton : « 1124, premier concert ». Il est peut-être vide. Autant vérifier avant d'y mettre la main : la dernière fois, il y avait une souris.",
      demande: "Si \"1124.txt\" existe, affiche chaque <code>ligne</code> du fichier, avec un <code>foreach</code>. Sinon, affiche \"Rien\".",
      reponses: ["if (File.Exists(\"1124.txt\"))\n{\n    foreach (string ligne in File.ReadAllLines(\"1124.txt\"))\n    {\n        Console.WriteLine(ligne);\n    }\n}\nelse\n{\n    Console.WriteLine(\"Rien\");\n}", "if (File.Exists(\"1124.txt\"))\n{\n    foreach (var ligne in File.ReadAllLines(\"1124.txt\"))\n    {\n        Console.WriteLine(ligne);\n    }\n}\nelse\n{\n    Console.WriteLine(\"Rien\");\n}", "if (File.Exists(\"1124.txt\"))\n{\n    foreach (string ligne in File.ReadAllLines(\"1124.txt\")) Console.WriteLine(ligne);\n}\nelse\n{\n    Console.WriteLine(\"Rien\");\n}"],
      faux: [
        { t: "foreach (string ligne in File.ReadAllLines(\"1124.txt\"))\n{\n    Console.WriteLine(ligne);\n}", non: "Et si le carton est vide ? Tout s'écroule. Vérifie d'abord qu'il existe." },
        { t: "if (File.Exists(\"1124.txt\"))\n{\n    foreach (string ligne in File.ReadAllText(\"1124.txt\"))\n    {\n        Console.WriteLine(ligne);\n    }\n}\nelse\n{\n    Console.WriteLine(\"Rien\");\n}", non: "<code>ReadAllText</code> donne un seul grand texte. Tu veux un tableau de lignes." },
        { t: "if (File.Exists(\"1124.txt\"))\n{\n    Console.WriteLine(File.ReadAllLines(\"1124.txt\"));\n}\nelse\n{\n    Console.WriteLine(\"Rien\");\n}", non: "Tu affiches le tableau d'un bloc, et C# n'en montre que le type. Parcours-le." },
        { t: "if (File.Exists(\"1124.txt\"))\n{\n    foreach (string ligne in File.ReadAllLines(\"1124.txt\"))\n    {\n        Console.WriteLine(ligne);\n    }\n}\nConsole.WriteLine(\"Rien\");", non: "Même quand le fichier est là, tu annonces « Rien » à la fin. Il manque un « sinon »." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "99;violon;do dièse\n100;salle;rires\nRien", dans: ["File.WriteAllLines(\"1124.txt\", new[] { \"99;violon;do dièse\", \"100;salle;rires\" });", "for (int essai = 0; essai < 2; essai++) {", "@", "File.Delete(\"1124.txt\"); }"] },
      indices: [
        "Un <code>if</code>, une boucle dedans, puis un <code>else</code>.",
        "La question « existe-t-il ? » se pose à <code>File</code>. Les lignes aussi.",
        "<code>if (File.Exists(…)) {</code>, puis <code>foreach (string ligne in File.ReadAllLines(…))</code>"
      ],
      reussite: "Mesure 99, violon : do dièse. Mesure 100, salle : rires. Le carton est vide, maintenant. Croche a pâli, si le cuivre peut pâlir. « C'est là qu'il s'est trompé, dit-elle. Le petit. »"
    }
  ],
  fin: "Une seule note à côté, le soir du premier concert, et toute une salle qui rit. Il avait sept ans. Il s'appelait S. Soupir secoue la tête : pas lui. « Sordino », souffle le noir. Personne ne bouge. Là-haut, des pas traversent la scène, et s'arrêtent juste au-dessus de vous.",
  acquis: "Tu sais écrire, compléter et relire un fichier, et vérifier qu'il existe avant d'y toucher.",
  suite: "« Reprenons », dit la voix, à travers le plancher. Les pas s'éloignent. Croche se remet à respirer. « Les boîtes, dit-elle. Il les a montées dans sa loge. Quinze boîtes pareilles, sans un nom dessus. Il faudra savoir laquelle est à qui. Du premier coup. »"
};
