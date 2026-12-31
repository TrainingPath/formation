/* Leçon 4 — « Un train peut en cacher un autre », épisode 4 : mkdir -p, cp -r, mv, rm.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Une minute pour charger",
  decor: "train-consigne",
  decorFin: "train-bouquet",
  avant: "L'arrêt est « sur demande », un cadran marque 42, et le train jette du pain pour quarante-sept.",
  debut: "Lundi soir, à la consigne. La consigne, c'est une montagne de valises, et devant, un troll en gilet. Il s'appelle Malle. « Tous les matins, je les range. Tous les soirs, elles ont glissé au fond. Toujours du même côté. » Et si le train s'arrête, on aura une minute.",
  but: "Tout préparer, pour charger en une minute.",
  monde: { machine: "vagabonde", heure: "2028-05-29 22:10", ici: "/gare/consigne",
    fichiers: { "/gare/consigne/": { ".": { a: "chef:chef" }, "gateau-1997": "Pour quarante personnes.", "sans-nom": "Un rasoir. Une chemise. Un billet pour deux, non : pour trois.", "valise-ponce": "Un dossier, un stylo, une cravate de rechange.", "robe/": { "boutons": "quarante-sept", "traine": "quatre metres", "voile": "un" } } } },
  etapes: [
    {
      type: "taper",
      recit: "« D'abord, il me faut un tas pour le départ, dit Malle. Et dans ce tas, un coin pour les valises, à part des chapeaux. » Il a déjà essayé. La machine lui a répondu quelque chose d'anglais et de vexant.",
      demande: "Crée le dossier <strong>valises</strong>, dans un dossier <strong>depart</strong> qui n'existe pas encore.",
      solution: ["mkdir -p depart/valises"],
      but: { voir: "ls -R /gare/consigne/depart", donne: "/gare/consigne/depart:\nvalises\n\n/gare/consigne/depart/valises:" },
      aussi: [["mkdir depart", "mkdir depart/valises"], ["mkdir depart", "cd depart", "mkdir valises"]],
      faux: [
        { t: "mkdir depart/valises", non: "Il veut bien poser « valises » dans « depart ». Mais il n'y a pas de « depart ». C'est ce qui a vexé Malle." },
        { t: "mkdir depart valises", non: "Deux dossiers, côte à côte. Malle en voulait un dans l'autre. Tu peux repartir du début." }
      ],
      indices: [
        "Pour créer un dossier, c'est <code>mkdir</code>.",
        "On peut le faire en deux fois. Ou demander aussi les dossiers parents, avec une option.",
        "« Parents » commence par la même lettre en anglais. Puis le chemin entier, avec sa barre."
      ],
      reussite: "Deux dossiers d'un seul coup. Malle retire son chapeau. Il y range tout de suite un parapluie, pour voir. Le parapluie glisse vers le fond.",
      trouve: "<code>mkdir -p a/b</code> crée toute la chaîne."
    },
    {
      type: "taper",
      recit: "Une valise n'a pas d'étiquette. Malle la connaît bien : il l'époussette tous les dimanches. « Elle est à l'ancien chef. À Lucien. Il est parti sans elle. On ne va pas loin, sans sa valise. »",
      demande: "Donne à <strong>sans-nom</strong> son vrai nom : <strong>valise-lucien</strong>.",
      solution: ["mv sans-nom valise-lucien"],
      but: { voir: "ls /gare/consigne", donne: "depart\ngateau-1997\nrobe\nvalise-lucien\nvalise-ponce" },
      faux: [
        { t: "cp sans-nom valise-lucien", non: "Maintenant, il a deux valises. Malle les pèse l'une après l'autre, très inquiet. On voulait seulement changer son nom." },
        { t: "mv valise-lucien sans-nom", non: "À l'envers : d'abord ce qui existe, ensuite ce qu'on veut." },
        { t: "rename sans-nom valise-lucien", non: "Sous Linux, renommer n'a pas d'ordre à lui : c'est déplacer, sans changer de place." }
      ],
      indices: [
        "Renommer, c'est déplacer un nom vers un autre.",
        "L'ordre qui déplace a deux lettres. « Move », sans ses voyelles.",
        "L'ordre, l'ancien nom, le nouveau nom."
      ],
      reussite: "Malle recopie l'étiquette, en tirant la langue. Tison a regardé dedans, évidemment. « Un rasoir, une chemise. Et un billet pour trois. Il était tout seul, pourtant ? »",
      trouve: "<code>mv</code> déplace, et renomme. L'ancien chef s'appelle Lucien."
    },
    {
      type: "taper",
      recit: "La mariée voyage avec sa robe sur elle, mais elle a peur des taches. Trente et un ans qu'elle mange sa soupe debout. Il lui en faudrait une seconde, exactement pareille. <em>robe</em> est un dossier.",
      demande: "Copie <strong>robe</strong>, avec tout ce qu'elle contient, sous le nom <strong>robe-de-secours</strong>.",
      solution: ["cp -r robe robe-de-secours"],
      but: { voir: "ls /gare/consigne/robe /gare/consigne/robe-de-secours", donne: "/gare/consigne/robe:\nboutons\ntraine\nvoile\n\n/gare/consigne/robe-de-secours:\nboutons\ntraine\nvoile" },
      faux: [
        { t: "cp robe robe-de-secours", non: "Un dossier, avec sa traîne et son voile dedans, ne se copie pas comme un simple fichier. Il faut lui dire de descendre jusqu'au dernier bouton." },
        { t: "mv robe robe-de-secours", non: "Il n'y en a toujours qu'une, sous un autre nom. La mariée la cherche. Tu peux repartir du début." }
      ],
      indices: [
        "Un dossier contient d'autres choses : la copie doit être récursive.",
        "Récursif : sa première lettre fait une option.",
        "L'ordre qui copie, l'option, la robe, puis le nom de la seconde."
      ],
      reussite: "Quatre mètres de traîne, quarante-sept boutons, et pas une tache. La mariée s'assoit, enfin. « Edmond va être fou de joie », dit-elle. Edmond l'attend à l'arrivée.",
      trouve: "<code>cp -r</code> copie un dossier entier."
    },
    {
      type: "taper",
      recit: "Reste l'odeur. Tout le monde sait d'où elle vient, et personne n'en parle : c'était le gâteau de la noce. « Il a bougé, hier », murmure Malle. Il se cache derrière toi.",
      demande: "Supprime <strong>gateau-1997</strong>, et lui seul. Malle surveille le reste.",
      solution: ["rm gateau-1997"],
      but: { voir: "ls /gare/consigne", donne: "depart\nrobe\nrobe-de-secours\nvalise-lucien\nvalise-ponce" },
      aussi: [["rm -i gateau-1997\ny"]],
      faux: [
        { t: "rmdir gateau-1997", non: "Celui-là ne supprime que des dossiers vides. Un gâteau n'est pas un dossier. Et il n'est pas vide, malheureusement." },
        { t: "rm -r /gare/consigne", non: "Il n'y a plus de gâteau. Il n'y a plus de valises non plus, ni de consigne. Malle s'est assis par terre. Repars du début, vite." },
        { t: "rm gateau", non: "Son nom entier, avec l'année. L'année compte beaucoup, ici." }
      ],
      indices: [
        "Un fichier se supprime avec un ordre de deux lettres. Il n'y a pas de corbeille.",
        "« Remove », en anglais : la première lettre, et la troisième.",
        "L'ordre, puis le nom entier. Aucune option."
      ],
      reussite: "Disparu, pour toujours. Tout le couloir respire. Malle compte ce qui reste : tout est là. Il pleure un peu, et il dit que c'est l'air frais."
    }
  ],
  fin: "3 h 07. Les valises sont alignées devant la porte. Le train passe. Dans la troisième lumière, un monsieur en noir tient un bouquet, et il cherche quelqu'un des yeux. La mariée se lève. « On dirait Edmond. » Puis elle se rassoit. « C'est impossible. Edmond m'attend à l'arrivée. »",
  acquis: "Créer, copier, renommer, supprimer : <code>mkdir -p</code>, <code>cp -r</code>, <code>mv</code>, <code>rm</code>.",
  suite: "Il n'a pas ralenti. Pas même un peu. « Depuis combien de nuits, exactement ? » demandes-tu. Aube compte sur ses doigts, puis abandonne. Personne n'a jamais compté. Mais derrière une porte, il y a un journal tiède."
};
