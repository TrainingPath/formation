/* Leçon 27 — « La Frontière du Vague », épisode 27 : Promise, async, await, l'erreur inconnue, Promise.all.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Des bouteilles à la brume",
  decor: "vague-bouteille",
  avant: "Tison, Agrafe et Colvert sont retrouvés. Untel, lui, est tombé avec la porte, tout au fond du Vague. Une bouteille vient de te cogner le pied.",
  debut: "Dedans, un mot, à l'encre mauve : « Si vous m'écrivez, je réponds toujours. Il faut seulement attendre. — U. » Alors on écrit. Les bouteilles partent dans le blanc. Les réponses reviennent, plus tard, dans le désordre. Certaines se brisent en route.",
  but: "Parle avec Untel, et apprends à attendre.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Une bouteille n'est pas une réponse : c'est la <em>promesse</em> d'une réponse. Pour savoir ce qu'il y a dedans, il faut d'abord patienter, puis l'ouvrir. Tison secoue la sienne. Ça ne marche pas comme ça.",
      demande: "Quel type TypeScript devine-t-il pour <code>b</code> ? Écris-le.",
      montre: ["async function demander(question: string): Promise<string> { return \"…\"; }", "", "const a = demander(\"Où es-tu ?\");           // Promise<string>", "const b = await demander(\"Où es-tu ?\");     // type deviné : …"],
      reponses: ["string"],
      faux: [
        { t: "Promise<string>", non: "Ça, c'est la bouteille fermée. <code>await</code> attend, puis l'ouvre." },
        { t: "await string", non: "<code>await</code> est un geste, pas un type. Que reste-t-il une fois la bouteille ouverte ?" },
        { t: "unknown", non: "La promesse dit d'avance ce qu'elle contiendra." }
      ],
      preuve: { lang: "typescript", dans: ["async function demander(question: string): Promise<string> { return \"…\"; }", "const b = await demander(\"Où es-tu ?\");", "const juste: Egal<typeof b, @> = true;"] },
      indices: [
        "Regarde ce que promet la fonction.",
        "<code>await</code> retire l'emballage.",
        "Il reste ce qui était entre les chevrons."
      ],
      reussite: "Une réponse, enfin ouverte : « Au fond. » Un temps. « Ce n'est pas grand. Ce n'est pas petit non plus. »",
      trouve: "<code>await</code> ouvre la promesse, et donne ce qu'elle contient."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison lance une bouteille et crie victoire aussitôt. « Elle est arrivée ! » Elle vient à peine de quitter sa patte. TypeScript, pourtant, ne lui a rien reproché.",
      demande: "Qu'affiche ce programme, en deux lignes ?",
      montre: ["async function lancer(): Promise<void> {", "  await new Promise<void>(fini => setTimeout(fini, 1000));", "  console.log(\"plouf\");", "}", "", "lancer();", "console.log(\"Elle est arrivée !\");"],
      reponses: ["Elle est arrivée !\nplouf"],
      faux: [
        { t: "plouf\nElle est arrivée !", non: "Ce serait vrai si on attendait. Cherche le mot qui manque devant <code>lancer()</code>." },
        { t: "Elle est arrivée !", non: "La bouteille finit bien par toucher l'eau, une seconde plus tard." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Personne n'attend la promesse : le programme continue tout de suite.",
        "La bouteille met une seconde à tomber.",
        "Qui parle en premier, alors ?"
      ],
      reussite: "Plouf. « Un oubli, dit Tison. — Le plus courant du monde », dit Agrafe. Et aucun type ne le voit.",
      trouve: "Sans <code>await</code>, on continue sans attendre."
    },
    {
      type: "toucher", code: true,
      recit: "À « As-tu froid ? », il a répondu : « Un peu. » À « Qui es-tu ? », la bouteille est revenue brisée. Et ce qu'on ramasse, quand ça se brise, peut être n'importe quoi.",
      demande: "Touche la ligne que TypeScript refuse.",
      choix: [
        { t: "const froid = await demander(\"As-tu froid ?\");", non: "Attendue, ouverte : c'est un texte." },
        { t: "console.log(froid.toUpperCase());", non: "Un texte se met en majuscules. « UN PEU. »" },
        { t: "try { await demander(\"As-tu peur ?\"); } catch (e) { console.log(e instanceof Error ? e.message : \"brisée\"); }", non: "Il regarde d'abord ce qu'il a ramassé. C'est parfait." },
        { t: "try { await demander(\"Qui es-tu ?\"); } catch (e) { console.log(e.message); }", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true, dans: ["async function demander(question: string): Promise<string> { return question; }", "@"] },
      indices: [
        "On peut lancer n'importe quoi : une erreur, un texte, un nombre.",
        "Dans un <code>catch</code>, TypeScript ne sait donc rien.",
        "Laquelle se sert sans regarder ?"
      ],
      reussite: "On ramasse les éclats avec des gants. Sur l'un d'eux, trois mots : « Je ne sais pas. »",
      trouve: "Dans un <code>catch</code>, on regarde ce qu'on a ramassé avant de s'en servir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le blanc se referme, il reste peu de bouteilles. Tu as deux questions. Si tu attends la réponse de l'une pour lancer l'autre, tu n'auras pas le temps.",
      demande: "Lance <code>demander(\"Où ?\")</code> et <code>demander(\"Comment ?\")</code> en même temps, et range les réponses dans <code>[ou, comment]</code>, avec <code>const</code>.",
      reponses: ["const [ou, comment] = await Promise.all([demander(\"Où ?\"), demander(\"Comment ?\")]);"],
      faux: [
        { t: "const ou = await demander(\"Où ?\");\nconst comment = await demander(\"Comment ?\");", non: "Juste, mais deux fois plus long : la seconde bouteille attend sur le quai que la première revienne." },
        { t: "const [ou, comment] = Promise.all([demander(\"Où ?\"), demander(\"Comment ?\")]);", non: "Les bouteilles sont parties. Il faut encore attendre qu'elles reviennent." },
        { t: "const [ou, comment] = await Promise.all(demander(\"Où ?\"), demander(\"Comment ?\"));", non: "<code>Promise.all</code> veut une seule chose : une liste, entre crochets." },
        { t: "const [ou, comment] = await [demander(\"Où ?\"), demander(\"Comment ?\")];", non: "Attendre une liste n'ouvre pas les bouteilles qui sont dedans. Il y a une fonction pour ça." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "Au fond. Il faudrait qu'on ait besoin de moi.\nTemps d'attente : une seule fois", dans: ["let parties = 0, ensemble = 0;", "async function demander(question: string): Promise<string> {", "  parties++; ensemble = Math.max(ensemble, parties);", "  await new Promise<void>(fini => setTimeout(fini, 1000));", "  parties--;", "  return question === \"Où ?\" ? \"Au fond.\" : \"Il faudrait qu'on ait besoin de moi.\";", "}", "@", "const phrase: string = ou + \" \" + comment;", "console.log(phrase);", "console.log(ensemble === 2 ? \"Temps d'attente : une seule fois\" : \"Temps d'attente : deux fois\");"] },
      indices: [
        "Une fonction de <code>Promise</code> attend toute une liste.",
        "On lui donne les deux appels, entre crochets.",
        "Devant, le mot qui attend. Et à gauche, deux noms entre crochets."
      ],
      reussite: "Deux bouteilles, un seul voyage. La seconde réponse met Agrafe à genoux dans la brume : « Il faudrait qu'on ait besoin de moi. »"
    }
  ],
  fin: "« Et là-bas, lui écrit-on, tu n'as besoin de rien ? — Oh non, répond la dernière bouteille. Ici, il ne manque jamais rien. Il n'y a rien. » Tison arrache la plume, et écrit si fort qu'il troue la page : ON A BESOIN DE TOI.",
  acquis: "Tu sais attendre une réponse, en attendre plusieurs, et ramasser prudemment les éclats.",
  suite: "Au loin, un craquement. Quelque chose de mauve remonte, très vite. Et derrière, tout ce que le Vague avait avalé suit le même chemin, en se bousculant. Au poste, il n'y a plus de guichet. Il faut en ouvrir un. Tout de suite."
};
