/* Leçon 6 — « La Frontière du Vague », épisode 6 : les unions, typeof, et le piège du zéro.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Frontière du Vague",
  titre: "Œuf ou caillou",
  decor: "guichet-nid",
  avant: "Le pont est levé, la brume a reculé. Reste le treizième œuf, que son marchand appelait un caillou, et qui se rapproche des lampes dès qu'on a le dos tourné.",
  debut: "« Nature de l'objet ? » demande Agrafe. Personne ne sait. Un caillou, on le jette dans le ravin. Un œuf, surtout pas. En attendant, il est posé dans un nid, au bout du comptoir. Qui a mis un nid là ? « Ici, dit Agrafe, il ne manque jamais rien. »",
  but: "Découvre ce que c'est, sans le casser.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur le papier, elle écrit « texte ou nombre » : le marchand note tantôt un nom, tantôt un numéro. Tant qu'on ne sait pas lequel, on n'a droit qu'à ce que les deux savent faire.",
      demande: "<code>marque</code> est de type <code>string | number</code>. Quelle ligne TypeScript refuse-t-il ?",
      choix: [
        { t: "console.log(marque);", non: "Afficher, ça marche avec tout." },
        { t: "console.log(marque.toString());", non: "Les textes comme les nombres savent le faire." },
        { t: "console.log(marque === 13);", non: "Poser la question ne coûte rien : la réponse pourrait être oui." },
        { t: "console.log(marque.toUpperCase());", oui: true }
      ],
      preuve: { lang: "typescript", refuse: true, dans: ["function lire(marque: string | number) {", "@", "}", "lire(\"caillou\");"] },
      indices: [
        "Imagine d'abord que c'est un texte, puis que c'est un nombre.",
        "Une des lignes n'a de sens que dans un seul des deux cas.",
        "Peut-on mettre 13 en majuscules ?"
      ],
      reussite: "« Et si c'est un nombre ? » dit Agrafe. On ne crie pas sur un nombre. Pour aller plus loin, il faudra une preuve.",
      trouve: "Sur « ceci ou cela », on n'a droit qu'à ce qui vaut pour les deux."
    },
    {
      type: "toucher", code: true,
      recit: "« Eh bien, demandons-lui ! dit Tison. Si c'est un texte, c'est un nom. Sinon, il ne reste que le numéro. » Agrafe le regarde avec un respect tout neuf.",
      demande: "Quelle question faut-il poser ?",
      montre: ["function decrire(marque: string | number): string {", "  if (@) {", "    return \"nom \" + marque.toUpperCase();", "  }", "  return \"numéro \" + marque.toFixed(0);", "}", "console.log(decrire(\"caillou\") + \", \" + decrire(13));"],
      choix: [
        { t: "marque === \"string\"", non: "Tu demandes si c'est écrit « string » dessus." },
        { t: "typeof marque === \"number\"", non: "Alors c'est au numéro qu'on ferait des majuscules. Relis la ligne du dessous." },
        { t: "typeof marque === \"string\"", oui: true },
        { t: "marque", non: "« Y a-t-il quelque chose ? » Oui. Mais quoi ? On n'a rien appris sur sa nature." }
      ],
      preuve: { lang: "typescript", sortie: "nom CAILLOU, numéro 13" },
      indices: [
        "Un mot de JavaScript donne la nature d'une valeur.",
        "Dans ce bloc, on veut être sûr d'avoir un texte.",
        "Il répond par un mot entre guillemets."
      ],
      reussite: "Dans le <code>if</code>, TypeScript sait que c'est un texte. Après, qu'il ne reste que le nombre. « Il a suivi ! » s'extasie Tison. Il parle de lui.",
      trouve: "Une question, et le type se resserre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur le caillou, le thermomètre dit zéro. « Zéro degré, donc rien, donc pas vivant », conclut Tison. Il a même écrit le programme. Le ravin est juste à côté. Relis bien.",
      demande: "Qu'affiche ce programme ?",
      montre: ["function verdict(degres: number | undefined): string {", "  if (degres) { return \"vivant\"; }", "  return \"au ravin\";", "}", "console.log(verdict(38));", "console.log(verdict(0));"],
      reponses: ["vivant\nau ravin"],
      faux: [
        { t: "vivant\nvivant", non: "Ce serait juste ! Mais dans un <code>if</code>, tous les nombres ne comptent pas pour vrai." },
        { t: "au ravin\nau ravin", non: "38 compte bien pour vrai." },
        { t: "vivant\nundefined", non: "La fonction rend toujours un des deux textes." }
      ],
      preuve: { lang: "typescript" },
      indices: [
        "Un <code>if</code> sur un nombre demande : « est-ce que ça compte pour vrai ? »",
        "Un seul nombre courant compte pour faux.",
        "C'est justement celui du thermomètre."
      ],
      reussite: "Zéro degré, c'est une température. Un dragon des glaces, par exemple, est à zéro degré toute sa vie. Tison pose le caillou très doucement. « J'allais le <em>jeter</em> », dit-il.",
      trouve: "Dans un <code>if</code>, zéro compte comme rien. C'est un piège."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dedans, on gratte. Il faut un thermomètre qui réponde pour de bon : zéro, c'est une mesure ; pas de mesure du tout, c'est autre chose.",
      demande: "Écris la condition qui n'écarte que l'absence de mesure.",
      montre: ["function mesurer(degres: number | undefined): string {", "  if (@) { return degres + \" degrés\"; }", "  return \"aucune mesure\";", "}"],
      reponses: ["degres !== undefined", "undefined !== degres", "typeof degres === \"number\"", "typeof degres !== \"undefined\"", "degres != undefined"],
      faux: [
        { t: "degres", non: "C'est le piège de Tison : zéro passerait pour une absence." },
        { t: "degres !== 0", non: "C'est l'inverse : zéro, on veut le garder." },
        { t: "degres === undefined", non: "Là, tu gardes justement les cas où il n'y a rien." },
        { t: "degres >= 0", non: "Peut-on comparer une mesure qui n'existe pas ? TypeScript dit non. Et les dragons des glaces descendent parfois à moins dix." },
        { t: "degres !== \"undefined\"", non: "Sans guillemets : ce n'est pas un texte." }
      ],
      preuve: { lang: "typescript", affiche: true, sortie: "38 degrés\n0 degrés\naucune mesure", dans: ["@", "console.log(mesurer(38));", "console.log(mesurer(0));", "console.log(mesurer(undefined));"] },
      indices: [
        "Ne demande pas « est-ce que ça compte pour vrai ? », mais « est-ce que ça manque ? »",
        "Le mot de JavaScript pour ce qui n'a jamais été rempli.",
        "La mesure, le signe « différent de » à trois caractères, et ce mot."
      ],
      reussite: "Zéro degré, et vivant. À ce mot, la coquille se fend."
    }
  ],
  fin: "Crac. Une patte. Un museau bleu. Le caillou était un œuf de dragon des glaces, et son habitant ressemble à une virgule, avec un point au-dessus. « Point-Virgule », décide Agrafe, bouleversée. Il lui mord son tampon.",
  acquis: "Tu sais manier « ceci ou cela », et resserrer un type par une bonne question.",
  suite: "Point-Virgule a faim, soif et sommeil, dans le désordre. Il lui faut un biberon, puis une couverture, puis un lit. À chaque fois, il suffit de se retourner. Cette fois, même Agrafe fronce les sourcils."
};
