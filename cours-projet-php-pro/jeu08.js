/* Leçon 8 — « Qui a mangé l'âge du capitaine ? », épisode 8 : integer ou numeric, exists, le droit avant les cases, une exception traduite en 409.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Un certain âge",
  decor: "age-courrier",
  decorFin: "age-chanson",
  avant: "Si la boîte 42 est vide le 21 à midi, la maison donnera l'âge de Frangipane. Et il faudra le dire tout haut.",
  debut: "Dimanche. Les curistes commandent par formulaire. Tu ouvres le courrier. « Je voudrais <em>un certain âge</em>. » « Mettez-m'en douze et demi. » « Moins trois, si possible. » Toute entrée est hostile, dit la leçon. Celles-ci sont surtout vagues.",
  but: "Que rien d'absurde n'arrive jusqu'au four, et que chaque refus reste poli.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Un certain âge », ça ne se met pas au four : il faut un nombre de bougies. Et « douze et demi » non plus. Tison a essayé d'allumer une demi-bougie. Il en a encore mal à la patte.",
      demande: "Quelle règle met-on pour les bougies ?",
      montre: ["public function rules(): array", "{", "    return [", "        'nom' => 'required|string|max:200',", "        'bougies' => '@',", "    ];", "}"],
      choix: [
        { t: "required|string|min:1", non: "« Un certain âge », c'est un texte, et il a plus d'une lettre. Il passe." },
        { t: "required|numeric|min:1", non: "Douze et demi est un nombre. Il passe. Tison cache sa patte." },
        { t: "required|integer|min:1", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Requests/StoreAgeRequest.php", "@", "// console", "$regles = (new \\App\\Http\\Requests\\StoreAgeRequest)->rules();", "foreach (['un certain âge', '12.5', '-3', '30'] as $b) echo $b, ' : ', Validator::make(['nom' => 'x', 'bougies' => $b], $regles)->passes() ? 'au four' : 'refusé', \"\\n\";"], sortie: "un certain âge : refusé\n12.5 : refusé\n-3 : refusé\n30 : au four" },
      indices: [
        "Trois refus à obtenir : un texte, un nombre à virgule, un nombre négatif.",
        "<code>min:1</code> s'occupe du dernier. Les deux autres dépendent du premier mot.",
        "On allume des bougies entières. Le mot anglais y ressemble."
      ],
      reussite: "Une seule commande passe : trente ans, pour le capitaine. C'est dimanche, il renouvelle. « En attendant », précise-t-il.",
      trouve: "<code>numeric</code> accepte les virgules. <code>integer</code>, seulement les nombres entiers."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une dame commande au rayon 7. Il y a quatre rayons. Frangipane a cherché une heure, au cas où. Que le formulaire aille voir lui-même, dans la table <code>categories</code>, avant de déranger quelqu'un.",
      demande: "Complète la règle : ce numéro doit exister, dans la colonne id de cette table.",
      montre: ["'categorie_id' => 'required|@',"],
      reponses: ["exists:categories,id"],
      faux: [
        { t: "in:categories", non: "Il attendrait le mot « categories », écrit en toutes lettres. Aucun rayon ne s'appelle ainsi." },
        { t: "unique:categories,id", non: "C'est le contraire : là, il faudrait que ce numéro n'y soit <em>pas</em> encore." },
        { t: "exists:ages,id", non: "Il cherche parmi les gâteaux. C'est l'étagère qu'on veut." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// console", "foreach (['Enfances', 'Jeunesses', 'Âges mûrs', 'Grands âges'] as $n) $r = Categorie::create(['nom' => $n]); foreach (range(1, 7) as $i) Age::create(['nom' => \"Gâteau $i\", 'categorie_id' => 1]);", "$regles = [", "@", "];", "foreach ([4, 7] as $n) echo \"rayon $n : \", Validator::make(['categorie_id' => $n], $regles)->passes() ? 'il existe' : 'inconnu', \"\\n\";"], sortie: "rayon 4 : il existe\nrayon 7 : inconnu" },
      indices: [
        "Le mot anglais pour « existe », suivi de deux points.",
        "Puis la table, une virgule, et la colonne.",
        "La table est au pluriel, sans accent."
      ],
      reussite: "« Le rayon choisi n'existe pas. » La dame est un peu vexée. Elle avait confondu avec le quai 7.",
      trouve: "<code>exists:table,colonne</code> : la règle va voir dans la base."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un passant, sans compte, envoie le formulaire des vendeurs. Il ne l'a même pas rempli. Avant de lire les cases, la Form Request se pose une autre question : a-t-il le droit d'écrire ici ?",
      demande: "Quel code reçoit-il ?",
      montre: ["public function authorize(): bool", "{", "    return $this->user()?->can('gerer-catalogue') ?? false;", "}", "", "public function rules(): array", "{", "    return ['nom' => 'required'];", "}"],
      reponses: ["403"],
      faux: [
        { t: "422", non: "Ça viendrait après. On ne corrige pas les cases de quelqu'un qui n'a pas le droit d'écrire." },
        { t: "500", non: "Personne n'est connecté, mais rien ne tombe : <code>?-></code> s'arrête à temps, et <code>??</code> répond à sa place." },
        { t: "200", non: "Il n'a ni compte, ni droit, ni gâteau. Il ne peut pas repartir avec un « c'est fait »." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Requests/StoreAgeRequest.php", "@", "// routes/api.php", "Route::post('/ages', fn (\\App\\Http\\Requests\\StoreAgeRequest $r) => 'cuit');", "// console", "echo Visiteur::demander('POST', '/api/ages', '{}')[0];"] },
      indices: [
        "Sans personne de connecté, <code>$this->user()</code> est vide, et le tout vaut <code>false</code>.",
        "Pas le droit : la requête s'arrête là, sans lire les cases.",
        "C'est le code de « interdit ». Il commence par 4, et finit par 3."
      ],
      reussite: "« Interdit. » Le passant passe. C'est son métier.",
      trouve: "<code>authorize()</code> d'abord, <code>rules()</code> ensuite : 403, puis 422."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les demoiselles Jumelin veulent deux fois six ans. Il en reste un. Ce n'est ni une faute de frappe, ni un secret : c'est un <em>conflit</em>. L'exception le dit très bien, en français. Reste à la traduire, une fois pour toutes.",
      demande: "Réponds en JSON : erreur vaut le message de $ex. Avec le code du conflit.",
      montre: ["// bootstrap/app.php", "->withExceptions(function (Exceptions $e) {", "    $e->render(fn (StockInsuffisantException $ex) =>", "        @);", "})"],
      reponses: ["response()->json(['erreur' => $ex->getMessage()], 409)"],
      faux: [
        { t: "response()->json(['erreur' => $ex->getMessage()])", non: "Un 200 : « c'est fait ». Rien n'est fait, et elles sont deux à attendre." },
        { t: "response()->json(['erreur' => $ex->getMessage()], 404)", non: "« Ça n'existe pas. » Si, ça existe. Il n'en reste plus, c'est autre chose." },
        { t: "response()->json(['erreur' => $ex->getTraceAsString()], 409)", non: "Toute la plomberie de la maison, étalée devant les demoiselles. Un message suffit." },
        { t: "response()->json(['erreur' => $ex], 409)", non: "Tu ranges l'exception entière dans la case. Le JSON n'en voit rien : deux accolades vides." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Exceptions/StockInsuffisantException.php", "class StockInsuffisantException extends \\RuntimeException {}", "// routes/api.php", "Route::post('/louer', fn () => throw new StockInsuffisantException('Il ne reste qu\\'un seul « six ans »'));", "// bootstrap/app.php", "use Illuminate\\Foundation\\Configuration\\Exceptions;", "return Illuminate\\Foundation\\Application::configure(basePath: dirname(__DIR__))->withRouting(web: __DIR__.'/../routes/web.php', api: __DIR__.'/../routes/api.php')->withMiddleware(fn () => null)", "@", "->create();", "// console", "visiter('POST /api/louer {}');"], sortie: "409 {\"erreur\":\"Il ne reste qu'un seul « six ans »\"}" },
      indices: [
        "Le même outil qu'à <code>/health</code> : une réponse JSON, avec son code en second.",
        "Le message d'une exception se demande avec <code>getMessage()</code>.",
        "Le conflit : 400 et quelques, juste avant 410."
      ],
      reussite: "« Il ne reste qu'un seul six ans », lit la première. « Il ne reste qu'un seul six ans », lit la seconde, à la même seconde. Elles prendront trois jours chacune."
    }
  ],
  fin: "Le soir, la tortue chantonne, tournée vers le lac. Un vieil air de marin, avec un couplet qu'on ne chante pas devant les enfants. « C'est joli, dit Frangipane. Où a-t-elle appris ça ? » Le capitaine devient tout rouge. « À l'école, sûrement. »",
  acquis: "Tu sais refuser ce qui n'a pas de sens, dans le bon ordre, avec le bon code.",
  suite: "À trois heures du matin, quelqu'un essaie d'entrer dans la page de la boîte 42. Trois essais. Trois fois le même mot de passe. Frangipane lit le registre : « <em>laitue</em> ». On se regarde. « Le voleur a un faible », dit Tison."
};
