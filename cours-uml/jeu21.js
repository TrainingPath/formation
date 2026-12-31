/* Jour 21 — « Il ne manque rien », épisode 21 : un nœud est une interaction, l'ordre des ref, bifurcation ou décision, une nuit entière.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Le plan des plans",
  decor: "voeux-repetition",
  decorFin: "voeux-gouter",
  avant: "À trois, on peut finir avant les scellés. Il a dit oui. Et merci pour le thé.",
  debut: "Mardi. On a six séquences sur la table : Arriver, Ouvrir, Replier, Crier, Goûter, Partir. Chacune tient debout. Ensemble, elles se marchent dessus : à la répétition, Norbert a goûté avant d'arriver. Il faut un plan des plans. La ficelle du rouleau résiste un peu.",
  but: "Assembler des séquences entières, sans rouvrir le détail.",
  etapes: [
    {
      type: "toucher",
      recit: "On répète à voix basse, debout, chacun son rôle : Norbert, deux clientes, un petit garçon, M. Dessous. Sur la feuille, le même squelette qu'une activité, avec son départ et sa fin. Mais dans les rectangles, autre chose.",
      demande: "Que met-on dans un nœud de ce plan-là ?",
      choix: [
        { t: "Une action : <code>Tendre le papier</code>", non: "Ce serait une activité ordinaire. Ici, un nœud contient toute une scène." },
        { t: "Une ligne de vie : <code>n : Norbert</code>", non: "On peut citer Norbert dans le titre. On ne le dessine pas. Il est un peu déçu." },
        { t: "Une séquence déjà écrite : <code>ref Ouvrir</code>", oui: true },
        { t: "Un message : <code>ouvrir()</code>", non: "Trop petit. Le message est dans la séquence, et la séquence est dans le nœud." }
      ],
      indices: [
        "Une carte des scénarios, pas un scénario.",
        "On ne recopie rien : on renvoie à ce qui existe.",
        "Trois lettres, déjà croisées dans les séquences : « le détail est ailleurs »."
      ],
      reussite: "Un renvoi vers une scène entière. « C'est une table des matières, dit Mlle Pie. Avec des carrefours. » Elle est contente : elle aime beaucoup les tables des matières.",
      trouve: "Vue d'ensemble : un squelette d'activité, où chaque nœud est une interaction, <code>ref</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "Première version, la plus simple. On arrive. Ensuite, on ouvre et l'on replie, les deux en même temps. Et l'on ne part que quand les deux équipes ont fini.",
      demande: "Range les morceaux, du départ à la fin.",
      montre: ["start", "@", "stop"],
      morceaux: [":ref Arriver;", "fork\n  :ref Ouvrir;\nfork again\n  :ref Replier;\nend fork", ":ref Partir;"],
      intrus: [
        { t: ":Dire bonjour;", non: "C'est une action, pas une séquence. On dira bonjour quand même." }
      ],
      preuve: { lang: "uml", sortie: "cette nuit | ref Arriver → [ ref Ouvrir ‖ ref Replier ] → ref Partir → ■", file: [{ dit: "cette nuit", joue: [] }] },
      indices: [
        "On ne peut rien ouvrir tant qu'on n'est pas là.",
        "La barre attend les deux équipes avant de laisser passer.",
        "Tout ce qui vaut pour une activité vaut ici."
      ],
      reussite: "La barre se referme quand tout le monde a fini. Cette fois, Norbert arrive avant de goûter. Il trouve que cela enlève du charme.",
      trouve: "Bifurcation, jonction, décision, fusion : les mêmes signes, entre des scènes entières."
    },
    {
      type: "toucher", code: true,
      recit: "Et quand on ouvrira le bon ? Il y aura un cri, sûrement. Sinon, on grignote quelque chose et l'on continue. L'un ou l'autre. Jamais les deux.",
      demande: "Quel nœud ouvre ces deux chemins ?",
      montre: ["start", ":ref Arriver;", "@", "  :ref Crier;", "else (sinon)", "  :ref Gouter;", "endif", ":ref Partir;", "stop"],
      choix: [
        { t: "fork", non: "La barre prend tous les chemins : on crierait à chaque tiroir. Et elle ne connaît pas <code>else</code>." },
        { t: "if (c'est le sien ?) then (oui)", oui: true },
        { t: ":ref Choisir;", non: "Aucune séquence ne s'appelle ainsi. Et un renvoi qui ne renvoie à rien, c'est une faute." }
      ],
      preuve: { lang: "uml", sortie: "c'est le sien | ref Arriver → ref Crier → ref Partir → ■\nc'est celui d'un autre | ref Arriver → ref Gouter → ref Partir → ■", file: [
        { dit: "c'est le sien", joue: ["c'est le sien"] },
        { dit: "c'est celui d'un autre", joue: [] }
      ] },
      indices: [
        "On choisit, ou l'on fait tout ?",
        "Un losange, avec sa question.",
        "Le mot de la fin est déjà là : il ferme ce qu'il faut ouvrir."
      ],
      reussite: "Un losange, deux scènes. On relit tout haut la branche du cri. Personne n'a le cœur de la répéter. On verra bien.",
      trouve: "Losange : une seule scène. Barre : toutes les scènes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière version. Il lit. Si c'est le sien, tout s'arrête et l'on crie. Sinon, deux équipes au travail, ensemble : l'une replie, l'autre ouvre le suivant.",
      demande: "Écris ce qu'on fait dans la seconde branche : <code>ref Replier</code> et <code>ref Ouvrir</code>, en même temps.",
      montre: ["start", ":ref Arriver;", "if (c'est le sien ?) then (oui)", "  :ref Crier;", "else (sinon)", "  @", "endif", ":ref Partir;", "stop"],
      reponses: ["fork\n  :ref Replier;\nfork again\n  :ref Ouvrir;\nend fork"],
      faux: [
        { t: ":ref Replier;\n:ref Ouvrir;", non: "L'un après l'autre : une équipe travaille, l'autre bâille. Deux cent quatorze minutes n'y suffiraient pas." },
        { t: "fork\n  :Replier;\nfork again\n  :Ouvrir;\nend fork", non: "Ce sont des actions. Ici, chaque nœud renvoie à une séquence, et il le dit." },
        { t: "fork\n  :ref Replier;\nfork again\n  :ref Ouvrir;", non: "Les deux équipes partent, et personne ne les attend. Il manque ce qui referme la barre." }
      ],
      preuve: { lang: "uml", sortie: "c'est le sien | ref Arriver → ref Crier → ref Partir → ■\nc'est celui d'un autre | ref Arriver → [ ref Ouvrir ‖ ref Replier ] → ref Partir → ■", file: [
        { dit: "c'est le sien", joue: ["c'est le sien"] },
        { dit: "c'est celui d'un autre", joue: [] }
      ] },
      indices: [
        "Cinq lignes : une barre qui s'ouvre, deux branches, une barre qui se referme.",
        "Le mot qui ouvre, le même avec « encore », et le mot qui referme.",
        "Chaque nœud : deux points, trois lettres, le nom, un point-virgule."
      ],
      reussite: "On éteint les lampes, on allume les lanternes. Il est vingt heures. Un tiroir s'ouvre. Norbert lui tend le suivant, sans savoir à qui. Il a dit : « Tenez. »"
    }
  ],
  fin: "Mille neuf cent vingt tiroirs en une nuit. Sur la feuille, la question était : <em>que ferez-vous, quand vous l'aurez trouvé ?</em> Au matin, un nœud de plus sur le plan des plans, juste après le cri, au crayon : <code>:ref RentrerGouter;</code> « Goûter ? dit Blindé. À son âge ? »",
  acquis: "Tu sais assembler plusieurs scénarios dans une seule vue.",
  suite: "Une chose a mal tourné, pourtant. Norbert ouvrait des tiroirs que Mlle Pie refermait aussitôt. Une lanterne a servi d'assiette. « Il faut des équipes, dit Blindé. Des vraies. Qui savent ce qu'elles donnent, et ce qu'il leur faut. » Et la question du soir : <em>de quoi avez-vous besoin ?</em>"
};
