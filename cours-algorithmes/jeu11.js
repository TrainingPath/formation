/* Jour 11 — « Le Vol des étoiles », épisode 11 : RÉPÉTER … JUSQU'À, au moins un tour, la condition d'arrêt.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Toc, toc, toc",
  decor: "puits",
  avant: "Au fond du puits, une porte s'est ouverte avec le nombre 465. Zénith n'a pourtant que 464 étoiles. « Elle s'est trompée d'une », a dit une voix.",
  debut: "Une deuxième porte, sans poignée. Juste un heurtoir en forme de lune, couvert de poussière : personne n'a frappé ici depuis trente ans. « On pourrait repartir », propose Tison, qui recule déjà. De l'autre côté, quelqu'un marche. Des pas légers. Presque contents.",
  but: "Frappe jusqu'à ce qu'on t'ouvre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a déjà donné cinq coups de queue contre le bois, sans le vouloir. Les lucioles, elles, suivent leur propre recette.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["coups ← 5", "RÉPÉTER", "    Écrire(\"Toc\")", "    coups ← coups + 1", "JUSQU'À coups >= 3", "Écrire(\"Silence.\")"],
      reponses: ["Toc\nSilence."],
      faux: [
        { t: "Silence.", non: "La question n'est posée qu'à la fin : on frappe donc toujours au moins une fois." },
        { t: "Toc\nToc\nToc\nSilence.", non: "Après le premier tour, <code>coups</code> vaut 6 : la condition d'arrêt est déjà vraie." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "On entre dans <code>RÉPÉTER</code> sans qu'on nous pose de question.",
        "Au bout du premier tour, que vaut <code>coups</code> ?",
        "6 est bien au moins 3 : on s'arrête là."
      ],
      reussite: "Toc. Un seul. Puis le silence. Puis, de l'autre côté : toc. « On nous a répondu », chuchote Tison, qui aurait préféré que non.",
      trouve: "<code>RÉPÉTER</code> pose sa question à la fin : au moins un tour, toujours."
    },
    {
      type: "toucher", code: true,
      recit: "« Il y a quelqu'un ? » écrivent les lucioles dans l'air. Il faut recommencer jusqu'à ce que la réponse soit oui. Pas avant. Pas après.",
      demande: "Choisis la condition qui arrête la répétition.",
      montre: ["RÉPÉTER", "    Écrire(\"Il y a quelqu'un ?\")", "    Lire(reponse)", "JUSQU'À @"],
      choix: [
        { t: "reponse ≠ \"oui\"", non: "Ça, c'est quand il faut continuer. Ici, on dit quand s'arrêter." },
        { t: "reponse = \"oui\"", oui: true },
        { t: "reponse ← \"oui\"", non: "La flèche répondrait à la place de la porte." },
        { t: "reponse = \"non\"", non: "Tu repartirais au premier non. Il ne faut pas se décourager si vite." }
      ],
      preuve: { lang: "pseudo", entree: "non\npeut-être\noui", sortie: "Il y a quelqu'un ?\n⌨ non\nIl y a quelqu'un ?\n⌨ peut-être\nIl y a quelqu'un ?\n⌨ oui" },
      indices: [
        "<code>TANT QUE</code> dit quand continuer. <code>JUSQU'À</code> dit quand s'arrêter.",
        "On s'arrête quand la réponse est la bonne.",
        "Un seul signe <code>=</code>, et le mot attendu entre guillemets."
      ],
      reussite: "« Non », dit la voix. « Peut-être », dit la voix. Un petit rire. « Bon, d'accord : oui. »",
      trouve: "Après <code>JUSQU'À</code>, on écrit la condition d'arrêt."
    },
    {
      type: "ordonner", code: true,
      recit: "La porte s'entrouvre sur une odeur de cire et de thé. « Asseyez-vous ! Du thé ? Une lampe ? Rien ? » La question revient, encore et encore, tant qu'on ne répond pas « rien ».",
      demande: "Remets la conversation dans l'ordre. Le choix 3 l'arrête.",
      morceaux: ["RÉPÉTER", "    Écrire(\"1. Du thé  2. Une lampe  3. Rien\")", "    Lire(choix)", "JUSQU'À choix = 3", "Écrire(\"Alors, parlons.\")"],
      preuve: { lang: "pseudo", entree: "1\n2\n3", sortie: "1. Du thé  2. Une lampe  3. Rien\n⌨ 1\n1. Du thé  2. Une lampe  3. Rien\n⌨ 2\n1. Du thé  2. Une lampe  3. Rien\n⌨ 3\nAlors, parlons." },
      indices: [
        "On propose, puis on écoute.",
        "Les deux se répètent : ils vont entre <code>RÉPÉTER</code> et <code>JUSQU'À</code>.",
        "La dernière phrase n'est dite qu'une fois, tout à la fin."
      ],
      reussite: "Te voilà avec une tasse brûlante, une petite lampe sur les genoux, et Tison endormi dans la boîte à sucre.",
      trouve: "Un menu s'affiche au moins une fois : c'est fait pour <code>RÉPÉTER</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Dis-moi un nombre de un à trente, demande la voix dans l'ombre. C'est important. J'ai tout mon temps. » Tison, sans ouvrir les yeux, répond zéro.",
      demande: "Redemande <code>n</code> avec <code>Lire</code>, jusqu'à ce qu'il soit entre 1 et 30. Trois lignes.",
      reponses: ["RÉPÉTER\n    Lire(n)\nJUSQU'À n >= 1 ET n <= 30"],
      faux: [
        { t: "RÉPÉTER\n    Lire(n)\nJUSQU'À n < 1 OU n > 30", non: "Tu décris les mauvaises réponses : on s'arrêterait à la première. Dis quand le nombre est bon." },
        { t: "RÉPÉTER\n    Lire(n)\nJUSQU'À n >= 1 OU n <= 30", non: "Tous les nombres font au moins l'un des deux. Il faut les deux à la fois." },
        { t: "TANT QUE n < 1 OU n > 30 FAIRE\n    Lire(n)\nFINTANTQUE", non: "<code>TANT QUE</code> regarde <code>n</code> avant de l'avoir lu une seule fois." },
        { t: "RÉPÉTER\n    Lire(n)", non: "Il manque la dernière ligne : celle qui dit quand s'arrêter." }
      ],
      preuve: { lang: "pseudo", entree: "0\n99\n30", dans: ["@", "Écrire(\"Va pour \", n, \".\")"], sortie: "⌨ 0\n⌨ 99\n⌨ 30\nVa pour 30." },
      indices: [
        "On lit d'abord, on vérifie ensuite : au moins un tour.",
        "La condition décrit une bonne réponse, pas une mauvaise.",
        "Au moins 1, et au plus 30 : deux comparaisons, reliées par <code>ET</code>."
      ],
      reussite: "Zéro. Quatre-vingt-dix-neuf. « Trente ! » bâille enfin Tison. « Trente », répète la voix, très doucement. Et quelqu'un s'avance dans la lumière."
    }
  ],
  fin: "Il a le visage de Zénith. Le même nez, les mêmes yeux, avec un sourire au milieu, et de la suie partout. « Nadir, dit-il. Son frère. On est nés la même nuit. Elle regarde en haut, moi en bas. » Il baisse la voix. « Ne lui dis pas que je suis content. »",
  acquis: "Tu sais répéter jusqu'à une condition d'arrêt, et choisir entre POUR, TANT QUE et RÉPÉTER.",
  suite: "Derrière lui, l'atelier s'étend à perte de vue. Et partout, sur des étagères, des lumières. Des centaines. Rangées, étiquetées, numérotées. Tison se réveille d'un coup. « C'est lui, souffle-t-il. C'est lui, le voleur. »"
};
