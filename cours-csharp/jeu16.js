/* Leçon 16 — « La Fausse Note », épisode 16 : FormatException, le bon catch, finally, rattraper une conversion ratée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Format incorrect",
  decor: "boites",
  avant: "Dans la cave, quinze boîtes à musique. Treize gardent une voix volée. La dernière attend celle de Tison. Et le Maestro vient d'entrer.",
  debut: "« C'est vous, dit Croche. — C'est moi », dit-il, comme on donne l'heure. Il prend la boîte vide, et souffle la poussière qui n'y est pas. « Le soir du concert, ils chanteront tous. L'orgue gardera tout. Plus jamais une fausse note. Plus jamais rien. » Il tourne la manivelle vers Tison. « Chante. »",
  but: "Protège Tison, et découvre ce que les boîtes ne supportent pas.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison chante. Fort, faux, et de tout son cœur. La boîte écoute, cherche à quelle note ça ressemble, et n'en trouve aucune. Elle essaie quand même de convertir.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["string chant = \"la la COUAC\";", "try", "{", "    int note = int.Parse(chant);", "    Console.WriteLine(\"Enfermé.\");", "}", "catch (FormatException)", "{", "    Console.WriteLine(\"Format incorrect.\");", "}", "Console.WriteLine(\"La boîte fume.\");"],
      reponses: ["Format incorrect.\nLa boîte fume."],
      faux: [
        { t: "Enfermé.\nLa boîte fume.", non: "« la la COUAC » n'est pas un nombre. La conversion échoue, et la ligne suivante est sautée." },
        { t: "Format incorrect.", non: "Une fois l'erreur rattrapée, le programme continue après les accolades." },
        { t: "Enfermé.\nFormat incorrect.\nLa boîte fume.", non: "Dès que <code>Parse</code> échoue, on quitte le <code>try</code>, sans finir." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "<code>int.Parse</code> peut-il faire un nombre de ce texte-là ?",
        "Quand une exception part, le reste du <code>try</code> est abandonné.",
        "On passe par le <code>catch</code>, puis la vie continue."
      ],
      reussite: "Crac. Une fumée noire, une odeur de sucre brûlé. Le Maestro regarde la boîte, livide. « Aucune n'a jamais refusé une voix. » Tison salue, une patte sur le cœur. « Un bis ? »",
      trouve: "Une boîte ne sait garder que des notes justes. Une fausse la casse."
    },
    {
      type: "toucher", code: true,
      recit: "Il recule, tend la main derrière lui, et cherche une autre boîte sur l'étagère. Une seizième. Il n'y en a que quinze. Ses doigts se referment sur le vide.",
      demande: "Quel <code>catch</code> le rattrape ?",
      montre: ["int[] boites = new int[15];", "try", "{", "    Console.WriteLine(boites[15]);", "}", "@"],
      choix: [
        { t: "catch (FormatException) { Console.WriteLine(\"Rattrapé.\"); }", non: "Celui-là attrape les conversions ratées. Ici, on n'a rien converti." },
        { t: "catch (NullReferenceException) { Console.WriteLine(\"Rattrapé.\"); }", non: "Le tableau existe bel et bien. C'est la case qui n'existe pas." },
        { t: "catch (IndexOutOfRangeException) { Console.WriteLine(\"Rattrapé.\"); }", oui: true },
        { t: "catch (DivideByZeroException) { Console.WriteLine(\"Rattrapé.\"); }", non: "Personne n'a divisé quoi que ce soit." }
      ],
      preuve: { lang: "csharp", sortie: "Rattrapé." },
      indices: [
        "Quinze cases, numérotées de 0 à 14.",
        "On demande la case 15 : c'est hors du tableau.",
        "« Indice hors des limites », en anglais."
      ],
      reussite: "Croche, sans réfléchir, le rattrape par la manche. Il la regarde. Il a l'air d'avoir oublié ce que ça fait. Puis il retire son bras, et défroisse le tissu, longuement.",
      trouve: "Chaque <code>catch</code> n'attrape que sa sorte d'exception."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Une seule fausse note, dit-il, et tout est gâché. Vous ne savez pas ce que c'est. » Il vacille, dans l'escalier. Quoi qu'il arrive maintenant, une chose est sûre : cette bougie va s'éteindre.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["try", "{", "    Console.WriteLine(\"Il glisse.\");", "    throw new Exception(\"marche ratée\");", "}", "catch (Exception e)", "{", "    Console.WriteLine(e.Message);", "}", "finally", "{", "    Console.WriteLine(\"La bougie s'éteint.\");", "}"],
      reponses: ["Il glisse.\nmarche ratée\nLa bougie s'éteint."],
      faux: [
        { t: "Il glisse.\nmarche ratée", non: "<code>finally</code> s'exécute dans tous les cas, même quand l'erreur a été rattrapée." },
        { t: "Il glisse.\nLa bougie s'éteint.", non: "Le <code>catch</code> attrape l'exception, et affiche le message qu'elle porte." },
        { t: "Il glisse.\nException\nLa bougie s'éteint.", non: "<code>e.Message</code>, c'est le texte donné au moment du <code>throw</code>." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Suis l'ordre : le <code>try</code>, puis le <code>catch</code>, puis le <code>finally</code>.",
        "<code>throw</code> lance une exception, avec un message dedans.",
        "Le <code>finally</code> passe toujours, erreur ou pas."
      ],
      reussite: "Il se rattrape à la rampe, et la bougie s'éteint. Dans le noir, un bruit de pas, une porte, un verrou. Et sa voix, à travers le bois : « Reprenons sans vous. »",
      trouve: "<code>finally</code> s'exécute quoi qu'il arrive."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Enfermés. La serrure demande un nombre. Tu interroges Contretemps, qui répond « jeudi ». Il faut une serrure qui supporte Contretemps, et ça, ce n'est pas gagné.",
      demande: "Essaie d'afficher <code>int.Parse(reponse)</code>. Si une <code>FormatException</code> survient, affiche \"Encore un mot !\" à la place.",
      montre: ["// reponse : ce que dit Contretemps", "@"],
      reponses: ["try\n{\n    Console.WriteLine(int.Parse(reponse));\n}\ncatch (FormatException)\n{\n    Console.WriteLine(\"Encore un mot !\");\n}", "try\n{\n    Console.WriteLine(int.Parse(reponse));\n}\ncatch (FormatException e)\n{\n    Console.WriteLine(\"Encore un mot !\");\n}", "try\n{\n    int n = int.Parse(reponse);\n    Console.WriteLine(n);\n}\ncatch (FormatException)\n{\n    Console.WriteLine(\"Encore un mot !\");\n}"],
      faux: [
        { t: "try\n{\n    Console.WriteLine(int.Parse(reponse));\n}\ncatch (FormatException)\n{\n}", non: "Tu avales l'erreur en silence. Personne ne saura pourquoi la porte reste fermée." },
        { t: "Console.WriteLine(int.Parse(reponse));\ntry\n{\n}\ncatch (FormatException)\n{\n    Console.WriteLine(\"Encore un mot !\");\n}", non: "Le danger est dehors, et le filet ne protège rien. Mets la conversion à l'intérieur." },
        { t: "try\n{\n    Console.WriteLine(int.Parse(reponse));\n}\ncatch (IndexOutOfRangeException)\n{\n    Console.WriteLine(\"Encore un mot !\");\n}", non: "Ce filet-là guette les cases qui n'existent pas. « jeudi » est une affaire de format." },
        { t: "try\n{\n    Console.WriteLine(int.Parse(reponse));\n}\nConsole.WriteLine(\"Encore un mot !\");", non: "Un <code>try</code> tout seul ne sert à rien. Il manque ce qui rattrape." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "Encore un mot !\n240", dans: ["foreach (string reponse in new[] { \"jeudi\", \"240\" }) {", "@", "}"] },
      indices: [
        "Deux blocs : celui où l'on essaie, celui où l'on rattrape.",
        "La conversion et l'affichage du nombre vont dans le premier.",
        "<code>try {</code> … <code>}</code>, puis <code>catch (FormatException) {</code> … <code>}</code>"
      ],
      reussite: "« Encore un mot ! » Contretemps réfléchit, et répond enfin à la question d'il y a une heure : « 240. » La serrure cliquette. Le verrou, lui, est de l'autre côté."
    }
  ],
  fin: "Soupir s'assoit par terre, et dit ce que personne ne voulait dire. « On a réparé sa machine. » Les loges étiquetées. Les conduits partagés. Les tuyaux accordés, le clapet, le levier. Pièce après pièce, avec application. Et c'était du beau travail.",
  acquis: "Tu sais rattraper une erreur sans tout arrêter, choisir le bon filet, et ne jamais l'avaler en silence.",
  suite: "Un grattement, sous vos pieds. Une dalle se soulève, et le noir passe la tête. Enfin, une voix passe la tête. « Entracte », souffle-t-elle. Et c'est peut-être bien une phrase à lui. « Si vous voulez bien me suivre. Pour la deuxième partie, on passe par en dessous. »"
};
