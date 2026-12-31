/* Leçon 2 — « Les Presque », épisode 2 : préparer, agir, vérifier ; un bon nom ; un comportement par test.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Une seule question à la fois",
  decor: "salle-boulangere",
  decorFin: "salle-rouge",
  avant: "À Reste-Là, des gens ont été remplacés par des Presque : justes presque tout le temps, faux de temps en temps. Le passeur en était un. Démasqué, il est redevenu une flaque, et la flaque est retournée au lac.",
  debut: "Une salle nue. Une table, deux chaises, une lampe. En face de vous, Mie, la boulangère, sourit. Elle vous a apporté des brioches. « Un, on prépare, dit Preuve. Deux, on demande. Trois, on compare. Si l'on mélange, on ne sait plus ce qu'on a demandé. »",
  but: "Interroge la boulangère dans les règles.",
  etapes: [
    {
      type: "ordonner",
      recit: "À la boulangerie, un pain coûte deux pièces. À partir de douze, deux pains sont offerts. Une douzaine coûte donc vingt pièces. Tison a déjà mangé la preuve.",
      demande: "Mets la question dans l'ordre : préparer, demander, comparer.",
      montre: ["def test_la_douzaine():", "    @"],
      morceaux: [
        "    pains = 12",
        "    prix = prix_pain(pains)",
        "    assert prix == 20"
      ],
      preuve: { lang: "python", sortie: "la règle : vert", dans: ["def prix_pain(pains): return pains * 2 if pains < 12 else (pains - 2) * 2", "@", "essayer(\"la règle\")"] },
      indices: [
        "On ne peut pas comparer une réponse qu'on n'a pas encore.",
        "On ne peut pas demander sans savoir combien de pains.",
        "<code>assert</code> vient toujours en dernier."
      ],
      reussite: "Trois temps, et chacun sait ce qu'il fait. « Arrange, act, assert, dit Preuve. C'est de l'étranger. Mais ça se retient. »",
      trouve: "Préparer, agir, vérifier : les trois temps d'un test."
    },
    {
      type: "toucher",
      recit: "Chaque question aura sa fiche, et chaque fiche, un nom. Le jour où la lampe passera au rouge, en pleine tempête, il faudra comprendre en un coup d'œil.",
      demande: "Quel nom donner à celle-ci ?",
      choix: [
        { t: "<code>test_1</code>", non: "Rouge sur <code>test_1</code>. Et alors ? Il faut rouvrir la fiche pour savoir." },
        { t: "<code>test_pain</code>", non: "Quoi, dans le pain ? Le prix, le poids, la cuisson ?" },
        { t: "<code>test_deux_pains_offerts_a_partir_de_douze</code>", oui: true }
      ],
      indices: [
        "Le nom doit raconter la règle.",
        "On ne lira que lui.",
        "Long, ce n'est pas un défaut."
      ],
      reussite: "Le nom est une phrase, et la phrase est une règle. Mie lit par-dessus la table. « C'est exact », dit-elle aimablement. Elle a l'air sincère.",
      trouve: "Le nom d'un test raconte la règle qu'il vérifie."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison veut gagner du temps. Il met tout sur la même fiche. Mie est juste à l'unité, elle se trompe à la douzaine, et pour trente pains, elle est juste de nouveau.",
      demande: "À combien de questions aura-t-elle répondu quand la lampe passera au rouge ?",
      montre: ["def test_tout_le_magasin():", "    assert prix_pain(1) == 2", "    assert prix_pain(12) == 20", "    assert prix_pain(30) == 56"],
      reponses: ["2"],
      faux: [
        { t: "3", non: "Un <code>assert</code> qui rate arrête tout, sur-le-champ. La dernière n'a jamais été posée." },
        { t: "1", non: "À l'unité, elle a bien répondu. On passe donc à la suite." },
        { t: "0", non: "Elle répond à toutes celles qu'on lui pose. Suis les lignes." }
      ],
      preuve: { lang: "python", dans: ["questions = 0", "def prix_pain(pains):", "    global questions", "    questions += 1", "    return pains * 2 if pains <= 12 else (pains - 2) * 2", "@", "essayer(\"\")", "print(questions)"] },
      indices: [
        "La première ligne passe.",
        "La deuxième rate.",
        "Après un <code>assert</code> raté, on ne lit plus rien."
      ],
      reussite: "Et la troisième ? Personne ne saura. « Trois questions sur une fiche, dit Preuve, c'est une réponse et deux silences. » Tison déchire sa fiche en trois.",
      trouve: "Un test, un comportement : le premier <code>assert</code> raté cache tous les suivants."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une question, une seule. Tout est préparé, la réponse est là, dans <code>prix</code>. Il ne reste qu'à la comparer. Preuve pose la main sur la lampe.",
      demande: "Écris la dernière ligne du test : une douzaine doit coûter 20.",
      montre: ["def test_deux_pains_offerts_a_partir_de_douze():", "    pains = 12", "    prix = prix_pain(pains)", "    @"],
      reponses: ["assert prix == 20", "assert 20 == prix"],
      faux: [
        { t: "assert prix == 24", non: "Ça, c'est ce que répond <em>elle</em>. On compare avec ce que dit la règle." },
        { t: "prix == 20", non: "Tu compares, et tu n'en fais rien. La lampe restera verte pour tout le monde." },
        { t: "print(prix == 20)", non: "Tu l'annonces à voix haute, et la lampe n'entend pas. Il faut l'<em>exiger</em>." },
        { t: "assert prix = 20", non: "Un seul signe égal range une valeur. Pour comparer, il en faut deux." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\ncette Mie-là : rouge", dans: ["def vrai(pains): return pains * 2 if pains < 12 else (pains - 2) * 2", "def presque(pains): return pains * 2 if pains <= 12 else (pains - 2) * 2", "@", "essayer(\"la règle\", prix_pain=vrai)", "essayer(\"cette Mie-là\", prix_pain=presque)"] },
      indices: [
        "Le mot qui exige, puis une comparaison.",
        "On compare la réponse à ce que dit la règle.",
        "Deux signes égal."
      ],
      reussite: "Vert pour la règle. Rouge pour elle. « Vingt-quatre, dit Mie. C'est douze fois deux, non ? » Son sourire ne bouge pas. Ses mains, si."
    }
  ],
  fin: "« Ah », dit-elle. Elle regarde la lampe, puis les brioches. « J'aimais bien le pain. » Et sur la chaise, il n'y a plus qu'une flaque, qui sent encore un peu la croûte chaude. Preuve éteint. Personne n'a très envie de finir les brioches.",
  acquis: "Tu sais écrire un test en trois temps, le nommer, et ne vérifier qu'une chose.",
  suite: "« Deux aujourd'hui, dit Preuve. Il y en a peut-être trente. Je ne peux pas rester assise en face de chacun. » Elle tourne la Lampe entre ses mains. « Elle sait travailler toute seule, vous savez. À condition qu'on range les fiches comme elle l'entend. »"
};
