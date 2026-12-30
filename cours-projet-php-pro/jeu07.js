/* Leçon 7 — « Qui a mangé l'âge du capitaine ? », épisode 7 : la clé data, ce qu'un test de forme laisse passer, le vrai moteur en CI, une collection de Resources.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "La petite balance",
  decor: "age-huissier",
  decorFin: "age-affiche",
  avant: "« C'est », puis « moi » : la tortue parle, un mot tous les trois jours. Et un huissier du Temps attend sur le seuil.",
  debut: "Samedi. Maître Échéance veut la liste des âges de la maison. Pas sur papier : sa machine parlera à la tienne, toute seule, en JSON. En attendant, il colle une affiche sur la vitrine, bien droite. Tison s'approche pour lire, avec sa tartine. « Attention ! — Trop tard. »",
  but: "Donner la liste, rien que la liste, et l'avoir goûtée sur le bon moteur.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On ne lui tend pas les tables : une Resource choisit ce qui sort. Et quand elle en donne plusieurs à la fois, Laravel les emballe dans une grande case, qui porte toujours le même nom.",
      demande: "Maître Palais vérifie l'emballage. Quel nom lit-il sur la case ?",
      montre: ["public function test_la_liste(): void", "{", "    Age::factory()->count(3)->create();", "", "    $this->getJson('/api/ages')", "        ->assertOk()", "        ->assertJsonStructure(['@' => [['id', 'nom', 'louable']]]);", "}"],
      reponses: ["data"],
      faux: [
        { t: "ages", non: "Ce serait joli. Mais Laravel ne connaît pas nos mots : son emballage est le même pour tout le monde." },
        { t: "json", non: "Ça, c'est la langue du paquet. Pas son étiquette." },
        { t: "collection", non: "C'est le nom de la méthode qui emballe. Pas ce qu'elle écrit dessus." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// database/factories/AgeFactory.php", "class AgeFactory extends Factory { protected $model = \\App\\Models\\Age::class; public function definition(): array { return ['nom' => 'Âge en plâtre', 'bougies' => 20, 'prix_location' => 4.5, 'prix_achat' => 80, 'stock_location' => 1, 'stock_vente' => 1]; } }", "// app/Http/Resources/AgeResource.php", "public function toArray($request): array { return ['id' => $this->id, 'nom' => $this->nom, 'louable' => $this->est_louable]; }", "// routes/api.php", "Route::get('/ages', fn () => AgeResource::collection(Age::all()));", "// tests/Feature/ApiTest.php", "use RefreshDatabase;", "@", "// console", "essayer('la liste');"], sortie: "la liste : vert" },
      indices: [
        "Un mot anglais, très court, que l'on voit dans toutes les API.",
        "Il veut dire « données ».",
        "Quatre lettres, dont deux fois la même."
      ],
      reussite: "L'huissier lit sa liste, debout. « Douze fois quatre-vingts ans. Personne ne les loue ? — Personne. » Il note quelque chose. Ça n'a pas l'air de l'étonner.",
      trouve: "Une collection de Resources arrive sous la clé <code>data</code>."
    },
    {
      type: "toucher",
      recit: "<code>assertJsonStructure</code> regarde le nom des cases. Cette nuit, trois pannes se sont glissées dans la liste, l'une après l'autre. Deux fois, la serviette est devenue rouge. Une fois, elle est restée verte.",
      demande: "Quelle panne est passée ?",
      montre: ["$this->getJson('/api/ages')", "    ->assertOk()", "    ->assertJsonStructure(['data' => [['id', 'nom', 'louable']]]);"],
      choix: [
        { t: "La case <code>nom</code> a disparu", non: "Il manque un nom de case. C'est exactement ce qu'il regarde." },
        { t: "Tous les âges sont marqués « à louer », même les sortis", oui: true },
        { t: "L'adresse répond 500", non: "<code>assertOk</code> veut un 200. Rouge, tout de suite." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// database/factories/AgeFactory.php", "class AgeFactory extends Factory { protected $model = \\App\\Models\\Age::class; public function definition(): array { return ['nom' => 'Âge en plâtre', 'bougies' => 20, 'prix_location' => 4.5, 'prix_achat' => 80, 'stock_location' => 1, 'stock_vente' => 1]; } }", "// app/Http/Resources/AgeResource.php", "public function toArray($request): array { $p = file_get_contents(base_path('panne')); abort_if($p === '500', 500); $a = ['id' => $this->id, 'nom' => $this->nom, 'louable' => $p === 'tout à louer' ? true : $this->est_louable]; if ($p === 'plus de nom') unset($a['nom']); return $a; }", "// routes/api.php", "Route::get('/ages', fn () => AgeResource::collection(Age::all()));", "// tests/Feature/ApiTest.php", "use RefreshDatabase;", "public function test_la_liste(): void {", "Age::factory()->count(3)->create(['stock_location' => 0]);", "@", "}", "// console", "foreach (['plus de nom', 'tout à louer', '500'] as $p) { file_put_contents('panne', $p); essayer($p); }"], sortie: "plus de nom : rouge\ntout à louer : vert\n500 : rouge" },
      indices: [
        "Ce contrôle regarde la forme. Que ne regarde-t-il pas ?",
        "Les bonnes cases, avec de mauvaises choses dedans.",
        "Laquelle des trois garde un code 200 et ses trois noms ?"
      ],
      reussite: "« La forme, ce n'est pas le fond », dit Maître Palais. C'est sa première phrase depuis mardi. On l'encadre.",
      trouve: "<code>assertJsonStructure</code> : les cases y sont. Ce qu'il y a dedans, on l'essaie à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un nom trop long pour sa colonne : vert chez Maître Palais, refusé dans la vraie boutique. Il a goûté sur la petite balance, SQLite, qui ne regarde pas la longueur. La grande attendait juste à côté, sous son drap.",
      demande: "Ajoute la ligne qui choisit le vrai moteur de la maison.",
      montre: ["# ci.yml", "- run: php artisan test", "  env:", "    @", "    DB_HOST: 127.0.0.1", "    DB_DATABASE: boutique"],
      reponses: ["DB_CONNECTION: mysql"],
      faux: [
        { t: "DB_CONNECTION: sqlite", non: "La petite balance, justement. C'est elle qu'il faut ranger." },
        { t: "DB_CONNECTION=mysql", non: "Le signe égal, c'est pour le <code>.env</code>. Ici, c'est du YAML : deux points, une espace." },
        { t: "DB_ENGINE: mysql", non: "Laravel ne lit pas ce nom-là. Regarde dans ton <code>.env</code>, la première ligne de la base." }
      ],
      preuve: { lang: "actions", dans: ["@", "# essai.php", "<?php", "namespace Tests\\Feature;", "class BalanceTest extends \\Tests\\TestCase { use \\Illuminate\\Foundation\\Testing\\RefreshDatabase; public function test_goûter(): void { fwrite(STDERR, 'goûté sur : ' . \\DB::connection()->getDriverName() . \"\\n\"); $this->assertTrue(true); } }", "# terminal", "composer create-project laravel/laravel boutique > /dev/null; cp essai.php boutique/tests/Feature/BalanceTest.php; mysql -e \"CREATE DATABASE IF NOT EXISTS boutique\"", "reglages=$(python3 -c 'import yaml; print(*(f\"{k}={v}\" for k, v in yaml.safe_load(open(\"ci.yml\"))[0][\"env\"].items()))'); cd boutique", "export DB_USERNAME=root DB_PASSWORD=\"$(sed -n 's/^password=//p' ~/.my.cnf)\" $reglages; php vendor/bin/phpunit --filter Balance 2>&1 | grep goûté"], sortie: "goûté sur : mysql" },
      indices: [
        "C'est une variable de ton <code>.env</code> : celle qui dit quel genre de base on emploie.",
        "Elle commence par <code>DB_</code>, comme ses deux voisines, et parle de <em>connexion</em>.",
        "Le nom, deux points, une espace, puis le moteur en minuscules."
      ],
      reussite: "Rouge chez lui aussi, enfin ! Il pousse la petite balance au bout de la table, d'un doigt, comme une arête.",
      trouve: "En CI, on essaie sur le même moteur qu'en vrai. SQLite et MySQL n'ont pas les mêmes règles."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Triée par nom, dit l'huissier. Et chaque âge avec son rayon. » Il y en a trois cents. Si chacun descend à la cave chercher son étiquette, on y sera encore lundi. Elles remonteront toutes ensemble.",
      demande: "Rends la collection de Resources : les âges, chargés avec leur categorie, triés par nom.",
      montre: ["// routes/api.php", "Route::get('/ages', function () {", "    @", "});"],
      reponses: ["return AgeResource::collection(Age::with('categorie')->orderBy('nom')->get());", "return AgeResource::collection(Age::orderBy('nom')->with('categorie')->get());"],
      faux: [
        { t: "return Age::with('categorie')->orderBy('nom')->get();", non: "Tu lui tends le modèle tout nu : prix d'achat, stocks, tout y est. Il sourit. C'est mauvais signe." },
        { t: "return AgeResource::collection(Age::orderBy('nom')->get());", non: "Triée, oui. Mais chacun descend à la cave tout seul : un voyage par gâteau." },
        { t: "return AgeResource::collection(Age::with('categorie')->get());", non: "Dans l'ordre où Frangipane les a sortis du four. Elle-même ne s'y retrouve pas." },
        { t: "return new AgeResource(Age::with('categorie')->orderBy('nom')->get());", non: "Cette façon-là emballe un seul gâteau. Pour plusieurs, la Resource a une méthode." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Http/Resources/AgeResource.php", "public function toArray($request): array { return ['nom' => $this->nom, 'rayon' => $this->categorie->nom]; }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { DB::listen(fn () => $GLOBALS['voyages'] = ($GLOBALS['voyages'] ?? 0) + 1); } }", "@", "// console", "$r = Categorie::create(['nom' => 'Jeunesses']); foreach (['Vingt ans', 'Dix-huit ans', 'Quinze ans'] as $n) Age::create(['nom' => $n, 'categorie_id' => $r->id]);", "$GLOBALS['voyages'] = 0; $dit = json_decode(page('GET /api/ages'), true)['data'] ?? [['nom' => 'pas de paquet', 'rayon' => '']];", "foreach ($dit as $a) echo $a['nom'], ' (', $a['rayon'], \")\\n\"; echo $GLOBALS['voyages'], ' voyages';"], sortie: "Dix-huit ans (Jeunesses)\nQuinze ans (Jeunesses)\nVingt ans (Jeunesses)\n2 voyages" },
      indices: [
        "De l'intérieur vers l'extérieur : d'abord la question à la base, puis l'emballage.",
        "<code>with</code> charge les rayons d'avance, <code>orderBy</code> trie, <code>get</code> va chercher.",
        "L'emballage : <code>AgeResource::collection(…)</code>, avec toute la question dedans."
      ],
      reussite: "L'huissier lit tout, jusqu'au bout, avec le doigt. Puis il sort un papier de sa manche."
    }
  ],
  fin: "« Un âge perdu se remplace. Si la boîte 42 est vide le 21 août, à midi, la maison donnera le sien. — Le mien ? dit Frangipane. — Le vôtre. — Bon. — Et il faudra le dire <em>tout haut</em>. » Elle devient toute blanche. On ne voit plus où finit la farine.",
  acquis: "Tu sais ouvrir une API sans rien montrer de trop, et la goûter sur le vrai moteur.",
  suite: "L'affiche : <em>GRANDE TRAVERSÉE DU LAC, 21 août, midi. 1. On ne se presse pas. 2. Le capitaine a moins de quatre-vingts ans. 3. À bord, chacun a son âge à lui. 4.</em> La suite est sous la confiture. Le capitaine Clapot la relit longtemps. Surtout le 2."
};
