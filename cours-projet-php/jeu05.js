/* Leçon 5 — « Chut, elle dort », épisode 5 : le motif de like, sum sur l'autre stock, get pour envoyer la requête, un scope.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Clairon, huit mois",
  decor: "chut-berceau",
  decorFin: "chut-escalier",
  avant: "À Chut, même l'orchestre joue sans un son. Tison a commencé une histoire drôle. On ne l'a pas laissé finir.",
  debut: "Lundi. Clairon a une voix de trompette. Ses parents, les Duvet, dorment une nuit sur quatre. « Un silence, vite, n'importe lequel. » Mais chaque fois qu'on interroge la base, Tic descend à la cave, et la troisième marche fait <em>grouic</em>. Une question, un <em>grouic</em>. Il va falloir bien choisir ses questions.",
  but: "Trouver le bon bocal, en posant le moins de questions possible.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Clairon se calme quand il neige. Au catalogue, il y a trois neiges : <em>Première neige</em>, <em>Neige la nuit</em>, et <em>La neige du dimanche</em>.",
      demande: "Quel motif les trouve toutes les trois ?",
      montre: ["echo Silence::where('titre', 'like', '@')->count();"],
      choix: [
        { t: "neige%", non: "Celui-là veut la neige tout au début. Il n'en trouve qu'une." },
        { t: "%neige%", oui: true },
        { t: "neige", non: "Sans <code>%</code>, il cherche un silence qui s'appelle <em>neige</em>, et rien d'autre." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "foreach (['Première neige', 'Neige la nuit', 'La neige du dimanche', 'Bibliothèque'] as $t) Silence::create(['titre' => $t]);", "@"], sortie: "3" },
      indices: [
        "<code>%</code> remplace n'importe quoi. Même rien du tout.",
        "La neige est parfois au début, parfois au milieu, parfois à la fin.",
        "Il en faut donc un de chaque côté."
      ],
      reussite: "Trois d'un coup, un seul <em>grouic</em>. Le père choisit <em>Neige la nuit</em>. « Ça ne lui fera pas mal ? — Au contraire. Il pourra crier tant qu'il veut, dit Molleton. C'est une chance, dans cette ville. »",
      trouve: "<code>like '%neige%'</code> : le mot, n'importe où dans le texte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Molleton veut savoir combien de bocaux il lui reste <em>à vendre</em>, parmi les silences que l'on peut <em>louer</em>. Il relit sa phrase deux fois. Elle est juste.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["//              vente location", "// Neige la nuit  2      0", "// Bibliothèque   4      3", "// Gêné           1      5", "echo Silence::where('stock_location', '>', 0)->sum('stock_vente');"],
      reponses: ["5"],
      faux: [
        { t: "8", non: "Tu as additionné ce qu'on <em>loue</em>. La somme porte sur l'autre colonne." },
        { t: "7", non: "<em>Neige la nuit</em> n'est plus à louer : le filtre l'a mise de côté, avec ses deux bocaux à vendre." },
        { t: "2", non: "Ça, c'est le nombre de lignes. <code>sum</code> additionne ce qu'il y a dedans." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "foreach ([['Neige la nuit', 2, 0], ['Bibliothèque', 4, 3], ['Gêné', 1, 5]] as [$t, $v, $l]) Silence::create(['titre' => $t, 'stock_vente' => $v, 'stock_location' => $l]);", "@"] },
      indices: [
        "D'abord le filtre : qui a encore quelque chose à louer ?",
        "Il reste deux lignes. Maintenant, regarde l'<em>autre</em> colonne.",
        "Quatre, et un."
      ],
      reussite: "Cinq. Le filtre regarde un rayon, la somme en compte un autre. C'est permis. Il faut juste savoir ce qu'on demande. Dehors, les Duvet dévissent le couvercle.",
      trouve: "<code>count</code>, <code>sum</code>, <code>avg</code> : la base calcule, et ne renvoie qu'un nombre."
    },
    {
      type: "toucher", code: true,
      recit: "Clairon devient tout rouge. Il ouvre une bouche immense. Rien. Il s'arrête, surpris. Il recommence. Rien. Ses parents s'assoient par terre. Au comptoir, la liste du jour ne veut pas venir : la phrase n'est pas finie.",
      demande: "Que faut-il au bout, pour avoir tous les résultats ?",
      montre: ["$liste = Silence::where('stock_location', '>', 0)->orderBy('prix_location')@;", "foreach ($liste as $silence) echo $silence->titre, ' ';"],
      choix: [
        { t: "->count()", non: "Voilà un nombre. On ne parcourt pas un nombre : la boucle ne trouve rien à dire." },
        { t: "->get()", oui: true },
        { t: "->all()", non: "<code>all()</code> se demande au modèle, et prend tout, sans condition. Ici, la phrase est déjà commencée." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "foreach ([['Bibliothèque', 6, 3], ['Gêné', 2.5, 5], ['Adieu', 1, 0]] as [$t, $p, $l]) Silence::create(['titre' => $t, 'prix_location' => $p, 'stock_location' => $l]);", "@"], sortie: "Gêné Bibliothèque" },
      indices: [
        "Pour l'instant, on a rédigé la question. Personne ne l'a envoyée.",
        "Trois mots l'envoient : un pour tout, un pour le premier, un pour compter.",
        "« Obtenir », en anglais."
      ],
      reussite: "Tant qu'on n'a pas dit <code>get()</code>, c'est une liste de courses. Ce ne sont pas les courses. <em>Grouic.</em> Une seule fois.",
      trouve: "Une requête se construit sans rien faire. <code>get()</code>, <code>first()</code> ou <code>count()</code> l'envoient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Ceux qu'on peut louer. » Tu l'as déjà écrit trois fois ce matin. On lui donne un nom, une fois pour toutes, dans le modèle. Ensuite, on dira <code>Silence::louables()</code>.",
      demande: "Complète : ceux dont le stock de location est supérieur à zéro.",
      montre: ["// app/Models/Silence.php", "public function scopeLouables($query)", "{", "    @", "}"],
      reponses: ["return $query->where('stock_location', '>', 0);", "$query->where('stock_location', '>', 0);"],
      faux: [
        { t: "return $query->where('stock_vente', '>', 0);", non: "Ça, ce sont ceux qu'on peut <em>vendre</em>. Il y a pourtant deux pancartes." },
        { t: "return $query->where('stock_location', '>=', 0);", non: "Zéro aussi ? Alors tout le monde passe, même les étagères vides." },
        { t: "return Silence::where('stock_location', '>', 0);", non: "Tu recommences une question à zéro. Tout ce qu'on avait demandé avant est perdu. Continue celle qu'on te tend." },
        { t: "return $query->get();", non: "Tu l'envoies tout de suite, et sans condition. Un scope <em>ajoute</em> quelque chose à la question." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// console", "foreach ([['Neige la nuit', 2, 0], ['Première neige', 0, 3], ['Bibliothèque', 1, 5]] as [$t, $v, $l]) Silence::create(['titre' => $t, 'stock_vente' => $v, 'stock_location' => $l]);", "echo Silence::where('titre', 'like', '%neige%')->louables()->pluck('titre')->implode(', ');"], sortie: "Première neige" },
      indices: [
        "On te tend une question déjà commencée : <code>$query</code>. Ajoute-lui une condition.",
        "Une colonne, un signe, une valeur.",
        "<code>return $query->where('…', '…', …);</code>"
      ],
      reussite: "<code>Silence::louables()->get()</code>. Ça se lit à voix haute. Enfin, à voix basse."
    }
  ],
  fin: "Le soir, Mme Duvet revient, toute seule. « Il dort. » Elle a l'air contente. Puis moins. « C'est drôle. Il fait des bulles, et je ne sais plus ce qu'il raconte. » Sur le pas de la porte, Tison recommence : « C'est un dragon… » Plus un bruit. Tiens. Même la colline.",
  acquis: "Tu sais filtrer, additionner, nommer une condition, et envoyer la question.",
  suite: "À minuit, Maître Molleton descend au puits, remplir ses bocaux. Il remonte au bout d'une minute. Les bocaux sont vides. Il s'assoit sur la troisième marche. <em>Grouic.</em> « Dix-sept, dit-il. Sur vingt et une, il n'en reste que dix-sept de mouillées. »"
};
