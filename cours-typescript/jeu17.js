/* Leçon 17 — « La Frontière du Vague », épisode 17 : typeof, accès indexé, types dérivés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "L'empreinte de la clé",
  decor: "guichet-moule",
  avant: "La clé de la grande porte est tombée dans le Vague. Untel affirme qu'il l'a été, un mardi. Et Maître Flou voudrait décider de ce qu'il sera.",
  debut: "Décrire une clé de mémoire, dent par dent, c'est le meilleur moyen d'en oublier une. « N'écrivez rien, dit Untel. Prenez l'empreinte. » Il se concentre, et le voilà moule. La clé est là, en creux, avec toutes ses dents.",
  but: "Refais la clé à partir de l'objet, sans jamais le décrire deux fois.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On a une chose, et on veut son type. Le recopier à la main, ce serait l'écrire deux fois, donc se tromper une fois sur deux. Il y a un mot pour prendre une empreinte.",
      demande: "Quelle écriture prend le type de <code>cle</code> ?",
      montre: ["const cle = { dents: 5, metal: \"cuivre\" };", "type Cle = @;", "const double: Cle = { dents: 5, metal: \"laiton\" };", "console.log(double.metal);"],
      choix: [
        { t: "cle", non: "C'est une valeur. À cet endroit, on attend un type." },
        { t: "typeof cle", oui: true },
        { t: "keyof typeof cle", non: "Tu n'aurais que les noms des cases : « dents », « metal »." },
        { t: "\"object\"", non: "C'est la réponse du <code>typeof</code> de JavaScript, pendant le programme. Ici, il travaille sur les types, et il est bien plus précis." }
      ],
      preuve: { lang: "typescript", sortie: "laiton" },
      indices: [
        "Tu connais déjà ce mot, dans les <code>if</code>.",
        "Dans un type, il donne la forme complète d'une valeur.",
        "Le mot, puis le nom de la valeur."
      ],
      reussite: "Cinq dents, un métal : la forme y est tout entière. « Ça chatouille », dit le moule.",
      trouve: "Dans un type, <code>typeof</code> prend l'empreinte d'une valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le forgeron veut savoir quels métaux sont permis, et rien d'autre. Tout est déjà dans la fiche de la clé : il suffit de piocher la bonne case.",
      demande: "Pioche dans <code>Cle</code> le type de la case <code>metal</code>, sans rien recopier.",
      montre: ["type Cle = { dents: number; metal: \"cuivre\" | \"laiton\" };", "type Metal = @;"],
      reponses: ["Cle[\"metal\"]"],
      faux: [
        { t: "Cle.metal", non: "Le point, c'est pour les valeurs. Pour piocher dans un type, on met des crochets." },
        { t: "Cle[metal]", non: "Le nom de la case est un texte exact : entre guillemets." },
        { t: "\"cuivre\" | \"laiton\"", marche: true, non: "Juste, mais recopié. Le jour où l'on permettra l'argent, ta copie n'en saura rien." },
        { t: "keyof Cle", non: "Ce sont les noms des cases. On veut ce qu'il y a dans l'une d'elles." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Le forgeron prend du laiton", dans: ["@", "const m: Metal = \"laiton\";", "console.log(\"Le forgeron prend du \" + m);", "const juste: Egal<Metal, \"cuivre\" | \"laiton\"> = true;"] },
      indices: [
        "Ça ressemble à la lecture d'une case d'objet.",
        "Le nom du type, puis des crochets.",
        "Dans les crochets, le nom de la case, comme un texte."
      ],
      reussite: "Le forgeron souffle sur sa braise. Sa braise, c'est Tison.",
      trouve: "<code>Type[\"case\"]</code> : le type d'une seule case."
    },
    {
      type: "toucher", code: true,
      recit: "En attendant, on affiche le tarif de la porte. Une seule liste, en vrai, avec les prix. La liste des passants permis en découle. Colvert se présente. Il précise : « Facteur. »",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "const TARIFS = { dragon: 8, mage: 5, canard: 0 } as const;", non: "L'unique liste. Tout le reste en découle." },
        { t: "type Passant = keyof typeof TARIFS;", non: "De droite à gauche : la valeur, son type, puis ses clés." },
        { t: "function payer(p: Passant): number { return TARIFS[p]; }", non: "La clé existe forcément : on peut lire le prix." },
        { t: "console.log(payer(\"canard\"));", non: "Zéro pièce. Il est vexé, mais il est au tarif." },
        { t: "console.log(payer(\"facteur\"));", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Les passants permis sont les clés de l'objet.",
        "Lis les trois clés.",
        "Il y a un métier qui n'y figure pas."
      ],
      reussite: "Colvert prend le crayon et ajoute <code>facteur: 0</code> dans l'objet. Aussitôt, il passe. Personne n'a touché au type : il a suivi tout seul.",
      trouve: "Une seule liste à tenir : le type en découle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière dent. Au fond du moule, une liste figée des sortes de dents. Il faut un type qui veuille dire « l'une d'elles », et qui ne soit écrit nulle part en double.",
      demande: "Écris le type <code>Dent</code> : l'une des valeurs de <code>DENTS</code>, sans recopier aucun mot.",
      montre: ["const DENTS = [\"haute\", \"basse\", \"creuse\"] as const;"],
      reponses: ["type Dent = typeof DENTS[number];", "type Dent = (typeof DENTS)[number];"],
      faux: [
        { t: "type Dent = \"haute\" | \"basse\" | \"creuse\";", marche: true, non: "Juste aujourd'hui, faux demain : à la première dent ajoutée, tes deux listes se contrediront." },
        { t: "type Dent = DENTS[number];", non: "<code>DENTS</code> est une valeur. Prends d'abord son empreinte." },
        { t: "type Dent = typeof DENTS;", non: "Ça, c'est toute la liste. On veut une dent." },
        { t: "type Dent = keyof typeof DENTS;", non: "Les clés d'une liste, ce sont ses numéros et ses méthodes. On veut ce qu'il y a dans les cases." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "haute, creuse, haute", dans: ["const DENTS = [\"haute\", \"basse\", \"creuse\"] as const;", "@", "const cle: Dent[] = [\"haute\", \"creuse\", \"haute\"];", "console.log(cle.join(\", \"));", "const juste: Egal<Dent, \"haute\" | \"basse\" | \"creuse\"> = true;"] },
      indices: [
        "D'abord l'empreinte de la liste.",
        "Ensuite, on pioche dans une case, comme pour le métal.",
        "Pour dire « n'importe quelle case d'une liste », on met entre crochets le type des numéros."
      ],
      reussite: "La clé sort du moule, brûlante. Tison la plonge dans son thé."
    }
  ],
  fin: "La grande porte se ferme d'un clac, la brume dehors. Untel rouvre le moule, étonné qu'on ne l'ait pas gardé. « Vous ne m'avez pas demandé de rester clé. — Tu aurais voulu ? » Il cherche. On ne lui avait jamais demandé.",
  acquis: "Tu sais tirer un type d'une valeur, et ne plus rien écrire deux fois.",
  suite: "Le soir même, une montagne de papier bloque l'entrée. Le Conseil exige le dossier d'Untel, complet, en quatre exemplaires, tous différents, avant l'aube. Première case : NATURE. Obligatoire."
};
