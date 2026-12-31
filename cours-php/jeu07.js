/* Leçon 7 — « Le Col-qui-Gronde », épisode 7 : tableaux indexés, pile et file, position du maximum, compter sous condition.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Le vestiaire",
  decor: "couverts",
  avant: "Un client de moins chaque soir, et plus personne le 31. En pleine tempête, Tison s'est posé une question : où sont leurs manteaux ?",
  debut: "Le couloir du vestiaire est noir. Aldegonde n'a pas voulu venir : « J'ai une soupe sur le feu. » Elle n'en avait pas. Tison éclaire avec le ventre. À gauche, des étagères. À droite, une double porte, et derrière la porte, la salle. On entend vingt-quatre cuillères. Ou une cuillère, vingt-quatre fois.",
  but: "Compte les manteaux des clients sans jamais regarder dans la salle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur l'étagère, une pile d'assiettes oubliées. Tison en ajoute une, celle qu'il a ébréchée tout à l'heure. Puis il prend celle du dessus, forcément.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$pile = [\"plate\", \"creuse\"];", "$pile[] = \"ébréchée\";", "echo array_pop($pile);", "echo \", il en reste \" . count($pile);"],
      reponses: ["ébréchée, il en reste 2"],
      faux: [
        { t: "plate, il en reste 2", non: "<code>array_pop</code> prend la dernière posée, comme sur une vraie pile." },
        { t: "ébréchée, il en reste 3", non: "Elle n'est plus dans le tableau : <code>array_pop</code> l'a retirée." },
        { t: "creuse, il en reste 2", non: "Entre-temps, Tison en a posé une autre par-dessus." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Des crochets vides ajoutent à la fin du tableau.",
        "<code>array_pop</code> retire la dernière case, et la rend.",
        "Trois assiettes, moins une."
      ],
      reussite: "La pile est couverte de poussière. Personne ne s'est servi de ces étagères depuis très, très longtemps.",
      trouve: "<code>$t[] =</code> ajoute à la fin, <code>array_pop</code> retire la fin."
    },
    {
      type: "toucher", code: true,
      recit: "Sept heures. La montagne gronde, et cette fois, ça résonne jusque dans le couloir. En cuisine, trois plats attendent. Il faut servir le premier commandé, pas le dernier.",
      demande: "Qu'est-ce qui sort le plat commandé en premier ?",
      montre: ["$plats = [\"soupe\", \"purée\", \"tarte\"];", "echo @;", "echo \" / reste : \" . implode(\", \", $plats);"],
      choix: [
        { t: "array_pop($plats)", non: "C'est la tarte, commandée la dernière. Et le premier client ronge sa serviette." },
        { t: "$plats[0]", non: "Tu montres la soupe, mais elle reste dans la file. Tu vas la servir toute la nuit." },
        { t: "array_shift($plats)", oui: true },
        { t: "$plats[1]", non: "Les cases commencent à 0. La case 1, c'est le deuxième." }
      ],
      preuve: { lang: "php", sortie: "soupe / reste : purée, tarte" },
      indices: [
        "Premier arrivé, premier servi : c'est une file.",
        "Il faut le montrer, et aussi le retirer.",
        "Une fonction retire la fin, une autre retire le début."
      ],
      reussite: "La montagne se tait. Dans le couloir, Tison s'est caché dans un porte-parapluies. Vide, lui aussi.",
      trouve: "<code>array_shift</code> retire et rend la première case."
    },
    {
      type: "ordonner", code: true,
      recit: "Le plancher grince. Tison mesure les creux, lame par lame. Près des étagères, presque rien. Plus loin, le bois est enfoncé comme un vieux matelas.",
      demande: "Remets le calcul dans l'ordre : quelle lame est la plus creusée ?",
      morceaux: ["$pire = 0;", "for ($i = 1; $i < count($creux); $i++) {", "    if ($creux[$i] > $creux[$pire]) { $pire = $i; }", "}", "echo \"Lame $pire\";"],
      preuve: { lang: "php", sortie: "Lame 3", dans: ["$creux = [1, 2, 1, 9, 4];", "@"] },
      indices: [
        "On suppose d'abord que la pire est la lame 0.",
        "On regarde ensuite toutes les autres, une par une.",
        "On annonce le résultat une fois toutes les lames vues."
      ],
      reussite: "Lame 3 : devant la double porte de la salle. « Quelque chose de très lourd passe ici, dit Tison. Souvent. » Il ne lâche plus ta manche.",
      trouve: "Pour la position du plus grand, on retient un numéro, pas une valeur."
    },
    {
      type: "toucher", code: true,
      recit: "Voilà les crochets. Vingt-quatre crochets bien alignés, dans le noir. Avant de compter, une question toute simple. Y a-t-il seulement un manteau, quelque part ?",
      demande: "Quelle expression répond vrai si un <code>manteau</code> est dans le tableau ?",
      montre: ["$essai = [\"manteau\", \"toile d'araignée\"];", "var_dump(@);"],
      choix: [
        { t: "array_search(\"manteau\", $essai) == true", non: "Il est dans la case 0. Et zéro passe pour faux : le piège de <code>strpos</code>, en costume." },
        { t: "in_array(\"manteau\", $essai)", oui: true },
        { t: "in_array($essai, \"manteau\")", non: "À l'envers. D'abord ce qu'on cherche, puis le tableau où l'on cherche." },
        { t: "$essai === \"manteau\"", non: "Un tableau n'est jamais égal à un texte." }
      ],
      preuve: { lang: "php", sortie: "bool(true)" },
      indices: [
        "On veut un oui ou un non, pas une position.",
        "« Est-ce dans le tableau ? » : son nom le dit, en anglais.",
        "D'abord ce qu'on cherche, ensuite le tableau."
      ],
      reussite: "L'essai marche. Tison éclaire le premier crochet. Puis le deuxième. Puis il se met à courir le long du mur.",
      trouve: "<code>in_array(valeur, tableau)</code> répond vrai ou faux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pour en être sûrs, vous comptez deux fois. D'abord sur un essai, où Tison a suspendu deux torchons étiquetés « manteau ». Ensuite, sur les vrais crochets.",
      demande: "Parcours <code>$crochets</code> : pour chaque <code>$crochet</code> qui vaut <code>\"manteau\"</code>, ajoute 1 à <code>$nb</code>.",
      montre: ["$nb = 0;", "@", "echo \"$nb manteaux\";"],
      reponses: ["foreach ($crochets as $crochet) {\n    if ($crochet === \"manteau\") {\n        $nb++;\n    }\n}", "foreach ($crochets as $crochet) {\n    if ($crochet == \"manteau\") {\n        $nb++;\n    }\n}", "foreach ($crochets as $crochet) {\n    if ($crochet === \"manteau\") {\n        $nb += 1;\n    }\n}", "foreach ($crochets as $crochet) {\n    if ($crochet === \"manteau\") {\n        $nb = $nb + 1;\n    }\n}", "for ($i = 0; $i < count($crochets); $i++) {\n    if ($crochets[$i] === \"manteau\") {\n        $nb++;\n    }\n}"],
      faux: [
        { t: "foreach ($crochets as $crochet) {\n    $nb++;\n}", non: "Tu comptes les crochets, pas les manteaux." },
        { t: "foreach ($crochets as $crochet) {\n    if ($crochet = \"manteau\") {\n        $nb++;\n    }\n}", non: "Un seul signe : tu accroches un manteau partout, puis tu les comptes. C'est de la triche." },
        { t: "foreach ($crochets as $crochet) {\n    if ($crochets === \"manteau\") {\n        $nb++;\n    }\n}", non: "Tu compares le mur entier. Un crochet à la fois : <code>$crochet</code>." },
        { t: "$nb = count($crochets);", non: "Ça, c'est le nombre de crochets. Les araignées comptent aussi." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "L'essai de Tison : 2 manteaux\nLe vestiaire de l'auberge : 0 manteaux", dans: ["foreach ([\"L'essai de Tison\" => [\"manteau\", \"toile d'araignée\", \"manteau\"], \"Le vestiaire de l'auberge\" => array_fill(0, 24, \"toile d'araignée\")] as $lieu => $crochets) { echo \"$lieu : \";", "@", "echo \"\\n\"; }"] },
      indices: [
        "Une boucle sur les crochets, et dedans, une question.",
        "On n'ajoute 1 que si le crochet porte un manteau.",
        "<code>foreach</code>, puis <code>if</code> avec trois signes égal, puis <code>$nb++;</code>"
      ],
      reussite: "Sur l'essai : deux. Sur les vrais crochets : des toiles d'araignée, très anciennes, sans un trou. Vingt-quatre fois."
    }
  ],
  decorFin: "auberge",
  fin: "Vingt-quatre clients. Une tempête à décorner les chèvres. Zéro manteau. Derrière la double porte, les cuillères se sont arrêtées toutes ensemble, au même instant. Comme si, là-dedans aussi, quelqu'un écoutait.",
  acquis: "Tu sais remplir un tableau, le vider par un bout ou par l'autre, et y compter ce que tu cherches.",
  suite: "Au matin, la tempête est tombée. Tu sors chercher du bois, et tu t'arrêtes net. Dans la neige toute neuve, il y a une trace. Une seule. Elle part de la grande porte de la salle et monte vers la montagne. Elle est large comme une baignoire."
};
