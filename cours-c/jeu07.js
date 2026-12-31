/* Leçon 7 — « Le Casse à l'envers », épisode 7 : les tableaux, l'indice zéro, le débordement, sizeof.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "La porte d'à côté",
  decor: "enfilade",
  avant: "Pendant le repérage, au bout de l'Enfilade, Tison a ouvert une porte qui n'était pas la bonne.",
  debut: "« Ça ne t'a pas prévenu ? » souffle Maraude. Rien ne l'a prévenu. C'est tout le problème, ici : votre rangée a quatre portes, la cinquième est à quelqu'un d'autre, et aucun panneau ne le dit. Derrière, de la vapeur, une lumière. Et une ombre avec des bigoudis.",
  but: "Sors de là, sans laisser de traces, et sans ouvrir une porte de trop.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une rangée : quatre chambres du même genre, côte à côte, sous un seul nom. On les appelle par leur numéro dans la rangée. Et le premier numéro n'est pas celui qu'on croit.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int dormeurs[4] = {3, 0, 5, 2};", "printf(\"%d\\n\", dormeurs[0]);", "printf(\"%d\\n\", dormeurs[2]);"],
      reponses: ["3\n5"],
      faux: [
        { t: "3\n0", non: "La case 2 n'est pas la deuxième : on a commencé à zéro." },
        { t: "0\n5", non: "La toute première case porte le numéro zéro." },
        { t: "dormeurs[0]\ndormeurs[2]", non: "On affiche ce qu'il y a dedans." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Les numéros commencent à zéro.",
        "La case zéro est donc la première.",
        "Compte : zéro, un, deux."
      ],
      reussite: "Trois dormeurs ici, cinq là. « Et zéro dans la deuxième, dit Flèche. On peut s'y cacher. »",
      trouve: "La première case d'un tableau porte le numéro 0."
    },
    {
      type: "toucher", code: true,
      recit: "Maraude refait le chemin de Tison, sur le papier. Le compilateur n'a rien dit. Personne ne dit jamais rien, ici. On passe juste chez le voisin.",
      demande: "Quelle ligne ouvre une porte qui n'est pas à nous ?",
      choix: [
        { t: "int rangee[4] = {3, 0, 5, 2};", non: "Quatre chambres, quatre valeurs. C'est bien notre rangée." },
        { t: "int derniere = 4;", non: "Un nombre, rien de plus. Tout dépend de ce qu'on en fait." },
        { t: "printf(\"%d\\n\", rangee[0]);", non: "La première porte. Elle est à nous." },
        { t: "printf(\"%d\\n\", rangee[derniere]);", oui: true },
        { t: "printf(\"%d\\n\", rangee[derniere - 1]);", non: "La case 3 : c'est la dernière des quatre." }
      ],
      preuve: { lang: "c", sortie: "3", exception: "out of bounds" },
      indices: [
        "Quatre cases : quels sont leurs numéros ?",
        "Zéro, un, deux, trois.",
        "Quelle ligne demande la case 4 ?"
      ],
      reussite: "Quatre portes : zéro, un, deux, trois. La case 4 est à Segmonde, et Segmonde est dans son bain.",
      trouve: "Un tableau de 4 cases s'arrête à la case 3. Rien ne prévient."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Combien de portes, sans les compter à la patte ? » Flèche a un truc : la longueur de toute la rangée, divisée par la largeur d'une porte. Le reste est une simple promenade.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int t[] = {3, 0, 5, 2};", "int n = sizeof(t) / sizeof(t[0]);", "int total = 0;", "for (int i = 0; i < n; i++) {", "    total += t[i];", "}", "printf(\"%d portes, %d dormeurs\\n\", n, total);"],
      reponses: ["4 portes, 10 dormeurs"],
      faux: [
        { t: "16 portes, 10 dormeurs", non: "Seize, c'est la longueur en octets. On la divise par celle d'une case." },
        { t: "4 portes, 8 dormeurs", non: "La boucle part bien de la case zéro, et va jusqu'à la dernière." },
        { t: "4 portes, 2 dormeurs", non: "<code>+=</code> ajoute au total, il ne le remplace pas." }
      ],
      preuve: { lang: "c" },
      indices: [
        "Combien de valeurs entre les accolades ?",
        "La longueur totale divisée par celle d'une case donne ce nombre.",
        "Puis on ajoute toutes les cases."
      ],
      reussite: "Quatre portes, dix dormeurs, et une concierge qui cherche son savon. « Vite, dit Maraude. Les traces. »",
      trouve: "<code>sizeof(t) / sizeof(t[0])</code> : le nombre de cases."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Des empreintes de pattes sur chaque poignée de votre rangée. On repasse, on efface, on remet tout à zéro. Et cette fois, on s'arrête à la dernière. Pas une de plus.",
      demande: "Écris la boucle <code>for</code> qui met à 0 les <code>n</code> cases de <code>traces</code>, avec un compteur <code>i</code>.",
      montre: ["int traces[4] = {3, 8, 5, 2};", "int n = 4;", "@"],
      reponses: [
        "for (int i = 0; i < n; i++) {\n    traces[i] = 0;\n}",
        "for (int i = 0; i < n; i++) traces[i] = 0;",
        "for (int i = 0; i <= n - 1; i++) {\n    traces[i] = 0;\n}",
        "for (int i = 0; i < n; ++i) {\n    traces[i] = 0;\n}"
      ],
      faux: [
        { t: "for (int i = 0; i <= n; i++) {\n    traces[i] = 0;\n}", non: "Une porte de trop ! Tu viens d'essuyer la poignée de la salle de bains." },
        { t: "for (int i = 1; i <= n; i++) {\n    traces[i] = 0;\n}", non: "Tu oublies la première porte, et tu essuies celle du voisin." },
        { t: "for (int i = 0; i < n; i++) {\n    traces[n] = 0;\n}", non: "Quatre fois la même porte. Et ce n'est pas la nôtre." },
        { t: "for (int i = 0; i < n; i++) {\n    traces[i] == 0;\n}", non: "Deux signes égal : tu regardes si c'est propre. Tu n'essuies rien." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "0 0 0 0", dans: ["@", "for (int k = 0; k < 4; k++) printf(\"%d \", traces[k]);", "printf(\"\\n\");"] },
      indices: [
        "Le compteur sert de numéro de case.",
        "De zéro, jusqu'à la dernière : strictement moins que <code>n</code>.",
        "Dans le corps, on range un zéro dans la case numéro <code>i</code>."
      ],
      reussite: "Quatre poignées, quatre zéros, et la cinquième qui tourne toute seule. Derrière la tenture, vite."
    }
  ],
  fin: "Segmonde sort de son bain, une brosse à la main. Elle regarde le couloir vide. Derrière la tenture, quatre respirations s'arrêtent. Elle referme. Et, à travers la porte, d'une voix tranquille : « Je sais que c'est toi, la petite. »",
  acquis: "Tu sais parcourir un tableau, et t'arrêter à la dernière case.",
  suite: "Vous avez couru jusqu'à la cave. Maraude n'a pas dit un mot. Elle pose la petite boîte bleue sur la table, et la regarde comme on regarde quelqu'un. « Ne l'ouvrez pas », dit-elle. Et puis : « Demain. On y va demain. »"
};
