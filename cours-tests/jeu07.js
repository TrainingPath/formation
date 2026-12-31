/* Leçon 7 — « Les Presque », épisode 7 : parametrize, un cas par ligne, les étiquettes, les tableaux empilés.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le jour du marché",
  decor: "port-20",
  decorFin: "port-6",
  avant: "La Lampe prépare la pièce, joue les fiches, et range derrière elle. Chaque soir, il y a une fenêtre éclairée de moins à Reste-Là. Aujourd'hui, tout le monde est au marché.",
  debut: "Des nappes, des cageots, des poules. Trente personnes, et presque autant de Presque. Preuve monte sur une caisse et pose la Lampe à ses pieds. « Une règle, dit-elle. Le pain : deux pièces, et deux pains offerts à partir de douze. Une seule fiche. Et tous les bords. »",
  but: "Interroge tout le marché avec une seule fiche.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un tableau, posé au-dessus de la fiche. À chaque ligne, la Lampe rejoue la même question, avec d'autres nombres.",
      demande: "Combien de tests cela fait-il ?",
      montre: ["@pytest.mark.parametrize(\"pains, attendu\", [", "    (1, 2),", "    (11, 22),", "    (12, 20),", "    (30, 56),", "])", "def test_prix_pain(pains, attendu):", "    assert prix_pain(pains) == attendu"],
      reponses: ["4"],
      faux: [
        { t: "1", non: "Une seule fonction, oui. Mais elle est rejouée à chaque ligne, et chacune compte." },
        { t: "8", non: "Deux nombres par ligne, mais une seule question." },
        { t: "2", non: "Il y a deux colonnes. On compte les lignes." }
      ],
      preuve: { lang: "python", dans: ["import pytest, io, contextlib", "def prix_pain(pains): return pains * 2 if pains < 12 else (pains - 2) * 2", "@", "ecran = io.StringIO()", "with contextlib.redirect_stdout(ecran): lancer()", "print(ecran.getvalue().count(\"PASSED\"))"] },
      indices: [
        "Une ligne, un test.",
        "Compte les parenthèses qui sont entre les crochets.",
        "Un, onze, douze, trente."
      ],
      reussite: "Quatre questions pour le prix d'une. Et si l'on pense à un cas de plus, on ajoute une ligne. Preuve sourit presque.",
      trouve: "<code>parametrize</code> : une ligne du tableau, un test."
    },
    {
      type: "toucher",
      recit: "Quand une ligne sera rouge, il faudra savoir laquelle. On peut coller une étiquette sur chacune.",
      demande: "Sous quel nom ce test apparaîtra-t-il ?",
      montre: ["@pytest.mark.parametrize(\"pains, attendu\", [", "    pytest.param(12, 20, id=\"la-douzaine\"),", "])", "def test_prix_pain(pains, attendu):", "    assert prix_pain(pains) == attendu"],
      choix: [
        { t: "test_prix_pain[12-20]", non: "Ce serait son nom sans étiquette." },
        { t: "test_prix_pain[la-douzaine]", oui: true },
        { t: "la-douzaine", non: "On garde d'abord le nom de la fiche." }
      ],
      preuve: { lang: "python", dans: ["import pytest, io, contextlib", "def prix_pain(pains): return pains * 2 if pains < 12 else (pains - 2) * 2", "@", "ecran = io.StringIO()", "with contextlib.redirect_stdout(ecran): lancer()", "print(ecran.getvalue().split()[0])"] },
      indices: [
        "Le nom de la fonction reste devant.",
        "Le cas se met entre crochets.",
        "Et l'étiquette remplace les nombres."
      ],
      reussite: "Rouge sur « la douzaine », et tout le quai comprend. Rouge sur <code>[12-20]</code>, et il faut réfléchir. En pleine tempête, on n'aime pas réfléchir.",
      trouve: "<code>pytest.param(…, id=\"…\")</code> : une étiquette lisible pour chaque cas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison empile deux tableaux, l'un sur l'autre. Les jours de fête et les jours ordinaires. Les petits, les moyens et les gros paniers. La Lampe croise tout.",
      demande: "Combien de tests, cette fois ?",
      montre: ["@pytest.mark.parametrize(\"pains\", [1, 12, 30])", "@pytest.mark.parametrize(\"fete\", [True, False])", "def test_jamais_gratuit(pains, fete):", "    assert prix_pain(pains) > 0"],
      reponses: ["6"],
      faux: [
        { t: "5", non: "Ils ne s'ajoutent pas, ils se croisent : chaque panier, les jours de fête <em>et</em> les autres." },
        { t: "3", non: "Il y a un second tableau." },
        { t: "2", non: "Et les paniers ?" }
      ],
      preuve: { lang: "python", dans: ["import pytest, io, contextlib", "def prix_pain(pains): return pains * 2 if pains < 12 else (pains - 2) * 2", "@", "ecran = io.StringIO()", "with contextlib.redirect_stdout(ecran): lancer()", "print(ecran.getvalue().count(\"PASSED\"))"] },
      indices: [
        "Chaque valeur du premier avec chaque valeur du second.",
        "Trois paniers, deux sortes de jours.",
        "On multiplie."
      ],
      reussite: "Trois fois deux. Avec un troisième tableau, cela en ferait vite des centaines. « On croise ce qui a une raison de se croiser », dit Preuve en lui reprenant la craie.",
      trouve: "Deux tableaux empilés : toutes les combinaisons."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le tableau est vide, le quai est plein. Deux sortes de Presque se cachent là : ceux qui n'offrent jamais rien, et ceux qui offrent un pain trop tard, à treize. À toi de choisir les lignes.",
      demande: "Remplis le tableau : des lignes <code>(pains, attendu)</code> qui laissent passer la règle, et arrêtent les deux.",
      montre: ["@pytest.mark.parametrize(\"pains, attendu\", [", "    @", "])", "def test_prix_pain(pains, attendu):", "    assert prix_pain(pains) == attendu"],
      reponses: ["(11, 22), (12, 20), (30, 56)", "(1, 2),\n(11, 22),\n(12, 20),\n(13, 22)", "(12, 20)"],
      faux: [
        { t: "(1, 2), (2, 4), (3, 6)", non: "Que des petits paniers. Tout le marché passe au vert, et tout le marché respire." },
        { t: "(12, 24)", non: "La douzaine coûte vingt : deux pains sont offerts. Là, c'est la règle que tu mets au rouge." },
        { t: "(30, 56)", non: "Tu arrêtes ceux qui n'offrent rien. Ceux qui se trompent à la douzaine sont passés derrière toi." },
        { t: "12, 20", non: "Chaque cas se met entre parenthèses." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\nceux qui n'offrent rien : rouge\nceux qui offrent trop tard : rouge", dans: ["import pytest", "def vrai(n): return n * 2 if n < 12 else (n - 2) * 2", "def avare(n): return n * 2", "def lent(n): return n * 2 if n <= 12 else (n - 2) * 2", "@", "essayer(\"la règle\", prix_pain=vrai)", "essayer(\"ceux qui n'offrent rien\", prix_pain=avare)", "essayer(\"ceux qui offrent trop tard\", prix_pain=lent)"] },
      indices: [
        "Où la règle change-t-elle ?",
        "Pile à douze, tout le monde se trahit.",
        "Une douzaine : douze pains, payés comme dix."
      ],
      reussite: "La lampe passe sur les étals. Rouge. Rouge. Verte. Rouge. « Ah », dit quelqu'un. « Ah », dit la voisine. « Ah. Ah. Ah. » C'est très poli, et cela n'en finit plus."
    }
  ],
  fin: "Vingt-trois. Vingt-trois flaques, entre les cageots, qui se rejoignent, et descendent au lac en un seul filet. Il reste sept personnes sur le quai, chacune à côté d'un étal vide. Une poule traverse. « On a gagné ! » crie Tison. Cela fait un écho. Personne ne répond.",
  acquis: "Tu sais écrire un tableau de cas, avec des étiquettes, et choisir des lignes utiles.",
  suite: "Ce soir-là, Preuve ne compte pas les fenêtres. Il n'y en a plus assez pour compter. « Il faut comprendre ce qui est arrivé aux vrais, dit-elle. Où ils sont. Qui les a pris. » Elle pousse la porte de la boulangerie. Le four est encore tiède."
};
