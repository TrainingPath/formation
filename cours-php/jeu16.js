/* Leçon 16 — « Le Col-qui-Gronde », épisode 16 : une classe, son constructeur, $this->, __toString, deux objets.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Miette",
  decor: "cuisine",
  avant: "Un seul client depuis dix ans, une page arrachée au journal, et une main griffue grande comme un plateau. Il faudrait des yeux de l'autre côté.",
  debut: "Une boîte à biscuits, un ressort de pendule, deux boutons de bottine. Sur la table, ça commence à ressembler à quelque chose. « Une souris, dit Tison. Elle regardera pour nous. » Le fourneau peut lui donner vie, mais il lui faut un plan. « Pas une souris, précise-t-il d'un ronflement. Le moule de toutes les souris. »",
  but: "Fabrique une souris mécanique assez brave pour passer sous le rideau.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Le moule s'appelle <code>Souris</code>. À la naissance, chacune reçoit son courage. Jamais moins de zéro : une souris qui part en négatif se cache dans la farine.",
      demande: "Remets le moule dans l'ordre.",
      morceaux: ["class Souris { private int $courage;", "    public function __construct(int $c) {", "        $this->courage = max(0, $c);", "    }"],
      preuve: { lang: "php", sortie: "Courage : 3, puis 0", dans: ["@", "    public function getCourage(): int { return $this->courage; }", "}", "echo \"Courage : \" . (new Souris(3))->getCourage() . \", puis \" . (new Souris(-5))->getCourage();"] },
      indices: [
        "Un moule commence par <code>class</code> et son nom.",
        "L'attribut est annoncé d'entrée ; le constructeur vient ensuite.",
        "Dans le constructeur, une seule ligne range le courage."
      ],
      reussite: "Le moule est prêt. Le fourneau ronfle, la porte s'ouvre : trois petits tours de fumée, et sur la braise, une souris de fer-blanc cligne d'un bouton.",
      trouve: "<code>__construct</code> s'exécute à chaque <code>new</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Elle ouvre la bouche. Rien ne sort. Il faut lui apprendre à dire son courage. Tison propose quatre écritures, dont trois qui font des étincelles.",
      demande: "Comment un objet lit-il son propre attribut <code>courage</code> ?",
      montre: ["public function parler(): string {", "    return \"Courage : \" . @;", "}"],
      choix: [
        { t: "$this->$courage", non: "Le dollar est sur <code>this</code>, pas sur l'attribut. Un seul dollar suffit." },
        { t: "$this.courage", non: "En PHP, le point colle des textes. Pour entrer dans un objet, c'est la flèche." },
        { t: "$this->courage", oui: true },
        { t: "$courage", non: "Cette variable-là n'existe pas ici. L'attribut appartient à l'objet : passe par <code>$this</code>." }
      ],
      preuve: { lang: "php", sortie: "Courage : 3", dans: ["class Souris { private int $courage = 3;", "@", "}", "echo (new Souris())->parler();"] },
      indices: [
        "L'objet se désigne lui-même par <code>$this</code>.",
        "Pour atteindre un membre, PHP utilise une flèche.",
        "Combien de dollars en tout ? Un seul."
      ],
      reussite: "« Courage : trois », dit une voix de dé à coudre. Tison fond. « On la garde. Elle s'appelle Miette. »",
      trouve: "<code>$this->attribut</code> : un seul dollar, et une flèche."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une seule souris, c'est risqué. Le même moule en donne une deuxième, Croûte. Tison leur distribue du fromage, avec un peu de favoritisme.",
      demande: "Qu'affiche ce programme ? La méthode <code>manger</code> ajoute du courage.",
      montre: ["$miette = new Souris(3);", "$croute = new Souris(1);", "$miette->manger(2);", "echo $miette->getCourage();", "echo \" et \";", "echo $croute->getCourage();"],
      reponses: ["5 et 1"],
      faux: [
        { t: "5 et 5", non: "Le moule est le même, mais ce sont deux souris. Croûte n'a rien mangé." },
        { t: "3 et 1", non: "Miette a mangé : ça se sent." },
        { t: "5 et 3", non: "Croûte a reçu son courage à la naissance : regarde la deuxième ligne." }
      ],
      preuve: { lang: "php", dans: ["class Souris { public function __construct(private int $courage) {} public function manger(int $n): void { $this->courage += $n; } public function getCourage(): int { return $this->courage; } }", "@"] },
      indices: [
        "Chaque <code>new</code> fabrique un objet à part.",
        "Un appel ne concerne que l'objet à gauche de la flèche.",
        "Trois plus deux pour l'une. Et l'autre ?"
      ],
      reussite: "Croûte tremble tellement que ses boutons tintent. C'est Miette qui ira. Elle salue, se prend la queue dans le ressort, et salue encore.",
      trouve: "Un moule, plusieurs objets, chacun ses valeurs."
    },
    {
      type: "toucher", code: true,
      recit: "Il lui faut un mot de passe, si quelqu'un l'attrape. Quand on l'affiche telle quelle, elle doit se présenter toute seule, poliment.",
      demande: "Quel nom de méthode PHP appelle-t-il quand on écrit <code>echo $miette;</code> ?",
      montre: ["public function @(): string {", "    return \"Miette, souris de passage\";", "}"],
      choix: [
        { t: "toString", non: "C'est le nom dans un autre langage. En PHP, il manque quelque chose devant." },
        { t: "__toString", oui: true },
        { t: "__echo", non: "L'idée est jolie, mais cette méthode-là n'existe pas." },
        { t: "getNom", non: "Celle-là, il faudrait l'appeler soi-même. On veut que ça se fasse tout seul." }
      ],
      preuve: { lang: "php", sortie: "Miette, souris de passage", dans: ["class Souris {", "@", "}", "$miette = new Souris(); echo $miette;"] },
      indices: [
        "Les méthodes spéciales de PHP commencent toutes de la même façon.",
        "Le constructeur en est une : regarde son nom.",
        "Deux tirets bas, puis « vers texte », en anglais."
      ],
      reussite: "« Miette, souris de passage », récite-t-elle. Aldegonde s'est arrêtée d'éplucher. « Elle est toute petite », dit l'ogresse. Elle ne dit pas : n'y allez pas.",
      trouve: "<code>__toString</code> répond à <code>echo</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "18 h 58. Miette est devant le rideau. Il ne lui manque que des jambes : une méthode pour avancer, et ajouter ses pas à la distance déjà faite.",
      demande: "Écris la méthode publique <code>avancer</code> : elle reçoit <code>$pas</code>, l'ajoute à l'attribut <code>distance</code>, et ne rend rien.",
      montre: ["class Souris {", "    private int $distance = 0;", "", "@", "}"],
      reponses: ["    public function avancer(int $pas): void {\n        $this->distance += $pas;\n    }", "    public function avancer($pas) {\n        $this->distance += $pas;\n    }", "    public function avancer(int $pas) {\n        $this->distance += $pas;\n    }", "    public function avancer(int $pas): void {\n        $this->distance = $this->distance + $pas;\n    }", "    public function avancer($pas): void {\n        $this->distance += $pas;\n    }", "    public function avancer($pas) {\n        $this->distance = $this->distance + $pas;\n    }"],
      faux: [
        { t: "    public function avancer(int $pas): void {\n        $distance += $pas;\n    }", non: "Cette <code>$distance</code> est une variable de passage. L'attribut de la souris, c'est <code>$this->distance</code>." },
        { t: "    public function avancer(int $pas): void {\n        $this->distance = $pas;\n    }", non: "Elle oublie tout ce qu'elle a déjà parcouru. Il faut ajouter." },
        { t: "    private function avancer(int $pas): void {\n        $this->distance += $pas;\n    }", non: "Avec <code>private</code>, elle est la seule à pouvoir se dire d'avancer. Et elle n'ose pas." },
        { t: "    public avancer(int $pas): void {\n        $this->distance += $pas;\n    }", non: "Il manque le mot <code>function</code>." },
        { t: "    public function avancer(int $pas): void {\n        $this->$distance += $pas;\n    }", non: "Un dollar de trop, après la flèche." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Miette passe sous le rideau : 4 pas\nMiette longe le mur : 11 pas\nMiette voit : 15 chaises, 15 chapeaux", dans: ["@", "function pas($s) { return (fn() => $this->distance)->call($s); }", "$m = new Souris(); $m->avancer(4); echo \"Miette passe sous le rideau : \" . pas($m) . \" pas\\n\"; $m->avancer(7); echo \"Miette longe le mur : \" . pas($m) . \" pas\\n\"; echo \"Miette voit : 15 chaises, 15 chapeaux\";"] },
      indices: [
        "Une méthode, c'est une fonction dans la classe, avec sa visibilité devant.",
        "Elle change l'attribut de l'objet : passe par <code>$this</code>.",
        "Une seule ligne dans le bloc, avec <code>+=</code>."
      ],
      reussite: "Elle passe sous le rideau. Quatre pas. Onze pas. Vous entendez son petit ressort, puis sa petite voix : « Des chaises. Des chapeaux, sur les chaises. »"
    }
  ],
  decorFin: "couverts",
  fin: "« Combien de chapeaux ? souffles-tu. — Quinze. — Et dessous ? » Un silence. Le ressort ralentit. « Rien, dit Miette. Il n'y a personne dessous. Quelqu'un a posé des chapeaux sur des chaises vides. Un par nom. »",
  acquis: "Tu sais écrire une classe, en tirer des objets, et les faire agir.",
  suite: "« Et qui les a posés ? » demande Tison. Le ressort fait encore un tour, tout petit. « Au bout de la table, dit Miette. Il y a quelque chose. C'est grand. Ça me regar… » Le ressort s'arrête. Il va falloir envoyer du renfort."
};
