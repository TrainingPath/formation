/* Leçon 18 — « Le Col-qui-Gronde », épisode 18 : SELECT, WHERE, ORDER BY, query, fetchAll, compter dans la base.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Trois mille six cents soirs",
  decor: "cellier",
  avant: "Le client qui mange pour trente est un dragon vert mousse. Il pose des chapeaux sur des chaises vides, et il se cache derrière une serviette.",
  debut: "Le registre des repas n'est pas un cahier : c'est une base, avec une ligne par soir, et une colonne pour tout. Treize couverts ce soir. Tison veut savoir trois choses, et vite. Depuis quand il vient. S'il est déjà arrivé en retard. Et surtout, pourquoi il commande de moins en moins.",
  but: "Interroge dix ans de repas, et trouve ce qui a changé le 1er décembre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Première question : y a-t-il un soir, un seul, où il n'est pas venu ? Dans la table <code>repas</code>, ce serait un soir à zéro soupe.",
      demande: "Quelle requête ne garde que les soirs sans aucune soupe ?",
      montre: ["$r = $pdo->query(\"@;\");", "echo count($r->fetchAll()) . \" soir sans lui\";"],
      choix: [
        { t: "SELECT soir FROM repas WHERE soupes = 0", oui: true },
        { t: "SELECT soir FROM repas ORDER BY soupes", non: "<code>ORDER BY</code> trie, il ne retire personne : tu comptes tous les soirs." },
        { t: "SELECT soupes = 0 FROM repas", non: "Tu demandes à chaque ligne « est-ce zéro ? », et tu reçois une réponse par soir. Il faut filtrer." },
        { t: "DELETE FROM repas WHERE soupes = 0", non: "On ne jette rien ! On regarde." }
      ],
      preuve: { lang: "php", sortie: "1 soir sans lui", dans: ["$pdo = new PDO(\"sqlite::memory:\"); $pdo->exec(\"CREATE TABLE repas (soir TEXT, soupes INT)\"); $pdo->exec(\"INSERT INTO repas VALUES ('a', 30), ('b', 0), ('c', 30)\");", "@"] },
      indices: [
        "On veut lire, donc <code>SELECT</code>.",
        "Pour ne garder que certaines lignes, il faut une condition.",
        "Le « si » du SQL s'appelle <code>WHERE</code>."
      ],
      reussite: "Sur un registre d'essai, elle trouve bien le soir vide. Sur le vrai : rien. Pas un. Ni la grippe, ni les tempêtes, ni les réveillons.",
      trouve: "<code>WHERE</code> filtre, <code>ORDER BY</code> trie."
    },
    {
      type: "ordonner", code: true,
      recit: "Deuxième question : que paie-t-il, soir après soir ? On envoie la requête, on ramasse toutes les lignes, et on les lit dans l'ordre.",
      demande: "Remets la lecture dans l'ordre.",
      morceaux: ["$stmt = $pdo->query(\"SELECT soir, pieces FROM repas ORDER BY soir\");", "$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", "foreach ($lignes as $l) {", "    echo $l[\"soir\"] . \" : \" . $l[\"pieces\"] . \" / \";", "}"],
      preuve: { lang: "php", sortie: "28 nov : 60 / 29 nov : 60 / 30 nov : 60 /", dans: ["$pdo = new PDO(\"sqlite::memory:\"); $pdo->exec(\"CREATE TABLE repas (soir TEXT, pieces INT)\"); $pdo->exec(\"INSERT INTO repas VALUES ('29 nov', 60), ('28 nov', 60), ('30 nov', 60)\");", "@"] },
      indices: [
        "D'abord la question, posée à <code>$pdo</code>.",
        "<code>fetchAll</code> rapporte toutes les lignes, sous forme de tableau.",
        "Ensuite seulement, on les parcourt."
      ],
      reussite: "Soixante pièces, tous les soirs. Soixante, soixante, soixante. « En or, gémit Tison. Pendant dix ans. Pour de la soupe. »",
      trouve: "<code>query</code>, puis <code>fetchAll</code> : une liste de fiches."
    },
    {
      type: "toucher",
      recit: "Combien de soirs en tout ? Tison propose de tout rapatrier en cuisine et de compter à la griffe. Trois mille et quelques fiches, sur la table, au milieu des oignons.",
      demande: "Quelle est la meilleure façon de les compter ?",
      choix: [
        { t: "<code>SELECT * FROM repas</code>, puis <code>count()</code> en PHP", non: "Ça marche, mais tu fais voyager des milliers de lignes pour n'en garder qu'un nombre." },
        { t: "<code>SELECT COUNT(*) FROM repas</code>", oui: true },
        { t: "<code>SELECT soir FROM repas</code>, puis une boucle avec <code>$n++</code>", non: "Tu refais à la main ce que la base sait faire en un éclair." },
        { t: "<code>SELECT * FROM repas LIMIT 1</code>", non: "Une seule ligne revient. Tu sauras qu'il est venu au moins une fois." }
      ],
      indices: [
        "Qui est le mieux placé pour compter : la base, ou la cuisine ?",
        "On ne rapatrie que le résultat.",
        "En SQL, compter se dit <code>COUNT</code>."
      ],
      reussite: "3 639. Un seul chiffre remonte du cellier. Trois mille six cent trente-neuf soirs, sans en manquer un. Tison s'assoit.",
      trouve: "Ce que la base sait faire, on le lui demande."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le vieux registre craque : une page refuse de s'ouvrir. Sans précaution, tout s'arrêterait là. Mais Aldegonde a entouré la question d'un filet.",
      demande: "La table <code>pourboires</code> n'existe pas. Qu'affiche ce programme ?",
      montre: ["try {", "    $pdo->query(\"SELECT * FROM pourboires\");", "    echo \"Ouvert\";", "} catch (PDOException $e) {", "    echo \"Page collée\";", "}", "echo \", on continue\";"],
      reponses: ["Page collée, on continue"],
      faux: [
        { t: "Ouvert, on continue", non: "La question échoue : la ligne juste après n'est jamais atteinte." },
        { t: "Page collée", non: "Le filet a rattrapé la chute. Le script, lui, poursuit son chemin." },
        { t: "OuvertPage collée, on continue", non: "Dès que ça rate, on saute dans le filet." }
      ],
      preuve: { lang: "php", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);", "@"] },
      indices: [
        "Une erreur dans <code>try</code> fait sauter directement dans <code>catch</code>.",
        "Ce qui suit la ligne fautive, dans le <code>try</code>, est perdu.",
        "Après le filet, le programme reprend."
      ],
      reussite: "Pas de table des pourboires. « Il en laisse, pourtant, dit Aldegonde. Des bouquets d'orties. » Elle a rougi jusqu'aux oreilles.",
      trouve: "<code>try</code> et <code>catch</code> : la base peut manquer, pas le site."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière question, celle qui compte. Quels sont les soirs où il a payé <strong>moins</strong> de soixante pièces ? Et dans quel ordre ?",
      demande: "Range dans <code>$lignes</code> toutes les lignes de <code>repas</code> où <code>pieces</code> est inférieur à 60, triées par <code>soir</code>, en tableaux associatifs.",
      reponses: ["$lignes = $pdo->query(\"SELECT * FROM repas WHERE pieces < 60 ORDER BY soir\")->fetchAll(PDO::FETCH_ASSOC);", "$stmt = $pdo->query(\"SELECT * FROM repas WHERE pieces < 60 ORDER BY soir\");\n$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", "$stmt = $pdo->query(\"SELECT * FROM repas WHERE pieces < 60 ORDER BY soir;\");\n$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", "$stmt = $pdo->query(\"SELECT soir, pieces FROM repas WHERE pieces < 60 ORDER BY soir\");\n$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", "$lignes = $pdo->query(\"SELECT soir, pieces FROM repas WHERE pieces < 60 ORDER BY soir\")->fetchAll(PDO::FETCH_ASSOC);"],
      faux: [
        { t: "$lignes = $pdo->query(\"SELECT * FROM repas WHERE pieces < 60 ORDER BY soir\");", non: "Tu tiens la réponse, encore emballée. Il reste à ramasser les lignes, avec <code>fetchAll</code>." },
        { t: "$stmt = $pdo->query(\"SELECT * FROM repas ORDER BY soir WHERE pieces < 60\");\n$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", non: "En SQL, on filtre d'abord, on trie ensuite. Dans cet ordre, la base refuse." },
        { t: "$stmt = $pdo->query(\"SELECT * FROM repas WHERE pieces < 60\");\n$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", non: "Les bonnes lignes, mais en vrac. Il manque le tri par soir." },
        { t: "$stmt = $pdo->query(SELECT * FROM repas WHERE pieces < 60 ORDER BY soir);\n$lignes = $stmt->fetchAll(PDO::FETCH_ASSOC);", non: "Pour PHP, une requête est un texte : il lui faut des guillemets." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "02 décembre : 58 pièces\n03 décembre : 56 pièces\n04 décembre : 54 pièces\n05 décembre : 52 pièces", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE repas (soir TEXT, pieces INT)\"); $pdo->exec(\"INSERT INTO repas VALUES ('04 décembre', 54), ('01 décembre', 60), ('02 décembre', 58), ('05 décembre', 52), ('03 décembre', 56)\");", "@", "for ($i = 0; $i < count($lignes); $i++) echo $lignes[$i][\"soir\"] . \" : \" . $lignes[$i][\"pieces\"] . \" pièces\\n\";"] },
      indices: [
        "Deux temps : interroger, puis ramasser.",
        "Dans la requête : les colonnes, la table, la condition, puis le tri.",
        "On ramasse avec <code>fetchAll(PDO::FETCH_ASSOC)</code>."
      ],
      reussite: "Pas une seule ligne en dix ans. Puis décembre arrive. Cinquante-huit, cinquante-six, cinquante-quatre. Deux de moins, chaque soir. Exactement deux."
    }
  ],
  fin: "« Il se lasse, dit Aldegonde. C'est ma soupe. Je mets trop de poivre, depuis quelque temps. » Elle essaie de sourire. « Il n'ose pas partir d'un coup, alors il s'en va doucement. C'est quelqu'un de très bien élevé. » Et elle remonte, en se tenant à la rampe.",
  acquis: "Tu sais poser une question à une base, et en rapporter la réponse.",
  suite: "Le lendemain, à midi, un bon tombe. À midi ! L'encre est violette. À la place du nom : une apostrophe, un mot anglais, encore des apostrophes. Le fourneau le lit. Et sous le rideau, page après page, tout le registre commence à sortir de la cuisine."
};
