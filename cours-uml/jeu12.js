/* Jour 12 — « Il ne manque rien », épisode 12 : le nom qualifié, import ou access, une boucle entre paquetages, un accès qu'on ne répète pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Je ne le répète à personne",
  decor: "voeux-archives",
  decorFin: "voeux-marge",
  avant: "La photo de trois heures tient debout, avec un visiteur sans nom d'un mètre dix. Depuis quand vient-il ? C'est écrit aux Archives.",
  debut: "Dimanche. La banque a quatre services, et une règle : on ne sait que ce que savent ceux qu'on connaît. Au Coffre, on raconte tout. À la Comptabilité, on sait beaucoup de choses, et l'on ne dit rien. « C'est une question de plumage », dit Mlle Pie.",
  but: "Dire quel service voit lequel, et jusqu'où.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Je veux le registre », dit Blindé. Lequel ? Le Guichet a un <code>Registre</code>, tout neuf. Les Archives aussi, plein de poussière. Il en apporte un. C'est celui des parapluies perdus.",
      demande: "Écris le nom qualifié de celui des <code>Archives</code>.",
      reponses: ["Archives::Registre"],
      faux: [
        { t: "Archives.Registre", non: "Le point, c'est pour Java et pour Python. UML veut deux fois deux points." },
        { t: "Registre::Archives", non: "D'abord le paquetage, ensuite ce qu'il y a dedans." },
        { t: "Registre", non: "Lequel ? Blindé repart, et revient avec celui des parapluies." }
      ],
      preuve: { lang: "python", dans: ["services = {\"Guichet\": {\"Registre\": \"les parapluies perdus\"}, \"Archives\": {\"Registre\": \"tous les vœux\"}}", "print(*[\"::\".join([p, n]) for p, noms in services.items() for n, quoi in noms.items() if quoi == \"tous les vœux\"])"], sortie: "Archives::Registre" },
      indices: [
        "Deux paquetages peuvent avoir chacun leur <code>Registre</code>, sans se gêner.",
        "Le nom de la boîte d'abord, le nom de l'objet après.",
        "Entre les deux, quatre petits points."
      ],
      reussite: "« Deux boîtes, le même nom dedans, et l'on ne se trompe jamais », dit Mlle Pie. Elle a trois amies qui s'appellent Margot. Elle sait de quoi elle parle.",
      trouve: "Nom qualifié : <code>Paquetage::Element</code>, avec un double deux-points."
    },
    {
      type: "toucher", code: true,
      recit: "Devant les Archives, on fait la queue. Un inspecteur, une dame qui cherche son oncle, un petit garçon, Blindé et ses parapluies. Le Guichet parle à la Comptabilité, qui connaît les Archives. Mais elle garde cela pour elle.",
      demande: "Quelle flèche met-on entre la Comptabilité et les Archives ?",
      montre: ["package Guichet {", "}", "package Comptabilite {", "}", "package Archives {", "}", "Guichet ..> Comptabilite : <<import>>", "@"],
      choix: [
        { t: "Comptabilite ..> Archives : <<import>>", non: "Un import se répète : ce que voit la Comptabilité, le Guichet le verrait. Et demain, toute la file." },
        { t: "Comptabilite ..> Archives : <<access>>", oui: true },
        { t: "Archives ..> Comptabilite : <<access>>", non: "La flèche part de celui qui a besoin de l'autre. Là, ce sont les Archives qui viendraient lire ses comptes." }
      ],
      preuve: { lang: "uml", file: [
        { dit: "la Comptabilité voit les Archives", voit: ["Comptabilite", "Archives"] },
        { dit: "le Guichet voit la Comptabilité", voit: ["Guichet", "Comptabilite"] },
        { dit: "le Guichet voit les Archives", voit: ["Guichet", "Archives"], non: true }
      ] },
      indices: [
        "L'un des deux mots est public : il se propage.",
        "L'autre est privé : on voit, et l'on se tait.",
        "Et la flèche part de celui qui regarde."
      ],
      reussite: "« J'ai accès, dit Mlle Pie. Je n'importe pas. » On rentre chez soi, sauf la dame, à qui l'on apporte une chaise. Son oncle est bien là. Il est archiviste.",
      trouve: "Import : public, il se transmet. Access : privé, il s'arrête là."
    },
    {
      type: "toucher", code: true,
      recit: "En 1994, un papier est entré dans les services. Il va du Guichet au Coffre, du Coffre à la Comptabilité, de la Comptabilité aux Archives. Et il en revient. On l'entend encore passer, certains soirs.",
      demande: "On ajoute une seule flèche. Laquelle ne fait pas de boucle ?",
      montre: ["package Guichet {", "}", "package Coffre {", "}", "package Comptabilite {", "}", "package Archives {", "}", "Guichet ..> Coffre : <<import>>", "Coffre ..> Comptabilite : <<import>>", "Comptabilite ..> Archives : <<access>>", "@"],
      choix: [
        { t: "Archives ..> Guichet : <<import>>", non: "C'est elle. C'est la flèche du papier de 1994. Quatre services, et l'on revient au premier." },
        { t: "Comptabilite ..> Coffre : <<access>>", non: "Une boucle à deux : chacun attend que l'autre commence. Même privée, c'est une boucle." },
        { t: "Guichet ..> Comptabilite : <<access>>", oui: true }
      ],
      preuve: { lang: "uml", sortie: "une boucle ? | ✓ aucune boucle\nle Guichet voit les Archives | ⛔ Archives lui est invisible", file: [
        { dit: "une boucle ?", boucle: true },
        { dit: "le Guichet voit les Archives", voit: ["Guichet", "Archives"], non: true }
      ] },
      indices: [
        "Suis les flèches avec le doigt. Est-ce que tu repasses par le départ ?",
        "Toutes les flèches du plan descendent. Méfie-toi de celles qui remontent.",
        "Deux des trois remontent."
      ],
      reussite: "Le papier de 1994 ralentit, hésite, et se pose. C'est un vœu : « Que cela s'arrête. » Il manquait la bonne flèche en moins. On le range. Il est exaucé.",
      trouve: "Pas de boucle entre paquetages : on ne pourrait plus en toucher un sans les autres."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et moi ? demande la directrice. C'est ma banque. » Elle doit pouvoir ouvrir le registre. Le Guichet lui parle tous les jours, et ce qu'elle dit se répète, jusqu'au Facteur. Mais pas cela.",
      demande: "Crée le paquetage <code>Direction</code>. Il voit les Archives, pour lui seul ; et le Guichet l'importe.",
      montre: ["package Facteur {", "}", "package Guichet {", "}", "package Archives {", "}", "Facteur ..> Guichet : <<import>>", "@"],
      reponses: ["package Direction {\n}\nDirection ..> Archives : <<access>>\nGuichet ..> Direction : <<import>>"],
      faux: [
        { t: "package Direction {\n}\nDirection ..> Archives : <<import>>\nGuichet ..> Direction : <<import>>", non: "Deux imports à la file : le Guichet voit tout. À midi, le Facteur était au courant." },
        { t: "package Direction {\n}\nArchives ..> Direction : <<access>>\nGuichet ..> Direction : <<import>>", non: "La flèche part de celui qui a besoin de l'autre. Les Archives n'ont besoin de personne." },
        { t: "package Direction {\n}\nDirection ..> Archives : <<access>>\nDirection ..> Guichet : <<import>>", non: "C'est le Guichet qui a besoin d'elle. Là, il ne la voit même pas." }
      ],
      preuve: { lang: "uml", sortie: "la Direction voit les Archives | ✓\nle Guichet voit la Direction | ✓\nle Facteur aussi, par le Guichet | ✓\nle Guichet voit les Archives | ⛔ Archives lui est invisible\nune boucle ? | ✓ aucune boucle", file: [
        { dit: "la Direction voit les Archives", voit: ["Direction", "Archives"] },
        { dit: "le Guichet voit la Direction", voit: ["Guichet", "Direction"] },
        { dit: "le Facteur aussi, par le Guichet", voit: ["Facteur", "Direction"] },
        { dit: "le Guichet voit les Archives", voit: ["Guichet", "Archives"], non: true },
        { dit: "une boucle ?", boucle: true }
      ] },
      indices: [
        "Un paquetage s'ouvre et se ferme avec des accolades, même vide.",
        "Deux flèches pointillées. Chacune part de celui qui a besoin de l'autre.",
        "L'une se tait, l'autre se répète."
      ],
      reussite: "La directrice entre, une lampe à la main. L'oncle archiviste lui apporte un livre plus grand que lui. « 1968, dit-il en soufflant dessus. Le plus vieux qu'on n'ait pas encore scellé. »"
    }
  ],
  fin: "Au dos de la couverture, l'ancien plan de la banque, et dans la marge, des écritures différentes. <em>1971 : un acteur en trop. Effacé. 1989 : encore lui. Effacé. 2004 : idem.</em> Chaque mage avait trouvé, un matin, un bonhomme de plus. Chaque mage avait pris sa gomme. Tu regardes la tienne.",
  acquis: "Tu sais organiser un grand modèle, et dire jusqu'où porte un regard.",
  suite: "Le registre de 1968 pèse quarante kilos, et il est écrit à la main. Pour y chercher quelque chose, il faudrait le mettre dans la machine. « Alors, il faut lui expliquer nos plans », dit Tison. Demain, tu changes de crayon : tu traduis les rectangles en code."
};
