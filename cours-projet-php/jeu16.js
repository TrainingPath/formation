/* Leçon 16 — « Chut, elle dort », épisode 16 : l'adresse d'un groupe préfixé, un ternaire qui se trompe de rayon, 403 à l'étage des vendeurs, ses propres locations.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "La Longue Attente du roi Fulbert",
  decor: "chut-fauteuil",
  decorFin: "chut-accoudoir",
  avant: "On n'a jamais lu à la colline une seule histoire drôle. Ce soir, c'est ton tour.",
  debut: "Vendredi. « <em>Le roi Fulbert attendait. Il attendait depuis longtemps. Il attendrait encore.</em> » Page 2, un oiseau s'endort, et tombe de sa branche, sur un coussin prévu pour. Au comptoir, Tic tient la boutique tout seul. Il faut que chacun trouve son étage, sans te déranger.",
  but: "Donner à chaque rôle son étage, et à chacun ses propres affaires.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le client reste au rez-de-chaussée. Le vendeur a son étage, avec sa porte et sa règle. Tic y a mis une route. Molleton arrive, les bras chargés de bocaux.",
      demande: "À quelle adresse envoie-t-il ses bocaux ?",
      montre: ["// routes/web.php", "Route::middleware(['auth', 'can:gerer-stock'])", "    ->prefix('vendeur')", "    ->group(function () {", "        Route::post('/stock', [VendeurController::class, 'ajouter']);", "    });"],
      reponses: ["/vendeur/stock", "vendeur/stock"],
      faux: [
        { t: "/stock", non: "C'est ce qui est écrit sur la route. Mais tout le groupe habite à un étage." },
        { t: "/stock/vendeur", non: "On monte d'abord à l'étage, on ouvre la porte ensuite." },
        { t: "/vendeur", non: "L'étage, oui. Il manque la porte." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/VendeurController.php", "public function ajouter() {}", "@", "// console", "foreach (Route::getRoutes() as $r) if (in_array('POST', $r->methods())) echo '/', $r->uri();"] },
      indices: [
        "Un <em>préfixe</em> se met devant.",
        "Il se met devant toutes les adresses du groupe.",
        "L'étage, puis la porte."
      ],
      reussite: "« <em>Page 9. Le roi Fulbert changea de fauteuil.</em> » À l'étage, Molleton range ses bocaux. Ici, la colline monte, et descend. Tu commences à avoir la bouche sèche.",
      trouve: "<code>prefix('vendeur')</code> se place devant toutes les adresses du groupe."
    },
    {
      type: "toucher",
      recit: "Tison devait noter vingt bocaux <em>à vendre</em>. Dans la case « type », il a écrit <code>achat</code>. Tic n'a pas protesté. Il fait exactement ce qu'on lui écrit.",
      demande: "Dans quel rayon sont partis les bocaux ?",
      montre: ["$type = 'achat';", "", "$type === 'vente'", "    ? $silence->increment('stock_vente', 20)", "    : $silence->increment('stock_location', 20);"],
      choix: [
        { t: "À vendre", non: "Il fallait écrire <code>vente</code>, exactement. « achat » n'est pas « vente »." },
        { t: "Nulle part : Tic a refusé", non: "Refuser ? Il n'y a que deux chemins, et aucun ne s'appelle « refuser »." },
        { t: "À louer", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "$silence = Silence::create(['titre' => 'Neige']);", "@", "echo $silence->fresh()->stock_vente ? 'À vendre' : ($silence->fresh()->stock_location ? 'À louer' : 'Nulle part : Tic a refusé');"] },
      indices: [
        "La condition est-elle vraie ?",
        "« achat » est-il exactement « vente » ?",
        "Quand c'est faux, on prend ce qui suit les deux points."
      ],
      reussite: "« <em>Page 14. Il pleuvait. Le roi Fulbert regarda la pluie. Elle ne faisait rien de spécial.</em> » Tison redescend vingt bocaux, un par un, sans un mot. Il a une drôle de lueur dans l'œil.",
      trouve: "<code>condition ? A : B</code> : tout ce qui n'est pas A devient B. Même une faute de frappe."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Mme Duvet s'est trompée d'escalier. Elle est cliente, elle est connectée, et elle essaie poliment la porte de la réserve.",
      demande: "Quel code reçoit-elle ?",
      montre: ["Gate::define('gerer-stock', fn (User $u) => $u->role === Role::VENDEUR);", "", "Route::get('/reserve', fn () => 'Attention à la marche.')", "    ->middleware(['auth', 'can:gerer-stock']);"],
      reponses: ["403"],
      faux: [
        { t: "401", non: "On sait très bien qui elle est : elle a dit son mot de passe en bas." },
        { t: "404", non: "La réserve existe. On entend même Molleton y ranger des bocaux. Enfin, non." },
        { t: "200", non: "Le premier portier la laisse passer. Il y en a un second." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "// routes/web.php", "@", "// console", "comme(User::factory()->create(['role' => Role::CLIENT])); visiter('GET /reserve');"] },
      indices: [
        "Deux portiers, l'un après l'autre : qui es-tu, puis en as-tu le droit.",
        "Elle passe le premier. Pas le second.",
        "« Je sais qui vous êtes, et c'est non. »"
      ],
      reussite: "Elle redescend, sans se vexer. « <em>Page 22. Un messager arriva. Il n'avait pas de message.</em> » Les arbres dorment. Un hérisson dort. Tic, là-bas, dort un peu aussi.",
      trouve: "<code>['auth', 'can:…']</code> : deux portiers. Le second répond 403."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Puisque je suis là, écrit Mme Duvet, je peux voir <em>mes</em> locations ? » Les siennes, et celles de personne d'autre. Avec le nom de chaque silence, chargé d'avance : un <em>grouic</em> par ligne, ce soir, ce n'est pas possible.",
      demande: "Donne les locations de la personne connectée, chacune avec son silence.",
      montre: ["// app/Http/Controllers/ClientController.php", "public function index()", "{", "    return view('client', ['locations' => @]);", "}"],
      reponses: ["auth()->user()->locations()->with('silence')->get()", "Auth::user()->locations()->with('silence')->get()"],
      faux: [
        { t: "Location::with('silence')->get()", non: "Celles de toute la ville. On a déjà vécu ce dimanche-là." },
        { t: "auth()->user()->locations()->get()", non: "Les siennes, oui. Mais Tic redescend à la cave pour chaque nom. <em>Grouic. Grouic.</em>" },
        { t: "auth()->user()->with('silence')->get()", non: "Une personne n'a pas de silence. Ce sont ses <em>locations</em> qui en ont un." },
        { t: "auth()->user()->locations()->with('silence')", non: "La question est belle. Personne ne l'a envoyée." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "{{-- resources/views/client.blade.php --}}", "@foreach ($locations as $l) {{ $l->silence->titre }} @endforeach", "@", "// routes/web.php", "Route::get('/client', [ClientController::class, 'index']);", "// console", "$a = User::factory()->create(); $b = User::factory()->create();", "foreach (['Neige', 'Nuit', 'Gêné'] as $n => $t) { Silence::create(['titre' => $t]); Location::create(['client_id' => $n === 2 ? $b->id : $a->id, 'silence_id' => $n + 1]); }", "comme($a); ob_start(); lire('GET /client'); echo trim(ob_get_clean()), ' | ', Compteur::$n, ' questions';", "// app/Http/Controllers/Compteur.php", "class Compteur { public static int $n = 0; }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { DB::listen(function ($q) { Compteur::$n += preg_match('~^select.*(locations|silences)~', $q->sql); }); } }"], sortie: "Neige Nuit | 2 questions" },
      indices: [
        "On part de la personne connectée, et on suit sa relation.",
        "<code>auth()->user()</code> d'abord. Puis <code>locations()</code>.",
        "On charge le silence d'avance, et l'on envoie la question."
      ],
      reussite: "<em>Neige la nuit</em>, rendu le 12. Une seule ligne. Mme Duvet la regarde longtemps. Puis elle rentre chez elle, très vite : Clairon rit, et elle ne veut pas rater ça."
    }
  ],
  fin: "Page 31, tu tournes la tête, pour boire. « C'est un dragon, chuchote aussitôt Tison, dans les plis de l'édredon. Il ronfle si fort qu'il se réveille lui-même. Alors il va voir une magicienne, et elle réfléchit… » Tu plaques une main sur son museau. Rien. Plus un ronflement. On dirait que la colline se penche.",
  acquis: "Tu sais donner un étage à chaque rôle, et à chacun ses seules affaires.",
  suite: "À minuit, Maître Molleton remonte de la cave en courant, sur ses pantoufles. « Trois marches, dit-il. Trois d'un coup, dans la soirée. » Il n'en reste que quatre de mouillées. Il regarde Tison. Tison regarde ailleurs. « Quoi ? »"
};
