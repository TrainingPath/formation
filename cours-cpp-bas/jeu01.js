/* Leçon 1 — « Escarbille et Escarbille », épisode 1 : cout et printf, #include, point-virgule.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Escarbille et Escarbille",
  titre: "Tout en bas",
  decor: "forge",
  debut: "L'ascenseur descend depuis une heure. Passé les caves, passé les racines, tout en bas : la Forge-Basse. Pas de machine, pas de magie toute prête. Ici, on fait tout à la main. Le forgeron s'appelle Tenaille. C'est une taupe, il n'y voit presque rien, et il travaille au toucher. « Approchez, dit-il. Que je sache qui vous êtes. »",
  but: "Allume la Forge-Basse.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il y a deux façons de crier un ordre, ici. L'ancienne, avec un trou dans la phrase. La nouvelle, avec des flèches. Les murs comprennent les deux. »",
      demande: "Qu'affiche ce programme ?",
      montre: ["std::cout << \"soufflet \" << 1 << \"\\n\";", "printf(\"soufflet %d\\n\", 2);"],
      reponses: ["soufflet 1\nsoufflet 2"],
      faux: [
        { t: "soufflet 1\nsoufflet %d", non: "<code>%d</code> est un trou : la valeur qui suit vient le remplir." },
        { t: "soufflet 1 soufflet 2", non: "Chaque ordre finit par un <code>\\n</code>." },
        { t: "soufflet1\nsoufflet2", non: "Il y a une espace dans les guillemets, juste avant le nombre." }
      ],
      preuve: { lang: "cpp" },
      indices: [
        "La première ligne enchaîne trois morceaux.",
        "La seconde remplit son trou avec le nombre donné après la virgule.",
        "Les deux passent à la ligne."
      ],
      reussite: "Deux soufflets se mettent à respirer, l'un après l'autre. Tenaille écoute, la tête penchée. « Bonne voix », dit-il.",
      trouve: "<code>std::cout</code> et ses flèches, ou <code>printf</code> et ses trous."
    },
    {
      type: "toucher", code: true,
      recit: "Rien n'est sorti d'avance. Même la voix se demande : il faut dire dans quelle caisse on la prend. Sans cette ligne, <code>std::cout</code> n'existe pas.",
      demande: "Quel mot va chercher la caisse à outils ?",
      montre: ["@ <iostream>", "", "int main() {", "    std::cout << \"On m'entend ?\\n\";", "    return 0;", "}"],
      choix: [
        { t: "import", non: "Ce mot vient d'un autre atelier. Ici, on fait à l'ancienne." },
        { t: "include", non: "Le bon mot. Il lui manque le petit dièse, devant." },
        { t: "#include", oui: true },
        { t: "#define", non: "Celui-là remplace un mot par un autre. On veut recopier une caisse entière." }
      ],
      preuve: { lang: "cpp", sortie: "On m'entend ?" },
      indices: [
        "C'est un ordre donné avant la compilation : il commence par un dièse.",
        "Le mot veut dire « inclure ».",
        "Un dièse, collé au mot anglais."
      ],
      reussite: "« On m'entend ? » L'écho répond, très loin sous vos pieds. « Il y a <em>encore</em> plus bas ? » demande Tison. Personne ne lui répond.",
      trouve: "<code>#include &lt;iostream&gt;</code> : la caisse pour afficher et lire."
    },
    {
      type: "toucher", code: true,
      recit: "Tison, vexé qu'on ne lui demande pas d'allumer le feu, crie ses propres ordres. L'un d'eux part à l'envers, et lui revient dans la figure.",
      demande: "Quelle ligne le compilateur refuse-t-il ?",
      choix: [
        { t: "std::cout << \"Souffle\\n\";", non: "Les flèches vont vers l'écran. L'ordre part bien." },
        { t: "printf(\"Souffle\\n\");", non: "À l'ancienne. C'est encore permis." },
        { t: "std::cout >> \"Souffle\\n\";", oui: true },
        { t: "std::cout << 800 << \" degres\\n\";", non: "Un nombre, puis un texte : les flèches acceptent tout." }
      ],
      preuve: { lang: "cpp", refuse: true },
      indices: [
        "Regarde le sens des flèches.",
        "Pour afficher, elles pointent vers la voix : <code>std::cout</code>.",
        "Il y en a une qui pointe dans l'autre sens."
      ],
      reussite: "À l'instant où Tison s'essuie le museau, quelqu'un éternue derrière lui. Une petite dragonne couleur de braise. Le fourneau s'allume d'un coup.",
      trouve: "Vers l'écran : <code>&lt;&lt;</code>. Depuis le clavier : <code>&gt;&gt;</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Escarbille, dit Tenaille. Mon apprentie. Elle allume, elle éteint, elle parle sans arrêt. » Elle salue, dans une gerbe d'étincelles. Il ne reste qu'à prévenir la montagne.",
      demande: "Affiche <code>La forge est allumee.</code> avec <code>std::cout</code>, puis passe à la ligne.",
      reponses: ["std::cout << \"La forge est allumee.\\n\";"],
      faux: [
        { t: "std::cout << \"La forge est allumee.\";", non: "Et le passage à la ligne ?" },
        { t: "std::cout << La forge est allumee.;", non: "Un texte se met entre guillemets doubles." },
        { t: "std::cout << 'La forge est allumee.\\n';", non: "Les guillemets simples sont pour <em>un seul</em> caractère." },
        { t: "std::cout << \"La forge est allumee.\\n\"", non: "Il manque le petit signe qui termine chaque ordre." }
      ],
      preuve: { lang: "cpp", affiche: true, sortie: "La forge est allumee.\n.", dans: ["@", "std::cout << \".\";"] },
      indices: [
        "La voix, les flèches, le texte.",
        "Le texte entre guillemets doubles, avec le signe du passage à la ligne à la fin.",
        "Et un point-virgule."
      ],
      reussite: "La montagne grogne, ce qui, d'après Tenaille, veut dire oui. Escarbille tape dans la patte de Tison. Il a l'air un peu moins vexé."
    }
  ],
  fin: "Le soir, elle s'endort d'un coup, roulée contre l'enclume. Tu remontes l'escalier, chercher du charbon. Tout en haut, quelqu'un te fait signe en sautillant. C'est Escarbille. Tu te retournes. En bas, contre l'enclume, Escarbille dort.",
  acquis: "Tu sais écrire un premier programme C++, et lui donner une voix.",
  suite: "« Elle court vite », dit Tison, sans y croire. Tenaille n'a pas levé la tête. « Elle a le pas léger, cette semaine, dit-il. Et toujours le <em>même</em> pas. Demain, vous me la pèserez. Au centième près. »"
};
