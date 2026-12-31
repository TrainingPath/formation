/* Leçon 13 — « La Ville qui mue », épisode 13 : le constructeur qui valide, l'attribut privé, la propriété, __str__.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Privé par politesse",
  decor: "clou",
  avant: "Ficelle a voulu mesurer Vipérine. Elle a marché une heure dans les murs. Ensuite, elle est allée droit à la mairie.",
  debut: "Les papiers de Lovée tiennent dans un coffre. Tout y est clair, sauf une ligne, qui commence par un petit tiret bas : <code>_clou</code>. « C'est privé, dit le bourgmestre Pelure. Par politesse. On n'y touche pas, et on n'en parle pas. » Son chapeau tremble.",
  but: "Lis ce que la ville cache, sans rien forcer.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, la page des douleurs. À la fondation, quelqu'un a essayé d'y inscrire un nombre qui n'arrangeait personne. Le constructeur a corrigé.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Douleur:", "    def __init__(self, niveau):", "        self.niveau = min(10, niveau)", "", "a = Douleur(3)", "b = Douleur(250)", "print(a.niveau)", "print(b.niveau)"],
      reponses: ["3\n10"],
      faux: [
        { t: "3\n250", non: "Le constructeur garde le plus petit des deux nombres. Entre 10 et 250 ?" },
        { t: "10\n10", non: "Pour la première, le plus petit des deux n'est pas 10." }
      ],
      preuve: { lang: "python" },
      indices: [
        "<code>min</code> rend le plus petit de ses deux nombres.",
        "Pour <code>a</code> : le plus petit de 10 et 3.",
        "Pour <code>b</code> : le plus petit de 10 et 250."
      ],
      reussite: "« Au-delà de dix, on n'écrit pas, explique le bourgmestre. C'est le règlement. » Ficelle pose le doigt sur le vrai nombre. 250. Quelqu'un a eu mal, très mal, et on a noté dix.",
      trouve: "Le constructeur corrige ce qu'on lui donne. On a caché une douleur."
    },
    {
      type: "toucher", code: true,
      recit: "Tison voudrait y écrire moins cinq : « Ça fera moins mal que pas mal du tout. » Le coffre refuse, poliment. Un gardien surveille chaque écriture.",
      demande: "Quelle condition fait refuser les nombres négatifs ?",
      montre: ["class Douleur:", "    def __init__(self, niveau):", "        self._niveau = niveau", "", "    @property", "    def niveau(self):", "        return self._niveau", "", "    @niveau.setter", "    def niveau(self, valeur):", "        if @:", "            self._niveau = valeur"],
      choix: [
        { t: "self._niveau >= 0", non: "Tu vérifies l'ancienne valeur, pas celle qui arrive." },
        { t: "valeur >= 0", oui: true },
        { t: "valeur < 0", non: "Celle-là n'accepte que les nombres négatifs. C'est tout le contraire." },
        { t: "niveau >= 0", non: "Ici, le nombre qui arrive s'appelle autrement. Regarde entre les parenthèses." }
      ],
      preuve: { lang: "python", dans: ["@", "", "d = Douleur(7)", "d.niveau = -5", "print(\"après -5 :\", d.niveau)", "d.niveau = 2", "print(\"après 2 :\", d.niveau)"], sortie: "après -5 : 7\naprès 2 : 2" },
      indices: [
        "Le gardien doit regarder ce qui veut entrer.",
        "Ce qui veut entrer porte un nom, dans la ligne <code>def</code>.",
        "On accepte zéro, et tout ce qui est au-dessus."
      ],
      reussite: "-5 est refusé, 2 est accepté. On écrit <code>d.niveau = 2</code>, tout simplement, et le gardien veille sans qu'on le voie. Hallebarde le salue. On ne sait jamais.",
      trouve: "Un gardien (le setter) vérifie avant d'écrire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur la dernière page, une fiche illisible : <code>&lt;__main__.Clou object at 0x7f…></code>. « Personne n'a pris la peine d'écrire comment l'afficher », dit Ficelle.",
      demande: "Complète la méthode qu'appelle <code>print</code> : elle rend <code>poids</code>, puis <strong> tonnes</strong>.",
      montre: ["class Clou:", "    def __init__(self, poids):", "        self.poids = poids", "", "    def __str__(self):", "        @", "", "print(Clou(40))"],
      reponses: ["return f\"{self.poids} tonnes\"", "return str(self.poids) + \" tonnes\""],
      faux: [
        { t: "print(f\"{self.poids} tonnes\")", non: "<code>__str__</code> n'affiche pas : elle rend un texte, et <code>print</code> s'en occupe." },
        { t: "return f\"{poids} tonnes\"", non: "Le poids est sur la fiche. Il faut le demander à <code>self</code>." },
        { t: "return self.poids", non: "Il faut rendre un texte. Là, c'est un nombre tout nu." }
      ],
      preuve: { lang: "python", sortie: "40 tonnes" },
      indices: [
        "Cette méthode doit rendre un texte.",
        "Une f-string convient très bien.",
        "<code>return</code>, puis le poids lu sur <code>self</code>, puis le mot tonnes."
      ],
      reussite: "Quarante tonnes. « Un clou de quarante tonnes, dit Hallebarde, ça ne tient pas une ville. Ça la cloue. » Mais clouée à quoi ?",
      trouve: "Le Clou pèse 40 tonnes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste <code>_clou</code>. On ne force pas un tiret bas. Mais on peut ouvrir une fenêtre, pour regarder sans toucher. Le bourgmestre s'est assis par terre.",
      demande: "Dans la classe, écris la propriété <code>clou</code>, en lecture seule, qui rend <code>_clou</code>.",
      montre: ["class Ville:", "    def __init__(self):", "        self._clou = \"planté dans quelqu'un\"", "", "    @", "", "print(Ville().clou)"],
      reponses: ["@property\ndef clou(self):\n    return self._clou"],
      faux: [
        { t: "def clou(self):\n    return self._clou", non: "Il manque la petite ligne qui en fait une propriété. Sans elle, on affiche la méthode, pas ce qu'elle rend." },
        { t: "@property\ndef clou(self):\n    return _clou", non: "<code>_clou</code> est rangé sur l'objet. Demande-le à <code>self</code>." },
        { t: "@property\ndef clou():\n    return self._clou", non: "Même une propriété reçoit <code>self</code>." },
        { t: "clou = self._clou", non: "Ici, dans la classe mais hors des méthodes, <code>self</code> n'existe pas encore." }
      ],
      preuve: { lang: "python", sortie: "planté dans quelqu'un" },
      indices: [
        "Trois lignes. La première commence par une arobase.",
        "Le décorateur s'appelle <code>property</code>, et se colle au-dessus de la méthode.",
        "La méthode porte le nom <code>clou</code>, reçoit <code>self</code>, et rend la case cachée."
      ],
      reussite: "« Planté dans quelqu'un. » Ficelle relit, plus bas. Personne ne respire. Le bourgmestre enlève son chapeau, pour la première fois de sa vie."
    }
  ],
  fin: "« Mon père le savait, dit-il. Et son père. On se le dit à l'oreille, et on n'en parle plus jamais. Si on enlève le Clou, la ville bouge. Alors on a laissé. » « Cent ans ? » dit Ficelle. « Cent ans. » Tout en bas, Vipérine chantonne.",
  acquis: "Tu sais protéger un attribut, le laisser lire, et refuser une mauvaise valeur.",
  suite: "« Quelqu'un, répète Hallebarde. Pas quelque chose. » Elle regarde sa page de conditions. Pour « quelqu'un », rien n'est prévu. Il faut savoir qui."
};
