var JEU = {
  livre: "La Fenêtre de fil",
  titre: "L'échelle",
  decor: "metier",
  avant: "Tison est tombé dans la fenêtre 404 du palais de Clairevoie, une fenêtre qui n'est pas finie. Une araignée y coud, à la lettre, ce que tu lui dictes.",
  debut: "Toc, toc-toc. Clac. Un étage plus bas, encore vingt volets. Maître Volet prend sa retraite dans vingt jours : il veut laisser le palais en ordre, sans un courant d'air. Dans la fenêtre 404, Tison lève la tête. Le bord du cadre est loin, très haut, tout blanc. « Bon. J'attends mon échelle. »",
  but: "Fais grimper Tison jusqu'au bord du cadre.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Commence par le haut, dit la Fileuse. Je n'y vois presque rien. Mes pattes cherchent d'abord le titre le plus important de la page : il n'y en a qu'un. » Tison gonfle ses poumons.",
      demande: "Écris le titre principal de la page : <strong>Au secours</strong>.",
      reponses: ["<h1>Au secours</h1>"],
      faux: [
        { t: "<h2>Au secours</h2>", non: "Un titre, oui, mais de deuxième rang. Tison est vexé." },
        { t: "<title>Au secours</title>", non: "Ça, c'est le nom de l'onglet. Dans la page, on ne voit toujours rien." },
        { t: "<p>Au secours</p>", non: "Un paragraphe parmi d'autres. On passera devant sans s'arrêter." },
        { t: "<h1>Au secours<h1>" }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Titre principal : \" + ($(\"h1\").textContent.trim() || \"aucun\"))"], sortie: "Titre principal : Au secours" },
      indices: [
        "C'est un titre, du rang le plus haut.",
        "Son nom : la lettre h, comme <em>heading</em>, et un chiffre.",
        "Une balise qui s'ouvre, les deux mots, et la même qui se ferme, avec une barre."
      ],
      reussite: "Les lettres gonflent, énormes, en travers du blanc. Tison les contemple. « On dirait moi. »",
      trouve: "Un seul <code>h1</code> par page : c'est lui qu'on cherche en premier."
    },
    {
      type: "toucher",
      recit: "« Une échelle, c'est une liste de barreaux, dit la Fileuse. J'ai plusieurs façons de la coudre. » Tison sait ce qui arrive quand un barreau n'est pas à sa place.",
      demande: "Avec quoi coudre l'échelle ?",
      choix: [
        { t: "&lt;ul> : des barreaux, avec une puce devant chacun", non: "Ceux-là, on peut les mélanger. Tison vient de poser la patte sur le dernier en premier." },
        { t: "&lt;br> : un retour à la ligne entre deux barreaux", non: "Des lignes l'une sous l'autre, et rien qui dise que c'est une liste." },
        { t: "&lt;ol> : des barreaux numérotés, l'un après l'autre", oui: true },
        { t: "&lt;p> : tous les barreaux dans la même phrase", non: "Une phrase ne se grimpe pas. Enfin, pas avec des griffes." }
      ],
      indices: ["Pour une échelle, l'ordre compte.", "Il y a la liste des courses, et il y a la recette.", "Le o veut dire <em>ordered</em>, « ordonnée »."],
      reussite: "« Dans l'ordre, alors. » Elle enfile une aiguille pour le 1, une pour le 2, une pour le 3.",
      trouve: "<code>ol</code> quand l'ordre compte, <code>ul</code> quand il ne compte pas."
    },
    {
      type: "ordonner", code: true,
      recit: "Au deuxième barreau, Tison s'arrête. Il veut un palier, avec un coussin et un goûter. « On ne grimpe pas le ventre vide. » La Fileuse prend note : une liste, dans un barreau.",
      demande: "Remets les morceaux en ordre. Les affaires de Tison vont <strong>dans</strong> le palier.",
      morceaux: ["<ol>", "  <li>Départ</li>", "  <li>Palier", "    <ul><li>un coussin</li><li>un goûter</li></ul>", "  </li>", "  <li>Arrivée</li>", "</ol>"],
      preuve: { lang: "web", essai: ["[...$(\"ol\").children].forEach((b, i) => console.log((i + 1) + \". \" + b.firstChild.textContent.trim() + ($$(\"ul\")[0] && b.contains($(\"ul\")) ? \" : \" + [...$(\"ul\").children].map(x => x.textContent).join(\", \") : \"\")))"], sortie: "1. Départ\n2. Palier : un coussin, un goûter\n3. Arrivée" },
      indices: [
        "La grande liste entoure tout : elle s'ouvre en premier et se ferme en dernier.",
        "Un des barreaux ne se ferme pas sur sa ligne : il attend quelque chose.",
        "Le palier s'ouvre, la petite liste vient dedans, et seulement après, le palier se ferme."
      ],
      reussite: "Tison pose le goûter sur le palier, et continue de grimper, très digne. « Je le garde pour la descente. »",
      trouve: "Une sous-liste se range dans un <code>li</code>, avant qu'il se ferme."
    },
    {
      type: "toucher", code: true,
      recit: "En tâtant l'envers du tissu, la Fileuse s'arrête. « Tiens. Quelqu'un a cousu quelque chose ici, il y a longtemps. » De son côté, à l'endroit, Tison ne voit rien du tout.",
      demande: "Quelle ligne la fenêtre ne montrera-t-elle jamais ?",
      choix: [
        { t: "<h1>Au secours</h1>", non: "Elle la montre. En très gros, même." },
        { t: "<!-- pour nous deux -->", oui: true },
        { t: "<p>Ne fermez <strong>pas</strong>, merci.</p>", non: "Celle-là se lit. Et la Fileuse dit « pas » plus fort que le reste." },
        { t: "<hr>", non: "Ce n'est qu'un trait, mais on le voit." }
      ],
      preuve: { lang: "web", essai: ["console.log([...document.body.children].map(x => x.innerText).filter(x => x).join(\" / \"))"], sortie: "Au secours / Ne fermez pas, merci." },
      indices: ["La page passe devant sans rien dire.", "C'est une note pour qui lit l'envers, pas l'endroit.", "Elle commence par un chevron, un point d'exclamation et deux tirets."],
      reussite: "« Pour nous deux. » L'araignée compte sur ses pattes. « Ce n'est pas de moi, dit-elle. Et ce n'est pas d'hier. »",
      trouve: "Cousu à l'envers, un très vieux commentaire : « pour nous deux »."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Crac. Tison a voulu courir, et l'échelle a cédé. Il pend par la queue, au-dessus de tout ce blanc. « Vite ! N'importe quoi, mais dans l'ordre ! »",
      demande: "Couds une échelle de trois barreaux : <strong>Patte</strong>, <strong>Autre patte</strong>, <strong>Ouf</strong>.",
      reponses: ["<ol>\n  <li>Patte</li>\n  <li>Autre patte</li>\n  <li>Ouf</li>\n</ol>"],
      faux: [
        { t: "<ul>\n  <li>Patte</li>\n  <li>Autre patte</li>\n  <li>Ouf</li>\n</ul>", non: "L'ordre ne tient pas : « Ouf » a glissé tout en bas. Tison aussi." },
        { t: "<ol>\n  <li>Ouf</li>\n  <li>Patte</li>\n  <li>Autre patte</li>\n</ol>", non: "Il a dit ouf un peu tôt." },
        { t: "<ol>\n  Patte\n  Autre patte\n  Ouf\n</ol>" },
        { t: "<ol>\n  <li>Patte\n  <li>Autre patte\n  <li>Ouf\n</ol>" }
      ],
      preuve: { lang: "web", essai: ["$$(\"ol > li\").forEach((b, i) => console.log((i + 1) + \". \" + b.textContent.trim()))"], sortie: "1. Patte\n2. Autre patte\n3. Ouf" },
      indices: [
        "Cinq lignes : la liste s'ouvre, trois barreaux, la liste se ferme.",
        "L'ordre compte : c'est la liste numérotée.",
        "Chaque barreau est un <code>li</code>, qui s'ouvre et se ferme sur sa ligne."
      ],
      reussite: "Patte. Autre patte. Ouf ! Il s'agrippe au cadre et passe la tête dehors. Enfin… il essaie. Son nez s'écrase contre quelque chose."
    }
  ],
  fin: "Une fenêtre pas finie, on n'en sort pas. Tison redescend, vexé, chercher son goûter. Le palier est propre : plus une miette. « Ce n'est pas moi ! » crie-t-il. Pour une fois, c'est vrai. Il tâte le barreau. « Il est tiède, souffle-t-il. Quelqu'un était assis là. »",
  acquis: "Tu sais structurer un texte : titres, paragraphes, listes et commentaires.",
  suite: "Quarante volets fermés. Demain, ce sera le tour de la fenêtre 60, celle de la gardienne du phare. Elle possède la plus longue corde du royaume. Pour aller la chercher, il faut une porte. « Sur la toile, dit la Fileuse, une porte, ça s'appelle un lien. »"
};
