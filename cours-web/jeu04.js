var JEU = {
  livre: "La Fenêtre de fil",
  titre: "La maison des boîtes",
  decor: "metier",
  avant: "Tison est coincé dans la fenêtre 404. Une araignée y coud ce que tu dictes. Derrière une image toute blanche, il y avait un nom : Filigrane.",
  debut: "La Fileuse passe une patte, puis sept autres, et la voilà dans la fenêtre. Elle avance à tâtons. « Une boîte. Une boîte. Encore une boîte. Où est le menu ? Où est le bas ? » Tout est cousu pareil. Quelque part devant elle, Tison agite les bras. Elle ne le voit pas.",
  but: "Donne un nom à chaque zone, pour que la Fileuse trouve Tison.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Lis-moi les étiquettes des portes », demande-t-elle. Tu les lis, une à une. À la troisième, elle s'arrête net. « Celle-là ne dit rien du tout. »",
      demande: "Quelle ligne ne dit pas ce qu'elle contient ?",
      choix: [
        { t: "<header>Fenêtre 404</header>", non: "Un en-tête : elle sait qu'elle est en haut." },
        { t: "<nav><a href=\"index.html\">Accueil</a></nav>", non: "Les liens du menu. Elle y repassera." },
        { t: "<div>Tison</div>", oui: true },
        { t: "<footer>Clairevoie, 3e étage</footer>", non: "Le pied de page : tout en bas, donc pas là." }
      ],
      preuve: { lang: "web", essai: ["console.log([...document.body.children].map(x => x.tagName.toLowerCase()).join(\", \"))"], sortie: "header, nav, div, footer" },
      indices: ["Trois de ces noms veulent dire quelque chose, en anglais.", "En-tête, navigation, pied de page… et un carton.", "C'est la boîte qui groupe, sans rien raconter."],
      reussite: "« Un carton, sans un mot dessus. Et c'est là-dedans qu'on l'a mis ! » De l'intérieur, une voix : « Je ne suis pas un colis ! »",
      trouve: "<code>div</code> groupe, et ne dit rien de plus. On la garde pour la fin."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Le plus important de la page, dit la Fileuse. La zone pour laquelle tout le reste est là. Il n'y en a qu'une. Si je la trouve, je le trouve. »",
      demande: "Mets <strong>Tison</strong> dans la bonne zone, à la place du carton.",
      montre: ["<header>Fenêtre 404</header>", "@", "<footer>Clairevoie, 3e étage</footer>"],
      reponses: ["<main>Tison</main>"],
      faux: [
        { t: "<section>Tison</section>", non: "Des sections, il y en a tant qu'on veut. Laquelle est la bonne ? Elle hésite." },
        { t: "<body>Tison</body>", non: "Le corps, c'est toute la page, en-tête et pied compris. Elle tourne en rond." },
        { t: "<article>Tison</article>", non: "Un article se découpe et se lit tout seul. Là, elle cherche le cœur de la page." },
        { t: "<main>Tison" }
      ],
      preuve: { lang: "web", essai: ["console.log(\"Contenu principal : \" + ($(\"main\").textContent.trim() || \"introuvable\"))"], sortie: "Contenu principal : Tison" },
      indices: ["Ce n'est ni un carton, ni une section parmi d'autres.", "En anglais, le mot veut dire « principal ».", "Quatre lettres, qui entourent le nom de Tison."],
      reussite: "Huit pattes se referment sur lui. « Je t'ai ! » « Aïe ! dit Tison. Attention aux aiguilles. »",
      trouve: "<code>main</code> : le contenu principal, un seul par page."
    },
    {
      type: "ordonner", code: true,
      recit: "Reste à sortir. Mais en passant, elle a bousculé toutes les zones. « Remets la maison debout, que je retrouve la porte. »",
      demande: "Range tout : l'en-tête, avec son titre puis son menu, ensuite le contenu, ensuite le pied.",
      morceaux: ["<header>", "  <h1>Fenêtre 404</h1>", "  <nav><a href=\"index.html\">Accueil</a></nav>", "</header>", "<main>Tison et la Fileuse</main>", "<footer>Clairevoie, 3e étage</footer>"],
      preuve: { lang: "web", essai: ["const nom = x => x.tagName.toLowerCase(); [...document.body.children].forEach(x => console.log(nom(x) + (x.children.length ? \" : \" + [...x.children].map(nom).join(\", \") : \"\")))"], sortie: "header : h1, nav\nmain\nfooter" },
      indices: ["Deux choses se rangent dans l'en-tête, avant qu'il se ferme.", "Le titre d'abord, le menu ensuite.", "Après l'en-tête refermé : le contenu principal, et le pied tout en bas."],
      reussite: "Pied, contenu, menu, en-tête : elle remonte les étiquettes d'une patte. Et la voilà dehors, décoiffée, avec Tison… Non. Sans Tison.",
      trouve: "Une page se lit par zones : en-tête, menu, contenu, pied."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« La toile laisse passer sa couturière, pas les dragons. Il faudra la finir. » Sa patte est toute chaude : tout au bord de la page, elle a touché quelque chose. « Attends. J'y retourne. »",
      demande: "Couds l'en-tête <strong>Fenêtre 404</strong>, le contenu principal <strong>Tison</strong> et le pied <strong>Clairevoie</strong>.",
      reponses: ["<header>Fenêtre 404</header>\n<main>Tison</main>\n<footer>Clairevoie</footer>"],
      faux: [
        { t: "<head>Fenêtre 404</head>\n<main>Tison</main>\n<footer>Clairevoie</footer>", non: "<code>head</code>, c'est ce qui ne se voit pas : l'onglet, les accents. L'en-tête visible a deux lettres de plus." },
        { t: "<div>Fenêtre 404</div>\n<div>Tison</div>\n<div>Clairevoie</div>", non: "Trois cartons. Elle recommence à tâtonner." },
        { t: "<footer>Clairevoie</footer>\n<main>Tison</main>\n<header>Fenêtre 404</header>", non: "Le pied est en haut. Elle marche sur la tête." }
      ],
      preuve: { lang: "web", essai: ["[...document.body.children].forEach(x => console.log(x.tagName.toLowerCase() + \" : \" + x.textContent.trim().replace(/\\s+/g, \" \")))"], sortie: "header : Fenêtre 404\nmain : Tison\nfooter : Clairevoie" },
      indices: ["Trois lignes, trois zones, de haut en bas.", "Aucune ne s'appelle <code>div</code>.", "En-tête, principal, pied de page : tout est dans tes trouvailles."],
      reussite: "Haut, milieu, bas. Elle ferme les yeux, tous les huit. « Là. Maintenant, je vois la page. » Et elle retourne au bord."
    }
  ],
  fin: "« Dans la marge, dit-elle en ressortant. Un petit coin que personne ne m'a jamais dicté, un <code>&lt;aside></code>. J'y ai trouvé une couverture, un bol vide et des miettes de goûter. » Tison ouvre la bouche. « Quelqu'un habite en marge de ta page », dit la Fileuse.",
  acquis: "Tu sais nommer les grandes zones d'une page, pour ceux qui l'écoutent.",
  suite: "Une petite gargouille de pierre passe en courant, une clé autour du cou. C'est Loquet, l'assistant de Maître Volet. « Quatre-vingts ! crie-t-il. C'est noté ! » Une feuille tombe de sa poche : leur emploi du temps. C'est un tableau. « Il penche », remarque Tison."
};
