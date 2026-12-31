/* Leçon 5 — « La Frontière du Vague », épisode 5 : paramètres, valeur par défaut, reste, type d'une fonction.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le treuil obéit au mot près",
  decor: "pont-planche",
  avant: "Le Conseil réclame : « Trouvez la fuite. » Et Tison pend par la queue, au milieu du pont, au-dessus de la brume.",
  debut: "Tu cours. À l'endroit où la planche a cédé, il y en a une autre, juste sous lui. Tison se relève sans comprendre. Derrière, le Vague monte, épais comme du lait. Il faut lever le pont. Le treuil a cent ans, et il n'obéit qu'aux fonctions.",
  but: "Lève le pont avant que la brume ne touche le poste.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Le nom de la chaîne, puis la force ! » crie Agrafe dans le vent. « Rien de plus, rien de moins ! » Tu hurles tes ordres. Le treuil écoute. Il est pointilleux.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "function tirer(chaine: string, force: number): string { return chaine + \" \" + force; }", non: "Deux paramètres, chacun son type, et un texte à la sortie. C'est la notice du treuil." },
        { t: "console.log(tirer(\"gauche\", 40));", non: "Un nom, une force : la chaîne de gauche se tend." },
        { t: "console.log(tirer(\"droite\"));", oui: true },
        { t: "console.log(tirer(\"droite\", 5 * 8));", non: "Un calcul qui donne un nombre, c'est un nombre." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Compte ce que la fonction attend.",
        "Compte ce qu'on lui donne, ligne par ligne.",
        "À une des lignes, il manque la force."
      ],
      reussite: "« Attendu : deux. Reçu : un. » En JavaScript, la chaîne aurait tiré avec une force de <code>undefined</code>, et le pont serait parti de travers.",
      trouve: "TypeScript compte les arguments, et vérifie chacun."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison s'accroche à la manivelle. Si on ne lui dit rien, il donne un tour. Si on précise, il fait ce qu'on dit, en se plaignant.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function tourner(tours: number = 1): number {", "  return tours * 10;", "}", "console.log(tourner());", "console.log(tourner(3));"],
      reponses: ["10\n30"],
      faux: [
        { t: "NaN\n30", non: "C'est ce que donnerait <code>undefined * 10</code>. Mais ici, il y a une valeur par défaut." },
        { t: "0\n30", non: "Rien de précisé ne veut pas dire zéro. Regarde après le signe égal." },
        { t: "1\n3", non: "Tu as les tours. La fonction rend dix fois plus." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Sans argument, <code>tours</code> prend la valeur écrite dans la parenthèse.",
        "Avec un argument, elle est oubliée.",
        "Et la fonction multiplie par 10."
      ],
      reussite: "Dix degrés, puis trente. Le pont se décolle en grinçant. La brume prend ça comme une offense personnelle.",
      trouve: "Une valeur par défaut : on peut ne rien donner, et on a toujours un nombre."
    },
    {
      type: "toucher", code: true,
      recit: "Tout le monde accourt : Colvert, le marchand d'œufs, Cornélius et sa valise. À deux, à trois, à dix, le treuil additionne toutes les forces qu'on lui donne.",
      demande: "Quel paramètre accepte autant de forces qu'on veut ?",
      montre: ["function ensemble(@): number {", "  return forces.reduce((somme, f) => somme + f, 0);", "}", "console.log(ensemble(40, 25, 5));", "console.log(ensemble());"],
      choix: [
        { t: "forces: number", non: "Une seule force. Or trois arrivent d'un coup." },
        { t: "...forces: number[]", oui: true },
        { t: "forces: number[]", non: "Une liste déjà faite. Ici, les forces arrivent une par une, séparées par des virgules." },
        { t: "...forces: number", non: "Les trois points ramassent plusieurs valeurs : à l'intérieur, c'est forcément une liste." }
      ],
      preuve: { lang: "typescript", sortie: "70\n0" },
      indices: [
        "Trois petits points veulent dire : « et tout le reste ».",
        "Le reste est toujours rangé dans une liste.",
        "Trois points, le nom, et le type d'une liste de nombres."
      ],
      reussite: "Soixante-dix ! La valise compte pour zéro, mais elle encourage tout le monde.",
      trouve: "<code>...noms: type[]</code> ramasse tout le reste, dans une liste."
    },
    {
      type: "toucher", code: true,
      recit: "Le vent emporte les voix. Il faut des crieurs, qui annoncent l'angle à leur façon. Agrafe veut un modèle : « Un nombre entre, un texte sort. Et que je n'aie pas à le redire à chacun. »",
      demande: "Quel type décrit tous les crieurs ?",
      montre: ["type Crieur = @;", "const agrafe: Crieur = a => a + \" degrés !\";", "const colvert: Crieur = a => \"coin \" + a;", "console.log(agrafe(40) + \" \" + colvert(40));"],
      choix: [
        { t: "(angle: number) => string", oui: true },
        { t: "(angle: number): string", non: "Dans un type, ce qui sort se met après une flèche." },
        { t: "(angle: string) => number", non: "Tu as inversé : un texte entre, un nombre sort." },
        { t: "string", non: "Ça, c'est ce qu'ils crient. On veut décrire les crieurs eux-mêmes." }
      ],
      preuve: { lang: "typescript", sortie: "40 degrés ! coin 40" },
      indices: [
        "Une fonction est une valeur : elle a donc un type.",
        "Entre parenthèses, ce qui entre. Après la flèche, ce qui sort.",
        "Un nombre entre, un texte sort."
      ],
      reussite: "« Quarante degrés ! — Coin quarante ! » Et regarde : dans leurs fonctions, personne n'a eu besoin d'annoter <code>a</code>. Le modèle s'en charge.",
      trouve: "<code>(angle: number) => string</code> : un nombre entre, un texte sort."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La brume lèche la dernière planche. Le treuil réclame un ordre complet : l'angle, le nombre de coups, et ce qu'il doit rendre. « Écrivez ! » crie Agrafe. « Moi, je tiens la barrière ! »",
      demande: "Écris la fonction <code>lever</code> : un <code>angle</code> (number), des <code>coups</code> (number, 2 par défaut). Elle rend l'angle multiplié par les coups.",
      reponses: [
        "function lever(angle: number, coups: number = 2): number {\n  return angle * coups;\n}",
        "function lever(angle: number, coups: number = 2): number {\n  return coups * angle;\n}",
        "function lever(angle: number, coups = 2): number {\n  return angle * coups;\n}",
        "const lever = (angle: number, coups: number = 2): number => angle * coups;"
      ],
      faux: [
        { t: "function lever(angle: number, coups: number): number {\n  return angle * coups;\n}", non: "Sans précision, il faut deux coups : donne une valeur à <code>coups</code> dans la parenthèse." },
        { t: "function lever(angle, coups = 2): number {\n  return angle * coups;\n}", non: "Le premier paramètre n'a pas de papier. Rien ne permet de deviner sa nature." },
        { t: "function lever(angle: number, coups: number = 2): number {\n  angle * coups;\n}", non: "Le calcul est fait, puis oublié. Il manque le mot qui rend le résultat." },
        { t: "function lever(angle: number, coups: number = 2) {\n  return angle * coups;\n}", marche: true, non: "Ça lève ! Mais écris aussi le type de ce qui sort, juste après la parenthèse : le treuil aime les ordres complets." },
        { t: "function lever(angle: number, coups: number = 2): void {\n  return angle * coups;\n}", non: "<code>void</code> annonce qu'il ne sort rien d'utile. Or il sort un angle." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "60\n90", dans: ["@", "console.log(lever(30));", "console.log(lever(30, 3));", "// @ts-expect-error", "const rien = () => lever();", "// @ts-expect-error", "const texte = () => lever(\"haut\");"] },
      indices: [
        "Le mot-clé, le nom, deux paramètres annotés, puis le type de sortie.",
        "Le second paramètre reçoit sa valeur avec un signe égal, après son type.",
        "À l'intérieur, une seule ligne, qui commence par <code>return</code>."
      ],
      reussite: "Soixante. Quatre-vingt-dix. Le pont est debout. La brume cogne dessus de tout son poids, une fois, deux fois, et retombe."
    }
  ],
  fin: "Silence. Puis des rires, de fatigue. Tison retourne voir la planche qui l'a rattrapé. Il la touche : elle est tiède. Il regarde autour de lui, un peu gêné. « Merci », lui dit-il, à tout hasard.",
  acquis: "Tu sais écrire une fonction que personne ne peut mal appeler.",
  suite: "Au poste, le caillou a profité de la tempête : il s'est rapproché de la lampe. Agrafe sort deux formulaires, celui des œufs et celui des cailloux. Elle hésite. C'est bien la première fois."
};
