/* Leçon 15 — « Qui a mangé l'âge du capitaine ? », épisode 15 : une portée et un LIKE, withQueryString, l'ordre des deux nombres, un filtre qui ne se pose que s'il sert.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Rien d'extravagant",
  decor: "age-chateau",
  decorFin: "age-tableau-mots",
  avant: "Le maire voulait un âge moyen. On a commandé le seul résultat. Il est arrivé avec un pont-levis.",
  debut: "Dimanche. Le Moyen Âge est dans la cour. Un donjon, douze chevaliers, un cochon, beaucoup de boue. « Livré, c'est loué, dit l'huissier : sept jours. » Le baron de Hautecuisse cherche un dragon à combattre. Il a croisé Tison. Il lui a demandé s'il savait où en trouver un.",
  but: "Une recherche qui trouve ce qu'on veut, et ne fatigue pas la cave.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Mais enfin, j'avais tapé <em>moyen</em> ! » dit le maire, de la boue jusqu'aux genoux. Tu refais sa recherche, exactement, avec ce qu'il y avait au rayon ce jour-là.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// ages", "// Âge moyen    | stock 0", "// Âge tendre   | stock 3", "// Moyen Âge    | stock 1", "", "echo Age::louables()", "    ->where('nom', 'like', '%moyen%')", "    ->pluck('nom')->implode(', ');"],
      reponses: ["Moyen Âge"],
      faux: [
        { t: "Âge moyen", non: "C'est ce qu'il voulait. Mais il était sorti : <code>louables()</code> l'a écarté avant même de chercher." },
        { t: "Âge moyen, Moyen Âge", non: "Les deux contiennent le mot. Mais l'un des deux n'est plus au rayon." },
        { t: "moyen", non: "Ça, c'est ce qu'on cherche. On affiche les noms trouvés." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// console", "foreach (['Âge moyen' => 0, 'Âge tendre' => 3, 'Moyen Âge' => 1] as $n => $s) Age::create(['nom' => $n, 'stock_location' => $s]);", "@"] },
      indices: [
        "Deux filtres : il en reste, et le nom contient le mot.",
        "Commence par barrer ceux qui n'ont plus de stock.",
        "Parmi les deux qui restent, un seul contient « moyen »."
      ],
      reussite: "Il n'y avait que celui-là. Et les mots n'étaient pas dans le bon ordre. Le maire rend les clés du donjon. Le baron, non.",
      trouve: "<code>%mot%</code> trouve le mot n'importe où dans le nom : devant, derrière, ou en armure."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le baron cherche « dragon » dans le catalogue. Il passe à la page 2. Sa recherche a disparu, et il se retrouve devant les Enfances. Il tire son épée. « Sorcellerie ! » Non : l'adresse de la page 2 a oublié son mot.",
      demande: "Garde la recherche dans l'adresse des pages suivantes.",
      montre: ["$ages = Age::where('nom', 'like', \"%{$q}%\")", "    ->orderBy('nom')", "    ->paginate(10)", "    @;"],
      reponses: ["->withQueryString()"],
      faux: [
        { t: "->withQuery()", non: "Presque. Il manque un mot au bout : ce qu'on garde est un <em>texte</em>, dans l'adresse." },
        { t: "->get()", non: "<code>paginate</code> est déjà allé chercher la page. On ne lui en demande pas une deuxième fois." },
        { t: "->with('q')", non: "<code>with</code> charge une relation. Le mot du baron n'en est pas une, malgré ses efforts." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// routes/web.php", "Route::get('/catalogue', function (Request $r) { $q = $r->q;", "@", "return $ages->nextPageUrl(); });", "// console", "foreach (range(1, 12) as $i) Age::create(['nom' => \"Âge de dragon $i\"]);", "visiter('GET /catalogue?q=dragon');"], sortie: "http://localhost/catalogue?q=dragon&page=2" },
      indices: [
        "Ce qui suit le <code>?</code>, dans une adresse, porte un nom anglais.",
        "<em>Query string</em>. Et « avec » se dit <em>with</em>.",
        "Trois mots collés, des majuscules au deuxième et au troisième, des parenthèses vides."
      ],
      reussite: "Page 2, toujours « dragon ». Aucun résultat. Le baron soupire. Tison lui tapote l'armure. « Ça viendra. »",
      trouve: "<code>withQueryString()</code> : la recherche reste dans l'adresse, de page en page."
    },
    {
      type: "toucher", code: true,
      recit: "Maître Palais veut trois voyages à la cave, au plus, par page. Il écrit un essai. L'essai est vert. Il est encore vert quand il y en a douze. Il a mis les deux nombres à l'envers.",
      demande: "Dans quel ordre les met-on ?",
      montre: ["DB::enableQueryLog();", "$this->get('/catalogue');", "$n = count(DB::getQueryLog());", "", "$this->assertLessThanOrEqual(@);"],
      choix: [
        { t: "$n, 3", non: "« Trois est-il plus petit que douze ? » Oui. Vert. Et ce sera toujours vert." },
        { t: "3, $n", oui: true },
        { t: "$n <= 3", non: "Un seul morceau, là où il en faut deux. PHPUnit tombe, avec ou sans voyages." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// database/factories/AgeFactory.php", "class AgeFactory extends Factory { protected $model = \\App\\Models\\Age::class; public function definition(): array { return ['nom' => 'Âge en plâtre', 'bougies' => 20, 'prix_location' => 4.5, 'prix_achat' => 80, 'stock_location' => 1, 'stock_vente' => 1]; } }", "// routes/web.php", "Route::get('/catalogue', fn () => (is_file(base_path('seul')) ? Age::query() : Age::with('categorie'))->paginate(10)->map(fn ($a) => $a->nom . $a->categorie?->nom)->implode(', '));", "// tests/Feature/VoyagesTest.php", "use RefreshDatabase;", "public function test_trois_voyages(): void {", "$r = Categorie::create(['nom' => 'Jeunesses']); Age::factory()->count(10)->create(['categorie_id' => $r->id]);", "@", "}", "// console", "essayer('tous ensemble'); touch('seul'); essayer('un par un');"], sortie: "tous ensemble : vert\nun par un : rouge" },
      indices: [
        "La limite d'abord ? Ou ce qu'on a compté ?",
        "PHPUnit commence toujours par ce qu'on attend.",
        "Ce qu'on attend, c'est la limite. Ce qu'on a trouvé vient après."
      ],
      reussite: "Rouge, enfin, dès que chacun descend tout seul. Maître Palais rajoute <code>with</code>. Vert. Il se sert un petit verre de lait. Il en reste une casserole.",
      trouve: "Avec PHPUnit : ce qu'on attend d'abord, ce qu'on a trouvé ensuite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier réglage. Quand on n'a rien tapé, la base fouille quand même trois cents noms, pour y trouver… rien du tout. Le filtre ne doit se poser que s'il y a un mot à chercher.",
      demande: "Ajoute le filtre, seulement si $r->q est rempli : le nom contient ce qu'on a tapé.",
      montre: ["public function index(Request $r)", "{", "    $ages = Age::louables()->with('categorie')", "        @", "        ->orderBy('nom')->paginate(10)->withQueryString();", "", "    return view('catalogue', compact('ages'));", "}"],
      reponses: ["->when($r->q, fn ($query, $q) => $query->where('nom', 'like', \"%{$q}%\"))", "->when($r->q, fn ($query, $q) => $query->where('nom', 'like', \"%$q%\"))", "->when($r->q, fn ($query) => $query->where('nom', 'like', \"%{$r->q}%\"))", "->when($r->q, function ($query, $q) {\n    return $query->where('nom', 'like', \"%{$q}%\");\n})"],
      faux: [
        { t: "->where('nom', 'like', \"%{$r->q}%\")", non: "Il filtre toujours, même sans mot. C'est justement ce qui fatigue la cave." },
        { t: "->when($r->q, fn ($query, $q) => $query->where('nom', 'like', '%{$q}%'))", non: "Entre apostrophes, PHP ne remplace rien : tu cherches un âge qui s'appelle vraiment « {$q} »." },
        { t: "->when($r->q, fn ($query, $q) => $query->where('nom', $q))", non: "Le nom <em>exact</em>. Mais personne ne tape un nom en entier." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { DB::listen(fn ($q) => $GLOBALS['sql'] = ($GLOBALS['sql'] ?? '') . $q->sql); } }", "// app/Http/Controllers/CatalogueController.php", "@", "// routes/web.php", "Route::get('/catalogue', [\\App\\Http\\Controllers\\CatalogueController::class, 'index']);", "{{-- resources/views/catalogue.blade.php --}}", "{{ $ages->pluck('nom')->implode(', ') }}", "// console", "foreach (['Vingt ans', 'Cent ans', 'Moyen Âge'] as $n) Age::create(['nom' => $n, 'stock_location' => 1]);", "foreach (['', '?q=ans'] as $q) { $GLOBALS['sql'] = ''; lire(\"GET /catalogue$q\"); echo str_contains($GLOBALS['sql'], 'like') ? \"(la cave a fouillé)\\n\" : \"(la cave n'a pas fouillé)\\n\"; }"], sortie: "Cent ans, Moyen Âge, Vingt ans\n(la cave n'a pas fouillé)\nCent ans, Vingt ans\n(la cave a fouillé)" },
      indices: [
        "Une méthode dit « quand », en anglais. Son premier argument : la condition.",
        "Le second : une petite fonction, qui reçoit la question et le mot tapé.",
        "Dedans, un <code>where</code> avec <code>like</code>, et des <code>%</code> de chaque côté, entre guillemets doubles."
      ],
      reussite: "Sans mot, la cave dort. Avec un mot, elle cherche. Le maire tape « moyen », très lentement, en vérifiant chaque lettre. Il reçoit quarante-cinq ans. Il est ravi."
    }
  ],
  fin: "La tortue ouvre la bouche. On fait taire le cochon. « <em>Man…</em> » Et elle s'arrête au milieu du mot. « Maman ! dit Frangipane, bouleversée. Elle réclame sa maman ! » On cherche une grande tortue dans tout le quartier. Le capitaine est parti si vite qu'il a oublié sa casquette.",
  acquis: "Tu sais chercher, paginer, et compter les voyages à la cave.",
  suite: "Maître Palais relit le tableau : <em>C'est. Moi. Qui. Lait. Man.</em> Il fronce un sourcil. Il les relit, plus vite. Il lève un doigt. « Pas maintenant, dit Frangipane. Il y a un chevalier dans le bureau de la direction. Il signe des papiers. »"
};
