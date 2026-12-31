/* Leçon 12 — « Qui a mangé l'âge du capitaine ? », épisode 12 : d'où vient le montant, une facture ne se relit pas sur l'étiquette, la ligne jamais essayée, la barre de couverture.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Du lait",
  decor: "age-lait",
  decorFin: "age-jardin",
  avant: "Anatole, neuf ans, a pris quatre-vingts ans pour jouer avec son grand-père. Son grand-père en a pris neuf, pour jouer avec lui.",
  debut: "Jeudi, huit heures précises. « <em>L'ai</em> », dit la tortue. « Du lait ! » crie tout le monde. On lui en apporte un bol, puis une casserole. Elle les regarde, l'un après l'autre, et ferme les yeux. M. Demi, lui, veut <em>acheter</em>. Quarante ans, entiers, pour de bon.",
  but: "Un prix qui ne bouge plus une fois payé, et des essais qui passent partout.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Quatre-vingts sucres, dit l'étiquette. M. Demi paie par formulaire. Et dans une case cachée, tout en bas, il a rempli le montant lui-même : cinquante centièmes. « J'ai pensé que ça vous ferait gagner du temps. »",
      demande: "D'où doit venir le montant ?",
      montre: ["return Achat::create([", "    'client_id' => $client->id,", "    'age_id' => $age->id,", "    'date_achat' => now(),", "    'montant' => @,", "]);"],
      choix: [
        { t: "$r->montant", non: "C'est le client qui remplit cette case. M. Demi vient de faire une excellente affaire." },
        { t: "$age->prix_achat", oui: true },
        { t: "'80.00'", non: "Aujourd'hui, c'est vrai. Demain, l'étiquette change, et la caisse chante toujours la même chanson." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function age() { return $this->belongsTo(Age::class); }", "// routes/web.php", "Route::get('/', fn () => csrf_field()); Route::post('/acheter/{age}', function (Request $r, Age $age) { $client = auth()->user();", "@", "});", "// console", "Age::create(['nom' => 'Quarante ans', 'prix_achat' => 80]); comme(User::factory()->create());", "ob_start(); visiter('GET /', 'POST /acheter/1 montant=0.50'); Age::query()->update(['prix_achat' => 100]); visiter('POST /acheter/1 montant=0.50'); ob_end_clean();", "echo Achat::all()->pluck('montant')->implode(', puis '), ' sucres';"], sortie: "80.00, puis 100.00 sucres" },
      indices: [
        "Trois sources possibles : le client, l'étiquette, ta mémoire.",
        "Toute entrée est hostile. Même polie.",
        "On copie le prix que porte le gâteau, à cet instant-là."
      ],
      reussite: "M. Demi paie, en deux fois. Puis il souffle, d'un seul coup, et il a quarante ans <em>partout</em>. Il touche son nez. Il pleure un peu, des deux côtés.",
      trouve: "Un prix vient de notre étiquette, jamais du formulaire. Et on le <em>copie</em> dans l'achat."
    },
    {
      type: "toucher", code: true,
      recit: "L'après-midi, Frangipane change l'étiquette : cent sucres. Et la facture de M. Demi, déjà encadrée au-dessus de son bureau, passe à cent, elle aussi. Toute seule. Dans son cadre.",
      demande: "Touche la ligne qui regarde l'étiquette d'aujourd'hui.",
      choix: [
        { t: "$achat = Achat::with('age')->findOrFail(1);", non: "Elle va chercher la facture, et le gâteau avec. Il n'y a pas de mal à ça." },
        { t: "echo 'Facture numéro ', $achat->id, \"\\n\";", non: "Un numéro ne change jamais." },
        { t: "echo 'Montant : ', $achat->age->prix_achat, \"\\n\";", oui: true },
        { t: "echo 'Merci, et à bientôt';", non: "La politesse n'a pas d'étiquette. Enfin, pas celle-là." }
      ],
      preuve: { lang: "laravel", corrige: "echo 'Montant : ', $achat->montant, \"\\n\";", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function age() { return $this->belongsTo(Age::class); }", "// console", "Achat::create(['client_id' => User::factory()->create()->id, 'age_id' => Age::create(['nom' => 'Quarante ans', 'prix_achat' => 80])->id, 'montant' => 80]); Age::query()->update(['prix_achat' => 100]);", "@"], sortie: "Facture numéro 1\nMontant : 80.00\nMerci, et à bientôt" },
      indices: [
        "Deux tables se ressemblent : l'achat, qui a tout copié, et l'âge, qui change.",
        "Suis les flèches. Laquelle passe par le gâteau pour trouver un prix ?",
        "Le prix payé est écrit dans l'achat lui-même."
      ],
      reussite: "Quatre-vingts, de nouveau, et pour toujours. Une facture, c'est une photo. M. Demi raccroche le cadre. Un peu de travers.",
      trouve: "Une facture se lit dans l'achat, jamais sur l'étiquette du jour."
    },
    {
      type: "toucher",
      recit: "Maître Palais a un nouvel outil. Il regarde passer les essais, et note les lignes où aucun n'est jamais allé. Pour ce service, il n'y a encore qu'un essai : cinq jours.",
      demande: "Quelle ligne personne n'a goûtée ?",
      montre: ["public function prixLocation(Age $age, int $nbJours = 7): string", "{", "    if ($nbJours <= 7) {", "        return $age->prix_location;", "    }", "    return bcadd($age->prix_location, '1.50', 2);", "}"],
      choix: [
        { t: "<code>if ($nbJours &lt;= 7) {</code>", non: "On y passe à chaque fois : il faut bien poser la question." },
        { t: "<code>return $age->prix_location;</code>", non: "Cinq jours, c'est moins de sept : l'essai sort justement par là." },
        { t: "<code>return bcadd($age->prix_location, '1.50', 2);</code>", oui: true }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel boutique > /dev/null; cd boutique; mkdir app/Services", "cat > app/Models/Age.php <<'FIN'", "<?php", "namespace App\\Models;", "class Age extends \\Illuminate\\Database\\Eloquent\\Model { protected $guarded = []; }", "FIN", "cat > app/Services/AgeService.php <<'FIN'", "<?php", "namespace App\\Services;", "use App\\Models\\Age;", "class AgeService", "{", "@", "}", "FIN", "cat > tests/Unit/PrixTest.php <<'FIN'", "<?php", "class PrixTest extends \\Tests\\TestCase { public function test_cinq_jours(): void { $this->assertSame('4.50', (new \\App\\Services\\AgeService)->prixLocation(new \\App\\Models\\Age(['prix_location' => '4.50']), 5)); } }", "FIN", "export XDEBUG_MODE=coverage", "ligne=$(php artisan test --coverage 2>&1 | sed 's/\\x1b\\[[0-9;]*m//g' | sed -nE 's/.*Services\\/AgeService \\.+ ([0-9]+) .*/\\1/p')", "echo \"jamais goûtée : $(sed -n \"${ligne}p\" app/Services/AgeService.php | sed 's/^ *//')\""], sortie: "jamais goûtée : return bcadd($age->prix_location, '1.50', 2);" },
      indices: [
        "Suis l'essai du doigt, avec cinq jours.",
        "Un <code>return</code> arrête tout : ce qui vient après n'est pas lu.",
        "Il faudrait plus de sept jours pour aller plus loin."
      ],
      reussite: "« Dix jours », ajoute Maître Palais au menu. La ligne s'allume. Il la goûte, avec une toute petite cuillère. Elle est bonne.",
      trouve: "La couverture montre les lignes jamais essayées. Elle ne dit pas que les autres sont justes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et si, un jour, on se met à goûter moins ? » On fixe une barre : sous quatre-vingts pour cent, rien ne sort. « Quatre-vingts, répète Frangipane, en regardant ses cloches. C'est un beau nombre. Personne ne me croit. »",
      demande: "Lance les essais d'Artisan avec la mesure, et fais tout échouer sous 80 %.",
      montre: ["# ci.yml, étape « essais »", "@"],
      reponses: ["php artisan test --coverage --min=80", "php artisan test --min=80 --coverage"],
      faux: [
        { t: "php artisan test --coverage", non: "Il mesure, il affiche, et il laisse passer quarante pour cent. Très poliment." },
        { t: "php artisan test --min=80", non: "Quatre-vingts pour cent de quoi ? Il n'a rien mesuré." },
        { t: "php artisan test --coverage=80", non: "La mesure et la barre sont deux options. L'une n'a pas de nombre, l'autre en veut un." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel boutique > /dev/null; cd boutique; export XDEBUG_MODE=coverage", "{", "@", "} > dit 2>&1 && echo \"ça sort\" || echo \"ça reste\"", "sed 's/\\x1b\\[[0-9;]*m//g' dit | grep -o \"Code coverage below expected\""], sortie: "ça reste\nCode coverage below expected" },
      indices: [
        "La commande des essais, puis deux options.",
        "La première demande la mesure : c'est le mot anglais pour « couverture ».",
        "La seconde pose la barre : <code>--min=</code>, et le nombre."
      ],
      reussite: "Rouge. Il manque des essais. Maître Palais desserre sa ceinture d'un cran, et reprend sa fourchette."
    }
  ],
  fin: "Au jardin des thermes, un vieux monsieur à cartable attend sur un banc, un jeu de cartes à la main. En face, un gamin en bretelles attend, les poches pleines de billes. Ils se regardent. « Anatole ? — Papi ? » Un silence. « Bon. On joue à quoi ? — Aux deux. »",
  acquis: "Tu sais figer un prix, et poser une barre qui ne redescend pas.",
  suite: "Frangipane a tout vu, de la fenêtre. Elle épluche un oignon dont la recette n'a pas besoin. « Demain, c'est vendredi, dit Tison. — Et alors ? — Vendredi 13. » Au même moment, un client fait écrire un mot sur un gâteau, au sucre glace. Un tout petit mot, entre deux chevrons."
};
