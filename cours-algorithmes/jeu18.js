/* Jour 18 — « Le Vol des étoiles », épisode 18 : les tableaux à deux dimensions, [ligne][colonne], le double POUR.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "La carte du lac",
  decor: "lac",
  avant: "Au milieu du lac, sous la neige, quelqu'un a percé des trous il y a très longtemps : un, puis deux, puis trois…",
  debut: "La carte de Zénith couvre la moitié du lac. Des lignes, des colonnes, une case par pas. Dans chaque case, un nombre. « La ligne d'abord, la colonne ensuite, prévient-elle. Sinon, on tombe à l'eau. » Tison regarde l'eau. Puis la carte. Puis l'eau.",
  but: "Dresse la carte des trous, et regarde ce qu'elle dessine.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Ici, chaque nombre est une épaisseur de glace. Avant de poser le pied, mieux vaut lire la bonne case.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["glace : [ 30 ][ 25 ][ 41 ]", "        [ 18 ][ 36 ][ 22 ]", "        [ 27 ][ 33 ][ 19 ]", "Écrire(glace[2][3])", "Écrire(glace[3][1])"],
      reponses: ["22\n27"],
      faux: [
        { t: "33\n41", non: "Tu as lu la colonne d'abord. C'est la ligne qui vient en premier." },
        { t: "22\n41", non: "La seconde est à la ligne 3, colonne 1. Pas l'inverse." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Le premier crochet choisit la ligne, le second la colonne.",
        "<code>[2][3]</code> : descends à la ligne 2, puis avance jusqu'à la colonne 3.",
        "Pour la seconde : troisième ligne, première case."
      ],
      reussite: "Vingt-deux pouces, vingt-sept pouces : ça tient. Tison pose une patte. Puis la reprend. Puis la repose.",
      trouve: "<code>t[ligne][colonne]</code> : la ligne d'abord, la colonne ensuite."
    },
    {
      type: "toucher", code: true,
      recit: "Sur la carte des trous, un 1 marque un trou, un 0 de la glace pleine. Zénith veut le nombre de trous de la ligne 2, et de celle-là seulement.",
      demande: "Choisis la ligne qui manque.",
      montre: ["trous ← 0", "POUR j DE 1 A 5 FAIRE", "    @", "FINPOUR", "Écrire(\"Trous de la ligne 2 : \", trous)"],
      choix: [
        { t: "trous ← trous + carte[j][2]", non: "Ça, c'est la colonne 2. Et la carte n'a que trois lignes : on finit par déborder." },
        { t: "trous ← trous + carte[2][j]", oui: true },
        { t: "trous ← trous + carte[2][2]", non: "Tu relis cinq fois la même case. Rien ne bouge." },
        { t: "trous ← trous + carte[j][j]", non: "Là, tu descends en diagonale." }
      ],
      preuve: { lang: "pseudo", dans: ["carte : [ 0 ][ 0 ][ 1 ][ 0 ][ 0 ]", "        [ 0 ][ 1 ][ 0 ][ 1 ][ 0 ]", "        [ 1 ][ 0 ][ 1 ][ 0 ][ 1 ]", "@"], sortie: "Trous de la ligne 2 : 2" },
      indices: [
        "Demande-toi ce qui varie : la ligne, ou la colonne ?",
        "La ligne reste 2. C'est <code>j</code> qui avance.",
        "La ligne se met dans le premier crochet."
      ],
      reussite: "Deux trous sur la ligne 2. « Sur la 1, il y en a un seul, dit Dernière. Je dis ça, je ne dis rien. »",
      trouve: "Ligne fixe : la boucle avance sur les colonnes."
    },
    {
      type: "ordonner", code: true,
      recit: "On dessine tout. Un trou : <code>o</code>. De la glace : un point. Les lucioles se placent au-dessus du lac, chacune au-dessus de sa case, et attendent l'ordre.",
      demande: "Remets dans l'ordre, pour dessiner la carte ligne par ligne.",
      morceaux: ["POUR i DE 1 A 4 FAIRE", "    POUR j DE 1 A 7 FAIRE", "        SI carte[i][j] = 1 ALORS", "            Écrire(\"o\") sans saut de ligne", "        SINON", "            Écrire(\".\") sans saut de ligne", "        FINSI", "    FINPOUR", "    Aller à la ligne", "FINPOUR"],
      preuve: { lang: "pseudo", dans: ["carte : [ 0 ][ 0 ][ 0 ][ 1 ][ 0 ][ 0 ][ 0 ]", "        [ 0 ][ 0 ][ 1 ][ 0 ][ 1 ][ 0 ][ 0 ]", "        [ 0 ][ 1 ][ 0 ][ 1 ][ 0 ][ 1 ][ 0 ]", "        [ 1 ][ 0 ][ 1 ][ 0 ][ 1 ][ 0 ][ 1 ]", "@"], sortie: "...o...\n..o.o..\n.o.o.o.\no.o.o.o" },
      indices: [
        "Dehors, les lignes de la carte. Dedans, les colonnes.",
        "La question se pose à chaque case : trou, ou glace ?",
        "On va à la ligne quand toutes les colonnes sont passées."
      ],
      reussite: "Un, deux, trois, quatre. Le même triangle. Celui des nuits. Zénith porte la main à sa bouche. Personne ne parle pendant un long moment.",
      trouve: "Les trous du lac et les nuits du ciel font le même dessin."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut savoir combien il y en a en tout. La vraie carte est grande : <code>lignes</code> lignes, <code>colonnes</code> colonnes. Les lucioles sont prêtes. Dernière s'est mise au bout du dernier rang.",
      demande: "Ajoute à <code>total</code>, qui vaut 0, toutes les cases de <code>carte</code>. Cinq lignes.",
      reponses: ["POUR i DE 1 A lignes FAIRE\n    POUR j DE 1 A colonnes FAIRE\n        total ← total + carte[i][j]\n    FINPOUR\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A lignes FAIRE\n    total ← total + carte[i][i]\nFINPOUR", non: "Une seule boucle ne suit que la diagonale. Il en faut deux, l'une dans l'autre." },
        { t: "POUR i DE 1 A lignes FAIRE\n    POUR j DE 1 A colonnes FAIRE\n        total ← total + carte[j][i]\n    FINPOUR\nFINPOUR", non: "Les crochets sont inversés : la ligne d'abord, sinon on déborde." },
        { t: "POUR i DE 1 A lignes FAIRE\n    POUR j DE 1 A colonnes FAIRE\n        total ← total + 1\n    FINPOUR\nFINPOUR", non: "Ça compte toutes les cases, même la glace. Ajoute ce que la case contient." },
        { t: "POUR i DE 1 A lignes FAIRE\n    POUR j DE 1 A colonnes FAIRE\n        total ← total + carte[i][j]\n    FINPOUR", non: "Deux boucles ouvertes, une seule refermée." }
      ],
      preuve: { lang: "pseudo", dans: ["VARIABLES carte : TABLEAU[1..30][1..59] D'ENTIERS", "    lignes, colonnes, a, b, total : ENTIER", "lignes ← 30", "colonnes ← 59", "POUR a DE 1 A 30 FAIRE", "    POUR b DE 1 A 59 FAIRE", "        SI b >= 31 - a ET b <= 29 + a ET (a + b) MOD 2 = 1 ALORS", "            carte[a][b] ← 1", "        SINON", "            carte[a][b] ← 0", "        FINSI", "    FINPOUR", "FINPOUR", "total ← 0", "@", "Écrire(\"Trous en tout : \", total)"], sortie: "Trous en tout : 465" },
      indices: [
        "Une boucle sur les lignes. Dedans, une boucle sur les colonnes.",
        "Au cœur, une seule instruction : ajouter la case au total.",
        "La case, c'est <code>carte</code>, avec la ligne puis la colonne."
      ],
      reussite: "Quatre cent soixante-cinq. Encore. Tison enfonce sa patte dans un trou. « C'est drôle, dit-il. On dirait la place pour un pied de lampe. »"
    }
  ],
  fin: "Contre la vitre, Zénith pose la carte des trous sur le dessin des nuits. Les deux triangles se recouvrent exactement. « Quelqu'un attendait ça, dit-elle. Il y a mille ans, quelqu'un a préparé la place. » La place de quoi ? Elle n'ose pas finir sa phrase.",
  acquis: "Tu sais lire une grille avec deux indices, parcourir une ligne, une colonne, ou toute la grille.",
  suite: "Au beau milieu des trous, sous la glace, il y a un mot gravé. Trois lettres seulement. De ce côté-ci, on arrive à le lire. De l'autre aussi, jure Tison, qui vient de tomber à l'eau."
};
