/* Jour 13 — « Le Vol des étoiles », épisode 13 : une boucle dans une boucle, les grilles, la borne qui dépend du dehors.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Dessine les nuits",
  decor: "observatoire20",
  avant: "Le capitaine Verrou a pris les lampes de Nadir pour les étoiles volées, et l'a arrêté. « Dessine les nuits », a dit Nadir à sa sœur.",
  debut: "Zénith n'a pas dormi. Elle n'a pas parlé non plus. Devant elle, une feuille quadrillée, grande comme une nappe. « Une ligne par nuit, dit-elle enfin. Une marque par étoile disparue. C'est idiot. C'est bien une idée de lui. » Elle te tend le crayon.",
  but: "Dessine les disparitions, nuit après nuit, et regarde.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux boucles, l'une dans l'autre. Dernière demande laquelle tourne le plus vite. Tison dit que ça dépend de celle qui a mangé.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["POUR i DE 1 A 2 FAIRE", "    POUR j DE 1 A 3 FAIRE", "        Écrire(i, \"-\", j)", "    FINPOUR", "FINPOUR"],
      reponses: ["1-1\n1-2\n1-3\n2-1\n2-2\n2-3"],
      faux: [
        { t: "1-1\n2-1\n1-2\n2-2\n1-3\n2-3", non: "C'est la boucle du dedans qui fait un tour complet pour chaque tour du dehors." },
        { t: "1-1\n2-2", non: "Les deux boucles n'avancent pas ensemble : l'une attend que l'autre ait fini." },
        { t: "1-1\n1-2\n1-3", non: "Ça, c'est le premier tour du dehors. Il en reste un." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Pour <code>i</code> égal à 1, <code>j</code> fait tout son chemin.",
        "Ensuite <code>i</code> passe à 2, et <code>j</code> recommence à 1.",
        "Deux fois trois : six lignes."
      ],
      reussite: "Six lignes, dans l'ordre. La boucle du dedans court, celle du dehors marche. « Celle du dehors a mangé », conclut Tison.",
      trouve: "La boucle du dedans fait un tour complet à chaque tour du dehors."
    },
    {
      type: "ordonner", code: true,
      recit: "Un essai, sur un coin de la nappe : un simple rectangle, trois lignes de cinq marques. Les lucioles tiennent chacune un petit bout de craie.",
      demande: "Remets dans l'ordre, pour dessiner trois lignes de cinq étoiles.",
      morceaux: ["POUR ligne DE 1 A 3 FAIRE", "    POUR col DE 1 A 5 FAIRE", "        Écrire(\"*\") sans saut de ligne", "    FINPOUR", "    Aller à la ligne", "FINPOUR"],
      preuve: { lang: "pseudo", sortie: "*****\n*****\n*****" },
      indices: [
        "Dehors, les lignes. Dedans, les colonnes.",
        "Une étoile à la fois, sans quitter la ligne.",
        "On va à la ligne quand la boucle du dedans est finie."
      ],
      reussite: "Un rectangle parfait. Zénith ne sourit pas, mais elle ne le corrige pas non plus. De sa part, c'est énorme.",
      trouve: "Dehors les lignes, dedans les colonnes. Et on va à la ligne entre les deux."
    },
    {
      type: "toucher", code: true,
      recit: "Mais les nuits ne sont pas des rectangles. La nuit 1 a perdu une étoile, la nuit 2 en a perdu deux… Le nombre de marques doit suivre le numéro de la ligne.",
      demande: "Choisis la boucle du dedans.",
      montre: ["POUR i DE 1 A 4 FAIRE", "    @", "        Écrire(\"*\") sans saut de ligne", "    FINPOUR", "    Aller à la ligne", "FINPOUR"],
      choix: [
        { t: "POUR j DE 1 A 4 FAIRE", non: "Toutes les nuits auraient quatre étoiles. Regarde : c'est un carré." },
        { t: "POUR j DE i A 4 FAIRE", non: "Regarde le dessin : il rétrécit, au lieu de grandir." },
        { t: "POUR i DE 1 A i FAIRE", non: "<code>i</code> compte déjà les lignes. Il faut un autre compteur pour les étoiles." },
        { t: "POUR j DE 1 A i FAIRE", oui: true }
      ],
      preuve: { lang: "pseudo", sortie: "*\n**\n***\n****" },
      indices: [
        "La ligne numéro <code>i</code> doit contenir <code>i</code> étoiles.",
        "La borne de fin n'est pas forcément un nombre.",
        "Un compteur neuf, qui va de 1 jusqu'à <code>i</code>."
      ],
      reussite: "Une, deux, trois, quatre. Zénith s'est penchée si près que ses épingles touchent le papier.",
      trouve: "La borne du dedans peut être le compteur du dehors."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maintenant, les vraies. Treize nuits. Zénith a éteint la dernière bougie : elle dit qu'on dessine mieux avec les doigts.",
      demande: "Écris la boucle du dedans : autant d'étoiles <code>*</code> que <code>nuit</code>, sans saut de ligne. Trois lignes.",
      montre: ["POUR nuit DE 1 A 13 FAIRE", "@", "    Aller à la ligne", "FINPOUR"],
      reponses: ["    POUR j DE 1 A nuit FAIRE\n        Écrire(\"*\") sans saut de ligne\n    FINPOUR"],
      faux: [
        { t: "    POUR j DE 1 A 13 FAIRE\n        Écrire(\"*\") sans saut de ligne\n    FINPOUR", non: "Treize étoiles à chaque ligne : c'est un carré. Or la nuit 1 n'en a perdu qu'une." },
        { t: "    POUR nuit DE 1 A nuit FAIRE\n        Écrire(\"*\") sans saut de ligne\n    FINPOUR", non: "<code>nuit</code> compte déjà les lignes. Il faut un compteur neuf, par exemple <code>j</code>." },
        { t: "    POUR j DE 1 A nuit FAIRE\n        Écrire(\"*\")\n    FINPOUR", non: "Chaque étoile part à la ligne. Il manque trois mots après la parenthèse." },
        { t: "    Écrire(\"*\") sans saut de ligne", non: "Une seule étoile par nuit. Il faut la répéter." }
      ],
      preuve: { lang: "pseudo", sortie: "*\n**\n***\n****\n*****\n******\n*******\n********\n*********\n**********\n***********\n************\n*************" },
      indices: [
        "Une boucle <code>POUR</code>, avec un compteur neuf.",
        "Elle va de 1 jusqu'au numéro de la nuit.",
        "Au milieu, une étoile, <code>sans saut de ligne</code>. À la fin, <code>FINPOUR</code>."
      ],
      reussite: "Un triangle. Parfait. Une seule devant, et des rangs qui s'élargissent derrière. Tison penche la tête d'un côté, puis de l'autre. « J'ai déjà vu ça, dit-il. En automne. »"
    }
  ],
  fin: "« En automne ? » répète Zénith. Tison cherche. Il cherche si fort que ça fume. « Je ne sais plus, dit-il enfin. C'était très haut. Ça criait. Et ça m'avait rendu un peu triste. » Dehors, treize étoiles s'éteignent, une à une, sans un cri.",
  acquis: "Tu sais mettre une boucle dans une autre, dessiner une grille, et faire dépendre une borne de l'autre compteur.",
  suite: "Trente rangs, quatre cent soixante-cinq étoiles, dit le dessin. Quatre cent soixante-quatre, dit le registre. Zénith tire un grand rideau. Derrière, un mur entier de casiers numérotés. « Vérifie, dit-elle. Case par case. »"
};
