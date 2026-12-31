/* Leçon 7 — « Un train peut en cacher un autre », épisode 7 : le bilan, une arborescence entière, sans modèle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Écrit très gros",
  decor: "train-peinture",
  decorFin: "train-pancarte",
  avant: "Le frein a une page de manuel, mais il n'est pas installé. Manuel, lui, dit qu'il ne se trompe pas.",
  debut: "Jeudi soir. L'idée est de toi : une pancarte. Une très grande pancarte, contre la vitre, à 3 h 07. ARRÊTEZ-VOUS ! Quarante-sept personnes se frappent le front. M. Ponce sort son stylo. Mme Louche, un drap. Malle, deux manches à balai. Il y en a partout.",
  but: "Fabriquer une pancarte, et la lever à temps.",
  monde: { machine: "vagabonde", heure: "2028-06-01 20:30",
    fichiers: { "~/": { "ARRETEZ-VOUS": "", "drap": "", "manche-1": "", "manche-2": "", "pot-de-colle/": {}, "taches/": { "nez-de-tison": "", "plafond": "" } } } },
  etapes: [
    {
      type: "taper",
      recit: "On travaille par terre, dans ta cabine, et Tison a déjà marché dans la peinture. « De l'ordre », dit Aube, qui ne dit jamais grand-chose. Il faut un atelier : un coin pour le bois, un coin pour la toile.",
      demande: "Crée en une fois <strong>atelier/bois</strong> et <strong>atelier/toile</strong>.",
      solution: ["mkdir -p atelier/bois atelier/toile"],
      but: { voir: "ls -R ~/atelier", donne: "/home/chef/atelier:\nbois\ntoile\n\n/home/chef/atelier/bois:\n\n/home/chef/atelier/toile:" },
      aussi: [["mkdir atelier", "mkdir atelier/bois atelier/toile"], ["mkdir atelier atelier/bois atelier/toile"]],
      faux: [
        { t: "mkdir atelier/bois atelier/toile", non: "L'atelier n'existe pas encore. Il faut lui dire de créer aussi ce qui manque au-dessus." },
        { t: "mkdir -p atelier/bois toile", non: "La toile est restée dehors, à côté de l'atelier. Donne-lui son chemin entier. Tu peux repartir du début." }
      ],
      indices: [
        "Un seul ordre accepte plusieurs dossiers, l'un après l'autre.",
        "L'option qui crée aussi les parents.",
        "L'ordre, l'option, un chemin, une espace, l'autre chemin."
      ],
      reussite: "Un coin pour le bois, un coin pour la toile. Mme Louche a cousu un ourlet au drap. « Tant qu'à demander, dit-elle, autant être présentable. »",
      trouve: "Un seul <code>mkdir -p</code> peut créer plusieurs dossiers."
    },
    {
      type: "taper",
      recit: "Le bois d'un côté, la toile de l'autre. Le drap glisse tout seul vers le fond de la pièce. On le rattrape. Il recommence. « Il a envie d'y aller », dit Tison.",
      demande: "Range les deux <strong>manche</strong> dans <strong>atelier/bois</strong>, et <strong>drap</strong> dans <strong>atelier/toile</strong>.",
      solution: ["mv manche-1 manche-2 atelier/bois", "mv drap atelier/toile"],
      but: { voir: "ls ~ ~/atelier/bois ~/atelier/toile", donne: "/home/chef:\nARRETEZ-VOUS\natelier\npot-de-colle\ntaches\n\n/home/chef/atelier/bois:\nmanche-1\nmanche-2\n\n/home/chef/atelier/toile:\ndrap" },
      aussi: [["mv manche-1 atelier/bois", "mv manche-2 atelier/bois", "mv drap atelier/toile"]],
      faux: [
        { t: "mv manche-1 manche-2", non: "Avec deux noms seulement, le second est la destination : manche-2 a été remplacé. Il ne reste qu'un manche. Repars du début." },
        { t: "cp drap atelier/toile", non: "Il y en a deux, maintenant, et l'un des deux glisse encore. Il fallait le déplacer." }
      ],
      indices: [
        "Deux rangements, donc au moins deux ordres.",
        "L'ordre qui déplace accepte plusieurs choses, puis le dossier, en dernier.",
        "D'abord les deux manches et leur dossier. Ensuite le drap et le sien."
      ],
      reussite: "Tout est à sa place. Il faut dire que la place penche un peu. Aube a apporté sa plus grosse lampe : « Il faut qu'ils la lisent de loin. »",
      trouve: "<code>mv a b dossier</code> : la destination est toujours le dernier mot."
    },
    {
      type: "taper",
      recit: "Et si elle tombe ? Et si elle brûle ? Tison se sent visé. On va fabriquer deux ateliers pareils, un pour cette nuit, et un au cas où. Malle approuve : il n'a jamais vu un voyage bien se passer.",
      demande: "Copie tout l'<strong>atelier</strong> sous le nom <strong>atelier-au-cas-ou</strong>.",
      solution: ["cp -r atelier atelier-au-cas-ou"],
      but: { voir: "ls -R ~/atelier-au-cas-ou", donne: "/home/chef/atelier-au-cas-ou:\nbois\ntoile\n\n/home/chef/atelier-au-cas-ou/bois:\nmanche-1\nmanche-2\n\n/home/chef/atelier-au-cas-ou/toile:\ndrap" },
      faux: [
        { t: "cp atelier atelier-au-cas-ou", non: "Un dossier. Tu te souviens de la robe ? Il faut l'option qui descend jusqu'au fond." },
        { t: "cp -r atelier au-cas-ou", non: "La copie est parfaite. Elle s'appelle seulement autrement que prévu, et demain, personne ne la retrouvera." }
      ],
      indices: [
        "Copier un dossier, c'est copier tout ce qu'il contient.",
        "C'est comme la robe de la mariée.",
        "L'ordre, l'option récursive, l'original, puis la copie."
      ],
      reussite: "Un atelier au cas où. M. Ponce demande si l'on peut faire pareil avec sa réunion. On lui dit que non.",
      trouve: "Avant une nuit importante, une copie."
    },
    {
      type: "taper",
      recit: "Une heure du matin. Il faut tout porter au quai. Et personne ne doit voir les taches, surtout pas celle qui a une couronne. Cette fois, tu fais comme tu veux : seul le résultat compte.",
      demande: "Arrive exactement à ceci, dans ton dossier. Rien de plus.",
      montre: ["quai/", "  pancarte/", "    ARRETEZ-VOUS", "    drap", "    manche-1", "    manche-2", "  atelier-au-cas-ou/"],
      solution: ["mkdir -p quai/pancarte", "mv ARRETEZ-VOUS atelier/toile/drap atelier/bois/manche-1 atelier/bois/manche-2 quai/pancarte", "mv atelier-au-cas-ou quai", "rm -r atelier taches pot-de-colle"],
      but: { voir: "ls ~ ~/quai ~/quai/pancarte ~/quai/atelier-au-cas-ou", donne: "/home/chef:\nquai\n\n/home/chef/quai:\natelier-au-cas-ou\npancarte\n\n/home/chef/quai/atelier-au-cas-ou:\nbois\ntoile\n\n/home/chef/quai/pancarte:\nARRETEZ-VOUS\ndrap\nmanche-1\nmanche-2" },
      aussi: [["mkdir quai", "mkdir quai/pancarte", "mv ARRETEZ-VOUS quai/pancarte", "mv atelier/toile/drap quai/pancarte", "mv atelier/bois/manche-1 quai/pancarte", "mv atelier/bois/manche-2 quai/pancarte", "mv atelier-au-cas-ou quai", "rm -r atelier", "rm -r taches", "rmdir pot-de-colle"]],
      faux: [
        { t: "rmdir taches", non: "Il y a encore deux taches dedans : celui-là ne prend que les dossiers vides." },
        { t: "rm taches", non: "C'est un dossier, avec des choses dedans. Il lui faut l'option récursive. Et relis bien le nom avant d'appuyer." }
      ],
      indices: [
        "Commence par créer <code>quai/pancarte</code>, puis remplis-la. Un <code>ls -R</code> te dira où sont les choses.",
        "La copie de secours se déplace d'un seul bloc.",
        "Il restera trois dossiers de trop : <code>rm -r</code> les emporte, taches comprises."
      ],
      reussite: "La pancarte est au quai. Trois mètres de drap, et des lettres hautes comme Tison. On n'a plus qu'à attendre. Pour une fois, tout le monde a hâte."
    }
  ],
  fin: "3 h 07. Les lumières arrivent. « Maintenant ! » Quarante-sept personnes lèvent le drap. ARRÊTEZ-VOUS ! Et de l'autre côté de la vitre, à la même seconde, derrière chaque fenêtre, quelque chose se lève aussi. Un grand drap. Avec des lettres. ARRÊTEZ-VOUS !",
  acquis: "Bâtir et ranger toute une arborescence, sans modèle : créer, déplacer, copier, supprimer, et vérifier.",
  suite: "Personne n'a dormi. « Ils se moquent de nous », dit M. Ponce. « Ils ont les mêmes draps », dit Mme Louche. Solange regarde sa tasse. « Demandez-leur mieux », dit-elle. Alors demain, on demandera mieux."
};
