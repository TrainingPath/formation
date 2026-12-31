/* Leçon 17 — « Un train peut en cacher un autre », épisode 17 : sudo, chown, chgrp, à qui est un fichier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Personne à l'avant",
  decor: "train-tete",
  decorFin: "train-vide",
  avant: "M. Composteur fermait les portes la nuit. Il en reste une, tout au bout, et il a dit : « Pas celle-là. S'il vous plaît. »",
  debut: "Dimanche soir. Vous êtes quatre devant la petite porte grise : toi, Aube, Malle et son sifflet, et Tison, qui est venu « pour vous protéger » et se tient derrière. Dessus, une plaque : TÊTE. Dessous, à la craie, d'une écriture que tu connais : <em>frapper avant</em>.",
  but: "Ouvrir la dernière porte, et voir qui est derrière.",
  monde: { machine: "vagabonde", heure: "2028-06-11 23:10", comptes: { aube: 1001, malle: 1002 }, groupes: { veilleurs: [1100, "chef,aube,malle"] },
    fichiers: { "/gare/tete/": { ".": { mode: "700", a: "root:root" }, "levier": { t: "en avant", a: "root:root" }, "ordre": { t: ["Vagabonde,", "roule jusqu'a nouvel ordre.", "L."], a: "root:root", mode: "600", le: "1997-05-27 03:05" }, "chaussons": { t: "Deux. Tricotes. Tout petits. Une etiquette : pour Aube.", a: "root:root", mode: "600" } } } },
  etapes: [
    {
      type: "taper",
      recit: "On frappe. Rien. Le dossier <code>/gare/tete</code> appartient à root, et lui seul peut y entrer. Mais tu es le chef : tu as le droit d'emprunter ses pouvoirs. Une commande à la fois.",
      demande: "Liste <strong>/gare/tete</strong> avec les pouvoirs de root.",
      solution: ["sudo ls /gare/tete"],
      but: { noms: "chaussons levier ordre" },
      aussi: [["ls /gare/tete", "sudo !!"]],
      faux: [
        { t: "ls /gare/tete", non: "« Permission refusée. » Très bien. Tu sais quel mot mettre devant." },
        { t: "sudo cd /gare/tete", non: "<code>cd</code> n'est pas un programme : c'est Bash lui-même qui se déplace, et <code>sudo</code> ne peut pas le prêter à root. Demande plutôt la liste." }
      ],
      indices: [
        "Le même ordre que d'habitude, précédé d'un mot de quatre lettres.",
        "« Fais-le à la place du superutilisateur », en anglais, raccourci.",
        "Ce mot, une espace, puis la liste de ce dossier."
      ],
      reussite: "La porte s'ouvre. Une cabine minuscule, une chaise, une grande vitre toute noire. Un levier, un papier, et une paire de chaussons. Personne. Tison ressort de derrière tes jambes. « Je le savais. »",
      trouve: "<code>sudo ordre</code> : une seule commande, avec les pouvoirs de root."
    },
    {
      type: "taper",
      recit: "Le papier est punaisé au-dessus du levier. L'encre a bruni. Le levier est poussé à fond vers l'avant, et il vibre. La chaise, elle, est couverte de poussière. Personne ne s'y est assis depuis très longtemps.",
      demande: "Lis <strong>ordre</strong>, dans <strong>/gare/tete</strong>. Lui aussi est réservé à root.",
      solution: ["sudo cat /gare/tete/ordre"],
      but: { vu: "roule jusqu'a nouvel ordre." },
      faux: [
        { t: "cat /gare/tete/ordre", non: "Les pouvoirs n'ont servi qu'une fois. Il faut les redemander, à chaque ordre." },
        { t: "sudo cat ordre", non: "root a tous les droits, mais il ne devine pas. Donne-lui le chemin entier." }
      ],
      indices: [
        "Lire, mais avec les pouvoirs.",
        "Le chemin complet, depuis la racine.",
        "Le mot qui emprunte, le mot qui lit, puis le chemin."
      ],
      reussite: "« Vagabonde, roule jusqu'à nouvel ordre. L. » Aube relit trois fois. « Rouler quoi ? » Le levier dit : en avant. En avant vers où ? On regarde tous la grande vitre noire. Elle ne répond pas.",
      trouve: "Lucien a donné un ordre à Vagabonde. Il n'y en a jamais eu de nouveau."
    },
    {
      type: "taper",
      recit: "Les chaussons sont pendus au levier. Deux, tricotés, tout petits. Une étiquette : « pour Aube ». Il savait déjà son nom. Ils appartiennent à root, comme tout ce qui est ici. Ce n'est pas juste.",
      demande: "Donne <strong>chaussons</strong> à <strong>aube</strong> : qu'elle en soit la propriétaire.",
      solution: ["sudo chown aube /gare/tete/chaussons"],
      but: { voir: "sudo ls -l /gare/tete/chaussons | cut -d' ' -f3", donne: "aube" },
      aussi: [["sudo chown aube:aube /gare/tete/chaussons"]],
      faux: [
        { t: "chown aube /gare/tete/chaussons", non: "On ne donne pas ce qui n'est pas à soi. root, lui, peut." },
        { t: "sudo chmod aube /gare/tete/chaussons", non: "Celui-là change les droits. Changer le propriétaire, c'est un autre ordre, avec « own » dedans." },
        { t: "sudo chown chaussons aube", non: "D'abord à qui, ensuite quoi. Et avec le chemin entier." }
      ],
      indices: [
        "« Changer le propriétaire » : <code>ch</code>, puis <code>own</code>.",
        "D'abord le nouveau propriétaire, puis le fichier.",
        "Avec les pouvoirs de root, et le chemin complet."
      ],
      reussite: "Ils tiennent dans une main. Aube a trente et un ans, et de grosses bottes. « Ils sont exactement à ma taille », dit-elle. Malle siffle, très doucement. C'est sa façon.",
      trouve: "<code>sudo chown nom fichier</code> : changer le propriétaire."
    },
    {
      type: "taper",
      recit: "Il ne faut plus que cette porte reste fermée. Mais pas ouverte à tous non plus : les veilleurs, et eux seulement. Le dossier doit garder root pour propriétaire, et changer de groupe.",
      demande: "Que le groupe <strong>veilleurs</strong> possède <strong>/gare/tete</strong> et puisse y <strong>lire et entrer</strong>. Les autres, rien.",
      solution: ["sudo chgrp veilleurs /gare/tete", "sudo chmod 750 /gare/tete"],
      but: { voir: "ls -ld /gare/tete | cut -d' ' -f1,3,4", donne: "drwxr-x--- root veilleurs" },
      aussi: [["sudo chown :veilleurs /gare/tete", "sudo chmod g+rx /gare/tete"], ["sudo chown root:veilleurs /gare/tete", "sudo chmod 750 /gare/tete"], ["sudo chmod g+rx /gare/tete", "sudo chgrp veilleurs /gare/tete"]],
      faux: [
        { t: "sudo chmod 777 /gare/tete", non: "Tout le monde entre, touche au levier, et essaie les chaussons. Repars du début, et ferme aux autres." },
        { t: "sudo chown veilleurs /gare/tete", non: "« veilleurs » est un groupe, pas une personne. Il se change avec un autre ordre, ou avec deux points devant." }
      ],
      indices: [
        "Deux gestes : changer le groupe, puis changer les droits.",
        "« Changer le groupe » : <code>ch</code>, puis <code>grp</code>.",
        "Les droits : tout pour root, lire et entrer pour le groupe, rien pour les autres. 7, 5, 0."
      ],
      reussite: "Les veilleurs entrent. On s'assoit à tour de rôle devant la vitre noire. Au bout d'un moment, Malle murmure : « On dirait que le noir <em>avance</em>. » On le fait taire. Il a dû regarder trop longtemps."
    }
  ],
  fin: "3 h 07, vu d'ici, c'est autre chose. La vitre noire devient blanche, d'un coup. Des lumières arrivent, droit sur vous, s'écartent à la dernière seconde, et filent sur le côté. Tison a crié. Puis le noir revient. « C'est idiot, dit Aube. Un train, ça ne passe pas <em>devant</em> une gare. »",
  acquis: "Agir là où tu n'as pas les droits, sans rien ouvrir de trop : <code>sudo</code>, <code>chown</code>, <code>chgrp</code>.",
  suite: "Alors, qui est Vagabonde ? Qui obéit encore à un papier de trente et un ans ? Manuel entrouvre son placard. « Il y a un ordre qui montre tout ce qui tourne, en ce moment même. Tout. » Il hésite. « Il y en a un autre, qui sait y mettre fin. »"
};
