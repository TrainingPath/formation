/* Leçon 1 — « La Frontière du Vague », épisode 1 : TypeScript dit non avant, les types s'effacent, la première annotation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le colis qui fait tic",
  decor: "guichet-chaise",
  debut: "Au bout du royaume, un pont. De ce côté-ci, Valbraise et ses lampes. De l'autre, le Vague : une brume où les choses oublient leur forme. C'est ta première nuit au poste de douane. « Vous êtes en retard », dit la capitaine Agrafe, une griffonne à lunettes. « Asseyez-vous. » Il n'y a pas de chaise. Ah, si.",
  but: "Passe ta première nuit au Dernier Pont sans rien laisser entrer de travers.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le Vague, on parle JavaScript, et personne n'y dit jamais non. Un colis vient d'en sortir. Tison, « dragon renifleur » d'après son badge, lit l'étiquette. Il y a une faute. Là-bas, personne n'a rien remarqué.",
      demande: "C'est du JavaScript, sans aucun contrôle. Qu'affiche ce programme ?",
      montre: ["const colis = { contenu: \"réveil\", poids: 3 };", "console.log(colis.poid);"],
      reponses: ["undefined"],
      faux: [
        { t: "3", non: "Compare bien les deux orthographes. Dans l'objet, le nom a un « s »." },
        { t: "null", non: "Personne n'a écrit <code>null</code>. JavaScript a un autre mot pour ce qui n'existe pas." },
        { t: "0", non: "Il n'invente pas de nombre. Il répond par un mot." },
        { t: "Erreur", non: "Ce serait trop beau. JavaScript ne se plaint pas, et c'est bien le problème." }
      ],
      preuve: { lang: "typescript", options: { noCheck: true } },
      indices: [
        "Compare le nom dans l'objet et le nom demandé.",
        "Quand une propriété n'existe pas, JavaScript ne proteste pas.",
        "Il répond par un mot anglais qui veut dire « pas défini »."
      ],
      reussite: "Un colis de <code>undefined</code> kilos. Dans le Vague, ça passe. C'est après, chez les gens, que ça explose.",
      trouve: "Une faute de frappe, et JavaScript ne dit rien."
    },
    {
      type: "toucher", code: true,
      recit: "« Ici, on parle TypeScript, dit Agrafe. Le même langage, plus quelqu'un qui relit. » Elle relit, justement, avant que quoi que ce soit bouge. Sa patte s'arrête sur une ligne, et l'agrafe au mur.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "const colis = { contenu: \"réveil\", poids: 3 };", non: "Un texte, un nombre. Tout est en ordre." },
        { t: "console.log(colis.contenu.toUpperCase());", non: "Mettre un texte en majuscules, c'est permis." },
        { t: "console.log(colis.poids + 1);", non: "Ajouter 1 à un nombre, rien à redire." },
        { t: "console.log(colis.poids.toUpperCase());", oui: true },
        { t: "console.log(colis.contenu);", non: "La propriété existe, et elle est bien orthographiée." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Demande-toi, pour chaque ligne, sur quoi on travaille : un texte ou un nombre ?",
        "Une des opérations ne vaut que pour les textes.",
        "Trois en majuscules, ça donne quoi ?"
      ],
      reussite: "« Ça n'existe pas sur un nombre. » Agrafe l'a su sans rien ouvrir, et sans rien lancer. Le colis, lui, fait tic.",
      trouve: "TypeScript relit avant. JavaScript découvre après."
    },
    {
      type: "toucher",
      recit: "La marchandise entre en Valbraise. Le papier, non : Agrafe le garde, clac, dans un classeur. « Dehors, personne ne sait le lire. Il n'a servi qu'à contrôler. »",
      demande: "Une fois passé la douane, que devient <code>let poids: number = 3;</code> ?",
      choix: [
        { t: "<code>let poids: number = 3;</code>", non: "Le navigateur ne comprendrait pas ce <code>: number</code>. C'est le papier, et le papier reste ici." },
        { t: "<code>let poids = 3;</code>", oui: true },
        { t: "<code>number poids = 3;</code>", non: "Ça, c'est l'accent d'un autre pays. De l'autre côté, on parle JavaScript." },
        { t: "Plus rien du tout.", non: "La marchandise passe ! Seul le papier reste au guichet." }
      ],
      indices: [
        "Ce qui sort, c'est du JavaScript ordinaire.",
        "Retire seulement ce qui parle du type.",
        "Tout ce qui va des deux-points au signe égal."
      ],
      reussite: "Le papier est effacé. Voilà pourquoi il faut tout voir ici : dehors, plus personne ne contrôle.",
      trouve: "Les types s'effacent : après la douane, plus personne ne vérifie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le colis suivant n'a aucun papier. « À vous », dit Agrafe en te tendant sa plume. « Le nom, deux-points, sa nature. Ensuite seulement, la valeur. Et sans rature. »",
      demande: "Avec <code>let</code>, déclare la variable <code>pattes</code>, annotée comme un nombre, qui vaut 4.",
      reponses: ["let pattes: number = 4;"],
      faux: [
        { t: "let pattes = 4;", marche: true, non: "La marchandise est là, mais le papier est vide. Écris aussi le type, après deux-points." },
        { t: "let pattes: string = 4;", non: "<code>string</code>, c'est du texte. Quatre, c'est un nombre." },
        { t: "number pattes = 4;", non: "En TypeScript, le nom vient d'abord, et le type après deux-points." },
        { t: "let pattes = 4: number;", non: "Le type se colle au nom, avant le signe égal." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Quelque chose à 4 pattes", dans: ["@", "console.log(\"Quelque chose à \" + pattes + \" pattes\");"] },
      indices: [
        "Le mot-clé, le nom, puis le type, puis la valeur.",
        "Le type des nombres s'écrit en anglais, sans majuscule.",
        "Deux-points avant le type, signe égal avant la valeur."
      ],
      reussite: "« Lisible », dit Agrafe. Tison te traduit à l'oreille : de sa part, c'est une médaille."
    }
  ],
  decorFin: "pont",
  fin: "Tu ouvres enfin le colis qui fait tic. Un réveil, sans aiguilles : dans le Vague, il a oublié l'heure. « Il en sort de plus en plus », dit Agrafe. Elle compte les planches du pont, comme chaque soir. Elle recompte. « Il en manque une. La brume avance. »",
  acquis: "Tu sais à quoi sert TypeScript, et tu sais annoter une variable.",
  suite: "Reste à signer le registre des arrivées. C'est déjà fait : ton nom, l'heure, tout y est. Ce n'est pas ton écriture. « Ici, dit Agrafe sans lever les yeux, il ne manque jamais rien. »"
};
