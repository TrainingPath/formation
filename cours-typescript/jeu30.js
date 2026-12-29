/* Leçon 30 — « La Frontière du Vague », épisode 30 : declare, les fichiers .d.ts, décrire sans posséder.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Description d'un absent",
  decor: "pont",
  avant: "La loi stricte a chassé Untel, faute de nature déclarée. Point-Virgule propose d'écrire au moins ce qu'il savait faire.",
  debut: "Décrire quelqu'un qui n'est pas là. Dire ce qu'il sait faire, sans prétendre l'avoir sous la main. Ça existe : Agrafe sort un cahier où chaque ligne commence de la même façon. <em>Il existe, ailleurs. Voici sa forme.</em> Elle taille trois crayons. Un seul aurait suffi.",
  but: "Écris la description d'Untel, sans rien inventer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première ligne. Il savait remplacer ce qui manquait. On ne sait pas comment, et on n'a pas à l'écrire. Il faut juste un mot, devant, pour dire : ce n'est pas ici, mais ça existe.",
      demande: "Quel mot met-on devant ?",
      montre: ["@ function remplacer(manque: string): string;", "", "const essai = () => remplacer(\"une chaise\").toUpperCase();", "console.log(\"Décrit.\");"],
      choix: [
        { t: "export", non: "Ça partage une fonction qu'on a. Celle-ci n'a pas de corps : TypeScript la réclame." },
        { t: "declare", oui: true },
        { t: "abstract", non: "C'est pour les méthodes d'un modèle à compléter. Ici, on ne complétera rien." },
        { t: "async", non: "Ça dit qu'il faudra attendre. Ce qui est vrai, mais ce n'est pas la question." }
      ],
      preuve: { lang: "typescript", sortie: "Décrit." },
      indices: [
        "On ne construit rien, on annonce.",
        "C'est le verbe de la douane.",
        "« Avez-vous quelque chose à… ? »"
      ],
      reussite: "« Rien à déclarer ? » C'était la première question d'Agrafe à chaque passant. À lui, elle ne l'avait jamais posée.",
      trouve: "<code>declare</code> : ça existe ailleurs, voici sa forme."
    },
    {
      type: "toucher", code: true,
      recit: "Chacun apporte sa ligne. Colvert : sa couleur. Agrafe : la forme d'un soir. Tison veut raconter la planche, avec les détails, les cris et la musique. Dans ce cahier-là, c'est interdit.",
      demande: "Touche la ligne qui n'a pas sa place dans une description.",
      choix: [
        { t: "declare const COULEUR: string;", non: "Une valeur, et son type. On ne dit pas laquelle : c'est une forme." },
        { t: "interface Soir { quoi: string; numero: number }", non: "Une forme pure. Elle est chez elle." },
        { t: "declare function remplacer(manque: string): Soir;", non: "Ce qui entre, ce qui sort. Rien de plus." },
        { t: "declare function merci(): void { console.log(\"merci\"); }", oui: true },
        { t: "declare class Untel { soirs: Soir[]; rendre(quoi: string): string; }", non: "Ses cases, ses gestes, et aucun corps." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Une description annonce, elle ne fait rien.",
        "Cherche des accolades qui <em>exécutent</em> quelque chose.",
        "Laquelle essaie d'afficher un mot ?"
      ],
      reussite: "« On ne peut pas l'écrire ici, dit Agrafe doucement. Il faudra le lui dire. » Tison range sa feuille dans sa couronne.",
      trouve: "Une description n'a pas de corps : que des formes."
    },
    {
      type: "toucher", code: true,
      recit: "Le cahier est ouvert sur le comptoir. Tout y est exact. Il manque toujours une chaise. Tison s'approche, et lit la première ligne à voix haute. Comme on appelle quelqu'un.",
      demande: "TypeScript n'a rien refusé. À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "declare function remplacer(manque: string): string;", non: "Cette ligne s'efface à la douane. Elle ne fait rien, ni bien, ni mal." },
        { t: "console.log(\"Il manque une chaise\");", non: "Ça, tout le monde peut le voir." },
        { t: "console.log(remplacer(\"une chaise\"));", oui: true },
        { t: "console.log(\"Merci\");", non: "Personne n'arrive jusqu'à ce mot-là." }
      ],
      preuve: { lang: "typescript", sortie: "Il manque une chaise", exception: "remplacer is not defined" },
      indices: [
        "La description s'efface avec les autres types.",
        "Que reste-t-il, une fois le programme lancé ?",
        "Quelle ligne appelle quelqu'un qui n'est pas là ?"
      ],
      reussite: "Rien. Décrire quelqu'un ne le fait pas venir. Tison relit quand même, une deuxième fois, un peu plus bas.",
      trouve: "Une déclaration est une promesse : personne ne la vérifie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors on fait les choses bien. Un cahier entier à son nom, pour qu'ailleurs, un jour, on sache comment lui demander. Une seule fonction. La sienne.",
      demande: "Déclare le module \"untel\". Il exporte la fonction <code>remplacer</code>, qui reçoit <code>manque</code> (string) et rend un texte.",
      reponses: [
        "declare module \"untel\" {\n  export function remplacer(manque: string): string;\n}",
        "declare module \"untel\" {\n  function remplacer(manque: string): string;\n}"
      ],
      faux: [
        { t: "declare module \"untel\";", non: "La porte de secours : tout ce qui viendra de lui sera <code>any</code>. On sait où ça mène." },
        { t: "module \"untel\" {\n  export function remplacer(manque: string): string;\n}", non: "Il manque le mot qui dit : ça existe, ailleurs." },
        { t: "declare module \"untel\" {\n  export function remplacer(manque: string) {\n    return manque;\n  }\n}", non: "Pas de corps ici. On ne prétend pas savoir comment il faisait." },
        { t: "declare module untel {\n  export function remplacer(manque: string): string;\n}", non: "Le nom d'un module qu'on importe est un texte : entre guillemets." }
      ],
      preuve: { lang: "typescript", sortie: "", dans: ["// --- untel.d.ts ---", "@", "// --- poste.ts ---", "type Geste = typeof import(\"untel\").remplacer;", "const juste: Egal<ReturnType<Geste>, string> = true;", "const entree: Egal<Parameters<Geste>[0], string> = true;"], options: { skipLibCheck: false } },
      indices: [
        "Deux mots, puis le nom entre guillemets, puis des accolades.",
        "Dans les accolades : une fonction exportée, avec ce qui entre et ce qui sort.",
        "Et rien après, qu'un point-virgule."
      ],
      reussite: "<em>Savait remplacer.</em> Le reste de la page se remplit tout seul : chacun y ajoute un mot en passant."
    }
  ],
  fin: "« Savait être une planche, au bon moment. Savait être un nid. Rendait toujours ce qu'on lui prêtait. » Agrafe relit, et s'arrête. « C'est curieux. À chaque fois, ce qui entre et ce qui sort… c'est pareil. » Elle ôte ses lunettes. Elle les remet. Elle se lève.",
  acquis: "Tu sais décrire du code que tu n'as pas écrit, et ce que vaut une description.",
  suite: "Elle ouvre le dernier tiroir, sort le vieux papier. <code>any</code> entre, <code>any</code> sort. Trois lettres, dix ans. « On ne s'est pas trompés sur lui, dit-elle. On s'est trompés de <em>mot</em>. » Elle a déjà son manteau."
};
