/* Leçon 15 — « La Frontière du Vague », épisode 15 : les génériques.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Ce qu'on lui prête, il le rend",
  decor: "guichet-mouchoir",
  avant: "Toutes les choses mauves du poste n'en faisaient qu'une : Untel, entré il y a dix ans avec un papier qui ne contrôle rien. Il vient de parler.",
  debut: "On lui demande ce qu'il est. « Ce que vous voudrez. » Ce qu'il aime. « Et vous ? » Agrafe renonce, et passe au plus urgent : réparer la fuite. D'abord, le monte-charge, qu'il fait marcher depuis dix ans. On y pose une théière ; il en sort « quelque chose ».",
  but: "Construis un monte-charge qui rende exactement ce qu'on lui confie.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une machine par sorte d'objet ? Il en faudrait mille. Une seule machine qui ne regarde rien ? C'est la fuite. Agrafe a trouvé une troisième façon, au bas d'une vieille notice : une place vide, qu'on remplit à chaque voyage.",
      demande: "Qu'est-ce qui sort, pour que la théière reste une théière ?",
      montre: ["function premier<T>(liste: T[]): @ {", "  return liste[0];", "}", "const nom = premier([\"théière\", \"lampe\"]);", "console.log(nom?.toUpperCase());"],
      choix: [
        { t: "any", non: "Il sort « quelque chose », et plus personne ne vérifie. C'est l'ancien monte-charge." },
        { t: "string | undefined", non: "Et le jour où on y met des nombres ? Cette machine ne connaîtrait que les textes." },
        { t: "T[]", non: "Toute la liste ? On n'en sort qu'un." },
        { t: "T | undefined", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "THÉIÈRE", dans: ["@", "// @ts-expect-error", "const nombre: number | undefined = premier([\"théière\"]);"] },
      indices: [
        "Ce qui sort est de la même nature que ce qui est dans la liste.",
        "Cette nature, la fonction l'appelle par une lettre, entre chevrons.",
        "Et si la liste est vide ? Ajoute l'absence."
      ],
      reussite: "Des textes entrent, un texte sort. Des nombres entrent, un nombre sort. La même machine, sans rien deviner de travers.",
      trouve: "<code>&lt;T></code> : une place vide, remplie à chaque appel."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Deuxième essai : deux objets d'un coup, chacun dans son casier. Personne ne dit à la machine ce qu'on y met. Elle regarde, et elle s'en souvient.",
      demande: "Quel type TypeScript devine-t-il pour <code>casiers</code> ? Écris-le.",
      montre: ["function ensemble<A, B>(a: A, b: B): [A, B] { return [a, b]; }", "const casiers = ensemble(\"théière\", 3);     // type deviné : …"],
      reponses: ["[string, number]"],
      faux: [
        { t: "[A, B]", non: "Ce sont les places vides. À cet appel-là, TypeScript y a mis de vrais types." },
        { t: "[number, string]", non: "Le premier casier a reçu la théière. L'ordre compte." },
        { t: "(string | number)[]", non: "Ce serait une liste en vrac. Ici, chaque casier garde sa nature." },
        { t: "[\"théière\", 3]", non: "Presque trop précis : pour un paramètre ordinaire, TypeScript retient la nature, pas la valeur." }
      ],
      preuve: { lang: "typescript", dans: ["function ensemble<A, B>(a: A, b: B): [A, B] { return [a, b]; }", "const casiers = ensemble(\"théière\", 3);", "const juste: Egal<typeof casiers, @> = true;"] },
      indices: [
        "La fonction rend une paire, entre crochets.",
        "<code>A</code> est remplacé par la nature du premier argument, <code>B</code> par celle du second.",
        "Un texte, puis un nombre."
      ],
      reussite: "Elle n'a rien confondu. « Moi, dit le mouchoir, quand on me met deux choses dans les mains, je deviens un plateau. »",
      trouve: "TypeScript remplit les places vides tout seul, d'après les arguments."
    },
    {
      type: "toucher", code: true,
      recit: "Et si le monte-charge se coince ? Il doit rendre soit ce qu'on lui a confié, soit une excuse. Une boîte-réponse, qui marche pour tout ce qu'on y met.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Reponse<T> = { ok: true; valeur: T } | { ok: false; excuse: string };", non: "Deux fiches : la chose, ou l'excuse. La nature de la chose reste à remplir." },
        { t: "const a: Reponse<string> = { ok: true, valeur: \"théière\" };", non: "On attendait un texte, et le voilà." },
        { t: "const b: Reponse<number> = { ok: false, excuse: \"coincé\" };", non: "Quelle que soit la chose attendue, une excuse est un texte." },
        { t: "const c: Reponse<number> = { ok: true, valeur: \"théière\" };", oui: true },
        { t: "console.log(a.ok, b.ok);", non: "Les deux fiches ont cette case." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Entre les chevrons, on dit ce que doit contenir <code>valeur</code>.",
        "Une excuse est toujours un texte.",
        "Une des boîtes promet un nombre et livre autre chose."
      ],
      reussite: "« J'ai dit un nombre », fait la machine. C'est la première fois qu'elle a de la conversation.",
      trouve: "Un type aussi peut avoir une place vide : <code>Reponse&lt;T></code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le plus simple, et le plus important : le plateau lui-même. Quelque chose monte, et arrive en haut comme il est parti. Pas « quelque chose ». Lui.",
      demande: "Écris la fonction générique <code>monter</code> : elle reçoit une <code>chose</code> de type <code>T</code>, et la rend telle quelle, avec le même type.",
      reponses: ["function monter<T>(chose: T): T {\n  return chose;\n}", "const monter = <T>(chose: T): T => chose;"],
      faux: [
        { t: "function monter(chose: T): T {\n  return chose;\n}", non: "<code>T</code> ? Personne ne l'a présenté. Annonce-le entre chevrons, juste après le nom." },
        { t: "function monter(chose: any): any {\n  return chose;\n}", non: "Il en sort « quelque chose ». C'est la fuite." },
        { t: "function monter(chose: unknown): unknown {\n  return chose;\n}", non: "Prudent, mais oublieux : en haut, il faudrait rouvrir chaque colis pour savoir ce que c'est." },
        { t: "function monter<T>(chose: T) {\n  return chose;\n}", marche: true, non: "Ça monte ! Écris aussi ce qui sort : c'est toute la promesse de cette machine." },
        { t: "function monter<T>(chose: T): T {\n  chose;\n}", non: "C'est monté, et resté coincé en haut. Il faut le rendre." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "THÉIÈRE\n3.0", dans: ["@", "console.log(monter(\"théière\").toUpperCase());", "console.log(monter(3).toFixed(1));", "// @ts-expect-error", "const faux = () => monter(3).toUpperCase();", "// @ts-expect-error", "const texte: string = monter(3);"] },
      indices: [
        "Le nom de la fonction, puis la lettre entre chevrons.",
        "Cette même lettre sert deux fois encore : pour ce qui entre, et pour ce qui sort.",
        "Le corps tient en une ligne."
      ],
      reussite: "La théière monte. La théière arrive. Agrafe la soulève, regarde dessous, la repose. « Intacte », dit-elle, comme on dit « miracle »."
    }
  ],
  fin: "Untel demande s'il peut essayer. Il monte, mouchoir. Il redescend, mouchoir. Il se regarde dans la vitre, longtemps. D'habitude, on le prête, et il revient autre chose. « Encore », dit-il. Il fait onze voyages.",
  acquis: "Tu sais écrire une fonction qui marche pour tout, sans rien oublier de ce qu'on lui donne.",
  suite: "Minuit. Colvert tombe du toit, hors d'haleine. « Le Conseil sait, pour le papier ! Ils envoient quelqu'un le régulariser ! » On frappe. Une plume immense, une perruque : Maître Flou. Il serre la main du portemanteau. Vous n'avez pas de portemanteau."
};
