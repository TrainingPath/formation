/* Leçon 6 — « Les Presque », épisode 6 : les fixtures, l'injection par le nom, yield, la portée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "La pièce se range toute seule",
  decor: "port-22",
  avant: "Tic Balancier était un Presque, depuis un an peut-être ; son frère l'avait trouvé plus gentil. Preuve interroge maintenant chaque suspect dans une pièce toute neuve.",
  debut: "Trente suspects par jour. Trente fois la même table, la même carafe, le même registre. Tison porte les chaises. Il en est à la onzième, et il commence à dire des choses. « Pose ça, dit Preuve. On va décrire la pièce une bonne fois. La Lampe fera le ménage. »",
  but: "Apprends à la Lampe à préparer la pièce, et à la ranger.",
  etapes: [
    {
      type: "toucher",
      recit: "Une fonction, avec un petit chapeau au-dessus : <code>@pytest.fixture</code>. Et dans la fiche, seulement son nom, entre les parenthèses. Personne ne l'appelle.",
      demande: "D'où vient <code>suspect</code>, dans la fiche ?",
      montre: ["import pytest", "", "@pytest.fixture", "def suspect():", "    return {\"nom\": \"Tac\", \"metier\": \"horloger\"}", "", "def test_tac_est_horloger(suspect):", "    assert suspect[\"metier\"] == \"horloger\""],
      choix: [
        { t: "Il faudrait écrire <code>suspect()</code> : là, il ne se passera rien", non: "Justement, non. C'est la Lampe qui appelle, à ta place." },
        { t: "La Lampe lit le nom, appelle la fonction, et donne ce qu'elle rend", oui: true },
        { t: "C'est une variable que toutes les fiches se partagent", non: "Chaque fiche reçoit le sien, tout neuf. On a déjà payé pour l'autre façon." }
      ],
      preuve: { lang: "python", sortie: "la fiche : vert", dans: ["@", "essayer(\"la fiche\")"] },
      indices: [
        "Compare les deux noms.",
        "Le même mot : au-dessus d'une fonction, et entre les parenthèses de la fiche.",
        "Demander par le nom suffit."
      ],
      reussite: "On demande un suspect, il y a un suspect. Tout neuf, à chaque fiche. Tison repose la chaise avec mille précautions, puis s'assoit dessus.",
      trouve: "<code>@pytest.fixture</code> : la fiche la demande par son nom, pytest la fournit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et le rangement ? Au milieu de la fonction, un mot : <code>yield</code>. La Lampe s'arrête là, laisse la fiche travailler, puis reprend où elle en était.",
      demande: "Qu'entend-on, dans l'ordre ?",
      montre: ["@pytest.fixture", "def piece():", "    print(\"on allume\")", "    yield \"la table et deux chaises\"", "    print(\"on range\")", "", "def test_une_question(piece):", "    print(\"on demande\")"],
      reponses: ["on allume\non demande\non range"],
      faux: [
        { t: "on allume\non range\non demande", non: "Elle s'arrête au milieu pour laisser passer la fiche." },
        { t: "on demande\non allume\non range", non: "La pièce est prête <em>avant</em> la première question." },
        { t: "on allume\non demande", non: "Après la fiche, elle reprend, et finit sa fonction." }
      ],
      preuve: { lang: "python", dans: ["import pytest", "@", "essayer(\"\")"] },
      indices: [
        "Tout ce qui est avant <code>yield</code> se fait d'abord.",
        "Puis la fiche entière.",
        "Puis ce qui est après."
      ],
      reussite: "On allume, on demande, on range. Et même quand la fiche est rouge, elle range. « Surtout quand elle est rouge », dit Preuve. À cause de l'eau.",
      trouve: "Avant <code>yield</code> : préparer. Après : nettoyer, même si le test a échoué."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le registre du port pèse quarante kilos. L'ouvrir à chaque question, c'est long. On ne fait que le lire. Preuve ajoute un mot sur le petit chapeau.",
      demande: "Combien de fois l'ouvre-t-on en tout ?",
      montre: ["ouvertures = []", "", "@pytest.fixture(scope=\"module\")", "def registre():", "    ouvertures.append(\"ouvert\")", "    return (\"Rame\", \"Mie\", \"Tac\")", "", "def test_rame(registre):", "    assert \"Rame\" in registre", "", "def test_mie(registre):", "    assert \"Mie\" in registre", "", "def test_tac(registre):", "    assert \"Tac\" in registre", "", "lancer()", "print(len(ouvertures))"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Ce serait sans le mot ajouté. Avec <code>scope=\"module\"</code>, on le garde ouvert pour tout le fichier." },
        { t: "0", non: "Il faut bien l'ouvrir une première fois." }
      ],
      preuve: { lang: "python", sortie: "1", dans: ["import pytest, io, contextlib", "vraiment = lancer", "def lancer():", "    with contextlib.redirect_stdout(io.StringIO()): vraiment()", "@"] },
      indices: [
        "<em>Scope</em>, c'est la portée.",
        "<em>Module</em>, c'est le fichier.",
        "Une fois par fichier."
      ],
      reussite: "Une seule. Mais attention : si une fiche écrivait dedans, toutes les suivantes liraient la bêtise. On ne partage que ce que personne ne touche.",
      trouve: "<code>scope=\"module\"</code> : une seule fois par fichier. À réserver à ce qu'on ne fait que lire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le quai, à présent. Pour chaque question, Rame doit y être, et lui seul. Après, plus personne : une flaque sur un quai, cela glisse.",
      demande: "En trois lignes : crée une liste avec <code>\"Rame\"</code>, donne-la à la fiche, puis vide-la.",
      montre: ["import pytest", "", "@pytest.fixture", "def quai():", "    @"],
      reponses: ["gens = [\"Rame\"]\nyield gens\ngens.clear()", "quai = [\"Rame\"]\nyield quai\nquai.clear()"],
      faux: [
        { t: "gens = [\"Rame\"]\nreturn gens\ngens.clear()", non: "Après <code>return</code>, on ne revient jamais. Personne n'a vidé le quai." },
        { t: "gens = [\"Rame\"]\ngens.clear()\nyield gens", non: "Tu ranges avant l'arrivée de la fiche. Elle trouve un quai désert." },
        { t: "gens = [\"Rame\"]\nyield gens", non: "Le quai est prêt, la fiche passe, et Rame reste là. Il manque le rangement." },
        { t: "yield [\"Rame\"]\ngens.clear()", non: "Il faut un nom à cette liste, pour pouvoir la vider ensuite." }
      ],
      preuve: { lang: "python", sortie: "la fiche : vert\naprès la fiche : []", dans: ["@", "vus = []", "def test_rame_est_seul(quai):", "    vus.append(quai)", "    assert quai == [\"Rame\"]", "essayer(\"la fiche\")", "print(\"après la fiche :\", vus[0])"] },
      indices: [
        "Préparer, donner, ranger.",
        "Le mot du milieu, c'est celui qui fait une pause.",
        "Pour vider une liste : <code>clear()</code>."
      ],
      reussite: "Le quai se remplit, la question passe, le quai se vide. Tison regarde faire, assis, une tasse à la patte. « J'ai toujours dit qu'il fallait s'organiser », dit-il."
    }
  ],
  fin: "Le soir, Preuve compte les fenêtres. Elle le fait tous les soirs, en silence, en bougeant un peu les lèvres. Il y en a une de moins qu'hier. Et une de moins que la veille. « On avance », dit-elle. Tison regarde l'eau. Dans l'eau, il n'en manque aucune.",
  acquis: "Tu sais préparer un test avec une fixture, et nettoyer derrière lui.",
  suite: "Demain, c'est jour de marché. Tout Reste-Là sera sur le quai, au même endroit, à la même heure. Trente personnes. Une seule règle, et trente façons de se tromper. « On ne va pas écrire trente fiches, dit Preuve. On va écrire un tableau. »"
};
