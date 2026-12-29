/* Leçon 28 — « Le Col-qui-Gronde », épisode 28 : password_hash et password_verify, un jeton, hash_equals.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Col-qui-Gronde",
  titre: "Une lettre d'adieu",
  decor: "auberge3",
  avant: "« Combien êtes-vous ? — Une. — Un. » Ils se parlent enfin, avec un signe secret dans chaque message. Et ce midi, une lettre dit : je ne viendrai plus.",
  debut: "Aldegonde l'a lue debout, puis assise, puis elle est allée la relire dans le garde-manger. « Votre soupe m'a lassé. Foi d'humain, adieu. » L'encre est noire comme de la suie. L'écriture est énorme, tremblée. C'est bien imité. « C'est lui », dit-elle d'une voix sans voix. Tison renifle : « Moi, je vérifierais. »",
  but: "Découvre si c'est vraiment lui qui a écrit cette lettre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Hier, ils ont choisi un mot, rien qu'à eux. La cuisine ne l'a pas noté : elle n'a gardé que son empreinte. Même volée, elle ne dit rien.",
      demande: "Qu'affiche ce programme ? Deux lignes.",
      montre: ["$a = password_hash(\"ortie\", PASSWORD_DEFAULT);", "$b = password_hash(\"ortie\", PASSWORD_DEFAULT);", "var_dump($a === $b);", "var_dump(password_verify(\"ortie\", $a));"],
      reponses: ["bool(false)\nbool(true)"],
      faux: [
        { t: "bool(true)\nbool(true)", non: "Le même mot, deux fois, donne deux empreintes différentes : on y a mis un grain de sel au hasard." },
        { t: "bool(false)\nbool(false)", non: "Le bon mot est toujours reconnu, quel que soit le grain de sel." }
      ],
      preuve: { lang: "php" },
      indices: [
        "<code>password_hash</code> ajoute un peu de hasard à chaque fois.",
        "On ne compare donc jamais deux empreintes entre elles.",
        "<code>password_verify</code>, elle, sait retrouver le bon mot."
      ],
      reussite: "« Encore du sel », dit Aldegonde. C'est presque un sourire. L'empreinte est intacte, dans la boîte à biscuits.",
      trouve: "Deux empreintes du même mot sont différentes."
    },
    {
      type: "toucher", code: true,
      recit: "Au dos de la lettre, il y a bien un mot, écrit à la hâte. Quelqu'un savait qu'il en fallait un. Il a tenté sa chance.",
      demande: "Comment vérifier que le mot reçu est le bon ?",
      montre: ["if (@) { echo \"c'est le bon mot\"; }", "else { echo \"ce n'est pas le bon mot\"; }"],
      choix: [
        { t: "$recu === $empreinte", non: "Un mot n'est jamais égal à son empreinte. Même le vrai serait refusé." },
        { t: "password_hash($recu, PASSWORD_DEFAULT) === $empreinte", non: "Une nouvelle empreinte, un nouveau grain de sel : elle ne sera jamais pareille." },
        { t: "password_verify($empreinte, $recu)", non: "À l'envers. D'abord le mot en clair, ensuite l'empreinte." },
        { t: "password_verify($recu, $empreinte)", oui: true }
      ],
      preuve: { lang: "php", affiche: true, sortie: "Le mot d'hier : c'est le bon mot\nLe mot de la lettre : ce n'est pas le bon mot", dans: ["$empreinte = password_hash(\"ortie\", PASSWORD_DEFAULT); foreach ([\"Le mot d'hier\" => \"ortie\", \"Le mot de la lettre\" => \"soupe\"] as $quoi => $recu) { echo \"$quoi : \";", "@", "echo \"\\n\"; }"] },
      indices: [
        "Il existe une fonction faite pour cela, et une seule.",
        "Elle reçoit deux choses.",
        "D'abord ce qu'on vient de recevoir, en clair."
      ],
      reussite: "Ce n'est pas le bon mot. « Il l'a peut-être oublié », murmure l'ogresse. Elle veut y croire, à l'oubli. Elle a peur du reste.",
      trouve: "<code>password_verify(mot, empreinte)</code>."
    },
    {
      type: "toucher",
      recit: "On frappe à la vitre : un garçon de courses attend la réponse. Quelqu'un, en bas, aimerait savoir ce qui n'allait pas dans la lettre.",
      demande: "Que lui fais-tu dire ?",
      choix: [
        { t: "« Le nom est bon, c'est le mot qui est faux. »", non: "Tu viens de lui apprendre qu'il a déjà la moitié. Il reviendra avec un autre mot." },
        { t: "« Le mot commence par un o. »", non: "Et pourquoi pas lui donner la clé du cellier ?" },
        { t: "« Lettre refusée. »", oui: true },
        { t: "« Nous n'avons aucun client de ce nom. »", non: "Tu lui apprends autre chose, et c'est faux. Moins on en dit, mieux on se porte." }
      ],
      indices: [
        "Chaque détail aide celui qui essaie de tricher.",
        "Un refus ne doit pas expliquer ce qui était juste.",
        "La plus courte est la meilleure."
      ],
      reussite: "« Lettre refusée. » Le garçon redescend. Deux minutes plus tard, très loin, quelqu'un casse un biscuit sec avec colère.",
      trouve: "Un refus reste vague, exprès."
    },
    {
      type: "toucher", code: true,
      recit: "Un mot se devine. Pour les prochains messages, il faut un signe que personne ne puisse inventer, tout neuf à chaque fois.",
      demande: "Comment fabriquer ce jeton ?",
      montre: ["$jeton = @;"],
      choix: [
        { t: "bin2hex(random_bytes(16))", oui: true },
        { t: "\"ortie\" . date(\"Y\")", non: "Un mot et une année. Un inspecteur patient mettra dix minutes." },
        { t: "strrev(\"eitro\")", non: "Écrire à l'envers amuse surtout ceux qui savent lire à l'envers." },
        { t: "str_repeat(\"7\", 32)", non: "C'est long, mais ce n'est pas du hasard. Le deuxième jeton est le même que le premier." }
      ],
      preuve: { lang: "php", sortie: "32 signes, jamais les mêmes", dans: ["$t = []; for ($i = 0; $i < 2; $i++) {", "@", "$t[] = $jeton; }", "echo strlen($t[0]) . \" signes, \" . ($t[0] === $t[1] ? \"toujours les mêmes\" : \"jamais les mêmes\");"] },
      indices: [
        "Il faut du vrai hasard.",
        "Des octets au hasard, puis une écriture lisible.",
        "Une fonction dont le nom contient <em>random</em>."
      ],
      reussite: "Trente-deux signes, tirés au sort. Vous en glissez un sous le rideau, dans un pain. Une griffe énorme le prend, avec une délicatesse d'horloger.",
      trouve: "<code>bin2hex(random_bytes(16))</code> : un jeton imprévisible."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le guichet doit désormais regarder chaque lettre avant de l'ouvrir. Si le signe n'est pas le bon, on ne lit pas. On n'écoute pas. On s'arrête.",
      demande: "Si <code>$attendu</code> et <code>$recu</code> ne sont pas égaux selon <code>hash_equals</code>, arrête tout avec le message <code>Lettre refusée</code>.",
      montre: ["$attendu = $_SESSION[\"jeton\"] ?? \"\";", "$recu = $_POST[\"jeton\"] ?? \"\";", "@", "echo \"C'est bien lui\";"],
      reponses: ["if (!hash_equals($attendu, $recu)) {\n    die(\"Lettre refusée\");\n}", "if (!hash_equals($attendu, $recu)) {\n    exit(\"Lettre refusée\");\n}", "if (hash_equals($attendu, $recu) === false) {\n    die(\"Lettre refusée\");\n}", "if (!hash_equals($attendu, $recu)) {\n    echo \"Lettre refusée\";\n    exit;\n}", "if (!hash_equals($attendu, $recu)) die(\"Lettre refusée\");"],
      faux: [
        { t: "if (hash_equals($attendu, $recu)) {\n    die(\"Lettre refusée\");\n}", non: "Tu refuses le vrai, et tu fais entrer le faux. Il manque un petit signe." },
        { t: "if (!hash_equals($attendu, $recu)) {\n    echo \"Lettre refusée\";\n}", non: "Tu refuses la lettre, et juste après, tu l'ouvres : le script continue." },
        { t: "if ($attendu !== $recu) {\n    die(\"Lettre refusée\");\n}", marche: true, non: "Ça marche, mais cette comparaison s'arrête au premier signe faux : en la chronométrant, on peut deviner le jeton. D'où <code>hash_equals</code>." },
        { t: "if (!password_verify($recu, $attendu)) {\n    die(\"Lettre refusée\");\n}", non: "Ici, <code>$attendu</code> n'est pas une empreinte, c'est le jeton lui-même. On compare deux textes." }
      ],
      preuve: { lang: "php", affiche: true, sortie: "C'est bien lui\nLettre refusée\nLettre refusée", requetes: ["POST jeton=7f3a91c2", "POST jeton=", "POST jeton=foi-d-humain"], dans: ["session_start(); $_SESSION[\"jeton\"] = \"7f3a91c2\";", "@"] },
      indices: [
        "Une condition, et dans le bloc, de quoi tout arrêter.",
        "<code>hash_equals</code> dit vrai quand c'est pareil. On veut le contraire.",
        "<code>die</code> affiche un message et arrête le script."
      ],
      reussite: "Refusée. La lettre n'est pas de lui. Tison la reprend et pose la griffe sur un mot. « Humain, lit-il. Avec un a. Sans une seule faute. »"
    }
  ],
  decorFin: "cuisine",
  fin: "« Lui, il ne sait pas l'écrire », dit Aldegonde. Elle rit, elle pleure, elle se cogne à une poutre. À 18 h 59, trois bons tombent, tous les trois en même temps. Il est là. Trois soupes. « S'il m'en a écrit une… » commence-t-elle. Elle ne finit pas sa phrase.",
  acquis: "Tu sais garder un secret sans le stocker, et reconnaître un message forgé.",
  suite: "Le 29 au matin, Miette remonte la trace dans la neige. À mi-pente, la trace s'arrête net. Quelqu'un est resté là longtemps, sans bouger. Par terre, une enveloppe ouverte. « Vous mangez trop. Ne revenez pas. » C'est signé : toute la cuisine."
};
