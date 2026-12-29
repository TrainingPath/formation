/* Leçon 19 — « La Frontière du Vague », épisode 19 : les types mappés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Pour chaque case",
  decor: "guichet-rouage",
  avant: "Tout ce que le Vague avait avalé remonte d'un coup sur le pont. Et personne n'a de papiers.",
  debut: "Des dragons qui ne savent plus s'ils ont des ailes. Des mages sans nom. Une fanfare qui a oublié ses instruments. Quatre cents passants grelottent dehors, et la presse à formulaires est cassée : il lui manque un rouage. Tison en trouve un, et l'emboîte. Tison ne se demande plus d'où ça vient.",
  but: "Fais tourner la presse : un formulaire entre, un autre en sort, case par case.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Pour chaque case », dit la notice. C'est tout. La presse prend un modèle, passe sur ses cases l'une après l'autre, et les recopie en changeant ce qu'on veut. D'abord : que personne ne soit obligé de tout savoir.",
      demande: "Quel réglage rend toutes les cases facultatives ?",
      montre: ["type Peutetre<T> = { @ };", "type Passant = { nom: string; ailes: number };", "const mage: Peutetre<Passant> = { ailes: 0 };", "console.log(mage.ailes + \" aile, nom inconnu\");"],
      choix: [
        { t: "[C in T]?: T[C]", non: "<code>T</code> est le formulaire entier. On passe sur ses <em>clés</em>." },
        { t: "[C in keyof T]: T[C]", non: "C'est une photocopie. Le nom y reste obligatoire." },
        { t: "[C in keyof T]?: C", non: "Chaque case contiendrait son propre nom : <code>ailes</code> vaudrait « ailes »." },
        { t: "[C in keyof T]?: T[C]", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "0 aile, nom inconnu" },
      indices: [
        "Pour chaque clé <code>C</code>, parmi les clés de <code>T</code>.",
        "Ce qu'on met dans la case reste ce qu'il y avait dans la même case de <code>T</code>.",
        "Et le signe de ce qui peut manquer se colle devant les deux-points."
      ],
      reussite: "Clac, clac, clac. Quarante formulaires à la minute. Un mage se souvient qu'il n'a pas d'ailes, et en pleure de soulagement.",
      trouve: "<code>[C in keyof T]</code> : pour chaque case, on en fabrique une."
    },
    {
      type: "toucher", code: true,
      recit: "Dehors, il fait noir, les passants écrivent au charbon, sur leurs genoux. Tout ce qu'ils rendent est du texte. Même les nombres. La presse s'adapte.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Passant = { nom: string; ailes: number };", non: "Le modèle de départ : un texte, un nombre." },
        { t: "type EnTexte<T> = { [C in keyof T]: string };", non: "Mêmes cases, mais du texte dans chacune." },
        { t: "const propre: Passant = { nom: \"Philibert\", ailes: 2 };", non: "Recopié au propre, avec un vrai nombre." },
        { t: "const charbon: EnTexte<Passant> = { nom: \"Philibert\", ailes: \"deux, je crois\" };", non: "Du texte partout, comme prévu." },
        { t: "const melange: EnTexte<Passant> = { nom: \"Philibert\", ailes: 2 };", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Le second modèle garde les cases, et change ce qu'on met dedans.",
        "Dans ce modèle-là, que contient <code>ailes</code> ?",
        "Cherche un nombre là où il faudrait du texte."
      ],
      reussite: "« Deux, je crois. » Philibert compte dans son dos. « Deux, confirme-t-il. J'en suis à peu près sûr. »",
      trouve: "On peut garder les cases, et changer ce qu'il y a dedans."
    },
    {
      type: "toucher", code: true,
      recit: "Certains reviennent : ils se souviennent d'autre chose. Or leurs premiers formulaires sont gravés, et la presse ne sait que graver. Il existe un tout petit signe pour <em>enlever</em>.",
      demande: "Quel réglage retire la gravure ?",
      montre: ["type Grave = { readonly nom: string };", "type Corrigeable<T> = { @ [C in keyof T]: T[C] };", "const fiche: Corrigeable<Grave> = { nom: \"Phil… ?\" };", "fiche.nom = \"Philibert\";", "console.log(fiche.nom);"],
      choix: [
        { t: "readonly", non: "Tu graves une deuxième fois." },
        { t: "!readonly", non: "Ce signe promet, il n'enlève rien. Et il ne se met pas ici." },
        { t: "-readonly", oui: true },
        { t: "+readonly", non: "Le plus ajoute. C'est déjà gravé." }
      ],
      preuve: { lang: "typescript", sortie: "Philibert" },
      indices: [
        "On ne veut pas ajouter le mot, on veut l'ôter.",
        "Un signe de calcul, collé devant.",
        "Celui de la soustraction."
      ],
      reussite: "Philibert barre « Phil », écrit « Philibert », et relit son nom à voix haute, trois fois, de plus en plus fort.",
      trouve: "Un <code>-</code> devant <code>readonly</code> ou <code>?</code> les enlève."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier modèle : la fiche de contrôle. Les mêmes cases que le formulaire, quel qu'il soit, mais dans chacune, un oui ou un non. « Vérifié. Pas vérifié. » Agrafe en rêvait.",
      demande: "Écris le type générique <code>Controle&lt;T></code> : les cases de <code>T</code>, avec un <code>boolean</code> dans chacune. Appelle la clé <code>C</code>.",
      reponses: ["type Controle<T> = {\n  [C in keyof T]: boolean;\n};"],
      faux: [
        { t: "type Controle<T> = {\n  [C in T]: boolean;\n};", non: "On passe sur les <em>clés</em> de <code>T</code> : il manque un mot." },
        { t: "type Controle<T> = {\n  [C in keyof T]: T[C];\n};", non: "C'est une photocopie du formulaire. On veut un oui ou un non dans chaque case." },
        { t: "type Controle = {\n  [C in keyof T]: boolean;\n};", non: "<code>T</code> ? Il faut l'annoncer, entre chevrons, après le nom." },
        { t: "type Controle<T> = {\n  C: boolean;\n};", non: "Une seule case, qui s'appelle C. Il faut la boucle, entre crochets." },
        { t: "type Controle<T> = Record<keyof T, boolean>;", marche: true, non: "Juste aussi, bravo ! Mais ce soir, la presse veut la boucle écrite en toutes lettres." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "nom vérifié : true, ailes vérifiées : false", dans: ["@", "type Passant = { nom: string; ailes: number };", "const c: Controle<Passant> = { nom: true, ailes: false };", "console.log(\"nom vérifié : \" + c.nom + \", ailes vérifiées : \" + c.ailes);", "// @ts-expect-error", "const oubli: Controle<Passant> = { nom: true };", "// @ts-expect-error", "const faux: Controle<Passant> = { nom: \"oui\", ailes: false };"] },
      indices: [
        "Le nom, la lettre entre chevrons, le signe égal, puis des accolades.",
        "Dans les accolades, une seule ligne, qui commence par un crochet.",
        "Pour chaque clé parmi les clés de <code>T</code>, deux-points, le type du oui ou non."
      ],
      reussite: "La fiche de contrôle sort, encore chaude. Agrafe coche une case. Elle ferme les yeux, une seconde. C'était très bien."
    }
  ],
  fin: "Quatre cents formulaires en une nuit. Chacun a retrouvé au moins une case : un nom, une couleur, un cri. Le rouage saute de son axe et te tombe dans la main, fumant. « Ils m'ont dit merci, souffle-t-il. En face. C'est la première fois. »",
  acquis: "Tu sais fabriquer un type à partir d'un autre, case par case.",
  suite: "Reste à les faire passer. Quatre cents passants sur un pont prévu pour trente, la brume aux talons, un seul guichet. Au beau milieu, un panneau vient de pousser. Il a deux flèches."
};
