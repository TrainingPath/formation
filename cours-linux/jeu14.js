/* Leçon 14 — « Un train peut en cacher un autre », épisode 14 : awk, $1, une condition, une somme, une moyenne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un train peut en cacher un autre",
  titre: "Cent douze à l'heure",
  decor: "train-mesures",
  decorFin: "train-cadran",
  avant: "La ligne ferme le 26 juin. Un pont, que l'on entend passer chaque nuit à 2 h 20, sera démonté.",
  debut: "Vendredi, quatre heures du matin. On a tendu deux fils devant les vitres, à douze mètres l'un de l'autre. Quand la dame au chapeau coupe le premier, on lance la montre. Le second, on l'arrête. Dix personnes ont mesuré. Neuf ont été sérieuses.",
  but: "Trouver à quelle vitesse va ce train.",
  monde: { machine: "vagabonde", heure: "2028-06-09 04:00",
    fichiers: { "~/mesures": ["ponce 41 couloir", "solange 43 couloir", "malle 42 consigne", "louche 39 buffet", "mariee 45 couloir", "aube 42 quai", "tison 112 quai", "manuel 42 placard", "notaire 40 couloir", "boulanger 44 buffet"], "/proc/vitesse": { t: "42", a: "root:root", mode: "444" } } },
  etapes: [
    {
      type: "taper",
      recit: "Dans le fichier <code>mesures</code>, trois colonnes : le nom, la vitesse en kilomètres à l'heure, et l'endroit. M. Ponce veut d'abord entendre les chiffres. Rien que les chiffres. Il a fermé les yeux de plaisir.",
      demande: "Affiche seulement la <strong>deuxième</strong> colonne de <strong>mesures</strong>, avec <code>awk</code>.",
      solution: ["awk '{print $2}' mesures"],
      but: { affiche: "41\n43\n42\n39\n45\n42\n112\n42\n40\n44" },
      exige: { motif: "awk", non: "C'est la bonne colonne, avec un autre outil. Celui d'aujourd'hui saura aussi calculer : autant faire connaissance." },
      faux: [
        { t: "awk '{print 2}' mesures", non: "Dix fois le chiffre 2. Sans le dollar, c'est un nombre ordinaire. Avec, c'est la colonne." },
        { t: "awk \"{print $2}\" mesures", non: "Avec des guillemets, Bash a mangé le <code>$2</code> avant <code>awk</code> : il a tout affiché. Il faut des apostrophes." }
      ],
      indices: [
        "Un petit programme, entre apostrophes, avec des accolades dedans.",
        "Dedans : « affiche », en anglais, puis la colonne, qui commence par un dollar.",
        "L'ordre, le programme, puis le fichier."
      ],
      reussite: "Quarante et un. Quarante-trois. Quarante-deux. M. Ponce sourit. Trente-neuf. Quarante-cinq. Cent douze. M. Ponce ouvre les yeux.",
      trouve: "<code>awk '{print $2}'</code> : la deuxième colonne de chaque ligne."
    },
    {
      type: "taper",
      recit: "Quelqu'un a donc vu passer le train à cent douze à l'heure. Personne ne dit rien. Tout le monde regarde le plafond, sauf une personne, qui regarde ses pieds.",
      demande: "Affiche les lignes dont la deuxième colonne <strong>dépasse 100</strong>.",
      solution: ["awk '$2 > 100' mesures"],
      but: { affiche: "tison 112 quai" },
      aussi: [["awk '$2 > 100 {print $0}' mesures"], ["awk '$2 > 100 {print}' mesures"]],
      exige: { motif: "awk.*>|awk.*<", non: "Tu l'avais reconnu, d'accord. Mais trouve-le par sa vitesse, avec une condition." },
      faux: [
        { t: "awk '{print $2 > 100}' mesures", non: "Dans <code>print</code>, ce chevron écrit dans un fichier. Il y a maintenant un fichier qui s'appelle « 100 ». La condition va dehors, devant les accolades." },
        { t: "awk '$2 < 100' mesures", non: "Ceux-là sont les sérieux. C'est l'autre que l'on cherche." }
      ],
      indices: [
        "Une condition, toute seule, suffit : la ligne s'affiche si elle est vraie.",
        "La colonne 2, plus grande que cent.",
        "Pas d'accolades. Seulement la condition, entre apostrophes."
      ],
      reussite: "Tison. « J'étais ému », dit-il. Il avait lancé la montre au premier fil, et l'avait arrêtée tout de suite, pour être sûr de ne pas oublier.",
      trouve: "<code>awk 'condition'</code> n'affiche que les lignes où elle est vraie."
    },
    {
      type: "taper",
      recit: "« Bon, dit M. Ponce. Faisons la somme. » Il n'a pas calculé depuis trente et un ans. Ses mains tremblent. On décide de laisser faire la machine, et de le laisser tenir le papier.",
      demande: "Additionne la deuxième colonne des mesures <strong>inférieures à 100</strong>, et affiche le total à la fin.",
      solution: ["awk '$2 < 100 {somme += $2} END {print somme}' mesures"],
      but: { affiche: "378" },
      aussi: [["awk '$2 < 100 { s += $2 } END { print s }' mesures"], ["grep -v tison mesures | awk '{s += $2} END {print s}'"]],
      faux: [
        { t: "awk '{somme += $2} END {print somme}' mesures", non: "490. Les cent douze de Tison sont dedans. Mets la condition devant les accolades." },
        { t: "awk '$2 < 100 {somme += $2} {print somme}' mesures", non: "Il affiche le total à chaque ligne, comme un enfant dans les escaliers. Il existe un bloc qui ne se joue qu'une fois, à la fin." }
      ],
      indices: [
        "À chaque ligne sérieuse, on ajoute la colonne 2 dans une boîte.",
        "La boîte, puis <code>+=</code>, puis la colonne. Et à la toute fin, on l'affiche.",
        "La condition, un bloc qui ajoute, puis <code>END</code> et un bloc qui affiche."
      ],
      reussite: "Trois cent soixante-dix-huit. M. Ponce l'écrit, le souligne, et demande s'il peut garder la feuille. Tison propose de recommencer les mesures. On lui dit que non.",
      trouve: "<code>END { … }</code> se joue une seule fois, quand tout est lu."
    },
    {
      type: "taper",
      recit: "Il ne reste qu'à partager. Pas à la main : la machine sait compter les lignes en même temps qu'elle additionne. Aube est venue sans ses lampes. C'est la première fois qu'on la voit sans ses lampes.",
      demande: "Calcule la <strong>moyenne</strong> de la deuxième colonne, sans la mesure de Tison.",
      solution: ["awk '$2 < 100 {somme += $2; n++} END {print somme / n}' mesures"],
      but: { affiche: "42" },
      aussi: [["awk '$1 != \"tison\" {s += $2; n++} END {print s / n}' mesures"], ["grep -v tison mesures | awk '{s += $2} END {print s / NR}'"]],
      exige: { motif: "awk.*/ *\\w", non: "Le nombre est bon. Mais c'est à <code>awk</code> de faire la division." },
      faux: [
        { t: "awk '$2 < 100 {somme += $2} END {print somme / NR}' mesures", non: "37,8 : tu as divisé par dix. NR compte toutes les lignes, même celle de Tison. Compte toi-même, dans une autre boîte." },
        { t: "awk '{somme += $2; n++} END {print somme / n}' mesures", non: "Quarante-neuf. À lui tout seul, Tison nous a fait gagner sept kilomètres à l'heure." }
      ],
      indices: [
        "C'est ta somme, avec une seconde boîte qui compte.",
        "Ajouter un à la boîte s'écrit avec deux plus.",
        "Dans le même bloc, séparés par un point-virgule. À la fin, l'une divisée par l'autre."
      ],
      reussite: "Quarante-deux. Tout rond. Un grand calme se fait dans le couloir. Parce que quarante-deux, tout le monde connaît. C'est écrit en bas, sur le cadran, depuis toujours."
    }
  ],
  fin: "On descend tous à l'échelle. L'aiguille est sur 42. Il est cinq heures du matin, le train est passé depuis longtemps, et l'aiguille est sur 42. « Alors ce n'est pas la soupe », dit Mme Louche, très bas. Aube pose la main sur le cuivre. Il est tiède, et il tremble.",
  acquis: "Faire calculer une colonne : <code>$2</code>, une condition, <code>+=</code>, <code>n++</code>, et <code>END</code> pour la moyenne.",
  suite: "M. Composteur n'est pas descendu. Il est resté là-haut, tout seul, et quand tu remontes, il ferme un registre d'un coup sec. « Vous feriez mieux de compter vos voyageurs », dit-il. Pourquoi ? « Je ne sais pas. Moi, je m'inquiéterais de savoir qui est qui. »"
};
