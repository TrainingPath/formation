/* Leçon 6 — « Le Col-qui-Gronde », épisode 6 : while, for, foreach, break et continue, accumuler.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "À demain, peut-être",
  decor: "auberge",
  avant: "Le 31 décembre à minuit, l'inspecteur Rogaton viendra compter les clients. Et chaque soir, il y en a un de moins.",
  debut: "Vingt-cinq bons. Aldegonde a mis la table 26 quand même, puis elle l'a débarrassée. « Un de moins par soir, dit Tison. C'est trop régulier pour un rhume. » Il gratte des chiffres dans la suie. Les chiffres descendent. L'ogresse tourne la soupe, et fait semblant de ne pas regarder.",
  but: "Calcule où mène ce compte à rebours, et trouve quoi dire à ceux qui restent.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier soir, il y avait trente couverts. Le deuxième, vingt-neuf. Tison en a tiré une règle : 31 moins le numéro du soir. Il la fait tourner sur trois soirs.",
      demande: "Qu'affiche ce programme ?",
      montre: ["for ($soir = 6; $soir <= 8; $soir++) {", "    echo 31 - $soir;", "    echo \" \";", "}"],
      reponses: ["25 24 23"],
      faux: [
        { t: "25 24", non: "Le signe est « plus petit <strong>ou égal</strong> » : le soir 8 compte aussi." },
        { t: "6 7 8", non: "Ça, ce sont les numéros des soirs. On affiche 31 moins ce numéro." },
        { t: "25 24 23 22", non: "Quand <code>$soir</code> vaut 9, la condition est fausse, et la boucle s'arrête." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Combien de tours ? Note la valeur de <code>$soir</code> à chacun.",
        "Trois tours : 6, 7, puis 8.",
        "À chaque tour, 31 moins cette valeur, puis une espace."
      ],
      reussite: "Vingt-cinq ce soir, vingt-quatre demain, vingt-trois après-demain. « Continue », dit Aldegonde, le dos tourné.",
      trouve: "<code>for</code> : un départ, une condition, un pas."
    },
    {
      type: "ordonner", code: true,
      recit: "Jusqu'où ça descend ? On ne sait pas d'avance combien il y aura de tours. On sait seulement quand s'arrêter : quand il n'y aura plus personne.",
      demande: "Remets le calcul dans l'ordre : quel soir n'y aura-t-il plus aucun client ?",
      morceaux: ["$soir = 6; $clients = 25;", "while ($clients > 0) {", "    $soir++; $clients--;", "}", "echo \"Soir $soir : plus personne\";"],
      preuve: { lang: "php", sortie: "Soir 31 : plus personne" },
      indices: [
        "On prépare les deux nombres avant de tourner.",
        "Dans la boucle, un soir passe, un client s'en va.",
        "On n'annonce le résultat qu'une fois la boucle fermée."
      ],
      reussite: "Soir 31. Le soir où l'inspecteur viendra compter. Personne ne dit rien. Même le feu brûle plus bas.",
      trouve: "Le 31 décembre, il n'y aura plus aucun client."
    },
    {
      type: "toucher", code: true,
      recit: "Sept heures. La montagne gronde, les bons tombent, certains sont blancs : des clients trop timides pour choisir. Le premier bon blanc bloque tout le service.",
      demande: "Que mettre pour sauter les bons blancs, et servir quand même les suivants ?",
      montre: ["foreach ([\"soupe\", \"\", \"tarte\"] as $bon) {", "    if ($bon === \"\") { @ }", "    echo \"$bon, \";", "}"],
      choix: [
        { t: "break;", non: "<code>break</code> sort de la boucle pour de bon : la tarte ne partira jamais." },
        { t: "continue;", oui: true },
        { t: "$bon = \"tarte\";", non: "Tu fais servir deux tartes. Quelqu'un va se poser des questions." },
        { t: "echo \"rien, \";", non: "Le client reçoit « rien », puis une virgule toute seule. C'est vexant." }
      ],
      preuve: { lang: "php", sortie: "soupe, tarte," },
      indices: [
        "On veut abandonner ce tour-ci, pas toute la boucle.",
        "Deux mots se ressemblent : l'un sort, l'autre passe au tour suivant.",
        "En anglais, il veut dire « continuer »."
      ],
      reussite: "Les bons blancs sont mis de côté. Aldegonde y répond elle-même : un petit pain rond, sans rien écrire. Il en faudrait pour chacun, dans la vie.",
      trouve: "<code>continue</code> saute un tour, <code>break</code> arrête la boucle."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Combien de soupes faut-il encore prévoir, du soir 28 au soir 30 ? Aldegonde veut savoir s'il lui faut commander des oignons, ou si ce n'est plus la peine.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$total = 0;", "foreach ([3, 2, 1] as $clients) {", "    $total += $clients;", "}", "echo \"$total soupes\";"],
      reponses: ["6 soupes"],
      faux: [
        { t: "1 soupes", non: "Le total ne prend pas la dernière valeur : il ajoute chacune à ce qu'il a déjà." },
        { t: "3 soupes", non: "Il y a trois tours, mais on n'ajoute pas 1 à chaque fois : on ajoute <code>$clients</code>." },
        { t: "0 soupes", non: "Zéro, c'était au départ. Ensuite, la boucle le fait grandir." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>$total</code> part de zéro, et grandit à chaque tour.",
        "Au premier tour, on ajoute 3.",
        "3, puis 2, puis 1 : à la fin, on affiche la somme."
      ],
      reussite: "Six soupes pour les trois derniers soirs. « Un demi-oignon, dit l'ogresse. Ça ira. » Elle en épluche trente, comme d'habitude.",
      trouve: "Un accumulateur part de zéro et ajoute à chaque tour."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et si personne ne leur avait jamais dit qu'on les attendait ? Tison trouve l'idée idiote. Il propose quand même trois tournures. On garde la plus simple, une par client.",
      demande: "Pour chaque <code>$nom</code> du tableau <code>$noms</code>, envoie <code>À demain, Cannelle. </code>, avec son nom à lui.",
      montre: ["$noms = [\"Cannelle\", \"Vinaigre\", \"Muscade\"];", "@"],
      reponses: ["foreach ($noms as $nom) {\n    echo \"À demain, $nom. \";\n}", "foreach ($noms as $nom) {\n    echo \"À demain, {$nom}. \";\n}", "foreach ($noms as $nom) {\n    echo \"À demain, \" . $nom . \". \";\n}", "foreach ($noms as $nom): echo \"À demain, $nom. \"; endforeach;", "foreach ($noms as $nom) echo \"À demain, $nom. \";", "foreach ($noms as $nom) {\n    echo \"À demain, $nom.\";\n}"],
      faux: [
        { t: "foreach ($nom as $noms) {\n    echo \"À demain, $nom. \";\n}", non: "Dans l'autre sens : le tableau d'abord, puis <code>as</code>, puis le nom d'une seule case." },
        { t: "foreach ($noms as $nom) {\n    echo 'À demain, $nom. ';\n}", non: "Avec des apostrophes, tout le monde devient Dollar Nom. Ça recommence." },
        { t: "foreach ($noms as $nom) {\n    echo \"À demain, $noms. \";\n}", non: "Tu envoies tout le tableau à chaque fois. Le client, c'est <code>$nom</code>." },
        { t: "foreach ($nom in $noms) {\n    echo \"À demain, $nom. \";\n}", non: "En PHP, ce n'est pas <code>in</code>. C'est le tableau, <code>as</code>, la case." },
        { t: "echo \"À demain, $noms. \";", non: "Sans boucle, le fourneau lit « À demain, Array ». Personne ne s'appelle Array." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "À demain, Cannelle. À demain, Vinaigre. À demain, Muscade.", dans: ["ob_start(fn($t) => trim(str_replace(\".À\", \". À\", $t)));", "@"] },
      indices: [
        "La boucle reine de PHP parcourt un tableau sans compteur.",
        "Le tableau, puis <code>as</code>, puis le nom que tu donnes à chaque case.",
        "Dans le bloc, un <code>echo</code> avec la variable dans la phrase."
      ],
      reussite: "Vingt-cinq petits mots passent sous le rideau. Aucun plat n'est jamais parti aussi doucement. Puis vous attendez, tous les trois, comme des idiots."
    }
  ],
  decorFin: "cuisine",
  fin: "Vingt-cinq bons reviennent d'un coup. Sur chacun, d'une écriture différente : « À demain. » Aldegonde les accroche au mur, un par un. Le lendemain, ils seront vingt-quatre. « Ils partent un par un, dit-elle. C'est délicat de leur part. Comme ça, on a le temps de s'habituer. »",
  acquis: "Tu sais répéter : tant que, un nombre de fois, ou pour chaque case d'un tableau.",
  suite: "Cette nuit-là, la tempête secoue les volets. Tison ne dort pas. « Vingt-quatre personnes, dehors, par ce temps, dit-il. Elles doivent avoir de sacrés manteaux. » Vous vous regardez. Le vestiaire est au bout du couloir. Et le vestiaire, ce n'est pas la salle."
};
