/* Jour 16 — « Le Vol des étoiles », épisode 16 : la recherche séquentielle, le drapeau, la position, s'arrêter à temps.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Mille portes",
  decor: "observatoire10",
  avant: "Les étoiles s'éteignent de la plus grande à la plus petite. Quand on les a appelées par leur nom, quelque chose a répondu. Nadir est en prison.",
  debut: "Le grand livre du capitaine Verrou pèse plus lourd que Tison. Mille pages, une par porte. Sur chaque page, qui est derrière. Rien n'est rangé : le capitaine écrit là où le livre s'ouvre. Babiole l'a « emprunté » pour la nuit. « Je le rends demain, dit-elle. Presque sûr. »",
  but: "Trouve derrière quelle porte Nadir est enfermé.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "D'abord, une question simple : son nom est-il dans ce livre ? Une luciole porte un drapeau. Il est baissé. Il ne se lèvera que si on trouve.",
      demande: "Remets la recherche dans l'ordre.",
      morceaux: ["trouve ← FAUX", "POUR i DE 1 A n FAIRE", "    SI t[i] = cherche ALORS trouve ← VRAI FINSI", "FINPOUR", "Écrire(cherche, \" dans le livre ? \", trouve)"],
      preuve: { lang: "pseudo", dans: ["t : [ \"un voleur de poules\" ][ \"Nadir\" ][ \"personne\" ][ \"un balai\" ]", "n ← TAILLE(t)", "POUR essai DE 1 A 2 FAIRE", "    SI essai = 1 ALORS cherche ← \"Tison\" SINON cherche ← \"Nadir\" FINSI", "@", "FINPOUR"], sortie: "Tison dans le livre ? FAUX\nNadir dans le livre ? VRAI" },
      indices: [
        "Le drapeau est baissé avant de commencer, une seule fois.",
        "À chaque page, on regarde. On ne rebaisse jamais le drapeau.",
        "La réponse ne se donne qu'après la dernière page."
      ],
      reussite: "Tison n'y est pas, et il respire. Nadir y est, entre un voleur de poules et un balai. « Pourquoi un balai ? » demande Tison. Personne ne préfère savoir.",
      trouve: "Un drapeau part à <code>FAUX</code>, passe à <code>VRAI</code>, et n'en redescend plus."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Savoir qu'il y est, c'est bien. Savoir où, c'est mieux. Un détail : certains prisonniers apparaissent deux fois. Le capitaine arrête parfois les gens deux fois.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["t : [ 40 ][ 7 ][ 88 ][ 7 ]", "position ← 0", "POUR i DE 1 A 4 FAIRE", "    SI t[i] = 7 ET position = 0 ALORS", "        position ← i", "    FINSI", "FINPOUR", "Écrire(position)"],
      reponses: ["2"],
      faux: [
        { t: "4", non: "Au deuxième 7, <code>position</code> ne vaut déjà plus 0 : la condition est fausse." },
        { t: "7", non: "7, c'est ce qu'on cherche. On demande dans quelle case il est." },
        { t: "0", non: "0 voudrait dire qu'on n'a rien trouvé. Or il y a bien un 7." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "<code>position</code> retient un numéro de case.",
        "Il ne change que s'il vaut encore 0.",
        "C'est donc le premier 7 qui compte."
      ],
      reussite: "La deuxième case. Zéro veut dire « pas trouvé » : aucune porte ne porte ce numéro. Le capitaine a vérifié, une fois. Il est resté bloqué deux jours.",
      trouve: "Une position à 0 veut dire « pas trouvé »."
    },
    {
      type: "toucher", code: true,
      recit: "Tourner mille pages quand on a trouvé à la troisième, c'est idiot. Il faut s'arrêter à temps. Mais aussi s'arrêter à la fin, si le nom n'y est pas.",
      demande: "Choisis la bonne condition.",
      montre: ["TANT QUE @ FAIRE", "    i ← i + 1", "FINTANTQUE", "SI i <= n ALORS", "    Écrire(cherche, \" : page \", i)", "SINON", "    Écrire(cherche, \" : absent\")", "FINSI"],
      choix: [
        { t: "t[i] ≠ cherche ET i <= n", non: "Il regarde la page avant de vérifier qu'elle existe. Pour un absent, il déborde." },
        { t: "i < n ET t[i] ≠ cherche", non: "Il s'arrête sur la dernière page sans la lire, et croit avoir trouvé." },
        { t: "i <= n OU t[i] ≠ cherche", non: "Avec <code>OU</code>, il continue tant qu'il reste des pages, même après avoir trouvé." },
        { t: "i <= n ET t[i] ≠ cherche", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["t : [ \"un balai\" ][ \"personne\" ][ \"Nadir\" ]", "n ← TAILLE(t)", "POUR essai DE 1 A 2 FAIRE", "    SI essai = 1 ALORS cherche ← \"Nadir\" SINON cherche ← \"Tison\" FINSI", "    i ← 1", "@", "FINPOUR"], sortie: "Nadir : page 3\nTison : absent" },
      indices: [
        "On continue s'il reste des pages, et si ce n'est pas la bonne.",
        "Il faut vérifier que la page existe avant de la lire.",
        "<code>i &lt;= n</code> en premier. La dernière page compte."
      ],
      reussite: "Page 3 pour l'un, absent pour l'autre. Tison a demandé qu'on vérifie encore une fois. Il avait un petit doute.",
      trouve: "D'abord <code>i &lt;= n</code>, ensuite <code>t[i]</code> : on vérifie avant d'ouvrir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vrai livre, maintenant. Mille pages. Aucun raccourci : rien n'est rangé, il faut les regarder toutes. Les lucioles se crachent dans les pattes.",
      demande: "<code>position</code> vaut 0. Parcours les <code>n</code> cases de <code>t</code>, et ranges-y le numéro de celle qui contient <code>cherche</code>.",
      reponses: ["POUR i DE 1 A n FAIRE\n    SI t[i] = cherche ALORS\n        position ← i\n    FINSI\nFINPOUR"],
      faux: [
        { t: "POUR i DE 1 A n FAIRE\n    SI t[i] = cherche ALORS\n        position ← t[i]\n    FINSI\nFINPOUR", non: "Ça range son nom. On cherche le numéro de la porte." },
        { t: "POUR i DE 1 A n FAIRE\n    position ← i\nFINPOUR", non: "Tu retiens toutes les portes, donc la dernière. Il faut poser la question d'abord." },
        { t: "POUR i DE 1 A n FAIRE\n    SI i = cherche ALORS\n        position ← i\n    FINSI\nFINPOUR", non: "Tu compares le numéro de la page. Il faut comparer ce qui est écrit dessus." },
        { t: "POUR i DE 1 A n FAIRE\n    SI t[i] = cherche ALORS\n        position ← i\nFINPOUR", non: "Le <code>SI</code> n'est pas refermé." }
      ],
      preuve: { lang: "pseudo", dans: ["VARIABLES t : TABLEAU[1..1000] DE CHAINES", "    k, n, i, position : ENTIER", "    cherche : CHAINE", "POUR k DE 1 A 1000 FAIRE", "    t[k] ← \"personne\"", "FINPOUR", "t[731] ← \"Nadir\"", "n ← 1000", "cherche ← \"Nadir\"", "position ← 0", "@", "Écrire(\"Nadir : porte \", position)"], sortie: "Nadir : porte 731" },
      indices: [
        "Une boucle sur toutes les pages, une question à chaque page.",
        "On compare la case du tour à <code>cherche</code>.",
        "Si c'est la bonne, <code>position</code> reçoit le numéro du tour."
      ],
      reussite: "Porte 731. Mille pages tournées, jusqu'à la dernière, et une luciole qui s'est endormie à la six centième. On la laisse dans le livre, comme marque-page."
    }
  ],
  fin: "Zénith répète le nombre trois fois, tout bas. Puis elle referme le livre. « Il a froid, là-bas, dit-elle, comme si ça n'avait aucune importance. Il a toujours eu froid aux pieds. » C'est la première fois en trente ans qu'elle parle de lui au présent.",
  acquis: "Tu sais chercher une valeur dans un tableau en désordre, retenir sa position, et t'arrêter sans déborder.",
  suite: "Dehors, il gèle à pierre fendre. Moins douze, moins quinze, moins vingt. Sauf à un endroit. Tison l'a senti du bout de la queue : sur le lac, la glace est moins froide qu'ailleurs."
};
