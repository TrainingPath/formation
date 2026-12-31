/* Leçon 1 — « Le Col-qui-Gronde », épisode 1 : ce qui passe du serveur au navigateur, <?php ?>, echo, les commentaires.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Trente bons",
  decor: "auberge",
  decorFin: "cuisine",
  debut: "Auberge du Col, trente couverts, 1er décembre. Dehors, la neige monte jusqu'aux fenêtres. Dedans, un fourneau qui boude, et Aldegonde : trois mètres, des mains comme des pelles, une voix de violoncelle. « Il a mangé le livre de recettes, dit l'ogresse en montrant le fourneau. Il n'obéit qu'au PHP. Tu sais l'écrire ? »",
  but: "Fais partir les plats du premier soir, sans qu'aucun client voie la cuisine.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Entre la cuisine et la salle, un passe-plat, fermé par un rideau rouge. Au-dessus, c'est peint : « On ne regarde JAMAIS de l'autre côté. » Ding ! Un premier bon glisse dessous.",
      demande: "Voici la recette. Qu'est-ce que le client reçoit, de l'autre côté du rideau ?",
      montre: ["<p><?php echo \"Soupe du jour\"; ?></p>"],
      choix: [
        { t: "<p><?php echo \"Soupe du jour\"; ?></p>", non: "Ça, c'est la recette. Elle reste en cuisine, sur le serveur : le client n'en voit que le résultat." },
        { t: "Soupe du jour", non: "Presque. Mais ce qui est hors de la zone PHP passe aussi, tel quel." },
        { t: "<p>Soupe du jour</p>", oui: true },
        { t: "echo \"Soupe du jour\";", non: "Un ordre, ça s'exécute. Le fourneau l'a déjà fait." }
      ],
      preuve: { lang: "php", sortie: "<p>Soupe du jour</p>" },
      indices: [
        "Le fourneau exécute ce qui est entre <code>&lt;?php</code> et <code>?></code>.",
        "Cette zone disparaît. À sa place, il reste ce que <code>echo</code> a envoyé.",
        "Le paragraphe, lui, est du HTML : il ne bouge pas."
      ],
      reussite: "La soupe passe sous le rideau. Aldegonde a fermé les yeux pour la pousser. « Si un client me voyait, murmure-t-elle, il ne reviendrait plus jamais. »",
      trouve: "Le client reçoit le résultat, jamais le code."
    },
    {
      type: "ordonner", code: true,
      recit: "Le menu, maintenant. Un grand titre en HTML, puis le plat, que le fourneau écrira lui-même. Tison s'installe dans le foyer : « Je suis chef de cuisson. »",
      demande: "Remets le menu dans l'ordre : le titre d'abord, puis la zone PHP.",
      morceaux: ["<h1>Menu du soir</h1>", "<?php", "    echo \"Soupe, puis encore soupe\";", "?>"],
      preuve: { lang: "php", sortie: "<h1>Menu du soir</h1>\nSoupe, puis encore soupe" },
      indices: [
        "Le titre est du HTML : il se pose hors de la zone PHP.",
        "Une zone PHP s'ouvre, puis elle se ferme.",
        "<code>echo</code> se met entre les deux balises."
      ],
      reussite: "Le fourneau ronfle, la porte rougit, et le menu file sous le rideau. Tison en ressort noir comme une olive, et ravi.",
      trouve: "Le code PHP vit entre <code>&lt;?php</code> et <code>?></code>."
    },
    {
      type: "toucher", code: true,
      recit: "Sept heures. Tout à coup, la montagne gronde. Les casseroles tremblent, un long moment. « J'arrive, j'arrive », marmonne Aldegonde. Et le fourneau s'arrête : <em>Parse error, line 5</em>.",
      demande: "La ligne 5 est très bien. Quelle ligne faut-il corriger ?",
      choix: [
        { t: "<?php", non: "La zone s'ouvre, tout va bien." },
        { t: "// ne pas trembler", non: "Un commentaire. Le fourneau ne le lit même pas." },
        { t: "echo \"Trente soupes. \";", non: "Celle-ci est complète, jusqu'à son point-virgule." },
        { t: "echo \"Trente cuillères. \"", oui: true },
        { t: "echo \"Aucune question.\";", non: "C'est ici que le fourneau s'étonne. Mais il s'étonne de ce qui manque juste avant." }
      ],
      preuve: { lang: "php", refuse: 2 },
      indices: [
        "Une instruction PHP finit toujours de la même façon.",
        "Quand il manque quelque chose, le fourneau ne s'en aperçoit qu'à la ligne d'après.",
        "Compare la fin de chaque <code>echo</code>."
      ],
      reussite: "Un point-virgule, et trente soupes partent d'un coup. La montagne se tait aussitôt. « Ça, dit Tison, c'est ce qu'on appelle un courant d'air. »",
      trouve: "Un point-virgule manquant se signale à la ligne suivante."
    },
    {
      type: "toucher", code: true,
      recit: "Aldegonde veut s'écrire un pense-bête au milieu de la recette : <em>ne pas dire que je suis une ogresse</em>. Aucun client ne doit tomber dessus, même en regardant le code de la page.",
      demande: "Quelle note reste vraiment en cuisine ?",
      montre: ["@", "<p>Bonsoir</p>"],
      choix: [
        { t: "<!-- je suis une ogresse -->", non: "Un commentaire HTML ne s'affiche pas, mais il part avec la page. Un client curieux le lira." },
        { t: "<?php // je suis une ogresse ?>", oui: true },
        { t: "// je suis une ogresse", non: "Hors d'une zone PHP, ce n'est plus un commentaire : c'est du texte, et le client le lit en toutes lettres." },
        { t: "<?php echo \"je suis une ogresse\"; ?>", non: "Tu viens de le crier dans toute la salle." }
      ],
      preuve: { lang: "php", sortie: "<p>Bonsoir</p>" },
      indices: [
        "Demande-toi ce qui part, et ce que le fourneau garde.",
        "Le commentaire HTML part avec le HTML.",
        "Il faut un commentaire PHP, dans une zone PHP."
      ],
      reussite: "Ta note ne quittera jamais la cuisine. Aldegonde respire enfin. Quand une ogresse respire, les rideaux bougent.",
      trouve: "Un commentaire PHP ne part jamais chez le client."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier bon est un peu bizarre : « Bonsoir. Je suis un humin très ordinaire. J'ai deux jambes. Une soupe, s'il vous plaît. » Aldegonde fond : « Comme il est poli ! Réponds-lui. »",
      demande: "Écris l'instruction qui envoie au client <code>Bon appétit !</code>",
      montre: ["<?php", "@", "echo \" Signé : toute la cuisine.\";"],
      reponses: ["echo \"Bon appétit !\";", "print \"Bon appétit !\";", "echo(\"Bon appétit !\");", "print(\"Bon appétit !\");"],
      faux: [
        { t: "echo \"Bon appétit !\"", non: "Et le point-virgule ? Le fourneau va encore se plaindre de la ligne d'après." },
        { t: "echo Bon appétit !;", non: "Sans guillemets, le fourneau croit que ce sont des ordres. Il ne connaît pas l'ordre « Bon »." },
        { t: "Écrire(\"Bon appétit !\");", non: "C'est du pseudocode. En PHP, on dit <code>echo</code>." },
        { t: "// Bon appétit !", non: "Une jolie note… pour la cuisine. Le client, lui, n'a rien reçu." },
        { t: "Echo \"Bon appétit\";", non: "Il manque le point d'exclamation. Aldegonde y tient." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Bon appétit ! Signé : toute la cuisine." },
      indices: [
        "Un mot-clé qui envoie, un texte, un point-virgule.",
        "Le texte se met entre guillemets.",
        "<code>echo</code>, une espace, puis le texte et le point-virgule."
      ],
      reussite: "« Toute la cuisine ? » demande Tison. Vous êtes trois. Aldegonde rougit : « S'ils me savaient toute seule, ils auraient de la peine. »"
    }
  ],
  fin: "Les trente assiettes reviennent. Pas vides : brillantes. On se voit dedans. « Léchées », constate Tison, très bas. Il en retourne une, puis une autre. « Et un peu roussies, sur les bords. » Aldegonde les serre contre son tablier, toutes les trente, comme on serre une lettre.",
  acquis: "Tu sais écrire une page PHP, et ce qui en sort vraiment.",
  suite: "Dans la soucoupe, soixante pièces d'or. Tison en ramasse une, et la lâche : elle est tiède. « C'est la Bête du col qui gronde, dit Aldegonde en regardant ailleurs. Tout le monde le sait, en bas. » Derrière elle, une à une, les étiquettes de tous les bocaux se décollent."
};
