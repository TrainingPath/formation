/* Jour 7 — « Le Vol des étoiles », épisode 7 : SI imbriqués, SINON SI, l'ordre des seuils, un seul FINSI.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Vol des étoiles",
  titre: "Quatre tiroirs",
  decor: "observatoire20",
  avant: "Chaque nuit, une étoile de plus que la veille disparaît. Un souffle tiède est passé au-dessus du portail, et personne n'a rien vu.",
  debut: "Zénith a quatre grands tiroirs, pleins de fiches : très brillantes, brillantes, moyennes, faibles. Une fiche par étoile. Elle sort celles des vingt-huit disparues, les étale par terre, et marche dessus en chaussettes. « Il doit bien y avoir un ordre », dit-elle.",
  but: "Range les fiches des disparues, et découvre comment le voleur choisit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une fiche, au hasard : une étoile d'éclat 75. Les lucioles la promènent devant les tiroirs, l'un après l'autre.",
      demande: "Qu'écrivent les lucioles ?",
      montre: ["eclat ← 75", "SI eclat >= 90 ALORS", "    Écrire(\"Très brillante\")", "SINON SI eclat >= 60 ALORS", "    Écrire(\"Brillante\")", "SINON SI eclat >= 30 ALORS", "    Écrire(\"Moyenne\")", "SINON", "    Écrire(\"Faible\")", "FINSI"],
      reponses: ["Brillante"],
      faux: [
        { t: "Brillante\nMoyenne", non: "La cascade s'arrête à la première condition vraie. La suite n'est même pas lue." },
        { t: "Très brillante", non: "75 n'atteint pas 90 : on passe au tiroir suivant." },
        { t: "Moyenne", non: "75 dépasse 30, c'est vrai. Mais une autre condition était déjà vraie avant." }
      ],
      preuve: { lang: "pseudo" },
      indices: [
        "Essaie les conditions dans l'ordre, de haut en bas.",
        "Est-ce que 75 vaut au moins 90 ? Et au moins 60 ?",
        "Dès qu'une réponse est oui, on s'arrête là."
      ],
      reussite: "La fiche tombe dans le deuxième tiroir. Aucune luciole n'est allée regarder plus bas. « Pas curieuses », dit Tison.",
      trouve: "Une cascade s'arrête à la première condition vraie."
    },
    {
      type: "toucher", code: true,
      recit: "Un tiroir déborde, les autres sont vides. Le capitaine Verrou a « simplifié » la cascade pendant que Zénith buvait son thé.",
      demande: "Choisis la première condition, pour que chaque étoile trouve son tiroir.",
      montre: ["SI @ ALORS", "    Écrire(eclat, \" : très brillante\")", "SINON SI eclat >= 60 ALORS", "    Écrire(eclat, \" : brillante\")", "SINON", "    Écrire(eclat, \" : moyenne ou faible\")", "FINSI"],
      choix: [
        { t: "eclat >= 30", non: "Tout ce qui dépasse 30 tomberait dans le premier tiroir, même les moyennes." },
        { t: "eclat = 90", non: "Une étoile d'éclat 95 serait refusée par ce tiroir-là." },
        { t: "eclat < 90", non: "C'est l'inverse : seules les très brillantes n'y entreraient pas." },
        { t: "eclat >= 90", oui: true }
      ],
      preuve: { lang: "pseudo", dans: ["POUR eclat DE 95 A 45 PAS -25 FAIRE", "@", "FINPOUR"], sortie: "95 : très brillante\n70 : brillante\n45 : moyenne ou faible" },
      indices: [
        "Le premier tiroir ne doit garder que les plus exigeantes.",
        "On teste du seuil le plus haut au seuil le plus bas.",
        "La deuxième condition est à 60. La première doit être plus haute."
      ],
      reussite: "Les fiches se redistribuent en froufroutant. Le capitaine observe le résultat. « C'est plus compliqué qu'avant », dit-il. « C'est plus <em>juste</em> », dit Zénith.",
      trouve: "Dans une cascade de seuils, on commence par le plus exigeant."
    },
    {
      type: "ordonner", code: true,
      recit: "Avant de braquer la lunette, deux questions, l'une dans l'autre. Fait-il nuit ? Et si oui, seulement si oui : y a-t-il des nuages ?",
      demande: "La nuit, on attend s'il y a des nuages, sinon on observe. Remets tout dans l'ordre.",
      morceaux: ["SI nuit = VRAI ALORS", "    SI nuages = VRAI ALORS", "        Écrire(\"On attend.\")", "    SINON", "        Écrire(\"On observe.\")", "    FINSI", "FINSI"],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 3 FAIRE", "    nuit ← (essai < 3)", "    nuages ← (essai ≠ 2)", "    Écrire(\"Nuit : \", nuit, \", nuages : \", nuages)", "@", "FINPOUR"], sortie: "Nuit : VRAI, nuages : VRAI\nOn attend.\nNuit : VRAI, nuages : FAUX\nOn observe.\nNuit : FAUX, nuages : VRAI" },
      indices: [
        "La question sur les nuages est à l'intérieur de celle sur la nuit.",
        "Deux <code>SI</code>, donc deux <code>FINSI</code> : le dernier referme le premier.",
        "<code>SINON</code> répond à la question des nuages."
      ],
      reussite: "Pas de nuages. La lunette pivote en grinçant. Dans l'œilleton, il y a du noir, du noir, et encore du noir.",
      trouve: "Chaque <code>SI</code> imbriqué a son propre <code>FINSI</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Zénith veut un écriteau à la porte du dôme. Au-dessus de 300 étoiles : « Calme ». Au-dessus de 100 : « Alerte ». Sinon… elle préfère ne pas y penser.",
      demande: "Écris le cas du milieu : si <code>reste</code> dépasse 100, écrire \"Alerte\". Deux lignes.",
      montre: ["SI reste > 300 ALORS", "    Écrire(\"Calme\")", "@", "SINON", "    Écrire(\"Nuit noire\")", "FINSI"],
      reponses: ["SINON SI reste > 100 ALORS\n    Écrire(\"Alerte\")"],
      faux: [
        { t: "SI reste > 100 ALORS\n    Écrire(\"Alerte\")", non: "Ce <code>SI</code> tout seul commence une nouvelle question. Ici, c'est la suite de la première." },
        { t: "SINON\n    SI reste > 100 ALORS\n    Écrire(\"Alerte\")", non: "Sur deux lignes, ce <code>SI</code> réclamerait son propre <code>FINSI</code>. Mets-les ensemble." },
        { t: "SINON SI reste > 100\n    Écrire(\"Alerte\")", non: "Il manque un mot au bout de la condition." },
        { t: "SINON SI reste < 100 ALORS\n    Écrire(\"Alerte\")", non: "On sonne l'alerte tant qu'il en reste plus de 100, pas moins." }
      ],
      preuve: { lang: "pseudo", dans: ["POUR essai DE 1 A 3 FAIRE", "    SI essai = 1 ALORS reste ← 436 FINSI", "    SI essai = 2 ALORS reste ← 200 FINSI", "    SI essai = 3 ALORS reste ← 29 FINSI", "    Écrire(reste, \" étoiles :\")", "@", "FINPOUR"], sortie: "436 étoiles :\nCalme\n200 étoiles :\nAlerte\n29 étoiles :\nNuit noire" },
      indices: [
        "La question n'est posée que si la première était fausse.",
        "Deux mots sur la même ligne : <code>SINON SI</code>.",
        "La condition compare <code>reste</code> et 100, puis vient <code>ALORS</code>."
      ],
      reussite: "Quatre cent trente-six : « Calme », affiche l'écriteau. Personne n'est calme. Mais c'est la règle, et les lucioles respectent les règles."
    }
  ],
  fin: "Les fiches sont alignées par terre, de la plus brillante à la plus faible. Les vingt-huit disparues sont les vingt-huit premières. « Il commence par les plus grandes, et il descend, dit Zénith. Comme une famille qui sort de table. » Elle a l'air surprise de l'avoir dit.",
  acquis: "Tu sais gérer trois cas ou plus avec SINON SI, ranger les seuils, et placer un SI dans un autre.",
  suite: "Cette nuit, une lueur est montée du vieux puits. Une lueur, en plein couvre-feu ! Le capitaine devient écarlate. Il lui faut une nouvelle loi, une vraie, avec des ET et des OU."
};
