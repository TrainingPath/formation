/* Leçon 5 — « Qui a mangé l'âge du capitaine ? », épisode 5 : lire un accesseur, la liste $fillable, create() et non make(), écrire une portée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Bien conservé",
  decor: "age-gateaux",
  decorFin: "age-blague",
  avant: "Le vieux monsieur à la marelle loue quatre-vingts ans, signe « A. », paie en billes, et revient mercredi.",
  debut: "Jeudi. Il reste six jours avant mercredi, et personne n'a envie d'attendre. Les tables gardent, mais elles ne disent rien. Tu leur donnes des modèles, qui savent répondre. Et un essai pour chaque réponse, tout de suite : Maître Palais regarde.",
  but: "Des modèles qui connaissent la règle, et des essais qui la surveillent.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On peut louer un âge s'il en reste au rayon. Cette règle, tu ne l'écris qu'une fois, dans le modèle. Laravel en fait une fausse colonne, qui se lit comme les autres, avec un nom de colonne.",
      demande: "Comment la lit-on ?",
      montre: ["// app/Models/Age.php", "public function getEstLouableAttribute(): bool", "{", "    return $this->stock_location > 0;", "}", "", "// routes/web.php", "Route::get('/age/{age}', fn (Age $age) =>", "    $age->@ ? 'à louer' : 'déjà sorti');"],
      reponses: ["est_louable"],
      faux: [
        { t: "getEstLouableAttribute", non: "C'est le nom de la méthode, en entier. Une colonne porte un nom plus court." },
        { t: "est_louable()", non: "Avec des parenthèses, on appelle une méthode. Il n'y en a aucune de ce nom." },
        { t: "louable", non: "Presque. Garde tout ce qu'il y a entre <code>get</code> et <code>Attribute</code>." },
        { t: "estLouable", marche: true, non: "Laravel devine, par gentillesse. Mais une colonne s'écrit avec un tiret bas, et celle-ci veut passer pour une colonne." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "protected $guarded = [];", "@", "// console", "Age::create(['nom' => 'Trente ans', 'stock_location' => 3]); Age::create(['nom' => 'Vingt ans', 'stock_location' => 0]);", "visiter('GET /age/1', 'GET /age/2');"], sortie: "à louer\ndéjà sorti" },
      indices: [
        "On enlève <code>get</code> au début, et <code>Attribute</code> à la fin.",
        "Il reste deux mots collés. Une colonne ne les colle pas.",
        "En minuscules, avec un tiret bas entre les deux."
      ],
      reussite: "Frangipane interroge les gâteaux, un par un. Ils répondent. Elle rosit un peu : elle leur parlait déjà, avant, mais ils ne disaient rien.",
      trouve: "<code>getEstLouableAttribute()</code> se lit <code>est_louable</code>, comme une colonne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "M. Demi veut que son rayon porte le numéro 99. Le numéro est automatique ? Il l'a glissé dans le formulaire quand même, tout petit, entre deux cases. Mais le modèle a une liste d'invités.",
      demande: "Le rayon est le premier de la table. Qu'est-ce qui s'affiche ?",
      montre: ["class Categorie extends Model", "{", "    protected $fillable = ['nom'];", "}", "", "$rayon = Categorie::create(['id' => 99, 'nom' => 'Compta']);", "echo $rayon->id;"],
      reponses: ["1"],
      faux: [
        { t: "99", non: "C'est ce qu'il a demandé. Mais <code>id</code> n'est pas sur la liste : sa demande est tombée, sans un bruit." },
        { t: "Compta", non: "Ça, c'est le nom. On affiche le numéro." },
        { t: "0", non: "La base compte à partir de un, comme les gens." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "// console", "@"] },
      indices: [
        "<code>$fillable</code> dit quels champs on a le droit de remplir d'un coup.",
        "Un seul y figure. L'autre est ignoré.",
        "Sans numéro imposé, la base donne le sien : le premier."
      ],
      reussite: "M. Demi relit son formulaire, des deux côtés. « Il doit y avoir une erreur. » Il n'y en a pas.",
      trouve: "<code>$fillable</code> : seuls ces champs se remplissent d'un coup. Le reste est ignoré, sans un mot."
    },
    {
      type: "toucher", code: true,
      recit: "Maître Palais pose un gâteau en plâtre au rayon, et lance la recherche. Elle doit en trouver un. Elle en trouve zéro. Il regarde sous l'assiette, puis dans sa manche.",
      demande: "Quelle méthode met vraiment le gâteau dans la base ?",
      montre: ["public function test_trouve_ceux_qu_on_peut_louer(): void", "{", "    Age::factory()->@(['stock_location' => 3]);", "", "    $this->assertCount(1, Age::louables()->get());", "}"],
      choix: [
        { t: "make", non: "Il fabrique le gâteau en l'air. Très joli. Mais la recherche, elle, regarde dans la table." },
        { t: "create", oui: true },
        { t: "definition", non: "Ça, c'est la recette. Une recette n'a jamais rempli un rayon." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// database/factories/AgeFactory.php", "class AgeFactory extends Factory { protected $model = \\App\\Models\\Age::class; public function definition(): array { return ['nom' => 'Âge en plâtre', 'bougies' => 20, 'prix_location' => 4.5, 'prix_achat' => 80, 'stock_location' => 1, 'stock_vente' => 1]; } }", "// tests/Feature/AgeTest.php", "use RefreshDatabase;", "@", "// console", "essayer('avec ce gâteau-là');"], sortie: "avec ce gâteau-là : vert" },
      indices: [
        "L'une fabrique en mémoire, l'autre enregistre.",
        "<code>louables()</code> pose une question à la base, pas à la mémoire.",
        "Il faut donc que la ligne existe pour de vrai."
      ],
      reussite: "Un gâteau posé, un gâteau trouvé. Maître Palais plie sa serviette verte en forme d'oiseau. « C'est bon signe », dit Frangipane. « C'est un cygne », dit Tison.",
      trouve: "<code>make()</code> fabrique en l'air, <code>create()</code> enregistre. Pour chercher dans la base, il faut enregistrer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le vieux monsieur. Dans trois cents lignes, tu ne veux que les Grands âges : quatre-vingts bougies, ou plus. Et tu veux pouvoir le redemander demain, en deux mots.",
      demande: "Écris la portée publique grandsAges : dans $q, garde les lignes dont bougies vaut 80 ou plus.",
      montre: ["class Age extends Model", "{", "    @", "}", "", "// ailleurs : Age::grandsAges()->get()"],
      reponses: ["public function scopeGrandsAges($q)\n{\n    return $q->where('bougies', '>=', 80);\n}", "public function scopeGrandsAges(Builder $q): Builder\n{\n    return $q->where('bougies', '>=', 80);\n}", "public function scopeGrandsAges(Builder $q): void\n{\n    $q->where('bougies', '>=', 80);\n}", "public function scopeGrandsAges($q)\n{\n    $q->where('bougies', '>=', 80);\n}"],
      faux: [
        { t: "public function grandsAges($q)\n{\n    return $q->where('bougies', '>=', 80);\n}", non: "Laravel la cherche sous un nom plus long : il manque un mot anglais devant. À l'appel, il le retire tout seul." },
        { t: "public function scopeGrandsAges($q)\n{\n    return $q->where('bougies', '>', 80);\n}", non: "Strictement plus de quatre-vingts. Notre bonhomme en a tout juste quatre-vingts : il passe au travers." },
        { t: "public function scopeGrandsAges($q)\n{\n    return Age::where('bougies', '>=', 80);\n}", non: "Tu repars de zéro : tout ce qu'on avait déjà demandé est oublié. Continue la question <code>$q</code> qu'on te donne." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "@", "// console", "foreach ([20 => 'Vingt ans', 79 => 'Presque', 80 => 'Quatre-vingts ans', 100 => 'Cent ans'] as $b => $n) DB::table('ages')->insert(['nom' => $n, 'bougies' => $b]);", "echo Age::grandsAges()->pluck('nom')->implode(', '), \"\\n\", Age::where('bougies', '<', 90)->grandsAges()->pluck('nom')->implode(', ');"], sortie: "Quatre-vingts ans, Cent ans\nQuatre-vingts ans" },
      indices: [
        "Une portée porte un nom en deux parts : un mot anglais, toujours le même, puis le tien avec une majuscule.",
        "Elle reçoit la question, y ajoute une condition, et la rend.",
        "<code>where</code> prend trois morceaux : la colonne, la comparaison, le nombre."
      ],
      reussite: "Un seul nom, tous les mercredis : A. Personne d'autre, jamais. Frangipane regarde ses douze cloches. « Les gens n'en veulent pas », dit-elle."
    }
  ],
  fin: "Le capitaine passe. « Toujours rien ? » Il s'assied près du poêle, et raconte une blague à la tortue : « Une tortue se fait attaquer par deux escargots. Le gendarme lui dit : racontez. Elle répond : je ne sais pas, tout est allé si vite ! » Elle le regarde. Elle ne rit pas. Elle ne rit jamais.",
  acquis: "Tu sais donner la parole à un modèle, et surveiller ce qu'il dit.",
  suite: "« Depuis quand Vitesse a-t-elle des lunettes ? » demande Tison. « Depuis qu'elle voit moins bien », dit Frangipane. C'est logique. La clochette tinte. Un petit garçon pose une bille sur le comptoir. Puis une autre. Puis une autre. « C'est pour quatre-vingts ans, s'il vous plaît. »"
};
