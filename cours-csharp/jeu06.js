/* Leçon 6 — « La Fausse Note », épisode 6 : le compteur oublié, un for qui descend, continue et break, écrire un for.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Reprenons",
  decor: "scene",
  decorFin: "salle3",
  avant: "L'enquête piétine, et le concert approche. Le Maestro fait répéter l'orchestre, encore et encore, sans jamais dire quand ça s'arrête.",
  debut: "« Reprenons. » C'est son mot préféré. Il le dit sans élever la voix, et cent automates repartent de la première mesure, le ressort fumant. Au premier balcon, Grave attend son tour : une seule note, à la toute fin, si basse qu'elle décroche les avalanches. « Reprenons », dit le Maestro.",
  but: "Apprends aux automates à recommencer juste ce qu'il faut, et pas une fois de plus.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Contretemps est coincé sur la première mesure depuis une heure. Il la rejoue, la rejoue, et s'enfonce doucement dans le plancher. Il manque une ligne à sa boucle.",
      demande: "Quelle ligne le fait avancer jusqu'à la mesure 3, puis s'arrêter ?",
      montre: ["int mesure = 1;", "while (mesure <= 3)", "{", "    Console.WriteLine($\"Mesure {mesure}\");", "    @", "}"],
      choix: [
        { t: "mesure = 1;", non: "Tu le renvoies au début à chaque tour. C'est justement son problème." },
        { t: "mesure--;", non: "Il recule. Et zéro est plus petit que 3, et moins un aussi…" },
        { t: "mesure + 1;", non: "Le calcul est fait, et jeté : C# refuse même cette ligne. Range le résultat." },
        { t: "mesure++;", oui: true }
      ],
      preuve: { lang: "csharp", sortie: "Mesure 1\nMesure 2\nMesure 3" },
      indices: [
        "Que faudrait-il changer pour que la condition finisse par être fausse ?",
        "La mesure doit grandir d'un à chaque tour.",
        "Il existe un raccourci pour « ajoute un » : deux signes collés."
      ],
      reussite: "« Mesure 2. Mesure 3. » Contretemps s'arrête, vacille, et dit « Aïe », pour un coup reçu ce matin. Croche l'aide à sortir du plancher.",
      trouve: "Dans un <code>while</code>, quelque chose doit changer à chaque tour."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour baisser le rideau, on compte à rebours, de quatre en quatre. C'est Soupir qui s'en charge. Il aime bien quand les choses diminuent.",
      demande: "Qu'affiche ce programme ? Écris toutes les lignes.",
      montre: ["for (int i = 10; i > 0; i -= 4)", "{", "    Console.WriteLine(i);", "}", "Console.WriteLine(\"Rideau.\");"],
      reponses: ["10\n6\n2\nRideau."],
      faux: [
        { t: "10\n6\n2\n-2\nRideau.", non: "Avant chaque tour, C# demande : est-ce plus grand que 0 ? Moins deux ne passe pas." },
        { t: "10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nRideau.", non: "Regarde la troisième partie du <code>for</code> : on enlève 4 à chaque fois, pas 1." },
        { t: "6\n2\nRideau.", non: "Le premier tour se joue avec la valeur de départ : 10." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Trois parties : le départ, la condition, le pas.",
        "On part de 10, et on enlève 4 après chaque tour.",
        "10, puis 6, puis 2. Et ensuite ? On sort, et le rideau tombe."
      ],
      reussite: "« Dix. Six. Deux. Rideau. » Le velours descend, et s'arrête à deux doigts du sol. Soupir regarde l'espace qui reste. « On n'arrive jamais tout à fait à zéro », dit-il.",
      trouve: "Un <code>for</code> : le départ, la condition, le pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Croche écoute le souffle de chaque dragon, l'un après l'autre. Un nombre négatif, c'est un dragon qui boude : elle passe. Quatre-vingt-dix-neuf, c'est le signal : on s'arrête là.",
      demande: "Qu'affiche ce programme ? Écris toutes les lignes.",
      montre: ["int[] souffles = { 5, -1, 8, 99, 0 };", "foreach (int s in souffles)", "{", "    if (s < 0) { continue; }", "    if (s == 99) { break; }", "    Console.WriteLine(s);", "}"],
      reponses: ["5\n8"],
      faux: [
        { t: "5\n8\n0", non: "<code>break</code> quitte la boucle pour de bon. Ce qui vient après 99 n'est jamais lu." },
        { t: "5", non: "<code>continue</code> ne quitte pas la boucle : il saute seulement ce tour-là." },
        { t: "5\n-1\n8", non: "Pour -1, <code>continue</code> passe au suivant avant l'affichage." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Prends les nombres un par un, et pose-leur les deux questions.",
        "<code>continue</code> passe au nombre suivant. <code>break</code> arrête tout.",
        "Deux nombres seulement arrivent jusqu'à l'affichage."
      ],
      reussite: "Cinq. Huit. Quatre-vingt-dix-neuf, stop. Personne n'a écouté le dernier : loge 13, un souffle à zéro. Croche lève les yeux vers le balcon.",
      trouve: "<code>continue</code> saute un tour, <code>break</code> arrête la boucle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Reprenons », dit le Maestro. « Combien de fois ? » demandes-tu. C'est la première fois que quelqu'un pose la question. Tout l'orchestre retient son ressort.",
      demande: "Avec un <code>for</code> et <code>i</code>, affiche <code>Reprise 1</code>, <code>Reprise 2</code>, puis <code>Reprise 3</code>. Et rien de plus.",
      reponses: ["for (int i = 1; i <= 3; i++)\n{\n    Console.WriteLine($\"Reprise {i}\");\n}", "for (int i = 1; i < 4; i++)\n{\n    Console.WriteLine($\"Reprise {i}\");\n}", "for (int i = 1; i <= 3; i++)\n{\n    Console.WriteLine(\"Reprise \" + i);\n}", "for (int i = 1; i <= 3; i++)\n    Console.WriteLine($\"Reprise {i}\");", "for (int i = 0; i < 3; i++)\n{\n    Console.WriteLine($\"Reprise {i + 1}\");\n}"],
      faux: [
        { t: "for (int i = 1; i < 3; i++)\n{\n    Console.WriteLine($\"Reprise {i}\");\n}", non: "Il manque la troisième : 3 n'est pas plus petit que 3." },
        { t: "for (int i = 0; i <= 3; i++)\n{\n    Console.WriteLine($\"Reprise {i}\");\n}", non: "Tu commences à la reprise zéro. Contretemps va encore s'enfoncer." },
        { t: "for (int i = 1, i <= 3, i++)\n{\n    Console.WriteLine($\"Reprise {i}\");\n}", non: "Les trois parties d'un <code>for</code> se séparent avec des points-virgules." },
        { t: "for (int i = 1; i <= 3; i++);\n{\n    Console.WriteLine($\"Reprise {i}\");\n}", non: "Un point-virgule de trop, juste après la parenthèse : la boucle tourne à vide." },
        { t: "for (int i = 1; i <= 3; i++)\n{\n    Console.WriteLine(\"Reprise {i}\");\n}", non: "Sans <code>$</code>, les accolades s'affichent telles quelles." }
      ],
      preuve: { lang: "csharp", sortie: "Reprise 1\nReprise 2\nReprise 3" },
      indices: [
        "On connaît le nombre de tours : c'est un <code>for</code>.",
        "De 1 jusqu'à 3 compris, un par un.",
        "<code>for (int i = 1; i &lt;= 3; i++) {</code>, puis l'affichage avec <code>$\"…{i}\"</code>."
      ],
      reussite: "Trois reprises, et le silence. Les automates se posent, fumants, reconnaissants. Le Maestro regarde sa baguette comme si elle l'avait trahi. « …Bien, dit-il. La note finale. Grave ? »"
    }
  ],
  fin: "Le vieux dragon se lève, gonfle la poitrine, ouvre une gueule profonde comme une cave. Les lustres se préparent à trembler. Rien. Pas un souffle, pas un flocon qui bouge. Grave regarde ses pattes, puis sa loge, puis toi. Et sur le velours du balcon, un fil blanc.",
  acquis: "Tu sais répéter un nombre de fois précis, sauter un tour, et sortir d'une boucle au bon moment.",
  suite: "« Encore ce courant d'air ! » dit le Maestro, navré. Dans son dos, derrière le rideau, le Grand Orgue ronronne. Un de ses mille tuyaux vient de s'accorder tout seul. « Ils sont numérotés, chuchote Croche. Il suffirait de les écouter un par un. »"
};
