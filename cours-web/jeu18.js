var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Toc, toc-toc",
  decor: "chambre",
  avant: "Maître Volet est venu fermer la fenêtre 404, et ne l'a pas fermée. Loquet, lui, y a vu Filigrane. Cette nuit, quelqu'un a frappé au cadre.",
  debut: "Toc. Un silence. Toc-toc. Puis des pas qui s'éloignent, vite, comme si on regrettait. Filigrane s'est dressé d'un bond : toute la toile a bougé. Il écrit, il efface, il réécrit. « <em>C'était combien ? C'était combien de coups ?</em> » « On n'a pas bien entendu, avoue Tison. On n'écoutait pas. »",
  but: "Apprends à la fenêtre à écouter.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Pour écouter, il faut dire quoi guetter, et quoi faire quand ça arrive, explique la Fileuse. Ton geste s'appelle <code>repondre</code>. Confie-le à la fenêtre. Confie-le. Ne le fais pas à sa place. »",
      demande: "Quelle ligne répond à chaque coup, et seulement quand on frappe ?",
      montre: ["const cadre = document.querySelector(\"#cadre\");", "function repondre() { console.log(\"Oui ?\"); }", "@"],
      choix: [
        { t: "cadre.addEventListener(\"click\", repondre());", non: "Les parenthèses lancent le geste tout de suite. Elle répond dans le vide, et n'écoute plus jamais." },
        { t: "cadre.addEventListener(\"click\", repondre);", oui: true },
        { t: "repondre(\"click\", cadre);", non: "Elle dit oui maintenant, une fois, sans attendre personne." },
        { t: "cadre.click(repondre);", non: "Ça, c'est frapper soi-même. Et personne n'écoute." }
      ],
      preuve: { lang: "web", dans: ["<button id=\"cadre\">le cadre</button>", "<script>", "@", "</script>"], essai: ["console.log(\"(toc)\"); $(\"#cadre\").click()", "console.log(\"(toc)\"); $(\"#cadre\").click()"], sortie: "(toc)\nOui ?\n(toc)\nOui ?" },
      indices: ["Il faut deux choses : l'événement à guetter, et la fonction à appeler.", "Une fonction suivie de parenthèses est appelée aussitôt.", "On donne son nom, tout nu. C'est la fenêtre qui l'appellera."],
      reussite: "La fenêtre a pris le geste, et l'a rangé. Elle ne dit rien. Elle attend. Ça s'entend, une fenêtre qui attend.",
      trouve: "On confie la fonction sans parenthèses : c'est la page qui l'appellera."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La nuit suivante, tout le monde est prêt. Chaque coup doit laisser une trace, pour que Filigrane puisse la relire autant de fois qu'il voudra.",
      demande: "À chaque clic sur <code>cadre</code>, ajoute 1 à <code>coups</code>, et écris ce nombre dans <code>trace</code>.",
      montre: ["const cadre = document.querySelector(\"#cadre\");", "const trace = document.querySelector(\"#trace\");", "let coups = 0;", "@"],
      reponses: ["cadre.addEventListener(\"click\", function () {\n  coups = coups + 1;\n  trace.textContent = coups;\n});", "cadre.addEventListener(\"click\", () => {\n  coups = coups + 1;\n  trace.textContent = coups;\n});"],
      faux: [
        { t: "coups = coups + 1;\ntrace.textContent = coups;", non: "Elle a compté une fois, au démarrage. Après, on peut frapper : elle n'écoute pas." },
        { t: "cadre.addEventListener(\"click\", function () {\n  coups = coups + 1;\n});", non: "Elle compte dans sa tête. Filigrane, lui, attend toujours devant une trace vide." },
        { t: "cadre.addEventListener(\"click\", function () {\n  let coups = 0;\n  coups = coups + 1;\n  trace.textContent = coups;\n});", non: "Un compteur tout neuf à chaque coup : il ne dépassera jamais 1." },
        { t: "cadre.addEventListener(\"click\", function () {\n  coups = coups + 1;\n  trace.textContent = coups;\n}" }
      ],
      preuve: { lang: "web", dans: ["<button id=\"cadre\">le cadre</button>", "<p id=\"trace\"></p>", "<script>", "@", "</script>"], essai: ["const vus = []; for (let i = 0; i < 3; i++) { $(\"#cadre\").click(); vus.push($(\"#trace\").textContent || \"rien\"); } console.log(\"La trace, après chaque coup : \" + vus.join(\", \"))"], sortie: "La trace, après chaque coup : 1, 2, 3" },
      indices: ["On écoute l'élément, et on lui confie une fonction.", "Dans la fonction, deux lignes : compter, puis écrire.", "Le compteur existe déjà, au-dessus : on ne le recrée pas."],
      reussite: "Toc : 1. Un silence. Toc-toc : 2, 3. Filigrane passe une griffe sur le chiffre, tout doucement.",
      trouve: "Le compteur vit dehors, le geste vit dedans."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le lendemain, on frappe aux petits carreaux, sous le cadre. Il y en a trois. Un seul écouteur suffit pour tous : l'événement sait toujours où il est tombé.",
      demande: "On frappe deux fois le carreau <strong>du bas</strong>, puis une fois celui <strong>de gauche</strong>. Qu'affiche la console ?",
      montre: ["<div id=\"carreaux\">", "  <button>haut</button>", "  <button>bas</button>", "  <button>gauche</button>", "</div>", "<script>", "  const carreaux = document.querySelector(\"#carreaux\");", "  carreaux.addEventListener(\"click\", function (event) {", "    console.log(event.target.textContent);", "  });", "</script>"],
      reponses: ["bas\nbas\ngauche"],
      faux: [
        { t: "bas\ngauche", non: "Deux coups sur le bas, ça fait deux événements. Donc deux lignes." },
        { t: "carreaux\ncarreaux\ncarreaux", non: "C'est lui qui écoute. Mais <code>event.target</code>, c'est l'endroit exact où l'on a frappé." },
        { t: "haut\nbas\ngauche", non: "Personne n'a touché au carreau du haut." }
      ],
      preuve: { lang: "web", essai: ["const b = $$(\"#carreaux button\"); b[1].click(); b[1].click(); b[2].click()"], sortie: "bas\nbas\ngauche" },
      indices: ["La fonction est appelée une fois par coup.", "<code>event.target</code> est l'élément précis qui a été touché.", "Son texte, trois fois de suite : une ligne par coup."],
      reussite: "« Il cherche où ça sonne creux, dit Tison. Comme si quelqu'un était caché derrière. » « Quelqu'un <strong>est</strong> caché derrière », dit la Fileuse.",
      trouve: "<code>event.target</code> : l'endroit exact où c'est arrivé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« <em>Un coup, puis deux. C'était notre signal</em>, écrit Filigrane. <em>Personne d'autre ne le connaît.</em> » La Fileuse lui passe le fil d'argent. « Alors dictons-lui ce qu'il faut dire. »",
      demande: "Compte les clics sur <code>cadre</code>. Au <strong>troisième</strong>, et pas avant, écris <strong>C'est lui</strong> dans <code>trace</code>.",
      montre: ["const cadre = document.querySelector(\"#cadre\");", "const trace = document.querySelector(\"#trace\");", "let coups = 0;", "@"],
      reponses: ["cadre.addEventListener(\"click\", function () {\n  coups = coups + 1;\n  if (coups === 3) {\n    trace.textContent = \"C'est lui\";\n  }\n});", "cadre.addEventListener(\"click\", () => {\n  coups = coups + 1;\n  if (coups === 3) {\n    trace.textContent = \"C'est lui\";\n  }\n});"],
      faux: [
        { t: "cadre.addEventListener(\"click\", function () {\n  coups = coups + 1;\n  trace.textContent = \"C'est lui\";\n});", non: "Dès le premier coup ? N'importe qui peut frapper une fois." },
        { t: "cadre.addEventListener(\"click\", function () {\n  coups = coups + 1;\n  if (coups = 3) {\n    trace.textContent = \"C'est lui\";\n  }\n});", non: "Un seul signe égal range 3 dans le compteur, et c'est toujours vrai. Pour comparer, il en faut trois." },
        { t: "cadre.addEventListener(\"click\", function () {\n  if (coups === 3) {\n    trace.textContent = \"C'est lui\";\n  }\n});", non: "Personne ne compte : on peut frapper toute la nuit." },
        { t: "if (coups === 3) {\n  trace.textContent = \"C'est lui\";\n}", non: "La question est posée une seule fois, au démarrage, avant le premier coup." }
      ],
      preuve: { lang: "web", dans: ["<button id=\"cadre\">le cadre</button>", "<p id=\"trace\"></p>", "<script>", "@", "</script>"], essai: ["for (let i = 1; i < 4; i++) { $(\"#cadre\").click(); console.log(\"Coup \" + i + \" : \" + ($(\"#trace\").textContent || \"…\")); }"], sortie: "Coup 1 : …\nCoup 2 : …\nCoup 3 : C'est lui" },
      indices: ["Le même écouteur que tout à l'heure, avec une condition dedans.", "On compte d'abord, on pose la question ensuite.", "La question compare <code>coups</code> à 3, avec trois signes égal."],
      reussite: "Toc. Un silence. Toc-toc. Et sur la toile, en toutes lettres : « C'est lui. »"
    }
  ],
  fin: "Derrière le cadre, il y a deux très grands souliers. Maître Volet est assis par terre, le dos au mur, sous la fenêtre. « Je frappe toujours, avant de fermer, dit-il à personne. À toutes. Depuis toujours. Trois coups, au cas où. » Il a soixante et onze ans. Il en avait sept.",
  acquis: "Tu sais écouter une page, et réagir à ce qui s'y passe.",
  suite: "« Ouvre-lui ! » crie Tison. Filigrane ne bouge pas. « <em>Et s'il ne me reconnaissait pas ?</em> » Le fil tremble un peu. « Alors on va lui poser des questions, dit la Fileuse. Pour être sûrs. Et on n'acceptera pas n'importe quelle réponse. »"
};
