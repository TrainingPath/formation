/* Leçon 15 — « Un train peut en cacher un autre », épisode 15 : /etc/passwd, id, useradd -m, groupadd, usermod -aG.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Qui est qui",
  decor: "train-registre",
  decorFin: "train-pains",
  avant: "Le train va à quarante-deux à l'heure. Le cadran de la cave aussi, même quand le train n'est plus là.",
  debut: "Vendredi soir. M. Composteur a raison sur un point : tu ne connais pas tout le monde. Tu as quarante-sept visages, et cinq ou six noms. La machine, elle, tient une liste. Un compte par ligne, avec un numéro. Tison veut savoir s'il est dessus. Il a peur de la réponse.",
  but: "Savoir qui est inscrit, et inscrire qui manque.",
  monde: { machine: "vagabonde", heure: "2028-06-09 22:30", comptes: { solange: 1001, louche: 1002, malle: 1003, ponce: 1004, composteur: 1005, vagabonde: 307 }, noms: { chef: "chef de train", vagabonde: "traction", solange: "voyageuse", louche: "buffet", malle: "bagages", ponce: "voyageur", composteur: "controle" }, groupes: { bagages: [1100, "malle"] } },
  etapes: [
    {
      type: "taper",
      recit: "La liste des comptes est un simple fichier, dans les réglages. Tout le monde peut la lire. Tison récite l'alphabet, à voix basse, pour savoir jusqu'où descendre.",
      demande: "Affiche la liste des comptes du système.",
      solution: ["cat /etc/passwd"],
      but: { vu: ["chef:x:1000:1000:chef de train:", "vagabonde:x:307:307:traction:"] },
      aussi: [["cd /etc", "cat passwd"]],
      faux: [
        { t: "cat /etc/shadow", non: "Non. Ce fichier-là garde les mots de passe, et il ne s'ouvre pas pour toi. C'est celui d'à côté." },
        { t: "cat /etc/group", non: "Ça, ce sont les groupes. Les gens sont dans un autre fichier, au même endroit." },
        { t: "cat passwd", non: "Il n'est pas dans ton dossier. C'est un réglage du système." }
      ],
      indices: [
        "Les réglages du système : la porte aux engrenages.",
        "Le fichier porte presque le nom de « mot de passe », en anglais. Il n'en contient aucun.",
        "Lire, puis <code>/etc/</code>, puis <code>passw</code> et une dernière lettre."
      ],
      reussite: "Tu cherches ta ligne : « chef de <em>train</em> ». « Une faute de frappe, dit Tison. On est dans une gare. » Lui, il n'y est pas. Il fait semblant de n'avoir rien remarqué.",
      trouve: "<code>/etc/passwd</code> : un compte par ligne. Sur la tienne, il est écrit « chef de train »."
    },
    {
      type: "taper",
      recit: "Une ligne t'arrête : <code>vagabonde</code>. C'est le nom de la machine. Et dans la colonne du métier : « traction ». Une machine qui a un métier. « C'est qui, celle-là ? » demande Mme Louche, un peu vexée.",
      demande: "Demande au système les numéros de <strong>vagabonde</strong> : le sien, et ceux de ses groupes.",
      solution: ["id vagabonde"],
      but: { affiche: "uid=307(vagabonde) gid=307(vagabonde) groups=307(vagabonde)" },
      faux: [
        { t: "id", non: "Ça, c'est toi : 1000. Ajoute le nom de l'autre." },
        { t: "whoami vagabonde", non: "Celui-là ne sait dire qu'une chose : qui tu es, toi." },
        { t: "groups vagabonde", non: "Ses groupes, d'accord. Mais son numéro à elle ?" }
      ],
      indices: [
        "Un ordre de deux lettres donne tous les numéros à la fois.",
        "C'est le début du mot « identité ».",
        "Ces deux lettres, une espace, et son nom."
      ],
      reussite: "307. En dessous de 1000, ce n'est pas un voyageur : c'est quelqu'un qui travaille ici. Depuis plus longtemps que tout le monde. « Je n'ai jamais servi de soupe à une Vagabonde », dit Mme Louche.",
      trouve: "<code>id nom</code>. Un numéro sous 1000, c'est le système, ou un service. <code>vagabonde</code> a le 307."
    },
    {
      type: "taper",
      recit: "Aube a lu par-dessus ton épaule, jusqu'en bas. Puis une seconde fois. Elle n'y est pas. Lucien est sorti une minute après sa naissance : personne ne l'a jamais inscrite. « Ce n'est pas grave », dit-elle. C'est grave.",
      demande: "Crée le compte <strong>aube</strong>, avec son dossier personnel. Il faut être root : emprunte ses pouvoirs avec <code>sudo</code>.",
      solution: ["sudo useradd -m aube"],
      but: { voir: "id aube; ls -d /home/aube", donne: "uid=1006(aube) gid=1006(aube) groups=1006(aube)\n/home/aube" },
      aussi: [["sudo adduser aube"]],
      faux: [
        { t: "useradd -m aube", non: "Créer quelqu'un, cela ne se fait pas tout seul dans son coin. Il faut les pouvoirs de root, juste le temps d'un ordre." },
        { t: "sudo useradd aube", non: "Elle est inscrite. Mais sans dossier : elle existe, et n'habite nulle part. C'était déjà un peu le cas. Repars du début, et ajoute l'option." }
      ],
      indices: [
        "L'ordre veut dire « ajouter un utilisateur », en anglais, collé.",
        "Une option lui crée une maison : la première lettre de « maison », ou presque.",
        "<code>sudo</code>, l'ordre, <code>-m</code>, puis son nom."
      ],
      reussite: "Numéro 1006. Un nom, un numéro, une adresse. Aube lit sa ligne à voix haute, une fois. Solange cherche un mouchoir dans toutes ses poches, et en trouve un d'enfant.",
      trouve: "<code>sudo useradd -m nom</code> : un compte, et son dossier."
    },
    {
      type: "taper",
      recit: "Il faut une équipe pour la nuit. M. Composteur vient de proposer ses services, et Tison a eu un frisson. Ce sera Aube, et Malle. Mais Malle est déjà du groupe <code>bagages</code>, et il y tient plus qu'à son chapeau.",
      demande: "Crée le groupe <strong>veilleurs</strong>. Mets-y <strong>aube</strong> et <strong>malle</strong>, sans rien leur retirer.",
      solution: ["sudo groupadd veilleurs", "sudo usermod -aG veilleurs aube", "sudo usermod -aG veilleurs malle"],
      but: { voir: "groups aube malle", donne: "aube : aube veilleurs\nmalle : malle bagages veilleurs" },
      faux: [
        { t: ["sudo groupadd veilleurs", "sudo usermod -G veilleurs malle"], non: "Malle est veilleur. Il n'est plus que cela : sans le <code>-a</code>, ses autres groupes ont disparu. Il a posé son gilet sur la chaise, plié. Repars du début, vite." },
        { t: "sudo usermod -aG veilleurs aube", non: "Le groupe n'existe pas encore. Crée-le d'abord." },
        { t: "groupadd veilleurs", non: "Un groupe, c'est aussi l'affaire de root." }
      ],
      indices: [
        "Trois ordres : créer le groupe, puis une fois pour chacun.",
        "Créer : « group » et « add », collés. Modifier quelqu'un : « user » et « mod ».",
        "Deux options collées : <code>a</code> pour ajouter, <code>G</code> pour les groupes. Puis le groupe, puis la personne."
      ],
      reussite: "Les veilleurs. Malle a gardé son gilet, et gagné un sifflet. Aube accroche une lampe de plus à sa ceinture. Tison est nommé veilleur d'honneur. Il demande ce que cela change. Rien."
    }
  ],
  fin: "3 h 07. Le train passe, le sac tombe dans le filet. Mme Louche déballe, compte, et recompte. D'habitude, il y a quarante-sept pains. Cette nuit, il y en a quarante-neuf. Le dernier est tout petit, et très cuit. Quelqu'un, dans ce train, vous a vus arriver.",
  acquis: "Lire la liste des comptes, et la tenir : <code>id</code>, <code>useradd -m</code>, <code>groupadd</code>, <code>usermod -aG</code>.",
  suite: "Tison mange le sien sans rien dire, ce qui n'arrive jamais. Vers cinq heures, on se couche. Et vers six heures, tout le monde se réveille en même temps, à cause d'un bruit. Clac. Puis clac. Puis clac, clac, clac. Toutes les portes."
};
