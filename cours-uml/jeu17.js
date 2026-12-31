/* Jour 17 — « Il ne manque rien », épisode 17 : la numérotation hiérarchique, l'itération et la condition, un rectangle sans lien, de la communication à la séquence.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Vu du lustre",
  decor: "voeux-lustre",
  decorFin: "voeux-bonsoir",
  avant: "Il s'appelle Désiré, et il cherche son vœu depuis 1968. On imagine un très vieux monsieur, tassé par les ans.",
  debut: "Vendredi. On demande aux voisins, à la mairie, à la maison de retraite : un vieux monsieur, un mètre dix, prénom Désiré ? Personne. « Il doit bien être relié à quelqu'un », dit la directrice. M. Dessous propose de regarder d'en haut. Il propose toujours cela.",
  but: "Voir qui est relié à qui, et dans quel ordre on se parle.",
  etapes: [
    {
      type: "toucher",
      recit: "Vu du lustre, il n'y a plus ni haut, ni bas : des rectangles, et des traits entre eux. L'ordre, ce sont les numéros. <code>1 : ouvrir()</code>, dit la directrice à Blindé. Pour ouvrir, Blindé allume d'abord : <code>1.1</code>",
      demande: "Toujours pour ouvrir, il réveille ensuite le chien. Quel numéro ?",
      choix: [
        { t: "<code>2</code>", non: "Le 2, c'est quand le 1 est terminé. Il est encore en plein dedans." },
        { t: "<code>1.1.1</code>", non: "Ce serait pendant qu'il allume. Il n'a que deux pattes de devant." },
        { t: "<code>1.2</code>", oui: true },
        { t: "<code>1.1b</code>", non: "La lettre, c'est pour deux messages en même temps. Là, il allume, et ensuite seulement il réveille." }
      ],
      indices: [
        "Un point de plus : pendant le traitement du message d'avant le point.",
        "On est toujours pendant le 1. Mais après le 1.1.",
        "Même profondeur, chiffre suivant."
      ],
      reussite: "Pendant le 1, après le 1.1. Le chien ouvre un œil, voit qu'on parle de lui avec des numéros, et le referme.",
      trouve: "<code>1.2</code> : envoyé pendant le traitement de 1, après 1.1. Le point, c'est l'imbrication."
    },
    {
      type: "ecrire",
      recit: "Sur ce plan-là, pas de cadres : ni alt, ni loop, ni break. Il faut se débrouiller avec des signes collés au message. « Une étoile, des crochets, une lettre, dit M. Dessous. On dirait le ciel. »",
      demande: "R : répété. C : seulement si. M : deux en même temps. S : un simple message.",
      montre: ["# 1  1.1 *[chaque nuit] : lire()", "# 2  1.2 [il pleut] : bouder()", "# 3  1.3a : compter()", "#    1.3b : ranger()", "# 4  1.4 : dormir()"],
      reponses: ["RCMS", "R C M S", "R, C, M, S"],
      faux: [
        { t: "CRMS", non: "L'étoile, c'est « autant de fois que ». Les crochets tout seuls, c'est « à condition que »." },
        { t: "RCSM", non: "3a et 3b partent ensemble : même numéro, deux lettres. Dormir, il le fait tout seul." }
      ],
      preuve: { lang: "python", dans: ["import re", "messages = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"R\" if \"*[\" in m else \"C\" if \"[\" in m else \"M\" if re.search(r\"\\da \", m) else \"S\" for m in messages))"], sortie: "RCMS" },
      indices: [
        "Une étoile devant les crochets : une boucle.",
        "Des crochets sans étoile : une condition.",
        "Une lettre après le numéro : pas un ordre alphabétique, deux choses à la fois."
      ],
      reussite: "Pour un vrai choix à plusieurs branches, il n'y a pas de signe : il faut revenir à la séquence. « Le ciel non plus ne dit pas tout », admet M. Dessous.",
      trouve: "<code>*[…]</code> répété, <code>[…]</code> si, <code>a</code> et <code>b</code> ensemble. Pas de alt, pas de break."
    },
    {
      type: "ecrire",
      recit: "D'en haut, on voit tout le monde : Blindé, Mlle Pie, la directrice, un petit garçon, le chien. On trace un trait entre ceux qui se sont parlé aujourd'hui. Et l'on ajoute un rectangle, pour celui qu'on cherche.",
      demande: "Lequel n'est relié à personne ? Écris son nom.",
      montre: ["# directrice -- blinde", "# directrice -- pie", "# blinde -- dessous", "# pie -- epargne", "# desire", "# dessous -- directrice"],
      reponses: ["desire", "désiré"],
      faux: [
        { t: "dessous", non: "Il est relié deux fois. On le lit à l'envers, mais il y est." },
        { t: "epargne", non: "Un seul trait, vers Mlle Pie. C'est peu, mais c'est un trait." }
      ],
      preuve: { lang: "python", dans: ["lignes = [l.strip(\"# \").split(\" -- \") for l in \"\"\"", "@", "\"\"\".strip().splitlines()]", "relies = {nom for l in lignes if len(l) == 2 for nom in l}", "print(*[nom for l in lignes for nom in l if nom not in relies])"], sortie: "desire" },
      indices: [
        "Cherche une ligne où il n'y a pas de trait.",
        "Un nom tout seul.",
        "Le seul de la liste que personne n'a jamais vu."
      ],
      reussite: "Un rectangle tout seul, au milieu des autres. « Cela n'existe pas, quelqu'un qui n'est relié à personne », dit la directrice. Le plan dit que si.",
      trouve: "Communication : le trait dit qui est relié à qui, le numéro dit dans quel ordre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison veut une copie pour Blindé, qui n'aime pas lire à l'envers. C'est la même scène, remise debout : une séquence. Les numéros s'en vont. C'est la hauteur qui les remplace.",
      demande: "Écris les quatre messages en séquence. À chaque fois, on attend.",
      montre: ["' 1   : ouvrir()     de D à B", "' 1.1 : allumer()    de B à L", "' 1.2 : reveiller()  de B à C", "' 2   : compter()    de D à P", "participant \"d : Directrice\" as D", "participant \"b : Blindé\" as B", "participant \"l : Lampe\" as L", "participant \"c : Chien\" as C", "participant \"p : Pie\" as P", "@"],
      reponses: ["D -> B : ouvrir()\nB -> L : allumer()\nB -> C : reveiller()\nD -> P : compter()"],
      faux: [
        { t: "D -> B : ouvrir()\nB -> L : allumer()\nD -> C : reveiller()\nD -> P : compter()", non: "1.2, c'est pendant le 1 : c'est Blindé qui réveille le chien. Il ne se lève que pour lui." },
        { t: "D -> B : ouvrir()\nD -> P : compter()\nB -> L : allumer()\nB -> C : reveiller()", non: "Le 2 vient après tout ce que le 1 a déclenché. Là, Mlle Pie compte dans le noir." },
        { t: "D ->> B : ouvrir()\nB ->> L : allumer()\nB ->> C : reveiller()\nD ->> P : compter()", non: "Deux pointes : personne n'attend personne. Tout le monde se cogne." }
      ],
      preuve: { lang: "uml", sortie: "1 | d : Directrice → b : Blindé | ouvrir() | attend\n1.1 | b : Blindé → l : Lampe | allumer() | attend\n1.2 | b : Blindé → c : Chien | reveiller() | attend\n2 | d : Directrice → p : Pie | compter() | attend", file: [{ messages: true }] },
      indices: [
        "Une ligne par message, dans l'ordre des numéros.",
        "Qui envoie, la flèche qui attend, qui reçoit, deux points, le message.",
        "La page te rend les numéros : ils doivent être ceux d'en haut."
      ],
      reussite: "Les numéros reviennent tout seuls : 1, 1.1, 1.2, 2. Le même contenu, sous deux angles. Blindé accroche le sien à l'endroit. M. Dessous garde l'autre."
    }
  ],
  fin: "Samedi matin, sur le plan vu du lustre, le rectangle tout seul n'est plus tout seul. Un trait, au crayon, va jusqu'à celui de la directrice. Et sur le trait, un message, avec son étoile : <code>1 *[chaque soir] : bonsoir()</code>. Il n'y a pas de réponse dessinée.",
  acquis: "Tu sais lire et numéroter un diagramme de communication, et le remettre debout.",
  suite: "Elle ne dit rien de la journée. Le soir, elle met son manteau, elle éteint, et elle s'arrête au milieu du hall vide. « Bonsoir », dit-elle. Dans le noir, sans bruit, quelqu'un vient de changer d'état. Pour comprendre lequel, il faudra une feuille de plus."
};
