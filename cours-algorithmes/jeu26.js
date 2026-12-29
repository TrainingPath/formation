/* Jour 26 — « Le Vol des étoiles », épisode 26 : une fonction qui s'appelle elle-même, le cas de base, la descente et la remontée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Une lampe dans une lampe",
  decor: "puits",
  avant: "Il y a 465 trous sur le lac et 464 lampes. La dernière, la plus petite, Nadir essaie de la fabriquer depuis trente ans.",
  debut: "« Mon chef-d'œuvre », dit Nadir. Il ouvre la grosse lampe. Dedans, une lampe plus petite. Il l'ouvre aussi. Dedans, une autre. Tison s'approche, le nez presque dans le verre. Il a très envie de savoir. Et un peu peur que ça ne s'arrête jamais.",
  but: "Ouvre les lampes jusqu'à la dernière, sans t'y perdre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Pour ouvrir une lampe : l'ouvrir, puis ouvrir celle qui est dedans. » Dernière demande ce que veut dire « ouvrir ». Nadir répète la même phrase. C'est normal.",
      demande: "Choisis la ligne où la procédure s'appelle elle-même.",
      montre: ["PROCÉDURE ouvrir(n : ENTIER)", "DEBUT", "    SI n = 0 ALORS", "        Écrire(\"Plus rien à ouvrir.\")", "    SINON", "        Écrire(\"Lampe \", n)", "        @", "    FINSI", "FIN", "", "ouvrir(3)"],
      choix: [
        { t: "ouvrir(n)", non: "Tu rouvres la même lampe. Encore. Et encore. Tison a le vertige." },
        { t: "ouvrir(n + 1)", non: "La suivante serait plus grosse : on s'éloigne de la fin." },
        { t: "ouvrir(n - 1)", oui: true },
        { t: "ouvrir(0)", non: "Tu sautes directement à la fin, sans ouvrir celles du milieu." }
      ],
      preuve: { lang: "pseudo", sortie: "Lampe 3\nLampe 2\nLampe 1\nPlus rien à ouvrir." },
      indices: [
        "Elle s'appelle elle-même, sur quelque chose de plus petit.",
        "À chaque appel, on doit se rapprocher de 0.",
        "La lampe qui est dans la lampe <code>n</code> porte le numéro juste avant."
      ],
      reussite: "Trois, deux, une… plus rien. Tison respire. « Ça s'arrête ! » « Heureusement, dit Nadir. Je n'ai que deux mains. »",
      trouve: "Deux ingrédients : un cas qui s'arrête, et un appel sur plus petit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il faut aussi les refermer. Mais on ne peut pas refermer une grosse lampe tant que la petite, dedans, est encore ouverte. L'ordre se fait tout seul.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["PROCÉDURE ranger(n : ENTIER)", "DEBUT", "    SI n > 0 ALORS", "        Écrire(\"J'ouvre \", n)", "        ranger(n - 1)", "        Écrire(\"Je referme \", n)", "    FINSI", "FIN", "", "ranger(2)"],
      reponses: ["J'ouvre 2\nJ'ouvre 1\nJe referme 1\nJe referme 2"],
      faux: [
        { t: "J'ouvre 2\nJe referme 2\nJ'ouvre 1\nJe referme 1", non: "La lampe 2 attend que tout ce qu'elle contient soit refermé." },
        { t: "J'ouvre 2\nJ'ouvre 1\nJe referme 2\nJe referme 1", non: "On remonte dans l'autre sens : la dernière ouverte se referme en premier." },
        { t: "J'ouvre 2\nJ'ouvre 1", non: "Il reste une ligne à faire après chaque appel. C'est la remontée." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "<code>ranger(2)</code> s'interrompt au milieu, le temps de <code>ranger(1)</code>.",
        "<code>ranger(0)</code> ne fait rien du tout. Alors on remonte.",
        "La lampe 1 se referme d'abord. La 2 attendait."
      ],
      reussite: "On descend en ouvrant, on remonte en refermant. Les lampes rentrent les unes dans les autres, avec des petits « clic » de plus en plus graves.",
      trouve: "La descente, puis la remontée : chaque appel attend celui d'après."
    },
    {
      type: "ordonner", code: true,
      recit: "« De combien de façons peut-on aligner quatre verres ? J'ai tout essayé, dit Nadir. Quatre choix, puis trois, puis deux, puis un. » Il a un carnet entier là-dessus.",
      demande: "Remets la fonction <code>fact</code> dans l'ordre.",
      morceaux: ["FONCTION fact(n : ENTIER) : ENTIER", "DEBUT", "    SI n <= 1 ALORS", "        RETOURNER 1", "    SINON", "        RETOURNER n * fact(n - 1)", "    FINSI", "FIN"],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"Un seul verre : \", fact(1), \" façon\")", "Écrire(\"Quatre verres : \", fact(4), \" façons\")"], sortie: "Un seul verre : 1 façon\nQuatre verres : 24 façons" },
      indices: [
        "Le cas le plus simple d'abord : celui qui répond sans se rappeler.",
        "Avec un seul verre, une seule façon.",
        "Sinon : <code>n</code> fois la réponse pour un verre de moins."
      ],
      reussite: "Vingt-quatre façons. Il les a toutes essayées, et aucune ne donnait une lumière assez petite. « Les verres, ce n'est pas le problème », soupire-t-il.",
      trouve: "<code>n * fact(n - 1)</code> : on fait confiance à la réponse d'en dessous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Le triangle du lac aussi est fait comme ça », dit Nadir. Un triangle de trente rangs, c'est un triangle de vingt-neuf rangs, et une rangée de plus.",
      demande: "Complète <code>total</code> : 0 si <code>n</code> vaut 0 ; sinon <code>n</code> plus le total de <code>n - 1</code>. Cinq lignes.",
      montre: ["FONCTION total(n : ENTIER) : ENTIER", "DEBUT", "@", "FIN"],
      reponses: ["    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER n + total(n - 1)\n    FINSI", "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER total(n - 1) + n\n    FINSI"],
      faux: [
        { t: "    RETOURNER n + total(n - 1)", non: "Rien ne l'arrête : après 0, il descend à moins un, moins deux… Il manque le cas de base." },
        { t: "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER n + total(n)\n    FINSI", non: "Le problème ne rétrécit pas : c'est toujours le même <code>n</code>." },
        { t: "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        RETOURNER total(n - 1)\n    FINSI", non: "Tu descends bien, mais tu n'ajoutes jamais la rangée du dessus." },
        { t: "    SI n = 0 ALORS\n        RETOURNER 0\n    SINON\n        n + total(n - 1)\n    FINSI", non: "Le calcul est bon, mais il n'est renvoyé à personne." }
      ],
      preuve: { lang: "pseudo", dans: ["@", "Écrire(\"4 rangs : \", total(4), \" lampes\")", "Écrire(\"30 rangs : \", total(30), \" lampes\")"], sortie: "4 rangs : 10 lampes\n30 rangs : 465 lampes" },
      indices: [
        "Deux cas : l'un répond tout de suite, l'autre se rappelle.",
        "Le cas de base d'abord, avec <code>SI</code>. Le reste va après <code>SINON</code>.",
        "Dans les deux cas, on renvoie : le mot <code>RETOURNER</code> apparaît deux fois."
      ],
      reussite: "Quatre cent soixante-cinq, encore et toujours. Nadir ouvre enfin la plus petite des lampes. Elle a la taille d'un petit pois. Elle est vide."
    }
  ],
  fin: "« Aucune mèche n'est assez petite, dit Nadir. Il faudrait une lumière… vivante. » Tous se penchent sur le petit pois, et cherchent. « Et moi ? » dit une voix. « Chut, on réfléchit », répond quelqu'un. Quand Tison relève la tête, il n'y a plus personne sur le bord de la table.",
  acquis: "Tu sais écrire une fonction qui s'appelle elle-même, et suivre sa descente et sa remontée.",
  suite: "Au matin, les lucioles se comptent. Quatre cent soixante-quatre. Elles recomptent. Quatre cent soixante-quatre. « Il en manque une », disent-elles, toutes ensemble. Personne n'a besoin de demander laquelle."
};
