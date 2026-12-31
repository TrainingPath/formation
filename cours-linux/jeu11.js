/* Leçon 11 — « Un train peut en cacher un autre », épisode 11 : *, ?, [ ], { }, et la prudence avec rm.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Des pigeons dans le train",
  decor: "train-photos",
  decorFin: "train-plaque",
  avant: "Le train va à Retrouvailles, et tout le monde a un billet pour Retrouvailles. Mais il ne s'arrête pas, et il nous copie.",
  debut: "Mardi, au petit matin. Aube a tout photographié : cent vingt images en dix secondes, un pied brûlé, et Tison sur la moitié d'entre elles. Elle les a développées dans la baignoire. Maintenant il y en a partout, dans le dossier <code>photos</code>. Certaines sont ratées. D'autres, beaucoup trop réussies.",
  but: "Trier les photos, et regarder ce qu'il y a dans ce train.",
  monde: { machine: "vagabonde", heure: "2028-06-06 04:30", ici: "~/photos",
    fichiers: { "~/photos/": { "banc-1.jpg": "", "banc-2.jpg": "", "homme-1.jpg": "", "homme-2.jpg": "", "homme-3.jpg": "", "homme-final.jpg": "", "pigeon-1.jpg": "", "pigeon-2.jpg": "", "plaque-A.jpg": "", "tison-1.jpg": "", "essai-1.tmp": "", "essai-2.tmp": "", "essai-3.tmp": "" } } },
  etapes: [
    {
      type: "taper",
      recit: "« D'abord, lui », dit Tison, le museau contre l'écran. Il parle de l'homme à la casquette. Il a deux mots à lui dire. En fait, un seul, et il commence par un M.",
      demande: "Liste seulement les fichiers dont le nom commence par <strong>homme</strong>.",
      solution: ["ls homme*"],
      but: { noms: "homme-1.jpg homme-2.jpg homme-3.jpg homme-final.jpg" },
      aussi: [["ls homme-*"], ["ls homme*.jpg"], ["echo homme*"]],
      faux: [
        { t: "ls homme", non: "Aucun fichier ne s'appelle « homme » tout court. Un signe peut remplacer la suite, quelle qu'elle soit." },
        { t: "ls homme-?.jpg", non: "Trois, sur quatre. Le point d'interrogation vaut un seul signe : « final » en a cinq." },
        { t: "ls *homme", non: "L'étoile est du mauvais côté : tu demandes les noms qui <em>finissent</em> par homme." }
      ],
      indices: [
        "Un joker vaut « n'importe quoi, de n'importe quelle longueur ».",
        "C'est le même signe que pour multiplier.",
        "L'ordre qui liste, puis le début du nom, collé à l'étoile."
      ],
      reussite: "Quatre photos. Une casquette de travers, une moustache, des larmes, ou de la sueur. Et à la main, ce qui fume. On agrandit. C'est un thermos.",
      trouve: "<code>*</code> : n'importe quelle suite de signes. <code>?</code> : un seul."
    },
    {
      type: "taper",
      recit: "On voudrait des albums. Un pour lui, un pour les pigeons, un pour le reste. Parce qu'il y a des pigeons. Deux. Posés tranquillement sur un banc. Dans un train.",
      demande: "Crée d'un coup <strong>album-homme</strong>, <strong>album-pigeon</strong> et <strong>album-reste</strong>, en n'écrivant « album » qu'une fois.",
      solution: ["mkdir album-{homme,pigeon,reste}"],
      but: { voir: "ls -d ~/photos/album*", donne: "/home/chef/photos/album-homme\n/home/chef/photos/album-pigeon\n/home/chef/photos/album-reste" },
      exige: { motif: "\\{", non: "Trois dossiers, les bons. Mais avec trois fois le mot « album ». Des accolades t'éviteront de te répéter." },
      faux: [
        { t: "mkdir album-[homme,pigeon,reste]", non: "Les crochets cherchent des noms qui existent. Et il n'y en a pas. Tu viens de créer un seul dossier, au nom affreux. Repars du début." },
        { t: "mkdir album-{homme pigeon reste}", non: "Entre les accolades, il faut des virgules, et surtout pas d'espace." }
      ],
      indices: [
        "Pour <em>fabriquer</em> des noms, ce ne sont ni l'étoile ni les crochets.",
        "Des accolades, et des virgules entre les variantes.",
        "Le début commun, puis collées, les accolades avec les trois mots."
      ],
      reussite: "Trois albums. « Un banc, des pigeons, dit Mme Louche. Drôlement confortable, leur train. Nous, on n'a même pas de pigeon. » Malle regarde son chapeau, et se tait.",
      trouve: "<code>{a,b,c}</code> fabrique des noms. Les jokers, eux, cherchent ceux qui existent."
    },
    {
      type: "taper",
      recit: "Il y a des essais partout, en <code>.tmp</code>. Des pouces, surtout. On va les jeter. Mais une espace de trop, et tout y passe. Aube a mis trente et un ans à voir ces gens de près.",
      demande: "Supprime tous les fichiers <strong>.tmp</strong>, et rien d'autre.",
      solution: ["rm *.tmp"],
      but: { voir: "ls ~/photos", donne: "album-homme\nalbum-pigeon\nalbum-reste\nbanc-1.jpg\nbanc-2.jpg\nhomme-1.jpg\nhomme-2.jpg\nhomme-3.jpg\nhomme-final.jpg\npigeon-1.jpg\npigeon-2.jpg\nplaque-A.jpg\ntison-1.jpg" },
      aussi: [["ls *.tmp", "rm *.tmp"], ["rm essai-*.tmp"], ["rm essai*"]],
      faux: [
        { t: "rm * .tmp", non: "Une espace. Une seule petite espace. L'étoile a tout pris, et Aube a poussé un cri. Repars du début. Et la prochaine fois, un <code>ls</code> d'abord." },
        { t: "rm .tmp", non: "Aucun fichier ne s'appelle « .tmp » tout court. Il manque ce qui vient avant." }
      ],
      indices: [
        "Essaie d'abord avec <code>ls</code> à la place de <code>rm</code> : tu verras ce qui partirait.",
        "N'importe quoi, puis <code>.tmp</code>.",
        "L'étoile et le point se touchent."
      ],
      reussite: "Plus de pouces. Aube recompte ses photos, une par une, à mi-voix. Elles y sont toutes. Elle te regarde comme on regarde quelqu'un qui a rattrapé un vase.",
      trouve: "Avant <code>rm *</code>, toujours <code>ls *</code>."
    },
    {
      type: "taper",
      recit: "Le jour ne se lève pas, il ne se lève jamais, mais il est sept heures. On finit le classement avant le café. L'homme d'un côté. Les pigeons de l'autre. Le reste attendra.",
      demande: "Déplace les photos d'<strong>homme</strong> dans <strong>album-homme</strong>, et celles de <strong>pigeon</strong> dans <strong>album-pigeon</strong>.",
      solution: ["mv homme-* album-homme", "mv pigeon-* album-pigeon"],
      but: { voir: "ls ~/photos ~/photos/album-homme ~/photos/album-pigeon", donne: "/home/chef/photos:\nalbum-homme\nalbum-pigeon\nalbum-reste\nbanc-1.jpg\nbanc-2.jpg\nplaque-A.jpg\ntison-1.jpg\n\n/home/chef/photos/album-homme:\nhomme-1.jpg\nhomme-2.jpg\nhomme-3.jpg\nhomme-final.jpg\n\n/home/chef/photos/album-pigeon:\npigeon-1.jpg\npigeon-2.jpg" },
      aussi: [["mv homme*.jpg album-homme/", "mv pigeon*.jpg album-pigeon/"], ["mv homme* album-homme", "mv pigeon-[12].jpg album-pigeon"]],
      faux: [
        { t: "mv *homme* album-homme", non: "L'album contient aussi le mot « homme » : l'étoile a voulu ranger le dossier dans lui-même. Les photos y sont, mais Bash n'est pas content. Vise plus juste, avec un seul joker." },
        { t: "mv homme-? album-homme", non: "Après le tiret, il y a plus d'un signe : un chiffre, un point, jpg…" }
      ],
      indices: [
        "Deux familles, deux ordres.",
        "Un joker derrière le début du nom, et l'album en dernier.",
        "Attention à ne pas attraper l'album avec les photos : le tiret t'aidera."
      ],
      reussite: "Il ne reste que deux bancs, Tison qui fait un clin d'œil, et une dernière image, <code>plaque-A.jpg</code>. Une plaque bleue, derrière la foule. Avec des lettres blanches."
    }
  ],
  fin: "On agrandit. On agrandit encore. Il manque le début, mais tout le monde lit la fin : …VAILLES. « Naturellement, dit M. Ponce. C'est sa destination. C'est écrit dessus, comme sur tous les trains. » Personne n'a jamais vu de train. Alors on hoche la tête.",
  acquis: "Désigner des fichiers par leur forme : <code>*</code>, <code>?</code>, <code>[ ]</code>, et fabriquer des noms avec <code>{ }</code>.",
  suite: "Tison, lui, regarde toujours l'homme. « Il y a un truc qui ne va pas avec ses jambes », dit-il. Quoi ? « Je ne sais pas. Il court. Mais il court <em>bizarre</em>. » Demain, on mettra un témoin à chaque vitre, avec une montre."
};
