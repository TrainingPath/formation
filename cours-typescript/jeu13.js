/* Leçon 13 — « La Frontière du Vague », épisode 13 : any, sa contagion, unknown.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Le dernier tiroir",
  decor: "guichet-cle",
  avant: "Quelqu'un, au poste, rattrape tout le monde. Il vient de rendre à la capitaine Agrafe la clé d'un tiroir fermé depuis dix ans.",
  debut: "« Je sais où est la fuite, dit Agrafe. Je crois que je l'ai toujours su. » Elle n'a pas besoin de tourner la clé : la clé tourne toute seule. Dans le tiroir, un laissez-passer écrit de sa main, un soir de neige. À la case « nature », trois lettres : <code>any</code>.",
  but: "Comprends comment trois lettres peuvent ouvrir toute une frontière.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu poses le papier sur une lettre ordinaire, pour voir. TypeScript, d'habitude si bavard, se tait. Il se tait à toutes les lignes. C'est ça qui fait peur.",
      demande: "TypeScript n'a rien refusé. À quelle ligne le programme tombe-t-il ?",
      choix: [
        { t: "const colis: any = \"une lettre\";", non: "Tout entre dans ce type-là, un texte comme le reste." },
        { t: "console.log(colis.toUpperCase());", non: "C'est vraiment un texte : ça marche, par chance." },
        { t: "console.log(colis.length);", non: "Un texte a une longueur. Encore un coup de chance." },
        { t: "console.log(colis.toFixed(2));", oui: true },
        { t: "console.log(colis.ce.que.tu.veux);", non: "TypeScript laisse passer ça aussi ! Mais le programme sera déjà par terre." }
      ],
      preuve: { lang: "typescript", sortie: "UNE LETTRE\n10", exception: "toFixed is not a function" },
      indices: [
        "Oublie le papier : que contient vraiment <code>colis</code> ?",
        "Un texte sait faire certaines choses, et pas d'autres.",
        "Une des lignes demande deux chiffres après la virgule."
      ],
      reussite: "Ce papier ne dit pas « je ne sais pas ». Il dit « ne regardez plus ». Et ce soir-là, Agrafe n'a plus regardé.",
      trouve: "Avec ces trois lettres, TypeScript ne regarde plus rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Mais il n'est passé qu'une fois, dit Tison. Un seul papier, ça ne fait pas une fuite. » Tu suis du doigt le chariot, puis les caisses, puis ce qu'il y a dedans.",
      demande: "Quel type TypeScript devine-t-il pour <code>poids</code> ? Écris-le.",
      montre: ["const chariot: any = { caisses: [{ poids: 12 }] };", "const caisses = chariot.caisses;", "const premiere = caisses[0];", "const poids = premiere.poids;     // type deviné : …"],
      reponses: ["any"],
      faux: [
        { t: "number", non: "En vrai, c'est bien un nombre. Mais TypeScript a cessé de regarder dès la première ligne." },
        { t: "unknown", non: "Celui-là serait prudent. Ici, plus personne ne l'est." },
        { t: "undefined", non: "La case existe, et elle contient 12. On demande ce que TypeScript en sait." }
      ],
      preuve: { lang: "typescript", dans: ["const chariot: any = { caisses: [{ poids: 12 }] };", "const poids = chariot.caisses[0].poids;", "const juste: Egal<typeof poids, @> = true;"] },
      indices: [
        "Ce qu'on tire d'une chose jamais contrôlée n'est pas contrôlé non plus.",
        "Ça passe du chariot aux caisses, et ainsi de suite.",
        "Regarde le papier de la première ligne."
      ],
      reussite: "Le chariot, puis chaque caisse, puis tout ce qu'elles contiennent. C'est contagieux. Et depuis dix ans, au poste, quelqu'un pousse gentiment le chariot.",
      trouve: "La voilà, la fuite : tout ce qu'il touche n'est plus contrôlé."
    },
    {
      type: "toucher", code: true,
      recit: "« Il existait pourtant un papier honnête, soupire Agrafe. Je l'ignorais. » Celui-là dit : « Je ne sais pas encore. » On laisse entrer, mais on ne touche à rien avant d'avoir regardé.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "let colis: unknown = \"une lettre\";", non: "Tout peut entrer, avec ce papier-là aussi." },
        { t: "colis = 13;", non: "Il accepte tout ce qu'on y met." },
        { t: "console.log(colis);", non: "Afficher sans rien supposer, c'est permis." },
        { t: "if (typeof colis === \"string\") { console.log(colis.toUpperCase()); }", non: "On a regardé d'abord : dans le <code>if</code>, c'est un texte, prouvé." },
        { t: "console.log(colis.toUpperCase());", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true },
      indices: [
        "Entrer est libre. Se servir demande une preuve.",
        "Deux lignes mettent en majuscules. Une seule a posé la question avant.",
        "Cherche celle qui se sert sans demander."
      ],
      reussite: "Les deux papiers laissent tout entrer. Mais avec le second, rien ne ressort sans avoir été regardé.",
      trouve: "<code>unknown</code> : tout entre, mais on regarde avant de toucher."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu réécris la consigne du quai, celle qu'il aurait fallu coller au mur ce soir de neige. Une chose arrive, on ignore laquelle. On regarde. Ensuite seulement, on s'en occupe.",
      demande: "Si <code>colis</code> est un texte, rends-le en majuscules. Sinon, rends \"à ouvrir\".",
      montre: ["function examiner(colis: unknown): string {", "  @", "}"],
      reponses: [
        "if (typeof colis === \"string\") { return colis.toUpperCase(); }\nreturn \"à ouvrir\";",
        "return typeof colis === \"string\" ? colis.toUpperCase() : \"à ouvrir\";",
        "if (typeof colis === \"string\") { return colis.toUpperCase(); } else { return \"à ouvrir\"; }",
        "if (typeof colis !== \"string\") { return \"à ouvrir\"; }\nreturn colis.toUpperCase();"
      ],
      faux: [
        { t: "return colis.toUpperCase();", non: "Tu touches avant d'avoir regardé." },
        { t: "if (colis === \"string\") { return colis.toUpperCase(); }\nreturn \"à ouvrir\";", non: "Tu demandes si c'est écrit « string » dessus, pas si c'est un texte." },
        { t: "if (typeof colis === \"string\") { return colis.toUpperCase(); }", non: "Et si ce n'est pas un texte ? La fonction a promis une réponse." },
        { t: "if (colis) { return colis.toUpperCase(); }\nreturn \"à ouvrir\";", non: "Il y a quelque chose, d'accord. Mais quoi ?" }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "UNE LETTRE\nà ouvrir\nà ouvrir", dans: ["@", "console.log(examiner(\"une lettre\"));", "console.log(examiner(13));", "console.log(examiner({ poids: 12 }));"] },
      indices: [
        "La question d'abord : quelle est sa nature ?",
        "Le mot de JavaScript qui donne la nature, comparé à <code>\"string\"</code>.",
        "Dans le <code>if</code>, on rend les majuscules. Après, la phrase de secours."
      ],
      reussite: "Trois lignes. « C'était aussi simple que ça », dit Agrafe. Elle ne parle pas du code."
    }
  ],
  fin: "« Il neigeait. Il grelottait au milieu du pont. À la question <em>nature de l'objet</em>, il n'a pas su répondre. Il ne sait pas ce qu'il est. » Elle lisse le papier. Nom : Untel. Nature : <code>any</code>. Signé : Agrafe. « J'ai écrit n'importe quoi. Pour qu'il puisse entrer. »",
  acquis: "Tu sais ce que <code>any</code> éteint, et ce que <code>unknown</code> demande.",
  suite: "« Tison, le registre des prêts. Je veux savoir combien ils sont. » Une chaise, une lampe, un nid… Vingt choses mauves, peut-être, dans l'ombre du poste. Tison remonte dix ans de colonnes. Arrivé en bas, il se met à trembler."
};
