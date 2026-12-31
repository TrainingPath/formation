/* Leçon 1 — « Chut, elle dort », épisode 1 : le cahier des charges, qui fait quoi de la route au modèle, le dossier des Form Requests, un contrôleur qui transmet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Vous êtes dans Chut",
  decor: "chut-porte",
  decorFin: "chut-colline",
  debut: "Jeudi 1er juillet. À la porte de la ville, un panneau : <strong>CHUT</strong>. Ce n'est pas un ordre, c'est son nom. Enfin si, c'est aussi un ordre. Un douanier en chaussons te prend ton sifflet, tes clés, et tes points d'exclamation. « Vous en aviez trois », chuchote-t-il. Puis il regarde Tison. « Et ça, ça fait du bruit ? »",
  but: "Comprendre qui fait quoi au comptoir, pour que personne ne se cogne.",
  etapes: [
    {
      type: "toucher",
      recit: "Au milieu de la ville, une colline, sous un édredon. C'est une dragonne. « <em>Elle</em> dort depuis trois cents ans », chuchote Maître Molleton, magicien en pantoufles. Sa boutique loue des silences, en bocal. Il te tend le <em>cahier des charges</em>.",
      demande: "Laquelle de ces phrases y a sa place ?",
      choix: [
        { t: "On range les silences dans une table de neuf colonnes", non: "Ça, c'est <em>comment</em> on fera. Le cahier des charges dit <em>quoi</em>, avec les mots de tous les jours." },
        { t: "On ne loue un silence que s'il en reste un bocal", oui: true },
        { t: "Il faut que ce soit joli", non: "Joli pour qui ? Personne ne saura jamais dire si c'est fait." }
      ],
      indices: [
        "Il décrit ce que le comptoir doit faire. Pas avec quels outils.",
        "Maître Molleton doit pouvoir la lire, et vérifier qu'on l'a respectée.",
        "C'est une règle de sa boutique."
      ],
      reussite: "Loué, un silence revient au bout de sept jours. Acheté, il ne revient jamais. Dehors, quelqu'un fait tomber un crayon. Toute la rue se fige. <em>Rrrron… pfiou</em>, fait la colline. « Ouf. »",
      trouve: "Le cahier des charges dit quoi faire, en français. Pas comment."
    },
    {
      type: "toucher",
      recit: "« Moi, chuchote Tison, je connais une histoire drôle. C'est un dragon qui ronfle… — Chut. » Au comptoir, une demande passe de main en main, sans un mot. À chacun sa tâche. Sinon, on se cogne.",
      demande: "Qui, ici, décide de ce que l'on peut louer ?",
      montre: ["// routes/web.php", "Route::get('/silences', [SilenceController::class, 'index']);", "// app/Http/Controllers/SilenceController.php", "public function index(CatalogueService $service) {", "    return $service->libres();", "}", "// app/Services/CatalogueService.php", "class CatalogueService {", "    public function libres() {", "        return Silence::where('stock_location', '>', 0)->get();", "    }", "}"],
      choix: [
        { t: "La route", non: "Elle lit l'adresse, elle montre la bonne porte. C'est tout." },
        { t: "Le contrôleur", non: "Il reçoit, il transmet, il répond. Il dirige l'orchestre, il ne joue pas du violon." },
        { t: "Le service", oui: true },
        { t: "Le modèle", non: "Il va chercher à la cave ce qu'on lui demande. Il n'a pas d'avis." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// console", "foreach (['La route' => 'routes/web.php', 'Le contrôleur' => 'app/Http/Controllers/SilenceController.php', 'Le service' => 'app/Services/CatalogueService.php', 'Le modèle' => 'app/Models/Silence.php'] as $qui => $f) if (str_contains(file_get_contents($f), \"'>', 0\")) echo $qui;"] },
      indices: [
        "Cherche la condition : il doit en rester plus de zéro.",
        "Dans quel fichier est-elle écrite ?",
        "Ce n'est pas celui qui reçoit la demande. C'est celui à qui il la confie."
      ],
      reussite: "Un seul endroit pour la règle. Derrière le comptoir, un automate approuve. Il s'appelait Tic-Tac. On lui a retiré le tac. Il fait exactement ce qu'on lui écrit, et répond sur une ardoise.",
      trouve: "Route, contrôleur, service, modèle : à chacun sa tâche. Les règles vivent dans le service."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On glisse un papier sous la porte : « Un silence, SVP, à moins trois feutrines. » À Chut, même les pièces sont en feutre. Il faut un videur : quelqu'un qui relit chaque demande, et refuse celles qui ne tiennent pas debout.",
      demande: "Le videur s'appelle LouerRequest. Dans quel dossier la commande l'a-t-elle rangé ?",
      montre: ["php artisan make:request LouerRequest", "ls @"],
      reponses: ["app/Http/Requests", "app/Http/Requests/"],
      faux: [
        { t: "app/Services", non: "Là vivent les règles de la boutique. Le videur, lui, travaille à la porte." },
        { t: "app/Requests", non: "Presque. Une demande arrive par le web : il manque un étage dans le chemin." },
        { t: "resources/views", non: "Là, on range les pages. Elles sont jolies, mais elles laissent entrer tout le monde." },
        { t: "app/Http/Controllers", non: "La porte d'à côté. Lui, il reçoit ; il ne fouille pas." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel comptoir", "cd comptoir", "{", "@", "} | tail -1"], sortie: "LouerRequest.php" },
      indices: [
        "C'est du côté du web : il y a <code>Http</code> dans le chemin.",
        "Les contrôleurs sont dans <code>app/Http/Controllers</code>. C'est la porte d'à côté.",
        "« Demandes », en anglais, au pluriel, avec une majuscule."
      ],
      reussite: "Moins trois feutrines ? Refusé, d'un simple signe de tête. Dehors, une dame très droite, les lèvres pincées, note quelque chose. C'est la mairesse, Mme Pincelèvres. « Vous avez un dragon », dit-elle à voix basse.",
      trouve: "<code>app/Http/Requests</code> : on vérifie ce qui entre, avant de s'en servir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Ici, trois bruits, et c'est la porte. » Elle ne quitte pas Tison des yeux. Puis, vers la colline : « Et si <em>elle</em> s'éveillait… » Elle ne finit pas. Vite, le contrôleur. Il ne porte aucune règle : il transmet.",
      demande: "Rends ce que répond la méthode libres du service.",
      montre: ["// app/Http/Controllers/SilenceController.php", "public function index(CatalogueService $service)", "{", "    @", "}"],
      reponses: ["return $service->libres();"],
      faux: [
        { t: "$service->libres();", non: "Il a bien demandé. Mais il garde la réponse pour lui : sans <code>return</code>, le client n'a rien." },
        { t: "return Silence::where('stock_location', '>', 0)->get();", marche: true, non: "Ça marche. Mais voilà la règle écrite à deux endroits, et un service qui se demande à quoi il sert. Le contrôleur <em>transmet</em>." },
        { t: "return libres();", non: "Libres de qui ? C'est le service qui le sait." },
        { t: "return $service->libres;", non: "Sans parenthèses, PHP cherche une chose rangée là. On lui demande un <em>geste</em>." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Services/CatalogueService.php", "class CatalogueService { public function libres() { return Silence::where('stock_location', '>', 0)->get(); } }", "// routes/web.php", "Route::get('/silences', [SilenceController::class, 'index']);", "@", "// console", "Silence::create(['titre' => 'Neige', 'stock_location' => 3]); Silence::create(['titre' => 'Bibliothèque', 'stock_location' => 1]); Silence::create(['titre' => 'Adieu', 'stock_location' => 0]);", "echo implode(', ', array_column(json_decode(page('GET /silences'), true) ?? [], 'titre'));"], sortie: "Neige, Bibliothèque" },
      indices: [
        "Il a reçu <code>$service</code>. Il n'a besoin de personne d'autre.",
        "Une flèche, puis le nom du geste, avec ses parenthèses.",
        "Et n'oublie pas de <em>rendre</em> la réponse."
      ],
      reussite: "La demande entre, passe de main en main, et la réponse ressort. Personne ne s'est cogné. « En trente ans, chuchote Molleton, je n'ai rien vu d'aussi discret. » Il en a les larmes aux yeux."
    }
  ],
  fin: "À neuf heures, toutes les portes s'ouvrent. Trois mille personnes, en chemise de nuit, se tournent vers la colline, et chuchotent d'une seule voix : « Bonne nuit, Madame. » <em>Rrrron… pfiou.</em> « Elle ronfle, dit Tison. — Une dame ne ronfle pas, dit Mme Pincelèvres. Elle <em>respire</em>. »",
  acquis: "Tu sais qui fait quoi, de la route jusqu'à la base, et où vivent les règles.",
  suite: "Sur le paillasson, une lettre, au sceau du roi. <em>Ma bonne ville de Chut n'a jamais reçu ma fanfare. Puisque vous insistez, je viens. Le 21, à midi. Trois cents trompettes.</em> Mme Pincelèvres la relit deux fois. « Qui, demande-t-elle, a <em>insisté</em> ? »"
};
