/* Leçon 20 — « La Frontière du Vague », épisode 20 : les types conditionnels, la distribution, infer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le panneau à deux flèches",
  decor: "pont-panneau",
  avant: "Quatre cents passants attendent sur un pont prévu pour trente. Un panneau vient de pousser au milieu, avec deux flèches.",
  debut: "« Deux files ! crie Agrafe. Ceux qui crachent du feu à gauche, loin des papiers ! Les autres à droite ! » Le panneau pivote tout seul devant chacun. Derrière, la brume a déjà mangé un tiers du pont, et elle a encore faim.",
  but: "Trie tout le monde avant que le pont ne cède.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Le panneau suit une règle, une seule : si… alors, sinon. Mais il ne regarde pas les gens. Il regarde leur type. C'est beaucoup plus rapide, et un peu vexant.",
      demande: "À quoi <code>A</code> est-il égal ? Écris-le.",
      montre: ["type File<T> = T extends string ? \"gauche\" : \"droite\";", "type A = File<\"Philibert\">;     // c'est-à-dire : …"],
      reponses: ["\"gauche\""],
      faux: [
        { t: "\"droite\"", non: "« Philibert » est un texte bien précis, mais c'est un texte. Il convient là où l'on attend un <code>string</code>." },
        { t: "string", non: "La règle rend l'un des deux mots écrits après le point d'interrogation." },
        { t: "gauche", non: "Avec ses guillemets : c'est un texte exact." },
        { t: "\"Philibert\"", non: "On ne lui demande pas son nom, on lui montre une file." }
      ],
      preuve: { lang: "typescript", dans: ["type File<T> = T extends string ? \"gauche\" : \"droite\";", "const juste: Egal<File<\"Philibert\">, @> = true;"] },
      indices: [
        "Lis la règle : « si <code>T</code> convient comme <code>string</code>, alors… sinon… »",
        "Un texte exact convient-il là où l'on attend un texte ?",
        "Le « alors » est juste après le point d'interrogation."
      ],
      reussite: "Philibert file dans la bonne direction, et salue le panneau. Le panneau rougit, ce qui embrouille tout le monde un instant.",
      trouve: "<code>T extends U ? A : B</code> : si… alors, sinon, sur des types."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans la foule, il y a des gens, et il y a du vide qui s'est glissé entre les gens. Le panneau n'aime pas le vide. Il fait passer toute la foule, d'un coup.",
      demande: "À quoi <code>Foule</code> est-il égal ? Écris-le.",
      montre: ["type SansVide<T> = T extends null ? never : T;", "type Foule = SansVide<string | null | number>;     // c'est-à-dire : …"],
      reponses: ["string | number", "number | string"],
      faux: [
        { t: "string | never | number", marche: true, non: "Le raisonnement est juste ! Mais <code>never</code>, c'est personne : dans une foule, on ne l'écrit pas." },
        { t: "never", non: "La règle s'applique à chacun, l'un après l'autre. Pas à la foule en bloc." },
        { t: "string | null | number", non: "Et le vide ? Il a sa réponse, dans la règle." },
        { t: "null", non: "C'est justement lui qu'on fait disparaître." }
      ],
      preuve: { lang: "typescript", dans: ["type SansVide<T> = T extends null ? never : T;", "const juste: Egal<SansVide<string | null | number>, @> = true;"] },
      indices: [
        "Le test se fait passant par passant.",
        "Celui qui est vide devient personne. Les autres restent eux-mêmes.",
        "Écris ceux qui restent, avec la barre entre eux."
      ],
      reussite: "Le vide se dissipe avec un petit bruit de bouchon. Les autres se serrent, étonnés d'avoir plus chaud.",
      trouve: "Sur une foule, le test se fait un par un."
    },
    {
      type: "toucher", code: true,
      recit: "Des caisses, maintenant. Pas le temps de les ouvrir. « Demande-leur ce qu'elles contiennent, dit le panneau. Poliment. Et donne un nom à la réponse. »",
      demande: "Comment demander ce qu'il y a dans une liste ?",
      montre: ["type Contenu<T> = T extends @ ? E : never;", "const caisse = [\"trompette\", \"tambour\"];", "const dedans: Contenu<typeof caisse> = \"grosse caisse\";", "console.log(dedans);"],
      choix: [
        { t: "E[]", non: "<code>E</code> ? Personne ne le connaît. Il faut un mot qui veuille dire « devine, et appelle ça E »." },
        { t: "infer E", non: "Tu demandes ce qu'est la caisse. On te répond : une caisse." },
        { t: "(infer E)[]", oui: true },
        { t: "typeof E", non: "Il n'y a pas de valeur <code>E</code> dont prendre l'empreinte." }
      ],
      preuve: { lang: "typescript", sortie: "grosse caisse" },
      indices: [
        "La caisse est une liste de quelque chose.",
        "Ce quelque chose, on le devine, et on l'appelle <code>E</code>.",
        "Le mot de la devinette, la lettre, et les crochets de la liste autour."
      ],
      reussite: "« Des instruments », répond la caisse. La fanfare se jette dessus. Au milieu du désastre, quelqu'un se remet à jouer.",
      trouve: "<code>infer E</code> : devine ce type, et appelle-le <code>E</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La brume mord le pied du panneau. Il tourne trop lentement, il doute : la règle est faite pour des textes, pas pour des dragons. Écris-lui la vraie.",
      demande: "Écris <code>Cote&lt;T></code> : si <code>T</code> a une case <code>feu</code> (boolean), c'est \"gauche\", sinon \"droite\".",
      reponses: ["type Cote<T> = T extends { feu: boolean } ? \"gauche\" : \"droite\";"],
      faux: [
        { t: "type Cote<T> = T extends { feu: boolean } ? \"droite\" : \"gauche\";", non: "Tu envoies les cracheurs de feu du côté des papiers. Agrafe hurle." },
        { t: "type Cote<T> = if (T.feu) \"gauche\" else \"droite\";", non: "Dans un type, il n'y a pas de <code>if</code> : un point d'interrogation, puis deux-points." },
        { t: "type Cote<T extends { feu: boolean }> = \"gauche\" : \"droite\";", non: "Ça, c'est une condition d'entrée : les autres ne pourraient même pas se présenter." },
        { t: "type Cote<T> = T extends feu ? \"gauche\" : \"droite\";", non: "<code>feu</code> n'est pas un type, c'est une case. Décris la forme qui la contient, entre accolades." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Suie à gauche, Philibert à droite", dans: ["@", "type Dragon = { nom: string; feu: boolean };", "type Mage = { nom: string; barbe: number };", "const suie: Cote<Dragon> = \"gauche\";", "const philibert: Cote<Mage> = \"droite\";", "console.log(\"Suie à \" + suie + \", Philibert à \" + philibert);", "const juste: Egal<Cote<Dragon | Mage>, \"gauche\" | \"droite\"> = true;"] },
      indices: [
        "Même tournure qu'à la première étape.",
        "À la place de <code>string</code>, la forme qu'on cherche, entre accolades.",
        "Le point d'interrogation, le mot du « alors », deux-points, le mot du « sinon »."
      ],
      reussite: "Gauche, droite, droite, gauche ! Le panneau tourne si vite qu'il siffle. Le pont se vide."
    }
  ],
  fin: "Le dernier passe en courant. Derrière lui, la brume avale les planches jusqu'à la barrière, et s'arrête, repue. Quatre cents mercis. Le panneau ne bouge plus. « Et moi ? demande-t-il. Je vais dans quelle file ? » Agrafe ouvre le bec. Rien ne vient.",
  acquis: "Tu sais écrire un « si… alors » sur des types, et deviner ce qu'une caisse contient.",
  suite: "Elle passe la nuit enfermée, à limer quelque chose. Au matin, une boîte à outils toute neuve attend sur le comptoir, avec une étiquette à son nom. « Pour qu'il travaille ici, dit-elle. Officiellement. » Le notaire est déjà dans l'escalier."
};
