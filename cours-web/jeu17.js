var JEU = {
  livre: "La Fenêtre de fil",
  titre: "Cache-cache",
  decor: "ronde",
  avant: "La machine de Loquet a trouvé la fenêtre 404. Maître Volet arrive pour la fermer. Tison et Filigrane sont encore dedans.",
  debut: "La petite porte s'ouvre. Une lanterne, d'abord. Un nez, ensuite. Puis Maître Volet tout entier, si grand qu'il doit baisser la tête. « Voilà la 404, Maître, dit Loquet. Elle est moche, hein ? » Au beau milieu de la toile, il y a Tison. Turquoise. Dans dix secondes, on ne verra que lui.",
  but: "Change la page sous le nez de Maître Volet.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La Fileuse a prévu une étiquette spéciale : qui la porte disparaît. Reste à la poser sur Tison, sans découdre la sienne.",
      demande: "Ajoute la classe <code>cache</code> à l'élément <code>.tison</code>.",
      montre: ["<style>.cache { display: none; }</style>", "<p class=\"tison\">Tison</p>"],
      reponses: ["document.querySelector(\".tison\").classList.add(\"cache\");"],
      faux: [
        { t: "document.querySelector(\"tison\").classList.add(\"cache\");", non: "Sans le point, on cherche une balise <code>&lt;tison></code>. On ne trouve rien, et rien n'a pas de classes." },
        { t: "document.querySelector(\".tison\").classList.add(\".cache\");", non: "Dans <code>classList</code>, on donne le nom tout seul, sans le point." },
        { t: "document.querySelector(\".tison\").classList.remove(\"cache\");", non: "Tu lui retires une étiquette qu'il n'a pas. Il est toujours là, et il agite les bras." },
        { t: "document.querySelector(\".tison\").style.display = \"none\";", non: "Caché, oui, mais ton script s'est mis à peindre. L'apparence, c'est le travail de la classe." }
      ],
      preuve: { lang: "web", dans: ["<style>.cache { display: none; }</style>", "<p class=\"tison\">Tison</p>", "<script>", "@", "</script>"], essai: ["console.log(\"Tison : \" + (getComputedStyle($(\".tison\")).display === \"none\" ? \"caché\" : \"en pleine lumière\") + \", ses classes : \" + [...$(\".tison\").classList].join(\" \"))"], sortie: "Tison : caché, ses classes : tison cache" },
      indices: ["D'abord trouver l'élément, ensuite changer ses classes.", "<code>document.querySelector</code> prend un sélecteur CSS, avec son point.", "Puis <code>classList</code>, puis <code>add</code>, avec le nom de la classe entre guillemets."],
      reussite: "Pouf. Plus de Tison. Il reste juste un tout petit nuage de fumée, qu'il souffle aussitôt, vexé.",
      trouve: "<code>classList.add</code> pose une étiquette, <code>remove</code> la retire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La lanterne monte. Au-dessus de la toile, le titre dit toujours « Fenêtre 404 ». « Un chiffre ! supplie une voix sortie de nulle part. Change juste un chiffre ! »",
      demande: "Remplace le texte du <code>h1</code> par <strong>Fenêtre 405</strong>.",
      reponses: ["document.querySelector(\"h1\").textContent = \"Fenêtre 405\";"],
      faux: [
        { t: "document.querySelector(\"h1\") = \"Fenêtre 405\";", non: "Tu veux remplacer le titre entier par un bout de texte. Change seulement ce qu'il contient." },
        { t: "document.querySelector(\"h1\").textContent(\"Fenêtre 405\");", non: "<code>textContent</code> n'est pas un geste, c'est une case : on y range un texte avec un signe égal." },
        { t: "document.querySelector(\"h1\").value = \"Fenêtre 405\";", non: "Un titre n'est pas un champ de formulaire. Son texte est rangé ailleurs." },
        { t: "document.querySelector(\"#h1\").textContent = \"Fenêtre 405\";" }
      ],
      preuve: { lang: "web", dans: ["<h1>Fenêtre 404</h1>", "<script>", "@", "</script>"], essai: ["console.log(\"On lit : \" + $(\"h1\").textContent)"], sortie: "On lit : Fenêtre 405" },
      indices: ["Le titre se trouve avec le nom de sa balise.", "Son texte est dans <code>textContent</code>.", "On y range un nouveau texte avec un seul signe égal."],
      reussite: "« 405, lit Maître Volet. C'est pour le dernier jour. » « Mais, Maître, la machine… » « La machine est neuve, Loquet. »",
      trouve: "<code>textContent</code> lit le texte d'un élément, ou le remplace."
    },
    {
      type: "ordonner", code: true,
      recit: "Il ne s'en va pas. Il regarde la page : une liste d'habitants, vide. Ça se remarque. « Du monde, souffle la Fileuse. N'importe qui. Fabrique ! »",
      demande: "Pour chaque nom : fabriquer un élément, l'habiller, puis l'accrocher.",
      morceaux: ["for (const nom of [\"Un chat\", \"Berthe\"]) {", "  const li = document.createElement(\"li\");", "  li.textContent = nom;", "  document.querySelector(\"#habitants\").appendChild(li);", "}"],
      preuve: { lang: "web", dans: ["<ul id=\"habitants\"></ul>", "<script>const vrai = Node.prototype.appendChild; Node.prototype.appendChild = function (x) { console.log(\"On accroche : \" + (x.textContent || \"un élément vide\")); return vrai.call(this, x); };</script>", "<script>", "@", "</script>"], essai: ["console.log(\"Dans la liste, à la fin : \" + $$(\"#habitants > li\").length)"], sortie: "On accroche : Un chat\nOn accroche : Berthe\nDans la liste, à la fin : 2" },
      indices: ["La boucle entoure les trois gestes.", "On ne peut habiller que ce qui est déjà fabriqué.", "On accroche en dernier, quand l'élément est présentable."],
      reussite: "Un chat. Berthe. Ils sont apparus d'un coup, comme s'ils avaient toujours vécu là. Maître Volet penche la tête.",
      trouve: "Fabriquer, habiller, accrocher : <code>createElement</code>, <code>textContent</code>, <code>appendChild</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Un chat et une Berthe, marmonne-t-il. C'est peu, pour une si grande fenêtre. » Vite ! La Fileuse tend une liste de gens qui n'existent pas.",
      demande: "Pour chaque nom de <code>noms</code>, ajoute un <code>li</code> à la liste <code>#habitants</code>.",
      montre: ["<ul id=\"habitants\"></ul>", "<script>", "  const noms = [\"Berthe\", \"Un cactus\", \"Son cousin\"];", "  @", "</script>"],
      reponses: ["for (const nom of noms) {\n  const li = document.createElement(\"li\");\n  li.textContent = nom;\n  document.querySelector(\"#habitants\").appendChild(li);\n}"],
      faux: [
        { t: "const li = document.createElement(\"li\");\nfor (const nom of noms) {\n  li.textContent = nom;\n  document.querySelector(\"#habitants\").appendChild(li);\n}", non: "Un seul élément, qu'on rhabille trois fois : il n'en reste que le dernier. Fabrique-le dans la boucle." },
        { t: "for (const nom of noms) {\n  const li = document.createElement(\"li\");\n  li.textContent = nom;\n}", non: "Trois éléments parfaits, et aucun d'accroché. Personne ne les verra." },
        { t: "for (const nom of noms) {\n  document.querySelector(\"#habitants\").appendChild(nom);\n}" },
        { t: "for (const nom of noms) {\n  const li = document.createElement(\"li\");\n  li.textContent = noms;\n  document.querySelector(\"#habitants\").appendChild(li);\n}", non: "Chacun porte les trois noms à la fois. Un <code>s</code> de trop, quelque part." }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Dans la liste : \" + ($$(\"#habitants > li\").map(x => x.textContent.trim()).join(\", \") || \"personne\"))"], sortie: "Dans la liste : Berthe, Un cactus, Son cousin" },
      indices: ["Une boucle <code>for…of</code>, et trois gestes dedans.", "Fabriquer, habiller, accrocher.", "La liste se trouve avec son <code>id</code>, donc un dièse. C'est elle qui reçoit <code>appendChild</code>."],
      reussite: "Berthe, un cactus, son cousin. « Une famille », conclut Maître Volet. Il lève quand même la lanterne. Il l'approche, tout près."
    }
  ],
  fin: "Il regarde. Longtemps. « Il n'y a personne », dit-il enfin, d'une drôle de voix. Loquet se hisse sur la pointe des pattes. « Si, Maître. Un grand blanc, avec des ailes. Il est tout contre la vitre. Il vous fait signe. » Alors la lanterne se met à trembler.",
  acquis: "Tu sais trouver, changer et créer des éléments dans une page vivante.",
  suite: "« Ferme les yeux, Loquet », dit Maître Volet, tout doucement. Il ne dit pas : on ferme. Il ne claque rien. Il s'en va, et il oublie sa lanterne. Au milieu de la nuit, on frappe au cadre. Trois coups. « La toile ne sait pas écouter, dit la Fileuse. Pas encore. »"
};
