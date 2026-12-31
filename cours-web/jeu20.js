var JEU = {
  livre: "La Fenêtre de fil",
  titre: "L'hirondelle",
  decor: "clairevoie4",
  decorFin: "chambre",
  avant: "Maître Volet ferme les fenêtres parce qu'il croit que son dragon s'est envolé par l'une d'elles. La preuve du contraire dort aux archives de la toile, très loin d'ici.",
  debut: "Les archives sont à trois jours de marche. Il reste un soir. Mais la Fileuse connaît une hirondelle, qui va partout où mène un fil. Elle s'appelle <code>fetch</code>. Elle rapporte ce qu'on lui demande. Ou bien elle ne rapporte rien, et il vaut mieux l'avoir prévu.",
  but: "Rapporte ce que l'enfant avait dicté. (Dans ce jeu, rien ne sort sur Internet : les réponses de l'hirondelle sont déjà dans la page.)",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "« Elle part tout de suite, et revient plus tard. Alors dis-lui d'avance quoi faire de la réponse. Et ensuite, quoi faire de ce qu'il y a dedans. »",
      demande: "Range la chaîne : partir, ouvrir la réponse, lire l'âge.",
      morceaux: ["fetch(\"https://archives.valbraise/404\")", "  .then(reponse => reponse.json())", "  .then(dictee => console.log(\"Il avait \" + dictee.age + \" ans.\"));"],
      preuve: { lang: "web", reseau: { "https://archives.valbraise/404": { age: 7, souhait: "Que les grands ne le voient pas." } }, sortie: "Il avait 7 ans." },
      indices: ["Rien ne commence avant que l'hirondelle soit partie.", "La réponse arrive fermée : il faut d'abord en sortir le JSON.", "L'âge est dans la dictée, et la dictée est dans la réponse."],
      reussite: "Un battement d'ailes, un coup de vent, et la revoilà. « Il avait sept ans », lit Tison. Elle repart déjà.",
      trouve: "Un premier <code>then</code> ouvre la réponse, un second s'en sert."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Demande-lui aussi l'étagère d'à côté », dit Tison. À cette adresse, il n'y a rien. L'hirondelle revient quand même, très polie, avec un petit papier.",
      demande: "Qu'affiche la console ?",
      montre: ["async function chercher() {", "  try {", "    const reponse = await fetch(\"https://archives.valbraise/999\");", "    console.log(reponse.ok);", "    console.log(reponse.status);", "  } catch (erreur) {", "    console.log(\"perdue en route\");", "  }", "}", "chercher();"],
      reponses: ["false\n404"],
      faux: [
        { t: "perdue en route", non: "Elle est revenue ! « Il n'y a rien ici » est une réponse comme une autre : <code>catch</code> ne bouge pas." },
        { t: "true\n404", non: "<code>ok</code> n'est vrai que quand tout s'est bien passé, de 200 à 299." },
        { t: "false\n500", non: "500, c'est quand le serveur tombe. Ici, il va très bien : c'est l'étagère qui est vide." }
      ],
      preuve: { lang: "web", reseau: {} },
      indices: ["Est-ce que l'hirondelle est revenue ? Oui. Donc, pas de <code>catch</code>.", "<code>ok</code> est vrai ou faux. Ici, on n'a rien trouvé.", "Le code qui veut dire « introuvable », tu l'as sous les yeux depuis vingt jours."],
      reussite: "« 404. Introuvable », lit Tison. Un temps. « Mais… c'est <strong>notre</strong> numéro ! » La Fileuse sourit. « Il voulait une fenêtre que personne ne trouverait. C'est lui qui l'a choisi. »",
      trouve: "404 veut dire « introuvable ». Et ce n'est pas une panne : il faut regarder <code>ok</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Il ne faut pas qu'elle nous rapporte un papier vide en le prenant pour une dictée. » La Fileuse laisse un trou dans la couture, juste après le retour.",
      demande: "Que mettre là, pour écarter une étagère vide ?",
      montre: ["async function lire(adresse) {", "  try {", "    const reponse = await fetch(adresse);", "    @ {", "      throw new Error(\"étagère vide\");", "    }", "    const dictee = await reponse.json();", "    console.log(\"Trouvé : \" + dictee.age + \" ans\");", "  } catch (erreur) {", "    console.log(\"Rien : \" + erreur.message);", "  }", "}"],
      choix: [
        { t: "if (reponse.ok)", non: "À l'envers : tu jettes les bonnes réponses, et tu gardes les vides." },
        { t: "if (!reponse)", non: "Une réponse, il y en a toujours une. C'est son contenu qui peut manquer." },
        { t: "if (reponse.status === 200)", non: "200, c'est quand tout va bien. Et tu jettes la dictée !" },
        { t: "if (!reponse.ok)", oui: true }
      ],
      preuve: { lang: "web", reseau: { "https://archives.valbraise/404": { age: 7, souhait: "Que les grands ne le voient pas." } }, essai: ["lire(\"https://archives.valbraise/404\")", "lire(\"https://archives.valbraise/999\")"], sortie: "Trouvé : 7 ans\nRien : étagère vide" },
      indices: ["On lance une erreur seulement si ça ne va <strong>pas</strong>.", "La réponse sait elle-même si tout s'est bien passé.", "« Non », en JavaScript, c'est un point d'exclamation, devant."],
      reussite: "La bonne étagère passe. La vide est écartée, avec un mot clair. « On respire », dit Tison. L'hirondelle aussi.",
      trouve: "On vérifie <code>reponse.ok</code> avant de lire le JSON."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Maître Volet est revenu s'asseoir sous le cadre. Il ne demande rien. « Dernier voyage, dit la Fileuse à l'hirondelle. Rapporte-nous ses mots. Ses mots exacts. »",
      demande: "Écris la fonction asynchrone <code>lire</code> : elle attend la réponse de <code>adresse</code>, attend son JSON, puis affiche son <code>souhait</code>.",
      montre: ["const adresse = \"https://archives.valbraise/404\";", "@", "lire();"],
      reponses: ["async function lire() {\n  const reponse = await fetch(adresse);\n  const dictee = await reponse.json();\n  console.log(dictee.souhait);\n}"],
      faux: [
        { t: "async function lire() {\n  const reponse = fetch(adresse);\n  const dictee = await reponse.json();\n  console.log(dictee.souhait);\n}", non: "Tu n'as pas attendu l'hirondelle. Tu tiens une promesse, pas une réponse." },
        { t: "async function lire() {\n  const reponse = await fetch(adresse);\n  const dictee = reponse.json();\n  console.log(dictee.souhait);\n}", non: "Le JSON aussi prend son temps. Sans <code>await</code>, tu lis un papier encore plié." },
        { t: "function lire() {\n  const reponse = await fetch(adresse);\n  const dictee = await reponse.json();\n  console.log(dictee.souhait);\n}", non: "Pour avoir le droit d'attendre, la fonction doit être marquée <code>async</code>." },
        { t: "async function lire() {\n  const reponse = await fetch(adresse);\n  console.log(reponse.souhait);\n}", non: "Le souhait n'est pas sur l'enveloppe, il est dedans. Il faut d'abord sortir le JSON." }
      ],
      preuve: { lang: "web", reseau: { "https://archives.valbraise/404": { age: 7, souhait: "Que les grands ne le voient pas." } }, sortie: "Que les grands ne le voient pas." },
      indices: ["Trois lignes dans la fonction, et deux attentes.", "La fonction est marquée <code>async</code>, et chaque attente s'écrit <code>await</code>.", "Attendre <code>fetch</code>, attendre <code>.json()</code>, puis afficher la propriété <code>souhait</code>."],
      reussite: "L'hirondelle se pose sur le cadre, un papier dans le bec. L'encre a soixante-quatre ans. Tison le tend à Maître Volet, sans rien dire. Pour une fois."
    }
  ],
  fin: "« Que les grands ne le voient pas. » C'est son écriture, toute ronde. Il relit. Il relit encore. « Les grands », dit-il enfin. Il se lève, et sa tête touche presque le plafond. Il regarde ses longues mains. « Il n'est pas parti. C'est moi. C'est moi qui ai grandi. »",
  acquis: "Tu sais demander des données à un serveur, et prévoir qu'il n'ait rien à donner.",
  suite: "« Décousez cette règle, je vous en prie. » La Fileuse secoue la tête. « Il ne veut pas. » Sur la toile, Filigrane a écrit quelque chose, tout petit. Tison s'approche pour lire. Et il se met à sourire. « Il dit que ce n'est pas lui qu'il faut changer. C'est la fenêtre. »"
};
