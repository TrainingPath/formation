/* Leçon 14 — « Le Casse à l'envers », épisode 14 : du pseudocode au C, maximum, moyenne, recherche linéaire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Casse à l'envers",
  titre: "La place la plus propre",
  decor: "tas",
  avant: "Chaque objet du Tas est le souvenir de quelqu'un. Il en manque un : la bille que Maraude a emportée, il y a soixante ans.",
  debut: "Dix mille places. L'une d'elles est vide, et la bille ne tiendra que là. « On ne fouille pas au hasard, dit Maraude. On fait comme sur du papier : d'abord la recette, en français. Ensuite, le C. » Elle sort un carnet. Les recettes y sont. L'écriture est celle d'une enfant.",
  but: "Trouve la place qui manque.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première recette du carnet : « Pour chaque étagère, de la première à la dernière, ajouter ce qu'il y a dessus. » Sur le papier, on compte à partir de un. Pas ici.",
      demande: "Quelle boucle passe devant toutes les cases du tableau ?",
      montre: ["int etageres[4] = {30, 12, 5, 8};", "int n = 4, total = 0;", "@ {", "    total += etageres[i];", "}", "printf(\"%d objets\\n\", total);"],
      choix: [
        { t: "for (int i = 1; i <= n; i++)", non: "C'est la recette recopiée mot à mot. Tu oublies la case 0, et tu ouvres la porte du voisin." },
        { t: "for (int i = 0; i < n; i++)", oui: true },
        { t: "for (int i = 0; i <= n; i++)", non: "Tu pars bien de zéro, mais tu vas une case trop loin." },
        { t: "for (int i = 1; i < n; i++)", non: "Et la première étagère ? Trente objets, tout de même." }
      ],
      preuve: { lang: "c", sortie: "55 objets" },
      indices: [
        "Quatre cases : quels sont leurs numéros ?",
        "La première est la case 0, la dernière la case 3.",
        "On s'arrête donc <em>avant</em> <code>n</code>."
      ],
      reussite: "Cinquante-cinq objets rien que sur ces planches. Et pas une place vide. On continue.",
      trouve: "« De 1 à n » sur le papier, « de 0 à n - 1 » en C."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Idée de Tison : une place vide, personne n'y touche, donc elle est couverte de poussière. Il suffit de chercher la plus poussiéreuse. Il souffle dessus pour vérifier. Une montagne se gratte le nez.",
      demande: "Qu'affiche ce programme ?",
      montre: ["int poussiere[5] = {4, 9, 2, 9, 7};", "int max = poussiere[0], ou = 0;", "for (int i = 1; i < 5; i++) {", "    if (poussiere[i] > max) {", "        max = poussiere[i];", "        ou = i;", "    }", "}", "printf(\"%d, case %d\\n\", max, ou);"],
      reponses: ["9, case 1"],
      faux: [
        { t: "9, case 3", non: "Le second 9 n'est pas <em>plus grand</em> que le premier : on ne change rien." },
        { t: "9, case 2", non: "On compte les cases à partir de zéro." },
        { t: "4, case 0", non: "Le maximum change dès qu'on rencontre mieux." }
      ],
      preuve: { lang: "c" },
      indices: [
        "On part de la première valeur, et l'on garde la meilleure.",
        "Le test demande <em>strictement</em> plus grand.",
        "Le premier 9 rencontré reste donc le gagnant."
      ],
      reussite: "Neuf doigts de poussière. Dessous, un parapluie. « Oublié, dit l'étiquette, par quelqu'un qui aimait la pluie. » Ce n'est pas là.",
      trouve: "Pour un maximum, on part de la première case, et l'on garde le meilleur."
    },
    {
      type: "toucher", code: true,
      recit: "« Alors regardons la poussière <em>ordinaire</em>, dit Maraude. Si l'on sait ce qui est normal, on verra ce qui ne l'est pas. » Une moyenne, donc. Avec sa virgule, sinon elle ment.",
      demande: "Comment déclarer <code>somme</code> pour obtenir 5.50 ?",
      montre: ["int poussiere[4] = {4, 9, 2, 7};", "@ = 0;", "for (int i = 0; i < 4; i++) somme += poussiere[i];", "double moyenne = somme / 4;", "printf(\"%.2f\\n\", moyenne);"],
      choix: [
        { t: "int somme", non: "Vingt-deux divisé par quatre, entre entiers, ça fait cinq. La virgule est tombée comme un demi-beignet." },
        { t: "double somme", oui: true },
        { t: "char somme", non: "Une seule petite lettre pour toute la poussière ? Et la virgule tombe quand même." },
        { t: "somme", non: "Une chambre se déclare avec son type, avant d'entrer." }
      ],
      preuve: { lang: "c", sortie: "5.50" },
      indices: [
        "Tout se joue dans la division.",
        "Si les deux nombres sont des entiers, la virgule disparaît.",
        "Il suffit que <code>somme</code> soit un nombre à virgule."
      ],
      reussite: "Cinq doigts et demi, en moyenne. Partout. Soixante ans de poussière, bien régulière. Alors Tison dit : « Et s'il y a une place où il n'y en a <em>pas</em> ? »",
      trouve: "Une somme en <code>double</code> garde la virgule de la moyenne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière recette du carnet : « Chercher. Si on trouve, retenir où, et s'arrêter. Si on ne trouve pas, dire moins un. » Souligné deux fois : <em>s'arrêter</em>.",
      demande: "Écris la boucle qui range dans <code>trou</code> le numéro de la première case de <code>poussiere</code> qui vaut 0, puis s'arrête.",
      montre: ["int n = 6;", "int poussiere[6] = {4, 9, 7, 0, 5, 0};", "int trou = -1;", "@"],
      reponses: [
        "for (int i = 0; i < n; i++) {\n    if (poussiere[i] == 0) {\n        trou = i;\n        break;\n    }\n}",
        "for (int i = 0; i < n; i++)\n    if (poussiere[i] == 0) {\n        trou = i;\n        break;\n    }",
        "for (int i = 0; i < n && trou == -1; i++) {\n    if (poussiere[i] == 0) {\n        trou = i;\n    }\n}",
        "for (int i = 0; i < n && trou == -1; i++) {\n    if (poussiere[i] == 0) trou = i;\n}"
      ],
      faux: [
        { t: "for (int i = 0; i < n; i++) {\n    if (poussiere[i] == 0) {\n        trou = i;\n    }\n}", non: "Tu ne t'arrêtes pas : une autre place vide, plus loin, efface la première." },
        { t: "for (int i = 0; i < n; i++) {\n    if (poussiere[i] = 0) {\n        trou = i;\n        break;\n    }\n}", non: "Un seul signe égal : tu <em>effaces</em> la poussière au lieu de la regarder." },
        { t: "for (int i = 0; i < n; i++) {\n    if (poussiere[i] == 0) {\n        trou = poussiere[i];\n        break;\n    }\n}", non: "Tu retiens ce qu'il y a dans la case. On veut <em>où</em> elle est." },
        { t: "for (int i = 0; i < n; i++) {\n    if (poussiere[i] == 0) {\n        break;\n        trou = i;\n    }\n}", non: "Tu t'en vas avant d'avoir noté l'endroit." }
      ],
      preuve: { lang: "c", affiche: true, sortie: "case 3", dans: ["@", "printf(\"case %d\\n\", trou);"] },
      indices: [
        "Une boucle devant toutes les cases, et un test dedans.",
        "Quand le test est vrai, deux gestes : retenir le numéro, puis sortir.",
        "Pour sortir d'une boucle, un seul mot."
      ],
      reussite: "Là. Au milieu de soixante ans de poussière, un rond parfaitement propre, pas plus grand qu'une bille."
    }
  ],
  fin: "Quelqu'un l'a nettoyé tous les jours. Tous les jours, pendant soixante ans, avec un tout petit plumeau. Au cas où. Personne ne dit rien. Tison s'essuie le museau. « C'est la poussière », dit-il. Il n'y a pas de poussière.",
  acquis: "Tu sais passer d'une recette en français à un programme en C.",
  suite: "Maraude avance la main. La bille tremble au bout du gant. Et la place se ferme : une petite grille de fer, sortie de nulle part. Avec une serrure minuscule, toute rouillée. À l'anneau de Maraude, il y a une quatrième clé."
};
