/* Leçon 6 — « Un train peut en cacher un autre », épisode 6 : apropos, man, type, --help, le SYNOPSIS.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Manuel ne raconte pas",
  decor: "train-manuel",
  decorFin: "train-voir-aussi",
  avant: "11 327 nuits, et un seul arrêt : la première. Et une plume qui écrit toute seule. Il faudrait un ordre pour arrêter un train.",
  debut: "Mercredi soir. Au bout du couloir, un placard. Dans le placard, un monsieur maigre, plat comme une page, avec des lunettes. « MANUEL, dit-il. Nom : Manuel. Description : sait tout. Ne raconte rien. Voir aussi : la porte. » Tison, pour une fois, reste sans voix.",
  but: "Trouver l'ordre qui arrête un train.",
  monde: { machine: "vagabonde", heure: "2028-05-31 23:20",
    fichiers: { "~/lampes/": { "1-buffet": "", "2-consigne": "", "3-couloir": "", "4-cabine": "", "5-quai": "" } },
    manuel: { frein: [8, "arreter un train, en douceur", "frein [-d] [TRAIN]...", "-d  tres doucement : personne ne renverse sa tasse", "frein -d", "gare(7)"] } },
  etapes: [
    {
      type: "taper",
      recit: "« Vous cherchez un ordre, dit Manuel, et vous ne savez pas son nom. » Il a l'air presque content. « Donnez-moi un mot. N'importe lequel. Je vous dirai qui en parle. »",
      demande: "Cherche, dans tout le manuel, les ordres qui parlent d'un <strong>train</strong>.",
      solution: ["apropos train"],
      but: { vu: "frein (8)" },
      aussi: [["man -k train"]],
      faux: [
        { t: "man train", non: "« Il n'existe aucun ordre de ce nom », dit Manuel. Tu lui as demandé une page. Il fallait lui demander une recherche." },
        { t: "whatis train", non: "Celui-là résume un ordre dont on connaît le nom. Toi, tu n'as qu'un mot." }
      ],
      indices: [
        "Un ordre cherche un mot-clé dans tous les résumés du manuel.",
        "Il dit la même chose que <code>man -k</code>.",
        "« À propos », en un seul mot, sans accent."
      ],
      reussite: "Un seul résultat : « frein, arrêter un train, en douceur ». Tison danse. Manuel tourne une page, exprès, pour faire du vent.",
      trouve: "<code>apropos mot</code> : qui en parle ? Ici, <code>frein</code>, rangé en section 8."
    },
    {
      type: "taper",
      recit: "Trouver son nom, c'est une chose. Savoir s'en servir en est une autre. « Je peux vous lire la page, soupire Manuel. Entière. Avec les titres. »",
      demande: "Ouvre la page de manuel de <strong>frein</strong>.",
      solution: ["man frein"],
      but: { vu: ["SYNOPSIS", "frein [-d] [TRAIN]..."] },
      aussi: [["man 8 frein"]],
      faux: [
        { t: "frein", non: "Prudence ! Tu viens d'essayer de t'en servir sans avoir rien lu. Par chance, il ne s'est rien passé. Ce qui est bizarre, d'ailleurs." },
        { t: "man", non: "« Quelle page ? » demande Manuel, qui n'aime pas deviner." }
      ],
      indices: [
        "L'ordre qui ouvre le manuel porte le début de son nom.",
        "Trois lettres, puis ce que tu cherches.",
        "Manuel, sans sa seconde moitié. Une espace. Et le frein."
      ],
      reussite: "Les crochets veulent dire « facultatif » : on peut donc le lancer sans dire quel train. « Lequel s'arrête, alors ? » Manuel ajuste ses lunettes. « Celui où l'on est, naturellement. » On est dans une gare. Tison ricane.",
      trouve: "Dans un SYNOPSIS, <code>[ ]</code> veut dire facultatif, et <code>...</code>, plusieurs."
    },
    {
      type: "taper",
      recit: "Il n'y a plus qu'à s'en servir. Sauf que tout à l'heure, à la porte, Malle a déjà essayé. La machine a dit non. Avant d'insister, mieux vaut savoir à quoi on a affaire.",
      demande: "Demande à Bash ce qu'est <strong>frein</strong> : un programme, un ordre à lui, ou rien ?",
      solution: ["type frein"],
      but: { vu: "frein: not found" },
      faux: [
        { t: "which frein", non: "Aucune réponse : il n'a trouvé aucun programme de ce nom. C'est déjà une réponse, mais un autre ordre le dit clairement, même pour <code>cd</code>." },
        { t: "man frein", non: "Il a une page, oui. Cela ne prouve pas qu'il soit là." }
      ],
      indices: [
        "Un ordre dit la nature d'une commande : programme, ordre de Bash, alias.",
        "Il porte le même nom en français et en anglais.",
        "Quatre lettres, comme dans « quel genre de… »."
      ],
      reussite: "« Pas trouvé. » Il a une page de manuel, et pas de programme. « Il n'est pas installé, dit Manuel. Il aurait dû l'être. » Il regarde ses pieds. C'est la première chose qu'il raconte.",
      trouve: "<code>type</code> dit ce qu'est un ordre. <code>frein</code> a une page, mais il n'est pas installé."
    },
    {
      type: "taper",
      recit: "En attendant, il faut allumer les lampes du soir. Le règlement est formel : de la dernière à la première. « Pourquoi ? » demande Tison. Aube hausse les épaules. « Lucien disait : la tête du bon côté. »",
      demande: "Liste le dossier <strong>lampes</strong>, à l'envers. L'option est dans le manuel de <code>ls</code>.",
      solution: ["ls -r lampes"],
      but: { affiche: "5-quai  4-cabine  3-couloir  2-consigne  1-buffet" },
      aussi: [["cd lampes", "ls -r"]],
      faux: [
        { t: "ls lampes", non: "De la première à la dernière : le règlement ne va pas être content. Le manuel de <code>ls</code> connaît le contraire." },
        { t: "ls -R lampes", non: "Grande lettre : il est descendu dans les sous-dossiers. Avec la petite, il fait autre chose." }
      ],
      indices: [
        "<code>man ls</code>, ou <code>ls --help</code> : cherche « à l'envers ».",
        "En anglais, « reverse ». La lettre est petite.",
        "L'ordre, l'option, et le dossier."
      ],
      reussite: "Le quai, la cabine, le couloir, la consigne, le buffet. Aube les allume une à une. Une minute après, elles penchent toutes les cinq, bien sagement, comme un seul homme."
    }
  ],
  fin: "3 h 07. Manuel est venu voir, son placard entrouvert. Les lumières glissent sur ses lunettes. « Intéressant », dit-il. Puis, tout bas, comme s'il récitait : « TRAIN. Voir aussi : gare. » Il s'arrête. Il cherche une autre page. « GARE. Voir aussi : train. »",
  acquis: "Trouver un ordre et apprendre à s'en servir seul : <code>apropos</code>, <code>man</code>, <code>type</code>, <code>--help</code>.",
  suite: "« Vous vous êtes trompé quelque part », dit Tison. Manuel referme son placard. « Je ne me trompe pas », dit la voix, derrière la porte. Bon. Faute de frein, il reste une idée toute bête, que personne n'a eue en trente et un ans : demander."
};
