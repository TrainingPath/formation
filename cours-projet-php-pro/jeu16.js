/* Leçon 16 — « Qui a mangé l'âge du capitaine ? », épisode 16 : deux portes emboîtées, une route hors du groupe, le refus qui manque, un groupe réservé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Trente-neuf escargots",
  decor: "age-portes",
  decorFin: "age-coupes",
  avant: "Un donjon dans la cour, douze chevaliers dans la maison, et un tableau que Maître Palais aimerait bien relire en paix.",
  debut: "Lundi. Un chevalier dans la réserve, un autre dans les comptes, et le baron qui s'est nommé lui-même grand maître des pâtissiers. Il faut trois espaces : /client, /vendeur, /gestion. Trois portes, trois clés. Et personne derrière la mauvaise.",
  but: "Que chacun entre chez lui, et nulle part ailleurs.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La réserve a deux portes, l'une derrière l'autre. À la première, on demande : es-tu connecté ? À la seconde : es-tu vendeur ? Trois personnes essaient : un passant sans compte, le baron, qui est client, et un vendeur.",
      demande: "Ils visitent /vendeur. Quels codes, dans cet ordre ?",
      montre: ["Route::middleware('auth')->group(function () {", "    Route::get('/client', fn () => 'vos âges');", "", "    Route::middleware('can:gerer-catalogue')->group(function () {", "        Route::get('/vendeur', fn () => 'la réserve');", "    });", "});"],
      reponses: ["302 403 200"],
      faux: [
        { t: "403 403 200", non: "Le passant n'a pas atteint la seconde porte. La première ne dit pas « interdit » : elle l'emmène à la page de connexion." },
        { t: "302 302 200", non: "Le baron est connecté : inutile de le renvoyer à l'entrée. On sait qui c'est. On lui dit non." },
        { t: "200 403 200", non: "Le passant, sans compte, tranquille dans la réserve ? La première porte est pour lui." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { Gate::define('gerer-catalogue', fn (User $u) => in_array($u->role, ['vendeur', 'admin'])); Gate::define('administrer', fn (User $u) => $u->role === 'admin'); } }", "// routes/web.php", "Route::get('/', fn () => csrf_field()); Route::get('/login', fn () => 'entrée')->name('login');", "@", "// console", "$codes = []; foreach ([null, 'client', 'vendeur'] as $r) { comme($r ? User::factory()->create(['role' => $r]) : null); $codes[] = Visiteur::demander('GET', '/vendeur')[0]; } echo implode(' ', $codes);"] },
      indices: [
        "Un groupe dans un groupe : on passe les deux filtres, dans l'ordre.",
        "Sans compte, une page web emmène vers la connexion : c'est une redirection.",
        "Connecté, mais sans le droit : « interdit »."
      ],
      reussite: "Le passant est reconduit. Le baron est refusé. Il demande à voir le responsable. On lui répond que ce n'est pas lui.",
      trouve: "Des groupes emboîtés : d'abord connecté (sinon 302), puis autorisé (sinon 403)."
    },
    {
      type: "toucher", code: true,
      recit: "Et pourtant, à onze heures, le baron est administrateur. Il s'est promu lui-même, d'une lettre bien tournée. La porte de la gestion est fermée, il a vérifié. Il est donc passé par la fenêtre.",
      demande: "Touche la ligne par où il est entré.",
      choix: [
        { t: "Route::middleware(['auth', 'can:administrer'])->group(function () {", non: "La grande porte. Elle a deux verrous, et ils tiennent." },
        { t: "    Route::get('/gestion', fn () => 'les comptes');", non: "Elle est derrière la porte. Personne n'est passé par là." },
        { t: "});", non: "Elle ferme le groupe. Regarde plutôt qui est resté dehors." },
        { t: "Route::post('/gestion/promouvoir/{user}', $promouvoir);", oui: true }
      ],
      preuve: { lang: "laravel", corrige: "Route::post('/gestion/promouvoir/{user}', $promouvoir)->middleware(['auth', 'can:administrer']);", dans: ["// database/migrations/2027_08_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { Gate::define('gerer-catalogue', fn (User $u) => in_array($u->role, ['vendeur', 'admin'])); Gate::define('administrer', fn (User $u) => $u->role === 'admin'); } }", "// routes/web.php", "Route::get('/', fn () => csrf_field()); Route::get('/login', fn () => 'entrée')->name('login');", "$promouvoir = function (User $user) { $user->update(['role' => 'admin']); return 'promu'; };", "@", "// console", "$baron = User::factory()->create(['role' => 'client']); comme($baron); Visiteur::demander('GET', '/');", "echo Visiteur::demander('POST', '/gestion/promouvoir/' . $baron->id)[0], ', et le baron est ', $baron->fresh()->role;"], sortie: "403, et le baron est client" },
      indices: [
        "Un groupe protège ce qui est <em>dedans</em>.",
        "Où s'arrête-t-il ? Qu'est-ce qu'il y a après ?",
        "Une adresse qui commence par <code>/gestion</code>, et que rien ne garde."
      ],
      reussite: "Tu fais rentrer la ligne dans le groupe. Le baron redevient client, en plein discours. Il finit sa phrase, par politesse.",
      trouve: "Une route écrite après la fin du groupe n'a aucun de ses filtres."
    },
    {
      type: "toucher",
      recit: "Maître Palais a deux refus au menu. Par distraction, on met sur <code>/gestion</code> la clé des vendeurs, au lieu de celle des admins. Les deux essais restent verts. Lui aussi, mais de colère.",
      demande: "Quel refus manque à son menu ?",
      montre: ["$this->actingAs($client)->get('/vendeur')->assertForbidden();", "$this->actingAs($client)->get('/gestion')->assertForbidden();"],
      choix: [
        { t: "Un client frappe à <code>/client</code>", non: "Il est chez lui. Il n'y a rien à refuser." },
        { t: "Un admin frappe à <code>/vendeur</code>", non: "Il a le droit d'entrer partout. Ce n'est pas un refus non plus." },
        { t: "Un vendeur frappe à <code>/gestion</code>", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { Gate::define('gerer-catalogue', fn (User $u) => in_array($u->role, ['vendeur', 'admin'])); Gate::define('administrer', fn (User $u) => $u->role === 'admin'); } }", "// routes/web.php", "Route::middleware(['auth', 'can:gerer-catalogue'])->group(function () { Route::get('/vendeur', fn () => 'la réserve'); Route::get('/gestion', fn () => 'les comptes'); });", "// tests/Feature/RefusTest.php", "use RefreshDatabase; public function test_refus(): void { $client = User::factory()->create(['role' => 'client']); $vendeur = User::factory()->create(['role' => 'vendeur']);", "if (is_file(base_path('troisieme'))) { $this->actingAs($vendeur)->get('/gestion')->assertForbidden(); return; }", "@", "}", "// console", "essayer('les deux du menu'); touch('troisieme'); essayer('le vendeur à /gestion');"], sortie: "les deux du menu : vert\nle vendeur à /gestion : rouge" },
      indices: [
        "Trois rôles, trois portes. Quels couples devraient être refusés ?",
        "Deux sont déjà au menu, et tous les deux parlent du même rôle.",
        "Qui a la clé de la réserve, et ne doit pas entrer à la direction ?"
      ],
      reussite: "Le troisième est rouge, tout de suite. On remet la bonne clé. Trois refus, trois verts. Maître Palais respire par le nez.",
      trouve: "Un refus par couple « rôle et porte ». Celui qu'on n'essaie pas est celui qui s'ouvre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à bâtir la direction pour de bon, dans la maison des gens connectés. Une seconde porte, avec sa clé à elle, <code>administrer</code>. Et la page derrière, pas devant.",
      demande: "Ouvre un groupe réservé à cette permission. Dedans : GET /gestion, méthode index de GestionController.",
      montre: ["Route::middleware('auth')->group(function () {", "    Route::get('/client', [ClientController::class, 'index']);", "    @", "});"],
      reponses: ["Route::middleware('can:administrer')->group(function () {\n    Route::get('/gestion', [GestionController::class, 'index']);\n});"],
      faux: [
        { t: "Route::middleware('administrer')->group(function () {\n    Route::get('/gestion', [GestionController::class, 'index']);\n});", non: "Laravel cherche un filtre qui s'appellerait « administrer ». Une permission s'annonce avec un petit mot devant, et deux points." },
        { t: "Route::get('/gestion', [GestionController::class, 'index']);", non: "La page est là, sans sa porte. Le baron est déjà assis." },
        { t: "Route::middleware('can:administrer')->group(function () {\n});\nRoute::get('/gestion', [GestionController::class, 'index']);", non: "Une belle porte, qui ne garde rien. La page est restée dehors." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; }", "// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider { public function boot(): void { Gate::define('gerer-catalogue', fn (User $u) => in_array($u->role, ['vendeur', 'admin'])); Gate::define('administrer', fn (User $u) => $u->role === 'admin'); } }", "// app/Http/Controllers/ClientController.php", "public function index() { return 'vos âges'; }", "// app/Http/Controllers/GestionController.php", "public function index() { return 'les comptes'; }", "// routes/web.php", "Route::get('/', fn () => csrf_field()); Route::get('/login', fn () => 'entrée')->name('login');", "@", "// console", "foreach (['client', 'vendeur', 'admin'] as $r) { comme(User::factory()->create(['role' => $r])); echo $r, ' : ', Visiteur::demander('GET', '/gestion')[0], \"\\n\"; }"], sortie: "client : 403\nvendeur : 403\nadmin : 200" },
      indices: [
        "La même forme que le groupe qui l'entoure, avec un autre filtre.",
        "Le filtre : <code>can:</code>, collé au nom de la permission.",
        "La route va entre les accolades, comme celle de <code>/client</code>."
      ],
      reussite: "Trois portes, trois clés. Le baron essaie la troisième, avec son épée. L'épée plie. « Du bon travail », reconnaît-il."
    }
  ],
  fin: "Dans la réserve, derrière les Grands âges, on retrouve trente-neuf coupes. <em>Grande Traversée, premier prix, Cap. Clapot.</em> Trente-neuf ans de suite. « Il doit aller drôlement vite », dit Tison. Sur chaque coupe, il y a un petit escargot. « Et il a drôlement mauvais goût. »",
  acquis: "Tu sais bâtir des espaces séparés, et prouver chaque refus.",
  suite: "Frangipane ne dort plus. Dans cinq jours, si la boîte est vide, elle devra dire son âge tout haut, devant la ville entière. « Je préfère encore épouser le baron. » Le baron a entendu. Il est parti acheter des fleurs."
};
