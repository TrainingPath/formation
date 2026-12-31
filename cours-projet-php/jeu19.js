/* Leçon 19 — « Chut, elle dort », épisode 19 : le niveau d'une note au journal, charger d'avance, exists, seulement les colonnes utiles.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Le carnet du veilleur",
  decor: "chut-chemises",
  decorFin: "chut-oeil",
  avant: "Tison a crié : trois bruits. On l'a mis à la porte. Et la colline a cessé de ronfler.",
  debut: "Lundi, quatre heures du matin. Trois mille personnes, en chemise de nuit, courent après un dragon gros comme un chat. On le trouve assis sur une borne. Il a gardé la moitié du sandwich. On le ramène sur un coussin. Il passe la porte. <em>Rrrron… pfiou.</em> La ville s'assoit par terre, et pleure, sans bruit.",
  but: "Comprendre qui boit le silence, en relisant ce qui est déjà écrit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Elle dort mieux quand il est là », dit Mme Pincelèvres. C'est une explication. Tu en cherches une autre. À Chut, un veilleur note tout. Le comptoir aussi, et chaque note a son niveau.",
      demande: "Un client veut un silence, le rayon est vide, on s'excuse. Quel niveau ?",
      montre: ["@('Silence épuisé', ['silence' => $silence->id]);"],
      choix: [
        { t: "Log::info", non: "Tout va bien, alors ? Pas tout à fait : quelqu'un est reparti les mains vides." },
        { t: "Log::warning", oui: true },
        { t: "Log::error", non: "Rien n'est cassé. Garde ce mot-là pour le jour où ça le sera." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "$silence = Silence::create(['titre' => 'Neige']);", "@", "echo preg_replace('~^\\[.*?\\] \\w+\\.~', '', trim(file_get_contents('storage/logs/laravel.log')));"], sortie: "WARNING: Silence épuisé {\"silence\":1}" },
      indices: [
        "Trois niveaux : information, avertissement, erreur.",
        "Ce n'est pas normal. Mais on a su quoi répondre.",
        "Celui du milieu."
      ],
      reussite: "C'est noté : le jour, l'heure, le numéro du silence. Et le nom du client ? Non. Un journal, ça se lit. On n'y met jamais ce que quelqu'un voudrait taire.",
      trouve: "<code>info</code> : tout va bien. <code>warning</code> : anormal, mais géré. <code>error</code> : ça a échoué."
    },
    {
      type: "toucher", code: true,
      recit: "Tu demandes les douze locations de la semaine, avec le nom de chaque silence. <em>Grouic. Grouic. Grouic.</em> Treize fois. Tic redescend à la cave pour chaque nom. On va finir par réveiller quelqu'un.",
      demande: "Touche la ligne à changer, pour qu'il ne descende que deux fois.",
      montre: ["$locations = Location::all();", "foreach ($locations as $l) {", "    $noms[] = $l->silence->titre;", "}"],
      choix: [
        { t: "$locations = Location::all();", oui: true },
        { t: "foreach ($locations as $l) {", non: "Elle parcourt ce qu'on lui a donné. C'est ce qu'on lui a donné qui est incomplet." },
        { t: "    $noms[] = $l->silence->titre;", non: "C'est là que la marche grince, oui. Mais c'est plus haut qu'on aurait pu tout remonter d'un coup." }
      ],
      preuve: { lang: "laravel", corrige: "$locations = Location::with('silence')->get();", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// console", "User::factory()->create(); foreach (range(1, 12) as $n) { Silence::create(['titre' => \"Silence $n\"]); Location::create(['client_id' => 1, 'silence_id' => $n]); }", "$o = ordres(function () { $noms = [];", "@", "});", "echo count($o), ' descentes à la cave';"], sortie: "2 descentes à la cave" },
      indices: [
        "Une descente pour la liste, puis une par nom : 1 + 12.",
        "Il faudrait demander les silences <em>en même temps</em> que les locations.",
        "C'est la ligne où l'on pose la question."
      ],
      reussite: "Deux <em>grouic</em>. Et dans ce calme, quelque chose te frappe. Au second, la colline a ronflé. Aussitôt, et un peu plus fort. Comme chaque fois.",
      trouve: "<code>with('silence')</code> charge tout d'avance : 2 requêtes, au lieu de 1&nbsp;+&nbsp;N."
    },
    {
      type: "toucher", code: true,
      recit: "Comme <em>chaque</em> fois ? Le veilleur note les bruits depuis trois cents ans, et ce qui a suivi. Une seule question : y a-t-il eu, une nuit, un bruit <em>sans</em> ronflement juste après ?",
      demande: "Laquelle répond par oui ou par non ?",
      montre: ["echo @ ? 'oui' : 'non';"],
      choix: [
        { t: "Bruit::where('ronflement', false)->get()", non: "Elle rend une liste. Même vide, une liste, c'est quelque chose : PHP répond « oui »." },
        { t: "Bruit::where('ronflement', true)->exists()", non: "Tu demandes l'inverse. Des bruits <em>suivis</em> d'un ronflement, il y en a des milliers." },
        { t: "Bruit::where('ronflement', false)->exists()", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_19_000001_bruits.php", "Schema::create('bruits', function (Blueprint $t) { $t->id(); $t->string('heure'); $t->string('note'); $t->string('temoin')->default('le chat'); $t->boolean('ronflement')->default(true); $t->timestamps(); });", "// app/Models/Bruit.php", "protected $guarded = [];", "// console", "foreach (['une cuillère', 'un éternuement', 'un crayon'] as $n) Bruit::create(['heure' => '21:00', 'note' => $n]);", "@"], sortie: "non" },
      indices: [
        "« Existe-t-il… ? » Il y a un mot pour ça.",
        "On cherche les bruits où <code>ronflement</code> est faux.",
        "On n'a pas besoin de la liste. Juste de savoir s'il y en a."
      ],
      reussite: "<em>Non.</em> Pas une fois. Une cuillère tombe : elle ronfle. Un dragon éternue : elle ronfle plus fort. Toujours, tout de suite. Quand on dort, on n'est pas si pressé.",
      trouve: "<code>exists()</code> : la base répond oui ou non, sans rien remonter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et vendredi, le soir de la lecture ? Le veilleur a noirci trois pages : l'heure, la note, la météo, l'âge du chat. Tu ne veux que deux colonnes, et dans l'ordre.",
      demande: "Ne demande que heure et note, dans la table des Bruit, triés par heure.",
      montre: ["$nuit = @;"],
      reponses: ["Bruit::select('heure', 'note')->orderBy('heure')->get()", "Bruit::orderBy('heure')->select('heure', 'note')->get()", "Bruit::orderBy('heure')->get(['heure', 'note'])"],
      faux: [
        { t: "Bruit::all()", non: "Tout, et dans le désordre. Le chat a onze ans, si ça t'intéresse." },
        { t: "Bruit::select('heure', 'note')->get()", non: "Les bonnes colonnes, mais pas dans l'ordre. On lit la fin avant le début." },
        { t: "Bruit::orderBy('heure')->get()", non: "Dans l'ordre, oui. Mais avec la météo, et l'âge du chat." },
        { t: "Bruit::select('heure, note')->orderBy('heure')->get()", non: "Deux noms dans les mêmes guillemets, c'est <em>une</em> colonne, au nom très étrange." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/2027_07_19_000001_bruits.php", "Schema::create('bruits', function (Blueprint $t) { $t->id(); $t->string('heure'); $t->string('note'); $t->string('temoin')->default('le chat'); $t->boolean('ronflement')->default(true); $t->timestamps(); });", "// app/Models/Bruit.php", "protected $guarded = [];", "// console", "foreach (['21:43 on fait taire le dragon', '21:40 le dragon raconte', '21:44 ronflement', '21:41 plus un ronflement', '21:42 le puits perd 3 marches'] as $l) Bruit::create(['heure' => substr($l, 0, 5), 'note' => substr($l, 6)]);", "@", "echo implode('  ', array_keys($nuit->first()->getAttributes())), \"\\n\";", "foreach ($nuit as $b) echo $b->heure, '  ', $b->note, \"\\n\";"], sortie: "heure  note\n21:40  le dragon raconte\n21:41  plus un ronflement\n21:42  le puits perd 3 marches\n21:43  on fait taire le dragon\n21:44  ronflement" },
      indices: [
        "Choisir les colonnes, ranger, envoyer : trois maillons.",
        "« Choisir », en SQL comme ici, c'est <code>select</code>.",
        "<code>Bruit::select('…', '…')->orderBy('…')->get()</code>"
      ],
      reussite: "Quand Tison raconte, elle se tait. Elle <em>écoute</em>. Et le puits descend, parce qu'elle brûle de demander la suite. Ce silence, sous la cave, ce n'est pas rien. C'est quelqu'un qui se retient."
    }
  ],
  fin: "Tu montes jusqu'au fauteuil. Personne. Tu t'approches, tout près, et tu chuchotes : « Vous ne dormez pas. » Rien. « Depuis combien de temps ? » L'édredon ne bouge plus. Puis, très lentement, une paupière se lève, grande comme une porte. Dessous, un œil d'or. Il a l'air <em>tellement</em> gêné.",
  acquis: "Tu sais tenir un journal, éviter les questions en trop, et n'en remonter que l'utile.",
  suite: "« Chut », fait-elle."
};
