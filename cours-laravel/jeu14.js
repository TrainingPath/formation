/* Leçon 14 — « Cap sur nulle part », épisode 14 : .env et .env.example, config(), config:clear.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Surtout pas",
  decor: "cap-enveloppe",
  decorFin: "cap-aiguille",
  avant: "Graticule suit ce que tu sais. Tu avais donc tout oublié, exprès. Il reste une enveloppe, dans ton chapeau.",
  debut: "Un secret, on ne l'écrit pas dans le carnet de bord : tout le monde le recopie. On le met à part, dans une enveloppe qui ne quitte jamais le navire. Le fichier <code>.env</code>. La tienne dit « Surtout pas ». Et tu fais partie des gens qui ouvrent les enveloppes.",
  but: "N'ouvre pas l'enveloppe.",
  etapes: [
    {
      type: "toucher",
      recit: "Madame Coupée recopie le carnet de bord pour un navire ami : les routes, les voiles, les postes. Elle arrive à l'enveloppe, et elle te regarde par-dessus ses lunettes. « Et ça ? »",
      demande: "Que met-elle dans le paquet ?",
      choix: [
        { t: "Le <code>.env</code>, tel quel", non: "Avec tes secrets dedans ! Une fois parti, un paquet ne se rattrape pas." },
        { t: "Rien du tout", non: "Le navire ami ne saura même pas quelles cases il doit remplir." },
        { t: "Un <code>.env.example</code> : les mêmes cases, sans les secrets", oui: true }
      ],
      indices: [
        "Chaque navire a ses propres secrets.",
        "Mais tous ont besoin de savoir quelles cases existent.",
        "Un exemple, en anglais."
      ],
      reussite: "Une enveloppe vide, avec les cases dessinées dessus. « Bien », dit-elle, et c'est un grand compliment. Elle pose la tienne sur la table. Bien en évidence. Tu mets tes mains dans tes poches.",
      trouve: "<code>.env</code> : les secrets, jamais dans Git. <code>.env.example</code> : les cases, sans les valeurs."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque réglage suit un chemin. L'enveloppe, d'abord. Puis un fichier du dossier <code>config/</code>, qui la lit, et qui prévoit quoi répondre si une case manque. Puis, seulement, le reste du navire.",
      demande: "Que répond le navire, à l'adresse <code>/</code> ?",
      montre: ["# .env", "CALE_MAX=120", "// config/navire.php", "return [", "    'max' => env('CALE_MAX', 50),", "    'cap' => env('CAP_SECRET', 'Rien à voir.'),", "];", "// routes/web.php", "Route::get('/', function () {", "    return config('navire.cap');", "});"],
      reponses: ["Rien à voir."],
      faux: [
        { t: "120", non: "Ça, c'est <code>navire.max</code>. On demande <code>navire.cap</code>." },
        { t: "CAP_SECRET", non: "C'est le nom de la case. Elle n'est pas dans l'enveloppe : on prend la réponse de secours." },
        { t: "50", non: "C'est la réponse de secours de l'autre case, et on n'en a pas besoin : elle est remplie." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /');"] },
      indices: [
        "<code>navire.cap</code> : le fichier <code>navire.php</code>, la clé <code>cap</code>.",
        "Cherche <code>CAP_SECRET</code> dans l'enveloppe.",
        "Elle n'y est pas. Lis ce qui suit la virgule."
      ],
      reussite: "« Rien à voir. » La case manque dans l'enveloppe, alors le navire récite ce qu'on lui a appris. Tu regardes la tienne, sur la table. Juste un regard. Elle est un peu décollée, dans un coin.",
      trouve: "<code>config('fichier.cle')</code> lit <code>config/</code>, qui lit le <code>.env</code> avec <code>env('CLE', 'défaut')</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Tison change le nom du navire dans le <code>.env</code>, pour rire. Rien ne bouge. Rabot toussote. L'an dernier, pour aller plus vite, il a mis les réglages <em>en cache</em>. Il relit sa copie, pas l'enveloppe.",
      demande: "Quelle commande lui fait jeter cette vieille copie ?",
      montre: ["php artisan @"],
      choix: [
        { t: "cache:clear", non: "Il vide un autre placard. La copie des réglages est toujours sur son établi." },
        { t: "config:clear", oui: true },
        { t: "route:cache", non: "Il recopie les adresses, maintenant. Ça lui fait deux copies." },
        { t: "migrate:fresh", non: "Il ne vide pas sa copie : il vide la cale. <em>Toute</em> la cale." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel navire", "cd navire", "php artisan config:cache > /dev/null", "sed -i 's/APP_NAME=Laravel/APP_NAME=Tisonnier/' .env", "{", "@", "} > /dev/null", "php artisan serve"], sortie: "Tisonnier" },
      indices: [
        "On vide, donc : « clear », en anglais.",
        "Mais on vide quoi ? Pas le cache en général.",
        "La configuration."
      ],
      reussite: "Rabot jette sa copie par-dessus bord. « Fait. » Maintenant, il lira l'enveloppe telle qu'elle est. Et là, tu t'aperçois que tu l'as dans la main. Tu ne sais pas du tout comment c'est arrivé.",
      trouve: "<code>config:cache</code> fige les réglages. Un <code>.env</code> qui ne change rien ? <code>php artisan config:clear</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le cachet est tombé tout seul. Enfin, presque. Il n'y a qu'une ligne, et Rabot l'a déjà rangée dans les réglages. Il suffirait de la lire. « Ne fais pas ça », dit tout l'équipage.",
      demande: "Rends le réglage <code>destination</code> du fichier <code>config/navire.php</code>.",
      montre: ["public function ouvrir()", "{", "    return @;", "}"],
      reponses: ["config('navire.destination')"],
      faux: [
        { t: "env('DESTINATION')", non: "Rabot vient de refaire sa copie. Depuis, en dehors de <code>config/</code>, <code>env()</code> ne répond plus rien." },
        { t: "config('destination')", non: "Il y a des dizaines de fichiers dans <code>config/</code>. Lequel ?" },
        { t: "config('navire')", non: "Tout le fichier, d'un coup. On n'en veut qu'une ligne. Une seule. Et encore." },
        { t: "config('navire', 'destination')", non: "Le deuxième argument, c'est la réponse de secours. Le fichier et la clé vont dans le même texte." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["# .env", "DESTINATION=\"Nulle-Part. Une île. Tout droit, après la brume.\"", "// config/navire.php", "return ['destination' => env('DESTINATION')];", "// app/Http/Controllers/EnveloppeController.php", "@", "// routes/web.php", "Route::get('/', [EnveloppeController::class, 'ouvrir']);", "// console", "Artisan::call('config:cache'); visiter('GET /');"], sortie: "Nulle-Part. Une île. Tout droit, après la brume." },
      indices: [
        "Dans le code, on ne lit jamais l'enveloppe directement.",
        "Le nom du fichier, un point, le nom de la clé.",
        "<code>config('… . …')</code>, sans espaces."
      ],
      reussite: "<em>Nulle-Part</em>. Avec des majuscules, et un trait d'union. Ils ne sont pas arrivés nulle part. Ils sont arrivés <em>à</em> Nulle-Part. Tison rouvre le livre d'or, et il se met à rire en pleurant."
    }
  ],
  fin: "Un roi qui ne voulait plus être roi. Un fantôme qu'on faisait visiter. Des dragons qu'on obligeait à danser. Tous ceux que l'on cherchait trop. Tu leur as trouvé une île qui n'est sur aucune carte. Tu te souviens de tout. C'est comme un soleil. Et derrière toi, très loin, un déclic.",
  acquis: "Tu sais séparer les réglages du code, les lire au bon endroit, et vider leur cache.",
  suite: "Sur <em>L'Exacte</em>, l'aiguille a cessé de tourner. Elle montre un point, droit devant, dans la brume. Graticule referme son classeur. « Merci », dit-il, de très loin, très poliment. Et pour la première fois depuis quatorze jours, il hisse <em>toutes</em> ses voiles."
};
