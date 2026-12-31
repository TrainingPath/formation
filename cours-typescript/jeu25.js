/* Leçon 25 — « La Frontière du Vague », épisode 25 : le DOM typé, null, instanceof, les événements.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Un bouton qui n'existe pas",
  decor: "pont-porte",
  avant: "Vous êtes au bout du pont, devant Untel, changé en porte grande ouverte. Autour de lui, un tableau de commandes installé par Maître Flou.",
  debut: "Le tableau clignote. Un bouton FERMER, promet l'étiquette. Une case pour le mot de passe. Un voyant. Maître Flou a tout commandé sur catalogue, sans vérifier ce qu'on lui livrait. La brume passe entre vos jambes, tranquille, comme chez elle.",
  but: "Fais fonctionner le tableau, et donne à la porte une chance de se fermer.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "D'abord, trouver le bouton. On le cherche par son nom. Il est peut-être là, il n'y est peut-être pas. TypeScript, lui, n'a jamais cru aux étiquettes.",
      demande: "Quel type TypeScript devine-t-il pour <code>bouton</code> ? Écris-le.",
      montre: ["const bouton = document.querySelector(\"#fermer\");     // type deviné : …"],
      reponses: ["Element | null", "null | Element"],
      faux: [
        { t: "Element", non: "Et s'il n'y en a pas dans la page ? Le type l'avoue." },
        { t: "HTMLButtonElement", non: "C'est l'étiquette qui le dit. TypeScript n'a lu qu'un nom : il ne sait pas que c'est un bouton." },
        { t: "HTMLButtonElement | null", non: "Le « peut-être rien », oui. Mais rien ne prouve que ce soit un bouton : le type est plus général." },
        { t: "Element | undefined", non: "Le navigateur a son mot à lui pour ce qu'il n'a pas trouvé." }
      ],
      preuve: { lang: "typescript", dans: ["function chercher() {", "  const bouton = document.querySelector(\"#fermer\");", "  const juste: Egal<typeof bouton, @> = true;", "}"] },
      indices: [
        "Un élément de la page, ou bien rien.",
        "Pour l'élément, le nom le plus général, avec une majuscule.",
        "Pour le rien, celui qu'on met exprès."
      ],
      reussite: "Peut-être un élément, peut-être rien. Tu passes la main derrière l'étiquette FERMER. Il n'y a rien.",
      trouve: "Une recherche dans la page peut ne rien trouver."
    },
    {
      type: "toucher", code: true,
      recit: "La case du mot de passe, elle, existe. Est-ce vraiment une case où l'on écrit ? Hier, sous l'étiquette CASE, il y avait un bout de fromage.",
      demande: "Quelle question permet d'écrire dedans en toute sécurité ?",
      montre: ["const champ = document.querySelector(\"#mot\");", "if (@) {", "  champ.value = \"clic\";", "}"],
      choix: [
        { t: "champ !== null", non: "Il y a quelque chose, soit. Un fromage, peut-être. <code>value</code> n'existe pas sur n'importe quel élément." },
        { t: "champ instanceof HTMLInputElement", oui: true },
        { t: "typeof champ === \"HTMLInputElement\"", non: "Le <code>typeof</code> de JavaScript ne connaît que quelques mots, comme « object ». Pas celui-là." },
        { t: "champ as HTMLInputElement", non: "Ça, c'est la grande plume : elle affirme, elle ne vérifie pas. Dans un <code>if</code>, <code>champ</code> resterait un inconnu." }
      ],
      preuve: { lang: "typescript", sortie: "", dans: ["function ecrire() {", "@", "}"] },
      indices: [
        "On veut vérifier pour de vrai, pendant le programme.",
        "Le mot qui demande : « es-tu fabriqué par cette classe ? »",
        "L'élément, ce mot, puis la classe des champs de saisie."
      ],
      reussite: "Un vrai champ, cette fois. Tu y écris : <em>clic</em>. Le fromage était dans celui d'à côté.",
      trouve: "<code>instanceof</code> vérifie pour de vrai ce qu'est un élément."
    },
    {
      type: "toucher", code: true,
      recit: "Reste à écouter la porte elle-même. Un coup de patte, une touche : ce n'est pas le même bruit, et chacun raconte des choses différentes. Le bruit de la patte dit où. Celui de la touche dit laquelle.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "const porte = document.getElementById(\"porte\");", non: "Une recherche : l'élément, ou rien." },
        { t: "if (porte === null) { throw new Error(\"pas de porte\"); }", non: "On s'arrête net s'il n'y a rien. Après cette ligne, la porte est certaine." },
        { t: "porte.addEventListener(\"click\", e => console.log(e.clientX));", non: "Un clic sait où il a eu lieu." },
        { t: "porte.addEventListener(\"keydown\", e => console.log(e.key));", non: "Une touche sait comment elle s'appelle." },
        { t: "porte.addEventListener(\"click\", e => console.log(e.key));", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true, dans: ["function ecouter() {", "@", "}"] },
      indices: [
        "D'après le nom de l'événement, TypeScript sait ce qu'il contient.",
        "Un clic vient de la souris, pas du clavier.",
        "Qui demande le nom d'une touche au mauvais endroit ?"
      ],
      reussite: "Tu écoutes au bon endroit. Et, sous le vent, tu l'entends : un tout petit « toc toc ». De l'intérieur du bois.",
      trouve: "Le nom de l'événement dit ce qu'il sait raconter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Colvert a trouvé le vrai bouton, sous le tableau, sans étiquette. S'il manque encore quand on appuiera, tout sera perdu, et personne ne saura pourquoi. Avant d'y toucher, on vérifie, et on parle clairement.",
      demande: "Si <code>bouton</code> vaut <code>null</code>, lance une <code>Error</code> au message \"pas de bouton\".",
      montre: ["const bouton = document.querySelector(\"#fermer\");", "@", "bouton.addEventListener(\"click\", () => console.log(\"clic\"));"],
      reponses: [
        "if (bouton === null) { throw new Error(\"pas de bouton\"); }",
        "if (bouton == null) { throw new Error(\"pas de bouton\"); }",
        "if (!bouton) { throw new Error(\"pas de bouton\"); }",
        "if (bouton === null) throw new Error(\"pas de bouton\");",
        "if (!bouton) throw new Error(\"pas de bouton\");",
        "if (bouton == null) throw new Error(\"pas de bouton\");"
      ],
      faux: [
        { t: "if (bouton === undefined) { throw new Error(\"pas de bouton\"); }", non: "Le navigateur répond par l'autre mot, celui du vide voulu." },
        { t: "if (bouton === null) { console.log(\"pas de bouton\"); }", non: "On l'a dit, et on continue quand même : la ligne suivante tombe. Il faut s'arrêter." },
        { t: "if (bouton === null) { return new Error(\"pas de bouton\"); }", non: "Tu ranges l'erreur dans ta poche. Il faut la lancer." },
        { t: "bouton!;", non: "Encore une promesse en l'air. On a vu ce que ça donne." }
      ],
      preuve: { lang: "typescript", sortie: "", dans: ["function brancher(): void {", "@", "}"] },
      indices: [
        "Une question, puis un arrêt net.",
        "La question compare <code>bouton</code> au vide.",
        "L'arrêt : deux mots anglais, puis <code>Error</code> et son message."
      ],
      reussite: "Il est là. Colvert pose la palme dessus. « Quand vous voulez », dit-il."
    }
  ],
  fin: "Agrafe lit l'acte, de toutes ses forces. La porte frémit. Elle pousse, seule, contre toute la brume du monde. « Clic », dit-elle, tout bas. Ça tient. Une seconde. Deux. Puis les gonds lâchent, et elle tombe de l'autre côté.",
  acquis: "Tu sais demander un élément à une page, et vérifier ce que c'est vraiment.",
  suite: "Le Vague passe par-dessus vos têtes, sans un bruit. Quand il redescend, tu ne vois plus tes mains. « Tison ? » Tout près, quelque chose de petit et de tiède répond : « C'est qui, Tison ? »"
};
