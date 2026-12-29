/* Jour 19 — « Le Vol des étoiles », épisode 19 : les chaînes, LONGUEUR, mot[i], l'envers, le palindrome.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Un mot sous la glace",
  decor: "lac",
  avant: "Les trous percés dans le lac forment le même triangle que les étoiles disparues. Au milieu, sous la glace, un mot est gravé.",
  debut: "Babiole arrive à toutes ailes, un papier dans le bec. « De la part du 731, dit-elle. Il me l'a donné contre une cuillère. » C'est l'écriture de Nadir. Et ça ne veut rien dire. « Il écrit à l'envers, soupire Zénith. Au fond d'un puits, on ne voit que des reflets. »",
  but: "Lis le message de Nadir, puis le mot gravé sous la glace.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un mot, c'est une rangée de cases, avec une lettre dans chacune. Les lucioles s'exercent sur ce qu'elles ont sous les pattes.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["mot ← \"GIVRE\"", "Écrire(LONGUEUR(mot))", "Écrire(mot[2])", "Écrire(mot[1] & mot[5])"],
      reponses: ["5\nI\nGE"],
      faux: [
        { t: "5\nV\nGE", non: "La première lettre porte le numéro 1, pas 0." },
        { t: "5\nI\nG E", non: "<code>&amp;</code> colle les deux lettres, sans rien mettre entre elles." },
        { t: "6\nI\nGE", non: "Compte les lettres. Les guillemets n'en font pas partie." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "<code>LONGUEUR</code> compte les lettres.",
        "Entre crochets, le numéro de la lettre, en partant de 1.",
        "La dernière ligne colle la première et la cinquième."
      ],
      reussite: "Cinq lettres, un I, et GE. « Ça ressemble au bruit de Tison sur la glace », dit Dernière. Tison la regarde. Elle a fait une blague. Sa première.",
      trouve: "Une chaîne se lit comme un tableau : <code>mot[i]</code>, <code>LONGUEUR(mot)</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Le papier de Nadir dit : SEPMAL SEL EMULLAR. « Pas mal », approuve Tison, qui n'a rien compris. « Commence par la fin, dit Zénith. Petite, je lisais ses lettres dans un miroir. »",
      demande: "Choisis la boucle qui remet le message à l'endroit.",
      montre: ["envers ← \"\"", "@", "    envers ← envers & mot[i]", "FINPOUR", "Écrire(envers)"],
      choix: [
        { t: "POUR i DE 1 A LONGUEUR(mot) FAIRE", non: "De la première à la dernière : on recopie le charabia tel quel." },
        { t: "POUR i DE LONGUEUR(mot) A 1 FAIRE", non: "Il manque de quoi descendre. En montant, on n'arrive jamais à 1 : zéro tour." },
        { t: "POUR i DE LONGUEUR(mot) A 1 PAS -1 FAIRE", oui: true },
        { t: "POUR i DE LONGUEUR(mot) A 0 PAS -1 FAIRE", non: "Un mot n'a pas de lettre numéro 0 : débordement, tout à la fin." }
      ],
      preuve: { lang: "pseudo", dans: ["mot ← \"SEPMAL SEL EMULLAR\"", "@"], sortie: "RALLUME LES LAMPES" },
      indices: [
        "On commence par la dernière lettre, et on recule.",
        "La dernière lettre porte le numéro <code>LONGUEUR(mot)</code>.",
        "Pour reculer, il faut un <code>PAS</code> négatif. On s'arrête à 1."
      ],
      reussite: "RALLUME LES LAMPES. Zénith relit la phrase dans le bon sens, puis dans l'autre, comme pour être sûre. « Les rallumer ? dit-elle. En plein couvre-feu ? »",
      trouve: "Le message de Nadir : rallume les lampes."
    },
    {
      type: "ordonner", code: true,
      recit: "« On avait un jeu, raconte Zénith. N'employer que des mots qui se lisent pareil dans les deux sens. Lui les voyait dans l'eau, moi en vrai. On lisait la même chose. »",
      demande: "Remets dans l'ordre : ce mot de <code>n</code> lettres se lit-il pareil dans les deux sens ?",
      morceaux: ["pareil ← VRAI", "POUR i DE 1 A n DIV 2 FAIRE", "    SI mot[i] ≠ mot[n - i + 1] ALORS", "        pareil ← FAUX", "    FINSI", "FINPOUR"],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 2 FAIRE", "    SI essai = 1 ALORS mot ← \"GELER\" SINON mot ← \"KAYAK\" FINSI", "    n ← LONGUEUR(mot)", "@", "    Écrire(mot, \" : \", pareil)", "FINPOUR"], sortie: "GELER : FAUX\nKAYAK : VRAI" },
      indices: [
        "On suppose que oui, avant de commencer.",
        "On compare une lettre du début avec sa jumelle de la fin.",
        "Une seule différence suffit pour changer d'avis."
      ],
      reussite: "GELER, non. KAYAK, oui. « Celui-là, on l'a usé jusqu'à la corde, dit Zénith. On n'avait même pas de kayak. » Elle sourit. C'est petit, et ça ne dure pas, mais c'en est un.",
      trouve: "Un palindrome : la lettre <code>i</code> est égale à sa jumelle, <code>n - i + 1</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison souffle sur la glace, à tout petits coups. Elle devient claire comme une vitre. Trois lettres apparaissent, l'une après l'autre. Les lucioles se penchent.",
      demande: "Écris la boucle qui affiche les lettres de <code>mot</code>, une par ligne. Trois lignes.",
      reponses: ["POUR i DE 1 A LONGUEUR(mot) FAIRE\n    Écrire(mot[i])\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A LONGUEUR(mot) FAIRE\n    Écrire(mot)\nFINPOUR", non: "Tu affiches le mot entier à chaque tour. Une seule lettre à la fois." },
        { t: "POUR i DE 1 A LONGUEUR(mot) FAIRE\n    Écrire(i)\nFINPOUR", non: "Ce sont les numéros des lettres. On veut les lettres." },
        { t: "POUR i DE 1 A mot FAIRE\n    Écrire(mot[i])\nFINPOUR", non: "Une boucle va jusqu'à un nombre : la longueur du mot." },
        { t: "POUR i DE 1 A LONGUEUR(mot) - 1 FAIRE\n    Écrire(mot[i])\nFINPOUR", non: "« Et la dernière lettre ? » demande quelqu'un, tout bas." }
      ],
      preuve: { lang: "pseudo", dans: ["mot ← \"ICI\"", "@"], sortie: "I\nC\nI" },
      indices: [
        "De la première lettre à la dernière : la longueur donne la borne.",
        "Une chaîne s'ouvre avec des crochets, comme un tableau.",
        "Dans la boucle, on affiche la lettre numéro <code>i</code>."
      ],
      reussite: "I. C. I. « Ici », lit Zénith, debout sur la glace. « Ici », lit Tison, par en dessous, la tête en bas. Le même mot. Dans les deux sens."
    }
  ],
  fin: "Un mot qui se lit pareil d'en haut et d'en bas. « On ne grave pas ça pour des gens qui marchent », dit lentement Zénith. Tison ressort de l'eau, un glaçon sur chaque oreille. Et tous les trois, en même temps, vous levez les yeux.",
  acquis: "Tu sais lire un texte lettre par lettre, le retourner, et vérifier s'il se lit pareil dans les deux sens.",
  suite: "Il faut relire le rouleau brûlé. Ses morceaux ne sont pas du charabia : chacun porte un nom, tout en haut, et le même nom revient plus loin. Comme si on pouvait l'appeler."
};
