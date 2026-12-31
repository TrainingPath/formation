/* Leçon 12 — « Les Presque », épisode 12 : un kata, la liste de tests, quatre petits cycles.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le pain, depuis le début",
  decor: "salle-boulangere",
  decorFin: "salle-verte",
  avant: "La nuit dernière, tout s'est retourné : on pose la question d'abord, et Étale fait la réponse. Le passeur est revenu, et il sait dire non. C'est le tour de Mie, la boulangère.",
  debut: "Même salle, même table. Mais la porte est ouverte, et il y a de la farine partout. Mie est assise en face de toi, toute neuve. Elle ne sait rien. « Qu'est-ce que c'est ? — Du pain. — C'est beau », dit-elle. Preuve a apporté une liste. Il y a cinq lignes. On les cochera une à une.",
  but: "Apprends le prix du pain à Mie, une question à la fois.",
  etapes: [
    {
      type: "toucher",
      recit: "La liste : 1 pain, 2 pièces. 3 pains, 6 pièces. 12 pains, 20 pièces. 11 pains, 22 pièces. 0 pain, on refuse. La première case est cochée : Mie répond « deux », à tout ce qu'on lui demande.",
      demande: "Quelle ligne prendre ensuite, pour un tout petit pas ?",
      montre: ["def prix_pain(pains):", "    return 2"],
      choix: [
        { t: "12 pains, 20 pièces", non: "Il lui faudrait apprendre à multiplier <em>et</em> à offrir, d'un seul coup. C'est un grand pas." },
        { t: "3 pains, 6 pièces", oui: true },
        { t: "1 pain, 2 pièces, encore une fois", non: "Elle la connaît. Elle restera verte, et ne saura rien de plus." }
      ],
      preuve: { lang: "python", sortie: "un pain : vert\ntrois pains : rouge\ntrois pains, si elle multiplie : vert", dans: ["@", "def test_un(): assert prix_pain(1) == 2", "essayer(\"un pain\")", "def test_trois(): assert prix_pain(3) == 6", "essayer(\"trois pains\")", "essayer(\"trois pains, si elle multiplie\", prix_pain=lambda pains: pains * 2)"] },
      indices: [
        "Un pas, c'est une seule chose nouvelle.",
        "Il faut que la lampe passe au rouge.",
        "Et qu'une toute petite réponse la ramène au vert."
      ],
      reussite: "Rouge. Mie regarde les trois pains. Elle les touche, un par un. « Deux, et deux, et deux », dit-elle. Verte. Preuve coche, avec un vrai crayon.",
      trouve: "La liste de tests : une ligne à la fois, la plus petite d'abord."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La douzaine. On pose la fiche : rouge, Mie réclame vingt-quatre. C'est ici qu'elle s'était défaite, la première fois. Elle s'en souvient peut-être. Elle a caché ses mains sous la table.",
      demande: "Écris la fonction pour que les trois fiches soient vertes : à partir de 12, deux pains sont offerts.",
      montre: ["def test_un():     assert prix_pain(1) == 2", "def test_trois():  assert prix_pain(3) == 6", "def test_douze():  assert prix_pain(12) == 20", "", "def prix_pain(pains):", "    @"],
      reponses: ["if pains >= 12:\n    return (pains - 2) * 2\nreturn pains * 2", "if pains < 12:\n    return pains * 2\nreturn (pains - 2) * 2"],
      faux: [
        { t: "if pains > 12:\n    return (pains - 2) * 2\nreturn pains * 2", non: "À treize, elle offre. À douze, elle réclame encore vingt-quatre. C'est exactement l'ancienne Mie." },
        { t: "return pains * 2", non: "Elle sait multiplier. La douzaine reste rouge." },
        { t: "return (pains - 2) * 2", non: "Elle offre deux pains à tout le monde. Pour un seul, elle te <em>donne</em> deux pièces." },
        { t: "if pains == 12:\n    return 20\nreturn pains * 2", non: "Les trois fiches sont vertes, et elle n'a appris qu'un seul nombre. À trente, plus rien d'offert." }
      ],
      preuve: { lang: "python", sortie: "les trois fiches : vert\ntrente pains : 56", dans: ["@", "essayer(\"les trois fiches\")", "print(\"trente pains :\", prix_pain(30))"] },
      indices: [
        "Une condition, puis deux façons de répondre.",
        "« À partir de » comprend douze.",
        "Deux pains offerts : on en paie deux de moins."
      ],
      reussite: "Verte. Mie ressort ses mains. Il y a de la farine dessus, et elles ne coulent pas. « Dix payés, deux offerts, dit-elle. C'est gentil, comme règle. »",
      trouve: "Une fiche rouge, juste assez de code, une fiche verte. On n'écrit pas ce que rien ne demande."
    },
    {
      type: "toucher",
      recit: "Onze pains, vingt-deux pièces. On pose la fiche, et la Lampe est verte tout de suite. Mie n'a rien eu à apprendre. « Alors, elle ne sert à rien », dit Tison, qui a faim.",
      demande: "À quoi sert-elle ?",
      montre: ["def test_onze():", "    assert prix_pain(11) == 22"],
      choix: [
        { t: "À rien : une fiche verte du premier coup se jette", non: "Imagine que quelqu'un, un jour, écrive 11 à la place de 12. Qui le verra ?" },
        { t: "À vérifier que Mie sait multiplier", non: "Trois pains suffisaient pour cela. Regarde plutôt où tombe ce nombre-là." },
        { t: "À garder le bord : si la règle glisse d'un cran, un jour, elle passera au rouge", oui: true }
      ],
      preuve: { lang: "python", sortie: "aujourd'hui : vert\nle jour où la règle glisse : rouge", dans: ["@", "essayer(\"aujourd'hui\", prix_pain=lambda n: (n - 2) * 2 if n >= 12 else n * 2)", "essayer(\"le jour où la règle glisse\", prix_pain=lambda n: (n - 2) * 2 if n >= 11 else n * 2)"] },
      indices: [
        "Où la règle change-t-elle ?",
        "Onze, c'est juste avant.",
        "Elle ne fait rien apprendre. Elle empêche d'oublier."
      ],
      reussite: "Elle verrouille. Personne ne la regardera pendant des années, et puis, un matin, elle dira : attention. « Comme un veilleur », dit Mie.",
      trouve: "Un test vert du premier coup peut verrouiller un bord, contre les erreurs à venir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Zéro pain. L'ancienne disait : zéro pièce, avec un sourire. La fiche attend une <code>ValueError</code>. Elle est rouge, et Mie ne voit pas du tout pourquoi on refuserait quelque chose à quelqu'un.",
      demande: "Écris les deux lignes qui manquent, tout en haut de la fonction.",
      montre: ["import pytest", "", "def test_zero():", "    with pytest.raises(ValueError):", "        prix_pain(0)", "", "def prix_pain(pains):", "    @", "    if pains >= 12:", "        return (pains - 2) * 2", "    return pains * 2"],
      reponses: ["if pains < 1:\n    raise ValueError(\"il faut au moins un pain\")", "if pains <= 0:\n    raise ValueError", "if pains == 0:\n    raise ValueError(\"aucun pain\")"],
      faux: [
        { t: "if pains < 1:\n    return ValueError", non: "Tu la lui <em>donnes</em>, comme une pièce. Il faut la lever." },
        { t: "if pains < 1:\n    return 0", non: "Zéro pièce, avec un sourire. On l'a déjà connue, celle-là." },
        { t: "raise ValueError(\"il faut au moins un pain\")", non: "Elle refuse tout le monde, maintenant. Il manque la condition." }
      ],
      preuve: { lang: "python", sortie: "la fiche : vert\nun pain : 2", dans: ["@", "essayer(\"la fiche\")", "print(\"un pain :\", prix_pain(1))"] },
      indices: [
        "Une condition, puis le mot qui lève une erreur.",
        "Elle doit passer avant tout le reste.",
        "Moins d'un pain : on refuse."
      ],
      reussite: "« Je suis désolée, dit Mie, il n'y a rien à vendre. » Elle devient toute rouge. Puis elle rit. Preuve coche la dernière ligne, et la feuille est pleine.",
      trouve: "Le cas d'erreur aussi a droit à son tour : la fiche avec <code>raises</code>, puis la condition."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Mie prend elle-même une fiche blanche, et te la tend. « Et le soir ? S'il en reste ? » Le soir, tout est à moitié prix. Une panière à 20 pièces n'en coûte plus que 10.",
      demande: "Un tour complet, tout seul : écris la fiche, puis la fonction <code>prix_du_soir(prix)</code>.",
      reponses: ["def test_le_soir_moitie_prix():\n    assert prix_du_soir(20) == 10\n\ndef prix_du_soir(prix):\n    return prix // 2", "def test_le_soir_moitie_prix():\n    assert prix_du_soir(20) == 10\n\ndef prix_du_soir(prix):\n    return prix / 2"],
      faux: [
        { t: "def prix_du_soir(prix):\n    return prix // 2", non: "La réponse est juste. Mais où est la question ? Elle devait venir en premier." },
        { t: "def test_le_soir_moitie_prix():\n    assert prix_du_soir(20) == 10", non: "Rouge, pour la bonne raison. Tu es à la moitié du tour : fais-la passer au vert." },
        { t: "def test_le_soir():\n    assert prix_du_soir(20) == 10\n\ndef prix_du_soir(prix):\n    return 10", non: "Verte ! Et tout coûte dix, le soir, même un pain à deux pièces. Encore un petit effort." }
      ],
      preuve: { lang: "python", sortie: "Mie, le soir : vert\nsi elle ne savait pas : rouge\nune panière à 6 pièces : True", dans: ["@", "sait = prix_du_soir", "essayer(\"Mie, le soir\", prix_du_soir=sait)", "essayer(\"si elle ne savait pas\", prix_du_soir=lambda prix: prix)", "print(\"une panière à 6 pièces :\", sait(6) == 3)"] },
      indices: [
        "D'abord une fonction qui commence par <code>test_</code>.",
        "Vingt, le soir, cela fait dix.",
        "Puis la vraie, qui divise par deux ce qu'on lui donne."
      ],
      reussite: "Rouge, vert. Sans un mot, Mie prend ta fiche et l'épingle au mur, à côté des autres. Il y en a six. C'est tout ce qu'elle est. C'est déjà quelqu'un."
    }
  ],
  fin: "Au matin, une odeur. Vous dévalez l'escalier. Mie sort douze pains du four, en met dix dans un panier, et deux à côté. « Ceux-là sont offerts », dit-elle. Puis elle casse un croûton, souffle dessus, et le donne à Tison. Cela, aucune fiche ne le lui avait appris.",
  acquis: "Tu sais dérouler un kata : une liste, un petit cycle par ligne, et des nombres au bord.",
  suite: "Au-dessus du port, le phare tourne. « À l'envers », remarque l'autre Tison, très poliment. Tous les phares du monde tournent de l'autre côté. « C'est Fanal, dit Preuve. Il est là depuis quarante ans. » Étale baisse la tête. « C'était mon premier », dit-elle."
};
