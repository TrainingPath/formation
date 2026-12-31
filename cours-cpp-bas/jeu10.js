/* Leçon 10 — « Escarbille et Escarbille », épisode 10 : new[], delete[], bornes, taille connue à l'exécution.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Un rang de cordes",
  decor: "forge",
  avant: "Un cœur plein n'est qu'un caillou. Pour qu'il batte, il lui faut un rang de cordes. Mais combien ?",
  debut: "« Vingt et une », dit enfin Escarbille, qui a compté sur les doigts de l'autre. « On n'aurait pas pu le savoir d'avance », dit Tenaille. C'est toute la question : forger un rang, d'un seul tenant, sans connaître sa longueur avant de commencer. « Et ce qui se forge en rang, ajoute-t-il, se refond en <em>rang</em>. »",
  but: "Tends les cordes du second cœur.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On s'exerce avec un petit rang. Chaque corde est plus tendue que la précédente. Un rang forgé s'utilise comme n'importe quel tableau.",
      demande: "On tape : <code>4</code>. Qu'affiche ce programme ?",
      montre: ["int n;", "std::cin >> n;", "int* cordes = new int[n];", "for (int i = 0; i < n; i++) cordes[i] = i * 10;", "std::cout << cordes[n - 1] << \"\\n\";", "delete[] cordes;"],
      reponses: ["30"],
      faux: [
        { t: "40", non: "La dernière case porte le numéro <code>n - 1</code>." },
        { t: "10", non: "<code>cordes[n - 1]</code>, c'est la dernière, pas la deuxième." },
        { t: "0 10 20 30", non: "On n'affiche qu'une corde." }
      ],
      preuve: { lang: "cpp", entree: "4" },
      indices: [
        "Quatre cordes, numérotées de 0 à 3.",
        "Chacune vaut dix fois son numéro.",
        "On affiche la dernière."
      ],
      reussite: "Trente. Tu pinces la dernière corde. Un son très clair monte dans la cheminée. En haut, quelqu'un, très loin, demande ce que c'est.",
      trouve: "<code>new int[n]</code> : un rang dont la taille se décide en route."
    },
    {
      type: "toucher", code: true,
      recit: "On refond l'essai. Tenaille tend l'oreille : un seul geste est le bon. Avec les autres, on n'emporte que la première corde, et les suivantes restent à vibrer dans la montagne.",
      demande: "Quelle ligne rend tout le rang ?",
      montre: ["int* cordes = new int[4];", "cordes[0] = 7;", "std::cout << cordes[0] << \"\\n\";", "@"],
      choix: [
        { t: "delete cordes;", non: "Sans crochets, c'est le geste pour <em>un</em> objet. Le rang n'est pas d'accord." },
        { t: "delete[] cordes;", oui: true },
        { t: "delete cordes[];", non: "Les crochets sont au mauvais endroit : juste après le mot." },
        { t: "cordes = nullptr;", non: "Tu oublies où elles sont. Elles, elles sont toujours là." }
      ],
      preuve: { lang: "cpp", sortie: "7" },
      indices: [
        "Forgé avec des crochets, refondu avec des crochets.",
        "Ils se collent au mot <code>delete</code>.",
        "Et pas de nombre dedans : la montagne sait combien."
      ],
      reussite: "Les quatre cordes repartent ensemble, dans un accord. La montagne fredonne. C'est la première fois que Tison l'entend chanter.",
      trouve: "<code>new[]</code> se défait avec <code>delete[]</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Le vrai rang, à présent. Vingt et une cordes. Tison les accorde une par une, très concentré. Et puis, dans l'élan, il en accorde une vingt-deuxième.",
      demande: "À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "int* cordes = new int[21];", non: "Vingt et une cordes : de 0 à 20." },
        { t: "cordes[0] = 5;", non: "La première." },
        { t: "cordes[20] = 5;", non: "La dernière." },
        { t: "std::cout << cordes[20] << \"\\n\";", non: "On écoute la dernière. Elle est juste." },
        { t: "cordes[21] = 5;", oui: true },
        { t: "delete[] cordes;", non: "Le bon geste, au bon moment. Encore faut-il y arriver." }
      ],
      preuve: { lang: "cpp", sortie: "5", exception: "heap-buffer-overflow" },
      indices: [
        "Vingt et une cordes : quel est le dernier numéro ?",
        "On commence à zéro.",
        "Il y a une ligne qui va un cran trop loin."
      ],
      reussite: "Il a accordé quelque chose. Personne ne saura jamais quoi. Quelque part dans la montagne, une porte s'est mise à jouer du violon.",
      trouve: "Un rang de <code>n</code> s'arrête à <code>n - 1</code>, sur le tas aussi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence, sans Tison. <code>n</code> est écrit à la craie sur l'enclume. Tenaille t'a rendu le marteau.",
      demande: "Forge un rang de <code>n</code> entiers, et garde son adresse dans un pointeur nommé <code>cordes</code>.",
      montre: ["@", "for (int i = 0; i < n; i++) cordes[i] = 72;", "std::cout << cordes[n - 1] << \"\\n\";", "delete[] cordes;"],
      reponses: [
        "int* cordes = new int[n];",
        "int* cordes = new int[n]{};",
        "int* cordes = new int[n]();",
        "auto* cordes = new int[n];",
        "auto cordes = new int[n];"
      ],
      faux: [
        { t: "int* cordes = new int(n);", non: "Des parenthèses : <em>une</em> corde, qui vaut <code>n</code>. Il en faut <code>n</code>." },
        { t: "int cordes = new int[n];", non: "Une adresse se garde dans un pointeur." },
        { t: "int cordes[n] = new int[n];", non: "L'un ou l'autre. À gauche, un simple pointeur suffit." },
        { t: "int* cordes = new int;", non: "Une seule corde, à côté de vingt places vides." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "72", dans: ["int n = 21;", "@"] },
      indices: [
        "À gauche, un pointeur vers des entiers.",
        "À droite, le mot qui forge, le type, et le nombre.",
        "Le nombre se met entre crochets."
      ],
      reussite: "Vingt et une cordes, d'un seul tenant. Tenaille souffle dessus. Et le cœur, tout seul, sur l'enclume, se met à battre."
    }
  ],
  fin: "Poum. Poum. Personne n'ose bouger. Un cœur tout neuf, fait main, qui ne bat pour personne. Les deux Escarbille s'approchent, à petits pas. « C'est pour qui ? » demandent-elles. Aucune des deux ne sait laquelle est la copie. Toi non plus. Tenaille non plus.",
  acquis: "Tu sais forger un rang de la longueur qu'il faut, et le refondre d'un coup.",
  suite: "Tison, lui, a fini de lire le contrat. Il lui a fallu quatre jours. Il lève la tête, et il ne plaisante plus. « Il y a une ligne, en bas, dit-il. <em>Copie garantie vingt et un jours.</em> » On est le dixième."
};
