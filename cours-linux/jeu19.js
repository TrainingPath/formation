/* Leçon 19 — « Un train peut en cacher un autre », épisode 19 : l'inode, ls -li, ln -s, ln, un lien cassé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Deux étiquettes",
  decor: "train-plans",
  decorFin: "train-verite",
  avant: "Tu as demandé à Vagabonde de se terminer. Tout s'est arrêté. Les portes donnent sur un mur, et cette nuit, le train n'est pas passé.",
  debut: "Mardi. M. Ponce a porté plainte pour vol de quai. Tison a goûté le mur. On n'entend plus de tac-tac, et cela empêche tout le monde de penser. Alors Manuel sort de son placard, en entier. Il porte deux rouleaux. « Les plans, dit-il. Celui de la gare. Et celui du train. »",
  but: "Comparer les deux plans, et comprendre.",
  monde: { machine: "vagabonde", heure: "2028-06-13 15:00", ici: "/gare/plans",
    fichiers: { "/gare/plans/": { ".": { a: "chef:chef" }, "brouillon": "Une gare. Un banc. Un pigeon.", "plan-de-la-gare": ["VAGABONDE, vue de dessus", "tete - cabine - couloir - buffet - consigne - quai", "longueur : 120 metres", "roues    : 96"] }, "/gare/plans/plan-du-train": { dur: "/gare/plans/plan-de-la-gare" } } },
  etapes: [
    {
      type: "taper",
      recit: "On les pose côte à côte. Même papier. Même poids. Même tache de café, au même endroit. « Quelqu'un a copié », dit M. Ponce. Manuel ôte ses lunettes. « Un nom n'est qu'une étiquette. Regardez le numéro. »",
      demande: "Affiche la liste longue, avec le numéro d'<strong>inode</strong> de chaque fichier.",
      solution: ["ls -li"],
      but: { vu: ["plan-de-la-gare", "plan-du-train", "chef chef"] },
      exige: { motif: "ls\\s.*-\\w*i", non: "Regarde le petit 2, après les droits : ce fichier a deux noms. Lesquels ? Il manque le numéro de l'inode, une lettre de plus dans les options." },
      faux: [
        { t: "ls -l", non: "Regarde le petit 2, après les droits : ce fichier a deux noms. Lesquels ? Il manque le numéro de l'inode, une lettre de plus dans les options." },
        { t: "ls -i", non: "Les numéros, oui. Ajoute les détails, pour voir aussi combien de noms chacun porte." }
      ],
      indices: [
        "L'option porte la première lettre de « inode ».",
        "Elle se combine avec celle des détails.",
        "L'ordre qui liste, un tiret, et les deux lettres collées."
      ],
      reussite: "<code>brouillon</code> a un numéro. Et les deux plans en ont un aussi : le <em>même</em>. Ce ne sont pas deux plans qui se ressemblent. C'est un seul plan, avec deux noms.",
      trouve: "Même inode : même chose, sous deux noms. <code>plan-de-la-gare</code> et <code>plan-du-train</code>."
    },
    {
      type: "taper",
      recit: "Personne n'ose dire tout haut ce qu'il pense. Alors on s'occupe les mains. Aube voudrait ce plan sur son bureau. Pas une copie : un raccourci, qui mène au vrai. Son bureau, c'est ton dossier.",
      demande: "Crée dans ton dossier un lien symbolique <strong>plan</strong>, vers <strong>/gare/plans/plan-du-train</strong>.",
      solution: ["ln -s /gare/plans/plan-du-train ~/plan"],
      but: { voir: "readlink ~/plan", donne: "/gare/plans/plan-du-train" },
      aussi: [["cd ~", "ln -s /gare/plans/plan-du-train plan"]],
      faux: [
        { t: "ln /gare/plans/plan-du-train ~/plan", non: "Tu viens de lui donner un troisième nom. C'est solide, mais Aube voulait un raccourci : il manque une option. Repars du début." },
        { t: "ln -s ~/plan /gare/plans/plan-du-train", non: "À l'envers. D'abord ce qui existe, ensuite le raccourci." },
        { t: "ln -s plan-du-train ~/plan", non: "Il cherchera « plan-du-train » dans ton dossier, où il n'est pas. Un raccourci qui mène dans le vide. Donne le chemin complet. Repars du début." }
      ],
      indices: [
        "« Link », sans ses voyelles et sans son k.",
        "L'option est la première lettre de « symbolique ».",
        "D'abord la cible, avec son chemin entier. Ensuite le nom du raccourci, chez toi."
      ],
      reussite: "Une petite flèche apparaît : <code>plan -&gt; /gare/plans/plan-du-train</code>. Aube lit la dernière ligne du plan. « Roues : 96. » Elle relit. « Pourquoi une gare aurait des roues ? »",
      trouve: "<code>ln -s cible nom</code> : un raccourci. Il ne contient qu'un chemin."
    },
    {
      type: "taper",
      place: ["rm /gare/plans/plan-du-train"],
      recit: "Un bruit de papier. M. Composteur a arraché <code>plan-du-train</code>, et l'a avalé. « Ce plan n'existe pas », dit-il, la bouche pleine. Le raccourci d'Aube ne mène plus nulle part. Mais Manuel sourit. Il reste un nom.",
      demande: "Refais pointer <strong>~/plan</strong> vers <strong>/gare/plans/plan-de-la-gare</strong>.",
      solution: ["ln -sfn /gare/plans/plan-de-la-gare ~/plan"],
      but: { voir: "readlink ~/plan; cat ~/plan", donne: "/gare/plans/plan-de-la-gare\nVAGABONDE, vue de dessus\ntete - cabine - couloir - buffet - consigne - quai\nlongueur : 120 metres\nroues    : 96" },
      aussi: [["rm ~/plan", "ln -s /gare/plans/plan-de-la-gare ~/plan"], ["ln -sf /gare/plans/plan-de-la-gare ~/plan"]],
      faux: [
        { t: "ln -s /gare/plans/plan-de-la-gare ~/plan", non: "L'ancien raccourci est toujours là, cassé, et il tient la place. Retire-le d'abord, ou demande-lui de forcer." },
        { t: "cat ~/plan", non: "« Aucun fichier de ce nom. » Le raccourci est là, mais au bout du chemin, il n'y a plus rien. C'est un lien cassé." }
      ],
      indices: [
        "On peut le supprimer, puis le refaire. Supprimer un raccourci n'abîme jamais la cible.",
        "Ou bien le refaire en une fois, avec deux lettres de plus : <code>f</code> pour forcer, <code>n</code> pour ne pas le suivre.",
        "Les options, la nouvelle cible, puis le raccourci."
      ],
      reussite: "Le plan est revenu, entier, café compris. Arracher une étiquette n'arrache pas ce qu'il y a dessous. M. Composteur a un hoquet. On lui tape dans le dos. Il ne se défend plus.",
      trouve: "On supprime un nom, pas les données : elles restent tant qu'il reste un nom."
    },
    {
      type: "taper",
      recit: "« Rendez-lui son second nom, dit Manuel. Le vrai. Pas un raccourci, pas une copie. » Il a remis ses lunettes. « Une chose peut avoir deux noms. Cela ne la rend pas double. »",
      demande: "Dans <strong>/gare/plans</strong>, redonne à <strong>plan-de-la-gare</strong> son autre nom, <strong>plan-du-train</strong> : le même inode.",
      solution: ["ln plan-de-la-gare plan-du-train"],
      but: { voir: "[ /gare/plans/plan-de-la-gare -ef /gare/plans/plan-du-train ] && ls -l /gare/plans/plan-du-train | cut -c1-12", donne: "-rw-r--r-- 2" },
      aussi: [["ln /gare/plans/plan-de-la-gare /gare/plans/plan-du-train"]],
      faux: [
        { t: "ln -s plan-de-la-gare plan-du-train", non: "Un raccourci, encore : il a son inode à lui. Le même ordre, sans l'option. Repars du début." },
        { t: "cp plan-de-la-gare plan-du-train", non: "Deux plans, maintenant, pour de bon. Si l'on corrige l'un, l'autre mentira. Il fallait un seul plan. Repars du début." }
      ],
      indices: [
        "Le même ordre que pour le raccourci.",
        "Sans son option.",
        "Celui qui existe, puis le second nom."
      ],
      reussite: "Un seul plan. Deux noms. Aube a posé un doigt sur chacun. Elle regarde le mur, derrière les portes. Elle regarde la tasse de sa mère, qui, pour une fois, tient bien droite."
    }
  ],
  fin: "« On n'attend pas le train, dit Aube. On <em>est</em> le train. » Personne ne bouge. Quatre-vingt-seize roues. Traction. Les choses qui glissent. Alors Solange pose sa tasse, et elle dit, très lentement : « Il est sorti une minute. Et c'est nous qui sommes partis. »",
  acquis: "Distinguer le nom et la chose : l'inode, <code>ls -li</code>, <code>ln -s</code> pour un raccourci, <code>ln</code> pour un second nom.",
  suite: "Et ce qui passait, la nuit ? Le banc, les pigeons, la plaque, les draps, Edmond ? « Ce n'était pas un train, dit M. Ponce, tout blanc. C'était un quai. » Le quai de Retrouvailles. Ils étaient venus nous attendre. Ils sont revenus chaque nuit, depuis trente et un ans."
};
