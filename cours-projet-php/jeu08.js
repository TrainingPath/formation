/* Leçon 8 — « Chut, elle dort », épisode 8 : la règle exists, old, 422 ou 409, une exception à soi.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Formulaire B-12",
  decor: "chut-atchoum",
  decorFin: "chut-formulaire",
  avant: "On a répondu au roi, sans tout lui dire. Et Tison a le nez qui chatouille.",
  debut: "Jeudi. <strong>ATCHOUM !</strong> Trois mille personnes se figent. Dans une vitrine, un soufflé s'affaisse. La colline s'est tue. On attend. <em>Rrrron… pfiou.</em> Un peu plus fort que d'habitude. « Ouf », fait toute la ville. Mme Pincelèvres sort son carnet. « Un », dit-elle. À trois, c'est la porte. Et il y a un formulaire à remplir.",
  but: "Relire ce que les gens écrivent, avant que ça n'entre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Formulaire B-12, <em>Déclaration de bruit</em>. Dans la case « catégorie », Tison écrit 12, comme sur le titre. Il y a quatre catégories de bruits, à Chut. Aucune ne porte le numéro 12.",
      demande: "Quelle règle va vérifier dans la table ?",
      montre: ["// app/Http/Requests/DeclarerBruitRequest.php", "public function rules(): array", "{", "    return [", "        'categorie_id' => '@',", "    ];", "}"],
      choix: [
        { t: "required|integer", non: "12 est un entier. Un très bel entier. Il ne correspond à rien, voilà tout." },
        { t: "required|max:4", non: "Pour un texte, <code>max</code> compte les signes. « 12 » n'en a que deux : il passe." },
        { t: "required|exists:categories,id", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// routes/api.php", "Route::post('/bruits', fn (DeclarerBruitRequest $r) => 'accepté');", "// console", "foreach (['chutes', 'grincements', 'rires', 'divers'] as $n) Categorie::create(['nom' => $n]);", "ob_start(); visiter('POST /api/bruits {\"categorie_id\":\"12\"}', 'POST /api/bruits {\"categorie_id\":\"4\"}'); echo preg_replace('~ \\{.*~', '', ob_get_clean());"], sortie: "422\naccepté" },
      indices: [
        "Aucune règle de forme ne suffit : il faut aller voir dans la table.",
        "« Existe », en anglais.",
        "La règle, deux points, la table, une virgule, la colonne."
      ],
      reussite: "« Catégorie inconnue », écrit Tic. Tison relit la liste : <em>chutes, grincements, rires, divers</em>. Il coche <em>divers</em>. Il aurait préféré <em>rires</em>. Personne n'a jamais coché <em>rires</em>.",
      trouve: "<code>exists:categories,id</code> : la valeur doit être un vrai id de cette table."
    },
    {
      type: "toucher", code: true,
      recit: "Case « motif » : obligatoire. Tison l'a laissée vide, après onze lignes de description. Refusé. Et le formulaire revient, tout blanc. Onze lignes. Il ouvre la bouche. Tu la lui fermes.",
      demande: "Que mettre ici, pour lui rendre son texte ?",
      montre: ["{{-- resources/views/b12.blade.php --}}", "<input name='description' value='@'>", "@error('motif')", "    <p>{{ $message }}</p>", "@enderror"],
      choix: [
        { t: "{{ $message }}", non: "Ça, c'est le reproche. On veut lui rendre <em>ses</em> mots à lui." },
        { t: "{{ old('description') }}", oui: true },
        { t: "{{ $description }}", non: "Personne n'a donné de <code>$description</code> à cette page. Elle s'arrête net." }
      ],
      preuve: { lang: "blade", dans: ["@", "<form method=\"POST\">{{ csrf_field() }}</form>", "// routes/web.php", "Route::get('/b12', fn () => view('b12'));", "Route::post('/b12', function (Request $r) { $r->validate(['motif' => 'required']); return 'classé'; });", "// console", "ob_start(); visiter('GET /b12', 'POST /b12 description=Un+chatouillis&motif=', 'ACTUALISER'); echo preg_match(\"~value='Un chatouillis'~\", ob_get_clean()) ? 'le texte est revenu' : 'tout est à refaire';"], sortie: "le texte est revenu" },
      indices: [
        "Laravel a gardé la saisie, le temps de revenir au formulaire.",
        "C'est l'<em>ancienne</em> valeur.",
        "« Ancien », en anglais, puis le nom du champ."
      ],
      reussite: "Ses onze lignes reviennent. Tu en découvres une que tu n'avais pas lue : <em>je n'ai pas pu finir mon histoire</em>.",
      trouve: "<code>old('champ')</code> rend la dernière saisie. <code>@error</code> affiche le reproche."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux demandes arrivent ensemble. La première a oublié son nom. La seconde est parfaite. Mais elle veut le dernier <em>Silence de neige</em>, et il vient de partir. Ce n'est pas la même faute.",
      demande: "Quels codes reçoivent-elles, dans l'ordre ?",
      montre: ["// app/Http/Requests/LouerRequest.php", "public function rules(): array { return ['nom' => 'required']; }", "// app/Http/Controllers/LocationController.php", "public function store(LouerRequest $request)", "{", "    if (Silence::find(1)->stock_location <= 0)", "        throw new HttpException(409, 'Silence épuisé');", "}"],
      reponses: ["422 409"],
      faux: [
        { t: "409 409", non: "La première n'entre même pas dans la méthode : le videur l'arrête avant, avec son propre code." },
        { t: "422 422", non: "La seconde est bien écrite. C'est le <em>rayon</em> qui dit non, pas le videur." },
        { t: "409 422", non: "Les bons codes, dans le désordre. Qui a oublié quelque chose ?" },
        { t: "422 404", non: "Introuvable ? Le silence existe. Il est sorti." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// routes/api.php", "Route::post('/louer', [LocationController::class, 'store']);", "// console", "Silence::create(['titre' => 'Silence de neige', 'stock_location' => 0]);", "ob_start(); visiter('POST /api/louer {}', 'POST /api/louer {\"nom\":\"Duvet\"}'); echo implode(' ', array_map(fn ($l) => substr($l, 0, 3), explode(\"\\n\", trim(ob_get_clean()))));"] },
      indices: [
        "Une demande mal écrite, une demande qui arrive trop tard.",
        "Le code du videur commence par 42.",
        "Celui du conflit est écrit sous tes yeux."
      ],
      reussite: "422 : « relisez-vous ». 409 : « vous n'y êtes pour rien ». La seconde personne repart, un peu consolée. C'est important, à Chut, de savoir <em>pourquoi</em> on n'a rien.",
      trouve: "422 : la demande est mal écrite. 409 : elle est bonne, mais l'état du rayon s'y oppose."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Silence épuisé » : ça arrivera de plus en plus. Cette erreur-là mérite un nom à elle, qu'on reconnaisse de loin. Pour le reste, c'est une exception comme les autres.",
      demande: "Crée StockInsuffisantException, qui hérite d'Exception, et n'ajoute rien.",
      montre: ["<?php", "namespace App\\Exceptions;", "", "@"],
      reponses: ["class StockInsuffisantException extends \\Exception {}"],
      faux: [
        { t: "class StockInsuffisantException extends Exception {}", non: "PHP la cherche dans <code>App\\Exceptions</code>, la pièce où l'on est. <code>Exception</code> est dehors : une barre <code>\\</code> devant." },
        { t: "class StockInsuffisantException {}", non: "Elle a un nom, mais personne ne peut la <em>lever</em> : elle n'hérite de rien." },
        { t: "new StockInsuffisantException();", non: "Tu en veux déjà une ? Il faut d'abord dire ce que c'est." },
        { t: "class StockInsuffisantException implements \\Exception {}", non: "<code>implements</code>, c'est pour un contrat. Ici, on <em>hérite</em>." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Exceptions/StockInsuffisantException.php", "@", "// console", "try { throw new \\App\\Exceptions\\StockInsuffisantException('Silence épuisé'); } catch (\\Exception $e) { echo $e->getMessage(); }"], sortie: "Silence épuisé" },
      indices: [
        "Une classe toute simple, sur une seule ligne, avec des accolades vides.",
        "« Hérite de » : <code>extends</code>.",
        "Celle de PHP habite à la racine : <code>\\Exception</code>."
      ],
      reussite: "Elle a un très long nom, et rien dedans. « Comme beaucoup de gens bien », dit Molleton."
    }
  ],
  fin: "Dossier clos : un bruit, <em>divers</em>. Mme Pincelèvres relit la case « motif ». Tison a écrit : <em>j'avais une histoire dans le nez</em>. Ses lèvres se pincent. Se pincent encore. Elle a les yeux tout brillants. Elle sort très vite, et elle laisse son chapeau. « Elle est fâchée », dit Tison.",
  acquis: "Tu sais refuser ce qui est mal écrit, rendre une saisie, et nommer une erreur.",
  suite: "Le lendemain, elle revient, avec une petite boîte. Dedans, trois badges. « Qui commande, ici ? » Maître Molleton montre Tic. Tic montre son ardoise. L'ardoise dit : <em>404</em>."
};
