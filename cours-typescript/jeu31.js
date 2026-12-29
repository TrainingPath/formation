/* Leçon 31 — « La Frontière du Vague », épisode 31 : la migration, et le dernier any.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Une chaise pour Untel",
  decor: "pont",
  avant: "Untel est reparti dans le Vague, faute de nature déclarée. En relisant tout ce qu'il savait faire, Agrafe vient de comprendre qu'on s'était trompé de mot.",
  debut: "Vous courez sur le pont remis à neuf, jusqu'à la dernière planche. Dans les bras d'Agrafe, tous les vieux papiers du poste, ceux d'avant la loi. « On les reprend un par un. Sans rien changer à ce qu'ils font. Et on finira par le sien. »",
  but: "Remplace les derniers <code>any</code> du royaume.",
  etapes: [
    {
      type: "toucher",
      recit: "Trente papiers, qui s'appellent les uns les autres. Le vent essaie de les prendre. Si l'on commence par le mauvais, on héritera des erreurs de tous ceux dont il dépend.",
      demande: "Par lequel commencer ?",
      choix: [
        { t: "<code>index.ts</code>, qui appelle tous les autres : on verra tout d'un coup.", non: "Tu verras tout, oui : toutes les erreurs de tous les autres. Garde-le pour la fin." },
        { t: "Le plus gros : ce sera fait.", non: "C'est le plus long à finir, et on ne voit rien avancer. Commence par une victoire." },
        { t: "Tous à la fois, et on en profite pour récrire ce qui est laid.", non: "Changer l'écriture et le comportement en même temps : au premier souci, on ne saura pas lequel des deux est coupable." },
        { t: "<code>poids.ts</code>, une petite fonction qui n'appelle personne.", oui: true }
      ],
      indices: [
        "Un papier qui dépend des autres hérite de leurs erreurs.",
        "On part donc de ceux qui ne dépendent de rien.",
        "Des feuilles, vers la racine."
      ],
      reussite: "Le plus petit d'abord. Agrafe pose sa patte sur les vingt-neuf autres. Le vent attendra.",
      trouve: "Des feuilles vers la racine, sans changer ce que fait le code."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est vieux, celui-là. On y pesait les sacoches du courrier. Il marchait très bien : il suffisait que personne ne se trompe jamais.",
      demande: "Par quel type précis remplacer <code>any</code> ?",
      montre: ["// avant : function peser(sacoches: any): number", "function peser(sacoches: @): number {", "  return sacoches.reduce((total, s) => total + s.poids, 0);", "}", "console.log(peser([{ poids: 2 }, { poids: 3 }]) + \" kilos\");"],
      reponses: ["{ poids: number }[]", "Array<{ poids: number }>", "readonly { poids: number }[]", "ReadonlyArray<{ poids: number }>"],
      faux: [
        { t: "{ poids: number }", non: "Ça, c'est une sacoche. La fonction en reçoit plusieurs." },
        { t: "number[]", non: "Une liste de nombres ? Le programme leur demande leur <code>poids</code>." },
        { t: "unknown", non: "Prudent, mais ici on sait très bien ce qu'on attend. Dis-le." },
        { t: "any", non: "C'est justement celui qu'on enlève. D'ailleurs, sous la loi, <code>total</code> et <code>s</code> n'auraient plus de type." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "5 kilos" },
      indices: [
        "<code>reduce</code> : c'est donc une liste.",
        "De quoi ? Regarde ce qu'on demande à chaque élément.",
        "La forme d'une sacoche, entre accolades, suivie de crochets."
      ],
      reussite: "Un de moins. Puis dix, puis vingt. Tison lit, tu écris, Agrafe tamponne. À chaque papier refait, la brume s'éclaircit un peu.",
      trouve: "Un type précis vaut mieux qu'un <code>any</code>, chaque fois qu'on sait."
    },
    {
      type: "toucher", code: true,
      recit: "L'avant-dernier : la règle du pont lui-même. <em>Tout ce qui vient du Vague est…</em> Et un trou, brûlé par une braise. Il faut un mot honnête : quelque chose arrive, on ne sait pas encore quoi, et on va regarder.",
      demande: "Quel type dit exactement cela ?",
      montre: ["function accueillir(chose: @): string {", "  if (typeof chose === \"string\") { return \"Bienvenue, \" + chose; }", "  return \"On va regarder\";", "}", "console.log(accueillir(\"Suie\"));", "console.log(accueillir(42));"],
      choix: [
        { t: "any", non: "« N'importe quoi » : on ne regarderait plus. C'est par là que tout a commencé." },
        { t: "string", non: "Rien que des textes ? Le Vague a plus d'imagination que ça." },
        { t: "unknown", oui: true },
        { t: "never", non: "« Personne, jamais. » C'est un mur. On garde un pont." }
      ],
      preuve: { lang: "typescript", sortie: "Bienvenue, Suie\nOn va regarder", dans: ["@", "const juste: Egal<Parameters<typeof accueillir>[0], unknown> = true;"] },
      indices: [
        "Tout peut entrer, mais on regarde avant de toucher.",
        "Tu l'as appris devant un tiroir ouvert.",
        "« Inconnu », en anglais."
      ],
      reussite: "Au bout du pont, sur le vieux panneau, on lisait LE VAGUE. Agrafe gratte la peinture, et récrit : PAS ENCORE CONNU. De loin, ça ressemble presque à une invitation.",
      trouve: "Ce qui vient de là-bas n'est pas « n'importe quoi ». C'est « pas encore connu »."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il n'en reste qu'un. Dix ans, trois lettres, deux fois. Quelque chose manque, on le lui confie, et il devient exactement cela. Jamais autre chose. Jamais abîmé. Agrafe te tend la plume. « À vous. »",
      demande: "Récris le papier d'Untel, sans aucun <code>any</code> : ce qui manque, quel que soit son type, entre et ressort intact.",
      montre: ["// le vieux papier :", "// function remplacer(manque: any): any { return manque; }"],
      reponses: [
        "function remplacer<T>(manque: T): T {\n  return manque;\n}",
        "const remplacer = <T>(manque: T): T => manque;"
      ],
      faux: [
        { t: "function remplacer(manque: unknown): unknown {\n  return manque;\n}", non: "On saurait qu'il rend quelque chose, sans savoir quoi. Il mérite mieux : il n'a jamais rien oublié." },
        { t: "function remplacer(manque: string): string {\n  return manque;\n}", non: "Et le soir où il manquera un nombre, ou une planche ? Il a su être tout." },
        { t: "function remplacer(manque: T): T {\n  return manque;\n}", non: "La lettre, il faut l'annoncer : entre chevrons, juste après le nom." },
        { t: "function remplacer<T>(manque: T): any {\n  return manque;\n}", non: "Il en reste un ! À la sortie. C'est exactement là qu'était la fuite." },
        { t: "function remplacer<T>(manque: T): T {\n  return any;\n}", non: "Rends ce qu'on t'a confié. C'est tout ce qu'il a toujours fait." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "UNE CHAISE\n42.0", dans: ["@", "console.log(remplacer(\"une chaise\").toUpperCase());", "console.log(remplacer(42).toFixed(1));", "// @ts-expect-error", "const faux = () => remplacer(42).toUpperCase();", "const juste: Egal<ReturnType<typeof remplacer<boolean>>, boolean> = true;"] },
      indices: [
        "Un soir, tu as construit un monte-charge qui rendait exactement ce qu'on y posait.",
        "Une place vide, annoncée une fois, puis utilisée deux fois.",
        "Le nom, la lettre entre chevrons, ce qui entre, ce qui sort. Et le corps ne change pas."
      ],
      reussite: "Ce n'est pas « n'importe quoi ». C'est « exactement ce qu'il faut, et rien d'abîmé ». Agrafe tamponne si fort que tout le pont résonne. Dans la brume, quelqu'un a levé la tête."
    }
  ],
  decorFin: "guichet-assis",
  fin: "Il relit son papier. « Et ça veut dire quoi, <code>T</code> ? — Qu'on ne vous le demandera plus, dit Agrafe. On regardera ce que vous faites. » Au poste, Untel cherche ce qui manque. Tout est là. Alors tu vas prendre une chaise, une vraie, en bois. « Asseyez-vous. »",
  acquis: "Tu sais reprendre un projet entier, et remplacer chaque <code>any</code> par un mot juste. Le cours est fini.",
  suite: "Agrafe compte les planches, comme chaque soir. Elle recompte. « Il n'en manque pas une », dit-elle, et sa voix déraille un peu. Sur le comptoir, un formulaire à ton nom. La case « nature » a disparu. Il reste une ligne : <em>Sait faire</em>. Elle est déjà bien remplie."
};
