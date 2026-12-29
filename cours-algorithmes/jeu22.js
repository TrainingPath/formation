/* Jour 22 — « Le Vol des étoiles », épisode 22 : découper un problème, une tâche par bloc, le programme principal.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "La table des matières",
  decor: "observatoire10",
  avant: "Le capitaine est reparti avec une fausse pièce à conviction, et une bougie. Le vieux rouleau parle de lampes et d'allumer. Il reste neuf nuits.",
  debut: "Zénith marche en rond autour de la table. Libérer son frère, reprendre les lampes, comprendre le rouleau, tout ça avant la trentième nuit. « C'est trop », dit-elle. Tison mord dans un biscuit, le casse en quatre, et mange les morceaux un par un. Vous le regardez tous les deux.",
  but: "Découpe le problème, et retrouve le plan caché dans le rouleau.",
  etapes: [
    {
      type: "toucher",
      recit: "On écrit les tâches sur des petits papiers. Un papier, une tâche. Le capitaine, lui, avait tout mis sur le même : « S'occuper de tout. »",
      demande: "Quel papier fait un bon morceau de plan ?",
      choix: [
        { t: "Libérer Nadir, trier les lampes et prévenir la vallée.", non: "Trois tâches sur un seul papier. Si ça rate, on ne saura pas où." },
        { t: "S'occuper du problème des étoiles.", non: "C'est le problème entier, à peine reformulé. Il faut zoomer." },
        { t: "Trouver la clé d'une porte, dont on connaît le numéro.", oui: true },
        { t: "Faire ce qu'il faut pour que ça marche.", non: "Personne ne saurait par où commencer. Que reçoit-on ? Que doit-on rendre ?" }
      ],
      indices: [
        "Un bon morceau fait une seule chose.",
        "On doit savoir ce qu'il reçoit, et ce qu'il rend.",
        "L'un des papiers reçoit un numéro, et rend une clé."
      ],
      reussite: "On punaise le papier au mur. Reçoit : un numéro. Rend : une clé. « Celui-là, je peux même l'essayer tout seul », dit Tison, déjà moins inquiet.",
      trouve: "Un bloc, une tâche : on sait ce qu'il reçoit et ce qu'il rend."
    },
    {
      type: "ordonner", code: true,
      recit: "Le plan de l'évasion tient sur une carte de visite. Chaque ligne appelle un outil déjà prêt. Encore faut-il avoir la clé avant d'ouvrir la porte.",
      demande: "Remets le programme principal dans l'ordre : la porte, la clé, l'évasion.",
      morceaux: ["ALGORITHME Evasion", "DEBUT", "    porte ← trouverPorte(\"Nadir\")", "    cle ← trouverCle(porte)", "    ouvrir(porte, cle)", "FIN"],
      preuve: { lang: "pseudo", dans: ["FONCTION trouverPorte(nom : CHAINE) : ENTIER", "DEBUT", "    RETOURNER 731", "FIN", "FONCTION trouverCle(p : ENTIER) : CHAINE", "DEBUT", "    RETOURNER \"la clé de la porte \" & p", "FIN", "PROCÉDURE ouvrir(p : ENTIER, c : CHAINE)", "DEBUT", "    Écrire(\"On ouvre la porte \", p, \" avec \", c, \".\")", "FIN", "@"], sortie: "On ouvre la porte 731 avec la clé de la porte 731." },
      indices: [
        "Chaque ligne se sert de ce que la précédente a rendu.",
        "Pour trouver la clé, il faut déjà connaître la porte.",
        "On ouvre en dernier, avec les deux."
      ],
      reussite: "Trois lignes, et on comprend tout. Les détails sont ailleurs, chacun dans sa boîte. « On dirait la table des matières d'un livre », dit Zénith.",
      trouve: "Le programme principal se lit comme une table des matières."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le rouleau fait pareil. Un bloc en appelle un autre, qui en appelle un autre. Dernière suit la file du doigt. Enfin, de la patte.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["PROCÉDURE rangee(n : ENTIER)", "DEBUT", "    Écrire(\"Rangée de \", n)", "FIN", "", "PROCÉDURE triangle(n : ENTIER)", "DEBUT", "    POUR i DE 1 A n FAIRE", "        rangee(i)", "    FINPOUR", "FIN", "", "triangle(3)"],
      reponses: ["Rangée de 1\nRangée de 2\nRangée de 3"],
      faux: [
        { t: "Rangée de 3", non: "<code>triangle</code> n'appelle pas <code>rangee</code> une seule fois : il y a une boucle." },
        { t: "Rangée de 3\nRangée de 3\nRangée de 3", non: "À chaque tour, <code>rangee</code> reçoit <code>i</code>, pas <code>n</code>." },
        { t: "Rangée de i\nRangée de i\nRangée de i", non: "<code>rangee</code> reçoit la valeur de <code>i</code>, pas son nom." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Commence par la dernière ligne : c'est elle qui lance tout.",
        "<code>triangle(3)</code> fait trois tours, et appelle <code>rangee</code> à chaque tour.",
        "<code>rangee</code> reçoit 1, puis 2, puis 3."
      ],
      reussite: "Une rangée de un, une de deux, une de trois. Un bloc tout simple, et un autre qui sait s'en servir. « Qui que ce soit, dit Zénith, c'était quelqu'un de soigneux. »",
      trouve: "Un bloc peut en appeler un autre, déjà écrit et déjà vérifié."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La loupe glisse jusqu'en bas du rouleau. Le programme principal, sous la suie. Trois appels. Zénith déchiffre les deux premiers noms. Puis le troisième. Sa voix s'arrête.",
      demande: "Appelle, dans l'ordre : <code>preparer</code> avec 30, <code>allumer</code> avec 465, puis <code>accueillir</code> avec \"les étoiles\".",
      montre: ["ALGORITHME LeVolDesEtoiles", "DEBUT", "@", "FIN"],
      reponses: ["    preparer(30)\n    allumer(465)\n    accueillir(\"les étoiles\")"],
      faux: [
        { t: "    allumer(465)\n    preparer(30)\n    accueillir(\"les étoiles\")", non: "On ne pose pas les lampes avant d'avoir préparé la place." },
        { t: "    preparer(30)\n    allumer(465)\n    accueillir(les étoiles)", non: "Un texte se met entre guillemets, même entre des parenthèses." },
        { t: "    preparer ← 30\n    allumer ← 465\n    accueillir ← \"les étoiles\"", non: "Ce ne sont pas des bocaux à remplir. Ce sont des outils qu'on appelle." },
        { t: "    preparer(30)\n    allumer(465)", non: "Il manque le dernier. Le plus important." }
      ],
      preuve: { lang: "pseudo", dans: ["PROCÉDURE preparer(n : ENTIER)", "DEBUT", "    Écrire(\"Préparer \", n, \" rangées sur le lac.\")", "FIN", "PROCÉDURE allumer(n : ENTIER)", "DEBUT", "    Écrire(\"Allumer \", n, \" lampes.\")", "FIN", "PROCÉDURE accueillir(q : CHAINE)", "DEBUT", "    Écrire(\"Accueillir \", q, \".\")", "FIN", "@"], sortie: "Préparer 30 rangées sur le lac.\nAllumer 465 lampes.\nAccueillir les étoiles." },
      indices: [
        "Trois lignes, un appel par ligne.",
        "Le nom de l'outil, puis ce qu'on lui donne, entre parenthèses.",
        "Les deux premiers reçoivent un nombre, le dernier un texte."
      ],
      reussite: "Accueillir. Zénith relit le titre, une fois, deux fois. LE VOL DES ÉTOILES. Et tout à coup, elle rit, et elle pleure, en même temps. « Le vol ! dit-elle. Comme celui des <em>oiseaux</em> ! »"
    }
  ],
  fin: "Personne ne les a volées. Elles <em>volent</em>. Une devant, des rangs derrière : des oies sauvages, en automne. « C'ÉTAIT ÇA ! » hurle Tison. Toutes les étoiles du ciel sont en route, dans le noir, les yeux fermés, la plus grande en tête. Et c'est ici qu'elles viennent se poser.",
  acquis: "Tu sais découper un gros problème en petits blocs, et écrire un programme principal qui se lit d'un coup d'œil.",
  suite: "Pour se poser, elles cherchent des lumières. Et dans tout le royaume, il n'y en a plus une seule. « Une étoile qui ne trouve pas où se poser, dit Zénith, c'est une étoile qui tombe. » Il faut libérer Nadir. Cette nuit."
};
