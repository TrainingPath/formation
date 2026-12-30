/* Leçon 21 — « Qui a mangé l'âge du capitaine ? », épisode 21 : un numéro pour une nouveauté, le service pour toute la ville, strictement moins de 80, le dernier arrivé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Des gens de ton âge",
  decor: "age-brume",
  decorFin: "age-arrivee",
  avant: "Aujourd'hui, à midi : la course. Le capitaine reprend ses années. Frangipane a passé la nuit aux fours, et refuse de dire pourquoi.",
  debut: "Samedi, onze heures. Un âge mangé se rend comme les autres : on souffle. Devant la pâtisserie, la tortue est assise en face de soixante-dix-neuf bougies. Le capitaine lui tient la patte. Elle prend son élan. Elle en éteint une. Sur le lac, la brume est si épaisse qu'on ne voit personne.",
  but: "Tout ce que tu sais faire, avant midi.",
  etapes: [
    {
      type: "ecrire",
      recit: "Cette nuit, une page neuve est partie en ligne : <em>la fournée</em>. Branche, essais, goûteur, relecture, répétition, puis pour de vrai. Elle n'a rien cassé, elle ajoute seulement. Hier soir, la boutique était en 1.0.1.",
      demande: "Quel numéro porte-t-elle ce matin ?",
      reponses: ["1.1.0", "v1.1.0"],
      faux: [
        { t: "1.0.2", non: "Le dernier chiffre, c'est pour une réparation. Ici, il y a du neuf." },
        { t: "1.1.1", non: "Quand un chiffre avance, celui d'après repart de zéro. Comme les minutes." },
        { t: "2.0.0", non: "Rien n'a cassé. Hier encore, tout le monde s'en servait, et ça marche toujours." }
      ],
      indices: [
        "Une nouveauté, sans rien casser : lequel des trois chiffres avance ?",
        "C'est celui du milieu.",
        "Et le dernier retourne à zéro."
      ],
      reussite: "« 1.1.0 », lit Maître Palais, la bouche pleine. Il a goûté toute la nuit. Dehors, la tortue souffle. Il reste vingt-neuf bougies.",
      trouve: "Une nouveauté qui ne casse rien : le chiffre du milieu avance, le dernier repart de zéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dans la brume, toute la ville fait la queue, sans un bruit. « Quatre-vingts ans, s'il vous plaît. » « Quatre-vingts ans. » « La même chose. » Trois cents personnes. Trois cents gâteaux dont personne ne voulait.",
      demande: "Pour chaque $habitant de $ville, appelle louer, du $service, avec l'habitant et $quatreVingts->id.",
      montre: ["$quatreVingts = Age::where('bougies', 80)->firstOrFail();", "", "@"],
      reponses: ["foreach ($ville as $habitant) {\n    $service->louer($habitant, $quatreVingts->id);\n}", "foreach ($ville as $habitant)\n    $service->louer($habitant, $quatreVingts->id);", "$ville->each(fn ($habitant) => $service->louer($habitant, $quatreVingts->id));"],
      faux: [
        { t: "$service->louer($ville, $quatreVingts->id);", non: "Toute la ville dans une seule case ? Un par un. Chacun veut souffler les siennes." },
        { t: "foreach ($ville as $habitant) {\n    $service->louer($quatreVingts->id, $habitant);\n}", non: "À l'envers : ce sont les gens qui louent les gâteaux. En principe." },
        { t: "foreach ($ville as $habitant) {\n    Location::create(['client_id' => $habitant->id, 'age_id' => $quatreVingts->id]);\n}", non: "Les fiches y sont. Mais les gâteaux sont toujours au rayon : c'est le service qui connaît toute la règle." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Location.php", "protected $guarded = []; public function age() { return $this->belongsTo(Age::class); }", "// app/Exceptions/StockInsuffisantException.php", "class StockInsuffisantException extends \\RuntimeException {}", "// app/Services/AgeService.php", "public function louer(User $client, int $id, int $nbJours = 7): Location { return DB::transaction(function () use ($client, $id, $nbJours) { $age = Age::where('id', $id)->lockForUpdate()->firstOrFail(); if ($age->stock_location <= 0) throw new StockInsuffisantException('Plus de stock'); $age->decrement('stock_location'); return Location::create(['client_id' => $client->id, 'age_id' => $id, 'date_debut' => now(), 'nb_jours' => $nbJours]); }); }", "// console", "DB::statement('PRAGMA synchronous = OFF'); $service = new AgeService; Age::create(['nom' => 'Quatre-vingts ans', 'bougies' => 80, 'stock_location' => 300]);", "DB::table('users')->insert(array_map(fn ($n) => ['name' => \"Habitant $n\", 'email' => \"$n@ridule\", 'password' => 'x'], range(1, 300))); $ville = User::all();", "@", "echo Location::count(), ' fiches, ', Age::first()->stock_location, ' gâteau sous les cloches';"], sortie: "300 fiches, 0 gâteau sous les cloches" },
      indices: [
        "Une boucle, qui prend les habitants un par un.",
        "Dedans, une seule ligne : le service fait tout le reste.",
        "<code>louer</code> veut deux choses, dans cet ordre : la personne, puis le numéro de l'âge."
      ],
      reussite: "Plus un seul sous les cloches. Toi aussi, tu souffles. Tu te regardes dans la vitrine. Ça te va bien. Midi moins une : la tortue éteint la dernière. Elle a trois ans. Elle bâille.",
      trouve: "La règle est dans le service : elle sert une fois, ou trois cents."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Midi. Le capitaine souffle à son tour, et descend au ponton, sa casquette à la main, pour la rendre. La brume se lève. Trois cents vieilles dames et vieux messieurs le regardent. « Qui êtes-vous ? — Des gens de ton âge. »",
      demande: "L'huissier lit l'article 2. Qui peut encore être capitaine ?",
      montre: ["// inscrits", "// Clapot       | 80 bougies", "// Frangipane   | 80 bougies", "// Gaston       | 80 bougies", "// Anatole      | 80 bougies", "// Hautecuisse  | 847 bougies", "// Vitesse      | 3 bougies", "", "echo Inscrit::where('bougies', '<', 80)", "    ->pluck('nom')->implode(', ');"],
      reponses: ["Vitesse"],
      faux: [
        { t: "Clapot", non: "Quatre-vingts, tout juste. Depuis une minute. L'article dit <em>moins</em>." },
        { t: "Hautecuisse", non: "Le baron est né en 1180. Il ne les fait pas, mais l'huissier a compté." },
        { t: "personne", non: "Presque. Regarde mieux. Plus bas. Encore plus bas." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_21_000001_course.php", "Schema::create('inscrits', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->integer('bougies'); $t->timestamps(); });", "// app/Models/Inscrit.php", "protected $guarded = [];", "// console", "foreach (['Clapot' => 80, 'Frangipane' => 80, 'Gaston' => 80, 'Anatole' => 80, 'Hautecuisse' => 847, 'Vitesse' => 3] as $n => $b) Inscrit::create(['nom' => $n, 'bougies' => $b]);", "@"] },
      indices: [
        "Lis la liste, et barre tous ceux qui ont quatre-vingts bougies, ou plus.",
        "Toute la ville a quatre-vingts ans, aujourd'hui. Toute ?",
        "Il reste quelqu'un. Trois bougies."
      ],
      reussite: "Trois ans, et c'est bien <em>son</em> âge à elle. L'huissier couche son sablier. Le capitaine pose la casquette sur la tête de la tortue. Elle disparaît dessous.",
      trouve: "« Moins de » n'est pas « jusqu'à » : à quatre-vingts tout juste, on n'y est plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et l'article 4 ? » Personne ne sait. Il est sous la confiture depuis deux semaines. Tison se dévoue. Il lèche, très lentement, puis il lit tout haut : <em>Le dernier arrivé a gagné.</em> On comprend mieux les escargots.",
      demande: "Range dans $gagnant l'Equipage arrivé le dernier, d'après la colonne arrivee.",
      montre: ["// un équipage : son nom, et son heure d'arrivee", "@", "echo $gagnant->nom, ', ', $gagnant->arrivee;"],
      reponses: ["$gagnant = Equipage::orderBy('arrivee', 'desc')->first();", "$gagnant = Equipage::orderByDesc('arrivee')->first();", "$gagnant = Equipage::latest('arrivee')->first();", "$gagnant = Equipage::orderBy('arrivee', 'desc')->firstOrFail();", "$gagnant = Equipage::orderByDesc('arrivee')->firstOrFail();"],
      faux: [
        { t: "$gagnant = Equipage::orderBy('arrivee')->first();", non: "C'est le premier. Il a couru, le malheureux." },
        { t: "$gagnant = Equipage::orderBy('arrivee', 'desc')->get();", non: "Tout le monde, rangé. Mais il n'y a qu'une coupe." },
        { t: "$gagnant = Equipage::max('arrivee');", non: "Une heure, toute seule. On ne donne pas une coupe à une heure." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_21_000001_course.php", "Schema::create('equipages', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->string('arrivee'); $t->timestamps(); });", "// app/Models/Equipage.php", "protected $guarded = [];", "// console", "foreach (['La Comète' => '2027-08-21 14:10', 'Le Fougueux' => '2027-08-22 12:00', 'Le Donjon flottant' => '2027-08-21 12:03'] as $n => $h) Equipage::create(['nom' => $n, 'arrivee' => $h]);", "@"], sortie: "Le Fougueux, 2027-08-22 12:00" },
      indices: [
        "On trie par heure d'arrivée, du plus tard au plus tôt.",
        "Le sens du tri se dit après la colonne : <code>'desc'</code>.",
        "Puis on ne prend que la première ligne de la liste."
      ],
      reussite: "Dimanche, midi. Pour qu'ils soient bien les derniers, toute la ville s'est dépêchée. Le numéro 4 touche enfin le ponton. Elle barrait, il pédalait. Quarantième escargot."
    }
  ],
  fin: "Le soir, il pousse la porte de la pâtisserie. « Un âge, s'il vous plaît. Pour la semaine. — Trente ans, comme d'habitude ? » Il regarde les cloches, vides, toutes. Il regarde sa casquette. « Soixante-dix-neuf. — Renouvelables ? — Toutes les semaines. »",
  acquis: "Tu sais mener un projet de la première branche au dernier gâteau.",
  suite: "Frangipane te dit son âge à l'oreille. Tu promets. C'est vraiment un très joli nombre. Sur le ponton, la tortue regarde le lac, le pédalo, et le vieux monsieur assis à côté d'elle. Elle ouvre la bouche. On se tait. On a tout le temps. « <em>Encore.</em> »"
};
