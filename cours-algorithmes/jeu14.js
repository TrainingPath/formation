/* Jour 14 — « Le Vol des étoiles », épisode 14 : les cases d'un tableau, l'indice et la valeur, TAILLE, le débordement.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "La case qui manque",
  decor: "observatoire20",
  avant: "Les disparitions dessinent un triangle : une étoile, puis deux, puis trois… 465 en trente nuits. Or Zénith n'en a jamais compté que 464.",
  debut: "Un mur entier de petits casiers numérotés : c'est le registre de Zénith. Une étoile par case. « Quatre cent soixante-quatre, dit-elle. Je les compte chaque nuit depuis l'âge de sept ans. » Dernière volette devant la toute dernière case. « Et après, il y a quoi ? »",
  but: "Apprends à lire le registre, et cherche ce qui lui manque.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans chaque case, l'éclat d'une étoile. Sur chaque case, un numéro. Tison confond les deux depuis dix minutes, et insiste.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["eclats : [ 99 ][ 95 ][ 91 ][ 88 ][ 80 ]", "Écrire(eclats[2])", "Écrire(eclats[4])"],
      reponses: ["95\n88"],
      faux: [
        { t: "2\n4", non: "2 et 4, ce sont les numéros des cases. On demande ce qu'il y a dedans." },
        { t: "91\n80", non: "Tu as commencé à compter à zéro. Ici, la première case porte le numéro 1." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Entre crochets : le numéro de la case. Pas son contenu.",
        "La première case porte le numéro 1.",
        "La case 2 vient juste après celle qui contient 99."
      ],
      reussite: "Quatre-vingt-quinze, quatre-vingt-huit. « Où, et quoi, dit Zénith. Ce n'est pas la même question. » Elle le dit à Tison. Elle a l'air de se le dire à elle aussi.",
      trouve: "L'indice dit où. La valeur dit quoi."
    },
    {
      type: "toucher", code: true,
      recit: "Une luciole est posée sur la case <code>i</code>. Elle s'ennuie. Elle voudrait savoir ce que contient la case de sa voisine de droite.",
      demande: "Choisis ce qui montre la case d'après.",
      montre: ["eclats : [ 99 ][ 95 ][ 91 ][ 88 ][ 80 ]", "i ← 3", "Écrire(\"Chez la voisine : \", @)"],
      choix: [
        { t: "eclats[i] + 1", non: "Ça ajoute 1 à l'éclat de sa propre case. Elle n'a pas bougé." },
        { t: "eclats[i + 1]", oui: true },
        { t: "i + 1", non: "Ça donne un numéro de case, pas ce qu'il y a dedans." },
        { t: "eclats[i]", non: "C'est chez elle. Elle connaît déjà." }
      ],
      preuve: { lang: "pseudo", sortie: "Chez la voisine : 88" },
      indices: [
        "Entre les crochets, on peut écrire un calcul.",
        "La voisine porte un numéro de plus.",
        "Le <code>+ 1</code> doit être à l'intérieur des crochets."
      ],
      reussite: "Quatre-vingt-huit. Les deux voisines se saluent. Elles se plaisent bien. On les laisse cinq minutes.",
      trouve: "L'indice peut être une variable, ou un calcul : <code>t[i + 1]</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Et après la dernière ? » insiste Dernière. Pour lui faire plaisir, on essaie sur un petit casier, à trois cases. Le mur gronde. Une ligne l'a mis en colère.",
      demande: "Touche la ligne qui fait gronder le mur.",
      choix: [
        { t: "eclats : [ 99 ][ 95 ][ 91 ]", non: "Trois cases, bien remplies : aucun problème." },
        { t: "n ← TAILLE(eclats)", non: "Elle compte les cases. Il y en a trois." },
        { t: "Écrire(eclats[n])", non: "C'est la dernière case. Elle existe." },
        { t: "Écrire(eclats[n + 1])", oui: true }
      ],
      preuve: { lang: "pseudo", refuse: true },
      indices: [
        "Combien vaut <code>n</code>, ici ?",
        "Avec trois cases, les numéros vont de 1 à 3.",
        "Une ligne demande la case 4."
      ],
      reussite: "« Il n'y a pas de case 4 », gronde le mur. « D'accord, dit Dernière. Il n'y en a pas. » Elle se fait toute petite. Encore plus que d'habitude.",
      trouve: "Demander une case qui n'existe pas, c'est un débordement."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette nuit, une étoile de plus s'éteint, celle de la case <code>n</code>. Zénith veut garder son éclat en souvenir, avant de vider la case.",
      demande: "Range l'éclat de la case <code>n</code> dans <code>souvenir</code>, puis mets 0 dans cette case. Deux lignes.",
      reponses: ["souvenir ← eclats[n]\neclats[n] ← 0"],
      faux: [
        { t: "eclats[n] ← 0\nsouvenir ← eclats[n]", non: "Trop tard : la case est déjà vide. Le souvenir d'abord." },
        { t: "souvenir ← n\neclats[n] ← 0", non: "<code>n</code>, c'est le numéro de la case. Zénith veut ce qu'il y avait dedans." },
        { t: "souvenir ← eclats[n]\neclats ← 0", non: "Tout le registre serait remplacé par un zéro ! Une seule case, celle de l'étoile." },
        { t: "souvenir ← eclats[n]\nn ← 0", non: "Tu changes le numéro, pas la case." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR n DE 2 A 5 PAS 3 FAIRE", "    eclats : [ 99 ][ 95 ][ 91 ][ 88 ][ 80 ]", "@", "    Écrire(\"Souvenir : \", souvenir, \". Case \", n, \" : \", eclats[n], \", case 1 : \", eclats[1])", "FINPOUR"], sortie: "Souvenir : 95. Case 2 : 0, case 1 : 99\nSouvenir : 80. Case 5 : 0, case 1 : 99" },
      indices: [
        "Une case s'utilise comme une variable : à droite ou à gauche de la flèche.",
        "D'abord on lit la case. Ensuite seulement, on l'écrase.",
        "<code>eclats[n]</code> est à droite de la première flèche, à gauche de la seconde."
      ],
      reussite: "Zénith recopie le nombre dans un petit carnet, d'une écriture très droite. La case est vide. Elle passe quand même un coup de chiffon dessus."
    }
  ],
  fin: "La case 464 contient une étoile minuscule, que Zénith a mis trois ans à trouver. « Après elle, plus rien, dit-elle. J'ai regardé. » Mais son doigt est resté posé sur le mur, juste à côté. Là où il n'y a pas de case. « J'ai bien regardé », répète-t-elle, moins fort.",
  acquis: "Tu sais lire et remplir une case, distinguer l'indice de la valeur, et t'arrêter avant de déborder.",
  suite: "Cent cinq étoiles disparues, rangées dans l'ordre où elles sont parties. « Et si on les relisait toutes, une par une ? » propose Tison. C'est long. Mais les lucioles adorent passer partout."
};
