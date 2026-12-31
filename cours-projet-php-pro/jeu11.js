/* Leçon 11 — « Qui a mangé l'âge du capitaine ? », épisode 11 : une exception étouffée n'annule rien, un verrou sans transaction ne tient pas, rediriger après un POST, lockForUpdate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Entre deux âges",
  decor: "age-demi",
  decorFin: "age-file",
  avant: "M. Demi rendait quarante ans pour en prendre soixante, entre deux trains. Au milieu du souffle, il a toussé.",
  debut: "Mercredi. À gauche, M. Demi a quarante ans. À droite, il en a soixante. La couture passe par le nez. « Vous êtes entre deux âges », dit le docteur. Ici, on souffle tout, ou l'on ne souffle rien. Et dans la file, ce matin, il y a du monde.",
  but: "Que plus personne ne reste au milieu, même en venant à deux.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu avais pourtant mis une transaction : tout, ou rien. Mais M. Demi est poli. Il a étouffé sa toux dans son mouchoir. La transaction n'a rien entendu. Pour elle, tout s'est bien passé.",
      demande: "Touche la ligne qui étouffe l'erreur.",
      choix: [
        { t: "DB::transaction(function () use ($age) {", non: "Elle ouvre le tout-ou-rien. Elle fera son travail, si on la prévient." },
        { t: "    try { $age->decrement('stock_location'); souffler(); }", non: "On prend le gâteau, on souffle, et ça tousse. Il fallait bien essayer." },
        { t: "    catch (Toux $t) { /* dans le mouchoir */ }", oui: true },
        { t: "});", non: "Elle referme. Comme personne n'a crié, elle valide." }
      ],
      preuve: { lang: "laravel", corrige: "    catch (Toux $t) { throw $t; }", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// console", "class Toux extends Exception {} function souffler() { throw new Toux('atchoum'); }", "$age = Age::create(['nom' => 'Soixante ans', 'stock_location' => 1]);", "try {", "@", "} catch (Toux $t) { echo \"On a entendu la toux.\\n\"; }", "echo $age->fresh()->stock_location, ' gâteau au rayon';"], sortie: "On a entendu la toux.\n1 gâteau au rayon" },
      indices: [
        "La transaction annule tout quand une erreur <em>sort</em>.",
        "Ici, l'erreur est attrapée avant de sortir. Et on n'en fait rien.",
        "Cherche les accolades où il ne se passe rien."
      ],
      reussite: "L'erreur sort, la transaction défait tout, et M. Demi retrouve quarante ans des deux côtés. Il se palpe le nez. « Il était de ce côté-ci ? »",
      trouve: "<code>DB::transaction</code> n'annule que si l'exception <em>sort</em>. On ne l'étouffe pas dedans."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Les demoiselles Jumelin sont nées à la même seconde, et font tout à la même seconde. Il reste un seul « six ans ». Tu as posé un verrou. Mais pas de transaction autour : tu allais vite.",
      demande: "Elles cliquent ensemble. Combien de fiches au registre ?",
      montre: ["$age = Age::where('nom', 'Six ans')", "    ->lockForUpdate()->firstOrFail();", "", "if ($age->stock_location <= 0) {", "    throw new StockInsuffisantException('Plus de stock');", "}", "$age->update(['stock_location' => $age->stock_location - 1]);", "Location::create(['client_id' => $qui, 'age_id' => $age->id]);"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "Un verrou tient jusqu'à la fin de la transaction. Et la transaction, où est-elle ? Il se rouvre aussitôt." },
        { t: "0", non: "Personne ne les arrête. Elles ont lu « il en reste un », toutes les deux." }
      ],
      preuve: { lang: "laravel", dans: ["// mysql", "// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Location.php", "protected $guarded = []; public function age() { return $this->belongsTo(Age::class); }", "// app/Exceptions/StockInsuffisantException.php", "class StockInsuffisantException extends \\RuntimeException {}", "// console", "foreach ([1, 2] as $i) User::factory()->create(); Age::create(['nom' => 'Six ans', 'stock_location' => 1]);", "$louer = fn ($qui) => function () use ($qui) {", "@", "};", "ensemble($louer(1), $louer(2)); echo Location::count();"] },
      indices: [
        "Combien de temps dure un verrou ? Autant que la transaction qui l'entoure.",
        "Sans transaction, il se rouvre dès que la ligne est lue.",
        "La seconde demoiselle lit donc la même chose que la première."
      ],
      reussite: "Deux fiches, un seul gâteau. Elles soufflent dessus ensemble. Elles ont maintenant trois ans chacune, et très envie de tout toucher.",
      trouve: "Un verrou dure autant que sa transaction. Sans transaction, il ne dure rien."
    },
    {
      type: "toucher", code: true,
      recit: "Un vieux monsieur en bretelles loue neuf ans, « pour les billes ». La page de merci est si jolie qu'il l'actualise. Deux fois. Le voilà avec trois locations, et l'air inquiet.",
      demande: "Que rend-on, pour qu'actualiser ne reloue rien ?",
      montre: ["Route::post('/louer/{age}', function (Age $age) {", "    Location::create(['age_id' => $age->id]);", "", "    return @;", "});"],
      choix: [
        { t: "view('merci')", non: "Jolie page. Mais c'est la réponse à un envoi : en l'actualisant, il renvoie tout." },
        { t: "redirect('/mes-ages')", oui: true },
        { t: "response('Merci !', 201)", non: "Le bon nombre pour « créé ». Et chaque fois qu'il actualise, on crée." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Location.php", "protected $guarded = []; public function age() { return $this->belongsTo(Age::class); }", "{{-- resources/views/merci.blade.php --}}", "<p>Merci !</p>", "// routes/web.php", "@", "Route::get('/mes-ages', fn () => 'vos âges'); Route::get('/', fn () => csrf_field());", "// console", "Age::create(['nom' => 'Neuf ans', 'stock_location' => 3]);", "ob_start(); visiter('GET /', 'POST /louer/1', 'ACTUALISER', 'ACTUALISER'); ob_end_clean(); echo Location::count(), ' location';"], sortie: "1 location" },
      indices: [
        "Actualiser refait la dernière demande du navigateur. Laquelle était-ce ?",
        "Il faut que sa dernière demande soit une simple lecture.",
        "On lui répond donc : « va plutôt voir là-bas »."
      ],
      reussite: "Il actualise tant qu'il veut : il ne fait que relire sa liste. Il s'appelle Gaston. Il demande où l'on trouve des billes.",
      trouve: "Après un <code>POST</code> réussi, on redirige. Actualiser ne renvoie plus rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette fois, la transaction est autour, et le verrou va dedans. La première arrivée tient la ligne. L'autre attend, la main sur la poignée, et ne lit le stock qu'après.",
      demande: "Range dans $age la ligne $id, verrouillée jusqu'à la fin. Ou une erreur, si elle n'existe pas.",
      montre: ["return DB::transaction(function () use ($client, $id) {", "    @", "    if ($age->stock_location <= 0) {", "        throw new StockInsuffisantException('Plus de stock');", "    }", "    $age->decrement('stock_location');", "    return Location::create(['client_id' => $client, 'age_id' => $id]);", "});"],
      reponses: ["$age = Age::where('id', $id)->lockForUpdate()->firstOrFail();", "$age = Age::lockForUpdate()->findOrFail($id);", "$age = Age::lockForUpdate()->where('id', $id)->firstOrFail();"],
      faux: [
        { t: "$age = Age::where('id', $id)->firstOrFail();", non: "Elles lisent « un » toutes les deux. La base finit par refuser de descendre sous zéro, et la seconde demoiselle reçoit une page d'erreur." },
        { t: "$age = Age::where('id', $id)->firstOrFail()->lockForUpdate();", non: "Trop tard : tu as déjà le gâteau en main. Le verrou se pose sur la <em>question</em>, avant la réponse." },
        { t: "$age = Age::lockForUpdate()->find($id);", marche: true, non: "Le verrou y est. Mais si le numéro n'existe pas, <code>find</code> rend <code>null</code>, et l'on tombe une ligne plus bas." }
      ],
      preuve: { lang: "laravel", dans: ["// mysql", "// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Location.php", "protected $guarded = []; public function age() { return $this->belongsTo(Age::class); }", "// app/Exceptions/StockInsuffisantException.php", "class StockInsuffisantException extends \\RuntimeException {}", "// app/Services/AgeService.php", "public function louer(int $client, int $id): Location {", "@", "}", "// console", "foreach ([1, 2] as $i) User::factory()->create(); $id = Age::create(['nom' => 'Six ans', 'stock_location' => 1])->id;", "$une = fn ($n) => function () use ($n, $id) { try { (new AgeService)->louer($n, $id); } catch (Exception $e) { file_put_contents('dit', strtok($e->getMessage(), ':')); } };", "ensemble($une(1), $une(2));", "echo Location::count(), ' fiche. L\\'autre entend : « ', @file_get_contents('dit'), ' »';"], sortie: "1 fiche. L'autre entend : « Plus de stock »" },
      indices: [
        "Trois maillons : la question, le verrou, la réponse.",
        "Le verrou s'appelle <code>lockForUpdate()</code>, et se place avant d'aller chercher.",
        "Pour finir, la recherche qui lève une erreur quand elle ne trouve rien."
      ],
      reussite: "Une fiche. L'autre demoiselle entend : « Plus de stock. » C'est la première seconde de leur vie qu'elles ne passent pas ensemble. Elles trouvent ça intéressant."
    }
  ],
  fin: "Mercredi, c'est aussi le jour d'Anatole. Il vient chercher ses quatre-vingts ans, pour les cartes. Gaston sort juste avant lui, neuf ans sous le bras. Ils se tiennent la porte. Ils se disent merci. « Vous croyez qu'ils se connaissent ? » demande Tison.",
  acquis: "Tu sais louer sans rester au milieu, même quand deux personnes arrivent ensemble.",
  suite: "Frangipane a posé son fouet. « Quatre-vingts ans pour le petit. Neuf ans pour le grand. Chacun pour faire plaisir à l'autre. » Elle regarde la pendule. « Ils vont se chercher toute la semaine. » Près du poêle, la bouche de la tortue commence à s'ouvrir. C'est pour demain."
};
