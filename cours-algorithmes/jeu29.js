/* Jour 29 — « Le Vol des étoiles », épisode 29 : la pile et la file, EMPILER, DÉPILER, ENFILER, DÉFILER, ESTVIDE.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Personne ne double",
  decor: "lampes",
  avant: "Les lampes sont plantées sur le lac, mais la vallée n'ose pas rallumer les siennes. Dernière est quelque part dans le ciel. Il reste deux nuits.",
  debut: "« Un accueil, ça s'organise », dit Nadir. Il a retrouvé, au dos du rouleau, deux boîtes toutes simples : une pile et une file. « L'une rend la dernière arrivée, l'autre la première. Si on se trompe de boîte, la Veilleuse attendra dehors toute la nuit. »",
  but: "Organise l'arrivée des étoiles, sans que personne ne double.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Les lampes de secours voyagent empilées sur le traîneau : la petite, puis la moyenne, puis la grosse par-dessus. Tison veut celle du dessous. Il tire. Il n'aurait pas dû.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["EMPILER(p, \"petite\")", "EMPILER(p, \"moyenne\")", "EMPILER(p, \"grosse\")", "x ← DÉPILER(p)", "Écrire(x)", "Écrire(SOMMET(p))", "Écrire(ESTVIDE(p))"],
      reponses: ["grosse\nmoyenne\nFAUX"],
      faux: [
        { t: "petite\nmoyenne\nFAUX", non: "On reprend par le dessus : la dernière posée sort en premier." },
        { t: "grosse\ngrosse\nFAUX", non: "<code>DÉPILER</code> a retiré la grosse. Le sommet, c'est maintenant celle d'en dessous." },
        { t: "grosse\nmoyenne\nVRAI", non: "Il reste deux lampes : la pile n'est pas vide." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "On ne touche qu'au dessus de la pile.",
        "<code>DÉPILER</code> retire. <code>SOMMET</code> regarde seulement.",
        "Trois posées, une retirée : il en reste."
      ],
      reussite: "La grosse, puis la moyenne. La petite est dessous, et y restera tant qu'on n'aura pas bougé les autres. Tison masse sa patte en silence.",
      trouve: "Pile : la dernière posée sort la première."
    },
    {
      type: "toucher", code: true,
      recit: "Là-haut, elles feront la queue. La première arrivée doit se poser la première : c'est la plus grande, celle qui a fendu le vent pour toutes les autres.",
      demande: "Choisis ce qui fait descendre la prochaine étoile.",
      montre: ["ENFILER(ciel, \"la Veilleuse\")", "ENFILER(ciel, \"l'Aînée\")", "ENFILER(ciel, \"la Boiteuse\")", "etoile ← @", "Écrire(\"Elle se pose : \", etoile)"],
      choix: [
        { t: "DÉPILER(ciel)", non: "Ça, c'est pour une pile. La dernière arrivée doublerait tout le monde." },
        { t: "ESTVIDE(ciel)", non: "Ça dit s'il reste quelqu'un. Ça ne dit pas qui." },
        { t: "DÉFILER(ciel)", oui: true },
        { t: "SOMMET(ciel)", non: "Ça regarde sans faire descendre personne. Et par le mauvais bout." }
      ],
      preuve: { lang: "pseudo", sortie: "Elle se pose : la Veilleuse" },
      indices: [
        "Qui doit sortir en premier ? La plus ancienne, ou la plus récente ?",
        "La première arrivée est servie la première : c'est une file.",
        "On entre dans une file avec <code>ENFILER</code>. Et on en sort avec…"
      ],
      reussite: "La Veilleuse d'abord. « Et la dernière arrivée ? » demande Tison. On regarde le bord de la table. Personne n'est là pour poser la question à sa place.",
      trouve: "File : la première arrivée est servie la première."
    },
    {
      type: "ordonner", code: true,
      recit: "On répète l'accueil avec des pommes de pin. Une par étoile. On en fait descendre une, on la salue, on passe à la suivante. Jusqu'à ce que le ciel soit vide.",
      demande: "Remets l'accueil dans l'ordre.",
      morceaux: ["TANT QUE NON ESTVIDE(ciel) FAIRE", "    etoile ← DÉFILER(ciel)", "    Écrire(\"Bienvenue, \", etoile, \".\")", "FINTANTQUE", "Écrire(\"Tout le monde est posé.\")"],
      preuve: { lang: "pseudo", dans: ["ENFILER(ciel, \"la Veilleuse\")", "ENFILER(ciel, \"l'Aînée\")", "ENFILER(ciel, \"la Boiteuse\")", "@"], sortie: "Bienvenue, la Veilleuse.\nBienvenue, l'Aînée.\nBienvenue, la Boiteuse.\nTout le monde est posé." },
      indices: [
        "On continue tant qu'il reste quelqu'un dans la file.",
        "On fait descendre avant de saluer : il faut savoir son nom.",
        "La dernière phrase ne se dit qu'une fois, le ciel vidé."
      ],
      reussite: "« Bienvenue, la Veilleuse », dit Zénith à une pomme de pin. Sa voix se casse au milieu. Elle tousse, et recommence.",
      trouve: "On vide une file avec <code>TANT QUE NON ESTVIDE</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un dernier souci : sur le traîneau de secours, <code>a</code>, la grosse lampe est tout au fond. C'est elle qu'on voudra en premier. Il y a un deuxième traîneau, <code>b</code>, vide.",
      demande: "Tant que <code>a</code> n'est pas vide, prends la lampe du dessus et pose-la sur <code>b</code>.",
      reponses: ["TANT QUE NON ESTVIDE(a) FAIRE\n    EMPILER(b, DÉPILER(a))\nFINTANTQUE", "TANT QUE NON ESTVIDE(a) FAIRE\n    x ← DÉPILER(a)\n    EMPILER(b, x)\nFINTANTQUE"],
      faux: [
        { t: "TANT QUE ESTVIDE(a) FAIRE\n    EMPILER(b, DÉPILER(a))\nFINTANTQUE", non: "Tu travailles seulement quand il n'y a plus rien à faire. Il manque un <code>NON</code>." },
        { t: "TANT QUE NON ESTVIDE(a) FAIRE\n    EMPILER(b, SOMMET(a))\nFINTANTQUE", non: "<code>SOMMET</code> regarde sans retirer : <code>a</code> ne se vide jamais." },
        { t: "EMPILER(b, DÉPILER(a))", non: "Une seule lampe a changé de traîneau. Il faut recommencer jusqu'au bout." },
        { t: "TANT QUE NON ESTVIDE(a) FAIRE\n    EMPILER(a, DÉPILER(a))\nFINTANTQUE", non: "Tu la reposes d'où elle vient. Ça peut durer longtemps." }
      ],
      preuve: { lang: "pseudo", dans: ["EMPILER(a, \"la grosse\")", "EMPILER(a, \"la moyenne\")", "EMPILER(a, \"la petite\")", "@", "Écrire(\"Sur le dessus : \", DÉPILER(b))", "Écrire(\"Ensuite : \", DÉPILER(b))", "Écrire(\"Au fond : \", DÉPILER(b))", "Écrire(\"Premier traîneau vide ? \", ESTVIDE(a))"], sortie: "Sur le dessus : la grosse\nEnsuite : la moyenne\nAu fond : la petite\nPremier traîneau vide ? VRAI" },
      indices: [
        "La condition : <code>a</code> n'est <strong>pas</strong> vide.",
        "Dépiler rend une lampe. Empiler en attend une.",
        "Tu peux passer par une variable : une ligne pour prendre, une ligne pour poser."
      ],
      reussite: "Rien qu'en passant d'un traîneau à l'autre, la pile s'est retournée. La grosse est sur le dessus. Tison s'incline devant elle. Elle lui tombe sur la queue."
    }
  ],
  fin: "Zénith regarde les vingt-neuf étoiles qui restent. « J'en ai oublié une, dit-elle. Toute ma vie. » « Moi aussi, dit Nadir. Il y a trois nuits. Elle était posée sur le bord de la table. » Ils ne disent plus rien. Ils cherchent, tous les deux, un tout petit point dans le noir.",
  acquis: "Tu sais choisir entre une pile et une file, et les vider jusqu'au bout sans déborder.",
  suite: "La trentième nuit approche. Demain, il n'y aura plus rien à compter. Avant que tout s'éteigne, il faut relire le plan en entier, et se demander ce qui pourrait le faire tomber."
};
