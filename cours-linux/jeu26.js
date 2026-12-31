/* Leçon 26 — « Un train peut en cacher un autre », épisode 26 : read, case, une fonction et ses arguments.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "On continue ?",
  decor: "train-question",
  decorFin: "train-non",
  avant: "On sait ralentir cran par cran sans faire tomber la tasse. Vagabonde a lu le script, et elle a posé une question.",
  debut: "Mardi soir. Sur le vieil écran, au-dessus du levier, il est écrit : <em>On continue ? (o/n)</em>. Aube passe la manche sur la poussière. En dessous, il y a la même question. Et la même, encore, jusqu'en bas. Elle l'a posée chaque nuit. Onze mille fois. Personne n'était dans la cabine.",
  but: "Répondre à Vagabonde.",
  monde: { machine: "vagabonde", heure: "2028-06-20 22:20",
    fichiers: { "~/question.sh": { t: ["#!/bin/bash", "# Lucien, 1997", "read -p \"On continue ? (o/n) \" reponse", "case \"$reponse\" in", "    o)", "        echo \"Tac-tac.\"", "        ;;", "    *)", "        echo \"Pas de reponse. Tac-tac.\"", "        ;;", "esac"], mode: "755" } } },
  etapes: [
    {
      type: "taper",
      recit: "Lucien avait écrit cela lui-même : <code>question.sh</code>. À chaque arrêt, elle demande si l'on continue. C'est poli. Il pensait être là pour répondre. Tison a déjà la griffe sur le <code>n</code>.",
      demande: "Lance <strong>./question.sh</strong>, et réponds-lui <strong>n</strong>.",
      solution: ["./question.sh\nn"],
      but: { vu: ["On continue ? (o/n) n", "Pas de reponse. Tac-tac."] },
      aussi: [["bash question.sh\nn"]],
      faux: [
        { t: "./question.sh\no", non: "« Tac-tac. » Elle continue, ravie. C'est ce que tout le monde lui a répondu, pendant trente et un ans, en ne répondant pas. Réponds non." },
        { t: "question.sh", non: "Il est ici, dans ton dossier. Dis-le-lui." }
      ],
      indices: [
        "Lance le script comme le tien, l'autre nuit.",
        "Il va poser sa question, et attendre. Le terminal est à lui jusqu'à ta réponse.",
        "Une lettre, puis Entrée."
      ],
      reussite: "« Pas de réponse. Tac-tac. » Mais si ! On a répondu ! On a dit non ! Elle ne comprend pas. Lucien n'a prévu que le oui. Le reste, pour elle, c'est du silence.",
      trouve: "<code>read</code> attend une réponse. Et ici, « non » n'est prévu nulle part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il était pressé, cette nuit-là. Il a écrit le premier cas, et il a remis l'autre à plus tard. Trente et un ans plus tard, il y a la place, juste au-dessus de l'étoile.",
      demande: "Ajoute le cas <strong>n</strong> : il affiche <strong>Terminus.</strong>",
      montre: ["#!/bin/bash", "read -p \"On continue ? (o/n) \" reponse", "case \"$reponse\" in", "    o)", "        echo \"Tac-tac.\"", "        ;;", "@", "    *)", "        echo \"Pas de reponse. Tac-tac.\"", "        ;;", "esac"],
      reponses: ["    n)\n        echo \"Terminus.\"\n        ;;", "    n) echo \"Terminus.\" ;;"],
      faux: [
        { t: "    n)\n        echo \"Terminus.\"", non: "Il manque la fin du cas. Sans les deux points-virgules, Bash ne sait pas où ta réponse s'arrête, et où commence la suivante." },
        { t: "    n\n        echo \"Terminus.\"\n        ;;", non: "Après la lettre, il manque une parenthèse, une seule, comme pour le « o »." },
        { t: "    N)\n        echo \"Terminus.\"\n        ;;", non: "On a répondu « n », en petit. Pour elle, le grand N est quelqu'un d'autre." }
      ],
      preuve: { lang: "terminal", fichier: "question.sh", lancer: ["bash question.sh\nn", "bash question.sh\no"], sortie: "chef@vagabonde:~$ bash question.sh\nOn continue ? (o/n) n\nTerminus.\nchef@vagabonde:~$ bash question.sh\nOn continue ? (o/n) o\nTac-tac." },
      indices: [
        "Regarde le cas du « o » : le tien a exactement la même forme.",
        "La lettre et sa parenthèse, l'ordre, puis la marque de fin.",
        "La marque de fin : deux points-virgules collés."
      ],
      reussite: "« Terminus. » Dehors, le tac-tac a trébuché. Une fraction de seconde. Comme quelqu'un qui marche depuis très longtemps, et à qui l'on dit : tu sais, tu peux t'asseoir.",
      trouve: "<code>case … in motif) … ;; esac</code>. L'étoile attrape tout le reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il y a beaucoup de choses à dire, à l'arrivée, et toutes commencent pareil. On ne va pas tout écrire en double. On peut donner un nom à quelques lignes, et les appeler quand on veut.",
      demande: "Écris le corps de la fonction : elle affiche <strong>Attention :</strong>, puis le <strong>premier mot reçu</strong>.",
      montre: ["#!/bin/bash", "dire() {", "    @", "}", "dire \"on ralentit.\"", "dire \"on s'arrete.\""],
      reponses: ["echo \"Attention : $1\"", "echo \"Attention : ${1}\"", "echo \"Attention : $@\""],
      faux: [
        { t: "echo \"Attention : dire\"", non: "« Attention : dire. Attention : dire. » Tu as écrit son nom. Il te faut ce qu'on lui a donné." },
        { t: "echo 'Attention : $1'", non: "Les apostrophes figent tout. Des guillemets." },
        { t: "echo \"Attention : $0\"", non: "Le zéro reste le nom du script, même dans une fonction. Compte à partir de un." }
      ],
      preuve: { lang: "terminal", fichier: "dire.sh", lancer: ["bash dire.sh"], sortie: "chef@vagabonde:~$ bash dire.sh\nAttention : on ralentit.\nAttention : on s'arrete." },
      indices: [
        "Une fonction reçoit ses mots comme un script.",
        "Le premier a le numéro un.",
        "Répéter, des guillemets, le début de la phrase, puis ce numéro et son dollar."
      ],
      reussite: "Une fonction, deux annonces. M. Ponce en voudrait une qui s'appelle <code>reunion</code>. On lui explique que non, vraiment, plus personne ne veut l'appeler.",
      trouve: "<code>nom() { … }</code> : des lignes qui ont un nom. Dedans, <code>$1</code> est ce qu'on lui donne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vrai, maintenant. Celui de l'arrivée. Aube est assise sur la chaise de son père, face à la vitre noire. Il y a un clavier, sous la poussière. « C'est moi qui répondrai », dit-elle.",
      demande: "Pose la question <strong>On s'arrete ? (o/n) </strong>dans <strong>r</strong>. Pour <strong>o</strong>, affiche <strong>Merci.</strong> Pour tout le reste, <strong>Encore un tour.</strong>",
      montre: ["#!/bin/bash", "@"],
      reponses: ["read -p \"On s'arrete ? (o/n) \" r\ncase \"$r\" in\n    o) echo \"Merci.\" ;;\n    *) echo \"Encore un tour.\" ;;\nesac", "read -p \"On s'arrete ? (o/n) \" r\nif [ \"$r\" = \"o\" ]; then\n    echo \"Merci.\"\nelse\n    echo \"Encore un tour.\"\nfi"],
      faux: [
        { t: "read -p \"On s'arrete ? (o/n) \" r\ncase \"$r\" in\n    *) echo \"Encore un tour.\" ;;\n    o) echo \"Merci.\" ;;\nesac", non: "L'étoile est en premier : elle attrape tout, même le « o ». Elle doit venir en dernier." },
        { t: "read -p \"On s'arrete ? (o/n) \" r\ncase \"$r\" in\n    o) echo \"Merci.\" ;;\n    *) echo \"Encore un tour.\" ;;", non: "Il manque le mot qui referme : « case », à l'envers." },
        { t: "read r\ncase \"$r\" in\n    o) echo \"Merci.\" ;;\n    *) echo \"Encore un tour.\" ;;\nesac", non: "Il attend une réponse, mais il n'a pas posé la question. Une option l'affiche." }
      ],
      preuve: { lang: "terminal", fichier: "arrivee.sh", lancer: ["bash arrivee.sh\no", "bash arrivee.sh\nn"], sortie: "chef@vagabonde:~$ bash arrivee.sh\nOn s'arrete ? (o/n) o\nMerci.\nchef@vagabonde:~$ bash arrivee.sh\nOn s'arrete ? (o/n) n\nEncore un tour." },
      indices: [
        "Deux morceaux : poser la question, puis choisir.",
        "Pour demander sur la même ligne, une option de <code>read</code> : la première lettre de « prompt ».",
        "Dans le choix : le cas « o », puis l'étoile, chacun avec ses deux points-virgules. Et le mot de la fin."
      ],
      reussite: "« Merci. » Un mot, tout petit, sur le vieil écran. Ce n'est pas le script : on ne l'a pas encore lancé. Aube pose sa main sur la vitre. De l'autre côté, il fait très chaud."
    }
  ],
  fin: "3 h 06. La question s'affiche : <em>On continue ?</em> Aube tape la lettre. Le tac-tac hésite. Il ralentit, un cran, deux crans… La lumière arrive. Trop tôt ! On n'est pas prêts ! Aube, sans réfléchir, appuie sur l'autre. Et l'on repart. Mais on l'a vue. Elle a <em>voulu</em> s'arrêter.",
  acquis: "Dialoguer et choisir : <code>read -p</code>, <code>case … esac</code>, et une fonction <code>nom() { … }</code>.",
  suite: "« Il faut commencer plus tôt, dit Aube. Une minute avant le quai. Exactement. Et je ne veux pas que ça dépende de ma main. » Il y a quelqu'un, ici, qui est toujours à l'heure. Depuis trente et un ans, à 3 h 05, sans jamais se tromper. La voix."
};
