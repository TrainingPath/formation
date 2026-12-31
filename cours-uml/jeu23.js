/* Jour 23 — « Il ne manque rien », épisode 23 : composant, artefact ou nœud, <<deploy>> et <<manifest>>, le chemin de communication, un plan des lieux.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Un papier est toujours quelque part",
  decor: "voeux-tuyaux",
  decorFin: "voeux-fente",
  avant: "Il ne demande qu'une chose : qu'on l'écoute. Elle a écouté dix minutes. Il reste trois mille deux cents tiroirs.",
  debut: "Jeudi. « Un vœu, dit Tison, c'est une idée. On ne peut pas la perdre, on ne peut pas marcher dessus. Mais un papier, si. » Un papier a un poids, des coins, une odeur. Il est toujours quelque part. Il suffit de savoir où l'on pose les choses, ici.",
  but: "Dire quel objet se trouve sur quelle machine, et par où l'on passe.",
  etapes: [
    {
      type: "ecrire",
      recit: "On fait l'inventaire du sous-sol. Il y a des machines, des fichiers, et des idées. Épargne a mis une étiquette sur chaque chose. Elle s'est étiquetée elle-même : <em>Épargne</em>.",
      demande: "N : un nœud, une machine. A : un artefact, un fichier concret. C : un composant, une brique.",
      montre: ["# 1  voeux.sql", "# 2  le serveur du sous-sol", "# 3  la brique « Guichet »", "# 4  un papier plié en quatre"],
      reponses: ["ANCA", "A N C A", "A, N, C, A"],
      faux: [
        { t: "CNCA", non: "<code>voeux.sql</code> a une taille et une date : c'est un fichier. Une brique, elle, n'existe que dans ta tête et sur le plan." },
        { t: "ANCC", non: "Le papier, on peut le tenir. Ce n'est pas l'idée du vœu : c'est l'objet." }
      ],
      preuve: { lang: "python", dans: ["import re", "choses = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(\"N\" if \"serveur\" in c else \"C\" if \"brique\" in c else \"A\" for c in choses))"], sortie: "ANCA" },
      indices: [
        "Peut-on le copier sur une clé, ou le mettre dans sa poche ? Alors c'est un artefact.",
        "Peut-on le brancher au mur ? Alors c'est un nœud.",
        "Ce qui reste est une unité de conception. Elle ne pèse rien."
      ],
      reussite: "« Un papier, cela tient dans une poche, dit Tison. — Dans une poche », répète la directrice. Elle remet la main dans la sienne. Elle fait cela souvent, ces temps-ci.",
      trouve: "Composant : une idée. Artefact : le fichier, ou le papier, qui l'incarne. Nœud : là où il est posé."
    },
    {
      type: "toucher", code: true,
      recit: "Deux flèches pointillées partent d'un papier. L'une dit quelle idée il porte. L'autre dit où il est. Devant la planche, on les confond tous : Blindé, Norbert, un petit garçon, les Lanternes.",
      demande: "Laquelle dit où se trouve le papier ?",
      montre: ["node \"Comptoir\" as C", "artifact \"papier\" as P", "component [Voeu] as V", "@"],
      choix: [
        { t: "P ..> C : <<deploy>>", oui: true },
        { t: "P ..> V : <<manifest>>", non: "Celle-là dit ce qu'il porte : un vœu. C'est vrai, mais cela ne dit pas dans quelle pièce." },
        { t: "C ..> P : <<deploy>>", non: "Le comptoir serait posé sur le papier. La flèche part de l'artefact." }
      ],
      preuve: { lang: "uml", sortie: "où est le papier ? | Comptoir", file: [{ dit: "où est le papier ?", ou: "papier" }] },
      indices: [
        "Un fichier vers une idée, ou un fichier vers une machine ?",
        "Elle part toujours du papier.",
        "« Déployer », c'est installer quelque part."
      ],
      reussite: "Sur le comptoir. En tout cas, un papier normal, un jour normal. Après, il descend. Et l'on commence à le perdre de vue.",
      trouve: "<code>deploy</code> : l'artefact, vers le nœud où il est. <code>manifest</code> : l'artefact, vers l'idée qu'il porte."
    },
    {
      type: "toucher", code: true,
      recit: "Du comptoir, un papier descend par un tube, jusqu'au tri. Et du tri au coffre ? On a cherché longtemps. Il y avait une armoire devant.",
      demande: "Que faut-il ajouter, pour qu'un vœu puisse arriver ?",
      montre: ["node \"Comptoir\" as C", "node \"Tri\" as T", "node \"Coffre\" as K", "C -- T : tube", "@"],
      choix: [
        { t: "T ..> K : <<deploy>>", non: "On n'installe pas le Tri dans le Coffre. Il est bien, là où il est." },
        { t: "T -- K : escalier", oui: true },
        { t: "K -- C : facteur", non: "Celui-là remonte tout droit au comptoir, sans passer au Tri. Et le facteur a le vertige." }
      ],
      preuve: { lang: "uml", sortie: "du comptoir au tri | tube\ndu tri au coffre | escalier", file: [{ dit: "du comptoir au tri", parle: ["Comptoir", "Tri"] }, { dit: "du tri au coffre", parle: ["Tri", "Coffre"] }] },
      indices: [
        "Entre deux nœuds qui se parlent, il y a un trait plein.",
        "Et sur le trait, on écrit par quoi cela passe.",
        "Il manque un seul bout du chemin : le second."
      ],
      reussite: "On pousse l'armoire. Vingt-deux marches, et une rampe usée très bas, à hauteur de hanche. « Tiens, dit Mlle Pie, quelqu'un la prend souvent. »",
      trouve: "Un trait plein entre deux nœuds : un chemin de communication, avec son protocole."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à dessiner le fond : le Coffre, où tourne MySQL, qui tient le fichier des vœux. Une boîte dans une boîte dans une boîte. Et le chemin, depuis le Tri.",
      demande: "Écris le nœud <code>Coffre</code>, avec dedans le nœud <code>MySQL</code>, avec dedans l'artefact <code>voeux.sql</code>. Puis relie le Tri au Coffre, par l'<code>escalier</code>.",
      montre: ["node \"Comptoir\" as C <<device>>", "node \"Tri\" as T <<device>>", "C -- T : tube", "@"],
      reponses: ["node \"Coffre\" as K <<device>> {\n  node \"MySQL\" as M <<executionEnvironment>> {\n    artifact \"voeux.sql\" as V\n  }\n}\nT -- K : escalier"],
      faux: [
        { t: "node \"Coffre\" as K <<device>>\nnode \"MySQL\" as M <<executionEnvironment>>\nartifact \"voeux.sql\" as V\nT -- K : escalier", non: "Tout est posé par terre, côte à côte. Le fichier n'est dans rien, et MySQL ne tourne sur rien." },
        { t: "node \"Coffre\" as K <<device>> {\n  node \"MySQL\" as M <<executionEnvironment>> {\n    artifact \"voeux.sql\" as V\n  }\n}", non: "Le coffre est parfait, et personne ne peut y descendre. Il manque l'escalier." },
        { t: "node \"MySQL\" as M <<executionEnvironment>> {\n  node \"Coffre\" as K <<device>> {\n    artifact \"voeux.sql\" as V\n  }\n}\nT -- K : escalier", non: "La machine est dans le logiciel. Épargne a essayé d'imaginer. Elle s'est recouchée." }
      ],
      preuve: { lang: "uml", sortie: "où est voeux.sql ? | MySQL, dans Coffre\ndu comptoir au coffre | tube, puis escalier", file: [
        { dit: "où est voeux.sql ?", ou: "voeux.sql" },
        { dit: "du comptoir au coffre", parle: ["Comptoir", "Coffre"] }
      ] },
      indices: [
        "Une boîte s'ouvre avec une accolade, et ce qu'elle contient est écrit avant qu'elle se ferme.",
        "La machine contient le logiciel, qui contient le fichier.",
        "La dernière ligne ressemble à celle du tube."
      ],
      reussite: "Du comptoir au coffre : tube, puis escalier. Tout papier glissé dans la fente finit ici, dans un tiroir. « Tous, dit Mlle Pie. — Tous ceux qu'on a glissés dans la fente », dit Tison."
    }
  ],
  fin: "La question était : <em>où l'avez-vous mis, le premier jour ?</em> Au matin, sur le plan des lieux, un artefact de plus, au crayon. <code>mon papier</code>. Une flèche pointillée, bien droite, <code>deploy</code>. Elle va au comptoir. Pas au tube. Pas au coffre. Au comptoir.",
  acquis: "Tu sais dire où chaque fichier est posé, et par quel chemin on y arrive.",
  suite: "« Au comptoir, dit Blindé. Donc dans la fente. Donc dans le tube. Donc dans un tiroir. » Il a raison, à chaque « donc ». Il reste mille deux cent quatre-vingts tiroirs, et une nuit. Tison tourne autour du comptoir. « Et si on regardait dedans ? »"
};
