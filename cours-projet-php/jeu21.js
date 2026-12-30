/* Leçon 21 — « Chut, elle dort », épisode 21 : la transaction et son exception sous la foule, un rôle parmi trois, compter dans la base, la route /bonsoir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Midi",
  decor: "chut-fanfare",
  decorFin: "chut-nuit",
  avant: "Elle ne dort pas, et tu as promis de te taire. Quant à l'histoire de Tison, elle n'a toujours pas de fin : un dragon ronfle si fort qu'il se réveille lui-même, et il va voir une magicienne.",
  debut: "Mercredi, midi. Trois cents trompettes, quatre-vingts tambours, et le roi, sur un cheval qui fait <em>clop !</em> Toute la ville est là, un coussin sur chaque oreille. Au fond de sa poche, Maestro Tacet serre un bocal, sans l'ouvrir. Le tambour-major Boucan lève sa canne. Il sourit. Il adore son métier !",
  but: "Tenir le comptoir jusqu'au bout, et écrire la toute dernière ligne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le puits est à sec. Trois cents demandes arrivent dans la même seconde. Tic ne tremble pas : il fait exactement ce que tu lui as écrit. Vérifier, puis louer, dans une transaction.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// 300 demandes, 0 bocal", "$refus = 0;", "foreach (range(1, 300) as $n) {", "    try {", "        $service->louer($client->id, $silence->id);", "    } catch (StockInsuffisantException $e) { $refus++; }", "}", "echo $refus, ' refus, ', Location::count(), ' fiche';"],
      reponses: ["300 refus, 0 fiche"],
      faux: [
        { t: "0 refus, 300 fiche", non: "Trois cents silences, avec zéro bocal ? Le service vérifie <em>d'abord</em>." },
        { t: "300 refus, 300 fiche", non: "Trois cents fiches fantômes ? L'exception part avant qu'on écrive. Et sinon, la transaction effacerait tout." },
        { t: "1 refus, 0 fiche", non: "Le <code>try</code> est <em>dans</em> la boucle : après un refus, on passe à la trompette suivante." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "// app/Exceptions/StockInsuffisantException.php", "class StockInsuffisantException extends \\Exception {}", "// app/Services/LocationService.php", "class LocationService { public function louer(int $idClient, int $idSilence): void { DB::transaction(function () use ($idClient, $idSilence) { $silence = Silence::findOrFail($idSilence); if ($silence->stock_location <= 0) throw new StockInsuffisantException('Plus de silence'); Location::create(['client_id' => $idClient, 'silence_id' => $idSilence, 'date_debut' => now(), 'nb_jours' => 7]); $silence->decrement('stock_location'); }); } }", "// console", "$service = app(LocationService::class); $client = User::factory()->create(); $silence = Silence::create(['titre' => 'Grand Silence', 'stock_location' => 0]);", "@"] },
      indices: [
        "Zéro bocal : que fait le service, à chaque fois ?",
        "Il lève l'exception, et la boucle continue.",
        "Trois cents fois. Et rien n'a été écrit."
      ],
      reussite: "Pas une fantôme. Le comptoir a tenu ! Et la fanfare souffle : <strong>TARATATA !</strong> La ville ferme les yeux. <em>RRRRON… PFIOU</em>, fait la colline, plus fort que trois cents trompettes. « Elle dort ! Elle <em>ronfle</em> ! »",
      trouve: "Vérifier, puis écrire, dans une transaction : même trois cents à la fois, la base reste juste."
    },
    {
      type: "toucher", code: true,
      recit: "« <strong>Je ne ronfle PAS !</strong> » Les trompettes s'arrêtent. Baliverne plaque une patte sur sa bouche. Elle avait tout supporté, sauf <em>ça</em>. Mme Pincelèvres ouvre son carnet. « Un bruit, dit-elle. Au nom de… de qui ? » Elle n'est même pas inscrite !",
      demande: "On l'inscrit. Avec quel rôle ?",
      montre: ["$elle = User::create([", "    'name' => 'Baliverne',", "    'email' => 'colline@chut',", "    'password' => 'encore une page',", "    'role' => @,", "]);"],
      choix: [
        { t: "Role::ADMINISTRATEUR", non: "Elle a de l'autorité, c'est vrai ! Mais ici, tout le monde commence client. Même les collines." },
        { t: "Role::CLIENT", oui: true },
        { t: "'dragonne'", non: "L'enum ne connaît que trois badges. Celui-là n'existe pas, et tout s'arrête." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "// console", "foreach (array_chunk(range(1, 3000), 500) as $rue) DB::table('users')->insert(array_map(fn ($n) => ['name' => \"Habitant $n\", 'email' => \"$n@chut\", 'password' => 'x'], $rue));", "@", "echo 'n° ', $elle->id, ', ', $elle->fresh()->role->value;"], sortie: "n° 3001, client" },
      indices: [
        "Un badge sorti de la boîte : l'enum <code>Role</code>.",
        "Celui que reçoit chaque nouvel habitant.",
        "Elle viendra sûrement louer quelque chose. Un fauteuil, peut-être."
      ],
      reussite: "Habitante n° 3 001 ! « Trois cents ans que je fais semblant, dit-elle, toute petite. C'était pour les histoires. » Personne ne bouge. Le roi se racle la gorge. « Justement, dit-il. J'ai du courrier. »",
      trouve: "Rôle, mot de passe haché, liste blanche : une inscription se fait dans les règles."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il vide un sac. « <em>Sire, venez faire du bruit chez nous. Juste une fois. Ne dites pas que c'est moi.</em> » Il y en a des milliers, toutes pareilles. « Alors, qui m'a écrit ? — Pas moi ! » disent trois mille personnes.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// au registre : 3000 habitants, et Baliverne", "// dans le sac : 3000 lettres, une par personne", "echo User::count() - Lettre::count();"],
      reponses: ["1"],
      faux: [
        { t: "0", non: "Presque ! N'oublie pas la petite nouvelle, au registre." },
        { t: "3001", non: "Ça, c'est le registre tout entier. On en retire les lettres." },
        { t: "3000", non: "Il y a trois mille lettres. Combien de personnes n'en ont <em>pas</em> écrit ?" }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_21_000001_lettres.php", "Schema::create('lettres', function (Blueprint $t) { $t->id(); $t->timestamps(); });", "// app/Models/Lettre.php", "protected $guarded = [];", "// console", "foreach (array_chunk(range(1, 3000), 500) as $rue) DB::table('users')->insert(array_map(fn ($n) => ['name' => \"Habitant $n\", 'email' => \"$n@chut\", 'password' => 'x'], $rue));", "User::factory()->create(['name' => 'Baliverne']); foreach (array_chunk(range(1, 3000), 500) as $pile) DB::table('lettres')->insert(array_map(fn ($n) => ['id' => $n], $pile));", "@"] },
      indices: [
        "La base compte elle-même : un nombre pour les gens, un pour les lettres.",
        "Au registre, ils sont maintenant 3001.",
        "3001 moins 3000."
      ],
      reussite: "Une seule personne n'avait rien demandé : elle ! Trois mille visages deviennent rouges, tous ensemble. Tout le monde rêvait d'un peu de bruit. Tout le monde croyait être <em>le seul</em>.",
      trouve: "<code>count()</code> : la base compte, et ne remonte qu'un nombre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Alors… vous me direz encore bonne nuit ? demande Baliverne. Même si je ne dors pas ? » Trois mille têtes font oui. « Dans ce cas, j'aimerais bien <em>répondre</em>. Depuis le temps ! »",
      demande: "À l'adresse /bonsoir, sa réponse : « Bonne nuit, tout le monde. »",
      montre: ["// routes/web.php", "@"],
      reponses: ["Route::get('/bonsoir', fn () => 'Bonne nuit, tout le monde.');", "Route::get('bonsoir', fn () => 'Bonne nuit, tout le monde.');", "Route::get('/bonsoir', function () { return 'Bonne nuit, tout le monde.'; });", "Route::get('/bonsoir', function () {\n    return 'Bonne nuit, tout le monde.';\n});"],
      faux: [
        { t: "Route::get('/bonsoir', fn () => 'Bonne nuit, Madame.');", non: "Ça, c'est ce qu'on <em>lui</em> dit. Cette fois, c'est elle qui parle !" },
        { t: "Route::post('/bonsoir', fn () => 'Bonne nuit, tout le monde.');", non: "On vient l'écouter, pas lui déposer quelque chose. Le verbe pour lire, c'est l'autre." },
        { t: "Route::get('/bonsoir', 'Bonne nuit, tout le monde.');", non: "La phrase est là, et personne pour la dire. Il manque la petite flèche." },
        { t: "fn () => 'Bonne nuit, tout le monde.'", non: "Elle est prête à répondre. Mais à quelle adresse ?" }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /bonsoir');"], sortie: "Bonne nuit, tout le monde." },
      indices: [
        "Tu l'as déjà écrite, le deuxième jour. Seule la réponse change.",
        "Le verbe, l'adresse, la flèche.",
        "<code>Route::get('/bonsoir', fn () => '…');</code>"
      ],
      reussite: "C'est écrit. Baliverne se penche vers Tison. Ses yeux brillent comme deux fenêtres. « Et maintenant, dit-elle. <em>Par pitié.</em> La fin ! » Trois mille personnes s'approchent. Le roi aussi. Personne ne dit « chut »."
    }
  ],
  fin: "« Elle réfléchit, dit Tison. Et elle lui dit : c'est très simple ! <em>Dormez dans la pièce d'à côté.</em> » Personne ne rit. Ils ne savent plus comment on fait. Et puis, sous l'édredon : <em>pff</em>. <em>Pffff !</em> Et la colline éclate ! Et Mme Pincelèvres aussi, d'un rire de cheval, énorme, qu'elle cachait depuis quarante ans !",
  acquis: "Tu sais bâtir une application Laravel entière, de la première route à la mise en ligne.",
  suite: "Bourdon sonne ! L'orchestre joue, c'est affreux, c'est merveilleux ! « Tac », dit Tic. À neuf heures, trois mille voix : « <strong>BONNE NUIT, MADAME !</strong> — Bonne nuit, tout le monde. » Et elle s'endort. Pour de vrai. On écoute. Rien. Elle avait raison. Elle ne ronfle pas."
};
