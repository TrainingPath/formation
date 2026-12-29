/* Leçon 21 — « La Ville qui mue », épisode 21, le dernier : while, le parcours à l'envers, not in, hériter et rattraper, print.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Bonjour le monde",
  decor: "mue",
  decorFin: "horizon",
  avant: "Cette nuit, Vipérine mue, avec toute une ville sur le dos. Chacun tient un bout de corde. Le Clou n'a pas bougé depuis cent ans.",
  debut: "Minuit. « TIREZ », dit Basalte. Les cordes chantent. Au bout du bout, Tison tire, les yeux fermés, et il fume comme une cheminée. Le Clou grince. Sous vos pieds, vingt et un quartiers retiennent leur souffle. Un coup. Encore un.",
  but: "Délivre Vipérine, sans perdre un seul habitant.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Quarante pouces de fer dans la pierre blanche. À chaque coup, neuf cordes, neuf pouces. Personne ne crie. On entend seulement les moufles qui glissent.",
      demande: "Combien de coups faut-il ?",
      montre: ["clou = 40", "coups = 0", "while clou > 0:", "    clou -= 9", "    coups += 1", "print(coups)"],
      reponses: ["5"],
      faux: [
        { t: "4", non: "Après quatre coups, il reste encore quatre pouces. Et 4 est plus grand que 0." },
        { t: "40", non: "On compte les coups, pas les pouces." },
        { t: "-5", non: "Ça, c'est ce qu'il reste du clou, à la fin. On affiche <code>coups</code>." }
      ],
      preuve: { lang: "python" },
      indices: [
        "[L6] Enlève 9, encore et encore, tant qu'il en reste.",
        "40, 31, 22, 13…",
        "On s'arrête quand <code>clou</code> n'est plus au-dessus de 0. Combien de tours ?"
      ],
      reussite: "Au cinquième, le Clou saute comme un bouchon, et Hallebarde le reçoit dans les bras. « Pardon », dit-elle. Et cette fois, elle ne parle pas de sa lance.",
      trouve: "Le Clou est sorti. Pour la première fois depuis cent ans, plus rien ne la retient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La vieille peau se détache, et la ville avec. Il faut lâcher les anneaux un par un, en commençant par la queue. Dans l'autre sens, tout se déchire.",
      demande: "Écris ce qu'il faut parcourir : <code>anneaux</code>, du dernier au premier.",
      montre: ["for a in @:", "    print(\"lâchez :\", a)"],
      reponses: ["anneaux[::-1]", "reversed(anneaux)"],
      faux: [
        { t: "anneaux", non: "Dans ce sens-là, on commence par la tête. Tout se déchire." },
        { t: "anneaux[-1]", non: "Ça, c'est seulement le dernier anneau. Il les faut tous." },
        { t: "anneaux.reverse()", non: "<code>reverse</code> retourne la liste sur place, et ne rend rien à parcourir." },
        { t: "sorted(anneaux)", non: "Ce serait l'ordre alphabétique. La queue n'a pas l'esprit aussi scolaire." }
      ],
      preuve: { lang: "python", dans: ["anneaux = [\"Porte\", \"Fours\", \"Puits\", \"Clou\"]", "@"], sortie: "lâchez : Clou\nlâchez : Puits\nlâchez : Fours\nlâchez : Porte" },
      indices: [
        "[L7] Une découpe peut avoir un pas négatif.",
        "C'est ainsi que tu as lu le premier lambeau.",
        "Des crochets, deux fois deux points, et le pas."
      ],
      reussite: "Le Clou, le Puits, les Fours… Anneau après anneau, la ville descend d'un pouce, et se pose sur sa vieille peau, doucement, comme on repose un enfant endormi.",
      trouve: "La ville tient sur l'ancienne peau. La nouvelle glisse dessous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« On fait l'appel ! » crie le bourgmestre. Quatre cent deux noms. À la fin, il manque une voix. Il recommence, plus fort. Il manque toujours une voix.",
      demande: "Range dans <code>manque</code> la liste des noms de <code>ville</code> qui ne sont pas dans <code>presents</code>.",
      reponses: ["manque = [n for n in ville if n not in presents]"],
      faux: [
        { t: "manque = [n for n in ville if n in presents]", non: "Ça, ce sont ceux qui ont répondu. On cherche les autres." },
        { t: "manque = [n for n in presents if n not in ville]", non: "On cherche parmi toute la ville, et on enlève ceux qui sont là. Pas l'inverse." },
        { t: "manque = ville - presents", non: "Deux listes ne se soustraient pas comme deux nombres." }
      ],
      preuve: { lang: "python", dans: ["ville = [\"Pelure\", \"Ficelle\", \"Hallebarde\", \"Tison\"]", "presents = [\"Tison\", \"Pelure\", \"Hallebarde\"]", "@", "print(manque)"], sortie: "['Ficelle']" },
      indices: [
        "[L10] Une compréhension, avec une condition au bout.",
        "Pour chaque nom de la ville : est-il absent de la liste des présents ?",
        "« N'est pas dans » s'écrit avec deux mots collés par une espace : <code>not in</code>."
      ],
      reussite: "Ficelle ! Elle est là-haut, tout au bord du trou du Clou, sa corde à la main. Elle mesure. Le bord s'effrite.",
      trouve: "Il manque Ficelle. Elle est restée tout en haut."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Personne n'est assez près. Sauf quelqu'un. Vipérine se retourne, tout entière cette fois, sur toute sa longueur. Et elle essaie une chose qu'elle n'a jamais faite.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Serpent:", "    def tourner(self):", "        return \"impossible\"", "", "class Viperine(Serpent):", "    def tourner(self):", "        return \"je me retourne\"", "", "v = Viperine()", "try:", "    print(v.tourner())", "    print(v.peur)", "except AttributeError:", "    print(\"plus peur\")"],
      reponses: ["je me retourne\nplus peur"],
      faux: [
        { t: "impossible\nplus peur", non: "[L14] Vipérine a redéfini <code>tourner</code>. C'est sa version à elle qui compte." },
        { t: "je me retourne", non: "[L16] <code>v</code> n'a pas d'attribut <code>peur</code>. L'erreur est attrapée, et le filet parle." },
        { t: "plus peur", non: "La première ligne du <code>try</code> réussit, et s'affiche. C'est la suivante qui échoue." }
      ],
      preuve: { lang: "python" },
      indices: [
        "[L14] La fille passe avant la mère.",
        "[L16] Personne n'a jamais créé l'attribut <code>peur</code>.",
        "Une ligne réussit, la suivante échoue, et le filet l'attrape."
      ],
      reussite: "Du bout de la queue, celle qui a eu mal pendant cent ans, elle cueille Ficelle au vol, et la pose sur un toit. « 2537 pas, annonce Ficelle. Tout pile. »",
      trouve: "Le bout ne fait plus mal."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un long craquement, de la porte au Clou. Vipérine sort de sa vieille peau. Elle monte. Elle monte encore. Elle dépasse les toits, puis les nuages. Et derrière la mer, le jour se lève.",
      demande: "Fais-lui dire sa phrase. Celle de chaque matin, depuis toujours.",
      reponses: ["print(\"Bonjour le monde !\")"],
      faux: [
        { t: "print(Bonjour le monde !)", non: "[L1] Après tout ce chemin ! Un texte se met entre guillemets." },
        { t: "Print(\"Bonjour le monde !\")", non: "[L1] Une minuscule, comme au tout premier jour." },
        { t: "print(\"Bonjour\")" }
      ],
      preuve: { lang: "python", sortie: "Bonjour le monde !" },
      indices: [
        "[L1] La toute première chose que tu lui as fait dire.",
        "Elle salue quelqu'un de très grand, qu'elle n'avait jamais vu.",
        "Bonjour, à qui ? Au monde entier, avec un point d'exclamation."
      ],
      reussite: "Cette fois, il est là, le monde, tout entier, avec la mer au bout. Elle le dit à voix haute. Et rien ne tremble."
    }
  ],
  fin: "Très loin, derrière l'horizon, une autre voix, immense et grave, répond : « Bonjour. » Vipérine en perd son lorgnon. « Il y en a d'autres ? Comme moi ? » « Va voir », dit Hallebarde. Elle se penche sur les toits, les gens, les moufles levées. « Je reviendrai. Le reste suivra. »",
  acquis: "Tu as terminé Python : des variables aux objets, des boucles aux fichiers, tu sais écrire un vrai programme.",
  suite: "L'ancienne peau est devenue une vraie colline, et Lovée n'a plus jamais tremblé. Sauf une fois par an, la nuit du 20 mars, quand une très grande dame au lorgnon vient s'enrouler autour. Toutes les lampes frissonnent. « Un courant d'air », dit-elle."
};
