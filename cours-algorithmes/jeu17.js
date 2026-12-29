/* Jour 17 — « Le Vol des étoiles », épisode 17 : le maximum, le minimum, la position, partir de t[1] et non de 0.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Le point tiède",
  decor: "lac",
  avant: "Nadir est enfermé derrière la porte 731. Il gèle partout, sauf à un endroit du lac, où la glace est moins froide qu'ailleurs.",
  debut: "Le lac est blanc, plat, immense. Les lucioles s'y promènent avec un thermomètre, et crient des nombres que le vent emporte. Tison refuse de poser les pattes : il fait des petits bonds. « Quelque part par là, dit-il. Je le sens dans mes genoux. » Il n'a pas de genoux.",
  but: "Trouve l'endroit le moins froid du lac.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Le plus chaud : zéro degré ! » annoncent les lucioles. Or personne n'a mesuré zéro. Il fait moins trois, moins douze, moins sept. Elles ont inventé un nombre.",
      demande: "Choisis le bon point de départ.",
      montre: ["@", "POUR i DE 2 A n FAIRE", "    SI t[i] > max ALORS", "        max ← t[i]", "    FINSI", "FINPOUR", "Écrire(\"Le moins froid : \", max)"],
      choix: [
        { t: "max ← 0", non: "Aucune mesure n'est plus grande que 0 : il ne serait jamais remplacé." },
        { t: "max ← n", non: "<code>n</code> est un nombre de cases. Il n'a rien à voir avec le froid." },
        { t: "max ← t[1]", oui: true },
        { t: "max ← t[n]", non: "La boucle commence à la case 2. Et la case 1, qui la regarde ?" }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ -3 ][ -12 ][ -7 ]", "n ← TAILLE(t)", "@"], sortie: "Le moins froid : -3" },
      indices: [
        "Le premier champion doit être une vraie mesure.",
        "La boucle s'occupe des cases 2 à <code>n</code>. Il en manque une.",
        "On part donc de ce que contient la première case."
      ],
      reussite: "Moins trois. Un vrai nombre, mesuré par une vraie luciole, qui a maintenant un glaçon au bout du nez.",
      trouve: "Le champion de départ, c'est <code>t[1]</code>. Jamais 0."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Combien, c'est bien. Mais où ? Cette fois, les lucioles retiennent le numéro de la case, et vont voir dedans quand on le leur demande.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["t : [ -12 ][ -15 ][ -4 ][ -9 ]", "posMax ← 1", "POUR i DE 2 A 4 FAIRE", "    SI t[i] > t[posMax] ALORS", "        posMax ← i", "    FINSI", "FINPOUR", "Écrire(posMax)", "Écrire(t[posMax])"],
      reponses: ["3\n-4"],
      faux: [
        { t: "-4\n3", non: "<code>posMax</code> est un numéro de case. Il est écrit en premier." },
        { t: "2\n-15", non: "Ça, c'est le plus froid. Avec des nombres négatifs, -4 est plus grand que -15." },
        { t: "4\n-9", non: "-9 est plus froid que -4 : la case 4 ne détrône pas la case 3." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Sous zéro, le plus grand est le plus proche de 0.",
        "La case 3 détrône la case 1. Et la 4 ?",
        "D'abord le numéro de la case, ensuite ce qu'elle contient."
      ],
      reussite: "La case 3, moins quatre. Les lucioles plantent un petit drapeau. Le vent le couche aussitôt, mais l'intention y est.",
      trouve: "Pour savoir où est le plus grand, on retient son indice."
    },
    {
      type: "ordonner", code: true,
      recit: "Zénith veut aussi l'endroit le plus froid. « Pour ne pas y mettre mon frère, dit-elle. Quand on l'aura. » Elle a dit « quand ».",
      demande: "Remets dans l'ordre la recherche du plus petit.",
      morceaux: ["min ← t[1]", "POUR i DE 2 A n FAIRE", "    SI t[i] < min ALORS min ← t[i] FINSI", "FINPOUR", "Écrire(\"Le plus froid : \", min)"],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 2 FAIRE", "    SI essai = 1 ALORS", "        t : [ -3 ][ -12 ][ -7 ]", "    SINON", "        t : [ -20 ][ -5 ][ -9 ]", "    FINSI", "    n ← TAILLE(t)", "@", "FINPOUR"], sortie: "Le plus froid : -12\nLe plus froid : -20" },
      indices: [
        "Le premier champion est la première case.",
        "La question se pose à chaque case, dans la boucle.",
        "Le résultat ne s'annonce qu'une fois, à la fin."
      ],
      reussite: "Même squelette que pour le plus grand. Un seul signe a changé de sens. Tison trouve que c'est tricher.",
      trouve: "Le minimum : même méthode, avec <code>&lt;</code> à la place de <code>&gt;</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vent a emporté la feuille. Tout est à refaire, sur les vraies mesures. Tison danse d'une patte sur l'autre. « Vite, dit-il. Mes genoux ! »",
      demande: "Range dans <code>max</code> la plus grande des <code>n</code> cases de <code>t</code>. Six lignes.",
      reponses: ["max ← t[1]\nPOUR i DE 2 A n FAIRE\n    SI t[i] > max ALORS\n        max ← t[i]\n    FINSI\nFINPOUR", "max ← t[1]\nPOUR i DE 1 A n FAIRE\n    SI t[i] > max ALORS\n        max ← t[i]\n    FINSI\nFINPOUR"],
      faux: [
        { t: "max ← 0\nPOUR i DE 1 A n FAIRE\n    SI t[i] > max ALORS\n        max ← t[i]\n    FINSI\nFINPOUR", non: "Tout est sous zéro : ton 0 ne sera jamais battu. Pars d'une vraie mesure." },
        { t: "max ← t[1]\nPOUR i DE 2 A n FAIRE\n    SI t[i] < max ALORS\n        max ← t[i]\n    FINSI\nFINPOUR", non: "C'est le plus froid que tu cherches là. Le signe est à l'envers." },
        { t: "max ← t[1]\nPOUR i DE 2 A n FAIRE\n    max ← t[i]\nFINPOUR", non: "Chaque case détrône la précédente sans combattre. Il manque une question." },
        { t: "max ← t[1]\nPOUR i DE 2 A n FAIRE\n    SI t[i] > max ALORS\n        max ← i\n    FINSI\nFINPOUR", non: "Tu ranges le numéro de la case. On veut la mesure." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 2 FAIRE", "    SI essai = 1 ALORS", "        t : [ -12 ][ -15 ][ -9 ][ -1 ][ -11 ]", "    SINON", "        t : [ -2 ][ -15 ][ -9 ][ -18 ]", "    FINSI", "    n ← TAILLE(t)", "@", "    Écrire(\"Le moins froid : \", max)", "FINPOUR"], sortie: "Le moins froid : -1\nLe moins froid : -2" },
      indices: [
        "Le champion provisoire : la première case.",
        "Puis une boucle sur le reste, avec une question dedans.",
        "Si la case est plus grande que <code>max</code>, elle prend sa place."
      ],
      reussite: "Moins un. Juste là, sous tes pieds, au beau milieu du lac. Tison se roule en boule dessus, et pousse un soupir de contentement."
    }
  ],
  fin: "On gratte la neige. Dessous, un trou, rond et net, gros comme le poing. Quelqu'un l'a percé il y a très longtemps. Juste derrière, deux autres. Derrière encore, trois. « Un, deux, trois », compte Dernière. Et cette fois, personne ne lui dit de se taire.",
  acquis: "Tu sais trouver le plus grand, le plus petit, et leur place, en partant de la première case.",
  suite: "Le lac est trop grand pour le dessiner de mémoire. Zénith déplie une carte quadrillée : des lignes, des colonnes, et une case pour chaque pas."
};
