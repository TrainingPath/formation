/* Leçon 11 — « Chut, elle dort », épisode 11 : deux Gates, un enum n'est pas un mot, à qui appartient la fiche, définir une Gate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Motif : pour rire",
  decor: "chut-vitrine",
  decorFin: "chut-registre",
  avant: "Une dame voilée achète des silences, la nuit. Et ce matin, le registre se lit depuis la rue.",
  debut: "Dimanche. <em>Le boulanger : un silence, pour ses ronflements. Maestro Tacet : un silence, pour répéter seul.</em> Toutes les joues sont rouges. Une fiche, la 412, est à moitié cachée derrière le rideau. Un chat tire sur le rideau, maille après maille.",
  but: "Que chacun ne lise que ce qui le regarde.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Une <em>Gate</em>, c'est une porte avec un nom, et une règle écrite dessus, une fois pour toutes. Celle du stock, et celle des comptes. Tic s'approche. Il a son badge de vendeur.",
      demande: "Il est connecté. Qu'est-ce qui s'affiche ?",
      montre: ["Gate::define('gerer-stock', fn (User $u) =>", "    in_array($u->role, [Role::VENDEUR, Role::ADMINISTRATEUR]));", "Gate::define('gerer-comptes', fn (User $u) =>", "    $u->role === Role::ADMINISTRATEUR);", "", "foreach (['gerer-stock', 'gerer-comptes'] as $porte)", "    if (Gate::allows($porte)) echo $porte;"],
      reponses: ["gerer-stock"],
      faux: [
        { t: "gerer-comptes", non: "Celle-là n'a qu'un badge sur sa liste, et ce n'est pas celui de Tic." },
        { t: "gerer-stockgerer-comptes", non: "Les deux ? Relis la règle de la seconde : un seul badge l'ouvre." },
        { t: "vendeur", non: "C'est son badge. On affiche le nom des <em>portes</em> qui s'ouvrent." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "// console", "auth()->login(User::factory()->create(['role' => Role::VENDEUR]));", "@"] },
      indices: [
        "Lis chaque règle avec le badge de Tic en tête.",
        "La première accepte deux badges. La seconde, un seul.",
        "Une seule porte s'ouvre."
      ],
      reussite: "La réserve s'ouvre. Les comptes, non. Tic referme la porte derrière lui, et vérifie deux fois. Tu te tournes vers la vitrine.",
      trouve: "<code>Gate::define</code> nomme une règle. <code>Gate::allows</code> la pose à la personne connectée."
    },
    {
      type: "toucher", code: true,
      recit: "Tu fermes la vitrine. Trop bien : elle ne s'ouvre plus pour personne. Même Molleton, vendeur depuis trente ans, reste dehors, en pantoufles. Il pleut un peu.",
      demande: "Touche la ligne qui refuse tout le monde.",
      montre: ["Gate::define('vitrine', function (User $u) {", "    return $u->role === 'vendeur';", "});", "echo Gate::allows('vitrine') ? 'entrez' : 'dehors';"],
      choix: [
        { t: "Gate::define('vitrine', function (User $u) {", non: "Elle donne un nom à la porte. Le nom est bon." },
        { t: "    return $u->role === 'vendeur';", oui: true },
        { t: "});", non: "Elle ferme la règle. C'est la règle qui est fausse, pas sa fin." },
        { t: "echo Gate::allows('vitrine') ? 'entrez' : 'dehors';", non: "Elle ne fait que répéter la réponse." }
      ],
      preuve: { lang: "laravel", corrige: "    return $u->role === Role::VENDEUR;", dans: ["// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "// console", "auth()->login(User::factory()->create(['role' => Role::VENDEUR]));", "@"], sortie: "entrez" },
      indices: [
        "Depuis vendredi, <code>$u->role</code> n'est plus un mot.",
        "C'est un badge. Et <code>===</code> compare aussi la matière.",
        "On compare un vrai badge à un bout de texte : jamais égaux."
      ],
      reussite: "Un badge n'est pas un mot. <code>===</code> est strict. Molleton rentre, digne, un peu mouillé. Il retire ses pantoufles, et les pose sur le poêle.",
      trouve: "Avec le cast, on compare à <code>Role::VENDEUR</code>, jamais à du texte."
    },
    {
      type: "toucher", code: true,
      recit: "Mais les Duvet sont clients, eux aussi, et bien connectés. Avec un numéro au hasard, ils lisent la fiche d'un autre. Un badge ne suffit pas : il faut vérifier que la fiche est <em>la leur</em>.",
      demande: "Quelle ligne ne laisse lire que ses propres locations ?",
      montre: ["// app/Policies/LocationPolicy.php", "public function voir(User $u, Location $loc): bool", "{", "    @", "}"],
      choix: [
        { t: "return $u->id === $loc->id;", non: "Le numéro de la personne, et celui de la <em>fiche</em>. Le client 3 lira la fiche 3. C'est rarement la sienne." },
        { t: "return $u->id === $loc->client_id;", oui: true },
        { t: "return $u->role === Role::CLIENT;", non: "Tous les clients, donc. C'est déjà le cas, et c'est bien le problème." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "@", "// console", "$a = User::factory()->create(['name' => 'Duvet']); $b = User::factory()->create(['name' => 'Une autre']); Silence::create(['titre' => 'Neige']);", "Location::create(['client_id' => $b->id, 'silence_id' => 1]);", "foreach ([$a, $b] as $u) { auth()->login($u); echo $u->name, ' : ', Gate::allows('voir', Location::find(1)) ? 'oui' : 'non', \"\\n\"; }"], sortie: "Duvet : non\nUne autre : oui" },
      indices: [
        "La fiche sait à qui elle appartient. Dans quelle colonne ?",
        "C'est la clé étrangère vers la table des personnes.",
        "On compare le numéro de la personne à <em>ce</em> numéro-là."
      ],
      reussite: "Les fiches se ferment, une à une. Le chat donne un dernier coup de patte. Le rideau tombe. Il n'y a plus que toi, devant. Tu as le temps de lire une ligne.",
      trouve: "Une <em>Policy</em> regarde l'objet lui-même : est-ce bien le sien ?"
    },
    {
      type: "ecrire", comme: "code",
      recit: "<em>Client 412. Quarante silences achetés. Motif : pour rire.</em> Tu refermes le registre, très vite. Ça ne te regarde pas. À partir d'aujourd'hui, les comptes ne s'ouvrent qu'au troisième badge.",
      demande: "Définis la Gate gerer-comptes : vraie si le rôle de $u est ADMINISTRATEUR.",
      montre: ["// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider", "{", "    public function boot(): void", "    {", "        @", "    }", "}"],
      reponses: ["Gate::define('gerer-comptes', fn (User $u) => $u->role === Role::ADMINISTRATEUR);", "Gate::define('gerer-comptes', function (User $u) {\n    return $u->role === Role::ADMINISTRATEUR;\n});"],
      faux: [
        { t: "Gate::define('gerer-comptes', fn (User $u) => $u->role = Role::ADMINISTRATEUR);", non: "Un seul signe égal : tu ne vérifies pas, tu <em>nommes</em>. Tout le monde devient administrateur en frappant à la porte." },
        { t: "Gate::define('gerer-comptes', fn (User $u) => $u->role === 'administrateur');", non: "Un badge, comparé à un mot. Même Mme Pincelèvres resterait dehors. Tu veux lui expliquer ?" },
        { t: "Gate::define('gerer-comptes', $u->role === Role::ADMINISTRATEUR);", non: "Qui est <code>$u</code> ? Au démarrage, il n'y a encore personne. Il faut une fonction, qu'on appellera plus tard." },
        { t: "Gate::allows('gerer-comptes', fn (User $u) => $u->role === Role::ADMINISTRATEUR);", non: "<code>allows</code> pose la question. Ici, on <em>écrit</em> la règle." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "@", "// console", "foreach (Role::cases() as $r) { auth()->login(User::factory()->create(['role' => $r])); echo $r->value, ' : ', Gate::allows('gerer-comptes') ? 'oui' : 'non', \"\\n\"; }"], sortie: "client : non\nvendeur : non\nadministrateur : oui" },
      indices: [
        "Deux morceaux : le nom de la porte, puis la règle.",
        "La règle est une fonction fléchée, qui reçoit <code>User $u</code>.",
        "Elle compare son rôle à un badge, avec trois signes égal."
      ],
      reussite: "Trois verrous : la route, le badge, la personne. La foule se disperse, sur ses semelles de feutre. Personne ne se regarde. Le boulanger achète un deuxième silence."
    }
  ],
  fin: "<em>Pour rire.</em> C'est une drôle de réponse, sur un formulaire. « Elle se moque de nous », dit Tison. Tu ne réponds pas. Tu penses à quelqu'un, plié en deux, la nuit, au milieu d'une place. Tu te promets de ne pas chercher qui.",
  acquis: "Tu sais nommer une autorisation, et vérifier à qui appartient une fiche.",
  suite: "Le soir, il fait lourd. Très loin, au-dessus des collines, quelque chose de violet s'approche. Quand il s'arrête devant le comptoir, il pleut un peu sur le paillasson. « Nom ? » écrit Tic. La vitrine tremble. « Ne dites rien, chuchote Molleton. <em>Écrivez.</em> »"
};
