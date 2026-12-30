/* Leçon 9 — « Les Presque », épisode 9 : les doubles de test : stub, fake, mock, et la doublure de trop.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le ciré sur le portemanteau",
  decor: "port-6",
  decorFin: "salle-tisons",
  avant: "Dans la valise, vingt-six lettres d'adieu, jamais ouvertes, encore humides. Personne n'a été enlevé : les gens de Reste-Là sont partis, un par un. Quelqu'un les a remplacés avant le matin.",
  debut: "Le piège est simple. Un ciré jaune sur un portemanteau, à la fenêtre : de la rue, c'est Preuve. Une lettre d'adieu sur la table, toute fraîche, signée Tison. Et vous trois, cachés dans le four. « Une doublure, dit Preuve à voix basse, cela prend la place du vrai, le temps d'une question. »",
  but: "Fabrique les doublures, et attends qu'on vienne chercher la lettre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le port vend des billets pour la grande ville : le prix de la gare, plus deux pièces. Mais la gare change ses prix tous les matins. On lui met une doublure, qui répond toujours pareil.",
      demande: "Quel nombre la fiche doit-elle attendre ?",
      montre: ["class FausseGare:", "    def prix(self, ville):", "        return 10", "", "def prix_du_billet(gare, ville):", "    return gare.prix(ville) + 2", "", "print(prix_du_billet(FausseGare(), \"la grande ville\"))"],
      reponses: ["12"],
      faux: [
        { t: "10", non: "C'est ce que répond la doublure. La fonction qu'on teste ajoute quelque chose." },
        { t: "2", non: "Tu as oublié la gare. Même fausse, elle répond." }
      ],
      preuve: { lang: "python" },
      indices: [
        "La doublure répond toujours la même chose.",
        "La fonction ajoute sa part.",
        "Dix et deux."
      ],
      reussite: "Douze, aujourd'hui, demain, et le jour où la gare sera fermée. Si la lampe passe au rouge, ce sera la faute du port, pas de la gare.",
      trouve: "Un <em>stub</em> : une doublure qui donne toujours la même réponse."
    },
    {
      type: "toucher", code: true,
      recit: "Le registre du port pèse quarante kilos : il n'entre pas dans le four. On en fabrique un tout petit, qui marche pour de vrai, avec un simple dictionnaire.",
      demande: "Complète ce registre de poche.",
      montre: ["class RegistreDePoche:", "    def __init__(self):", "        self.lignes = {}", "    def inscrire(self, nom, mot):", "        self.lignes[nom] = mot", "    def lire(self, nom):", "        return @"],
      choix: [
        { t: "\"parti\"", non: "La même réponse pour tout le monde. Il oublierait tout ce qu'on lui dit." },
        { t: "self.lignes.get(nom)", oui: true },
        { t: "self.lignes", non: "Il te jette tout le registre à la figure. On ne demandait qu'une ligne." },
        { t: "nom", non: "Il répète le nom qu'on lui donne. Un perroquet, pas un registre." }
      ],
      preuve: { lang: "python", sortie: "parti partie None", dans: ["@", "r = RegistreDePoche()", "r.inscrire(\"Rame\", \"parti\")", "r.inscrire(\"Mie\", \"partie\")", "print(r.lire(\"Rame\"), r.lire(\"Mie\"), r.lire(\"Tac\"))"] },
      indices: [
        "Il doit rendre ce qu'on y a écrit, sous ce nom-là.",
        "Le mot est rangé dans <code>self.lignes</code>.",
        "Et si le nom n'y est pas : rien, sans tomber."
      ],
      reussite: "Il écrit, il relit, il tient dans une poche. Il oubliera tout à la fin de la fiche, et c'est très bien ainsi.",
      trouve: "Un <em>fake</em> : une vraie petite version, en mémoire. Parfait pour remplacer un stockage."
    },
    {
      type: "ordonner",
      recit: "Reste le visiteur. Il ne rendra rien, il ne dira rien : il prendra la lettre. On met à sa place un <code>Mock</code>, qui note tout ce qu'on lui demande.",
      demande: "Mets la fiche dans l'ordre : elle prouve que la lettre a été prise, une fois.",
      montre: ["from unittest.mock import Mock", "", "def test_la_lettre_est_prise():", "    @"],
      morceaux: [
        "    visiteur = Mock()",
        "    laisser_une_lettre(visiteur)",
        "    visiteur.prendre.assert_called_once()"
      ],
      preuve: { lang: "python", sortie: "le piège : vert\npersonne ne vient : rouge", dans: ["@", "def vrai(visiteur): visiteur.prendre(\"la lettre de Tison\")", "essayer(\"le piège\", laisser_une_lettre=vrai)", "essayer(\"personne ne vient\", laisser_une_lettre=lambda visiteur: None)"] },
      indices: [
        "Préparer, agir, vérifier. Encore.",
        "Il faut un visiteur avant de lui laisser une lettre.",
        "On compte les visites à la fin."
      ],
      reussite: "On ne regarde pas un résultat : il n'y en a pas. On regarde ce qui s'est <em>passé</em>. Une fois, pas deux.",
      trouve: "Un <em>mock</em> note les appels : <code>assert_called_once()</code> vérifie que l'action a eu lieu."
    },
    {
      type: "toucher",
      recit: "Tison adore les doublures. Il en met partout. Il vient d'en mettre une à la place de la fonction qu'il voulait vérifier. La lampe est verte. Elle est même très verte.",
      demande: "Que prouve sa fiche ?",
      montre: ["def test_prix_du_billet():", "    prix_du_billet = Mock(return_value=12)", "    assert prix_du_billet(\"la grande ville\") == 12"],
      choix: [
        { t: "Que le port calcule bien ses billets", non: "On n'a jamais appelé le port. Relis la première ligne." },
        { t: "Que la gare est ouverte", non: "La gare n'est même pas dans la fiche." },
        { t: "Rien : elle interroge la doublure, pas la fonction", oui: true }
      ],
      preuve: { lang: "python", sortie: "un port qui demande mille pièces : vert", dans: ["from unittest.mock import Mock", "@", "essayer(\"un port qui demande mille pièces\", prix_du_billet=lambda ville: 1000)"] },
      indices: [
        "Qui a répondu douze ?",
        "Celui à qui l'on avait dit de répondre douze.",
        "On double ce qui est <em>autour</em>, jamais ce qu'on teste."
      ],
      reussite: "« Tu as interrogé le portemanteau », dit Preuve. Tison regarde le ciré, à la fenêtre. Le ciré ne dit rien. Il est très fort.",
      trouve: "On double les frontières (réseau, base, courrier), jamais ce qu'on est en train de tester."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Minuit approche. Les rares voisins passent sous la fenêtre, et disent bonsoir au ciré jaune. S'il se tait, tout est perdu. Heureusement, Preuve répond toujours la même chose à tout.",
      demande: "Écris <code>FaussePreuve</code> : une classe dont la méthode <code>repondre(self, question)</code> rend toujours <code>\"Hmm.\"</code>",
      reponses: ["class FaussePreuve:\n    def repondre(self, question):\n        return \"Hmm.\""],
      faux: [
        { t: "class FaussePreuve:\n    def repondre(self, question):\n        print(\"Hmm.\")", non: "On l'entend dans la rue, mais elle ne <em>rend</em> rien : le voisin attend toujours." },
        { t: "class FaussePreuve:\n    def repondre(self, question):\n        return question", non: "« Vous dormez ? — Vous dormez ? » Le voisin a couru chercher le maire." },
        { t: "def repondre(question):\n    return \"Hmm.\"", non: "La réponse est bonne, mais il n'y a personne pour la dire. Il faut une classe autour." },
        { t: "class FaussePreuve:\n    def repondre(question):\n        return \"Hmm.\"", non: "Une méthode reçoit d'abord l'objet lui-même. Il manque le premier nom entre les parenthèses." }
      ],
      preuve: { lang: "python", sortie: "les voisins : vert", dans: ["@", "def bonsoir(voisine, question): return \"Bonne nuit.\" if voisine.repondre(question) == \"Hmm.\" else \"Au secours !\"", "def test_la_rue_n_y_voit_que_du_feu():", "    for question in [\"Vous dormez ?\", \"Belle nuit, non ?\", \"Vous avez maigri ?\"]:", "        assert bonsoir(FaussePreuve(), question) == \"Bonne nuit.\"", "essayer(\"les voisins\")"] },
      indices: [
        "Trois lignes : la classe, la méthode, ce qu'elle rend.",
        "Elle reçoit une question, et ne s'en sert pas.",
        "C'est la doublure la plus simple des trois."
      ],
      reussite: "« Vous dormez ? — Hmm. — Belle nuit, non ? — Hmm. » Les voisins s'en vont, contents. « On dirait tout à fait moi », dit Preuve. Elle a l'air un peu vexée."
    }
  ],
  fin: "Au matin, plus de lettre. À sa place, un rond d'eau. Vous n'avez rien vu : vous avez dormi, tous les trois. On frappe. C'est Tison, très droit, une brioche intacte à la patte. « Bonjour, dit-il. J'ai rangé la cuisine. » Or, Tison est à côté de toi, et il a la bouche pleine.",
  acquis: "Tu sais fabriquer un stub, un fake et un mock, et choisir ce qu'on double.",
  suite: "« Il est mieux que moi », souffle Tison, effondré. L'autre s'assoit, remercie, demande des nouvelles de tout le monde. Il ne sait pas où il est né. Il se rappelle seulement l'heure : minuit. « Minuit, répète Preuve. Et si l'on arrêtait minuit ? »"
};
