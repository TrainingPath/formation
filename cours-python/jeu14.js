/* Leçon 14 — « La Ville qui mue », épisode 14 : hériter et redéfinir, isinstance, super(), écrire une classe fille.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Si ça siffle comme un serpent",
  decor: "loge",
  avant: "Le Clou de Lovée est planté dans quelqu'un. Le bourgmestre le savait. Hallebarde, elle, ne perce que des monstres, jamais des gens.",
  debut: "Hallebarde a posé sa lance contre le mur. Elle s'accroupit devant la loge, dans un bruit de casseroles. « Petite. Je dois être sûre. Montre-moi ce que tu sais faire. » Vipérine essuie son lorgnon, longtemps. « Siffler, dit-elle. Muer. Et attendre. »",
  but: "Trouve ce qu'est Vipérine, d'après ce qu'elle sait faire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le grand livre des créatures range chacun sous sa famille. Celui qui ne précise rien fait comme sa mère. Celui qui précise fait à sa façon.",
      demande: "Qu'entend-on ?",
      montre: ["class Serpent:", "    def siffler(self):", "        print(\"SSS\")", "    def muer(self):", "        print(\"crac\")", "", "class Couleuvre(Serpent):", "    def siffler(self):", "        print(\"pfff\")", "", "c = Couleuvre()", "c.siffler()", "c.muer()"],
      reponses: ["pfff\ncrac"],
      faux: [
        { t: "SSS\ncrac", non: "La couleuvre a sa propre façon de siffler : elle remplace celle de sa mère." },
        { t: "pfff", non: "La couleuvre n'a rien dit sur <code>muer</code>. Elle l'a donc reçu de sa mère." },
        { t: "SSS\npfff\ncrac", non: "Redéfinir remplace. Sans <code>super()</code>, on n'entend pas la mère." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Cherche d'abord dans <code>Couleuvre</code>, puis dans sa mère.",
        "<code>siffler</code> est dans les deux. <code>muer</code> est dans une seule.",
        "La fille passe avant la mère."
      ],
      reussite: "« Pfff », fait Vipérine. C'est exactement ça. Hallebarde coche une ligne. « Et muer ? » « L'année dernière, dit-elle. Enfin, je crois. C'était il y a cent ans. »",
      trouve: "La fille reçoit tout de sa mère, et change ce qu'elle veut."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Hallebarde pose ses trois questions, dans l'ordre, comme toujours. Vipérine y répond elle-même. Sa voix baisse à chaque ligne.",
      demande: "Quelles sont les trois réponses ?",
      montre: ["class Serpent:", "    pass", "", "class Couleuvre(Serpent):", "    pass", "", "v = Couleuvre()", "print(isinstance(v, Couleuvre))", "print(isinstance(v, Serpent))", "print(isinstance(Serpent(), Couleuvre))"],
      reponses: ["True\nTrue\nFalse"],
      faux: [
        { t: "True\nFalse\nFalse", non: "Une couleuvre EST un serpent. Hériter, c'est exactement ça." },
        { t: "True\nTrue\nTrue", non: "Toute couleuvre est un serpent, mais tout serpent n'est pas une couleuvre." },
        { t: "False\nTrue\nFalse", non: "<code>v</code> a bien été créée à partir de <code>Couleuvre</code>." }
      ],
      preuve: { lang: "python" },
      indices: [
        "« Est-ce une couleuvre ? » « Est-ce un serpent ? »",
        "Un objet appartient à sa classe, et à toutes les classes au-dessus.",
        "La troisième question demande si un serpent quelconque est une couleuvre."
      ],
      reussite: "« Petite, et serpent. » Hallebarde ne coche pas. Elle regarde l'écaille que Ficelle a rapportée des tunnels, puis le bout de cou de Vipérine. Même blanc. Même dessin.",
      trouve: "Les écailles des tunnels ont le même dessin que celles de Vipérine."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans le livre, il y a une page pour les serpents dont on connaît le nombre de quartiers. Une seule fiche. Personne ne l'a jamais finie.",
      demande: "Fais ranger <code>nom</code> par le constructeur de la mère.",
      montre: ["class Serpent:", "    def __init__(self, nom):", "        self.nom = nom", "", "class Grand(Serpent):", "    def __init__(self, nom, quartiers):", "        @", "        self.quartiers = quartiers", "", "g = Grand(\"Lovée\", 21)", "print(g.nom, g.quartiers)"],
      reponses: ["super().__init__(nom)"],
      faux: [
        { t: "super().__init__()", non: "La mère attend un nom. Il faut le lui passer." },
        { t: "super(nom)", non: "<code>super()</code> désigne la mère. Il reste à appeler son constructeur, avec un point." },
        { t: "self.nom = nom", marche: true, non: "Ça marche, mais tu refais le travail de la mère. Demande-le-lui." },
        { t: "__init__(nom)", non: "Le constructeur de qui ? Il faut dire que c'est celui de la mère." }
      ],
      preuve: { lang: "python", sortie: "Lovée 21" },
      exige: { motif: "super\\s*\\(", non: "Ça marche, mais tu refais le travail de la mère. Demande-le-lui." },
      indices: [
        "Un mot désigne la classe mère : <code>super()</code>.",
        "Un point, puis le nom du constructeur, avec ses tirets bas.",
        "Et entre les parenthèses, ce que la mère attend."
      ],
      reussite: "Lovée, 21 quartiers. « Lovée, dit Ficelle. Ça ne veut pas dire « blanche ». Ça veut dire « enroulée ». Comme un serpent qui dort. »",
      trouve: "« Lovée » veut dire enroulée. Comme un serpent qui dort."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Hallebarde tend la plume à Vipérine. « La dernière fiche, c'est toi qui la dictes. Qu'est-ce que tu fais, le matin, que personne d'autre ne fait ? »",
      demande: "Écris <code>Viperine</code>, fille de <code>Serpent</code>. Sa méthode <code>siffler</code> affiche <strong>Bonjour le monde !</strong>",
      reponses: ["class Viperine(Serpent):\n    def siffler(self):\n        print(\"Bonjour le monde !\")"],
      faux: [
        { t: "class Viperine:\n    def siffler(self):\n        print(\"Bonjour le monde !\")", non: "Et sa mère ? Sans elle, Vipérine ne sait plus muer. Le nom de la mère va entre parenthèses." },
        { t: "class Viperine(Serpent):\n    def siffler():\n        print(\"Bonjour le monde !\")", non: "Il manque <code>self</code> : une méthode a toujours besoin de savoir qui elle est." },
        { t: "class Viperine(Serpent):\n    def siffler(self):\n        return \"Bonjour le monde !\"", non: "Elle le pense, mais elle ne le dit pas. Il faut l'afficher." },
        { t: "class Serpent(Viperine):\n    def siffler(self):\n        print(\"Bonjour le monde !\")", non: "À l'envers ! C'est la fille qu'on déclare, et la mère qu'on met entre parenthèses." }
      ],
      preuve: { lang: "python", dans: ["class Serpent:", "    def siffler(self):", "        print(\"SSS\")", "    def muer(self):", "        print(\"crac\")", "", "@", "", "for s in [Serpent(), Viperine()]:", "    s.siffler()", "Viperine().muer()"], sortie: "SSS\nBonjour le monde !\ncrac" },
      indices: [
        "La première ligne nomme la fille, puis la mère entre parenthèses.",
        "Dedans, une méthode qui remplace celle de la mère.",
        "<code>siffler</code> reçoit <code>self</code>, et affiche la phrase du matin."
      ],
      reussite: "« Bonjour le monde ! » Elle le dit, comme chaque matin. Et comme chaque matin, toutes les lampes de la rue se mettent à trembler. Cette fois, tout le monde regarde les lampes. Puis elle."
    }
  ],
  fin: "« Petite, dit Hallebarde, tout doucement. Le reste… il suit jusqu'où ? » Vipérine ouvre la bouche, et ne trouve rien à répondre. Alors, pour la première fois de sa vie, elle se retourne. Elle regarde le trou. Elle le regarde longtemps. « Ah », dit-elle.",
  acquis: "Tu sais faire hériter une classe, redéfinir une méthode, et appeler la mère avec <code>super()</code>.",
  suite: "Le lendemain, le rideau pend devant une loge vide. Et la ville ne tremble plus du tout, ce qui est bien pire. Il reste moins d'une semaine avant la mue. Tout seuls, vous n'y arriverez pas."
};
