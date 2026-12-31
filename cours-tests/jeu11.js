/* Leçon 11 — « Les Presque », épisode 11 : TDD, le rouge d'abord, le vert minimal, la triangulation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "La question d'abord",
  decor: "lac-nuit",
  decorFin: "lac-lecon",
  avant: "À minuit, le lac s'est levé. C'est Étale, une dragonne faite d'eau et de reflets : quand les gens de Reste-Là partaient, elle les refaisait, pour que personne ne soit triste. Elle les faisait presque bien. On ne lui avait jamais posé les questions qu'après.",
  debut: "Étale a posé le menton sur le quai. De près, elle sent la pluie. « Je ne vois que le dehors des gens, dit-elle. Dedans, j'invente. » Tu écris une question sur la fiche blanche, et tu la lui montres. Avant. Elle la lit longtemps. « Alors, c'était cela, qu'il fallait savoir. »",
  but: "Apprends au passeur à dire non, avant qu'il existe.",
  etapes: [
    {
      type: "ordonner",
      recit: "« On retourne tout, dit Preuve lentement. J'arrivais avec ma lampe quand c'était fini. Là, on arrive quand il n'y a encore rien. » Elle cherche ses mots. Elle n'a jamais fait cela.",
      demande: "Dans quel ordre, alors ?",
      morceaux: [
        "Écrire la question, et voir la lampe passer au rouge",
        "Écrire juste de quoi répondre, et la voir passer au vert",
        "Ranger ce qu'on a écrit, sans que le vert s'éteigne"
      ],
      indices: [
        "On ne range pas ce qui n'existe pas encore.",
        "On ne répond pas à une question qu'on n'a pas posée.",
        "Rouge, vert, puis le ménage."
      ],
      reussite: "Rouge, vert, on range, et on recommence. Des tours tout petits : quelques minutes chacun. Étale répète les trois mots, et des ronds partent sur l'eau.",
      trouve: "TDD : rouge, vert, refactor. Le test d'abord, le code ensuite."
    },
    {
      type: "toucher",
      recit: "Première fiche. Le bac a huit places ; à neuf, il coule. L'ancien passeur prenait tout le monde, il n'osait pas refuser. Le nouveau n'existe pas encore : devant le quai, il n'y a que de l'eau.",
      demande: "Que fait la Lampe ?",
      montre: ["def test_un_bac_plein_ne_prend_plus_personne():", "    assert peut_monter(8) is False"],
      choix: [
        { t: "Verte : on ne reproche rien à quelqu'un qui n'existe pas", non: "Elle appelle <code>peut_monter</code>, et personne ne vient. Cela, elle le reproche." },
        { t: "Éteinte : elle attend qu'il y ait une réponse", non: "Le nom de la fiche est bon : elle la joue tout de suite." },
        { t: "Rouge : <code>peut_monter</code> n'existe pas. C'est la bonne raison d'être rouge", oui: true }
      ],
      preuve: { lang: "python", sortie: "NameError: name 'peut_monter' is not defined", dans: ["import io, contextlib", "@", "ecran = io.StringIO()", "with contextlib.redirect_stdout(ecran): lancer()", "print([l for l in ecran.getvalue().split(\"\\n\") if l.startswith(\"E \")][0][1:].strip())"] },
      indices: [
        "Que se passe-t-il quand on appelle une fonction qui n'existe pas ?",
        "<code>NameError</code>.",
        "Et c'est justement ce qu'on voulait voir."
      ],
      reussite: "« D'habitude, je détestais cette couleur », dit Étale. Là, elle dit seulement : il manque quelqu'un ici. Voilà ce qu'il devra savoir.",
      trouve: "Voir le rouge d'abord, et pour la bonne raison : ce qu'on demande n'existe pas encore."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'eau se lève et fait un passeur. À la première fiche, il répond non. Verte ! Puis on lui demande autre chose, et il répond non. À tout, toujours non. C'était la réponse la plus courte.",
      demande: "Écris une seconde fiche, qui l'oblige à réfléchir : dans un bac vide, on peut monter.",
      montre: ["def peut_monter(a_bord):", "    return False", "", "@"],
      reponses: ["def test_on_monte_dans_un_bac_vide():\n    assert peut_monter(0) is True", "def test_on_monte_dans_un_bac_vide():\n    assert peut_monter(0)", "def test_on_monte_dans_un_bac_vide():\n    assert peut_monter(0) == True"],
      faux: [
        { t: "def test_on_monte_dans_un_bac_vide():\n    assert peut_monter(0) is False", non: "Il dit non, tu attends non : verte. Il n'aura toujours rien appris." },
        { t: "def test_huit():\n    assert peut_monter(8) is False", non: "C'est la première fiche. Il la connaît par cœur, et c'est même tout ce qu'il connaît." },
        { t: "def bac_vide():\n    assert peut_monter(0) is True", non: "La question est la bonne, mais la Lampe ne lira pas une fiche sous ce nom." }
      ],
      preuve: { lang: "python", sortie: "celui qui dit toujours non : rouge\ncelui qui compte : vert", dans: ["@", "toujours_non = peut_monter", "essayer(\"celui qui dit toujours non\", peut_monter=toujours_non)", "essayer(\"celui qui compte\", peut_monter=lambda a_bord: a_bord < 8)"] },
      indices: [
        "La même forme que la première, avec une autre valeur.",
        "Un bac vide, c'est zéro personne à bord.",
        "Et là, on exige qu'il dise oui."
      ],
      reussite: "Rouge, de nouveau. Deux fiches, et « non » ne suffit plus. Le passeur ouvre la bouche, la referme. Il se met à compter les gens du quai avec le doigt.",
      trouve: "Trianguler : un second test, pour que la réponse toute faite ne suffise plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Étale retient son souffle, et le lac entier avec elle. Trois fiches sont posées sur le quai. Il ne faut pas en écrire plus long qu'elles.",
      demande: "Écris la ligne qui les fait passer toutes les trois au vert.",
      montre: ["def test_plein():", "    assert peut_monter(8) is False", "def test_vide():", "    assert peut_monter(0) is True", "def test_une_place():", "    assert peut_monter(7) is True", "", "def peut_monter(a_bord):", "    @"],
      reponses: ["return a_bord < 8", "return a_bord <= 7"],
      faux: [
        { t: "return a_bord <= 8", non: "À huit, il en prend un neuvième. La première fiche passe au rouge, et le bac au fond." },
        { t: "return True", non: "Il disait toujours non, il dit toujours oui. On connaît : on l'a pêché le premier jour." },
        { t: "return a_bord == 7", non: "Il n'accepte plus que lorsqu'il reste une place. Un bac vide resterait vide." },
        { t: "a_bord < 8", non: "Il a compris, mais il garde la réponse pour lui." }
      ],
      preuve: { lang: "python", sortie: "le nouveau passeur : vert", dans: ["@", "essayer(\"le nouveau passeur\")"] },
      indices: [
        "Oui tant qu'il reste une place.",
        "Une comparaison rend déjà vrai ou faux.",
        "Moins de huit personnes à bord."
      ],
      reussite: "Verte. Une seule ligne, et pas un mot de trop. « Huit, dit Tison, c'est un nombre sorti de nulle part. » On lui donne un nom, <code>PLACES</code>. La lampe reste verte.",
      trouve: "Le code le plus court qui passe au vert ; puis on range, sous la protection des tests."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une dernière habitude à lui donner. Quand le bac est plein, huit personnes, il doit sonner la cloche du départ. Il n'en a pas encore : la fonction s'appellera <code>sonne</code>, et rendra <code>True</code>.",
      demande: "Écris la question d'abord : une fiche entière, avant que <code>sonne</code> existe.",
      reponses: ["def test_la_cloche_sonne_quand_le_bac_est_plein():\n    assert sonne(8) is True", "def test_la_cloche_sonne_quand_le_bac_est_plein():\n    assert sonne(8)", "def test_la_cloche_sonne_quand_le_bac_est_plein():\n    assert sonne(8) == True"],
      faux: [
        { t: "def sonne(a_bord):\n    return a_bord == 8", non: "Ça, c'est la réponse. Tu viens de recommencer comme avant : la question viendra après." },
        { t: "def test_la_cloche():\n    assert 8 == 8", non: "Verte avant même qu'il y ait une cloche. Une lampe qu'on n'a jamais vue rouge ne prouve rien." },
        { t: "def test_la_cloche():\n    assert sonne(0) is True", non: "Il sonnerait le départ d'un bac vide." }
      ],
      preuve: { lang: "python", sortie: "avant la cloche : rouge\navec la cloche : vert", dans: ["@", "essayer(\"avant la cloche\")", "essayer(\"avec la cloche\", sonne=lambda a_bord: a_bord == 8)"] },
      indices: [
        "Une fiche, deux lignes, comme la première de la nuit.",
        "On appelle quelque chose qui n'existe pas, et c'est exprès.",
        "Huit à bord : on exige que cela sonne."
      ],
      reussite: "Rouge. Puis Étale souffle, l'eau tourne sur elle-même, et une cloche tinte, toute petite, toute neuve. Verte. « J'ai compris, dit-elle. Vous êtes gentils, en fait. »"
    }
  ],
  fin: "Le passeur est debout sur le quai, encore un peu transparent. Il compte sur ses doigts. « Huit, dit-il à Tison. Vous, non. Désolé. » C'est la première fois qu'un Presque dit non. Étale ne bouge plus. « Il est juste ? » Preuve regarde la Lampe. « Il est juste », dit-elle. Sa voix tremble un peu.",
  acquis: "Tu sais écrire le test avant le code, le voir rouge, puis vert, et ranger ensuite.",
  suite: "« Et celle du pain ? demande Étale. Elle avait une si belle voix. » Mie. On l'a interrogée le deuxième jour, et personne ne lui a rien appris. « Elle aimait le pain, dit Preuve. Elle l'a dit, à la fin. » Elle retrousse ses manches jaunes. « Alors, on commence par le pain. »"
};
