/* Leçon 2 — « Chut, elle dort », épisode 2 : l'adresse du serveur d'essai, migrate pour vérifier la base, une route et sa fonction fléchée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Un tout petit coup",
  decor: "chut-coq",
  decorFin: "chut-perrons",
  avant: "À Chut, personne ne fait de bruit : <em>elle</em> dort, sous la colline, depuis trois cents ans. Le 21, le roi arrive avec trois cents trompettes.",
  debut: "Vendredi. À six heures, le coq lève une pancarte : <strong>COCORICO</strong>. La ville se réveille. On a donné des pantoufles à Tison, une par patte. Au-dessus de la porte, une vieille plaque, mangée par le lierre : QUI L'ÉVEILLE N'EN VERRA PAS LA FIN. « La fin de <em>quoi</em> ? » demande-t-il. On change de sujet.",
  but: "Ouvrir le comptoir, et frapper un tout petit coup, pour voir.",
  etapes: [
    {
      type: "toucher",
      recit: "Tic a déballé Laravel dans un dossier tout neuf. <code>php artisan serve</code>, et la boutique ouvre, rien que pour toi. Mais à Chut, on ne se trompe pas de porte : ça dérange les voisins.",
      demande: "À quelle adresse l'essaies-tu, dans ton navigateur ?",
      choix: [
        { t: "<code>http://localhost:3306</code>", non: "Ça, c'est la porte de MySQL, à la cave. Il ne reçoit pas les navigateurs." },
        { t: "<code>http://localhost:8000</code>", oui: true },
        { t: "<code>https://comptoir.chut</code>", non: "Pas encore. Pour l'instant, la boutique n'existe que sur cet ordinateur." }
      ],
      indices: [
        "<code>localhost</code>, c'est cet ordinateur-ci.",
        "Chaque programme écoute à sa porte. Elle a un numéro.",
        "Celle du serveur d'essai est un nombre tout rond."
      ],
      reussite: "La porte 8000 tourne sur ses gonds beurrés. À Chut, c'est un métier : beurreur de gonds. Une page toute blanche te souhaite la bienvenue, sans insister.",
      trouve: "<code>php artisan serve</code> : le serveur d'essai, sur <code>localhost:8000</code>."
    },
    {
      type: "toucher", code: true,
      recit: "À la cave, MySQL attend. Dans le <code>.env</code>, tu as recopié son adresse, son port, son nom. Sans te tromper ? Mieux vaut le savoir ce matin que le jour des trompettes.",
      demande: "Quelle commande échoue tout de suite, si la cave ne répond pas ?",
      montre: ["# dans le dossier du comptoir", "@"],
      choix: [
        { t: "php artisan serve", non: "Il ouvre la boutique sans jamais descendre à la cave. Tout va bien, jusqu'au premier client." },
        { t: "php artisan route:list", non: "Il lit la liste des adresses, à mi-voix. La cave, il n'y pense même pas." },
        { t: "php artisan migrate", oui: true }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel comptoir; cd comptoir", "sed -i 's/DB_CONNECTION=sqlite/DB_CONNECTION=mysql\\nDB_HOST=127.0.0.1\\nDB_PORT=1\\nDB_DATABASE=comptoir/' .env", "if {", "@", "} > /dev/null 2>&1; then echo \"pas une plainte\"; else echo \"la cave ne répond pas\"; fi"], sortie: "la cave ne répond pas" },
      indices: [
        "Il faut une commande qui a <em>besoin</em> de la base.",
        "Elle construit les tables, une par une.",
        "Son nom ressemble à celui des oiseaux qui changent de pays."
      ],
      reussite: "Les tables montent, une à une. En bas, quelqu'un a donc bien répondu. Maître Molleton approuve, d'un petit mouvement du menton. À Chut, c'est une ovation.",
      trouve: "<code>php artisan migrate</code> parle à la base : il échoue tout de suite si elle est injoignable."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On frappe un tout petit coup, pour voir si quelqu'un est là. C'est la coutume : une adresse minuscule, qui ne sait faire qu'une chose, répondre.",
      demande: "On visite /ping. Que lit-on ?",
      montre: ["// routes/web.php", "Route::get('/pong', fn () => 'ping');", "Route::get('/ping', fn () => 'pong');"],
      reponses: ["pong"],
      faux: [
        { t: "ping", non: "Ça, c'est ce que répond l'autre adresse, <code>/pong</code>. Regarde bien qui dit quoi." },
        { t: "/pong", non: "Avec une barre, c'est une adresse. On cherche ce qui est <em>répondu</em>." },
        { t: "ping pong", non: "Une seule adresse, une seule réponse. Personne ne joue." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /ping');"] },
      indices: [
        "Cherche la ligne dont l'<em>adresse</em> est <code>/ping</code>.",
        "La flèche <code>=></code> montre ce qu'elle rend.",
        "C'est l'autre mot."
      ],
      reussite: "« <em>pong</em> », écrit Tic sur son ardoise. « … <em>pong</em> », fait quelqu'un, tout en bas. Vous vous regardez. « L'écho », dit Maître Molleton. En trois cents ans, il n'y avait jamais eu d'écho.",
      trouve: "<code>fn () => 'pong'</code> : une fonction fléchée. Elle rend ce qui suit la flèche."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tous les soirs, à neuf heures, la ville dit la même phrase à la colline. Personne n'a jamais répondu, bien sûr. Maître Molleton aimerait qu'elle soit écrite quelque part, au comptoir. À sa propre adresse.",
      demande: "À l'adresse /bonsoir, réponds « Bonne nuit, Madame. »",
      montre: ["// routes/web.php", "@"],
      reponses: ["Route::get('/bonsoir', fn () => 'Bonne nuit, Madame.');", "Route::get('bonsoir', fn () => 'Bonne nuit, Madame.');", "Route::get('/bonsoir', function () { return 'Bonne nuit, Madame.'; });", "Route::get('/bonsoir', function () {\n    return 'Bonne nuit, Madame.';\n});"],
      faux: [
        { t: "Route::post('/bonsoir', fn () => 'Bonne nuit, Madame.');", non: "<code>post</code>, c'est pour déposer quelque chose. Ici, on vient seulement écouter." },
        { t: "Route::get('/bonsoir', 'Bonne nuit, Madame.');", non: "Laravel attend quelqu'un qui réponde, pas une phrase posée là. Il manque la petite flèche." },
        { t: "Route::get('/bonsoir', fn () => Bonne nuit, Madame.);", non: "Sans guillemets, PHP cherche une chose qui s'appelle <code>Bonne</code>. Il ne la trouve pas." },
        { t: "Route::get('/bonjour', fn () => 'Bonne nuit, Madame.');", non: "La phrase est là, mais à la mauvaise porte." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /bonsoir');"], sortie: "Bonne nuit, Madame." },
      indices: [
        "Trois morceaux : le verbe pour lire une page, l'adresse, celui qui répond.",
        "La réponse tient dans une flèche : <code>fn () => …</code>",
        "Comme <code>/ping</code>. Seuls l'adresse et le texte changent."
      ],
      reussite: "C'est écrit. « Voilà, dit Molleton. Au cas où, un jour, on oublierait. » Il ne dit pas qui. Il regarde la phrase un long moment, comme on regarde une vieille photo."
    }
  ],
  fin: "Neuf heures. Trois mille voix, pas plus fortes qu'un drap qu'on plie : « Bonne nuit, Madame. » <em>Rrrron…</em> Tison compte sur ses griffes. <em>… pfiou.</em> « Elle a sauté un temps, dit-il. — Tu te fais des idées. » Une maison sort un fauteuil et un livre, et se met à lire à la colline, tout bas.",
  acquis: "Tu sais ouvrir le projet, vérifier la base, et faire répondre une adresse.",
  suite: "Chaque soir, une maison différente <em>lui</em> lit une histoire, pour qu'elle continue de dormir. Trois mille maisons : ton tour vient tous les huit ans. Maître Molleton consulte le calendrier, et pâlit. « Le 16 », dit-il. Le 16 de <em>ce</em> mois. Mais d'abord, la cave."
};
