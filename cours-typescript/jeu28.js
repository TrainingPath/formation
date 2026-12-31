/* Leçon 28 — « La Frontière du Vague », épisode 28 : la page complète, son état, et une seule porte d'entrée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le guichet de l'aube",
  decor: "pont-ronge",
  avant: "« On a besoin de toi » : Untel remonte du fond du Vague, et tout ce que la brume avait avalé remonte derrière lui. Il n'y a plus de guichet pour les recevoir.",
  debut: "Une planche sur deux tonneaux : voilà le guichet. Agrafe n'a plus de tampon, seulement ses lunettes, et la paire de rechange. Maître Flou est venu aussi, en bonnet de nuit. Il salue la brume. « Que de monde ! » s'extasie-t-il. Pour une fois, il a raison.",
  but: "Ouvre un guichet qui regarde tout ce qui entre, avant l'aube.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un guichet n'est jamais qu'à un endroit de sa journée : il attend, il est en panne, ou il est ouvert. Hier, l'écriteau disait les trois à la fois.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Etat = { phase: \"attente\" } | { phase: \"panne\"; message: string } | { phase: \"ouvert\"; noms: string[] };", non: "Trois moments, et à chacun ses cases." },
        { t: "const a: Etat = { phase: \"attente\" };", non: "On attend. Il n'y a rien d'autre à en dire." },
        { t: "const b: Etat = { phase: \"attente\", noms: [\"Philibert\"] };", oui: true },
        { t: "const c: Etat = { phase: \"ouvert\", noms: [] };", non: "Ouvert, et personne pour l'instant : c'est permis." },
        { t: "const d: Etat = { phase: \"panne\", message: \"trop de brume\" };", non: "Une panne, et sa raison." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Lis le mot de la phase, puis les cases qui l'accompagnent.",
        "Une liste de noms n'existe que dans une des trois phases.",
        "Peut-on avoir déjà des passants, si l'on n'a pas ouvert ?"
      ],
      reussite: "« Pas de passants avant l'ouverture », dit Agrafe à un dragon qui avait déjà une patte sur la planche. La patte recule.",
      trouve: "Un état à la fois, avec ses cases à lui."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "L'écriteau, maintenant. Il doit dire vrai dans tous les cas, même le plus embarrassant : ouvert, et personne. On le teste avant d'ouvrir.",
      demande: "Qu'affiche ce programme ?",
      montre: ["type Etat = { phase: \"panne\"; message: string } | { phase: \"ouvert\"; noms: string[] };", "", "function ecriteau(e: Etat): string {", "  if (e.phase === \"panne\") { return \"Fermé : \" + e.message; }", "  if (e.noms.length === 0) { return \"Ouvert, et personne\"; }", "  return \"Ouvert : \" + e.noms.join(\", \");", "}", "console.log(ecriteau({ phase: \"ouvert\", noms: [] }));", "console.log(ecriteau({ phase: \"ouvert\", noms: [\"Suie\", \"Philibert\"] }));"],
      reponses: ["Ouvert, et personne\nOuvert : Suie, Philibert"],
      faux: [
        { t: "Ouvert :\nOuvert : Suie, Philibert", non: "Une liste vide a droit à sa propre phrase : regarde le deuxième <code>if</code>." },
        { t: "Fermé\nOuvert : Suie, Philibert", non: "Vide ne veut pas dire en panne. La phase dit « ouvert »." },
        { t: "Ouvert, et personne\nOuvert : 2", non: "On n'affiche pas le nombre, on colle les noms." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Suis chaque appel, <code>if</code> après <code>if</code>.",
        "Le premier n'est pas en panne, et sa liste a zéro nom.",
        "Le second va jusqu'à la dernière ligne : les noms, séparés par une virgule et une espace."
      ],
      reussite: "L'écriteau est honnête. C'est rare, chez les écriteaux.",
      trouve: "Prévoir aussi le cas où il n'y a rien à montrer."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque nom accepté s'inscrit sur la page, une ligne après l'autre. On crée la ligne, on y écrit, on l'accroche. Tison tient l'échelle, pour rien : il n'y a pas d'échelle.",
      demande: "Quelle ligne écrit le nom du passant ?",
      montre: ["for (const p of passants) {", "  const ligne = document.createElement(\"li\");", "  @", "  zone.append(ligne);", "}"],
      choix: [
        { t: "ligne.value = p.nom;", non: "<code>value</code>, c'est pour un champ où l'on tape. TypeScript ne l'a pas trouvé sur une ligne de liste." },
        { t: "ligne = p.nom;", non: "Tu remplaces la ligne par un nom. C'est une <code>const</code>, et ce n'est pas un texte." },
        { t: "ligne.textContent = p;", non: "La fiche entière ? On ne montre que le nom." },
        { t: "ligne.textContent = p.nom;", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "", dans: ["function inscrire(zone: HTMLElement, passants: { nom: string }[]) {", "@", "}"] },
      indices: [
        "La ligne est un élément de la page. On veut changer son texte.",
        "La propriété s'appelle « contenu texte », en anglais.",
        "Et ce qu'on y met est un texte : une case du passant."
      ],
      reussite: "Les noms s'alignent. Philibert demande s'il peut relire le sien. Il peut.",
      trouve: "TypeScript connaît chaque élément de la page, et ce qu'il sait faire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voilà la seule porte d'entrée du royaume : tout passe par elle, rien ne passe à côté. Ce qui arrive est inconnu. Parfois, ce n'est même pas une file, juste un cri.",
      demande: "Si <code>brut</code> n'est pas un tableau, rends une liste vide. Sinon, rends ceux que <code>estPassant</code> reconnaît.",
      montre: ["// la garde est déjà écrite : function estPassant(x: unknown): x is Passant", "", "function trier(brut: unknown): Passant[] {", "  @", "}"],
      reponses: [
        "if (!Array.isArray(brut)) { return []; }\nreturn brut.filter(estPassant);",
        "return Array.isArray(brut) ? brut.filter(estPassant) : [];",
        "if (Array.isArray(brut)) { return brut.filter(estPassant); }\nreturn [];",
        "if (!Array.isArray(brut)) return [];\nreturn brut.filter(estPassant);",
        "return !Array.isArray(brut) ? [] : brut.filter(estPassant);",
        "if (!Array.isArray(brut)) { return []; } else { return brut.filter(estPassant); }",
        "if (!Array.isArray(brut)) { return []; }\nreturn brut.filter(x => estPassant(x));"
      ],
      faux: [
        { t: "return brut.filter(estPassant);", non: "Et si c'est un cri, et pas une file ? Demande d'abord si c'est un tableau." },
        { t: "return brut as Passant[];", non: "La grande plume, encore. Cette fois, elle ouvrirait le royaume entier." },
        { t: "if (!Array.isArray(brut)) { return []; }\nreturn brut;", non: "C'est bien une file. Mais qui est dedans ? Personne n'a été regardé." },
        { t: "if (typeof brut !== \"array\") { return []; }\nreturn brut.filter(estPassant);", non: "Pour <code>typeof</code>, une liste est un « object ». Il existe une vraie question pour les tableaux." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Suie, Philibert\npersonne", dans: ["type Passant = { nom: string };", "function estPassant(x: unknown): x is Passant { return typeof x === \"object\" && x !== null && \"nom\" in x && typeof x.nom === \"string\"; }", "@", "console.log(trier([{ nom: \"Suie\" }, null, { nom: 3 }, \"brume\", { nom: \"Philibert\" }]).map(p => p.nom).join(\", \"));", "console.log(trier(\"Aaaah !\").length === 0 ? \"personne\" : \"quelqu'un\");"] },
      indices: [
        "Deux questions, dans l'ordre : est-ce une file ? Et dans la file, qui est en règle ?",
        "Pour la première, <code>Array</code> a une fonction exprès.",
        "Pour la seconde, <code>filter</code>, avec la garde entre les parenthèses."
      ],
      reussite: "Un par un, regardés, inscrits. Personne ne passe à côté. Mais il en arrive toujours, et Agrafe n'a que deux yeux."
    }
  ],
  decorFin: "guichet-lunettes",
  fin: "« Aidez-moi ! » crie-t-elle à Maître Flou. Et elle lui plante ses lunettes de rechange sur le nez. « Regardez, avant de signer ! » Il regarde. Ses mains. La planche. Elle. « Oh, dit-il. Vous avez un <em>bec</em>. » Il s'assied. « Toute ma vie, j'ai cru que le monde était comme ça. Mélangé. »",
  acquis: "Tu sais assembler une page entière, avec une seule porte d'entrée, bien gardée.",
  suite: "Au lever du jour, tout le monde est passé. Le dernier est mauve. « Monsieur, dit le notaire en s'inclinant, je vous ai toujours salué. — Je sais, dit Untel. Vous étiez le seul. » Colvert se pose. Une lettre du Conseil. Cachet rouge."
};
