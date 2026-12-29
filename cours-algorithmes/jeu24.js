/* Jour 24 — « Le Vol des étoiles », épisode 24 : le tri à bulles, un passage, l'échange, la borne qui rétrécit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Voisine contre voisine",
  decor: "observatoire4",
  avant: "Nadir est libre. Les étoiles se poseront dans sept nuits, s'il y a des lampes pour les guider. Et les lampes sont dans la réserve du capitaine Verrou.",
  debut: "La réserve sent la cire froide. Quatre cent soixante-quatre lampes éteintes, sur une étagère interminable, dans le désordre le plus complet. « De la plus petite à la plus grosse, chuchote Nadir. Sinon, sur la glace, on ne s'y retrouvera jamais. » Quelqu'un éternue. C'est l'étagère.",
  but: "Range les lampes par taille, sans lumière et sans bruit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le noir, on ne peut comparer que deux voisines, celles qu'on a sous la main. Si celle de gauche est plus grosse, on les échange. Et on avance d'un pas.",
      demande: "Un seul passage. Écris les quatre cases de <code>t</code>, une par ligne.",
      montre: ["t : [ 7 ][ 3 ][ 9 ][ 4 ]", "POUR i DE 1 A 3 FAIRE", "    SI t[i] > t[i + 1] ALORS", "        échanger t[i] et t[i + 1]", "    FINSI", "FINPOUR"],
      reponses: ["3\n7\n4\n9"],
      faux: [
        { t: "3\n4\n7\n9", non: "Un seul passage ne range pas tout. Seule la plus grosse est sûre d'être arrivée." },
        { t: "7\n3\n4\n9", non: "7 est plus gros que 3 : la première paire s'échange aussi." },
        { t: "3\n7\n9\n4", non: "Il reste la dernière paire : 9 est plus gros que 4." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "POUR k DE 1 A 4 FAIRE", "    Écrire(t[k])", "FINPOUR"] },
      indices: [
        "Trois comparaisons : cases 1 et 2, puis 2 et 3, puis 3 et 4.",
        "7 et 3 s'échangent. Ensuite, 7 rencontre 9.",
        "9 rencontre 4, et passe derrière."
      ],
      reussite: "La plus grosse a remonté toute l'étagère, de voisine en voisine, comme une bulle. « La voilà au bout, dit Nadir. Elle ne bougera plus. »",
      trouve: "Après un passage, la plus grosse est à sa place définitive."
    },
    {
      type: "ordonner", code: true,
      recit: "Échanger deux lampes, à deux pattes, dans le noir : Tison a déjà essayé de les prendre en même temps. On balaie les morceaux. Il en reste assez, il y avait un vase.",
      demande: "Remets l'échange dans l'ordre.",
      morceaux: ["garde ← t[i]", "t[i] ← t[i + 1]", "t[i + 1] ← garde"],
      preuve: { lang: "pseudo", dans: ["t : [ 9 ][ 4 ]", "i ← 1", "@", "Écrire(\"À gauche : \", t[1])", "Écrire(\"À droite : \", t[2])"], sortie: "À gauche : 4\nÀ droite : 9" },
      indices: [
        "Trois gestes, comme pour les bocaux de la deuxième nuit.",
        "On met d'abord celle de gauche de côté.",
        "Celle qu'on a mise de côté se repose en dernier."
      ],
      reussite: "Une de côté, l'autre à sa place, la première derrière. Pas un tintement. Dans le couloir, la ronde passe sans s'arrêter.",
      trouve: "Pour échanger deux cases, il faut toujours une troisième place."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut recommencer, passage après passage. Mais inutile de retourner voir celles qui sont déjà au bout. Chaque passage est un peu plus court que le précédent.",
      demande: "Choisis la boucle du dedans.",
      montre: ["POUR passage DE 1 A n - 1 FAIRE", "    @", "        SI t[i] > t[i + 1] ALORS", "            échanger t[i] et t[i + 1]", "        FINSI", "    FINPOUR", "FINPOUR"],
      choix: [
        { t: "POUR i DE 1 A n FAIRE", non: "La toute dernière n'a pas de voisine de droite : débordement." },
        { t: "POUR i DE passage A n - 1 FAIRE", non: "Tu oublies le début de l'étagère, alors que c'est la fin qui est déjà rangée." },
        { t: "POUR i DE 1 A passage FAIRE", non: "Le premier passage s'arrêterait à la première paire. Ça s'allonge au lieu de rétrécir." },
        { t: "POUR i DE 1 A n - passage FAIRE", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ 5 ][ 2 ][ 8 ][ 3 ][ 1 ]", "n ← TAILLE(t)", "@", "POUR k DE 1 A n FAIRE", "    Écrire(t[k], \" \") sans saut de ligne", "FINPOUR"], sortie: "1 2 3 5 8" },
      indices: [
        "Après le premier passage, une lampe est bien placée au bout. Après deux, deux lampes.",
        "On part toujours du début de l'étagère.",
        "On s'arrête d'autant plus tôt que <code>passage</code> est grand."
      ],
      reussite: "Un, deux, trois, cinq, huit. Chaque passage est plus court que le précédent. C'est bien le premier travail de Tison qui se termine en avance.",
      trouve: "La fin est déjà triée : la borne rétrécit, <code>n - passage</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les quatre cent soixante-quatre, maintenant. Les lucioles guident les pattes. Au fond de la réserve, une petite lueur tremble. Personne ne l'a encore remarquée.",
      demande: "Si la lampe <code>i</code> est plus grosse que sa voisine de droite, échange-les.",
      montre: ["POUR passage DE 1 A n - 1 FAIRE", "    POUR i DE 1 A n - passage FAIRE", "@", "    FINPOUR", "FINPOUR"],
      reponses: ["        SI t[i] > t[i + 1] ALORS\n            garde ← t[i]\n            t[i] ← t[i + 1]\n            t[i + 1] ← garde\n        FINSI", "        SI t[i] > t[i + 1] ALORS\n            échanger t[i] et t[i + 1]\n        FINSI"],
      faux: [
        { t: "        SI t[i] < t[i + 1] ALORS\n            échanger t[i] et t[i + 1]\n        FINSI", non: "Tu ranges de la plus grosse à la plus petite. C'est l'autre sens." },
        { t: "        SI t[i] > t[i + 1] ALORS\n            t[i] ← t[i + 1]\n            t[i + 1] ← t[i]\n        FINSI", non: "La première est écrasée avant d'être mise de côté : une lampe a disparu." },
        { t: "        échanger t[i] et t[i + 1]", non: "Tu échanges à tous les coups, même celles qui étaient bien. Il faut une question." }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ 12 ][ 40 ][ 7 ][ 33 ][ 7 ][ 25 ][ 1 ]", "n ← TAILLE(t)", "@", "POUR k DE 1 A n FAIRE", "    Écrire(t[k], \" \") sans saut de ligne", "FINPOUR"], sortie: "1 7 7 12 25 33 40" },
      indices: [
        "Une question sur deux voisines, et l'échange si la réponse est oui.",
        "L'échange, c'est trois lignes avec une place de secours. Ou le mot <code>échanger</code>.",
        "On compare <code>t[i]</code> avec <code>t[i + 1]</code> : trop gros à gauche, on échange."
      ],
      reussite: "La dernière lampe glisse à sa place. Et là, tout au bout de l'étagère, dans le recoin, on voit d'où venait la petite lueur."
    }
  ],
  fin: "Le capitaine Verrou est assis par terre, une bougie entre les genoux. « Je viens là quand j'ai trop peur du noir, dit-il. Avec elles, j'ai un peu moins peur. » Personne ne bouge. Il regarde les lampes, puis Nadir. Puis il ferme les yeux. « Je dors, dit-il. Je n'ai rien vu. »",
  acquis: "Tu sais trier en comparant des voisines, échanger deux cases, et raccourcir chaque passage.",
  suite: "Sur le chemin du lac, le traîneau heurte une bosse. Tout est par terre. « Je vais les choisir une par une », dit Zénith. « Moi, je les glisserais à leur place », dit Nadir. Ils se regardent. Oh non."
};
