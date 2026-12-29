/* Leçon 17 — « Le Col-qui-Gronde », épisode 17 : extends, parent::, redéfinir, polymorphisme, instanceof.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Trois souris et une serviette",
  decor: "couverts1",
  avant: "Miette est passée sous le rideau. Elle a vu des chapeaux sur des chaises vides, et quelque chose de grand. Puis son ressort s'est arrêté.",
  debut: "Elle est toujours là-bas, dans le noir. Quatorze couverts, ce soir. Tison fait les cent pas sur la cuisinière. « On ne laisse pas une souris derrière. » Il en faut trois autres, une par sens : une qui sent, une qui écoute, une qui voit. Le même moule, à chaque fois. Avec un petit quelque chose en plus.",
  but: "Fabrique trois souris de la même famille, et ramène Miette.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La première s'appelle Truffe. Elle sait tout ce que sait une souris : marcher, saluer, avoir peur. On ne va pas tout réécrire.",
      demande: "Que mettre dans le trou pour que <code>Renifleuse</code> hérite de <code>Souris</code> ?",
      montre: ["class Renifleuse @ Souris {", "    public function sentir(): string { return \"de la soupe\"; }", "}"],
      choix: [
        { t: "implements", non: "Ça, c'est pour signer un contrat. <code>Souris</code> est une vraie classe, avec du code dedans." },
        { t: "extends", oui: true },
        { t: "inherits", non: "C'est le mot anglais pour « hériter », mais pas celui de PHP." },
        { t: ":", non: "C'est l'écriture d'un autre langage." }
      ],
      preuve: { lang: "php", sortie: "Truffe marche, et sent de la soupe", dans: ["class Souris { public function __construct(protected string $nom) {} public function marcher(): string { return $this->nom . \" marche\"; } }", "@", "$t = new Renifleuse(\"Truffe\"); echo $t->marcher() . \", et sent \" . $t->sentir();"] },
      indices: [
        "La fille prolonge la mère.",
        "« Prolonger », en anglais.",
        "Le même mot qu'en Java, et il commence par un e."
      ],
      reussite: "Truffe marche déjà : personne ne le lui a appris. Elle pointe le museau vers le rideau. « De la soupe. De la suie. Et du savon. »",
      trouve: "<code>extends</code> : la fille sait tout ce que sait la mère."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La deuxième, Pavillon, a de très grandes oreilles, en capsules de bouteille. Elle salue comme toutes les souris, puis elle ajoute sa petite phrase à elle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Souris {", "    public function saluer(): string { return \"Bonsoir\"; }", "}", "class Ecouteuse extends Souris {", "    public function saluer(): string {", "        return parent::saluer() . \", chut\";", "    }", "}", "echo (new Ecouteuse())->saluer();"],
      reponses: ["Bonsoir, chut"],
      faux: [
        { t: "Bonsoir", non: "Pavillon a sa propre façon de saluer. C'est la sienne qui compte." },
        { t: ", chut", non: "Avant sa virgule, elle demande à sa mère de saluer." },
        { t: "chut, Bonsoir", non: "Regarde l'ordre autour du point qui colle." }
      ],
      preuve: { lang: "php" },
      indices: [
        "On appelle la version de la fille.",
        "<code>parent::saluer()</code> va chercher celle de la mère.",
        "Le résultat de la mère, puis ce que la fille colle derrière."
      ],
      reussite: "« Bonsoir, chut. » Elle colle une capsule contre le bois et se fige. « J'entends un cœur. Un gros. Il bat très, très vite. »",
      trouve: "<code>parent::</code> appelle la version de la mère."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois rapports, une seule question, posée à chacune : <code>rapporter()</code>. Tison veut vérifier que chacune répondra bien avec son sens à elle.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Souris { public function rapporter(): string { return \"...\"; } }", "class Renifleuse extends Souris {", "    public function rapporter(): string { return \"ça sent\"; }", "}", "class Peureuse extends Souris { }", "foreach ([new Renifleuse(), new Peureuse()] as $s) {", "    echo $s->rapporter() . \" / \";", "}"],
      reponses: ["ça sent / ... /"],
      faux: [
        { t: "ça sent / ça sent /", non: "La Peureuse n'est pas une Renifleuse : elles n'ont que leur mère en commun." },
        { t: "... / ... /", non: "La Renifleuse a remplacé la réponse de sa mère par la sienne." },
        { t: "ça sent /", non: "La Peureuse n'a rien écrit, mais elle a hérité de quelque chose." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Le même appel, deux objets différents.",
        "Chacun répond avec sa version, s'il en a une.",
        "Sinon, il répond comme sa mère."
      ],
      reussite: "Trois petites silhouettes passent sous le rideau, l'une derrière l'autre. Croûte est restée. Croûte est très bien dans la farine.",
      trouve: "Un même appel, et chaque objet répond à sa façon."
    },
    {
      type: "toucher", code: true,
      recit: "Truffe a retrouvé Miette, à court de ressort. Pour la remonter, il faut une clé, et seules les Mécaniciennes en ont une. Demander la clé aux autres les ferait dérailler.",
      demande: "Quel test vérifie que <code>$s</code> est bien une <code>Mecanicienne</code> avant de lui parler de clé ?",
      montre: ["foreach ($equipe as $s) {", "    if (@) { echo $s->remonter(); }", "}"],
      choix: [
        { t: "$s === \"Mecanicienne\"", non: "Un objet n'est jamais égal à un texte." },
        { t: "$s instanceof Mecanicienne", oui: true },
        { t: "$s extends Mecanicienne", non: "Ce mot-là sert à déclarer une classe, pas à poser une question." },
        { t: "isset($s)", non: "Elles existent toutes. Toutes n'ont pas de clé : la première déraille." }
      ],
      preuve: { lang: "php", sortie: "Miette remontée", dans: ["class Souris { } class Mecanicienne extends Souris { public function remonter(): string { return \"Miette remontée\"; } }", "$equipe = [new Souris(), new Mecanicienne(), new Souris()];", "@"] },
      indices: [
        "« Est-ce un exemplaire de cette classe ? »",
        "PHP le dit en un seul mot, collé entre l'objet et la classe.",
        "En anglais : <em>instance of</em>."
      ],
      reussite: "Tic, tic, tic : le ressort repart. « J'ai rêvé d'un chapeau », dit Miette. Elles sont quatre, maintenant, au pied de la chaise du bout.",
      trouve: "<code>$objet instanceof Classe</code> pose la question."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il en manque une : celle qui regarde. Lunette. C'est elle qui lèvera la tête. Elle doit savoir <code>rapporter</code> à sa manière, comme les autres.",
      demande: "Écris la classe <code>Guetteuse</code>, fille de <code>Souris</code>, dont la méthode publique <code>rapporter</code> rend le texte <code>C'est vert</code>.",
      reponses: ["class Guetteuse extends Souris {\n    public function rapporter(): string {\n        return \"C'est vert\";\n    }\n}", "class Guetteuse extends Souris {\n    public function rapporter() {\n        return \"C'est vert\";\n    }\n}", "class Guetteuse extends Souris {\n    public function rapporter(): string { return \"C'est vert\"; }\n}"],
      faux: [
        { t: "class Guetteuse {\n    public function rapporter(): string {\n        return \"C'est vert\";\n    }\n}", non: "Elle parle, mais elle n'est pas de la famille : elle ne sait même pas marcher." },
        { t: "class Guetteuse extends Souris {\n    public function rapporter(): string {\n        echo \"C'est vert\";\n    }\n}", non: "Elle le crie au lieu de le rendre. Et elle avait promis de rendre un texte." },
        { t: "class Guetteuse extends Souris {\n    private function rapporter(): string {\n        return \"C'est vert\";\n    }\n}", non: "Sa mère répond à tout le monde. La fille n'a pas le droit d'être plus secrète qu'elle." },
        { t: "class Guetteuse implements Souris {\n    public function rapporter(): string {\n        return \"C'est vert\";\n    }\n}", non: "<code>implements</code> est pour les contrats. On hérite d'une classe avec un autre mot." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Lunette marche vers la dernière chaise\nLunette lève la tête : C'est vert\nLunette lève encore la tête : C'est vert", dans: ["class Souris { public function __construct(protected string $nom) {} public function marcher(): string { return $this->nom . \" marche\"; } public function rapporter() { return \"...\"; } }", "@", "$l = new Guetteuse(\"Lunette\"); echo $l->marcher() . \" vers la dernière chaise\\nLunette lève la tête : \" . $l->rapporter() . \"\\nLunette lève encore la tête : \" . $l->rapporter();"] },
      indices: [
        "Première ligne : <code>class</code>, le nom, le mot de l'héritage, la mère.",
        "Dedans, une méthode publique qui rend un texte.",
        "Prends la <code>Renifleuse</code> de tout à l'heure comme modèle."
      ],
      reussite: "« C'est vert, dit Lunette. C'est vert. C'est toujours vert. » Un temps. « Ça y est. Il y a une tête. Elle est cachée derrière une serviette à carreaux. »"
    }
  ],
  fin: "Un dragon. Un vrai, vert mousse, long comme trois charrettes, plié en deux sous la charpente. Il a mis la serviette devant ses yeux, et il croit qu'on ne le voit plus. « Il tremble, dit Miette. Il a peur de nous. » Quatre souris et un dragon se regardent. Puis quelqu'un, très poliment, dit : « Pardon. »",
  acquis: "Tu sais faire naître une famille de classes, où chacune répond à sa façon.",
  suite: "Les souris reviennent à reculons. Personne ne parle. Aldegonde les essuie une par une, avec le coin de son tablier, longtemps. « Un dragon, répète Tison. Ici. Tous les soirs ? — Tous les soirs », dit l'ogresse. Elle s'arrête. « Enfin, j'imagine. Il y a un registre. »"
};
