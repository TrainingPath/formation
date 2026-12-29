/* Leçon 18 — « La Frontière du Vague », épisode 18 : Partial, Pick, Omit, Record, Readonly.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "En quatre exemplaires",
  decor: "guichet-crayon",
  avant: "Le Conseil exige le dossier d'Untel avant l'aube, en quatre exemplaires, tous différents. Et il faut y dire ce qu'il est.",
  debut: "Un formulaire pour le Conseil, un pour le public, un pour les tarifs, un pour les corrections. Tison propose de tout recopier. « On en écrit un seul, dit Agrafe. Les trois autres en découlent. » Untel tient le crayon. Pour être exact, il <em>est</em> le crayon.",
  but: "Tire tous les formulaires d'un seul, et remplis celui d'Untel.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Trois cases : nom, nature, couleur. Il connaît la dernière. Pour les autres, il tremble, et la mine casse. Il faudrait un formulaire où l'on ait le droit de ne pas savoir.",
      demande: "Quel type permet de ne remplir qu'une case ?",
      montre: ["type Dossier = { nom: string; nature: string; couleur: string };", "const untel: @ = { couleur: \"mauve\" };", "console.log(\"Cases remplies : \" + Object.keys(untel).length);"],
      choix: [
        { t: "Dossier", non: "Trois cases, trois obligations. La mine casse encore." },
        { t: "Required<Dossier>", non: "C'est le contraire : tout y devient obligatoire." },
        { t: "Readonly<Dossier>", non: "On ne peut plus rien y corriger, et il manque toujours deux cases." },
        { t: "Partial<Dossier>", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "Cases remplies : 1" },
      indices: [
        "Les mêmes cases, mais toutes facultatives.",
        "TypeScript est livré avec cette transformation.",
        "Son nom anglais veut dire « partiel »."
      ],
      reussite: "Le droit de ne pas savoir. Untel s'appuie sur la ligne, et s'écrit : <em>mauve</em>. Il souligne deux fois.",
      trouve: "<code>Partial</code> : les mêmes cases, toutes facultatives."
    },
    {
      type: "toucher", code: true,
      recit: "L'exemplaire du public sera punaisé sur la porte. Tout peut y figurer, sauf la note d'Agrafe, celle du soir de neige.",
      demande: "Quel type garde tout, sauf la note ?",
      montre: ["type Dossier = { nom: string; couleur: string; note: string };", "const affiche: @ = { nom: \"Untel\", couleur: \"mauve\" };", "console.log(affiche.nom + \", \" + affiche.couleur);"],
      choix: [
        { t: "Pick<Dossier, \"note\">", non: "Celui-là garde ce que tu nommes. Tu n'afficherais QUE la note." },
        { t: "Omit<Dossier, \"note\">", oui: true },
        { t: "Partial<Dossier>", non: "La note y serait facultative, donc encore possible. Elle ne doit pas exister du tout." },
        { t: "Exclude<Dossier, \"note\">", non: "Celui-là retire un choix d'une union, pas une case d'un formulaire." }
      ],
      preuve: { lang: "typescript", sortie: "Untel, mauve", dans: ["@", "// @ts-expect-error", "const fuite = affiche.note;"] },
      indices: [
        "Deux outils : l'un nomme ce qu'on garde, l'autre ce qu'on enlève.",
        "Ici, on nomme ce qu'on enlève.",
        "Son nom ressemble à « omettre »."
      ],
      reussite: "Agrafe plie la note en deux, et la met avec son papier à elle.",
      trouve: "<code>Pick</code> dit ce qu'on garde, <code>Omit</code> ce qu'on enlève."
    },
    {
      type: "toucher", code: true,
      recit: "L'exemplaire des tarifs : un prix par sorte de passant, et personne d'oublié. L'an dernier, on avait oublié les mages. Ils en parlent encore.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Passant = \"dragon\" | \"mage\" | \"facteur\";", non: "Trois sortes de passants. Colvert a relu." },
        { t: "const vieux: Record<string, number> = { dragon: 8 };", non: "Ici, n'importe quel texte sert de clé : personne ne vérifie qu'il ne manque rien." },
        { t: "const neuf: Record<Passant, number> = { dragon: 8, mage: 5, facteur: 0 };", non: "Trois sortes, trois prix." },
        { t: "const brouillon: Record<Passant, number> = { dragon: 8, facteur: 0 };", oui: true },
        { t: "console.log(neuf.mage);", non: "La clé existe : on peut lire." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Avec des clés exactes, il faut une valeur pour chacune.",
        "Compte les prix, ligne par ligne.",
        "Quelqu'un risque encore de se vexer."
      ],
      reussite: "« Il manque <code>mage</code>. » Cette année, l'honneur est sauf, et la caisse aussi.",
      trouve: "<code>Record&lt;Cles, Valeur></code> : une valeur pour chaque clé, sans oubli."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier, pour le Conseil : tout le dossier, moins la note, et sous verre. Personne ne doit pouvoir y toucher en route. Surtout pas quelqu'un avec une grande plume.",
      demande: "Écris le type <code>Copie</code> : tout <code>Dossier</code> sauf <code>note</code>, et rien n'y est modifiable.",
      montre: ["type Dossier = { nom: string; couleur: string; note: string };"],
      reponses: ["type Copie = Readonly<Omit<Dossier, \"note\">>;", "type Copie = Omit<Readonly<Dossier>, \"note\">;", "type Copie = Readonly<Pick<Dossier, \"nom\" | \"couleur\">>;", "type Copie = Readonly<Pick<Dossier, \"couleur\" | \"nom\">>;"],
      faux: [
        { t: "type Copie = Omit<Dossier, \"note\">;", non: "La note n'y est plus, mais une plume pourrait encore corriger le reste." },
        { t: "type Copie = Readonly<Dossier>;", non: "Sous verre, oui, mais avec la note bien en vue." },
        { t: "type Copie = Omit<Readonly<Dossier, \"note\">>;", non: "Les bons outils, avec la case au mauvais endroit : c'est celui qui enlève qui a besoin de son nom." },
        { t: "type Copie = Readonly & Omit<Dossier, \"note\">;", non: "Ces outils s'emboîtent : l'un se met dans les chevrons de l'autre." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Untel, mauve", dans: ["type Dossier = { nom: string; couleur: string; note: string };", "@", "const c: Copie = { nom: \"Untel\", couleur: \"mauve\" };", "console.log(c.nom + \", \" + c.couleur);", "// @ts-expect-error", "const fuite = c.note;", "function flou() {", "  // @ts-expect-error", "  c.nom = \"Évêque\";", "}"] },
      indices: [
        "Deux transformations, l'une dans l'autre.",
        "D'abord enlever la note. Ensuite, mettre le tout en lecture seule.",
        "La seconde entoure la première : son nom, un chevron, et tout le reste dedans."
      ],
      reussite: "Quatre exemplaires, un seul original. Agrafe est si fière qu'elle les agrafe ensemble. Puis elle les dégrafe."
    }
  ],
  fin: "À l'aube, le dossier part. À la case « nature », rien, et c'est permis. À la case « couleur », <em>mauve</em>. Et tout en bas, au crayon, une case que personne n'avait prévue : « se souvient d'une planche, et d'un merci ». Tison éternue. Une poussière, dit-il.",
  acquis: "Tu sais tirer plusieurs types d'un seul, au lieu de les recopier.",
  suite: "Colvert décolle avec le dossier. Il revient aussitôt, blanc comme une oie. « Il y a du monde sur le pont. » Combien ? « Tout le monde. » Tout ce que le Vague avait avalé remonte d'un coup. Personne n'a de papiers."
};
