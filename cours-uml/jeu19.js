/* Jour 19 — « Il ne manque rien », épisode 19 : une transition pour tout un composite, l'historique H, la transition interne, deux régions à la fois.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Là où il en était",
  decor: "voeux-aube",
  decorFin: "voeux-unjour",
  avant: "M. Désiré est dans l'état « Tranquille ». C'est lui qui le dit. Et rien, sur son plan, ne permet d'en sortir.",
  debut: "Dimanche. Une question tracasse Mlle Pie. Chaque matin, l'aube l'arrête, n'importe où : devant un tiroir, un papier à la main, debout sur le tabouret. Et chaque soir, il reprend exactement là. Quatorze millions de tiroirs, et il n'en a jamais sauté un. « Moi, je perds le fil à trois cents. »",
  but: "Emboîter des états, et se souvenir d'où l'on s'est arrêté.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sa nuit contient plusieurs états : il cherche, il lit, il cherche de nouveau. Et l'aube peut le surprendre dans n'importe lequel. On ne va pas dessiner une flèche pour chacun.",
      demande: "Quelle flèche vaut pour toute la nuit ?",
      montre: ["[*] --> Jour", "Jour --> Nuit : soir()", "state Nuit {", "  [*] --> Cherche", "  Cherche --> Lit : trouver()", "  Lit --> Cherche : replier()", "}", "@"],
      choix: [
        { t: "Cherche --> Jour : aube()", non: "Et si l'aube le surprend en train de lire ? Il resterait là toute la journée, un papier à la main." },
        { t: "Jour --> Nuit : aube()", non: "À l'aube, il irait se mettre au travail. C'est nous, ça." },
        { t: "Nuit --> Jour : aube()", oui: true }
      ],
      preuve: { lang: "uml", sortie: "au départ | Jour |\nle soir tombe | Cherche |\nil trouve un papier | Lit |\nl'aube | Jour |", file: [
        { dit: "le soir tombe", arrive: "soir()" },
        { dit: "il trouve un papier", arrive: "trouver()" },
        { dit: "l'aube", arrive: "aube()" }
      ] },
      indices: [
        "Un état qui en contient d'autres s'appelle un composite.",
        "Une flèche qui part de sa bordure vaut pour tout ce qu'il contient.",
        "On part de la grande boîte."
      ],
      reussite: "Une seule flèche, depuis la bordure, et tous les états de dedans l'ont reçue. « C'est comme un ordre du gardien-chef, dit Blindé. — En plus clair », dit Mlle Pie.",
      trouve: "Une transition qui part d'un composite vaut pour tous ses sous-états."
    },
    {
      type: "toucher", code: true,
      recit: "Et le soir ? S'il rentrait simplement dans <code>Nuit</code>, il repartirait de l'état initial. Tous les soirs, depuis le début. Il n'aurait jamais dépassé le tiroir 640.",
      demande: "Comment lui fait-on reprendre là où il en était ?",
      montre: ["[*] --> Jour", "state Nuit {", "  [*] --> Cherche", "  Cherche --> Lit : trouver()", "  Lit --> Cherche : replier()", "}", "Nuit --> Jour : aube()", "@"],
      choix: [
        { t: "Jour --> Nuit : soir()", non: "Par la bordure, il repart de <code>Cherche</code>. Il a oublié qu'il avait un papier à la main. Où est-il, d'ailleurs, ce papier ?" },
        { t: "Jour --> Nuit[H] : soir()", oui: true },
        { t: "Jour --> Lit : soir()", non: "Dès le premier soir, il lirait un papier qu'il n'a pas encore pris." }
      ],
      preuve: { lang: "uml", sortie: "au départ | Jour |\nle premier soir | Cherche |\nil trouve un papier | Lit |\nl'aube | Jour |\nle soir suivant | Lit |\nil replie | Cherche |", file: [
        { dit: "le premier soir", arrive: "soir()" },
        { dit: "il trouve un papier", arrive: "trouver()" },
        { dit: "l'aube", arrive: "aube()" },
        { dit: "le soir suivant", arrive: "soir()" },
        { dit: "il replie", arrive: "replier()" }
      ] },
      indices: [
        "Il faut un état qui se souvient du dernier endroit visité.",
        "C'est une seule lettre, entre crochets, collée au nom du composite.",
        "Comme « historique »."
      ],
      reussite: "<code>H</code> : il revient au dernier état visité. Mlle Pie copie la lettre au dos de sa main. Ce soir-là, pour la première fois, elle compte jusqu'à quatre mille.",
      trouve: "<code>[H]</code> : on reprend au dernier sous-état visité. Sans lui, on repart du début."
    },
    {
      type: "toucher", code: true,
      recit: "Seize heures, salle de repos. Tout le monde dort : quatre gardiens, un petit garçon, le chien. Une porte claque. Blindé grogne. Il ne se réveille pas, il ne se rendort pas : il grogne, et c'est tout.",
      demande: "Comment l'écrit-on ?",
      montre: ["[*] --> Dort", "Dort : entry / ronfler()", "Dort : exit / bailler()", "@"],
      choix: [
        { t: "Dort --> Dort : claquer() / grogner()", non: "Une flèche qui sort et qui revient : il bâille, il grogne, et il recommence à ronfler. Tout le dortoir préfère l'autre." },
        { t: "Dort : claquer() / grogner()", oui: true },
        { t: "Dort : entry / grogner()", non: "Il grognerait en s'endormant, et la porte n'y changerait rien." }
      ],
      preuve: { lang: "uml", sortie: "au départ | Dort | ronfler()\nune porte claque | Dort | grogner()", file: [
        { dit: "une porte claque", arrive: "claquer()" }
      ] },
      indices: [
        "Il ne quitte pas son état.",
        "Une transition interne s'écrit dans le rectangle, sans flèche.",
        "Le nom de l'état, deux points, l'évènement, la barre, le geste."
      ],
      reussite: "Transition interne : ni sortie, ni entrée. Il grogne, et c'est tout. Sur le canapé, quelqu'un a remis une couverture sur le petit. La directrice, sans doute. Elle passe souvent.",
      trouve: "Interne : on ne sort pas de l'état. Auto-transition : on sort, et l'on rentre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors, M. Désiré : tranquille, ou au travail ? « Les deux », dit la directrice. Les deux à la fois. Tranquille, sans pouvoir en sortir. Et, en même temps, la nuit, il cherche.",
      demande: "Ouvre l'état <code>Desire</code>, coupé en deux régions : <code>Tranquille</code> ; puis <code>Repos</code>, qui passe à <code>Cherche</code> par <code>soir()</code>, et en revient par <code>aube()</code>.",
      montre: ["[*] --> Desire", "@"],
      reponses: ["state Desire {\n  [*] --> Tranquille\n  --\n  [*] --> Repos\n  Repos --> Cherche : soir()\n  Cherche --> Repos : aube()\n}"],
      faux: [
        { t: "state Desire {\n  [*] --> Tranquille\n  [*] --> Repos\n  Repos --> Cherche : soir()\n  Cherche --> Repos : aube()\n}", non: "Deux départs dans la même pièce : il n'y en a qu'un qui compte. Il faut un trait entre les deux régions." },
        { t: "state Desire {\n  [*] --> Tranquille\n  Tranquille --> Cherche : soir()\n  Cherche --> Tranquille : aube()\n}", non: "Il cesserait d'être tranquille pour aller chercher. Mais il ne cesse jamais. C'est bien ce qui l'ennuie." },
        { t: "state Desire {\n  [*] --> Tranquille\n  --\n  [*] --> Repos\n  Repos --> Cherche : soir()\n}", non: "Et l'aube ? Il chercherait encore à midi, au milieu des clients." }
      ],
      preuve: { lang: "uml", sortie: "au départ | Tranquille + Repos |\nle soir tombe | Tranquille + Cherche |\nl'aube | Tranquille + Repos |\nle soir suivant | Tranquille + Cherche |", file: [
        { dit: "le soir tombe", arrive: "soir()" },
        { dit: "l'aube", arrive: "aube()" },
        { dit: "le soir suivant", arrive: "soir()" }
      ] },
      indices: [
        "Une boîte, avec ses accolades. Dedans, deux petites machines, et chacune a son départ.",
        "Entre les deux, une ligne qui ne contient que deux tirets.",
        "La première machine n'a qu'une ligne. La seconde en a trois."
      ],
      reussite: "Tranquille, plus Cherche. « Il n'est pas si tranquille que cela, alors », dit Tison. Non. Et cela fait soixante ans que les deux régions tournent, sans se parler."
    }
  ],
  fin: "La question du soir : <em>depuis quand cherchez-vous ?</em> Au matin, une ligne de plus, dans son rectangle. <code>Tranquille : after(1 jour) / chercher()</code>. Tison la lit deux fois. « Un jour, dit-il. Il a été content un jour. »",
  acquis: "Tu sais emboîter des états, garder la mémoire d'un arrêt, et faire vivre deux régions à la fois.",
  suite: "Mlle Pie a ressorti ses comptes. « S'il a commencé le lendemain, au premier tiroir… » Elle additionne, elle retient, elle repasse au crayon. « Il ouvrira le dernier la nuit du 26 mai. — Juste à temps ! crie Blindé. — Non, dit-elle. Et c'est cela qu'il faut dessiner. »"
};
