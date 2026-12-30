/* Leçon 5 — « Les Presque », épisode 5 : des tests indépendants, l'état partagé, le test qui change d'avis.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Deux dans la même pièce",
  decor: "salle-vide",
  avant: "Les Presque se trompent toujours au bord : pile à la limite, à zéro, en dessous. L'inspectrice Preuve et vous en trouvez un peu plus chaque jour.",
  debut: "Tic et Tac Balancier, horlogers, jumeaux. Verte le matin, rouge l'après-midi. Preuve relance la Lampe : verte. Elle la relance : rouge. « Eh bien, dit Tison, on s'arrête quand c'est vert ! » Preuve le regarde comme on regarde une flaque.",
  but: "Comprends pourquoi la Lampe change d'avis.",
  etapes: [
    {
      type: "toucher",
      recit: "Deux fiches. La première fait entrer Tic. La seconde vérifie que la salle est vide. Tout en haut, une seule liste, pour les deux.",
      demande: "On joue les deux, dans cet ordre. Que dit la Lampe ?",
      montre: ["salle = []", "", "def test_tic_entre():", "    salle.append(\"Tic\")", "    assert len(salle) == 1", "", "def test_la_salle_est_vide():", "    assert len(salle) == 0"],
      choix: [
        { t: "Verte : chaque fiche repart de zéro", non: "La liste est créée une seule fois, tout en haut. Personne ne la vide entre les deux." },
        { t: "Rouge : Tic est toujours assis là", oui: true },
        { t: "Verte, si l'on relance assez de fois", non: "Au second lancement, il y aurait <em>deux</em> Tic." }
      ],
      preuve: { lang: "python", sortie: "les deux ensemble : rouge\nla seconde toute seule : vert", dans: ["@", "essayer(\"les deux ensemble\")", "salle.clear()", "essayer(\"la seconde toute seule\", test_tic_entre=None)"] },
      indices: [
        "Combien de fois la première ligne est-elle jouée ?",
        "Qui vide la liste, après la première fiche ?",
        "Personne."
      ],
      reussite: "Et si l'on joue la seconde toute seule, elle est verte. Rien à voir avec Tac. Il répondait pour la salle que son frère lui avait laissée.",
      trouve: "Un état partagé : le résultat d'un test dépend de celui qui est passé avant."
    },
    {
      type: "toucher",
      recit: "Une fiche qui change d'avis sans qu'on ait rien changé, cela porte un nom : <em>flaky</em>. Tison a déjà appuyé quatorze fois sur le bouton.",
      demande: "Que faire d'une fiche comme celle-là ?",
      choix: [
        { t: "La relancer jusqu'à ce qu'elle passe au vert", non: "Un jour, elle sera rouge pour une vraie raison. Et tout le monde aura pris l'habitude de relancer." },
        { t: "La jeter : elle ne sert à rien", non: "Elle dit quelque chose de vrai : quelque chose est partagé, quelque part." },
        { t: "Chercher ce que les fiches se partagent, et le séparer", oui: true }
      ],
      indices: [
        "Un rouge qu'on apprend à ignorer est pire que pas de rouge du tout.",
        "La cause n'est pas le hasard.",
        "Qu'est-ce que les deux fiches ont en commun ?"
      ],
      reussite: "Tison retire sa patte du bouton. Quinze fois. La quinzième était verte, et elle ne voulait rien dire.",
      trouve: "Un test qui change d'avis se répare : on ne le relance pas, on ne l'ignore pas."
    },
    {
      type: "toucher",
      recit: "Preuve range. Le code du port est dans <code>port/</code> : <code>tarifs.py</code>, <code>horloges.py</code>, <code>phare.py</code>. Les fiches vont dans <code>tests/</code>, et chacune doit se trouver les yeux fermés.",
      demande: "Où range-t-on les questions sur les horlogers ?",
      choix: [
        { t: "Dans <code>port/horloges.py</code>, à la suite du code", non: "La Lampe ne lit que les fichiers en <code>test_</code>. Et l'on ne met pas les questions dans la bouche du suspect." },
        { t: "Dans <code>tests/test_tout.py</code>, avec le reste", non: "Un grenier. Dans un mois, plus personne n'osera y monter." },
        { t: "Dans <code>tests/test_horloges.py</code>", oui: true }
      ],
      indices: [
        "Le dossier des tests est le miroir du code.",
        "Un fichier de code, un fichier de fiches.",
        "Le même nom, avec le mot-clé devant."
      ],
      reussite: "Un miroir : <code>tarifs</code>, <code>test_tarifs</code>. <code>horloges</code>, <code>test_horloges</code>. Tison jette un œil au lac, par la fenêtre. Un miroir aussi.",
      trouve: "<code>tests/</code> est le miroir du code : <code>horloges.py</code> → <code>test_horloges.py</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On rappelle les jumeaux. Un par un, cette fois, et dans une pièce neuve à chaque fois. Dans le couloir, Tic est encore sur la liste de tout à l'heure.",
      demande: "Écris la première ligne de la fiche : une <code>salle</code> à elle, vide.",
      montre: ["salle = [\"Tic\"]", "", "def test_la_salle_est_vide():", "    @", "    assert len(salle) == 0"],
      reponses: ["salle = []", "salle = list()"],
      faux: [
        { t: "salle.clear()", non: "Tu vides la salle de tout le monde. La fiche d'à côté, qui comptait sur Tic, passera au rouge." },
        { t: "salle = [\"\"]", non: "Une chaise vide n'est pas une salle vide : il y a encore quelque chose dedans." },
        { t: "salle == []", non: "Deux signes égal comparent. Là, il faut en créer une." },
        { t: "del salle", non: "Plus de salle du tout. Où vont-ils s'asseoir ?" }
      ],
      preuve: { lang: "python", sortie: "la fiche : vert\ndans le couloir : ['Tic']", dans: ["@", "essayer(\"la fiche\")", "print(\"dans le couloir :\", salle)"] },
      indices: [
        "Chaque fiche prépare ce dont elle a besoin.",
        "Le même nom, une liste toute neuve.",
        "Des crochets, et rien entre les deux."
      ],
      reussite: "Verte. Encore verte. Dix fois verte, dans tous les ordres. Tac était honnête depuis le début. Tic, lui, répond que midi vient après treize heures."
    }
  ],
  fin: "La flaque de Tic goutte de sa chaise. Tac n'a pas bougé. « Ce n'était pas mon frère », dit-il lentement. « Depuis quand ? » Il réfléchit. « Un an, peut-être. Il est devenu plus gentil. » Il se lève, remet sa chaise, et s'en va sans se retourner. Preuve ne note rien.",
  acquis: "Tu sais écrire des tests indépendants, et reconnaître un état partagé.",
  suite: "Il faut une pièce propre à chaque question. Allumer, installer la table, poser l'eau, puis tout ranger. Trente fois par jour. « La Lampe peut le faire, dit Preuve. On lui décrit la pièce une fois. Ensuite, il suffit de la demander. Par son nom. »"
};
