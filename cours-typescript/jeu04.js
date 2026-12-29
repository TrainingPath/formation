/* Leçon 4 — « La Frontière du Vague », épisode 4 : propriétés facultatives, readonly, typage structurel, propriétés en trop.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le facteur a un bec",
  decor: "guichet-boite",
  avant: "Un caillou qui frappe de l'intérieur dort sur le comptoir. Et sur le toit du Dernier Pont, un facteur refuse de descendre.",
  debut: "Il s'appelle Colvert. Il a un bec, des palmes, une casquette, et une lettre urgente dans sa sacoche. « Facteur, dit-il. Pas canard. Facteur. » Agrafe soupire : elle n'a que des formulaires pour canards. Et pour les lettres, il faudrait une boîte. Tiens. Là, près de la porte.",
  but: "Fais entrer le facteur, sans lui faire dire ce qu'il n'est pas.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première case du formulaire : la sacoche. Tout le monde n'en a pas. « Alors c'est facultatif », dit Agrafe, et elle attend de voir si tu sais comment ça s'écrit.",
      demande: "Quelle ligne rend la sacoche facultative ?",
      montre: ["type Voyageur = {", "  nom: string;", "  @", "};", "const tison: Voyageur = { nom: \"Tison\" };", "const colvert: Voyageur = { nom: \"Colvert\", sacoche: \"cuir\" };", "console.log(tison.nom + \" et \" + colvert.nom);"],
      choix: [
        { t: "sacoche: string;", non: "Obligatoire pour tous. Tison n'en a pas : il reste dehors, et il le fait savoir." },
        { t: "sacoche: string?;", non: "Bon signe, mauvaise place : c'est la case qui est facultative, pas le texte." },
        { t: "sacoche?: string;", oui: true },
        { t: "?sacoche: string;", non: "Le nom d'abord, le signe juste après." }
      ],
      preuve: { lang: "typescript", sortie: "Tison et Colvert" },
      indices: [
        "Un point d'interrogation, quelque part.",
        "Il se colle au nom de la case.",
        "Juste avant les deux-points."
      ],
      reussite: "Tison entre sans sacoche, Colvert peut entrer avec. Il descend d'une tuile, méfiant.",
      trouve: "<code>nom?: type</code> : la case peut manquer."
    },
    {
      type: "toucher", code: true,
      recit: "Le nom, on peut le corriger : les facteurs sont parfois anoblis. Le matricule, lui, est gravé sur sa casquette. Il l'a reçu à la naissance. À l'éclosion, corrige Tison. « À la naissance », dit Colvert.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Facteur = { readonly matricule: number; nom: string };", non: "Un formulaire en ordre, avec une case gravée." },
        { t: "const colvert: Facteur = { matricule: 4, nom: \"Colvert\" };", non: "Graver le matricule à la création, c'est le bon moment, et le seul." },
        { t: "colvert.nom = \"Baron Colvert\";", non: "Le nom n'est pas gravé. <code>const</code> n'empêche pas de changer une case." },
        { t: "colvert.matricule = 5;", oui: true },
        { t: "console.log(colvert.matricule);", non: "Lire, on peut toujours." }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Un mot du formulaire protège une des cases.",
        "Protéger une case, c'est interdire de la changer après coup.",
        "Quelle ligne réécrit la case protégée ?"
      ],
      reussite: "« Baron », répète Colvert en regonflant ses plumes. Il descend de trois tuiles d'un coup.",
      trouve: "<code>readonly</code> devant une case : elle est gravée."
    },
    {
      type: "toucher", code: true,
      recit: "Agrafe relit le vieux formulaire. Un canard a un bec, et un cri. C'est tout. Nulle part il n'est écrit qu'un canard doit s'appeler canard. Elle regarde Colvert. Colvert regarde ailleurs.",
      demande: "Qui peut passer par <code>saluer</code> ?",
      montre: ["type Canard = { bec: string; cri: string };", "function saluer(c: Canard) { console.log(c.cri + \" !\"); }", "", "const theiere = { bec: \"cuivre\" };", "const tison = { cri: \"groar\", ailes: 2 };", "const colvert = { bec: \"jaune\", cri: \"coin\", sacoche: \"cuir\" };", "const cloche = { bec: 1, cri: \"ding\" };", "", "saluer(@);"],
      choix: [
        { t: "theiere", non: "Un bec, oui. Mais aucun cri. C'est tout le charme des théières." },
        { t: "tison", non: "Un cri, oui. Pas de bec. Il est vexé qu'on ait hésité." },
        { t: "cloche", non: "Son bec est un nombre, et le formulaire demande un texte." },
        { t: "colvert", oui: true }
      ],
      preuve: { lang: "typescript", sortie: "coin !" },
      indices: [
        "Compare chaque objet, case par case, avec le formulaire.",
        "Il faut au moins ce qui est demandé, avec les bons types.",
        "En avoir plus ne gêne pas."
      ],
      reussite: "« Coin ! » Personne n'a dit que c'était un canard. Il en a la forme, voilà tout. Colvert entre, très digne, sans se retourner.",
      trouve: "TypeScript regarde la forme, jamais le nom."
    },
    {
      type: "toucher", code: true,
      recit: "Un malin en profite. Au lieu d'entrer avec ses affaires, il remplit un formulaire là, sur le comptoir, et y ajoute une case. Sous ses yeux, Agrafe ne tolère rien qui dépasse.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "type Canard = { bec: string; cri: string };", non: "Le vieux formulaire. Rien n'a changé." },
        { t: "const facteur = { bec: \"jaune\", cri: \"coin\", sacoche: \"cuir\" };", non: "Aucun formulaire ici : chacun met dans ses poches ce qu'il veut." },
        { t: "const a: Canard = facteur;", non: "Il arrive tout fait, avec le bec et le cri. Le reste ne regarde personne." },
        { t: "const b: Canard = { bec: \"noir\", cri: \"couac\" };", non: "Écrit sur place, et rien ne dépasse." },
        { t: "const c: Canard = { bec: \"noir\", cri: \"couac\", poids: 900 };", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Deux façons de faire : passer une variable, ou écrire l'objet directement.",
        "L'une des deux est beaucoup plus surveillée.",
        "Un objet écrit sur place, avec une case que le formulaire ne connaît pas."
      ],
      reussite: "« Case inconnue. » Écrit sur place, une case en trop ressemble trop à une faute de frappe. Le malin repart avec ses 900 grammes.",
      trouve: "Un objet écrit directement : aucune case en trop."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans la sacoche, la lettre du Conseil des magiciens : LE VAGUE MONTE. IL Y A UNE FUITE. TROUVEZ-LA. Il n'existe aucun formulaire pour ce genre de courrier. Alors tu en fais un.",
      demande: "Écris le type <code>Lettre</code> : un <code>texte</code> (string), une <code>urgence</code> (number), et un <code>cachet</code> facultatif (string).",
      reponses: ["type Lettre = {\n  texte: string;\n  urgence: number;\n  cachet?: string;\n};"],
      faux: [
        { t: "type Lettre = {\n  texte: string;\n  urgence: number;\n  cachet: string;\n};", non: "Le cachet est devenu obligatoire. Beaucoup de lettres n'en ont pas." },
        { t: "type Lettre = {\n  texte: string;\n  urgence: string;\n  cachet?: string;\n};", non: "L'urgence se mesure : c'est un nombre." },
        { t: "type Lettre {\n  texte: string;\n  urgence: number;\n  cachet?: string;\n}", non: "Il manque un signe entre le nom et l'accolade." },
        { t: "type Lettre = {\n  texte?: string;\n  urgence?: number;\n  cachet?: string;\n};", non: "Tout est facultatif : une enveloppe vide passerait." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "LE VAGUE MONTE (urgence 9)", dans: ["@", "const lettre: Lettre = { texte: \"LE VAGUE MONTE\", urgence: 9 };", "console.log(lettre.texte + \" (urgence \" + lettre.urgence + \")\");", "const mot: Lettre = { texte: \"Bonjour\", urgence: 0, cachet: \"lion\" };", "// @ts-expect-error", "const vide: Lettre = {};", "// @ts-expect-error", "const folle: Lettre = { texte: \"\", urgence: \"très\" };", "function lire(l: Lettre) {", "  // @ts-expect-error", "  return l.cachet.length;", "}"] },
      indices: [
        "Le mot-clé, le nom, le signe égal, puis les trois cases entre accolades.",
        "Une case par ligne : son nom, deux-points, son type, point-virgule.",
        "Le point d'interrogation, seulement pour la dernière."
      ],
      reussite: "Urgence : 9. « Sur combien ? » demande Tison. Personne ne répond."
    }
  ],
  fin: "Colvert a glissé des lettres toute la nuit. La boîte ne déborde jamais. On jurerait qu'elle avale. « Brave boîte », dit-il en partant. Agrafe relit le message du Conseil. « Une fuite ? Chez <em>moi</em> ? » Elle agrafe la lettre au mur. Trois fois.",
  acquis: "Tu sais décrire la forme d'un objet, et tu sais que TypeScript ne regarde qu'elle.",
  suite: "Vers minuit, un craquement. Puis un cri, tout petit, au milieu du pont. Une planche a cédé sous Tison. Il pend par la queue, et la brume lui chatouille déjà les orteils."
};
