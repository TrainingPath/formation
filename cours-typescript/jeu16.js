/* Leçon 16 — « La Frontière du Vague », épisode 16 : contraindre un générique, keyof.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Au moins un nom",
  decor: "guichet-patere",
  avant: "Untel, l'être sans forme, se cache en portemanteau. Maître Flou, le notaire, vient de lui serrer la main en l'appelant « jeune homme ».",
  debut: "« Régularisons, dit le notaire. Pour être quelqu'un, il faut au moins un nom. » Il a apporté sa machine à étiqueter. Elle avale tout ce qu'on lui tend, réclame le <code>nom</code> d'un caillou, et se bloque en toussant. « Elle est jeune », l'excuse-t-il.",
  but: "Apprends à la machine à exiger un minimum, sans rien perdre du reste.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La place vide accepte tout : c'est son charme, et c'est le problème. Un caillou n'a pas de nom. Il faut prévenir à l'entrée.",
      demande: "Que faut-il écrire entre les chevrons ?",
      montre: ["function etiqueter<@>(x: T): string {", "  return \"Nom : \" + x.nom;", "}", "console.log(etiqueter({ nom: \"Colvert\", lettres: 40 }));"],
      choix: [
        { t: "T", non: "N'importe quoi, donc peut-être un caillou. TypeScript refuse de lui demander son nom." },
        { t: "T: { nom: string }", non: "Pour une place vide, l'exigence ne se dit pas avec deux-points, mais avec un mot." },
        { t: "T extends { nom: string }", oui: true },
        { t: "T = { nom: string }", non: "Ça, c'est ce qu'on met quand personne ne précise. Un caillou pourrait encore entrer." }
      ],
      preuve: { lang: "typescript", sortie: "Nom : Colvert" },
      indices: [
        "On garde la place vide, mais on lui pose une condition.",
        "Le mot est celui des interfaces, quand l'une part de l'autre.",
        "La lettre, le mot, puis la forme minimale."
      ],
      reussite: "Un caillou approche. « Au moins un nom », dit la machine. Le caillou repart, songeur.",
      trouve: "<code>T extends …</code> : n'importe quoi, à condition d'avoir au moins ça."
    },
    {
      type: "toucher", code: true,
      recit: "« Pourquoi des chevrons ? grogne Tison. Il suffisait de demander un objet avec un nom. » Agrafe pose les deux machines côte à côte, et fait passer Colvert dans l'une, puis dans l'autre.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "function simple(x: { nom: string }): { nom: string } { return x; }", non: "La machine de Tison. Elle demande un nom, et rend… quelqu'un qui a un nom." },
        { t: "function fidele<T extends { nom: string }>(x: T): T { return x; }", non: "La machine d'Agrafe : la même exigence, avec de la mémoire." },
        { t: "const facteur = { nom: \"Colvert\", lettres: 40 };", non: "Un facteur, et quarante lettres." },
        { t: "console.log(fidele(facteur).lettres);", non: "Colvert entre, Colvert sort, avec tout son courrier." },
        { t: "console.log(simple(facteur).lettres);", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Les deux machines acceptent Colvert. Regarde ce que chacune promet à la sortie.",
        "L'une promet « le même », l'autre « quelqu'un avec un nom ».",
        "Chez laquelle les quarante lettres sont-elles oubliées ?"
      ],
      reussite: "De la première sort « quelqu'un qui a un nom ». Et les quarante lettres ? « Quelles lettres ? » dit la machine. Colvert manque de s'évanouir.",
      trouve: "La condition est un minimum : tout le reste est gardé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maître Flou veut maintenant la liste des cases, « pour cocher ». Ce qu'il coche, c'est surtout le comptoir. Donne-la-lui, à partir du formulaire.",
      demande: "À quelle union <code>Case</code> est-il égal ? Écris-la.",
      montre: ["type Fiche = { nom: string; annees: number };", "type Case = keyof Fiche;     // c'est-à-dire : …"],
      reponses: ["\"nom\" | \"annees\"", "\"annees\" | \"nom\""],
      faux: [
        { t: "string | number", non: "Ça, c'est ce qu'il y a <em>dans</em> les cases. On demande leurs noms." },
        { t: "nom | annees", non: "Ce sont des textes exacts : il leur faut des guillemets." },
        { t: "\"nom\", \"annees\"", non: "L'un <em>ou</em> l'autre : pas de virgule entre les deux." },
        { t: "string", non: "N'importe quel texte ? Il n'y a que deux cases." }
      ],
      preuve: { lang: "typescript", dans: ["type Fiche = { nom: string; annees: number };", "const juste: Egal<keyof Fiche, @> = true;"] },
      indices: [
        "<em>Key of</em> : « clé de ».",
        "Les noms des cases, comme des textes exacts.",
        "Séparés par la barre qui veut dire « ou »."
      ],
      reussite: "Deux cases. Il en coche trois, dont une sur la manche d'Agrafe.",
      trouve: "<code>keyof</code> donne les noms des cases."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier réglage. La machine doit savoir lire une case, n'importe laquelle, mais une case <em>qui existe</em>. Hier, elle a cherché l'<code>onm</code> de Tison pendant deux heures.",
      demande: "Présente <code>C</code> entre les chevrons : ce doit être une clé de <code>T</code>.",
      montre: ["function lire<T, @>(fiche: T, cle: C): T[C] {", "  return fiche[cle];", "}"],
      reponses: ["C extends keyof T"],
      faux: [
        { t: "C", non: "<code>C</code> pourrait être n'importe quoi, même un caillou. Pose-lui une condition." },
        { t: "C extends T", non: "Une clé n'est pas une fiche. C'est le nom d'une de ses cases." },
        { t: "keyof T", non: "Il manque la lettre : on la présente d'abord, on lui pose la condition ensuite." },
        { t: "C = keyof T", non: "C'est une valeur de secours, pas une exigence. La machine hésite encore." },
        { t: "C extends string", non: "N'importe quel texte passerait, « onm » compris." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "UNTEL depuis 10 ans", dans: ["@", "const fiche = { nom: \"Untel\", annees: 10 };", "console.log(lire(fiche, \"nom\").toUpperCase() + \" depuis \" + lire(fiche, \"annees\").toFixed(0) + \" ans\");", "// @ts-expect-error", "const x = () => lire(fiche, \"onm\");"] },
      indices: [
        "La lettre, le mot de la condition, puis la condition.",
        "La condition : faire partie des clés.",
        "Le mot de l'étape d'avant, appliqué à <code>T</code>."
      ],
      reussite: "« UNTEL, DEPUIS DIX ANS », annonce la machine. Et la réponse suit la clé : un texte pour l'une, un nombre pour l'autre."
    }
  ],
  fin: "« Nom : Untel. Voilà un début ! » Maître Flou remplit la fiche, à moitié sur la fiche. « Pour le reste, laissez faire ma plume. D'un caillou, je fais un évêque. D'un courant d'air, un pont. » Il le dit gentiment. C'est bien ce qui inquiète.",
  acquis: "Tu sais exiger un minimum d'un type, et lire une case qui existe vraiment.",
  suite: "Au matin, la grande porte du poste ne ferme plus. Sa clé est tombée dans le Vague, et personne ne sait combien elle avait de dents. « Moi, si », dit une petite voix. « Je l'ai été. Un mardi. »"
};
