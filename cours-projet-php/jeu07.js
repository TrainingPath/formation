/* Leçon 7 — « Chut, elle dort », épisode 7 : les cinq portes d'apiResource, un champ calculé, le modèle en paramètre et son 404, la collection.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Au juste",
  decor: "chut-lettre",
  decorFin: "chut-volets",
  avant: "Le puits baisse. Et l'intendant du roi veut savoir combien il reste de silences. Au juste.",
  debut: "Mercredi. L'intendant ne viendra pas : il envoie une machine, qui pose des questions à la tienne. Une <em>API</em>, c'est un guichet pour elles. On y répond toujours vrai. Mais on choisit ce qu'on dit. « Il y a des gens comme ça », remarque Molleton, en regardant la colline, sans savoir pourquoi.",
  but: "Répondre au roi, sans mentir, et sans tout dire.",
  etapes: [
    {
      type: "toucher",
      recit: "Une seule ligne, et Laravel ouvre cinq portes d'un coup. L'intendant ne perd pas de temps. Il veut corriger une étiquette : <code>PUT /api/silences/3</code>.",
      demande: "Quelle méthode du contrôleur va lui répondre ?",
      montre: ["// routes/api.php", "Route::apiResource('silences', SilenceController::class);"],
      choix: [
        { t: "store", non: "Celle-là <em>crée</em> un bocal de plus. C'est pour <code>POST</code>." },
        { t: "show", non: "Elle <em>montre</em> le bocal n° 3. C'est pour <code>GET</code>." },
        { t: "update", oui: true },
        { t: "destroy", non: "Elle casse le bocal. En silence, mais tout de même." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/SilenceController.php", "public function index() {} public function store() {} public function show() {} public function update() {} public function destroy() {}", "@", "// console", "echo Route::getRoutes()->match(Request::create('/api/silences/3', 'PUT'))->getActionMethod();"] },
      indices: [
        "<code>PUT</code> et <code>PATCH</code> changent quelque chose qui existe déjà.",
        "Il ne crée rien, il n'efface rien.",
        "« Mettre à jour », en anglais."
      ],
      reussite: "« <em>Silence gêné</em> s'appellera désormais <em>Silence royal</em> », ordonne l'intendant. 403, écrit Tic. Interdit. Il l'écrit très poliment, avec un petit dessin.",
      trouve: "<code>apiResource</code> : index, store, show, update, destroy. À chaque geste son verbe et son adresse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On ne lui tend pas la fiche entière. Une <em>Resource</em> choisit ce qui sort : ni le stock, ni le prix d'achat. Juste ceci : peut-on le louer, oui ou non ? C'est vrai, et ça ne dit rien du puits.",
      demande: "Il reste 0 bocal de Neige. Que lit l'intendant, après « disponible » ?",
      montre: ["// app/Http/Resources/SilenceResource.php", "public function toArray($request): array", "{", "    return [", "        'titre' => $this->titre,", "        'disponible' => $this->stock_location > 0,", "    ];", "}"],
      reponses: ["false"],
      faux: [
        { t: "0", non: "Zéro, c'est le stock, et justement, on ne le dit pas. Le signe <code>></code> pose une question : la réponse est vrai ou faux." },
        { t: "true", non: "Zéro n'est pas plus grand que zéro." },
        { t: "null", non: "La question a bien une réponse. Et cette réponse est non." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// routes/api.php", "Route::get('/silences/{silence}', fn (Silence $silence) => new SilenceResource($silence));", "// console", "Silence::create(['titre' => 'Neige', 'stock_location' => 0]);", "echo json_encode(json_decode(page('GET /api/silences/1'), true)['data']['disponible']);"] },
      indices: [
        "Lis la ligne comme une question : le stock est-il plus grand que zéro ?",
        "Il n'y a que deux réponses possibles.",
        "En anglais, comme dans toutes les API."
      ],
      reussite: "<em>false</em>. « Et de <em>Bibliothèque</em>, il en reste beaucoup ? » <em>true</em>, répond Tic. On sent l'intendant soupirer, là-bas, au bout du fil.",
      trouve: "La <em>Resource</em> choisit ce que l'on montre. Un champ calculé peut dire l'essentiel, sans donner le compte."
    },
    {
      type: "toucher", code: true,
      recit: "Vexé, il essaie au hasard : bocal 98, bocal 99… Quand le bocal n'existe pas, il faut répondre 404, et rien d'autre. Laravel sait le faire sans une ligne de plus, si on lui demande le <em>silence</em>, et pas son numéro.",
      demande: "Quelle signature va chercher le bocal toute seule ?",
      montre: ["// app/Http/Controllers/SilenceController.php", "public function show(@)", "{", "    return $silence->titre;", "}"],
      choix: [
        { t: "$silence", non: "Sans son type, <code>$silence</code> n'est qu'un numéro : 99. On lui demande son titre, et tout s'écroule : 500." },
        { t: "Silence $silence", oui: true },
        { t: "int $silence", non: "Un entier reste un entier. Demander le titre de 99, ça fait 500, pas 404." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// routes/api.php", "Route::apiResource('silences', SilenceController::class)->only('show');", "// console", "Silence::create(['titre' => 'Neige']);", "ob_start(); visiter('GET /api/silences/1', 'GET /api/silences/99'); echo preg_replace('~ \\{.*~', '', ob_get_clean());"], sortie: "Neige\n404" },
      indices: [
        "Avec le bon type, Laravel comprend qu'il doit chercher une ligne.",
        "Ce type, c'est le nom du modèle.",
        "Le modèle, puis la variable, avec le même nom que dans l'adresse."
      ],
      reussite: "404, 404, 404. L'intendant s'arrête à 214. « Très bien, écrit-il. <em>Vos lettres étaient plus bavardes.</em> » Nos lettres ? Maître Molleton te regarde. Personne, ici, n'a écrit au palais.",
      trouve: "<code>show(Silence $silence)</code> : Laravel cherche la ligne, et répond 404 si elle n'existe pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière question : <em>tout</em> le catalogue, d'un coup. Chaque silence doit passer par la Resource. Si un seul s'échappe avec sa fiche entière, l'intendant saura, pour le puits.",
      demande: "Rends la collection de tous les silences, passés par SilenceResource.",
      montre: ["// app/Http/Controllers/SilenceController.php", "public function index()", "{", "    @", "}"],
      reponses: ["return SilenceResource::collection(Silence::all());", "return SilenceResource::collection(Silence::get());"],
      faux: [
        { t: "return Silence::all();", non: "Les fiches entières, avec les stocks et les prix d'achat. L'intendant lit, et il sourit." },
        { t: "return new SilenceResource(Silence::all());", non: "Tu fais passer toute la foule par une porte prévue pour un seul. Elle cherche <em>le</em> titre du groupe." },
        { t: "return SilenceResource::collection();", non: "Une collection de quoi ? Il faut lui donner les silences." },
        { t: "SilenceResource::collection(Silence::all());", non: "Tout est prêt, bien emballé, et reste sur le comptoir. Il manque <code>return</code>." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Http/Resources/SilenceResource.php", "public function toArray($request): array { return ['titre' => $this->titre, 'disponible' => $this->stock_location > 0]; }", "@", "// routes/api.php", "Route::apiResource('silences', SilenceController::class)->only('index');", "// console", "foreach ([['Neige', 0], ['Bibliothèque', 3]] as [$t, $n]) Silence::create(['titre' => $t, 'stock_location' => $n]);", "$p = page('GET /api/silences'); echo implode(', ', array_map(fn ($s) => $s['titre'] . ' ' . json_encode($s['disponible']), json_decode($p, true)['data'] ?? [])), str_contains($p, 'stock') ? ', et le stock' : ', et rien de plus';"], sortie: "Neige false, Bibliothèque true, et rien de plus" },
      indices: [
        "La Resource sait emballer une liste entière. Elle a un geste pour ça.",
        "Ce geste s'appelle comme ce que rend Eloquent : une <em>collection</em>.",
        "<code>return SilenceResource::collection(…);</code>, avec tous les silences dedans."
      ],
      reussite: "Cent vingt silences, cent vingt « oui » ou « non ». Pas un chiffre de trop. « On n'a pas menti, dit Molleton. — On n'a pas tout dit », répond Tison. Il a l'air de trouver ça très intéressant."
    }
  ],
  fin: "Le soir, la maison du tonnelier lit à la colline <em>Le Lac endormi</em>. À la page 40, il bâille. « La suite demain », chuchote-t-il. Un souffle tiède traverse la ville. Tous les volets battent, sur leurs coussinets. « Il y a du vent ? » demande Tison. Les arbres, eux, n'ont pas bougé.",
  acquis: "Tu sais ouvrir un guichet aux machines, et choisir ce qu'il dit.",
  suite: "Tison n'en peut plus. « … si fort qu'il se réveille <em>lui-même</em>, vous comprenez ? » On ne veut pas comprendre. Il gonfle les joues. Mais on vient de secouer un tapis. Il y a de la poussière partout. Il a le nez qui chatouille."
};
