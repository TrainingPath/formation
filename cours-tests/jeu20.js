/* Leçon 20 — « Les Presque », épisode 20 : partir des risques, un étage par risque, et un tableau de bords écrit sans aide.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Ce qui ne doit jamais casser",
  decor: "port-22",
  decorFin: "bac-inspecteurs",
  avant: "Preuve est une Presque ; elle le sait, elle dort, elle va bien. Mais la grande ville envoie trois inspecteurs, dimanche, pour vérifier tout le monde à Reste-Là.",
  debut: "Trois jours. Preuve a étalé tout ce qu'on a : deux cents fiches, une lampe, un plan jaune, la liste des habitants. « On ne peut pas tout vérifier, dit-elle. On va vérifier ce qui ne doit <em>jamais</em> casser. » Elle prend une craie, et s'agenouille sur le quai.",
  but: "Prépare Reste-Là pour l'inspection.",
  etapes: [
    {
      type: "toucher",
      recit: "Tout le monde a une idée. Fanal voudrait qu'on vérifie les vitres. Tison, la taille des brioches. Mie ne dit rien, elle compte les gens. Preuve attend, la craie en l'air.",
      demande: "Qu'écrit-elle en premier ?",
      choix: [
        { t: "La couleur des volets, le nom des bateaux, la hauteur des marches", non: "On pourrait tout repeindre en mauve : personne ne coulerait." },
        { t: "Le bac qui ne coule pas, les prix justes, le registre sans doublon, et qu'on puisse arriver jusqu'ici", oui: true },
        { t: "Tout, dans l'ordre alphabétique", non: "Deux cents fiches, trois jours. On commencerait par les abricots." }
      ],
      indices: [
        "Qu'est-ce qui ferait le plus de mal, si cela cassait ?",
        "Les gens, l'argent, ce qu'on a écrit.",
        "Et le chemin que fait un visiteur."
      ],
      reussite: "Quatre lignes à la craie, en travers du quai. Étale vient les lire, la tête penchée, en faisant attention à ne pas les mouiller.",
      trouve: "Une stratégie de test part des risques : ce qui ne doit jamais casser."
    },
    {
      type: "ordonner",
      recit: "À chaque risque, son étage. « Le plus bas qui suffit », chantonne l'autre Tison. Il a découpé des étiquettes. Elles sont toutes exactement de la même taille.",
      demande: "Range ces fiches, de l'étage le plus bas au plus haut.",
      morceaux: [
        "Le prix de onze pains, puis de douze",
        "Le registre refuse deux Mie présentes en même temps",
        "La page du quai répond 200, avec le nom du visiteur",
        "Un voyageur arrive, signe, dort, et repart"
      ],
      indices: [
        "Tout en bas : une fonction, toute seule.",
        "Puis le code avec sa vraie base, puis une page entière.",
        "Tout en haut : celui qui traverse tout le port."
      ],
      reussite: "Beaucoup en bas, une seule en haut. Le voyageur, ce sera Tison. Il a déjà préparé sa valise. Elle est pleine de brioches.",
      trouve: "Calcul : unitaire. Contrainte : intégration. Page : client web. Un seul grand parcours tout en haut."
    },
    {
      type: "toucher",
      recit: "« Le prix du pain, dit Tison, on le vérifie tout seul, puis au guichet, puis en traversant toute la ville. Trois fois ! Comme ça, on est sûrs. »",
      demande: "Qu'y gagne-t-on ?",
      choix: [
        { t: "Trois preuves au lieu d'une", non: "C'est la même, trois fois. Le jour où le prix changera, il y aura trois fiches à refaire." },
        { t: "Rien : une règle, un seul étage", oui: true },
        { t: "Du temps", non: "Traverser la ville pour un pain ? C'est la plus lente de toutes." }
      ],
      indices: [
        "La règle est déjà prouvée tout en bas.",
        "Et si Mie change son prix demain ?",
        "Trois fois le travail, pour la même chose."
      ],
      reussite: "Deux fiches de moins. Tison boude. Puis il comprend que cela fait deux traversées de moins, et il arrête de bouder.",
      trouve: "Une règle, un étage. La tester plus haut coûte plus cher, et ne prouve rien de plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le plus grave, c'est le bac. Huit places, et le lac est profond. Un tableau, une seule fiche, et les bords. Preuve te tend la craie, et cette fois, elle ne te souffle rien.",
      demande: "Écris le tableau et sa fiche, en entier : <code>peut_monter(a_bord)</code> dit oui jusqu'à 7, non à partir de 8.",
      montre: ["import pytest", "", "@"],
      reponses: ["@pytest.mark.parametrize(\"a_bord, attendu\", [(0, True), (7, True), (8, False)])\ndef test_peut_monter(a_bord, attendu):\n    assert peut_monter(a_bord) is attendu", "@pytest.mark.parametrize(\"a_bord, attendu\", [\n    (7, True),\n    (8, False),\n])\ndef test_peut_monter(a_bord, attendu):\n    assert peut_monter(a_bord) == attendu"],
      faux: [
        { t: "@pytest.mark.parametrize(\"a_bord, attendu\", [(0, True), (20, False)])\ndef test_peut_monter(a_bord, attendu):\n    assert peut_monter(a_bord) is attendu", non: "Un bac vide, un bac qui déborde. Celui qui en prend un de trop passe entre les deux." },
        { t: "def test_peut_monter(a_bord, attendu):\n    assert peut_monter(a_bord) is attendu", non: "La fiche demande deux valeurs, et personne ne les lui donne. Il manque la ligne du tableau, juste au-dessus." },
        { t: "@pytest.mark.parametrize(\"a_bord, attendu\", [(7, True), (8, True)])\ndef test_peut_monter(a_bord, attendu):\n    assert peut_monter(a_bord) is attendu", non: "À huit, c'est plein. Là, c'est la règle elle-même que tu mets au rouge." }
      ],
      preuve: { lang: "python", sortie: "la règle : vert\ncelui qui en prend un de trop : rouge\ncelui qui dit toujours non : rouge", dans: ["@", "essayer(\"la règle\", peut_monter=lambda n: n < 8)", "essayer(\"celui qui en prend un de trop\", peut_monter=lambda n: n <= 8)", "essayer(\"celui qui dit toujours non\", peut_monter=lambda n: False)"] },
      indices: [
        "Trois morceaux : <code>@pytest.mark.parametrize(…)</code>, la fonction, l'<code>assert</code>.",
        "Entre les parenthèses : les deux noms dans un texte, puis la liste des lignes.",
        "Les lignes utiles : pile à la limite, et juste avant."
      ],
      reussite: "Verte pour la règle, rouge pour tous les autres. « C'est comme une liste de courses, dit Étale, mais pour les gens. » Preuve souligne les quatre lignes de craie. On est prêts. Presque."
    }
  ],
  fin: "Dimanche. La brume se lève, la cloche tinte. Trois personnes dans le bac. Deux en gris, avec des mallettes. Et la troisième, debout à l'avant, les cheveux blancs, une lampe éteinte à la main. Elle porte un ciré. Jaune. À côté de toi, Preuve ne bouge plus du tout.",
  acquis: "Tu sais bâtir une stratégie : les risques d'abord, puis un étage pour chacun.",
  suite: "« C'est elle, dit Preuve. La première ligne. » La vieille dame pose un pied sur le quai. Elle regarde la boulangerie, le phare, les fenêtres. Elle les connaît par cœur. Puis elle regarde Preuve. Très longtemps. « Bonjour, dit-elle enfin. Inspection. »"
};
