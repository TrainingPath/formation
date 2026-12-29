/* Leçon 3 — « La Frontière du Vague », épisode 3 : tableaux, tuples, readonly.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Douze œufs et un caillou",
  decor: "guichet-balance",
  avant: "Cette nuit, un marchand arrive au Dernier Pont avec une charrette d'œufs. Il en déclare douze. Tison en compte treize.",
  debut: "Pour départager tout le monde, il faudrait une balance. Il y en a une, au bout du comptoir. La porte s'ouvre alors sur un monsieur à perruque, une plume immense à la main : Maître Flou, le notaire du royaume. Il s'incline très bas devant la balance. « Capitaine », lui dit-il.",
  but: "Compte, range et pèse les œufs, sans te laisser distraire par le notaire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque œuf entre dans la boîte par sa couleur. « Des textes, rien que des textes », dit Agrafe en montrant les crochets. Tison, lui, tient absolument à ranger le treizième à sa façon.",
      demande: "Quelle ligne Agrafe va-t-elle agrafer au mur ?",
      choix: [
        { t: "const oeufs: string[] = [\"bleu\", \"roux\"];", non: "Une liste de textes, et deux textes dedans." },
        { t: "oeufs.push(\"doré\");", non: "<code>const</code> n'empêche pas d'ajouter un œuf : on change le contenu, pas la boîte." },
        { t: "oeufs.push(13);", oui: true },
        { t: "console.log(oeufs.length);", non: "Compter les œufs, c'est même le but." },
        { t: "console.log(oeufs[0].toUpperCase());", non: "Dans une liste de textes, chaque case est un texte. On peut le crier." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Les crochets vides disent : une liste. Le mot devant dit : de quoi.",
        "On peut ajouter, à condition que ce soit de la même nature.",
        "Cherche ce qui n'est pas entre guillemets."
      ],
      reussite: "« Treize n'est pas une couleur », dit Agrafe. Tison boude. Le treizième œuf est gris. Gris, c'est une couleur ?",
      trouve: "<code>string[]</code> : une liste, où chaque case est un texte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le marchand tapote la case 10 de sa boîte. « Là aussi, il y a un œuf. » Agrafe le croit : dans une liste de textes, toute case est un texte. Tu soulèves quand même le couvercle.",
      demande: "TypeScript n'a rien refusé. Qu'affiche vraiment ce programme ?",
      montre: ["const boite: string[] = [\"bleu\", \"roux\", \"doré\"];", "console.log(boite[1] + \", \" + boite[10]);"],
      reponses: ["roux, undefined"],
      faux: [
        { t: "bleu, undefined", non: "La case vide, oui. Mais les cases se comptent à partir de zéro." },
        { t: "roux, doré", non: "On demande la case 10, pas la dernière." },
        { t: "roux,", non: "Coller du vide à un texte, en JavaScript, ça laisse un mot. Lequel ?" }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "La première case porte le numéro 0.",
        "La boîte n'a que trois cases.",
        "Une case qui n'existe pas, JavaScript a un mot pour ça : tu l'as vu la première nuit."
      ],
      reussite: "Vide. Agrafe ôte ses lunettes, les essuie, les remet. « Je ne compte pas les cases, avoue-t-elle. C'est mon point faible. Ne le dites à personne. »",
      trouve: "TypeScript croit que toutes les cases existent. À nous de vérifier."
    },
    {
      type: "toucher", code: true,
      recit: "Sur la balance, maintenant. Chaque pesée tient en deux cases : la couleur d'abord, le poids ensuite. Hier, quelqu'un a inversé, et on a failli vendre un œuf de « roux grammes ».",
      demande: "Quel type garantit la place de chaque chose ?",
      montre: ["const pesee: @ = [\"roux\", 900];", "console.log(pesee[0].toUpperCase() + \" : \" + pesee[1] / 2);"],
      choix: [
        { t: "string[]", non: "Rien que des textes. Où mettrait-on le poids ?" },
        { t: "[number, string]", non: "Le poids d'abord, la couleur ensuite : c'est justement l'erreur d'hier." },
        { t: "[string]", non: "Une seule case. Il en faut deux." },
        { t: "[string, number]", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "ROUX : 450" },
      indices: [
        "Peu de cases, et chacune a sa nature.",
        "L'ordre des types suit l'ordre des valeurs.",
        "La première case est un texte, la seconde un nombre."
      ],
      reussite: "Un bleu, un roux, un doré. Le treizième fait plonger le plateau si fort que la balance dit « ouf ». Tison te regarde. Les balances ne disent pas « ouf ».",
      trouve: "Un tuple : peu de cases, chacune sa nature, toujours dans cet ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maître Flou s'est penché sur les tarifs, plume en avant. « Je corrige juste un petit chiffre… » Agrafe lui retire la plume. « On ne corrige pas les tarifs. Mettez-moi ça sous verre. »",
      demande: "Avec <code>const</code>, déclare la liste de nombres <code>tarifs</code>, qui contient 2, 5 et 9 et qu'on ne pourra plus modifier.",
      reponses: ["const tarifs: readonly number[] = [2, 5, 9];", "const tarifs: ReadonlyArray<number> = [2, 5, 9];", "const tarifs = [2, 5, 9] as const;"],
      faux: [
        { t: "const tarifs: number[] = [2, 5, 9];", non: "<code>const</code> protège la variable, pas son contenu. Un <code>push</code>, et le tarif change." },
        { t: "const tarifs = [2, 5, 9];", non: "La boîte est clouée au mur, mais elle est grande ouverte. Il faut un mot de plus dans le type." },
        { t: "let tarifs: readonly number[] = [2, 5, 9];", marche: true, non: "Le contenu est protégé, mais avec <code>let</code>, il pourrait accrocher un autre tarif à la place." },
        { t: "readonly const tarifs: number[] = [2, 5, 9];", non: "Le mot qui protège fait partie du type : il se place juste avant <code>number[]</code>." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Tarifs : 2, 5, 9", dans: ["@", "console.log(\"Tarifs : \" + tarifs.join(\", \"));", "function flou() {", "  // @ts-expect-error", "  tarifs.push(1);", "}"] },
      indices: [
        "Le nom, deux-points, le type de la liste, puis ses valeurs entre crochets.",
        "Un mot anglais qui veut dire « lecture seule ».",
        "Ce mot se met devant <code>number[]</code>."
      ],
      reussite: "Sous verre. Maître Flou salue le placard, lui souhaite une bonne nuit, et essaie de sortir par là."
    }
  ],
  fin: "Douze œufs, donc, et un caillou. Le marchand n'en veut pas : trop lourd, trop froid, zéro degré. Il l'abandonne sur le comptoir et s'en va, soulagé. Tison y colle l'oreille. Rien. Il va dire « dommage ». Et, de l'intérieur, trois petits coups.",
  acquis: "Tu sais typer une liste, une paire, et protéger un tarif.",
  suite: "Au matin, il pleut des lettres. Le facteur est sur le toit. Il refuse d'entrer tant qu'on dira que c'est un canard. « Je ne suis PAS un canard ! » crie-t-il. Il cancane en le disant."
};
