/* Leçon 12 — « Un train peut en cacher un autre », épisode 12 : cut, sort -t -k -n, uniq -c, et le palmarès.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Il court bizarre",
  decor: "train-temoins",
  decorFin: "train-contresens",
  avant: "Sur les photos : un homme, un thermos, deux pigeons, un banc, et une plaque « …VAILLES ». Tison trouve que l'homme court bizarre.",
  debut: "Mercredi, quatre heures du matin. Le couloir a six vitres. À chacune, un témoin, une montre, un crayon. À 3 h 07, ils ont noté, seconde par seconde, qui passait devant eux. Tout est dans <code>temoins.csv</code> : la seconde, le numéro de la vitre, et la personne. Dans le désordre, parce qu'ils ont crié tous à la fois.",
  but: "Comprendre pourquoi l'homme court bizarre.",
  monde: { machine: "vagabonde", heure: "2028-06-07 03:40",
    fichiers: { "~/temoins.csv": ["8;6;dame", "3;1;homme", "5;3;pigeon", "10;4;homme", "3;1;dame", "6;4;edmond", "12;5;homme", "4;2;dame", "7;5;pigeon", "4;1;homme", "8;6;edmond", "5;2;homme", "13;6;homme", "6;4;dame", "3;1;pigeon", "9;4;homme", "7;5;edmond", "6;2;homme", "4;2;pigeon", "5;3;edmond", "8;6;pigeon", "7;3;homme", "3;1;edmond", "11;5;homme", "5;3;dame", "4;2;edmond", "8;3;homme", "6;4;pigeon", "7;5;dame"] } },
  etapes: [
    {
      type: "taper",
      recit: "Vingt-neuf lignes, et des points-virgules partout. M. Ponce est dans son élément. « Commençons par les présences », dit-il. Il est le seul à trouver cela amusant.",
      demande: "Affiche, une seule fois chacune, les personnes de la <strong>troisième</strong> colonne.",
      solution: ["cut -d';' -f3 temoins.csv | sort -u"],
      but: { affiche: "dame\nedmond\nhomme\npigeon" },
      aussi: [["cut -d';' -f3 temoins.csv | sort | uniq"], ["cut -d ';' -f 3 temoins.csv | sort -u"]],
      faux: [
        { t: "cut -f3 temoins.csv", non: "Il n'a trouvé aucune colonne : il cherchait des tabulations. Dis-lui que chez nous, ce sont des points-virgules." },
        { t: "cut -d; -f3 temoins.csv", non: "Sans apostrophes, Bash prend le point-virgule pour la fin de l'ordre. Protège-le." },
        { t: "cut -d';' -f3 temoins.csv", non: "Voilà la colonne. Mais ils y sont tous plusieurs fois. Il reste à trier, sans doublons." }
      ],
      indices: [
        "L'ordre qui découpe s'appelle « couper », en anglais. Une option dit le séparateur, l'autre le numéro de la colonne.",
        "<code>-d</code> pour le séparateur, entre apostrophes. <code>-f</code> pour la colonne.",
        "Puis un tube, et un tri qui retire les doublons."
      ],
      reussite: "La dame, Edmond, l'homme, et un pigeon. La mariée a écrit « edmond » en tout petit, avec un point d'interrogation. La machine a gardé le nom, pas le doute.",
      trouve: "<code>cut -d';' -f3</code> : la colonne 3, quand les colonnes sont séparées par <code>;</code>."
    },
    {
      type: "taper",
      recit: "« Dans l'ordre, maintenant, demande Aube. Comme si on revoyait passer le train, mais lentement. » Elle ferme les yeux. Tison ferme les siens aussi, et se cogne.",
      demande: "Trie <strong>temoins.csv</strong> sur la première colonne, les secondes, comme des nombres.",
      solution: ["sort -t';' -k1 -n temoins.csv"],
      but: { affiche: "3;1;dame\n3;1;edmond\n3;1;homme\n3;1;pigeon\n4;1;homme\n4;2;dame\n4;2;edmond\n4;2;pigeon\n5;2;homme\n5;3;dame\n5;3;edmond\n5;3;pigeon\n6;2;homme\n6;4;dame\n6;4;edmond\n6;4;pigeon\n7;3;homme\n7;5;dame\n7;5;edmond\n7;5;pigeon\n8;3;homme\n8;6;dame\n8;6;edmond\n8;6;pigeon\n9;4;homme\n10;4;homme\n11;5;homme\n12;5;homme\n13;6;homme" },
      aussi: [["sort -n temoins.csv"], ["sort -t';' -k1n temoins.csv"]],
      faux: [
        { t: "sort temoins.csv", non: "La dixième seconde avant la troisième : il a trié des lettres. Il existe une option pour les nombres." },
        { t: "sort -t';' -k2 -n temoins.csv", non: "Ça, c'est par vitre. Le temps est dans la première colonne." },
        { t: "sort -nr temoins.csv", non: "Tout à l'envers : le train recule. Tison a la nausée." }
      ],
      indices: [
        "Le séparateur, puis la colonne, puis « comme des nombres ».",
        "Pour trier, le séparateur se donne avec <code>-t</code>, et la colonne avec <code>-k</code>.",
        "Trois options : le point-virgule protégé, la colonne 1, et la lettre de « numérique »."
      ],
      reussite: "Ils entrent tous ensemble, à la troisième seconde, par la vitre 1. À la huitième, la dame, Edmond et le pigeon sont sortis par la vitre 6. Il reste cinq lignes. Rien que lui.",
      trouve: "<code>sort -t';' -k1 -n</code> : trier sur une colonne, comme des nombres."
    },
    {
      type: "taper",
      recit: "« Il traîne », dit Tison. Tu voudrais voir ses vitres à lui, une à une, sans les autres. Trois ordres simples, à la queue leu leu. La machine adore ça.",
      demande: "Pour l'<strong>homme</strong> seulement, affiche les vitres (colonne 2), dans l'ordre des secondes.",
      solution: ["grep homme temoins.csv | sort -n | cut -d';' -f2"],
      but: { affiche: "1\n1\n2\n2\n3\n3\n4\n4\n5\n5\n6" },
      aussi: [["sort -t';' -k1 -n temoins.csv | grep homme | cut -d';' -f2"], ["cat temoins.csv | grep homme | sort -t';' -k1 -n | cut -d';' -f2"], ["grep homme temoins.csv | cut -d';' -f2 | sort -n"]],
      faux: [
        { t: "grep homme temoins.csv | sort -n", non: "C'est lui, seconde par seconde. Ne garde que la colonne des vitres, maintenant." },
        { t: "grep homme temoins.csv | cut -d';' -f2", non: "Ses vitres, dans le désordre des témoins. On dirait qu'il se téléporte. Trie d'abord par seconde." }
      ],
      indices: [
        "D'abord ne garder que lui. Ensuite trier. Enfin couper.",
        "Si tu coupes trop tôt, les secondes disparaissent, et tu ne peux plus trier dessus.",
        "<code>grep</code>, un tri numérique, puis <code>cut</code> avec le séparateur et la colonne 2."
      ],
      reussite: "1, 1, 2, 2, 3, 3… Il va dans le même sens que les autres. Mais à chaque vitre, il en perd un peu. Aube a posé son doigt sur l'écran, et elle suit.",
      trouve: "Des filtres à la file : garder, trier, couper."
    },
    {
      type: "taper",
      recit: "Une ligne égale une seconde. Celui qui a le plus de lignes est celui qu'on a vu le plus longtemps. C'est le geste que tu as appris avec les cris. Il manque juste le découpage, au début.",
      demande: "Compte les lignes de chaque personne, la plus présente en tête.",
      solution: ["cut -d';' -f3 temoins.csv | sort | uniq -c | sort -nr"],
      but: { affiche: "     11 homme\n      6 pigeon\n      6 edmond\n      6 dame" },
      faux: [
        { t: "cut -d';' -f3 temoins.csv | uniq -c | sort -nr", non: "Il a oublié le premier tri : les témoins mélangent tout, et les voisins ne sont jamais les mêmes." },
        { t: "cut -d';' -f3 temoins.csv | sort | uniq -c", non: "Le compte est bon. Il manque le classement, du plus grand au plus petit." },
        { t: "sort temoins.csv | uniq -c | sort -nr", non: "Chaque ligne est unique, à cause des secondes. Garde d'abord la bonne colonne." }
      ],
      indices: [
        "Quatre maillons : découper, regrouper, compter, classer.",
        "La colonne des personnes est la troisième.",
        "Après le découpage, c'est exactement la chaîne du carnet d'Aube."
      ],
      reussite: "Onze secondes pour lui. Six pour la dame, pour Edmond, et même pour le pigeon. M. Ponce repose son stylo. « C'est absurde. Un homme qui court passe <em>plus vite</em> qu'un pigeon assis. »"
    }
  ],
  fin: "Dans un train, celui qui court vers l'avant passe plus vite. Lui, il passe moins vite. Donc il court à l'envers. « Il ne court pas après son train, dit Aube, tout doucement. On dirait qu'il court après nous. » Personne ne rit. Sur la dernière photo, leur drap demande : POURQUOI NE VOUS ARRÊTEZ-VOUS PAS ?",
  acquis: "Découper, trier sur une colonne, compter et classer : <code>cut</code>, <code>sort -t -k -n</code>, <code>uniq -c</code>.",
  suite: "C'est mot pour mot ce qu'on avait écrit sur le nôtre. Tison ne dort plus. Vers midi, une petite sonnerie retentit, toute rouillée, dans la cabine. Personne ne l'avait jamais entendue. C'est le télégraphe. Quelqu'un nous écrit, et il a l'air pressé."
};
