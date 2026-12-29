/* Leçon 21 — « Le Col-qui-Gronde », épisode 21 : une interface est une promesse, un trait se colle, le polymorphisme.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Savoir dire merci",
  decor: "cuisine",
  avant: "L'inspecteur a trouvé l'article qui fermera l'auberge : « Est un client toute personne humaine. » Or leur seul client est un dragon.",
  debut: "Aldegonde a nappé la table de papiers. « Humain, humain… Qu'est-ce que ça peut faire, ce que les gens sont ? » Elle tape du plat de la main. Trois casseroles tombent. « Moi, je leur demande de s'asseoir, de manger, et de dire merci ! » Tison lève la tête. « Ça, dit-il lentement, ça s'écrit. »",
  but: "Écris la vraie règle de l'auberge : ce qu'on promet, et non ce qu'on est.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Premier essai. Tison a écrit la promesse, puis il a fait signer un dragon à sa place. Le fourneau refuse avant même d'avoir commencé.",
      demande: "Quelle ligne fait une promesse que personne ne tient ?",
      choix: [
        { t: "interface Convive { public function direMerci(): string; }", non: "Un contrat n'a que la promesse, sans le code. C'est normal." },
        { t: "class Dragon implements Convive {", oui: true },
        { t: "    public function manger(): string { return \"slurp\"; }", non: "Il mange très bien. Ce n'est pas le problème." },
        { t: "}", non: "La classe se ferme. Il est trop tard pour ajouter ce qui manque." }
      ],
      preuve: { lang: "php", refuse: true },
      indices: [
        "Que demande le contrat ?",
        "Cherche <code>direMerci</code> dans la classe.",
        "Celui qui signe doit fournir la méthode."
      ],
      reussite: "Il a signé sans lire. « Il faut écrire <code>direMerci</code> », dis-tu. Tison se racle la gorge : « Mrr… Merrr… C'est dur, à dire, comme mot. »",
      trouve: "Qui signe avec <code>implements</code> doit tenir toute la promesse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième essai. La cuisine ne demande plus à personne ce qu'il est. Elle demande seulement un <code>Convive</code>. Tu fais entrer deux signataires qui n'ont rien en commun.",
      demande: "Qu'affiche ce programme ?",
      montre: ["interface Convive { public function direMerci(): string; }", "class Dragon implements Convive {", "    public function direMerci(): string { return \"Merci\"; }", "}", "class Souris implements Convive {", "    public function direMerci(): string { return \"Couic\"; }", "}", "function servir(Convive $c): string {", "    return \"Soupe. \" . $c->direMerci() . \". \";", "}", "echo servir(new Dragon()) . servir(new Souris());"],
      reponses: ["Soupe. Merci. Soupe. Couic."],
      faux: [
        { t: "Soupe. Merci. Soupe. Merci.", non: "Chacun tient la promesse à sa façon." },
        { t: "Merci. Couic.", non: "Avant le merci, <code>servir</code> annonce la soupe. À chaque fois." },
        { t: "Soupe. Merci. Couic.", non: "La fonction est appelée deux fois : deux soupes." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>servir</code> accepte n'importe quel signataire.",
        "À chaque appel : la soupe, puis le merci de celui qu'on a servi.",
        "Un dragon, puis une souris."
      ],
      reussite: "Aldegonde relit la ligne <code>servir(Convive $c)</code>. « Il n'y a pas marqué humain. — Nulle part », dit Tison, très fier.",
      trouve: "Une fonction peut demander un contrat, pas une classe."
    },
    {
      type: "toucher", code: true,
      recit: "Dire merci, tout le monde le dit pareil, au fond. Inutile de le recopier dans chaque classe. Et le dragon n'est pas le cousin de la souris : pas question d'héritage.",
      demande: "Que mettre dans le trou pour coller dans la classe le code tout prêt de <code>Poli</code> ?",
      montre: ["trait Poli {", "    public function direMerci(): string { return \"Merci beaucoup\"; }", "}", "class Dragon implements Convive {", "    @ Poli;", "}"],
      choix: [
        { t: "extends", non: "<code>Poli</code> n'est pas un parent : on ne l'hérite pas, on le colle." },
        { t: "implements", non: "Ça, c'est pour promettre. Ici, on veut le code." },
        { t: "use", oui: true },
        { t: "echo", non: "Le fourneau a crié « Poli », sans l'être." }
      ],
      preuve: { lang: "php", sortie: "Merci beaucoup", dans: ["interface Convive { public function direMerci(): string; }", "@", "echo (new Dragon())->direMerci();"] },
      indices: [
        "Un trait se place à l'intérieur de la classe.",
        "Le mot existe déjà ailleurs, pour importer.",
        "En anglais : « utilise »."
      ],
      reussite: "« Merci beaucoup », dit Tison d'une seule traite. Il en reste bouche bée. « C'est sorti tout seul ! » Il le redit onze fois.",
      trouve: "Un trait se colle dans une classe avec <code>use</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Reste à le décrire tout entier, lui. C'est une créature, comme toutes les créatures. Et il a signé deux contrats : <code>Convive</code>, et <code>Discret</code>. Très discret.",
      demande: "Quelle première ligne dit tout cela ?",
      montre: ["@", "    public function direMerci(): string { return \"Merci\"; }", "    public function sansBruit(): string { return \"chut\"; }", "}"],
      choix: [
        { t: "class Dragon extends Creature, Convive, Discret {", non: "On n'a qu'une seule mère. Les contrats se signent avec un autre mot." },
        { t: "class Dragon implements Creature, Convive, Discret {", non: "<code>Creature</code> est une classe, pas un contrat. On en hérite." },
        { t: "class Dragon extends Creature implements Convive, Discret {", oui: true },
        { t: "class Dragon implements Convive, Discret extends Creature {", non: "D'abord la mère, ensuite les contrats : le fourneau tient à cet ordre." }
      ],
      preuve: { lang: "php", sortie: "respire, Merci, chut", dans: ["class Creature { public function vivre(): string { return \"respire\"; } } interface Convive { public function direMerci(): string; } interface Discret { public function sansBruit(): string; }", "@", "$d = new Dragon(); echo $d->vivre() . \", \" . $d->direMerci() . \", \" . $d->sansBruit();"] },
      indices: [
        "Une seule mère, plusieurs contrats.",
        "La mère vient en premier.",
        "Les contrats sont séparés par une virgule."
      ],
      reussite: "« Discret, répète Aldegonde. Dix ans de chapeaux. Tu te rends compte du travail ? » Elle a pris un tisonnier, et une grande planche.",
      trouve: "Une seule mère avec <code>extends</code>, plusieurs contrats avec <code>implements</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La planche ira sur la porte, dehors, à la vue de tous et des inspecteurs. Il y faut la règle de l'auberge, la seule. Une promesse. Pas une ligne de plus.",
      demande: "Écris l'interface <code>Convive</code>, qui promet une méthode publique <code>direMerci</code>, sans paramètre, qui rend un texte.",
      reponses: ["interface Convive {\n    public function direMerci(): string;\n}", "interface Convive { public function direMerci(): string; }"],
      faux: [
        { t: "class Convive {\n    public function direMerci(): string;\n}", non: "Une classe doit écrire le corps de ses méthodes. Pour promettre seulement, il y a un autre mot." },
        { t: "interface Convive {\n    public function direMerci(): string {\n        return \"Merci\";\n    }\n}", non: "Un contrat promet, il ne fait pas. Pas d'accolades : un point-virgule." },
        { t: "interface Convive {\n    public direMerci(): string;\n}", non: "Il manque le mot <code>function</code>." },
        { t: "interface Convive {\n    private function direMerci(): string;\n}", non: "Une promesse secrète, ça n'engage personne. Dans une interface, tout est public." },
        { t: "interface Convive() {\n    public function direMerci(): string;\n}", non: "Pas de parenthèses après le nom : ce n'est pas une fonction." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Un dragon : bienvenue\nUne souris : bienvenue\nUn inspecteur : n'a pas encore signé", dans: ["@", "class Dragon implements Convive { public function direMerci(): string { return \"Merci\"; } } class Souris implements Convive { public function direMerci(): string { return \"Couic\"; } } class Inspecteur { }", "$m = (new ReflectionMethod(\"Convive\", \"direMerci\"))->getReturnType(); foreach ([\"Un dragon\" => new Dragon(), \"Une souris\" => new Souris(), \"Un inspecteur\" => new Inspecteur()] as $qui => $x) echo \"$qui : \" . ($x instanceof Convive && \"$m\" === \"string\" ? \"bienvenue\" : \"n'a pas encore signé\") . \"\\n\";"] },
      indices: [
        "Un contrat commence par <code>interface</code>, puis son nom.",
        "Dedans, la première ligne d'une méthode, et rien d'autre.",
        "Elle finit par le type rendu, et un point-virgule."
      ],
      reussite: "Aldegonde grave la planche au tisonnier : <em>Sont bienvenus tous ceux qui savent dire merci.</em> Elle la cloue sur la porte, en trois coups."
    }
  ],
  decorFin: "auberge1",
  fin: "Au matin, il y a une ligne de plus sur la planche. Elle a été écrite dehors, dans la nuit, avec de la suie, par quelqu'un qui a dû s'appliquer longtemps. « Merci. » Et un peu plus bas, au cas où : « Merci. Merci. » Aldegonde ne la fera jamais effacer.",
  acquis: "Tu sais demander une promesse plutôt qu'une famille, et partager un geste sans hériter.",
  suite: "Le soir du 22, il n'y a plus que neuf couverts. À 18 h 57, la montagne gronde, et ce n'est plus un grondement. C'est un rugissement. Là-haut, au-dessus du toit, quelque chose d'immense et de blanc se détache."
};
