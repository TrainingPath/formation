/* Leçon 30 — « Le Col-qui-Gronde », épisode 30 : le livre d'or : valider, insérer, rediriger, lire du plus récent au plus ancien, échapper.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Dix ans de merci",
  decor: "auberge3",
  avant: "Il est revenu, malgré la fausse lettre. Mais c'est le 30, et il vient de poser ses deux dernières pièces d'or. Il voudrait voir le livre d'or.",
  debut: "Dix ans de merci. « Exquis. » « Un délice, foi d'humin. » « On en reparlera au bureau, car j'ai un bureau. » Trente signatures, une seule suie. Aldegonde connaît chaque page par cœur. « Il est en miettes, dit-elle. On ne va pas lui donner ça. » Le fourneau peut en faire un neuf. Il a jusqu'au dessert.",
  but: "Fabrique un livre d'or digne de son dernier client.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On ne laisse pas entrer n'importe quoi dans un livre d'or. Un nom vide, non. Un nom de trois pages, non plus. Le reste, tout le reste, oui.",
      demande: "Quel test repère un nom refusé ?",
      montre: ["if (@) { echo \"nom refusé\"; } else { echo \"bienvenue\"; }"],
      choix: [
        { t: "$auteur === \"\" && strlen($auteur) > 50", non: "Vide <em>et</em> trop long à la fois ? Personne n'y arrive. Tout le monde passe." },
        { t: "$auteur !== \"\" || strlen($auteur) > 50", non: "Tu refuses tous ceux qui ont un nom." },
        { t: "$auteur === \"\" || strlen($auteur) > 50", oui: true },
        { t: "strlen($auteur) > 50", non: "Et le nom vide ? Il signe d'un blanc, et on ne sait pas qui remercier." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "vide : nom refusé\nCannelle : bienvenue\ntrois pages : nom refusé", dans: ["foreach ([\"vide\" => \"\", \"Cannelle\" => \"Cannelle\", \"trois pages\" => str_repeat(\"a\", 900)] as $quoi => $auteur) { echo \"$quoi : \";", "@", "echo \"\\n\"; }"] },
      indices: [
        "Deux raisons de refuser. Une seule suffit.",
        "C'est donc un OU.",
        "La première : le nom est vide."
      ],
      reussite: "Le livre neuf a une couverture verte. Tison a trouvé la couleur tout seul. Il fait semblant que c'était au hasard.",
      trouve: "On valide avant d'enregistrer : vide, <code>||</code> trop long."
    },
    {
      type: "toucher", code: true,
      recit: "Premier essai : Tison signe, puis recharge la page pour s'admirer. Sa signature apparaît deux fois. Puis trois. Il trouve ça très bien. Pas Aldegonde.",
      demande: "Que faire juste après l'enregistrement, pour que recharger la page ne signe pas une deuxième fois ?",
      montre: ["if ($_SERVER[\"REQUEST_METHOD\"] === \"POST\") {", "    enregistrer($_POST[\"auteur\"]);", "    @", "}", "echo \"Signatures : \" . combien();"],
      choix: [
        { t: "echo \"Merci !\";", non: "La page affichée est encore celle de l'envoi. Un rechargement renvoie tout, et signe à nouveau." },
        { t: "header(\"Location: livre.php\");", non: "Il manque la seconde moitié du duo : le script continue, et affiche la page derrière la redirection." },
        { t: "header(\"Location: livre.php\"); exit;", oui: true },
        { t: "exit;", non: "La signature est prise, et le visiteur reste devant une page blanche." }
      ],
      preuve: { lang: "php", sortie: "→ livre.php\nSignatures : 1\nSignatures : 1", requetes: ["POST auteur=Tison", "GET", "GET"], dans: ["function base() { $p = new PDO(\"sqlite:livre.db\"); $p->exec(\"CREATE TABLE IF NOT EXISTS messages (auteur TEXT)\"); return $p; }", "function enregistrer($a) { $s = base()->prepare(\"INSERT INTO messages VALUES (?)\"); $s->execute([$a]); }", "function combien() { return count(base()->query(\"SELECT * FROM messages\")->fetchAll()); }", "@"] },
      indices: [
        "Après l'envoi, on emmène le visiteur sur une page de lecture.",
        "C'est une redirection.",
        "Et derrière une redirection, il faut toujours s'arrêter."
      ],
      reussite: "Envoyer, rediriger, lire. Tison peut recharger tant qu'il veut : une seule signature. Il est déçu, mais propre.",
      trouve: "Envoyer, rediriger, lire : <code>header</code>, puis <code>exit</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il a laissé un mot au crayon sur la nappe, un jour, pour s'entraîner. On s'en sert d'essai. Il y a une esperluette, et le bouclier la voit.",
      demande: "Qu'est-ce qui part vers le navigateur ?",
      montre: ["<?php $contenu = \"Soupe & tarte\"; ?>", "<p><?= htmlspecialchars($contenu) ?></p>"],
      reponses: ["<p>Soupe &amp; tarte</p>"],
      faux: [
        { t: "<p>Soupe & tarte</p>", non: "C'est ce qu'on <em>verra</em>. Ce qui part, c'est la version protégée." },
        { t: "&lt;p&gt;Soupe &amp; tarte&lt;/p&gt;", non: "Les balises <code>&lt;p></code> sont hors du PHP : personne ne les touche." },
        { t: "Soupe &amp; tarte", non: "Il manque le paragraphe autour : c'est du HTML, il passe tel quel." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>&lt;?= … ?></code>, c'est <code>echo</code> en plus court.",
        "Le bouclier remplace l'esperluette par son code.",
        "Ce code commence par une esperluette, justement : <code>&amp;amp;</code>"
      ],
      reussite: "« Soupe &amp; tarte », lit Miette sur la page. C'est tout lui. Il reste un quart de soupe dans son assiette. Il mange de plus en plus lentement.",
      trouve: "<code>&lt;?= ?></code> affiche ; <code>htmlspecialchars</code> protège."
    },
    {
      type: "ordonner", code: true,
      recit: "Maintenant, les pages. Le plus récent en haut, pour qu'il voie le sien tout de suite. Et chaque mot passe par le bouclier, même les siens.",
      demande: "Remets l'affichage dans l'ordre : le nom, puis le message.",
      morceaux: ["<?php $m = $pdo->query(\"SELECT * FROM messages ORDER BY date_pub DESC\")->fetchAll(); ?>", "<?php foreach ($m as $l): ?>", "    <strong><?= htmlspecialchars($l[\"auteur\"]) ?></strong>", "    <p><?= htmlspecialchars($l[\"contenu\"]) ?></p>", "<?php endforeach; ?>"],
      preuve: { lang: "php", sortie: "    <strong>Persil</strong>\n    <p>Exquis.</p>\n    <strong>Cannelle</strong>\n    <p>Un délice.</p>", dans: ["<?php $pdo = new PDO(\"sqlite::memory:\"); $pdo->exec(\"CREATE TABLE messages (auteur TEXT, contenu TEXT, date_pub TEXT)\"); $pdo->exec(\"INSERT INTO messages VALUES ('Cannelle', 'Un délice.', '2016-12-31'), ('Persil', 'Exquis.', '2026-12-29')\"); ?>", "@"] },
      indices: [
        "On interroge la base avant de parcourir.",
        "Dans la boucle : le nom d'abord, le message ensuite.",
        "<code>endforeach</code> ferme tout."
      ],
      reussite: "Le livre est prêt. Aldegonde le pose sur le passe-plat, ouvert à la première page, avec une plume. Le rideau se soulève à peine. Le livre disparaît.",
      trouve: "<code>ORDER BY … DESC</code> : le plus récent d'abord."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La plume gratte. Longtemps. Puis elle s'arrête, et recommence. Il ne signe pas Cannelle. Ni Persil. Il ne reste qu'à recueillir ce qu'il a écrit, sans en perdre une lettre.",
      demande: "Prépare dans <code>$stmt</code> l'<code>INSERT</code> dans <code>messages (auteur, contenu)</code> avec les marqueurs <code>:a</code> et <code>:c</code>, puis exécute-le avec <code>$auteur</code> et <code>$contenu</code>.",
      reponses: ["$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (:a, :c)\");\n$stmt->execute([\":a\" => $auteur, \":c\" => $contenu]);", "$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (:a, :c);\");\n$stmt->execute([\":a\" => $auteur, \":c\" => $contenu]);", "$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (:a, :c)\");\n$stmt->execute([\"a\" => $auteur, \"c\" => $contenu]);", "$stmt = $pdo->prepare(\n    \"INSERT INTO messages (auteur, contenu) VALUES (:a, :c)\"\n);\n$stmt->execute([\":a\" => $auteur, \":c\" => $contenu]);", "$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (?, ?)\");\n$stmt->execute([$auteur, $contenu]);"],
      faux: [
        { t: "$stmt = $pdo->query(\"INSERT INTO messages (auteur, contenu) VALUES ('$auteur', '$contenu')\");", non: "Il y a une apostrophe dans son message. Elle casse la requête, et tout ce qu'il a écrit est perdu." },
        { t: "$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (:a, :c)\");", non: "La page est prête, et rien n'est écrit dessus. Il manque <code>execute</code>." },
        { t: "$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (:a, :c)\");\n$stmt->execute([\":a\" => $contenu, \":c\" => $auteur]);", non: "Tu as mis son nom à la place de son message. Il va se demander s'il s'est trompé." },
        { t: "$stmt = $pdo->prepare(\"INSERT INTO messages (auteur, contenu) VALUES (':a', ':c')\");\n$stmt->execute([\":a\" => $auteur, \":c\" => $contenu]);", non: "Entre apostrophes, ce ne sont plus des marqueurs : on va lire « :a » et « :c »." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Je ne suis pas un humin. Je crois que vous l'aviez deviné.\nMerci pour la soupe.\nBorborygme", dans: ["$pdo = new PDO(\"sqlite::memory:\", null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]); $pdo->exec(\"CREATE TABLE messages (auteur TEXT, contenu TEXT)\"); $auteur = \"Borborygme\"; $contenu = \"Je ne suis pas un humin. Je crois que vous l'aviez deviné.\\nMerci pour la soupe.\";", "@", "$l = $pdo->query(\"SELECT * FROM messages\")->fetchAll(); echo $l[0][\"contenu\"] . \"\\n\" . $l[0][\"auteur\"];"] },
      indices: [
        "Deux instructions : préparer, exécuter.",
        "Dans la requête : la table, ses deux colonnes, puis <code>VALUES</code> et les deux marqueurs.",
        "Dans <code>execute</code> : chaque marqueur, une flèche, sa variable."
      ],
      reussite: "L'encre sèche. Pour la première fois en dix ans, il a signé de son nom."
    }
  ],
  decorFin: "cuisine",
  fin: "« Borborygme », lit Aldegonde. Tison pouffe. Elle lui pose une casserole sur la tête. « C'est un très vieux nom, dit la grosse voix, derrière le rideau. Personne n'a jamais su me dire ce qu'il signifiait. — Moi non plus », répond-elle. C'est le dernier mensonge qu'elle lui fera.",
  acquis: "Tu sais construire une petite application entière, de la saisie à l'affichage.",
  suite: "Il repose sa cuillère. « Demain », commence-t-il. Il cherche. « Demain, je ne… » Il ne finit pas. On l'entend ramasser son chapeau, le dernier. Puis la grande porte. Puis la neige, longtemps. Dans la soucoupe, les deux pièces sont déjà presque froides."
};
