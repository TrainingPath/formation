/* Leçon 10 — « La Frontière du Vague », épisode 10 : enum, ce qui n'est pas effacé, as const.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le tampon numéro 3",
  decor: "guichet-tampon",
  avant: "Au registre, une ligne vieille de dix ans ne rentre dans aucune case. Et sur le quai, une caisse porte un tampon inconnu.",
  debut: "Sur la caisse, à l'encre, un simple chiffre : 3. « Nous avons Passe, Attend et Refuse, dit Agrafe. Trois tampons. Il n'y a pas de numéro 3. » Elle veut comparer avec le sien, qu'elle croyait perdu. Il est là, sur le comptoir, bien en évidence.",
  but: "Découvre d'où vient ce 3, et fais des tampons qu'on puisse lire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La machine à tampons date du roi d'avant. On lui a donné trois noms. Personne n'a jamais regardé ce qu'elle imprime vraiment.",
      demande: "Qu'affiche ce programme ?",
      montre: ["enum Tampon {", "  Passe,", "  Attend,", "  Refuse", "}", "console.log(Tampon.Passe);", "console.log(Tampon.Refuse);"],
      reponses: ["0\n2"],
      faux: [
        { t: "1\n3", non: "Il compte, oui. Mais à partir de combien ?" },
        { t: "Passe\nRefuse", non: "Ce serait lisible ! Mais sans valeur écrite, un <code>enum</code> range des numéros." },
        { t: "0\n1", non: "Il y a <code>Attend</code> entre les deux." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Quand on ne donne pas de valeurs, l'<code>enum</code> en donne lui-même.",
        "Ce sont des numéros, dans l'ordre.",
        "Comme les cases d'une liste, on commence par zéro."
      ],
      reussite: "Zéro, un, deux. Donc le 3 serait un quatrième tampon. Quelqu'un en a compté un de plus que nous.",
      trouve: "Un <code>enum</code> sans valeurs compte à partir de zéro."
    },
    {
      type: "toucher",
      recit: "« Mais comment peut-on encore lire quelque chose ? dit Tison. Les papiers s'effacent à la douane. » Pas tous. Il y en a un, un seul, dont l'encre traverse.",
      demande: "Laquelle de ces lignes laisse une trace dans le JavaScript, de l'autre côté ?",
      choix: [
        { t: "<code>type Etat = \"passe\" | \"refuse\";</code>", non: "Un type : effacé jusqu'à la dernière lettre." },
        { t: "<code>interface Caisse { poids: number }</code>", non: "Une forme d'objet, c'est du papier. Effacée." },
        { t: "<code>enum Tampon { Passe, Refuse }</code>", oui: true },
        { t: "le <code>: number</code> de <code>let poids: number = 3;</code>", non: "Une annotation : effacée. Seule la variable passe." }
      ],
      indices: [
        "Les types, les interfaces, les annotations : tout cela n'est que du papier.",
        "Une de ces lignes fabrique un vrai objet, qu'on peut interroger pendant le programme.",
        "C'est elle que tu viens d'afficher, à l'étape d'avant."
      ],
      reussite: "L'encre du tampon traverse. Elle est restée sur la caisse dix ans. « Donc il a voulu qu'on la lise », dit Tison.",
      trouve: "L'<code>enum</code> n'est pas effacé : il devient un vrai objet."
    },
    {
      type: "toucher", code: true,
      recit: "Agrafe préfère des mots à des numéros. Mais dans un objet ordinaire, un mot peut changer : TypeScript ne retient donc que « un texte ». Il existe une façon de figer tout ça.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "function poser(mot: \"passe\" | \"refuse\") { console.log(mot); }", non: "Deux mots permis, pas un de plus." },
        { t: "const souple = { mot: \"passe\" };", non: "Un objet tout simple. Rien à lui reprocher, pour l'instant." },
        { t: "const fige = { mot: \"passe\" } as const;", non: "Figé : TypeScript retient le mot exact." },
        { t: "poser(fige.mot);", non: "Ce mot ne peut plus changer : c'est « passe » pour toujours." },
        { t: "poser(souple.mot);", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Deux objets presque pareils : cherche ce que l'un a de plus.",
        "Dans un objet qu'on peut modifier, TypeScript élargit le type des cases.",
        "Pour lui, la case de l'objet souple contient « un texte », n'importe lequel."
      ],
      reussite: "« Il pourrait devenir <code>\"pizza\"</code> entre-temps », explique Agrafe. L'autre, figé, passe sans un pli.",
      trouve: "<code>as const</code> fige tout, et retient les mots exacts."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une boîte à tampons neuve : on veut pouvoir écrire <code>TAMPONS.Passe</code>, lire un vrai mot sur la caisse, et que rien n'y change jamais.",
      demande: "Déclare <code>TAMPONS</code>, un objet figé : <code>Passe</code> y vaut \"passe\", et <code>Refuse</code> y vaut \"refuse\".",
      reponses: ["const TAMPONS = {\n  Passe: \"passe\",\n  Refuse: \"refuse\"\n} as const;"],
      faux: [
        { t: "const TAMPONS = {\n  Passe: \"passe\",\n  Refuse: \"refuse\"\n};", non: "La boîte est belle, mais ouverte : on pourrait y changer les mots. Il manque deux mots à la fin." },
        { t: "enum TAMPONS {\n  Passe = \"passe\",\n  Refuse = \"refuse\"\n}", non: "Lisible, cette fois. Mais un <code>enum</code> refuserait le mot tout simple, \"refuse\", écrit à la main sur une caisse." },
        { t: "const TAMPONS as const = {\n  Passe: \"passe\",\n  Refuse: \"refuse\"\n};", non: "On fige ce qu'on a construit : les deux mots viennent tout à la fin." },
        { t: "const TAMPONS = [\"passe\", \"refuse\"] as const;", non: "Une liste. On veut des noms : <code>TAMPONS.Passe</code>." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "passe, refuse", dans: ["@", "type Tampon = typeof TAMPONS[keyof typeof TAMPONS];", "const a: Tampon = TAMPONS.Passe;", "const b: Tampon = \"refuse\";", "console.log(a + \", \" + b);", "// @ts-expect-error", "const c: Tampon = \"pizza\";"] },
      indices: [
        "Un objet ordinaire, avec deux cases.",
        "Puis, après l'accolade fermante, deux mots anglais.",
        "Ils veulent dire à peu près « comme une constante »."
      ],
      reussite: "Des mots, enfin. Agrafe tamponne le mur, pour le plaisir de lire."
    }
  ],
  fin: "La caisse au numéro 3 s'ouvre toute seule. Dedans, rien qu'un carnet. À l'encre mauve, une liste : chaise, lampe, balance, boîte, planche, nid, chaise, poêle, théière. Et, tout frais, encore humide : tampon. Agrafe lâche son tampon comme s'il brûlait.",
  acquis: "Tu sais ce qu'un <code>enum</code> coûte, et comment figer des mots.",
  suite: "« Montrez-vous », dit-elle à voix haute. Rien. Au mur, là où il n'y avait qu'un clou, il y a maintenant un grand miroir. Elle s'y voit tout entière, bec et griffes. Elle recule. « Ah non. Pas ça. »"
};
