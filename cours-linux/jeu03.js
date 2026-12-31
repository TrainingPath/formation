/* Leçon 3 — « Un train peut en cacher un autre », épisode 3 : une seule racine, /etc, /proc, /var/log, tout est fichier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Quarante-deux quoi ?",
  decor: "train-racine",
  decorFin: "train-pain",
  avant: "L'ancien chef est sorti « tout de suite », il y a trente et un ans. L'homme qui court a crié : « …MINUS ! »",
  debut: "Dimanche soir. Il y a une trappe sous le bureau, et une échelle. Tison passe devant, courageusement, en te tenant par la manche. En bas, des tuyaux, des roues dentées, une bonne chaleur, et de grandes portes avec des noms très courts. Toute la gare part d'ici.",
  but: "Savoir où va ce train, et pourquoi il ne s'arrête pas.",
  monde: { machine: "vagabonde", heure: "2028-05-28 23:15",
    fichiers: {
      "/etc/ligne": { t: ["Compagnie des chemins de feu", "depart  : Vagabonde", "arrivee : r.tr..v..ll.s", "arret   : sur demande"], a: "root:root" },
      "/proc/vitesse": { t: "42", a: "root:root", mode: "444" }, "/var/log/passages.log": { t: "", a: "root:root" }, "/var/log/lampes.log": { t: "", a: "root:root" }, "/var/log/soupe.log": { t: "", a: "root:root" }, "/gare/quai/": {}, "/gare/buffet/": {} } },
  etapes: [
    {
      type: "taper",
      recit: "On ne voit pas le bout de la salle. « Combien de portes ? » chuchote Tison. Tout ce que contient la machine est rangé derrière l'une d'elles. Même toi, quelque part.",
      demande: "Affiche les grands dossiers de la racine.",
      solution: ["ls /"],
      but: { vu: ["etc", "proc", "var", "gare"] },
      aussi: [["ls -l /"], ["cd /", "ls"]],
      faux: [
        { t: "ls", non: "Ça, c'est ton dossier. La racine porte un nom d'un seul signe." },
        { t: "ls racine", non: "Elle ne s'appelle pas « racine ». Son nom est un seul signe, tout penché." }
      ],
      indices: [
        "Le même ordre qu'hier, mais dis-lui où regarder.",
        "La racine s'écrit d'un seul signe.",
        "C'est la barre par laquelle commencent tous les chemins absolus."
      ],
      reussite: "Une vingtaine de portes, toutes dans le même mur. « Et /home, c'est chez nous ! » dit Tison, très fier d'habiter dans une liste.",
      trouve: "Il n'y a qu'une racine : <code>/</code>. Tout part d'elle."
    },
    {
      type: "taper",
      recit: "Sur la première porte, quelqu'un a peint des petits engrenages : c'est là que la machine garde ses réglages. À l'intérieur, une étiquette dit <code>ligne</code>.",
      demande: "Lis le fichier <code>ligne</code>, parmi les réglages du système.",
      solution: ["cat /etc/ligne"],
      but: { vu: ["arret   : sur demande"] },
      aussi: [["cd /etc", "cat ligne"]],
      faux: [
        { t: "cat ligne", non: "Il la cherche dans ton dossier. Elle est au milieu des réglages : donne-lui le chemin entier." },
        { t: "ls /etc", non: "Elle est bien là, dans la liste. Reste à l'ouvrir : un autre ordre lit un fichier." },
        { t: "cat /var/ligne", non: "Derrière cette porte-là, il y a ce qui change tout le temps. Les réglages sont ailleurs." }
      ],
      indices: [
        "Les réglages du système ont leur dossier, en trois lettres.",
        "Pour lire un petit fichier, l'ordre porte le nom d'un animal, en anglais.",
        "L'animal, une espace, puis la racine, le dossier des réglages, et le fichier."
      ],
      reussite: "L'eau a mangé la moitié du nom de l'arrivée. Et dessous : « arrêt : sur demande ». Tison relit. « Sur demande de qui ? »",
      trouve: "<code>/etc</code> : les réglages. Et sur cette ligne, l'arrêt se fait « sur demande »."
    },
    {
      type: "taper",
      recit: "Contre le mur, un gros cadran de cuivre. L'aiguille est sur 42, et elle tremble un peu. « C'est la température de la soupe », assure Mme Louche, du haut de l'échelle. Aube a toujours vu 42.",
      demande: "Ici, tout est fichier. Lis <code>vitesse</code>, parmi les informations que le système donne en direct.",
      solution: ["cat /proc/vitesse"],
      but: { affiche: "42" },
      aussi: [["cd /proc", "cat vitesse"]],
      faux: [
        { t: "cat /etc/vitesse", non: "Ce n'est pas un réglage : personne ne l'a écrit. C'est la machine qui le dit, en ce moment même." },
        { t: "cat vitesse", non: "Pas dans ton dossier. Il y a une porte pour tout ce que la machine raconte sur elle-même, en direct." }
      ],
      indices: [
        "Un dossier n'existe pas vraiment sur le disque : c'est une fenêtre sur le noyau.",
        "Quatre lettres, au milieu du mot « processeur ».",
        "Non : au début du mot. Les quatre premières."
      ],
      reussite: "42. Le fichier dit la même chose que le cadran. Mais il s'appelle <em>vitesse</em>. La vitesse de quoi ? On est dans une gare. « La soupe tourne peut-être », dit Tison.",
      trouve: "<code>/proc</code> : la machine, en direct. <code>vitesse</code> vaut 42, et personne ne sait de quoi."
    },
    {
      type: "taper",
      recit: "Une machine sérieuse note tout ce qui se passe. Si un train traverse la gare chaque nuit, il y a forcément un journal quelque part. Derrière l'une de ces portes, une plume gratte.",
      demande: "Montre les fichiers du dossier où un Linux range ses journaux.",
      solution: ["ls /var/log"],
      but: { vu: ["passages.log", "lampes.log"] },
      aussi: [["ls -l /var/log"], ["cd /var/log", "ls"]],
      faux: [
        { t: "ls /log", non: "Il n'y a pas de porte à ce nom. Les journaux sont une pièce plus loin, chez ce qui change tout le temps." },
        { t: "ls /var", non: "Tu brûles ! C'est la bonne porte. Il en reste une, à l'intérieur." },
        { t: "ls /etc", non: "Ici, on règle. On ne raconte pas." }
      ],
      indices: [
        "Un journal grossit sans arrêt. Cherche le dossier de ce qui est variable.",
        "Un journal, en anglais, c'est un « log ».",
        "La racine, trois lettres pour « variable », une barre, puis le journal."
      ],
      reussite: "Trois journaux. Les lampes, la soupe, et <code>passages.log</code>. Celui-là est tiède. Quelqu'un écrit dedans toutes les nuits."
    }
  ],
  fin: "3 h 07. Le train passe. Et cette fois, tu vois ce que tout le monde sait depuis toujours : quelque chose saute d'un crochet, dehors, et atterrit dans le filet du buffet. Un sac. Du pain, du lait, le journal du matin. « Ils sont gentils, dit Aube. Mais ils ne s'arrêtent pas. »",
  acquis: "Savoir où chercher : <code>/etc</code> pour les réglages, <code>/proc</code> pour le direct, <code>/var/log</code> pour les journaux.",
  suite: "Le pain est chaud. Il y en a pour quarante-sept, exactement. Quelqu'un, dans ce train, les a comptés. « S'il s'arrête un jour, dit Aube, on aura une minute pour charger les bagages. Vous avez vu la consigne ? » Non. « Il faut voir la consigne. »"
};
