/* Jour 28 — « Le Vol des étoiles », épisode 28 : compter les opérations, O(n²), O(n), O(log n), et chercher mieux.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Avant minuit",
  decor: "lampes",
  avant: "Dernière est partie seule dans le ciel. Il reste trois nuits avant l'arrivée des étoiles, et presque tout à préparer.",
  debut: "Cinquante-huit étoiles, trois nuits, et une liste de choses à faire qui descend jusqu'au plancher. « Tout est possible », dit Nadir. « Oui, mais pas avant minuit », dit Zénith. Deux plans peuvent être justes tous les deux, et l'un arriver mille ans trop tard.",
  but: "Choisis les plans qui finiront à temps.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Premier plan, « pour être sûr » : comparer chaque lampe à toutes les lampes. Les lucioles comptent les gestes. D'abord avec quatre lampes, puis avec huit.",
      demande: "Écris les deux nombres de gestes, un par ligne.",
      montre: ["FONCTION gestes(n : ENTIER) : ENTIER", "DEBUT", "    c ← 0", "    POUR i DE 1 A n FAIRE", "        POUR j DE 1 A n FAIRE", "            c ← c + 1", "        FINPOUR", "    FINPOUR", "    RETOURNER c", "FIN", "", "Écrire(gestes(4))", "Écrire(gestes(8))"],
      reponses: ["16\n64"],
      faux: [
        { t: "8\n16", non: "L'une dans l'autre, les boucles ne s'additionnent pas : elles se multiplient." },
        { t: "16\n32", non: "Deux fois plus de lampes, oui. Mais bien plus que deux fois plus de gestes." },
        { t: "4\n8", non: "Ça, ce serait une seule boucle. Il y en a deux." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Pour chaque tour du dehors, la boucle du dedans fait tous les siens.",
        "Quatre tours de quatre gestes.",
        "Ensuite, huit tours de huit gestes."
      ],
      reussite: "Deux fois plus de lampes, quatre fois plus de gestes. Avec quatre cent soixante-cinq, ça ferait plus de deux cent mille. « On finira l'été prochain », dit Tison.",
      trouve: "Deux boucles imbriquées : <code>O(n²)</code>. Doubler <code>n</code> quadruple le travail."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut planter les lampes dans la glace. Une luciole propose de revenir au bord après chaque lampe. Une autre propose une chaîne : chacune passe la sienne à sa voisine.",
      demande: "Choisis le plan qui demande cent pas pour cent lampes.",
      montre: ["pas ← 0", "POUR i DE 1 A n FAIRE", "    @", "FINPOUR", "Écrire(\"Pas sur la glace : \", pas)"],
      choix: [
        { t: "POUR j DE 1 A n FAIRE pas ← pas + 1 FINPOUR", non: "Une boucle dans une boucle : regarde ce que ça donne." },
        { t: "POUR j DE 1 A i FAIRE pas ← pas + 1 FINPOUR", non: "Moitié moins, mais c'est encore une boucle dans une boucle." },
        { t: "pas ← pas * 2", non: "Deux fois zéro, ça reste zéro. Personne n'a bougé du bord." },
        { t: "pas ← pas + 1", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["n ← 100", "@"], sortie: "Pas sur la glace : 100" },
      indices: [
        "Combien de pas à chaque tour ? Un, ou beaucoup ?",
        "Une seule boucle sur <code>n</code> : le travail suit <code>n</code>.",
        "Il ne faut donc pas de deuxième boucle."
      ],
      reussite: "La chaîne traverse le lac d'un trait de lumière. En une heure, trente rangées sont plantées, bien droites. Il fait moins vingt. Personne ne le remarque.",
      trouve: "Une seule boucle sur <code>n</code> : <code>O(n)</code>."
    },
    {
      type: "toucher",
      recit: "Mille maisons à prévenir, en secret. Une luciole prévient une maison. Puis, à deux, elles en préviennent deux autres. Puis quatre… À chaque étape, deux fois plus de monde est au courant.",
      demande: "Combien d'étapes pour prévenir les mille maisons ?",
      montre: ["prevenues ← 1", "etapes ← 0", "TANT QUE prevenues < 1000 FAIRE", "    prevenues ← prevenues * 2", "    etapes ← etapes + 1", "FINTANTQUE", "Écrire(etapes)"],
      choix: [
        { t: "1000", non: "Ça, c'est une maison à la fois. Ici, ça double." },
        { t: "500", non: "Même deux par deux, on y passerait la nuit. Or à chaque étape, tout double." },
        { t: "10", oui: true },
        { t: "100", non: "Au bout de cent doublements, il faudrait plus de maisons que de grains de sable." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "1, 2, 4, 8, 16…",
        "Compte combien de fois il faut doubler pour atteindre mille.",
        "512, c'est neuf fois. Et juste après ?"
      ],
      reussite: "Dix étapes. Le thé n'avait pas eu le temps de refroidir que toute la vallée savait. Même le cuisinier, à qui il ne fallait surtout pas le dire.",
      trouve: "Doubler, ou couper en deux, à chaque étape : <code>O(log n)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et pour savoir combien de lampes font <code>n</code> rangs ? Une boucle », dit Zénith. Nadir secoue la tête. Il écrit sur la vitre : la moyenne du premier rang et du dernier, autant de fois qu'il y a de rangs.",
      demande: "Sans aucune boucle : range dans <code>total</code> la moyenne de 1 et de <code>n</code>, multipliée par <code>n</code>.",
      reponses: ["total ← (1 + n) / 2 * n", "total ← n * (1 + n) / 2", "total ← n * (n + 1) / 2", "total ← (n + 1) / 2 * n"],
      faux: [
        { t: "total ← 0\nPOUR i DE 1 A n FAIRE\n    total ← total + i\nFINPOUR", marche: true, non: "Le total est juste, mais tu fais encore <code>n</code> tours. Une seule ligne, sans boucle." },
        { t: "total ← 1 + n / 2 * n", non: "Sans parenthèses, la division passe avant l'addition." },
        { t: "total ← (1 + n) / 2", non: "Ça, c'est la moyenne d'un seul rang. Il y en a <code>n</code>." },
        { t: "total ← (1 + n) DIV 2 * n", non: "<code>DIV</code> jette la demie, et des lampes disparaissent." }
      ],
      exige: { motif: "^(?![\\s\\S]*\\b(POUR|TANT|REPETER)\\b)", non: "Le total est juste, mais tu fais encore <code>n</code> tours. Une seule ligne, sans boucle." },
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 3 FAIRE", "    SI essai = 1 ALORS n ← 4 FINSI", "    SI essai = 2 ALORS n ← 30 FINSI", "    SI essai = 3 ALORS n ← 1000 FINSI", "@", "    Écrire(n, \" rangs : \", total, \" lampes\")", "FINPOUR"], sortie: "4 rangs : 10 lampes\n30 rangs : 465 lampes\n1000 rangs : 500500 lampes" },
      indices: [
        "Tu as déjà calculé une moyenne comme ça, la quatrième nuit.",
        "D'abord la somme entre parenthèses, ensuite <code>/ 2</code>.",
        "Et le tout, multiplié par le nombre de rangs."
      ],
      reussite: "Pour quatre rangs, pour trente, pour mille : toujours un seul calcul. « Tu aurais pu me le dire il y a trente ans », dit Zénith. « Tu ne me parlais plus », dit Nadir."
    }
  ],
  fin: "À minuit, toutes les lampes sont plantées dans la glace, éteintes. Dans la vallée, mille maisons savent. Et mille maisons restent noires. Derrière les volets, on chuchote. « C'est interdit. » « Et si c'était un piège ? » « Commencez, vous. » Personne ne veut être le premier.",
  acquis: "Tu sais compter les gestes d'un algorithme, reconnaître O(n²), O(n) et O(log n), et préférer le plus léger.",
  suite: "Elles arriveront l'une derrière l'autre : la Veilleuse d'abord, les petites à la fin. Des centaines d'invitées, très fatiguées. Il va falloir les faire patienter là-haut, sans que personne ne double."
};
