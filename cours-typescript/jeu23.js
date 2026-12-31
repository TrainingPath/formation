/* Leçon 23 — « La Frontière du Vague », épisode 23 : implements, classes abstraites, accesseurs.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "À compléter plus tard",
  decor: "etude",
  avant: "Vous avez l'original de l'acte qui a changé Untel en porte. Et la moitié de la page est blanche.",
  debut: "Cachés dans l'armoire de l'étude (étiquette : ARMOIRE), vous lisez à la lueur du ventre de Tison. « Une porte doit savoir s'ouvrir, et se fermer. S'ouvrir : oui. Se fermer : <em>à compléter plus tard</em>. » Signé Flou. Personne n'a jamais complété.",
  but: "Complète l'acte, pour qu'Untel puisse enfin se fermer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il y a un contrat pour tout ce qui se ferme. Quand on le signe, on s'engage, et TypeScript vérifie sur-le-champ. Le notaire en gardait quatre exemplaires. L'un d'eux n'aurait jamais dû être signé.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "interface Fermable { fermer(): string; }", non: "Le contrat : une seule promesse." },
        { t: "class Volet implements Fermable { fermer() { return \"clac\"; } }", non: "Il a promis, et il tient." },
        { t: "class Trappe implements Fermable { fermer() { return \"boum\"; } ouvrir() { return \"aaah\"; } }", non: "Elle fait plus que promis. Demande à Tison." },
        { t: "class CourantDAir implements Fermable { ouvrir() { return \"fff\"; } }", oui: true },
        { t: "console.log(new Volet().fermer());", non: "Le volet se ferme, comme promis." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Le contrat ne demande qu'une chose.",
        "En faire plus est permis. En faire moins, non.",
        "Lequel sait s'ouvrir, mais pas se fermer ?"
      ],
      reussite: "On n'a jamais vu un courant d'air se fermer. « Il signe vraiment n'importe quoi », dit Agrafe entre ses dents.",
      trouve: "<code>implements</code> : je promets, et TypeScript vérifie."
    },
    {
      type: "toucher", code: true,
      recit: "L'acte d'Untel est plus étrange. C'est un modèle, avec une partie toute faite et une partie laissée en blanc, exprès. Un modèle comme celui-là, on ne peut pas s'en servir tel quel.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "abstract class Porte { saluer() { return \"toc toc\"; } abstract fermer(): string; }", non: "Le modèle : un geste tout fait, et un autre à compléter." },
        { t: "class Grille extends Porte { fermer() { return \"cling\"; } }", non: "Elle a complété le blanc." },
        { t: "const grille = new Grille();", non: "Une grille complète : on peut la construire." },
        { t: "console.log(grille.saluer() + \", \" + grille.fermer());", non: "Le premier geste vient du modèle, le second est le sien." },
        { t: "const porte = new Porte();", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Un mot, dans la première ligne, dit que le modèle est incomplet.",
        "On peut l'étendre, pas le construire directement.",
        "Cherche celle qu'on fabrique avec son blanc."
      ],
      reussite: "« Voilà ce qu'il a fait ! dit Agrafe. Il a construit une porte à partir d'un blanc. » Pas étonnant qu'elle ne sache pas se fermer.",
      trouve: "Une classe abstraite ne se construit pas : on la complète d'abord."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "En marge, un compteur. Il mesure la fatigue d'une porte, et se lit comme une simple case. En réalité, il recalcule à chaque coup d'œil.",
      demande: "Qu'affiche ce programme ?",
      montre: ["class Gond {", "  #heures = 0;", "  get fatigue(): number { return this.#heures * 2; }", "  tenir(h: number): void { this.#heures += h; }", "}", "const gond = new Gond();", "gond.tenir(3);", "console.log(gond.fatigue);", "gond.tenir(1);", "console.log(gond.fatigue);"],
      reponses: ["6\n8"],
      faux: [
        { t: "6\n6", non: "La fatigue n'est pas rangée une fois pour toutes : elle se recalcule à chaque lecture." },
        { t: "3\n4", non: "Tu as les heures. La fatigue compte double." },
        { t: "6\n2", non: "<code>+=</code> ajoute aux heures d'avant." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Trois heures, puis une de plus.",
        "Une lecture, un calcul.",
        "Chaque fois : toutes les heures, multipliées par deux."
      ],
      reussite: "Ça monte, et ça ne redescend jamais. Dehors, Untel tient grand ouvert depuis hier soir, tout seul, face au Vague entier.",
      trouve: "<code>get</code> : ça se lit comme une case, ça se calcule à chaque fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Agrafe te tend sa plume. Pas la grande, qui affirme : la petite, qui promet et qui tient. Dans le blanc de l'acte, il y a juste la place d'un mot. « Clic. »",
      demande: "Écris la classe <code>PorteMauve</code>, qui étend <code>Porte</code> : sa méthode <code>fermer</code> rend \"clic\".",
      montre: ["abstract class Porte {", "  saluer(): string { return \"toc toc\"; }", "  abstract fermer(): string;", "}"],
      reponses: [
        "class PorteMauve extends Porte {\n  fermer(): string {\n    return \"clic\";\n  }\n}",
        "class PorteMauve extends Porte {\n  override fermer(): string {\n    return \"clic\";\n  }\n}",
        "class PorteMauve extends Porte {\n  fermer() {\n    return \"clic\";\n  }\n}",
        "class PorteMauve extends Porte {\n  override fermer() {\n    return \"clic\";\n  }\n}"
      ],
      faux: [
        { t: "class PorteMauve implements Porte {\n  fermer(): string {\n    return \"clic\";\n  }\n}", non: "Tu promets tout sans rien hériter : il faudrait récrire aussi <code>saluer</code>. Pars du modèle, avec l'autre mot." },
        { t: "class PorteMauve extends Porte {\n}", non: "Le blanc est toujours blanc." },
        { t: "class PorteMauve extends Porte {\n  abstract fermer(): string;\n}", non: "Tu remets à plus tard, toi aussi. C'est maintenant qu'il faut le remplir." },
        { t: "class PorteMauve extends Porte {\n  fermer(): string {\n    \"clic\";\n  }\n}", non: "Le mot est écrit, mais jamais rendu." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "toc toc, clic", dans: ["abstract class Porte {", "  saluer(): string { return \"toc toc\"; }", "  abstract fermer(): string;", "}", "@", "const untel: Porte = new PorteMauve();", "console.log(untel.saluer() + \", \" + untel.fermer());"] },
      indices: [
        "Le mot-clé, le nom, le mot qui veut dire « étend », le modèle.",
        "Une seule méthode à l'intérieur : celle qui manque.",
        "Elle rend un texte de quatre lettres."
      ],
      reussite: "L'encre sèche. L'acte est complet, pour la première fois. Il tremble un peu dans ta main."
    }
  ],
  fin: "Il ne reste qu'à le porter au bout du pont, et à le lire à voix haute. Vous sortez par la fenêtre. La brume est déjà dans la cour. Elle a effacé les pavés, puis la grille, puis le mot « grille ».",
  acquis: "Tu sais promettre, compléter un modèle, et faire passer un calcul pour une case.",
  suite: "À quatre, on ne passera pas. Il faut se séparer : Agrafe par le treuil, Colvert par les airs, Tison et toi par le quai. Chacun sa sacoche. Et rien d'essentiel ne doit se perdre en route."
};
