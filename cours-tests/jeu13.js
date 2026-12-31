/* Leçon 13 — « Les Presque », épisode 13 : code sans tests, caractériser, coudre, faire pousser le neuf à côté.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le phare qui tourne à l'envers",
  decor: "phare",
  avant: "Étale refait les gens de Reste-Là, question par question. Le passeur sait dire non, Mie sait compter ses pains. Reste le tout premier Presque : Fanal, le gardien du phare, là-haut depuis quarante ans.",
  debut: "Cent vingt marches. En haut, un vieil homme frotte la vitre avec sa manche. Fanal ne descend jamais. Sa façon de faire est gravée sur le mur de l'escalier, de bas en haut, sans une seule fiche. « Personne n'a jamais osé y toucher », dit Preuve. Elle chuchote. Toi aussi.",
  but: "Comprends Fanal sans le casser.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque nuit, le phare fait un certain nombre d'éclats. Pour savoir combien sans rien déranger, une ruse : on attend exprès une réponse absurde, et la Lampe montre la vraie.",
      demande: "Elle écrira « <code>assert ? == -999</code> ». Quel nombre à la place du point d'interrogation ?",
      montre: ["def eclats(nuit):", "    n = nuit % 7", "    if n == 0:", "        n = 7", "    return 8 - n", "", "def test_nuit_14():", "    assert eclats(14) == -999"],
      reponses: ["1"],
      faux: [
        { t: "7", non: "C'est ce que feraient tous les autres phares. Lui, relis sa dernière ligne." },
        { t: "8", non: "Zéro devient sept, juste au-dessus. Il ne reste pas huit." },
        { t: "-999", non: "Ça, c'est la réponse absurde qu'on a mise exprès, à droite. On cherche la vraie." }
      ],
      preuve: { lang: "python", dans: ["@", "print(eclats(14))"] },
      indices: [
        "Quatorze se partage en sept, sans rien qui reste.",
        "Alors <code>n</code> vaut sept.",
        "Huit moins sept."
      ],
      reussite: "Un seul éclat. Tous les autres phares du monde en feraient sept, cette nuit-là. « Il compte à rebours », dit l'autre Tison. Fanal n'a rien entendu. Il frotte.",
      trouve: "Du code sans tests, c'est du code legacy. On commence par observer ce qu'il fait."
    },
    {
      type: "toucher",
      recit: "Tison a déjà sorti un marteau et un burin. « C'est juste une ligne à changer ! » Dehors, la brume se lève. Il y a onze bateaux en mer.",
      demande: "Que fait-on de cette bizarrerie ?",
      choix: [
        { t: "On la corrige tout de suite : c'est faux, et ce n'est qu'une ligne", non: "Les onze bateaux comptent ses éclats depuis quarante ans. Ce soir, ils compteraient de travers." },
        { t: "On écrit la fiche de ce qu'il <em>devrait</em> faire", non: "Elle serait rouge dès ce soir. Et demain, comment savoir si c'est toi qui as cassé quelque chose ?" },
        { t: "On grave ce qu'il fait, tel quel, et on note la bizarrerie à part", oui: true }
      ],
      indices: [
        "Qui compte sur lui, à cette heure-ci ?",
        "On ne juge pas encore. On décrit.",
        "Corriger et décrire en même temps, c'est ne plus savoir d'où vient le rouge."
      ],
      reussite: "« Tant que cette fiche est verte, dit Preuve, rien n'a changé. C'est tout ce qu'on lui demande. » Tison range le burin, le marteau, et une petite scie.",
      trouve: "Test de caractérisation : on grave le comportement actuel, même bizarre. On ne corrige rien."
    },
    {
      type: "toucher", code: true,
      recit: "Autre ennui : Fanal regarde lui-même son calendrier. Une fiche verte ce soir serait rouge demain. Il faut pouvoir lui souffler la nuit, sans gêner ceux qui l'appellent comme avant, sans rien.",
      demande: "Que mettre entre les parenthèses ?",
      montre: ["def ce_soir(@):", "    nuit = nuit or calendrier()", "    return eclats(nuit)"],
      choix: [
        { t: "nuit", non: "Tous ceux qui l'appellent sans rien, depuis quarante ans, tomberaient d'un coup." },
        { t: "nuit=14", non: "Ce serait la quatorzième nuit, tous les soirs, pour toujours." },
        { t: "nuit=None", oui: true }
      ],
      preuve: { lang: "python", sortie: "comme avant : 5\non lui souffle la nuit 14 : 1", dans: ["def eclats(nuit): return 8 - (nuit % 7 or 7)", "def calendrier(): return 3", "@", "print(\"comme avant :\", ce_soir())", "print(\"on lui souffle la nuit 14 :\", ce_soir(14))"] },
      indices: [
        "Il doit pouvoir être appelé avec un nombre, et sans rien.",
        "Sans rien, il prend une valeur par défaut.",
        "Et cette valeur doit vouloir dire : « regarde ton calendrier »."
      ],
      reussite: "Fanal regarde son calendrier, comme tous les soirs. Mais quand tu lui souffles un nombre, il le prend, sans s'en apercevoir. « Une couture, dit Preuve. On ne la voit pas. »",
      trouve: "Une couture : un paramètre avec une valeur par défaut. Aucun ancien appel ne change."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La brume s'épaissit. Il faudrait deux éclats de plus. On n'a pas écrit cela au milieu des vieilles lignes : c'est à côté, tout neuf, avec ses propres fiches. Il reste à s'en servir.",
      demande: "Dans la vieille gravure, ajoute une seule ligne.",
      montre: ["def plus_fort(n, brume):", "    return n + 2 if brume else n", "", "def eclats(nuit, brume=False):", "    n = nuit % 7", "    if n == 0:", "        n = 7", "    n = 8 - n", "    @", "    return n"],
      reponses: ["n = plus_fort(n, brume)", "return plus_fort(n, brume)"],
      faux: [
        { t: "n = n + 2", non: "Deux éclats de plus, même par temps clair. Les vieilles fiches passent au rouge." },
        { t: "plus_fort(n, brume)", non: "Elle calcule, et tu laisses tomber la réponse par terre." },
        { t: "n = plus_fort(n, True)", non: "Il verrait de la brume tous les soirs, même en plein été." }
      ],
      preuve: { lang: "python", sortie: "les vieilles fiches et la neuve : vert", dans: ["@", "def test_comme_avant(): assert [eclats(n) for n in (1, 3, 7, 14)] == [7, 5, 1, 1]", "def test_dans_la_brume(): assert eclats(14, brume=True) == 3", "essayer(\"les vieilles fiches et la neuve\")"] },
      indices: [
        "La fonction neuve est déjà écrite. On l'appelle.",
        "Elle a besoin du nombre d'éclats, et de savoir s'il y a de la brume.",
        "Et ce qu'elle rend doit remplacer <code>n</code>."
      ],
      reussite: "Une ligne, plus claire que la pierre autour. Dehors, trois éclats au lieu d'un. Une corne répond, tout près. Beaucoup plus près qu'on ne le croyait.",
      trouve: "Le bourgeon : du neuf dans une fonction neuve, et une seule ligne dans l'ancien code."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et la nuit 3 ? demande Preuve. C'est celle où rentre la vieille Berthe. » Les phares ordinaires, cette nuit-là, font trois éclats. Fanal, lui, suit son mur.",
      demande: "Écris la fiche entière qui grave ce que fait Fanal la nuit 3.",
      montre: ["def eclats(nuit):", "    n = nuit % 7", "    if n == 0:", "        n = 7", "    return 8 - n", "", "@"],
      reponses: ["def test_la_nuit_3():\n    assert eclats(3) == 5"],
      faux: [
        { t: "def test_la_nuit_3():\n    assert eclats(3) == 3", non: "C'est ce qu'il <em>devrait</em> faire. Grave ce qu'il fait." },
        { t: "def test_la_nuit_3():\n    assert eclats(3) == -999", non: "Cela, c'était pour regarder. Maintenant que la Lampe a montré la vraie réponse, grave-la." },
        { t: "def test_la_nuit_3():\n    eclats(3)", non: "Il fait ses éclats, et personne ne les compte." }
      ],
      preuve: { lang: "python", sortie: "Fanal, tel qu'il est : vert\nFanal, corrigé par quelqu'un de gentil : rouge", dans: ["@", "fanal = eclats", "essayer(\"Fanal, tel qu'il est\", eclats=fanal)", "essayer(\"Fanal, corrigé par quelqu'un de gentil\", eclats=lambda nuit: nuit % 7 or 7)"] },
      indices: [
        "Suis les lignes du mur avec trois.",
        "La dernière fait huit moins ce nombre.",
        "Une fiche entière : son nom, puis ce qu'elle exige."
      ],
      reussite: "Cinq. Tu graves cinq. Fanal s'est arrêté de frotter. « C'est juste ? » demande-t-il. Tu ne sais pas quoi dire. « C'est toi », répond Preuve. Cela a l'air de lui suffire."
    }
  ],
  fin: "Un bateau sort de la brume, tout droit. À la barre, une vieille femme lève le bras vers la lumière. « Quarante ans qu'il me ramène ! crie-t-elle. S'il se mettait à tourner comme les autres, je serais sur les rochers. » Fanal salue. Il n'a jamais su qu'il était à l'envers.",
  acquis: "Tu sais apprivoiser un code sans tests : observer, graver, coudre, puis ajouter du neuf à côté.",
  suite: "« Il y avait des bateaux en mer, la nuit où le gardien est parti, dit Étale. Je ne savais rien faire. J'ai fait un gardien. » Preuve redescend sans un mot. « Il y a peut-être des endroits que je n'ai jamais éclairés », dit-elle, en bas. Elle sort un plan."
};
