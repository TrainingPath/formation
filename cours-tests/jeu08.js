/* Leçon 8 — « Les Presque », épisode 8 : la pyramide des tests, et l'étage le plus bas qui suffit.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Une valise trop lourde",
  decor: "port-7",
  decorFin: "valise",
  avant: "Au marché, vingt-trois Presque sont redevenus des flaques, d'un seul coup. Il ne reste presque plus personne à Reste-Là. L'inspectrice Preuve veut savoir où sont passés les vrais.",
  debut: "Au-dessus de la boulangerie, une chambre bien rangée. Trop bien : l'armoire est vide. Au plafond, une trappe. Une échelle. Et là-haut, dit Tison qui a grimpé le premier, « une valise, énorme, avec un cadenas ». Il redescend un peu vite. « Et c'est tout mouillé par terre. »",
  but: "Ouvre la valise, sans poser une question de trop.",
  etapes: [
    {
      type: "ordonner",
      recit: "Avant de monter, Preuve dessine une montagne dans la poussière. « Il y a trois tailles de questions. En bas, il en faut des centaines. Tout en haut, trois ou quatre, pas plus. »",
      demande: "Range-les, de la base au sommet.",
      morceaux: [
        "Une fonction toute seule, en un clin d'œil",
        "Deux ou trois pièces ensemble : le code et le vrai registre",
        "Toute la maison, depuis la rue, comme quelqu'un qui entre"
      ],
      indices: [
        "Les plus petites sont les plus rapides : on peut en avoir beaucoup.",
        "Les plus grandes prennent des minutes, et cassent pour un rien.",
        "Unitaire, intégration, bout en bout."
      ],
      reussite: "Une pyramide. « Et à l'envers ? » demande Tison. À l'envers, elle tient sur la pointe : on appelle cela le cône glacé. Cela fond vite.",
      trouve: "La pyramide : beaucoup d'unitaires, moins d'intégration, très peu de bout en bout."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au dos de la trappe, quelqu'un a gravé quatre lignes. Trois cents petites questions, d'un centième de seconde. Vingt moyennes, d'une seconde. Deux grandes, d'une minute.",
      demande: "Combien de secondes en tout ?",
      montre: ["petites = 300 // 100", "moyennes = 20 * 1", "grandes = 2 * 60", "print(petites + moyennes + grandes)"],
      reponses: ["143"],
      faux: [
        { t: "322", non: "Tu as compté les questions. Il faut leurs secondes." },
        { t: "440", non: "Un centième de seconde chacune : trois cents ne font que trois secondes." },
        { t: "23", non: "Il manque les deux grandes. Ce sont elles qui durent." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Trois secondes pour les petites.",
        "Vingt pour les moyennes.",
        "Et deux minutes, en secondes, pour les grandes."
      ],
      reussite: "Cent quarante-trois, dont cent vingt pour les deux grandes. Tison voulait en faire deux cents. « On y serait encore à Noël », dit Preuve. Tu gardes le nombre en tête.",
      trouve: "Un test de bout en bout prend des minutes ; un test unitaire, des millisecondes. Le nombre gravé : 143."
    },
    {
      type: "toucher",
      recit: "La grande question, « peut-on monter ? », est au rouge. Rien d'autre à en tirer : on ne peut pas monter. Heureusement, il y a aussi les petites.",
      demande: "Quelle fiche montre du doigt la pièce cassée ?",
      montre: ["def echelle(): return 11", "def trappe(barreaux): return barreaux == 12", "def monter(): return trappe(echelle())", "", "def test_l_echelle(): assert echelle() == 12", "def test_la_trappe(): assert trappe(12)", "def test_monter(): assert monter()"],
      choix: [
        { t: "<code>test_monter</code>", non: "Rouge, oui. Mais l'échelle, la trappe, la lumière ? Elle ne dit pas laquelle." },
        { t: "<code>test_la_trappe</code>", non: "Avec douze barreaux, la trappe s'ouvre très bien. Celle-là est verte." },
        { t: "<code>test_l_echelle</code>", oui: true }
      ],
      preuve: { lang: "python", sortie: "test_l_echelle FAILED\ntest_la_trappe PASSED\ntest_monter FAILED", dans: ["import io, contextlib", "@", "ecran = io.StringIO()", "with contextlib.redirect_stdout(ecran): lancer()", "print(\"\\n\".join(ecran.getvalue().split(\"\\n\")[:3]))"] },
      indices: [
        "Deux sont rouges.",
        "L'une dépend de tout ce qu'il y a dans la maison.",
        "L'autre ne regarde qu'une seule chose."
      ],
      reussite: "Onze barreaux au lieu de douze. Tison tousse. Il avait pris le dernier pour faire du feu. On le remet, en cachant les traces de dents.",
      trouve: "Plus un test est petit, plus il dit précisément ce qui est cassé."
    },
    {
      type: "toucher",
      recit: "Les petites ne suffisent pas toujours. « Un nom écrit dans le registre du port, le retrouve-t-on le lendemain, sans une lettre de travers ? »",
      demande: "Quel est l'étage le plus bas qui le prouve ?",
      choix: [
        { t: "Unitaire : la fonction qui écrit, toute seule", non: "Toute seule, elle ne touche pas au registre. Elle ne prouvera jamais que l'encre tient." },
        { t: "Bout en bout : entrer au port, faire la queue, signer, revenir", non: "Cela le prouverait aussi. En dix minutes, et la moindre averse le ferait rater." },
        { t: "Intégration : le code et le vrai registre, ensemble", oui: true }
      ],
      indices: [
        "Combien de pièces faut-il pour répondre ?",
        "Deux : ce qui écrit, et ce qui garde.",
        "Ni une seule, ni toute la maison."
      ],
      reussite: "Pas plus haut, pas plus bas. « L'étage le plus bas <em>qui suffit</em> », répète Preuve. Elle appuie sur les deux derniers mots.",
      trouve: "La règle d'or : vérifier chaque chose à l'étage le plus bas qui suffit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le cadenas a trois chiffres, et tu as un nombre en tête. Dehors, il pleut si fort que la rue est barrée. Personne n'entre plus par la porte.",
      demande: "Écris la vérification, à l'étage le plus bas : avec le bon nombre, le cadenas répond <code>\"clic\"</code>.",
      montre: ["def ouvrir(code):", "    return \"clic\" if code == 100 + 43 else \"rien\"", "", "def venir_de_la_rue_et_ouvrir(code):", "    traverser_la_rue()", "    return ouvrir(code)", "", "def test_le_cadenas():", "    @"],
      reponses: ["assert ouvrir(143) == \"clic\"", "assert \"clic\" == ouvrir(143)"],
      faux: [
        { t: "assert venir_de_la_rue_et_ouvrir(143) == \"clic\"", non: "La rue est barrée. Le cadenas est bon, et la fiche est rouge quand même. Reste dans la pièce." },
        { t: "assert ouvrir(322) == \"clic\"", non: "Le cadenas ne bouge pas. Ce n'est pas le nombre gravé." },
        { t: "ouvrir(143)", non: "Il s'ouvre, et personne ne regarde. La fiche serait verte même s'il restait fermé." }
      ],
      preuve: { lang: "python", sortie: "le cadenas : vert\nun cadenas rouillé : rouge", dans: ["def traverser_la_rue(): raise OSError(\"la rue est barrée\")", "@", "bon = ouvrir", "essayer(\"le cadenas\", ouvrir=bon)", "essayer(\"un cadenas rouillé\", ouvrir=lambda code: \"rien\")"] },
      indices: [
        "Une seule fonction suffit : laquelle ne sort pas ?",
        "Le nombre, tu l'as trouvé sur la trappe.",
        "Le mot qui exige, l'appel, deux signes égal, la réponse."
      ],
      reussite: "Clic. Le couvercle se soulève tout seul, tellement c'est plein. Tison plonge les deux pattes dedans. Il les ressort, très doucement."
    }
  ],
  fin: "Des lettres. Vingt-six, une par fenêtre. « Je prends le premier bac demain. Ne soyez pas tristes. Mie. » Celle-ci a trois ans. Toutes disent la même chose, et aucune n'a été ouverte. Preuve s'assoit par terre. « Personne ne les a pris, dit-elle enfin. Ils sont partis. » Les enveloppes sont encore humides.",
  acquis: "Tu sais distinguer les trois tailles de tests, et choisir l'étage le plus bas qui suffit.",
  suite: "Quelqu'un a donc ramassé les lettres, la nuit, et remplacé les gens avant le matin. « Il faut voir qui, dit Preuve. Mais si je vais guetter, on saura que je ne suis pas chez moi. » Elle regarde son ciré, puis le portemanteau. « Il me faudrait une doublure. »"
};
