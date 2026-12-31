/* Leçon 1 — « La Ville qui mue », épisode 1 : print, les guillemets, le bloc décalé, la casse.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "La porte Zéro",
  decor: "loge",
  debut: "Lovée, la ville blanche, s'enroule autour de sa colline. En bas, une porte. À côté, dans le mur, un trou rond avec un petit rideau. Le rideau s'écarte : une tête de serpent, grosse comme un poing, un lorgnon sur le nez. « Vipérine, interprète. Couleuvre, pas vipère. Écrivez, je lis, et ça se fait. »",
  but: "Fais parler l'interprète, et entre dans la ville.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Elle lit à la lettre, une ligne à la fois, et fait aussitôt ce que la ligne dit. La porte, elle, n'attend qu'un mot.",
      demande: "Quelle ligne fait dire OUVRE à Vipérine ?",
      montre: ["@"],
      choix: [
        { t: "Print(\"OUVRE\")", non: "<code>Print</code>, avec une majuscule ? Elle ne connaît personne de ce nom-là." },
        { t: "print(\"OUVRE\")", oui: true },
        { t: "print(OUVRE)", non: "Sans guillemets, ce n'est pas un texte. Elle cherche partout quelque chose qui s'appelle OUVRE." },
        { t: "print \"OUVRE\"", non: "Ce qu'on donne à <code>print</code> se met entre parenthèses." }
      ],
      preuve: { lang: "python", sortie: "OUVRE" },
      indices: [
        "En Python, une majuscule de trop change tout.",
        "Un texte se met entre guillemets.",
        "Un petit <code>p</code>, des parenthèses, et des guillemets dedans."
      ],
      reussite: "« OUVRE », dit-elle. La porte grince, et s'entrouvre d'un doigt. Tison y passe déjà le museau. Il est coincé.",
      trouve: "Vipérine fait exactement ce qui est écrit, une ligne après l'autre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il y a un règlement », dit-elle, et elle déroule un bout de papier. Elle ne lit jamais la suite d'avance. « Ça gâche. »",
      demande: "Que va-t-elle dire à voix haute ?",
      montre: ["print(\"Halte !\")", "if 3 > 5:", "    print(\"Fuyez\")", "    print(\"Vite\")", "print(\"Entrez\")"],
      reponses: ["Halte !\nEntrez"],
      faux: [
        { t: "Halte !\nFuyez\nVite\nEntrez", non: "3 n'est pas plus grand que 5. Tout ce qui est décalé dessous est sauté." },
        { t: "Halte !\nVite\nEntrez", non: "« Vite » est décalé comme « Fuyez » : c'est le même bloc. On saute les deux." },
        { t: "Halte !", non: "La dernière ligne est revenue tout à gauche : elle n'est plus dans le <code>if</code>." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Regarde quelles lignes sont décalées vers la droite.",
        "Les lignes décalées forment un bloc. Il ne compte que si la question est vraie.",
        "3 est-il plus grand que 5 ? Alors, il reste deux lignes."
      ],
      reussite: "« Halte ! » « Entrez. » Elle a l'air un peu surprise elle-même. Tison, toujours coincé, trouve que ça change vite.",
      trouve: "Les lignes décalées vont ensemble. C'est le décalage qui fait le bloc."
    },
    {
      type: "toucher", code: true,
      recit: "Il reste une page. Le vent l'a froissée, et une ligne a glissé vers la gauche. Vipérine reste la bouche ouverte, sans un son.",
      demande: "Touche la ligne qui la bloque.",
      choix: [
        { t: "print(\"Montez\")", non: "Celle-là est à sa place. Elle ne dépend de personne." },
        { t: "if 8 > 2:", non: "Elle est complète : elle finit par deux points, et elle annonce un bloc. Et ensuite ?" },
        { t: "print(\"Tout droit\")", oui: true },
        { t: "print(\"Bonne chance\")", non: "Elle n'arrive même pas jusque-là." }
      ],
      preuve: { lang: "python", refuse: true },
      indices: [
        "Deux points, à la fin d'une ligne, annoncent quelque chose.",
        "Après eux, il faut un bloc, c'est-à-dire une ligne décalée.",
        "Quelle ligne devrait être décalée, et ne l'est pas ?"
      ],
      reussite: "Tu repousses la ligne de quatre espaces. « … tout droit ! » finit Vipérine d'un seul coup, toute rouge. Enfin, un peu moins blanche.",
      trouve: "Après deux points, la ligne suivante se décale de quatre espaces."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque matin, elle ouvre son rideau et dit la même phrase, depuis toujours. Ce matin, avec tout ce bruit, elle l'a oubliée.",
      demande: "Fais-lui afficher <strong>Bonjour le monde !</strong>",
      reponses: ["print(\"Bonjour le monde !\")"],
      faux: [
        { t: "print(Bonjour le monde !)", non: "Un texte a besoin de guillemets, sinon Python essaie de le comprendre." },
        { t: "Print(\"Bonjour le monde !\")", non: "Tout y est, sauf la première lettre : <code>print</code> n'a pas de majuscule." },
        { t: "\"Bonjour le monde !\"", non: "Le texte est là, mais personne ne demande de l'afficher." },
        { t: "print(\"Bonjour le monde\")" }
      ],
      preuve: { lang: "python", sortie: "Bonjour le monde !" },
      indices: [
        "Un seul mot du langage suffit, celui qui affiche.",
        "Le mot, une parenthèse, un guillemet…",
        "La phrase va entre les guillemets, avec son point d'exclamation."
      ],
      reussite: "« Bonjour le monde ! » Elle le dit tout bas, le nez au carreau. Dans toute la rue, les lampes se mettent à trembler. « Un courant d'air », dit-elle."
    }
  ],
  fin: "La rue monte en tournant, blanche, silencieuse. « Tu ne viens pas ? » demande Tison, qui s'est décoincé. « Je viens toujours, dit Vipérine. Je passe par les murs. » « Et le reste ? » « Le reste suit. » Derrière vous, un morceau de mur se décolle, et tombe comme une feuille.",
  acquis: "Tu sais afficher un texte en Python, et reconnaître un bloc à son décalage.",
  suite: "Au dos du morceau de mur, il y a des lettres, tracées à l'envers. Tu le gardes. Et le lendemain matin, dans toute la ville, plus rien ne porte le bon nom."
};
