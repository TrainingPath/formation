/* Leçon 7 — « La Fausse Note », épisode 7 : indices à partir de 0, la bonne condition, le maximum, modifier chaque case.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "Mille tuyaux",
  decor: "coulisses",
  avant: "Deux voix ont disparu : Aria, loge 7, puis Grave, loge 13. Et ce soir-là, un tuyau du Grand Orgue s'est accordé tout seul.",
  debut: "Derrière la scène, les tuyaux s'alignent dans le noir, un numéro gravé sous chacun. « Je commence par le premier », dit Tison, et il colle l'oreille au tuyau 1. C'est le deuxième. Croche rit, couic, et s'arrête tout de suite, la main sur la bouche, comme si c'était interdit.",
  but: "Parcours les tuyaux du Grand Orgue, et trouve celui qui a changé.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Quatre tuyaux, pour commencer. Croche a noté la force de chacun sur un bout de partition. « Le numéro zéro existe, dit-elle. Il est petit, et tout le monde l'oublie. »",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["int[] tuyaux = { 12, 8, 15, 10 };", "Console.WriteLine(tuyaux[0]);", "Console.WriteLine(tuyaux[3]);", "Console.WriteLine(tuyaux.Length);"],
      reponses: ["12\n10\n4"],
      faux: [
        { t: "12\n15\n4", non: "On compte à partir de zéro : le numéro 3 est le quatrième." },
        { t: "8\n10\n4", non: "Le tout premier porte le numéro 0." },
        { t: "12\n10\n3", non: "<code>Length</code> compte les cases. Il y en a quatre, même si la dernière porte le numéro 3." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Écris un numéro sous chaque case, en commençant par 0.",
        "0, 1, 2, 3 : la case 3 est donc la dernière.",
        "La première, la dernière, et combien il y en a."
      ],
      reussite: "Douze, dix, et quatre tuyaux en tout. Tison reprend au bon endroit : le numéro 0 lui souffle une petite bulle de glace dans l'oreille.",
      trouve: "Les cases se numérotent à partir de 0."
    },
    {
      type: "toucher", code: true,
      recit: "Croche avance le long de la rangée. Un pas, une note. Un pas, une note. Au bout de la rangée, il n'y a plus de plancher.",
      demande: "Quelle condition écoute tous les tuyaux, sans tomber ?",
      montre: ["for (int i = 0; @; i++)", "{", "    Console.WriteLine(tuyaux[i]);", "}"],
      choix: [
        { t: "i <= tuyaux.Length", non: "Un pas de trop : la case numéro <code>Length</code> n'existe pas. IndexOutOfRangeException, et un long couic." },
        { t: "i < tuyaux.Length", oui: true },
        { t: "i < tuyaux.Length - 1", non: "Trop de prudence : le dernier tuyau n'est jamais écouté." },
        { t: "i < tuyaux.Count", non: "Un tableau ne connaît pas <code>Count</code>. Sa taille s'appelle autrement." }
      ],
      preuve: { lang: "csharp", sortie: "12\n8\n15\n10", dans: ["int[] tuyaux = { 12, 8, 15, 10 };", "@"] },
      indices: [
        "Il y a quatre cases, et la dernière porte le numéro 3.",
        "Il faut s'arrêter juste avant <code>Length</code>.",
        "Plus petit, strictement. Pas « plus petit ou égal »."
      ],
      reussite: "Croche écoute le dernier tuyau, un pied dans le vide, et s'arrête pile. « Tout droit, dit-elle. Rien à signaler, sauf que j'ai le vertige. Je ne le savais pas. »",
      trouve: "On parcourt un tableau avec <code>i &lt; t.Length</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Un tuyau vibre plus fort que les autres, on le sent dans le plancher. Pour le trouver, il faut garder en mémoire le plus fort entendu jusque-là, et n'en changer que pour mieux.",
      demande: "Remets les lignes en ordre, pour afficher la plus grande force.",
      montre: ["// forces : 3, 9, 4, 27, 6", "@"],
      morceaux: ["int max = forces[0];", "foreach (int f in forces) {", "    if (f > max) { max = f; }", "}", "Console.WriteLine(max);"],
      preuve: { lang: "csharp", sortie: "27", dans: ["int[] forces = { 3, 9, 4, 27, 6 };", "@"] },
      indices: [
        "Avant de commencer, il faut un premier champion.",
        "Dans la boucle, une seule question : est-ce mieux que le champion ?",
        "On n'affiche le résultat qu'une seule fois, après l'accolade."
      ],
      reussite: "Vingt-sept ! C'est le tuyau 7. Il vibre tout seul, doucement. Tison y colle l'oreille, et pâlit d'un coup. « On dirait Aria qui fredonne, dit-il. Très loin. Comme au fond d'un puits. »",
      trouve: "Le tuyau 7 vibre, et la loge d'Aria porte le numéro 7."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Des pas. Le Maestro ! « Que faites-vous ici ? — On… on règle », dis-tu. Il attend, les mains dans le dos. Il va falloir régler quelque chose, et tout de suite.",
      demande: "Avec un <code>for</code> et <code>i</code>, ajoute 1 à chaque case du tableau <code>tuyaux</code>.",
      montre: ["@", "Console.WriteLine(string.Join(\" \", tuyaux));"],
      reponses: ["for (int i = 0; i < tuyaux.Length; i++)\n{\n    tuyaux[i]++;\n}", "for (int i = 0; i < tuyaux.Length; i++)\n{\n    tuyaux[i] += 1;\n}", "for (int i = 0; i < tuyaux.Length; i++)\n{\n    tuyaux[i] = tuyaux[i] + 1;\n}", "for (int i = 0; i < tuyaux.Length; i++)\n    tuyaux[i]++;"],
      faux: [
        { t: "foreach (int t in tuyaux)\n{\n    t++;\n}", non: "Un <code>foreach</code> regarde, il ne touche pas. Pour modifier, il faut le numéro de la case." },
        { t: "for (int i = 0; i < tuyaux.Length; i++)\n{\n    i++;\n}", non: "Tu changes le numéro, pas ce qu'il y a dans la case." },
        { t: "for (int i = 1; i < tuyaux.Length; i++)\n{\n    tuyaux[i]++;\n}", non: "Tu as oublié le numéro zéro. Tout le monde l'oublie." },
        { t: "for (int i = 0; i <= tuyaux.Length; i++)\n{\n    tuyaux[i]++;\n}", non: "Un pas de trop, et tu tombes de la rangée, sous ses yeux." }
      ],
      preuve: { lang: "csharp", affiche: true, sortie: "13 9 16 11", dans: ["int[] tuyaux = { 12, 8, 15, 10 };", "@"] },
      indices: [
        "Pour changer une case, il faut l'appeler par son numéro.",
        "De 0 jusqu'à la dernière, avec <code>i &lt; tuyaux.Length</code>.",
        "Dans la boucle, une seule chose : <code>tuyaux[i]</code>, et un de plus."
      ],
      reussite: "Le Maestro ferme les yeux, écoute, sourit. « Plus juste, même. Vous avez du talent. » Et le pire, c'est que ça te fait plaisir."
    }
  ],
  fin: "Vous attendez que ses pas s'éloignent. « Tuyau 7, loge 7, compte Croche. Tuyau 13, loge 13. » Un tuyau pour chaque loge. Deux cent quarante conduits, qui montent dans la glace. C'est toi qui les as partagés, il y a quelques jours. Le calcul était juste.",
  acquis: "Tu sais parcourir un tableau sans tomber, garder le meilleur, et changer chaque case.",
  suite: "« Il faut prévenir le Maestro, dis-tu. — Il faut surtout comprendre la machine », dit Soupir, et tout le monde se retourne : d'habitude, il ne propose rien. Devant le clavier, douze leviers sans étiquette. Chacun déclenche un geste. Personne ne sait lequel."
};
