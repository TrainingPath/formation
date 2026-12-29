/* Leçon 19 — « Le Col-qui-Gronde », épisode 19 : l'injection SQL, prepare et execute, les marqueurs, rowCount.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "L'apostrophe",
  decor: "cuisine",
  avant: "Pas un soir manqué en dix ans, et depuis décembre, deux pièces de moins chaque soir. À midi, un bon violet est tombé, et le registre se vide.",
  debut: "Les pages filent sous le rideau, l'une derrière l'autre : les soirs, les soupes, les pièces. Tison en attrape une, elle lui coule entre les griffes. « Qui a demandé ça ? — Personne ! crie Aldegonde. On a juste cherché le nom du client, comme d'habitude ! » Sur le bon, le nom tient en une ligne : <code>' OR '1'='1</code>.",
  but: "Comprends ce que ce nom fait au registre, et referme la porte pour toujours.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'habitude, la cuisine colle le nom au milieu de la requête, avec des points. Tu refais la recette au ralenti, avec le nom violet, sans la lancer.",
      demande: "Quel texte la cuisine envoie-t-elle à la base ?",
      montre: ["$nom = \"' OR '1'='1\";", "echo \"WHERE nom = '\" . $nom . \"'\";"],
      reponses: ["WHERE nom = '' OR '1'='1'"],
      faux: [
        { t: "WHERE nom = ' OR '1'='1", non: "Il y a déjà une apostrophe avant le nom, et une autre après. Colle vraiment les trois morceaux." },
        { t: "WHERE nom = '$nom'", non: "La variable est hors des guillemets : c'est sa valeur qui est collée." },
        { t: "WHERE nom = ' OR '1'='1'", non: "Presque. Au début, deux apostrophes se suivent : celle de la recette, et celle du nom." }
      ],
      preuve: { lang: "php" },
      indices: [
        "Trois morceaux, collés sans rien entre eux.",
        "Le premier finit par une apostrophe. Le nom commence par une apostrophe.",
        "Le dernier morceau n'est qu'une apostrophe."
      ],
      reussite: "« Nom vide, <em>ou bien</em> un égale un », lit Tison. Un égale toujours un. Alors la base dit oui à tout le monde, et donne tout.",
      trouve: "Coller une saisie dans du SQL, c'est la laisser écrire du SQL."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut couper le passage. La base doit recevoir la question d'un côté, le nom de l'autre. Ainsi, le nom ne sera plus jamais qu'un nom.",
      demande: "Quelle préparation laisse un trou pour le nom, au lieu de le coller ?",
      montre: ["$stmt = $pdo->prepare(@);", "$stmt->execute([\":nom\" => $nom]);", "echo count($stmt->fetchAll()) . \" page(s)\";"],
      choix: [
        { t: "\"SELECT * FROM repas WHERE nom = '$nom'\"", non: "Tu prépares… avec le nom déjà collé dedans. La porte est grande ouverte." },
        { t: "\"SELECT * FROM repas WHERE nom = ':nom'\"", non: "Entre apostrophes, <code>:nom</code> n'est plus un trou, c'est un texte. On cherche quelqu'un qui s'appelle vraiment « :nom »." },
        { t: "\"SELECT * FROM repas WHERE nom = :nom\"", oui: true },
        { t: "\"SELECT * FROM repas\"", non: "Sans condition, tout le registre part. C'est justement ce qu'on voulait éviter." }
      ],
      preuve: { lang: "php", sortie: "0 page(s)", dans: ["$nom = \"' OR '1'='1\"; $pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE repas (nom TEXT)\"); $pdo->exec(\"INSERT INTO repas VALUES ('Persil'), ('Radis')\");", "@"] },
      indices: [
        "Le trou porte un nom, avec deux points devant.",
        "Pas d'apostrophes autour : ce n'est pas un texte, c'est une place.",
        "Et pas de dollar : la valeur arrivera plus tard."
      ],
      reussite: "Zéro page. La base a cherché un client nommé <code>' OR '1'='1</code>. Elle n'en a pas trouvé. Les feuilles s'arrêtent net, comme des oiseaux.",
      trouve: "<code>:nom</code>, sans apostrophes : un marqueur."
    },
    {
      type: "ordonner", code: true,
      recit: "Le registre est en désordre. Il faut réinscrire les pages mouillées, une par une, proprement. Cette fois, chaque valeur passera par un marqueur.",
      demande: "Remets l'inscription dans l'ordre.",
      morceaux: ["$stmt = $pdo->prepare(", "    \"INSERT INTO repas (nom, soupes) VALUES (:nom, :soupes)\"", ");", "$stmt->execute([\":nom\" => \"Persil\", \":soupes\" => 1]);", "echo \"page \" . $pdo->lastInsertId();"],
      preuve: { lang: "php", sortie: "page 3", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE repas (id INTEGER PRIMARY KEY, nom TEXT, soupes INT)\"); $pdo->exec(\"INSERT INTO repas (nom, soupes) VALUES ('Cannelle', 1), ('Radis', 1)\");", "@"] },
      indices: [
        "On prépare d'abord, on exécute ensuite.",
        "La requête, avec ses deux trous, est entre les parenthèses de <code>prepare</code>.",
        "Le numéro de la page n'existe qu'une fois la ligne créée."
      ],
      reussite: "Page après page, le registre se recoud. Aldegonde souffle sur l'encre pour la sécher. Elle renverse trois chaises.",
      trouve: "<code>prepare</code>, puis <code>execute</code> avec les valeurs à part."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une page a filé pour de bon : le 13 décembre. Tison essaie de la corriger à distance. Il veut savoir si quelque chose a changé, ou s'il parle dans le vide.",
      demande: "Il y a une page 12, mais plus de page 13. Qu'affiche ce programme ?",
      montre: ["$stmt = $pdo->prepare(\"UPDATE repas SET soupes = :s WHERE id = :id\");", "$stmt->execute([\":s\" => 19, \":id\" => 12]);", "echo $stmt->rowCount();", "$stmt->execute([\":s\" => 18, \":id\" => 13]);", "echo $stmt->rowCount();"],
      reponses: ["10"],
      faux: [
        { t: "11", non: "La page 13 a disparu : la deuxième fois, personne ne correspond." },
        { t: "1\n0", non: "Les bons chiffres, mais <code>echo</code> ne va pas à la ligne tout seul." },
        { t: "1918", non: "<code>rowCount</code> ne donne pas les soupes, mais le nombre de lignes touchées." }
      ],
      preuve: { lang: "php", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE repas (id INTEGER PRIMARY KEY, soupes INT)\"); $pdo->exec(\"INSERT INTO repas VALUES (12, 30)\");", "@"] },
      indices: [
        "<code>rowCount</code> compte les lignes que l'ordre a touchées.",
        "Une ligne pour la page 12. Et pour la page 13 ?",
        "Les deux chiffres sont collés l'un à l'autre."
      ],
      reussite: "Un, puis zéro. La page du 13 est de l'autre côté, dans une poche qui sent le biscuit sec.",
      trouve: "<code>rowCount()</code> : combien de lignes ont changé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à changer la recette fautive, celle qui cherche un client par son nom. Que l'inspecteur écrive ce qu'il veut dans la case : ce ne sera plus qu'un drôle de nom.",
      demande: "Prépare dans <code>$stmt</code> la requête <code>SELECT plat FROM bons WHERE nom = …</code> avec le marqueur <code>:nom</code>, puis exécute-la avec <code>$nom</code>.",
      reponses: ["$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = :nom\");\n$stmt->execute([\":nom\" => $nom]);", "$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = :nom;\");\n$stmt->execute([\":nom\" => $nom]);", "$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = :nom\");\n$stmt->execute([\"nom\" => $nom]);", "$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = ?\");\n$stmt->execute([$nom]);"],
      faux: [
        { t: "$stmt = $pdo->query(\"SELECT plat FROM bons WHERE nom = '$nom'\");", non: "C'est la recette d'hier. Regarde par terre ce qu'elle a donné." },
        { t: "$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = '$nom'\");\n$stmt->execute();", non: "Le mot <code>prepare</code> ne protège de rien si le nom est déjà collé dans la requête." },
        { t: "$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = :nom\");", non: "La question est prête, mais personne ne l'a posée. Il manque <code>execute</code>, avec la valeur." },
        { t: "$stmt = $pdo->prepare(\"SELECT plat FROM bons WHERE nom = :nom\");\n$stmt->execute($nom);", non: "<code>execute</code> veut un tableau : chaque marqueur, et sa valeur." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Persil : 1 réponse\n' OR '1'='1 : 0 réponse", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE bons (nom TEXT, plat TEXT)\"); $pdo->exec(\"INSERT INTO bons VALUES ('Persil', 'soupe'), ('Radis', 'soupe')\");", "foreach ([\"Persil\", \"' OR '1'='1\"] as $nom) {", "@", "echo \"$nom : \" . count($stmt->fetchAll()) . \" réponse\\n\"; }"] },
      indices: [
        "Deux instructions : on prépare, on exécute.",
        "Dans la requête, <code>:nom</code> prend la place du nom, sans apostrophes.",
        "<code>execute</code> reçoit un tableau : <code>\":nom\" => $nom</code>."
      ],
      reussite: "Persil : une réponse. Le bon violet : aucune. « Désolée, monsieur, dit Aldegonde au bout de papier. Nous n'avons personne de ce nom-là. »"
    }
  ],
  fin: "Le registre est recousu, sauf une page. Le soir même, elle revient, pliée au carré. Au dos, à l'encre violette : « Table des clients : une ligne. Une seule. Merci pour ce renseignement. À minuit, le 31. R. » Tison pose la patte sur le papier, comme pour l'empêcher de parler.",
  acquis: "Tu sais interroger une base sans jamais lui laisser croire ce que dit un inconnu.",
  suite: "Rogaton n'attend pas le 31. Le lendemain, il envoie un papier très officiel, avec un tampon : un Bon. « Un bon, c'est un bon », dit le fourneau. Et il commence à préparer ce qui est écrit dessus. Sur le papier, il est écrit : fermeture."
};
