/* Leçon 8 — « Le Col-qui-Gronde », épisode 8 : clés et valeurs, compter par clé, une liste d'enregistrements.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Une seule trace",
  decor: "col",
  avant: "Vingt-quatre clients, aucun manteau, et devant la porte de la salle, un plancher enfoncé. Au matin, dans la neige, une trace, une seule.",
  debut: "Elle est lisse, profonde, et elle fume un peu. Tison plante une cuillère au bord pour marquer l'endroit. « Vingt-trois personnes dorment à l'auberge, récites-tu. — Personne ne dort à l'auberge, dit-il. Il n'y a pas de chambres. » Vous vous taisez un moment. Le vent efface déjà les bords. Il faut tout noter, et vite.",
  but: "Note la trace, puis compare-la à ce que les clients disent d'eux-mêmes.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une fiche, avec des étiquettes en guise de numéros. Tison met la patte dans la trace, et la retire en criant. Pas de froid : c'est tiède, là-dedans.",
      demande: "Quelle ligne ajoute à la fiche une clé <code>chaleur</code>, avec la valeur <code>tiède</code> ?",
      montre: ["$trace = [\"largeur\" => 90, \"sens\" => \"montée\"];", "@", "echo $trace[\"sens\"] . \", \" . $trace[\"chaleur\"];"],
      choix: [
        { t: "$trace[] = \"tiède\";", non: "Des crochets vides ajoutent bien une case, mais avec un numéro. Personne ne la retrouvera sous le mot « chaleur »." },
        { t: "$trace[\"tiède\"] = \"chaleur\";", non: "La clé et la valeur ont échangé leurs places." },
        { t: "$trace[\"chaleur\"] = \"tiède\";", oui: true },
        { t: "$trace = [\"chaleur\" => \"tiède\"];", non: "La chaleur y est, mais tu viens de remplacer toute la fiche : la largeur et le sens ont disparu." }
      ],
      preuve: { lang: "php", sortie: "montée, tiède" },
      indices: [
        "La clé se met entre crochets, et entre guillemets.",
        "À gauche du signe égal, la clé. À droite, la valeur.",
        "On ajoute à la fiche, on ne la refait pas."
      ],
      reussite: "Une trace tiède, en pleine montagne, au mois de décembre. « C'est peut-être une luge, dit Tison. Une luge chauffée. »",
      trouve: "<code>$t[\"clé\"] = valeur</code> ajoute ou remplace."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Aldegonde attend sur le pas de la porte, un torchon dans les mains, sans oser avancer dans la neige. Tu lui lis la fiche, de loin, clé après clé.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$trace = [\"largeur\" => 90, \"sens\" => \"montée\"];", "$trace[\"largeur\"] = 110;", "foreach ($trace as $cle => $valeur) {", "    echo \"$cle : $valeur. \";", "}"],
      reponses: ["largeur : 110. sens : montée."],
      faux: [
        { t: "largeur : 90. sens : montée.", non: "La deuxième ligne a corrigé la largeur. Tison avait mesuré avec une cuillère tordue." },
        { t: "90 : largeur. montée : sens.", non: "La clé est à gauche de la flèche, la valeur à droite." },
        { t: "largeur : 90. sens : montée. largeur : 110.", non: "Une clé n'existe qu'une fois : la nouvelle valeur a pris la place de l'ancienne." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Combien de clés dans la fiche, à la fin ?",
        "Écrire sous une clé qui existe déjà, c'est la remplacer.",
        "Pour chaque clé : son nom, deux points, sa valeur, un point."
      ],
      reussite: "« Cent dix centimètres », répète l'ogresse. Elle regarde ses propres pieds. « Ce n'est pas moi », précise-t-elle, un peu vexée.",
      trouve: "<code>foreach ($t as $cle => $valeur)</code> donne les deux."
    },
    {
      type: "toucher", code: true,
      recit: "De retour au chaud, tu relis les bons : chaque client y indique sa profession. Il y a des métiers étonnants. Combien de fois chacun revient-il ?",
      demande: "Que mettre dans le trou pour compter chaque métier, même la première fois qu'on le voit ?",
      montre: ["$compte = [];", "foreach ($metiers as $m) {", "    $compte[$m] = @ + 1;", "}"],
      choix: [
        { t: "$compte[$m]", non: "La première fois, cette case n'existe pas encore : le fourneau proteste à chaque métier nouveau." },
        { t: "($compte[$m] ?? 0)", oui: true },
        { t: "0", non: "Tu repars de zéro à chaque bon. Tout le monde finit à 1." },
        { t: "count($compte)", non: "Ça, c'est le nombre de métiers différents, pas le nombre de fois." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "humin : 20\nfacteur de pianos : 2\npresque humin : 1", dans: ["$metiers = array_merge(array_fill(0, 20, \"humin\"), [\"facteur de pianos\", \"presque humin\", \"facteur de pianos\"]);", "@", "foreach ($compte as $m => $n) echo \"$m : $n\\n\";"] },
      indices: [
        "On ajoute 1 à ce qu'on avait déjà compté.",
        "Et quand on n'avait encore rien compté ? Il faut une valeur de secours.",
        "Les deux points d'interrogation de la leçon 5, et un zéro."
      ],
      reussite: "« Presque humin. » Vous relisez ce bon-là quatre fois. Tison finit par le retourner. Au dos, quelqu'un a barré : « Pardon, erreur. Humin. »",
      trouve: "<code>($compte[$cle] ?? 0) + 1</code> compte par clé."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le registre de l'auberge, maintenant : une liste de fiches, une par client. Aldegonde l'ouvre avec deux doigts, comme un œuf.",
      demande: "Qu'affiche ce programme ?",
      montre: ["$clients = [", "    [\"nom\" => \"Cannelle\", \"table\" => 1],", "    [\"nom\" => \"Persil\", \"table\" => 7],", "    [\"nom\" => \"Radis\", \"table\" => 9]", "];", "echo $clients[1][\"nom\"] . \", table \" . $clients[2][\"table\"];"],
      reponses: ["Persil, table 9"],
      faux: [
        { t: "Cannelle, table 7", non: "Les fiches se comptent à partir de 0 : la fiche 1 est la deuxième." },
        { t: "Persil, table 7", non: "Regarde bien : pour la table, on n'ouvre pas la même fiche." },
        { t: "Radis, table 9", non: "Pour le nom, c'est la fiche 1." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Le premier crochet choisit la fiche, le second la case de la fiche.",
        "Fiche 0 : Cannelle. Fiche 1 : Persil. Fiche 2 : Radis.",
        "Deux fiches différentes sont ouvertes sur la même ligne."
      ],
      reussite: "Cannelle, Persil, Radis. Tison lève la tête vers l'étagère à bocaux, fronce les sourcils, puis oublie ce qu'il allait dire.",
      trouve: "<code>$liste[1][\"nom\"]</code> : quelle fiche, puis quelle case."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste une colonne que personne n'a jamais lue : l'adresse. Si vingt-trois personnes rentrent chez elles chaque nuit, elles vont bien quelque part.",
      demande: "Parcours <code>$clients</code>, et pour chaque <code>$client</code>, envoie son <code>nom</code>, puis <code> : </code>, puis son <code>adresse</code>, puis <code> / </code>.",
      reponses: ["foreach ($clients as $client) {\n    echo $client[\"nom\"] . \" : \" . $client[\"adresse\"] . \" / \";\n}", "foreach ($clients as $client) {\n    echo \"{$client[\"nom\"]} : {$client[\"adresse\"]} / \";\n}", "foreach ($clients as $client) {\n    echo \"$client[nom] : $client[adresse] / \";\n}", "foreach ($clients as $client) echo $client[\"nom\"] . \" : \" . $client[\"adresse\"] . \" / \";", "foreach ($clients as $client) {\n    echo $client[\"nom\"], \" : \", $client[\"adresse\"], \" / \";\n}"],
      faux: [
        { t: "foreach ($clients as $client) {\n    echo $clients[\"nom\"] . \" : \" . $clients[\"adresse\"] . \" / \";\n}", non: "<code>$clients</code> est toute la liste. La fiche du tour, c'est <code>$client</code>, sans s." },
        { t: "foreach ($clients as $client) {\n    echo $client . \" / \";\n}", non: "Tu essaies d'afficher la fiche entière. Il faut dire quelle case : le nom, puis l'adresse." },
        { t: "foreach ($clients as $client) {\n    echo $client[\"nom\"] + \" : \" + $client[\"adresse\"] + \" / \";\n}", non: "Le plus additionne. Pour coller, c'est le point." },
        { t: "foreach ($clients as $client) {\n    echo $client[0] . \" : \" . $client[1] . \" / \";\n}", non: "Les cases de la fiche n'ont pas de numéro, elles ont un nom." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Cannelle : là-haut / Persil : là-haut / Radis : là-haut / Vinaigre : là-haut / Muscade : là-haut /", dans: ["$clients = array_map(fn($n) => [\"nom\" => $n, \"adresse\" => \"là-haut\"], [\"Cannelle\", \"Persil\", \"Radis\", \"Vinaigre\", \"Muscade\"]);", "@"] },
      indices: [
        "Une boucle sur la liste. À chaque tour, tu tiens une fiche.",
        "Dans la fiche, on demande une case par son nom, entre crochets.",
        "Quatre morceaux à coller avec des points : nom, deux points, adresse, barre."
      ],
      reussite: "Là-haut. Là-haut. Là-haut. Tu descends toute la colonne : vingt-trois noms, et vingt-trois fois la même adresse."
    }
  ],
  decorFin: "cuisine",
  fin: "« Ils habitent peut-être un grand immeuble, dit Aldegonde. — En haut d'une montagne où il n'y a rien ? » Elle referme le registre. « Ils marchent l'un derrière l'autre, dans les pas du premier. C'est prudent, dans la neige. » Tison ouvre la bouche. Elle y met une cuillère de soupe.",
  acquis: "Tu sais donner un nom à chaque case, compter par clé, et lire une liste de fiches.",
  suite: "Le soir du 9, la montagne gronde plus tôt que d'habitude. Et plus fort. Un bocal tombe, puis deux. Vingt-deux plats à sortir, toujours les mêmes gestes, recopiés vingt-deux fois. « Donnez-leur un nom, à vos gestes ! crie Tison. Et qu'on n'en parle plus ! »"
};
