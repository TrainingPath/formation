/* Leçon 13 — « Chut, elle dort », épisode 13 : la colonne dont le nom est dans une variable, rendre ce que rend la transaction, isoler le paiement, réutiliser la vérification.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Acheter le silence",
  decor: "chut-maestro",
  decorFin: "chut-poche",
  avant: "L'orage a loué le dernier Grand Silence. Le Maestro, lui, veut en acheter un. Pour toujours.",
  debut: "Mardi. « Quatre-vingts musiciens, trois cents ans de répétitions, et personne ne nous a jamais entendus. » Maestro Tacet fait tourner sa baguette. « Le 21, avec ces trompettes, il faudra peut-être jouer pour de vrai. Et si c'était <em>affreux</em> ? » Il pose une bourse en feutre. « Vendez-moi un silence. Un définitif. »",
  but: "Vendre, sans toucher au rayon des locations.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Louer, acheter : presque le même geste, deux rayons différents. On ne va pas l'écrire deux fois. On passe le <em>nom</em> du rayon dans une variable. Le Maestro hésite devant les <em>Adieu</em>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// Adieu : 7 bocaux à louer, 2 à vendre", "$champ = 'stock_vente';", "echo $silence->$champ;"],
      reponses: ["2"],
      faux: [
        { t: "7", non: "Ça, c'est l'autre rayon. Quel nom y a-t-il dans <code>$champ</code> ?" },
        { t: "stock_vente", non: "C'est ce qu'il y a <em>dans</em> la variable. PHP, lui, va lire la colonne qui porte ce nom." },
        { t: "9", non: "Il n'additionne rien. Il lit une colonne, une seule." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "$silence = Silence::create(['titre' => 'Adieu', 'stock_location' => 7, 'stock_vente' => 2]);", "@"] },
      indices: [
        "Remplace <code>$champ</code> par ce qu'il contient.",
        "On obtient <code>$silence->stock_vente</code>.",
        "Combien d'<em>Adieu</em> à vendre ?"
      ],
      reussite: "« Il en reste deux. » Le Maestro avale sa salive. Toute la boutique l'entend. « Un, dit-il. Un seul adieu, ça suffit. »",
      trouve: "<code>$silence->$champ</code> lit la colonne dont le nom est dans <code>$champ</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Il paie. Tic va chercher le reçu, et revient les pinces vides. L'achat est bien dans la base. Le reçu, lui, s'est perdu en route, quelque part entre le bloc et la porte.",
      demande: "Quel mot manque devant DB::transaction ?",
      montre: ["// app/Services/AchatService.php", "public function acheter(int $idClient, int $idSilence): Achat", "{", "    @ DB::transaction(function () use ($idClient, $idSilence) {", "        $silence = Silence::findOrFail($idSilence);", "        $silence->decrement('stock_vente');", "        return Achat::create(['client_id' => $idClient,", "            'silence_id' => $idSilence, 'montant' => $silence->prix_achat]);", "    });", "}"],
      choix: [
        { t: "$achat =", non: "Voilà le reçu bien rangé dans une variable. Et la méthode s'arrête là, sans le donner." },
        { t: "return", oui: true },
        { t: "throw", non: "Lancer le reçu à la tête du client ? PHP n'attrape que les exceptions." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "@", "// console", "User::factory()->create(); Silence::create(['titre' => 'Adieu', 'stock_vente' => 2]);", "echo 'Reçu : ', app(AchatService::class)->acheter(1, 1)->montant, ' feutrines';"], sortie: "Reçu : 40.00 feutrines" },
      indices: [
        "Il y a deux fonctions, l'une dans l'autre.",
        "Celle de dedans rend l'achat à la transaction. La transaction le rend à…",
        "La méthode a promis un <code>Achat</code>. Il faut le <em>rendre</em>."
      ],
      reussite: "Le reçu passe de main en main, et arrive au comptoir. <em>Adieu, un exemplaire, 40 feutrines.</em> Le Maestro le plie en quatre.",
      trouve: "<code>DB::transaction</code> rend ce que rend son bloc. À toi de le rendre plus loin, avec <code>return</code>."
    },
    {
      type: "toucher",
      recit: "Pour l'instant, on compte les pièces à la main. Un jour, la banque de Chut livrera ses lingots en mousse. Il faudra bien que quelqu'un lui parle.",
      demande: "Où mettre le code qui parlera à la banque ?",
      choix: [
        { t: "Dans la vue, à côté du bouton Acheter", non: "Dans la vitrine ? Le client n'a pas à voir les tuyaux. Et la banque non plus." },
        { t: "Dans le contrôleur, ce sera plus court", non: "Lui, il dirige. S'il se met à compter les lingots, personne ne tient plus la baguette." },
        { t: "Dans un service à part, dont c'est le seul métier", oui: true }
      ],
      indices: [
        "Le jour où l'on change de banque, on voudrait ne toucher qu'à un seul endroit.",
        "Un métier, une classe.",
        "Bien à l'écart du reste."
      ],
      reussite: "Une porte bien fermée, avec un écriteau : <em>Paiement</em>. Derrière, pour l'instant, il n'y a qu'un tiroir. Le jour venu, on changera le tiroir, et rien d'autre.",
      trouve: "Le paiement derrière une frontière : un service à part, qu'on remplace sans toucher au reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Avant de donner le bocal, il faut vérifier qu'il en reste. C'est déjà écrit, une fois, pour les deux rayons. On donne le numéro du silence, le nom de la colonne, et le mot d'excuse.",
      demande: "Range dans $silence ce que rend silenceAvecStock, pour une vente. Excuse : « Plus rien à vendre ».",
      montre: ["// app/Services/AchatService.php", "private function silenceAvecStock(int $id, string $champ, string $excuse): Silence", "{", "    $silence = Silence::findOrFail($id);", "    if ($silence->$champ <= 0) throw new StockInsuffisantException($excuse);", "    return $silence;", "}", "public function acheter(int $idClient, int $idSilence): Achat", "{", "    @", "    $silence->decrement('stock_vente');", "    return Achat::create(['client_id' => $idClient,", "        'silence_id' => $idSilence, 'montant' => $silence->prix_achat]);", "}"],
      reponses: ["$silence = $this->silenceAvecStock($idSilence, 'stock_vente', 'Plus rien à vendre');"],
      faux: [
        { t: "$silence = $this->silenceAvecStock($idSilence, 'stock_location', 'Plus rien à vendre');", non: "Tu regardes le rayon des locations, et tu vends l'autre. Il y a deux pancartes." },
        { t: "$silence = silenceAvecStock($idSilence, 'stock_vente', 'Plus rien à vendre');", non: "À qui le demandes-tu ? Le geste est dans cette classe-ci : <code>$this</code>." },
        { t: "$this->silenceAvecStock($idSilence, 'stock_vente', 'Plus rien à vendre');", non: "Il a vérifié, il t'a tendu le bocal, et tu ne l'as pas pris." },
        { t: "$silence = $this->silenceAvecStock('stock_vente', $idSilence, 'Plus rien à vendre');", non: "Le numéro d'abord, la colonne ensuite. Il cherche un silence n° « stock_vente »." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Exceptions/StockInsuffisantException.php", "class StockInsuffisantException extends \\Exception {}", "@", "// console", "User::factory()->create(); Silence::create(['titre' => 'Adieu', 'stock_vente' => 1, 'stock_location' => 7]);", "foreach ([1, 2] as $n) try { echo app(AchatService::class)->acheter(1, 1)->montant, \"\\n\"; } catch (StockInsuffisantException $e) { echo $e->getMessage(), \"\\n\"; }"], sortie: "40.00\nPlus rien à vendre" },
      indices: [
        "La méthode est juste au-dessus. Lis ce qu'elle attend, dans l'ordre.",
        "Elle appartient à la classe : on l'appelle avec <code>$this-></code>.",
        "Trois valeurs : le numéro, <code>'stock_vente'</code>, et l'excuse."
      ],
      reussite: "Vendu. Le Maestro prend le bocal à deux mains. Il le regarde longtemps, à contre-jour. Il ne l'ouvre pas."
    }
  ],
  fin: "« Vous ne l'ouvrez pas ? — Pas encore. » Il se tourne vers la colline. « La nuit, quand je répète seul, j'ai l'impression qu'<em>elle</em> suit la partition. C'est idiot. » <em>Rrrron</em>, fait la colline, pile sur le temps. Il glisse le bocal au fond de sa poche, sous le mouchoir.",
  acquis: "Tu sais vendre, rendre un reçu, et n'écrire une vérification qu'une seule fois.",
  suite: "Demain, l'orage passe. « Et s'il ouvre mal son bocal ? » demande Tison. Personne n'y avait pensé. Il faut prévenir la ville. Sans crier, évidemment. Avec une affiche. Une très grande affiche."
};
