/* Leçon 22 — « La Frontière du Vague », épisode 22 : les classes, private effacé, le dièse, l'héritage, le constructeur abrégé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le coffre de Maître Flou",
  decor: "etude",
  avant: "D'un trait de plume, Maître Flou a changé Untel en porte grande ouverte. La brume entre. L'acte original est dans le coffre du notaire.",
  debut: "Deux heures du matin, l'étude de Maître Flou. Les tableaux sont accrochés à l'envers. Les livres aussi. Sur chaque chose, une étiquette, en lettres énormes : TABLE. ENCRIER. CECI EST UN COFFRE. « Il est drôlement organisé », siffle Tison.",
  but: "Ouvre le coffre, et reprends l'acte sans réveiller personne.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur la porte du coffre, un écriteau : PRIVÉ. Tison, qui respecte les écriteaux quand on le regarde, relit le plan à voix basse.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "class Coffre { public couleur = \"gris\"; private code = 1234; test(c: number) { return c === this.code; } }", non: "Le plan du coffre. À l'intérieur, il a le droit de lire son propre code." },
        { t: "const coffre = new Coffre();", non: "Le voilà devant toi, lourd et gris." },
        { t: "console.log(coffre.couleur);", non: "La couleur est publique : tout le monde la voit." },
        { t: "console.log(coffre.test(1111));", non: "Essayer un code, c'est permis. Tomber dessus, c'est autre chose." },
        { t: "console.log(coffre.code);", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Un mot, dans le plan, protège une des cases.",
        "Le coffre a le droit de la lire. Toi, non.",
        "Quelle ligne la demande de l'extérieur ?"
      ],
      reussite: "« C'est privé. » Le coffre a la voix d'une vieille tante. Tison recule, puis fait le tour. « Et par-derrière ? »",
      trouve: "<code>private</code> : interdit de l'extérieur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Par-derrière, on a le vieux papier d'Untel, celui qui ne contrôle rien. Or les écriteaux ne sont que du papier : ils s'effacent, comme le reste. Certains verrous, non.",
      demande: "TypeScript ne regarde plus. Qu'affiche ce programme, en deux lignes ?",
      montre: ["class Coffre {", "  private code = 1234;", "  #acte = \"untel as Porte\";", "}", "const parDerriere: any = new Coffre();", "console.log(parDerriere.code);", "console.log(parDerriere.acte);"],
      reponses: ["1234\nundefined"],
      faux: [
        { t: "undefined\nundefined", non: "<code>private</code> est effacé avec les types : dans le JavaScript, il reste une case ordinaire, qu'on lit." },
        { t: "1234\nuntel as Porte", non: "Le premier, oui. Le second est derrière un vrai verrou : de l'extérieur, cette case n'existe même pas." },
        { t: "undefined\nuntel as Porte", non: "C'est l'inverse : lequel des deux n'est qu'un écriteau ?" }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Un des deux « privés » vient de TypeScript, l'autre de JavaScript.",
        "Ce qui vient de TypeScript s'efface à la douane.",
        "Le dièse, lui, fait partie de JavaScript : il tient."
      ],
      reussite: "Le code tombe : 1234. « Mille deux cent trente-quatre ! chuchote Tison. Quel génie ! » Mais l'acte est derrière un dièse, et le dièse ne plie pas.",
      trouve: "<code>private</code> est un écriteau. <code>#</code> est un verrou. Et le code : 1234."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut donc entrer par la grande porte, avec le code. C'est un modèle de luxe : un coffre-fort, bâti sur un coffre ordinaire. Avant tout le reste, on construit l'ordinaire.",
      demande: "Que faut-il écrire en premier dans le constructeur ?",
      montre: ["class Coffre {", "  constructor(public nom: string) { }", "  ouvrir(): string { return \"grrrince\"; }", "}", "class CoffreFort extends Coffre {", "  constructor(nom: string, private code: number) { @ }", "  override ouvrir(): string { return this.code === 1234 ? super.ouvrir() : \"clac\"; }", "}", "console.log(new CoffreFort(\"Flou\", 1234).ouvrir());"],
      choix: [
        { t: "this.nom = nom;", non: "Tu ranges dans un coffre qui n'est pas encore construit." },
        { t: "super(nom);", oui: true },
        { t: "super.ouvrir();", non: "Trop pressé ! Il n'y a encore rien à ouvrir." },
        { t: "extends(nom);", non: "Ce mot est déjà dans le titre. Pour appeler le constructeur du parent, il y en a un autre." }
      ],
      preuve: { lang: "typescript", sortie: "grrrince" },
      indices: [
        "La classe du dessus a son propre constructeur.",
        "Il faut l'appeler, en lui donnant ce qu'il attend.",
        "Le même mot que dans la ligne du dessous, avec des parenthèses."
      ],
      reussite: "Grrrince. Vous restez figés une minute entière. Au-dessus, quelqu'un ronfle, dit « enchanté », et ronfle de nouveau.",
      trouve: "Une classe qui en étend une autre commence par <code>super(…)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'acte est là. Mais si le coffre est vide demain matin, tout sera à refaire. On laisse donc une copie à la place, avec la bonne allure, et rien d'écrit dedans.",
      demande: "Écris la classe <code>Acte</code>. Son constructeur abrégé crée <code>titre</code>, public et en lecture seule (string), puis <code>texte</code>, privé (string). Son corps est vide.",
      reponses: [
        "class Acte {\n  constructor(public readonly titre: string, private texte: string) { }\n}",
        "class Acte {\n  constructor(readonly titre: string, private texte: string) { }\n}"
      ],
      faux: [
        { t: "class Acte {\n  constructor(titre: string, texte: string) { }\n}", non: "Sans mot devant, ce ne sont que des paramètres : l'acte ne garde rien." },
        { t: "class Acte {\n  constructor(public titre: string, private texte: string) { }\n}", non: "Une grande plume pourrait encore corriger le titre. Il manque un mot." },
        { t: "class Acte {\n  constructor(public readonly titre: string, public texte: string) { }\n}", non: "Le texte est lisible par tous : on verra tout de suite qu'il est vide." },
        { t: "class Acte {\n  readonly titre: string;\n  private texte: string;\n  constructor(titre: string, texte: string) {\n    this.titre = titre;\n    this.texte = texte;\n  }\n}", marche: true, non: "C'est juste, mais tu écris chaque mot trois fois, et on ronfle de moins en moins. La version abrégée !" }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Acte de porte", dans: ["@", "const copie = new Acte(\"Acte de porte\", \"\");", "console.log(copie.titre);", "function flou() {", "  // @ts-expect-error", "  copie.titre = \"Acte d'évêque\";", "  // @ts-expect-error", "  return copie.texte;", "}"] },
      indices: [
        "Tout se passe dans les parenthèses du constructeur.",
        "Devant chaque paramètre, les mots qui en font une case : sa visibilité, et la gravure pour le premier.",
        "Après les parenthèses, des accolades vides."
      ],
      reussite: "La copie prend sa place. Tison lui souffle un peu de poussière dessus, en expert."
    }
  ],
  fin: "La lumière s'allume. Maître Flou est là, en bonnet de nuit, une bougie à la main, à deux mètres. Il regarde droit vers vous. « Bonsoir, capitaine », dit-il au fauteuil. Il lui remonte sa couverture, et repart se coucher.",
  acquis: "Tu sais écrire une classe, et distinguer un écriteau d'un verrou.",
  suite: "Il ne vous a pas dénoncés. Il ne vous a pas <em>vus</em>. Tu regardes les étiquettes géantes, les tableaux à l'envers. Une idée passe. Mais Tison a déjà déplié l'acte, et son museau s'allonge. « La moitié est blanche. »"
};
