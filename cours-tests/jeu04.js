/* Leçon 4 — « Les Presque », épisode 4 : les cas limites, pytest.raises, match, et le bloc trop large.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Toujours au bord",
  decor: "port-24",
  avant: "L'inspectrice Preuve démasque les Presque avec la Lampe, qui joue toutes les fiches de questions. Mais ils apprennent : le troisième passeur ne se trompait plus que d'un seul jour.",
  debut: "Au marché aux poissons, Balthazar vend ses perches deux pièces l'une. À partir de dix, deux sont offertes. Il pèse, il emballe, il rend la monnaie. Vous l'avez regardé toute la matinée, et il a eu juste à chaque fois. « Regardez mieux, dit Preuve. Regardez au bord. »",
  but: "Trouve l'endroit exact où le poissonnier se trompe.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La règle change à dix. Un Presque a mal entendu : il a cru qu'il fallait en prendre <em>plus</em> de dix. Partout ailleurs, il est parfait.",
      demande: "Une seule question le trahit. Laquelle ?",
      montre: ["perches = @"],
      choix: [
        { t: "9", non: "Neuf perches, dix-huit pièces. La règle n'a pas encore changé, et lui non plus." },
        { t: "10", oui: true },
        { t: "11", non: "Onze, c'est plus que dix : là, il offre les deux perches comme tout le monde." },
        { t: "100", non: "Cent, c'est loin du bord. Il est très à l'aise, loin du bord." }
      ],
      preuve: { lang: "python", sortie: "trahi", dans: ["def vrai(n): return n * 2 if n < 10 else (n - 2) * 2", "def presque(n): return n * 2 if n <= 10 else (n - 2) * 2", "@", "print(\"trahi\" if vrai(perches) != presque(perches) else \"rien vu\")"] },
      indices: [
        "« À partir de » et « plus de » ne se séparent qu'à un endroit.",
        "Juste avant, juste après, et surtout : pile.",
        "Le nombre écrit dans la règle."
      ],
      reussite: "Pile dix. Vingt pièces au lieu de seize. Vous l'aviez regardé servir neuf perches, puis onze, puis trente. Personne n'en avait demandé dix.",
      trouve: "Les bugs vivent aux bornes : juste avant, juste après, et pile dessus."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a d'autres bords. Zéro, par exemple. Louer une barque pour zéro jour n'a pas de sens : le vrai passeur refuse, avec une <code>ValueError</code>. Le refus aussi, cela se vérifie.",
      demande: "Comment exiger qu'il refuse ?",
      montre: ["def test_zero_jour_est_refuse():", "    @", "        prix_barque(0)"],
      choix: [
        { t: "with pytest.raises(ValueError):", oui: true },
        { t: "with pytest.raises(TypeError):", non: "Le vrai passeur ne refuse pas pour cette raison-là : zéro est bien un nombre." },
        { t: "if prix_barque(0) == ValueError:", non: "Une erreur ne se <em>rend</em> pas : elle se lève, et tout s'arrête là." },
        { t: "for essai in range(3):", non: "Insister ne sert à rien. Au premier refus, le test tombe." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\nle passeur qui accepte tout : rouge", dans: ["import pytest", "def vrai(jours):", "    if jours < 1: raise ValueError(\"il faut un nombre positif\")", "    return jours * 3", "def presque(jours): return jours * 3", "@", "essayer(\"la règle\", prix_barque=vrai)", "essayer(\"le passeur qui accepte tout\", prix_barque=presque)"] },
      indices: [
        "On ouvre un bloc, et on annonce l'erreur qu'on attend.",
        "<em>Raise</em> : lever.",
        "Le nom de l'erreur est dans le récit."
      ],
      reussite: "Un Presque ne sait pas refuser. Il veut tellement bien faire. Zéro jour ? Zéro pièce, avec un grand sourire.",
      trouve: "<code>pytest.raises(…)</code> : vert si l'erreur attendue arrive, rouge si rien n'arrive."
    },
    {
      type: "toucher",
      recit: "Tison veut vérifier que <code>prix_barque</code> refuse les mots. Il écrit deux lignes dans le bloc. La lampe devient verte aussitôt. Il se rengorge.",
      demande: "Qu'est-ce qui a été prouvé, au juste ?",
      montre: ["def test_les_mots_sont_refuses():", "    with pytest.raises(ValueError):", "        jours = int(\"sept\")", "        prix_barque(jours)"],
      choix: [
        { t: "Que <code>prix_barque</code> refuse les mots", non: "On ne l'a jamais appelée. Regarde quelle ligne tombe la première." },
        { t: "Rien : c'est <code>int(\"sept\")</code> qui est tombé, avant même d'appeler <code>prix_barque</code>", oui: true },
        { t: "Que « sept » est un nombre de jours valable", non: "Verte veut dire qu'une <code>ValueError</code> a été levée. Mais par qui ?" }
      ],
      preuve: { lang: "python", sortie: "même sans passeur : vert", dans: ["import pytest", "def prix_barque(jours): raise SystemExit(\"appelée\")", "@", "essayer(\"même sans passeur\")"] },
      indices: [
        "Dès qu'une ligne tombe, on sort du bloc.",
        "La première ligne essaie de changer un mot en nombre.",
        "Elle lève elle-même une <code>ValueError</code>."
      ],
      reussite: "Même s'il n'y avait pas de passeur du tout, la lampe serait verte. « Une seule ligne dans le bloc, dit Preuve. Celle qu'on soupçonne. Jamais deux. »",
      trouve: "Dans le bloc <code>raises</code> : une seule ligne, celle qu'on teste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier bord : en dessous de zéro. Le vrai refuse, et dit pourquoi. Le Presque, lui, rend des pièces à qui n'a rien loué. Il y a déjà la queue devant chez lui.",
      demande: "Écris une fiche entière : <code>prix_barque(-2)</code> doit lever une <code>ValueError</code>.",
      montre: ["import pytest", "", "@"],
      reponses: ["def test_refuse_les_jours_negatifs():\n    with pytest.raises(ValueError):\n        prix_barque(-2)", "def test_refuse_les_jours_negatifs():\n    with pytest.raises(ValueError, match=\"positif\"):\n        prix_barque(-2)"],
      faux: [
        { t: "def test_refuse_les_jours_negatifs():\n    assert prix_barque(-2) == ValueError", non: "Le vrai ne rend rien : il lève, et ton test tombe avec lui. Il faut l'attendre dans un bloc." },
        { t: "def test_refuse_les_jours_negatifs():\n    with pytest.raises(ValueError):\n        prix_barque(2)", non: "Deux jours, c'est permis. Personne ne refusera, et la lampe sera rouge pour tout le monde." },
        { t: "def test_jours_negatifs():\n    assert prix_barque(-2) == -6", non: "Tu exiges qu'il se trompe comme le Presque." },
        { t: "with pytest.raises(ValueError):\n    prix_barque(-2)", non: "La question est bonne, mais elle n'est sur aucune fiche. La Lampe cherche une fonction." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\nle généreux : rouge", dans: ["@", "def vrai(jours):", "    if jours < 1: raise ValueError(\"il faut un nombre positif\")", "    return jours * 3", "def presque(jours): return jours * 3", "prix_barque = vrai", "essayer(\"la règle\", prix_barque=vrai)", "essayer(\"le généreux\", prix_barque=presque)"] },
      indices: [
        "Trois lignes : la fiche, le bloc, l'appel.",
        "Le bloc annonce l'erreur attendue.",
        "Dans le bloc, l'appel, et rien d'autre."
      ],
      reussite: "Rouge. Il rendait six pièces à qui louait moins deux jours. « Comment fait-on, pour louer moins deux jours ? » demande Tison. Personne ne sait. Il y avait pourtant la queue."
    }
  ],
  fin: "« Zéro, un, pile la limite, un de plus, un négatif, rien du tout, récite Preuve. Cinq minutes. C'est là qu'ils sont. » Elle dit cela en regardant le bout du quai, l'endroit précis où la pierre s'arrête et où le lac commence. Quelque chose y fait des ronds.",
  acquis: "Tu sais chercher les cas limites, et vérifier qu'une erreur arrive quand il faut.",
  suite: "Le lendemain, deux suspects d'un coup : Tic et Tac Balancier, les horlogers. Ils arrivent ensemble, s'assoient ensemble, répondent ensemble. Le matin, la lampe est verte. L'après-midi, elle est rouge. On leur a pourtant posé exactement les mêmes questions."
};
