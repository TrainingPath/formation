/* Leçon 31 — « Un train peut en cacher un autre », épisode 31, le dernier : tar, et un script complet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Tout le monde descend",
  decor: "train-derniere",
  decorFin: "train-soleil",
  avant: "Il ne criait pas « minus », mais « terminus ». Cette nuit, il lèvera sa casquette, et il faudra tirer la poignée rouge. Il n'y aura pas d'autre nuit.",
  debut: "Dimanche soir. Le couloir est propre. On a plié le drap, lavé la dernière tasse, et rendu les crayons. Chacun a relu son billet. Quarante-neuf : M. Composteur en a fait un pour toi, et un pour Tison, plein tarif. Il est 21 heures. À 3 h 07, on aura une minute.",
  but: "Tout emporter, et descendre.",
  monde: { machine: "vagabonde", heure: "2028-06-25 21:00",
    fichiers: { "~/": { "valises/": { "chaussons": "pour Aube", "robe-de-secours": "quatre metres", "valise-lucien": "Un rasoir. Une chemise. Un billet pour trois.", "valise-ponce": "Un dossier, un stylo, une cravate de rechange." } }, "/usr/local/bin/frein": { t: ["#!/bin/bash", "echo \"Tout doux.\""], a: "root:root", mode: "755" } } },
  etapes: [
    {
      type: "taper",
      recit: "Quarante-sept valises, une minute. Malle a fait le calcul, puis il a mangé son crayon. Il faudrait que tout tienne dans un seul paquet, bien serré, que l'on porterait à deux.",
      demande: "Range tout le dossier <strong>valises</strong> dans une archive compressée, <strong>valises.tar.gz</strong>.",
      solution: ["tar -czf valises.tar.gz valises"],
      but: { voir: "tar -tzf ~/valises.tar.gz | sort", donne: "valises/\nvalises/chaussons\nvalises/robe-de-secours\nvalises/valise-lucien\nvalises/valise-ponce" },
      aussi: [["tar czf valises.tar.gz valises"], ["tar -czvf valises.tar.gz valises/"]],
      faux: [
        { t: "tar -xzf valises.tar.gz", non: "Celui-là <em>ouvre</em> un paquet. Il n'existe pas encore. La première lettre doit dire « créer »." },
        { t: "tar -czf valises valises.tar.gz", non: "À l'envers ! Derrière le <code>f</code>, d'abord le nom du paquet. Ensuite, ce qu'on y met." }
      ],
      indices: [
        "Un ordre de trois lettres regroupe un dossier en un seul fichier.",
        "Trois options collées : créer, compresser, fichier.",
        "<code>czf</code>, puis le nom de l'archive, puis le dossier."
      ],
      reussite: "Un paquet. Un seul, gros comme une miche. Malle le prend dans ses bras. Il ne sait pas s'il doit rire. « Toutes, dit-il. Toutes mes petites. »",
      trouve: "<code>tar -czf paquet.tar.gz dossier</code> : « czf pour créer »."
    },
    {
      type: "taper",
      recit: "« Et si elles n'y étaient pas toutes ? » Malle a posé la question dix fois. On ne va pas défaire le paquet pour vérifier. On peut regarder à travers.",
      demande: "Affiche le <strong>contenu</strong> de <strong>valises.tar.gz</strong>, sans l'ouvrir.",
      solution: ["tar -tzf valises.tar.gz"],
      but: { vu: ["valises/chaussons", "valises/valise-lucien", "valises/robe-de-secours"] },
      faux: [
        { t: "ls valises", non: "Ça, c'est le dossier d'origine. C'est dans le paquet qu'il faut regarder." },
        { t: "cat valises.tar.gz", non: "Des signes, des ronds, des cloches. C'est bien trop serré pour être lu comme cela." },
        { t: "tar -xzf valises.tar.gz", non: "Tu viens de tout déballer, et Malle est par terre au milieu. Il fallait seulement la liste." }
      ],
      indices: [
        "Le même ordre, avec une autre première lettre.",
        "« Table » : la liste de ce qu'il y a dedans.",
        "<code>t</code>, <code>z</code>, <code>f</code>, puis le paquet."
      ],
      reussite: "Elles y sont. Les chaussons, la robe, le rasoir de Lucien. Malle souffle, enfin. Il est 23 heures. Tison propose de compter aussi les gens. On compte. Quarante-neuf. On recompte, pour le plaisir.",
      trouve: "<code>tar -tzf</code> : la liste, sans rien ouvrir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste le papier. Le dernier, celui qui fera tout, pendant que vous aurez les mains prises. Il doit d'abord vérifier que rien n'est oublié. On ne revient pas chercher un parapluie, cette fois.",
      demande: "Complète la condition : le fichier <strong>$BAGAGES</strong> n'existe <strong>pas</strong>.",
      montre: ["#!/bin/bash", "# arrivee.sh : la derniere nuit", "BAGAGES=\"$1\"", "if [ @ ]; then", "    echo \"Les valises !\"", "    exit 1", "fi", "echo \"Tout y est.\""],
      reponses: ["! -f \"$BAGAGES\"", "! -e \"$BAGAGES\"", "! -f $BAGAGES"],
      faux: [
        { t: "-f \"$BAGAGES\"", non: "C'est le contraire : il crie « Les valises ! » quand elles sont là. Un signe, devant, renverse la question." },
        { t: "!-f \"$BAGAGES\"", non: "Le point d'exclamation est un mot à lui tout seul. Il lui faut une espace." },
        { t: "! -d \"$BAGAGES\"", non: "Un paquet n'est pas un dossier. Avec cette question-là, il ne les trouvera jamais." }
      ],
      preuve: { lang: "terminal", fichier: "arrivee.sh", lancer: ["bash arrivee.sh valises.tar.gz", "bash arrivee.sh parapluie"], sortie: "chef@vagabonde:~$ bash arrivee.sh valises.tar.gz\nTout y est.\nchef@vagabonde:~$ bash arrivee.sh parapluie\nLes valises !" },
      indices: [
        "Tu as déjà demandé si un billet existait.",
        "Un point d'exclamation, devant, veut dire « non ».",
        "Le signe, une espace, la question, une espace, puis la variable protégée."
      ],
      reussite: "« Tout y est. » Vagabonde lit par la petite vitre, d'un œil. L'horloge du couloir, celle qui était arrêtée, fait tac. Personne ne l'a remontée. Il est 3 h 05. « Attention », dit la voix.",
      trouve: "<code>[ ! -f x ]</code> : ce fichier n'existe pas. <code>exit 1</code> : on s'arrête, en erreur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque la fin. Deux lignes. La première appelle le frein, tout doux. La seconde, c'est au haut-parleur de la dire. Lucien l'a criée onze mille fois. Quarante-neuf personnes te regardent, comme le premier soir.",
      demande: "Écris la fin : lance <strong>frein</strong>, puis fais dire <strong>Terminus. Tout le monde descend.</strong>",
      montre: ["#!/bin/bash", "# arrivee.sh : la derniere nuit", "BAGAGES=\"$1\"", "if [ ! -f \"$BAGAGES\" ]; then", "    echo \"Les valises !\"", "    exit 1", "fi", "@"],
      reponses: ["frein\necho \"Terminus. Tout le monde descend.\"", "frein\necho \"Terminus. Tout le monde descend.\"\nexit 0"],
      faux: [
        { t: "echo \"Terminus. Tout le monde descend.\"\nfrein", non: "On ouvre les portes, et ensuite on freine ? M. Composteur a fait clic, très fort. Dans l'autre ordre." },
        { t: "echo \"frein\"\necho \"Terminus. Tout le monde descend.\"", non: "Le haut-parleur a <em>dit</em> « frein ». Il fallait le lancer. C'est un ordre, maintenant : il est installé." },
        { t: "exit 0\nfrein\necho \"Terminus. Tout le monde descend.\"", non: "Tu sors avant la fin : ce qui suit ne sera jamais lu." }
      ],
      preuve: { lang: "terminal", fichier: "arrivee.sh", lancer: ["bash arrivee.sh valises.tar.gz"], sortie: "chef@vagabonde:~$ bash arrivee.sh valises.tar.gz\nTout doux.\nTerminus. Tout le monde descend." },
      indices: [
        "Le frein est un programme comme un autre : son nom suffit.",
        "Pour faire parler le haut-parleur, c'est ton tout premier geste, ici.",
        "Deux lignes, dans l'ordre : freiner, puis parler."
      ],
      reussite: "3 h 06. La lumière, là-bas. Une casquette se lève. Et personne ne bouge. TOUT ABUS SERA PUNI. Alors Solange pose sa tasse, traverse le couloir, et tire la poignée rouge, des deux mains."
    }
  ],
  fin: "Tac… tac. Tac. Une tasse, sur le rebord, ne tremble même pas. Les portes s'ouvrent. Il est là, sur une jambe, avec son thermos qui fume. « Je vous avais dit que je revenais tout de suite. » Solange tend sa tasse. « Tu en as mis, du temps. »",
  acquis: "Archiver avec <code>tar -czf</code>, vérifier avec <code>-tzf</code>, et écrire un script complet : une condition, un ordre, une phrase, un code de sortie.",
  suite: "Vagabonde a posé la tête sur le quai, et elle dort. Dehors, en haut des marches, le ciel change de couleur. Aube s'arrête. Elle n'a jamais vu ça. « Et ça, qu'est-ce que c'est ? » Son père regarde le ciel. Puis il la regarde. « Ça ? C'est toi. »"
};
