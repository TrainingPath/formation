/* Leçon 14 — « Les Presque », épisode 14 : lire un rapport de couverture, et savoir ce qu'il ne dit pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Un coin blanc sur le plan",
  decor: "port-14",
  decorFin: "maison-12",
  avant: "Fanal, le tout premier Presque, tourne à l'envers depuis quarante ans, et les bateaux comptent sur lui : on l'a décrit sans le corriger. En redescendant, Preuve a parlé d'endroits qu'elle n'aurait jamais éclairés.",
  debut: "Un vieux plan du port. À chaque endroit où la Lampe est passée, Preuve met du jaune. Le quai, jaune. Le marché, jaune. Le phare, jaune. « Presque tout, dit-elle. C'est très bien. » Elle allait replier. C'est l'autre Tison qui pose la patte sur un coin blanc. « Et là ? »",
  but: "Trouve ce que la Lampe n'a jamais éclairé.",
  etapes: [
    {
      type: "toucher",
      recit: "La Lampe sait dessiner ce plan toute seule. Elle retient chaque ligne où elle est passée. Celles qu'elle n'a jamais vues, elle les range dans la dernière colonne : <em>Missing</em>.",
      demande: "Qu'y a-t-il au bout de la ligne que personne n'a éclairée ?",
      montre: ["1  def eclairer(rue):", "2      if rue == 'le quai':", "3          return 'une corde'", "4      if rue == 'le marché':", "5          return 'une poule'", "6      return 'une porte jaune'", "", "Name    Miss Cover Missing", "four.py    0  100%", "rues.py    1   83% 6"],
      choix: [
        { t: "une corde", non: "C'est la ligne 3. La Lampe y est passée le premier soir." },
        { t: "une poule", non: "C'est la ligne 5. On l'a vue traverser, le jour du marché." },
        { t: "une porte jaune", oui: true }
      ],
      preuve: { lang: "bash", avant: ["page rues.py \"def eclairer(rue):\" \"    if rue == 'le quai':\" \"        return 'une corde'\" \"    if rue == 'le marché':\" \"        return 'une poule'\" \"    return 'une porte jaune'\"", "page four.py \"def cuire(pains):\" \"    return pains * 'croûte '\"", "page test_port.py \"from rues import eclairer\" \"from four import cuire\" \"def test_quai():\" \"    assert eclairer('le quai') == 'une corde'\" \"def test_marche():\" \"    assert eclairer('le marché') == 'une poule'\" \"def test_four():\" \"    assert cuire(1) == 'croûte '\""], ecran: ["cat -n rues.py | sed 's/^ *//; s/\\t/  /'", "echo", "pytest -q --cov=rues --cov=four --cov-report=term-missing | awk '/^(Name|four|rues)/ { printf \"%-7s%5s%6s %s\\n\", $1, $3, $4, $5 }'"], dans: ["sed -n 6p rues.py | cut -d\"'\" -f2"] },
      indices: [
        "Quel fichier n'est pas à 100 % ?",
        "Dans sa dernière colonne, il y a un numéro de ligne.",
        "La ligne 6."
      ],
      reussite: "Le chiffre qui compte n'est pas 83. C'est 6. Preuve cherche sur le plan. « Rue du Miroir », lit-elle. Elle lit le numéro, aussi, mais plus bas.",
      trouve: "Dans un rapport de couverture, on lit la colonne <em>Missing</em> : les lignes jamais exécutées."
    },
    {
      type: "toucher",
      recit: "« Donne, dit Tison, moi je t'éclaire tout, et en une fiche ! » Il court partout, la Lampe au bout de la queue. Le plan devient jaune d'un bord à l'autre. Cent pour cent.",
      demande: "Qu'est-ce que sa fiche a vérifié ?",
      montre: ["def test_tout_le_port():", "    eclairer('le quai')", "    eclairer('le marché')", "    eclairer('la rue du Miroir')"],
      choix: [
        { t: "Tout : cent pour cent, on ne peut pas faire mieux", non: "La Lampe est passée partout. Qu'a-t-elle <em>exigé</em> ?" },
        { t: "Rien : elle est passée partout, et n'a rien demandé à personne", oui: true },
        { t: "La rue du Miroir, au moins", non: "Il y a crié quelque chose, et il est reparti sans écouter la réponse." }
      ],
      preuve: { lang: "python", sortie: "une ville où tout le monde ment : vert", dans: ["@", "essayer(\"une ville où tout le monde ment\", eclairer=lambda rue: 'n\\'importe quoi')"] },
      indices: [
        "Quel mot manque, dans ses trois lignes ?",
        "<code>assert</code>.",
        "Passer quelque part, ce n'est pas vérifier."
      ],
      reussite: "Une couverture basse dit la vérité : ici, personne n'est venu. Une couverture haute dit seulement : quelqu'un est passé. Tison rend la Lampe. Elle est un peu cabossée.",
      trouve: "La couverture mesure ce qui a tourné, pas ce qui a été vérifié. Sans <code>assert</code>, 100 % ne vaut rien."
    },
    {
      type: "toucher", code: true,
      recit: "Autre piège. Toutes les lignes de la pancarte du bac sont jaunes. Et pourtant, il y a deux chemins : avec la remise, et sans. La fiche n'en a pris qu'un.",
      demande: "Quelle durée prendrait l'autre ?",
      montre: ["def prix_barque(jours):", "    prix = jours * 3", "    if jours > 5:", "        prix = prix - (jours - 5)", "    return prix", "", "def test_sept_jours():", "    assert prix_barque(7) == 19", "", "jours = @"],
      choix: [
        { t: "30", non: "Trente, c'est plus que cinq. On repasse par la remise." },
        { t: "6", non: "Six : la remise encore, d'une seule pièce." },
        { t: "4", oui: true }
      ],
      preuve: { lang: "python", sortie: "l'autre chemin", dans: ["@", "print(\"l'autre chemin\" if prix_barque(jours) == jours * 3 else \"toujours le même\")"] },
      indices: [
        "Sept jours entre dans le <code>if</code>.",
        "L'autre chemin passe à côté.",
        "Il faut cinq jours ou moins."
      ],
      reussite: "« Lignes : 100 %. Chemins : un sur deux », dit Preuve. Elle a posé le doigt sur le plan, à l'endroit blanc, et elle ne l'enlève pas.",
      trouve: "Couverture de branches (<code>--cov-branch</code>) : chaque <code>if</code> doit être pris dans les deux sens."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il ne reste qu'elle : la rue du Miroir, une rue très courte, au bout du port. L'eau vient jusqu'aux marches. Personne ne propose d'y aller. Alors, on y va.",
      demande: "Écris la fiche entière qui éclaire la ligne 6, et qui vérifie ce qu'on y trouve.",
      montre: ["def eclairer(rue):", "    if rue == 'le quai':", "        return 'une corde'", "    if rue == 'le marché':", "        return 'une poule'", "    return 'une porte jaune'", "", "@"],
      reponses: ["def test_la_rue_du_miroir():\n    assert eclairer('la rue du Miroir') == 'une porte jaune'"],
      faux: [
        { t: "def test_la_rue_du_miroir():\n    eclairer('la rue du Miroir')", non: "La ligne devient jaune, et personne n'a regardé la porte. Tison l'a déjà fait." },
        { t: "def test_la_rue_du_miroir():\n    assert eclairer('le marché') == 'une poule'", non: "Une poule. Tu as fait demi-tour. La ligne 6 est toujours dans le noir." },
        { t: "def test_la_rue_du_miroir():\n    assert eclairer('la rue du Miroir') == 'une corde'", non: "La lumière est bonne, mais ce n'est pas une corde qu'on y voit." }
      ],
      preuve: { lang: "python", sortie: "la rue : vert\nune rue qui mentirait : rouge\nla ligne 6 : éclairée", dans: ["@", "vus, avant = [], eclairer", "def compte(rue):", "    vus.append(avant(rue))", "    return vus[-1]", "essayer(\"la rue\", eclairer=compte)", "essayer(\"une rue qui mentirait\", eclairer=lambda rue: 'personne')", "print(\"la ligne 6 :\", \"éclairée\" if 'une porte jaune' in vus else \"toujours dans le noir\")"] },
      indices: [
        "N'importe quelle rue qui n'est ni le quai ni le marché.",
        "Celle du récit fera l'affaire.",
        "Et l'on exige ce que la ligne 6 rend."
      ],
      reussite: "Jaune. Plus un seul coin blanc. Preuve replie le plan en huit, puis en seize. « Numéro 12, dit-elle. C'est chez moi. Je n'avais pas pensé à y aller avec la lampe. »"
    }
  ],
  fin: "La porte jaune n'est pas fermée. Dedans, de la poussière, épaisse comme un drap. Un lit jamais défait. Au mur, un calendrier arrêté il y a douze ans. « C'est curieux, dit Preuve. Je dors ici tous les soirs. » Derrière elle, sur le plancher, ses pas sont mouillés. Dehors, il fait sec.",
  acquis: "Tu sais lire un rapport de couverture, et ce qu'il ne prouve pas.",
  suite: "Personne ne parle. Tison a mis ses deux pattes sur la bouche de l'autre Tison. « On pourrait regarder dans le registre du port, dis-tu. Le vrai, celui de quarante kilos. » Pour cela, les petites fiches ne suffiront plus. Il va falloir monter d'un étage."
};
