/* Jour 9 — « Le Vol des étoiles », épisode 9 : TANT QUE, la boucle infinie, zéro tour, redemander une saisie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "L'escalier du puits",
  decor: "puits",
  avant: "Toutes les lumières du royaume sont interdites. Pourtant, au fond du vieux puits, des dizaines de lueurs se sont allumées.",
  debut: "On descend sans lanterne, puisque c'est défendu, en enjambant cent un gardes endormis. Tison passe devant, une patte après l'autre. Dernière éclaire à peu près autant qu'une épingle. Zénith est restée en haut. « Il n'y a rien, là-dedans », a-t-elle répété. Elle avait les yeux rouges.",
  but: "Descends jusqu'au fond du puits, sans tourner en rond.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois marches, pour s'entraîner. Dernière les compte tout haut, très droite. C'est la première fois qu'on la laisse compter.",
      demande: "Qu'écrit Dernière dans le noir ?",
      montre: ["marche ← 1", "TANT QUE marche <= 3 FAIRE", "    Écrire(\"Marche \", marche)", "    marche ← marche + 1", "FINTANTQUE", "Écrire(\"Arrêt à \", marche)"],
      reponses: ["Marche 1\nMarche 2\nMarche 3\nArrêt à 4"],
      faux: [
        { t: "Marche 1\nMarche 2\nMarche 3\nArrêt à 3", non: "Pour sortir de la boucle, il a fallu que la condition devienne fausse. Avec 3, elle est encore vraie." },
        { t: "Marche 1\nArrêt à 2", non: "Après <code>FINTANTQUE</code>, on retourne poser la question." },
        { t: "Marche 1\nMarche 2\nMarche 3\nMarche 4\nArrêt à 4", non: "Avec 4, la condition est fausse : ce tour-là n'a pas lieu." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Fais la trace : que vaut <code>marche</code> à chaque retour en haut ?",
        "Le dernier tour a lieu avec 3. Et juste après ce tour ?",
        "On sort quand <code>marche</code> dépasse 3."
      ],
      reussite: "« Arrêt à quatre ! » annonce-t-elle. Sa voix résonne jusqu'en bas. Elle attend un moment, pour l'écouter.",
      trouve: "La boucle s'arrête quand sa condition devient fausse."
    },
    {
      type: "toucher", code: true,
      recit: "Tison s'arrête. « On est déjà passés par ici. » Même fissure, même araignée. Sur cet escalier, si rien ne change, on redescend toujours la même marche.",
      demande: "Choisis la ligne qui permet d'arriver au fond.",
      montre: ["marche ← 1", "TANT QUE marche <= 365 FAIRE", "    @", "FINTANTQUE", "Écrire(\"Le fond !\")"],
      choix: [
        { t: "Écrire(marche)", non: "Tu dis où tu es, mais tu n'avances pas. L'araignée te salue pour la centième fois." },
        { t: "marche ← marche - 1", non: "Ça bouge, mais dans le mauvais sens : <code>marche</code> restera toujours sous 365." },
        { t: "marche ← marche + 1", oui: true },
        { t: "marche ← 1", non: "À chaque tour, tu repars de la première marche." }
      ],
      preuve: { lang: "pseudo", sortie: "Le fond !" },
      indices: [
        "Quelque chose, dans la boucle, doit rapprocher de la sortie.",
        "On sort quand <code>marche</code> dépasse 365.",
        "Il faut donc que <code>marche</code> grandisse à chaque tour."
      ],
      reussite: "La fissure recule, l'araignée aussi. Trois cent soixante-cinq marches, une par jour de l'année. Et de la lumière, là, sous une grille.",
      trouve: "Trois temps : initialiser, tester, faire progresser. Sinon, la boucle est infinie."
    },
    {
      type: "ordonner", code: true,
      recit: "Une tête de pierre bouche le passage. « Un nombre, de un à trente ? » gronde-t-elle. Tison répond quatre-vingt-dix-neuf. Puis zéro. Pour voir. La tête n'aime pas ça du tout.",
      demande: "Remets dans l'ordre ce que dit la tête de pierre.",
      morceaux: ["Écrire(\"Un nombre, de 1 à 30 ?\")", "Lire(n)", "TANT QUE n < 1 OU n > 30 FAIRE", "    Écrire(\"Non. Encore.\")", "    Lire(n)", "FINTANTQUE", "Écrire(\"Passez.\")"],
      preuve: { lang: "pseudo", entree: "99\n0\n12", sortie: "Un nombre, de 1 à 30 ?\n⌨ 99\nNon. Encore.\n⌨ 0\nNon. Encore.\n⌨ 12\nPassez." },
      indices: [
        "Elle pose la question, puis écoute une première fois, avant la boucle.",
        "Dans la boucle : elle refuse, puis elle écoute de nouveau.",
        "« Passez » vient tout à la fin, quand le nombre est enfin bon."
      ],
      reussite: "« Douze », dit Tison, vaincu. La tête soupire, et roule sur le côté. « Trente, marmonne-t-elle. Ce n'est pourtant pas compliqué, trente. »",
      trouve: "Pour redemander : lire une fois avant la boucle, et une fois dedans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout au fond, une porte prise dans la glace. Tison gonfle ses joues. Il lui faut un ventre à 100 degrés. Chaque inspiration en donne 20.",
      demande: "Tant que <code>chaleur</code> est plus petit que 100, ajoute-lui 20. Trois lignes.",
      reponses: ["TANT QUE chaleur < 100 FAIRE\n    chaleur ← chaleur + 20\nFINTANTQUE"],
      faux: [
        { t: "SI chaleur < 100 ALORS\n    chaleur ← chaleur + 20\nFINSI", non: "Avec <code>SI</code>, il n'inspire qu'une fois. Il faut recommencer." },
        { t: "TANT QUE chaleur < 100 FAIRE\n    chaleur ← 20\nFINTANTQUE", non: "Il reste à 20, à chaque tour. Il faut partir de l'ancienne valeur." },
        { t: "TANT QUE chaleur < 100 FAIRE\n    chaleur ← chaleur + 20", non: "Tout y est, sauf le mot qui referme la boucle." },
        { t: "TANT QUE chaleur > 100 FAIRE\n    chaleur ← chaleur + 20\nFINTANTQUE", non: "La condition dit quand continuer. Il continue tant qu'il n'est pas assez chaud." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR depart DE 40 A 120 PAS 80 FAIRE", "    chaleur ← depart", "@", "    Écrire(\"Parti de \", depart, \", arrivé à \", chaleur)", "FINPOUR"], sortie: "Parti de 40, arrivé à 100\nParti de 120, arrivé à 120" },
      indices: [
        "La première ligne porte la condition, la dernière referme.",
        "La condition dit quand continuer : la chaleur n'atteint pas encore 100.",
        "Au milieu, <code>chaleur</code> des deux côtés de la flèche, et 20 de plus."
      ],
      reussite: "Tison est orange vif. La glace craque, dégouline, et découvre une petite porte ronde. Il en profite pour faire griller un marron."
    }
  ],
  fin: "Sur la porte, trente nombres gravés, en colonne : 1, 2, 3… jusqu'à 30. Dessous, un seul mot : « Combien ? » Et une roulette de cuivre, à trois chiffres. De l'autre côté, on entend quelqu'un siffloter.",
  acquis: "Tu sais répéter avec TANT QUE, éviter la boucle infinie, et redemander tant que la réponse est mauvaise.",
  suite: "Trente nombres à additionner, un par un. « On va y passer la nuit », gémit Tison. Sauf que, cette fois, on sait d'avance combien de tours il faut."
};
