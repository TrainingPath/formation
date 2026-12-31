/* Leçon 6 — « Chut, elle dort », épisode 6 : le service demandé en paramètre, void, la transaction qui annule, increment.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Dix-sept marches",
  decor: "chut-puits-bas",
  decorFin: "chut-suspects",
  avant: "Clairon crie sans un son. Et le puits a baissé, pour la première fois depuis trois cents ans.",
  debut: "Mardi. « Quelqu'un boit le silence », dit Molleton. Il ne l'a dit qu'à toi. Si la ville l'apprend, elle paniquera, et la panique, ça s'entend. À une marche par nuit, il en restera deux, le 21, pour trois cents trompettes. Il faut puiser tout ce qu'on peut, et ne pas en renverser une goutte.",
  but: "Confier le puits à un service, qui ne fait jamais les choses à moitié.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Personne ne descend au puits comme il veut. Il faut quelqu'un dont c'est le métier : un <em>service</em>. Le contrôleur ne le fabrique pas. Il le demande, et Laravel le lui apporte, tout prêt, sur un coussin.",
      demande: "Comment le demande-t-il ?",
      montre: ["// app/Http/Controllers/PuitsController.php", "public function puiser(@)", "{", "    $service->remplir(1, 5);", "    return 'Cinq bocaux remontés.';", "}"],
      choix: [
        { t: "$service", non: "Un nom, et rien d'autre. Laravel ne sait pas <em>qui</em> faire entrer." },
        { t: "new PuitsService()", non: "On ne fabrique personne entre ces parenthèses. PHP refuse de lire la suite." },
        { t: "PuitsService $service", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Services/PuitsService.php", "class PuitsService { public function remplir(int $id, int $n): void { Silence::findOrFail($id)->increment('stock_location', $n); } }", "@", "// routes/web.php", "Route::get('/puiser', [PuitsController::class, 'puiser']);", "// console", "Silence::create(['titre' => 'Grand Silence']); visiter('GET /puiser');"], sortie: "Cinq bocaux remontés." },
      indices: [
        "Entre les parenthèses, on dit de quoi l'on a besoin.",
        "Le type d'abord, le nom ensuite.",
        "Le type, c'est le nom de la classe."
      ],
      reussite: "Il n'y a eu qu'à le nommer. Le service arrive, en bottes de laine, une corde sur l'épaule. Il salue, il descend. On ne l'entend même pas ne pas faire de bruit.",
      trouve: "On écrit le type du service en paramètre : Laravel le fabrique, et l'apporte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il descend, il remplit, il remonte. Il n'a rien à rapporter, sinon des bocaux. À Chut, c'est la plus belle des qualités : il fait son travail, et il n'en dit rien.",
      demande: "Quel type annonce une méthode qui ne rend rien ?",
      montre: ["// app/Services/PuitsService.php", "public function remplir(int $id, int $quantite): @", "{", "    Silence::findOrFail($id)->increment('stock_location', $quantite);", "}"],
      reponses: ["void"],
      faux: [
        { t: "null", non: "<code>null</code>, c'est encore une réponse : une case vide, mais rendue. Ici, on ne rend <em>rien du tout</em>." },
        { t: "int", non: "Tu promets un nombre, et personne ne le donne. PHP te le reprochera." },
        { t: "rien", non: "En français, oui. PHP, lui, cherche une classe qui s'appellerait <code>rien</code>." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Services/PuitsService.php", "class PuitsService {", "@", "}", "// console", "Silence::create(['titre' => 'Grand Silence']); app(PuitsService::class)->remplir(1, 5); echo Silence::find(1)->stock_location, ' bocaux';"], sortie: "5 bocaux" },
      indices: [
        "C'est un mot anglais, de quatre lettres.",
        "Il veut dire « le vide ».",
        "Ça commence par un <code>v</code>."
      ],
      reussite: "Le vide. « C'est un beau mot », chuchote Molleton. Il l'écrit sur un bocal, pour voir ce que ça donne. Ça se vendrait bien.",
      trouve: "<code>: void</code> : la méthode agit, et ne rend rien."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Puiser, c'est deux écritures : une ligne au cahier du puits, puis les bocaux au rayon. Hier, la corde a cassé entre les deux. Le cahier disait cinq, le rayon disait zéro. On a cherché cinq bocaux toute la nuit.",
      demande: "La corde casse encore. Combien de lignes au cahier, après ?",
      montre: ["try {", "    DB::transaction(function () {", "        Puisage::create(['bocaux' => 5]);", "        throw new Exception('La corde a cassé');", "    });", "} catch (Exception $e) { }", "", "echo Puisage::count();"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Ce serait vrai sans <code>transaction</code>. C'est même ce qui est arrivé hier." },
        { t: "5", non: "Ça, ce sont les bocaux. On compte les lignes du cahier." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_06_000001_puisages.php", "Schema::create('puisages', function (Blueprint $t) { $t->id(); $t->integer('bocaux'); $t->timestamps(); });", "// app/Models/Puisage.php", "protected $guarded = [];", "// console", "@"] },
      indices: [
        "Une transaction, c'est tout ou rien.",
        "La corde a cassé : ce n'est donc pas tout.",
        "La base revient comme elle était avant."
      ],
      reussite: "Zéro. La ligne s'est effacée toute seule. Rien n'est arrivé, donc rien n'est écrit. Personne ne cherchera cinq bocaux, cette nuit.",
      trouve: "<code>DB::transaction</code> : tout, ou rien. Une exception, et la base revient en arrière."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le bocal remonte, lourd, tiède. Au rayon, il y en a déjà. On ajoute les nouveaux <em>par-dessus</em>, d'un seul geste, et d'une seule question : un seul <em>grouic</em>.",
      demande: "Ajoute $quantite au stock de location de $silence.",
      montre: ["// dans le service, au fond du puits", "$silence = Silence::findOrFail($id);", "@"],
      reponses: ["$silence->increment('stock_location', $quantite);"],
      faux: [
        { t: "$silence->stock_location + $quantite;", non: "Le calcul est juste. Mais personne ne l'écrit nulle part, et il s'envole." },
        { t: "$silence->update(['stock_location' => $quantite]);", non: "Tu viens d'effacer ceux qui y étaient. On <em>ajoute</em>." },
        { t: "$silence->increment('stock_location');", non: "Un seul bocal de plus. Le service en porte cinq, et il a mal au dos." },
        { t: "$silence->increment('stock_vente', $quantite);", non: "Mauvais rayon. Ceux-là, on ne les reverrait jamais." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "Silence::create(['titre' => 'Grand Silence', 'stock_location' => 3]); $id = 1; $quantite = 5;", "$o = ordres(function () use ($id, $quantite) {", "@", "});", "echo Silence::find(1)->stock_location, ' à louer, ', Silence::find(1)->stock_vente, ' à vendre, ', count($o) - 1, ' question pour ajouter';"], sortie: "8 à louer, 0 à vendre, 1 question pour ajouter" },
      indices: [
        "Eloquent a un mot pour « ajouter à ce qu'il y a déjà ».",
        "« Incrémenter », presque pareil en anglais.",
        "La colonne, entre guillemets, puis la quantité."
      ],
      reussite: "Huit au rayon. En touchant l'étagère, le bocal fait un tout petit bruit. Pas un tintement. Plutôt comme quelqu'un qui retient son souffle."
    }
  ],
  fin: "Qui boit le silence ? Tu fais une liste. Bourdon, la grosse cloche, emballée dans quarante matelas, et qui a le bourdon. Une dame voilée, qu'on voit la nuit. Un chat. « Et moi ? » demande Tison, vexé de ne pas y être. Tu l'ajoutes, pour lui faire plaisir.",
  acquis: "Tu sais confier une règle à un service, et lui faire tout réussir, ou rien.",
  suite: "Une lettre du palais. L'intendant du roi prépare la visite. <em>Combien vous reste-t-il de silences, au juste ?</em> Maître Molleton relit « au juste ». Il ne faut pas mentir au roi. Il ne faut surtout pas lui répondre."
};
