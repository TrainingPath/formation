/* Jour 2 — « Le Vol des étoiles », épisode 2 : VARIABLES, l'affectation, la trace, l'échange de deux variables.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Deux bocaux, une lumière",
  decor: "observatoire",
  avant: "La plus brillante des étoiles a disparu. Zénith, l'astronome, crie au voleur. Ses lucioles font exactement ce qu'on leur écrit, et rien d'autre.",
  debut: "Deuxième nuit. Deux étoiles de plus se sont éteintes, sans un bruit. Zénith aligne des bocaux sur la table, une étiquette sur chacun. « Une seule chose par bocal, dit-elle. Ce qu'on y met chasse ce qui s'y trouvait. » Tison a déjà la tête coincée dans le troisième.",
  but: "Apprends aux lucioles à retenir quelque chose.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Avant de remplir un bocal, il faut l'annoncer, et dire ce qu'il contiendra. Zénith en veut un pour le nom de l'étoile volée.",
      demande: "Choisis la ligne qui annonce ce bocal.",
      montre: ["VARIABLES", "    @", "DEBUT", "    etoile ← \"la Veilleuse\""],
      choix: [
        { t: "etoile : ENTIER", non: "Un <code>ENTIER</code> est un nombre. « la Veilleuse » est un texte." },
        { t: "CHAINE : etoile", non: "À l'envers : d'abord l'étiquette du bocal, ensuite ce qu'il contiendra." },
        { t: "etoile : CHAINE", oui: true },
        { t: "etoile ← CHAINE", non: "La flèche remplit un bocal. Ici, on l'annonce seulement." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "    Écrire(\"Dans le bocal : \", etoile)", "FIN"], sortie: "Dans le bocal : la Veilleuse" },
      indices: [
        "L'étiquette, deux-points, puis le type.",
        "Le nom d'une étoile, c'est du texte.",
        "Le type des textes s'appelle <code>CHAINE</code>."
      ],
      reussite: "Une luciole se glisse dans le bocal et forme le nom de l'étoile, tout petit, contre le verre. Zénith le range près de la fenêtre.",
      trouve: "On annonce une variable avec son nom et son type : <code>etoile : CHAINE</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le bocal <code>ciel</code>, le nombre d'étoiles. La première nuit, une de moins. La deuxième, deux de moins. Les lucioles suivent les lignes, l'une après l'autre.",
      demande: "Quel nombre reste-t-il dans <code>ciel</code>, à la fin ?",
      montre: ["ciel ← 464", "ciel ← ciel - 1", "ciel ← ciel - 2"],
      reponses: ["461"],
      faux: [
        { t: "464", non: "C'était au départ. Chaque flèche remplace ce que le bocal contenait." },
        { t: "463", non: "C'était après la première nuit. Il reste une ligne à suivre." },
        { t: "462", non: "À la troisième ligne, <code>ciel</code> ne vaut déjà plus 464." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(ciel)"] },
      indices: [
        "Fais la trace : note ce que contient le bocal après chaque ligne.",
        "À droite de la flèche, c'est l'ancienne valeur. À gauche, la nouvelle.",
        "464, puis 463. Et ensuite, encore deux de moins."
      ],
      reussite: "Quatre cent soixante et une. Le nombre est exact, et personne n'est content. Tison a sorti la tête du bocal. Il a gardé le couvercle.",
      trouve: "Une variable ne garde qu'une valeur : la nouvelle écrase l'ancienne."
    },
    {
      type: "ordonner", code: true,
      recit: "Catastrophe : Tison a remis les lucioles du nord dans le bocal du sud, et celles du sud dans le bocal du nord. Il reste un bocal vide sur l'étagère.",
      demande: "Échange les deux sans rien perdre. Le bocal <code>vide</code> est là pour aider.",
      morceaux: ["vide ← nord", "nord ← sud", "sud ← vide"],
      preuve: { lang: "pseudo", dans: ["nord ← \"les lucioles du sud\"", "sud ← \"les lucioles du nord\"", "@", "Écrire(\"Au nord : \", nord)", "Écrire(\"Au sud : \", sud)"], sortie: "Au nord : les lucioles du nord\nAu sud : les lucioles du sud" },
      indices: [
        "Dès qu'on remplit un bocal, ce qu'il contenait est perdu.",
        "Mets donc d'abord le contenu de <code>nord</code> à l'abri.",
        "<code>nord</code> est à l'abri : on peut le remplir. <code>sud</code> vient en dernier."
      ],
      reussite: "Une pincée de lucioles attend dans le bocal vide, le temps que les autres passent. Personne ne s'est mélangé. « Trois gestes pour deux bocaux, dit Tison. C'est cher. »",
      trouve: "Pour échanger deux variables, il en faut une troisième."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un dernier bocal : <code>disparues</code>. Zénith compte sur lui pour toutes les nuits qui viennent. Elle n'a aucune idée du nombre qu'il contiendra demain.",
      demande: "Écris la ligne qui ajoute 1 à <code>disparues</code>, quoi qu'il contienne.",
      reponses: ["disparues ← disparues + 1", "disparues ← 1 + disparues"],
      faux: [
        { t: "disparues ← 1", non: "Ça efface tout, et ça met 1. Il fallait partir de ce que le bocal contient déjà." },
        { t: "disparues + 1", non: "Le calcul est bon, mais son résultat n'est rangé nulle part." },
        { t: "disparues = disparues + 1", non: "Ici, on ne dit pas « égal ». On remplit un bocal : il faut la flèche." },
        { t: "disparues + 1 ← disparues", non: "La flèche pointe vers le bocal qu'on remplit. À gauche, juste son nom." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR avant DE 3 A 9 PAS 6 FAIRE", "    disparues ← avant", "@", "    Écrire(\"Il y en avait \", avant, \", il y en a \", disparues)", "FINPOUR"], sortie: "Il y en avait 3, il y en a 4\nIl y en avait 9, il y en a 10" },
      indices: [
        "Il y a <code>disparues</code> des deux côtés de la flèche.",
        "À droite : l'ancienne valeur, et 1 de plus.",
        "<code>disparues ←</code>, puis le calcul qui part de <code>disparues</code>."
      ],
      reussite: "Trois devient quatre, neuf devient dix. Le bocal suivra, nuit après nuit. « Il ne reste plus qu'à espérer qu'il s'arrête », dit Zénith."
    }
  ],
  fin: "Trois étoiles en deux nuits. Zénith verrouille le dôme, vérifie, revérifie. Dernière a compté, elle aussi. « Une, puis deux », dit-elle. Personne ne l'écoute. Alors elle le répète à l'oreille de Tison, qui fronce les sourcils. « Une, puis deux… Et après deux ? »",
  acquis: "Tu sais annoncer une variable, la remplir, la changer à partir d'elle-même, et échanger deux contenus.",
  suite: "Zénith sort d'un coffre un très vieux rouleau, à moitié brûlé. « Le voleur s'était annoncé, dit-elle. Il y a mille ans. » Mais les lucioles refusent de le lire : elles veulent savoir si c'est un nombre ou un texte."
};
