/* Leçon 8 — « La Frontière du Vague », épisode 8 : type ou interface, la fusion, extends.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Deux moitiés de chimère",
  decor: "guichet-poele",
  avant: "La chaise mauve n'est inscrite nulle part, et elle vient de disparaître. Dehors, on frappe des deux côtés de la porte à la fois.",
  debut: "C'est une chimère : tête de lion devant, queue de serpent derrière. On l'a inscrite lundi par l'avant, et mardi par l'arrière. Deux fiches au même nom. « On me refuse partout pour doublon », disent ses deux bouts. Il gèle. Heureusement, il y a un poêle.",
  but: "Donne une seule fiche à la chimère, sans perdre aucune de ses moitiés.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il existe deux sortes de fiches. La première ne supporte pas les doublons. La seconde, quand elle en voit un, recolle les morceaux sans poser de question.",
      demande: "Quelle écriture donne une seule fiche complète ?",
      montre: ["@", "const elle: Chimere = { avant: \"lion\", arriere: \"serpent\" };", "console.log(elle.avant + \" et \" + elle.arriere);"],
      choix: [
        { t: "type Chimere = { avant: string }; type Chimere = { arriere: string };", non: "Avec <code>type</code>, deux fiches au même nom : doublon, refusé. C'est toute l'histoire de sa vie." },
        { t: "interface Chimere { avant: string } interface Chimere { arriere: string }", oui: true },
        { t: "interface Chimere = { avant: string; arriere: string }", non: "Après le nom d'une <code>interface</code>, l'accolade vient tout de suite, sans signe égal." },
        { t: "type Chimere { avant: string; arriere: string }", non: "Avec <code>type</code>, il faut un signe égal après le nom." }
      ],
      preuve: { lang: "typescript", sortie: "lion et serpent" },
      indices: [
        "L'une des deux sortes de fiches prend un signe égal, l'autre non.",
        "Celle qui recolle les doublons est la même qui n'a pas de signe égal.",
        "Son nom veut dire à peu près « surface de contact »."
      ],
      reussite: "Les deux fiches se cherchent, se trouvent, et n'en font plus qu'une. La tête regarde la queue. « On est officielles », disent-elles.",
      trouve: "Deux <code>interface</code> au même nom fusionnent. Deux <code>type</code>, jamais."
    },
    {
      type: "toucher", code: true,
      recit: "« Donc, à partir d'aujourd'hui, on veut les deux moitiés, dit Agrafe. À chaque fois. » Le poêle ronfle. Tison remarque qu'il n'y a pas de bois dedans.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "interface Chimere { avant: string }", non: "La fiche du lundi." },
        { t: "interface Chimere { arriere: string }", non: "La fiche du mardi. Au même nom, elle s'ajoute à l'autre." },
        { t: "const lundi: Chimere = { avant: \"lion\" };", oui: true },
        { t: "const elle: Chimere = { avant: \"lion\", arriere: \"serpent\" };", non: "Les deux moitiés y sont." },
        { t: "console.log(elle.arriere);", non: "La queue figure sur la fiche, on peut la lire." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Les deux premières lignes ne forment plus qu'une fiche.",
        "Cette fiche a donc deux cases, obligatoires toutes les deux.",
        "Cherche la chimère à qui il manque un bout."
      ],
      reussite: "« Une demi-chimère, c'est un lion qui se vante », dit Agrafe. La queue applaudit.",
      trouve: "La fiche fusionnée exige toutes les cases."
    },
    {
      type: "toucher", code: true,
      recit: "Reste son matricule : un mot sur la fiche du lundi, un numéro sur celle du mardi. Il faudrait un nom pour dire « l'un ou l'autre ». Une seule des deux sortes de fiches sait faire ça.",
      demande: "Quelle ligne donne un nom à « texte ou nombre » ?",
      montre: ["@", "const lundi: Matricule = \"CH-1\";", "const mardi: Matricule = 1;", "console.log(lundi + \", \" + mardi);"],
      choix: [
        { t: "interface Matricule = string | number;", non: "Une <code>interface</code> ne décrit que la forme d'un objet. Pas un « ou »." },
        { t: "interface Matricule { string | number }", non: "Entre ses accolades, une <code>interface</code> veut des cases, avec un nom." },
        { t: "const Matricule = string | number;", non: "Ça, c'est une valeur. On cherche un type." },
        { t: "type Matricule = string | number;", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "CH-1, 1" },
      indices: [
        "On ne décrit pas un objet, ici.",
        "Une des deux sortes de fiches peut nommer n'importe quel type.",
        "C'est celle qui prend un signe égal."
      ],
      reussite: "Maître Flou passe déposer un acte. Il tamponne le comptoir, à côté du papier. « Vous avez bonne mine, capitaine », dit-il au poêle.",
      trouve: "<code>type</code> nomme tout. <code>interface</code>, seulement une forme d'objet."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier formulaire, le plus beau. Une chimère, c'est un lion à qui il est arrivé quelque chose. Inutile de tout recopier : on part du lion, et on ajoute.",
      demande: "Écris l'interface <code>Chimere</code> : elle étend <code>Lion</code>, et ajoute une <code>queue</code> (string).",
      montre: ["interface Lion { criniere: boolean; cri: string }"],
      reponses: ["interface Chimere extends Lion {\n  queue: string;\n}"],
      faux: [
        { t: "interface Chimere {\n  queue: string;\n}", non: "Où est passé le lion ? Il ne reste qu'une queue." },
        { t: "interface Chimere extends Lion = {\n  queue: string;\n}", non: "Une <code>interface</code> n'a pas de signe égal." },
        { t: "type Chimere = Lion & { queue: string };", marche: true, non: "Ça marche aussi ! Mais on te demande une <code>interface</code>, avec le mot qui veut dire « étend »." },
        { t: "interface Chimere extends Lion {\n  criniere: boolean;\n  cri: string;\n  queue: string;\n}", marche: true, non: "Tu as recopié le lion en entier. Il vient déjà avec, gratuitement : n'écris que la queue." },
        { t: "interface Chimere : Lion {\n  queue: string;\n}", non: "Ça, c'est l'accent d'un autre langage. Ici, « étend » s'écrit en toutes lettres." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Raaah, dit la tête. Ssss, dit le serpent.", dans: ["interface Lion { criniere: boolean; cri: string }", "@", "const elle: Chimere = { criniere: true, cri: \"Raaah\", queue: \"serpent\" };", "console.log(elle.cri + \", dit la tête. Ssss, dit le \" + elle.queue + \".\");", "// @ts-expect-error", "const bout: Chimere = { queue: \"serpent\" };"] },
      indices: [
        "Le mot-clé, le nom, un deuxième mot-clé, puis le lion.",
        "« Étend », en anglais, à la troisième personne.",
        "Entre les accolades, une seule case : la nouvelle."
      ],
      reussite: "La chimère signe des deux bouts, en même temps. Les deux signatures se rejoignent au milieu."
    }
  ],
  fin: "« Trois ans », dit la tête. « Que j'attendais ça », finit la queue. Elle file vers Valbraise. Sur le seuil, elle se retourne, c'est long, et baisse la voix. « De l'autre côté, on raconte que votre poste laisse passer n'importe quoi. »",
  acquis: "Tu sais choisir entre <code>type</code> et <code>interface</code>, et pourquoi.",
  suite: "Agrafe pâlit sous ses plumes. Son poste. N'importe quoi. Elle ouvre le registre des passages. À la première page, un voyageur est noté « passé ». Deux cases plus loin, « pas passé ». C'est le même. Le même soir. Et le poêle n'est plus là."
};
