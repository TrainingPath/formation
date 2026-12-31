/* Leçon 10 — « Qui a mangé l'âge du capitaine ? », épisode 10 : un bouton caché ne protège rien, un rôle dans une liste, chercher parmi les siennes, l'essai d'accès croisé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Ça ne se demande pas",
  decor: "age-rue",
  decorFin: "age-boite-ouverte",
  avant: "La boîte 12 est à la page 12, la boîte 13 à la page 13. Une dame vient de changer un chiffre dans l'adresse.",
  debut: "Mardi. C'est la catastrophe. Toute la ville connaît l'âge de toute la ville. « Soixante-deux ? Vous m'aviez dit quarante ! » On ne se salue plus, on se crie des nombres. Frangipane est assise sur la boîte numéro 1. C'est la sienne. Elle ne bougera pas.",
  but: "Que chacun ne voie que sa boîte, même s'il sait compter.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Mais j'avais caché le bouton ! » dit Frangipane. C'est vrai. Sur sa page, la dame ne voit aucun lien vers la boîte du voisin. Alors elle tape l'adresse, avec un doigt : <code>/boites/13</code>.",
      demande: "Elle est cliente, et connectée. Quel code reçoit-elle ?",
      montre: ["Route::get('/boites/{id}', function ($id) {", "    return 'Âge : ' . Boite::findOrFail($id)->bougies;", "})->middleware('auth');"],
      reponses: ["200"],
      faux: [
        { t: "403", non: "Il faudrait que quelqu'un dise non. Lis les trois lignes : personne ne demande à qui est la boîte." },
        { t: "404", non: "La boîte 13 existe bel et bien. <code>findOrFail</code> n'en demande pas plus." },
        { t: "302", non: "Ça, c'est pour les inconnus, qu'on renvoie à l'entrée. Elle, elle est connectée." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_10_000001_boites.php", "Schema::create('boites', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->unsignedInteger('bougies')->nullable(); $t->timestamps(); });", "// app/Models/Boite.php", "protected $guarded = [];", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; public function boites() { return $this->hasMany(Boite::class, 'client_id'); } }", "// routes/web.php", "@", "// console", "$dame = User::factory()->create(); $voisin = User::factory()->create(); Boite::create(['id' => 12, 'client_id' => $dame->id, 'bougies' => 62]); Boite::create(['id' => 13, 'client_id' => $voisin->id, 'bougies' => 71]);", "comme($dame); echo Visiteur::demander('GET', '/boites/13')[0];"] },
      indices: [
        "Le filtre <code>auth</code> ne pose qu'une question : es-tu connecté ?",
        "Elle l'est. La boîte existe. Qui d'autre l'arrêterait ?",
        "Personne. Tout va donc « bien »."
      ],
      reussite: "Et voilà l'âge du voisin. Cacher un bouton, c'est tirer un rideau devant une porte ouverte.",
      trouve: "Un lien caché ne protège rien. C'est le serveur qui ferme, sur la donnée."
    },
    {
      type: "toucher", code: true,
      recit: "Les vendeurs, eux, ont le droit d'ouvrir toutes les boîtes : il faut bien faire la poussière. Le rôle est un simple mot, dans la table des comptes : client, vendeur ou admin.",
      demande: "Quelle règle laisse entrer les vendeurs et les admins, et personne d'autre ?",
      montre: ["Gate::define('ouvrir-tout', fn (User $u) => @);"],
      choix: [
        { t: "$u->role === 'vendeur' || 'admin'", non: "Un mot tout seul, comme <code>'admin'</code>, vaut toujours vrai. Toute la ville entre, avec les poussettes." },
        { t: "in_array($u->role, ['vendeur', 'admin'])", oui: true },
        { t: "$u->role === ['vendeur', 'admin']", non: "Un mot n'est jamais égal à une liste. Personne n'entre, pas même Frangipane." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// console", "@", "foreach (['client', 'vendeur', 'admin'] as $r) { auth()->login(User::factory()->create(['role' => $r])); echo $r, ' : ', Gate::allows('ouvrir-tout') ? 'entrez' : 'non', \"\\n\"; }"], sortie: "client : non\nvendeur : entrez\nadmin : entrez" },
      indices: [
        "Lis chaque règle avec un client. Laquelle lui répond non ?",
        "Puis avec un vendeur. Laquelle lui répond oui ?",
        "« Ce mot est-il dans cette liste ? » : il existe une fonction pour ça."
      ],
      reussite: "Les vendeurs entrent, avec un chiffon. Ils époussettent la boîte 1 en faisant le tour de Frangipane.",
      trouve: "<code>in_array($u->role, […])</code> : ce rôle est-il dans la liste ?"
    },
    {
      type: "ecrire", comme: "code",
      recit: "Restent les clients. On ne va plus chercher la boîte partout, pour vérifier ensuite. On ne cherche que parmi les <em>siennes</em>. Celle du voisin devient introuvable, comme si elle n'existait pas.",
      demande: "Range dans $boite la boîte $id, cherchée parmi celles de la personne connectée. Elle a une relation boites.",
      montre: ["Route::get('/boites/{id}', function ($id) {", "    @", "    return 'Âge : ' . $boite->bougies;", "})->middleware('auth');"],
      reponses: ["$boite = auth()->user()->boites()->findOrFail($id);", "$boite = Auth::user()->boites()->findOrFail($id);", "$boite = request()->user()->boites()->findOrFail($id);", "$boite = Boite::where('client_id', auth()->id())->findOrFail($id);"],
      faux: [
        { t: "$boite = Boite::findOrFail($id);", non: "N'importe quelle boîte, pour n'importe qui. C'est la porte d'hier." },
        { t: "$boite = auth()->user()->boites()->find($id);", non: "Chez le voisin, <code>find</code> ne trouve rien, et se tait. C'est la ligne d'après qui tombe : 500." },
        { t: "$boite = auth()->user()->findOrFail($id);", non: "Là, tu cherches la <em>personne</em> numéro 13. Il manque la relation." },
        { t: "$boite = auth()->boites()->findOrFail($id);", non: "<code>auth()</code> tient la porte. La personne, on la lui demande : <code>->user()</code>." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_10_000001_boites.php", "Schema::create('boites', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->unsignedInteger('bougies')->nullable(); $t->timestamps(); });", "// app/Models/Boite.php", "protected $guarded = [];", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; public function boites() { return $this->hasMany(Boite::class, 'client_id'); } }", "// routes/web.php", "@", "// console", "$dame = User::factory()->create(); $voisin = User::factory()->create(); Boite::create(['id' => 12, 'client_id' => $dame->id, 'bougies' => 62]); Boite::create(['id' => 13, 'client_id' => $voisin->id, 'bougies' => 71]);", "comme($dame); visiter('GET /boites/12', 'GET /boites/13');"], sortie: "Âge : 62\n404" },
      indices: [
        "Pars de la personne connectée : <code>auth()->user()</code>.",
        "Continue par sa relation, avec des parenthèses : on n'a pas fini la question.",
        "Finis par la recherche qui répond 404 quand elle ne trouve pas."
      ],
      reussite: "« Introuvable », dit la page 13. « Je l'ai pourtant vue hier », dit la dame. On lui répond que non.",
      trouve: "Chercher chez soi, et seulement chez soi : ailleurs, c'est 404. On n'apprend même pas que ça existe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une porte refermée peut se rouvrir, un jour de distraction. Il faut un essai qui refasse exactement le geste de la dame, à chaque envoi, pour toujours. On l'appelle l'accès croisé.",
      demande: "Connecte $dame, fais-lui demander /boites/13, et exige le code « introuvable ».",
      montre: ["public function test_la_dame_ne_voit_pas_la_boite_du_voisin(): void", "{", "    $dame = $this->proprietaireDeLaBoite12();", "    @", "}"],
      reponses: ["$this->actingAs($dame)->get('/boites/13')->assertStatus(404);", "$this->actingAs($dame)->get('/boites/13')->assertNotFound();"],
      faux: [
        { t: "$this->get('/boites/13')->assertStatus(404);", non: "Personne n'est connecté : on est renvoyé à l'entrée, et l'essai n'a rien essayé du tout." },
        { t: "$this->actingAs($dame)->get('/boites/12')->assertStatus(404);", non: "C'est la sienne ! Celle-là, elle a le droit de la voir." },
        { t: "$this->actingAs($dame)->get('/boites/13')->assertOk();", non: "Tu exiges que la porte soit ouverte. Maître Palais avale de travers." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_10_000001_boites.php", "Schema::create('boites', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->unsignedInteger('bougies')->nullable(); $t->timestamps(); });", "// app/Models/Boite.php", "protected $guarded = [];", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; public function boites() { return $this->hasMany(Boite::class, 'client_id'); } }", "// routes/web.php", "Route::get('/login', fn () => 'entrée')->name('login');", "Route::get('/boites/{id}', fn ($id) => (is_file(base_path('ouvert')) ? Boite::findOrFail($id) : auth()->user()->boites()->findOrFail($id))->bougies)->middleware('auth');", "// tests/Feature/CroiseTest.php", "use RefreshDatabase; private function proprietaireDeLaBoite12(): User {", "$dame = User::factory()->create(); $voisin = User::factory()->create(); Boite::create(['id' => 12, 'client_id' => $dame->id, 'bougies' => 62]); Boite::create(['id' => 13, 'client_id' => $voisin->id, 'bougies' => 71]);", "return $dame; }", "@", "// console", "essayer('porte fermée'); touch('ouvert'); essayer('porte rouverte');"], sortie: "porte fermée : vert\nporte rouverte : rouge" },
      indices: [
        "Trois maillons : qui est là, ce qu'elle demande, ce qu'on attend.",
        "<code>actingAs</code> connecte, <code>get</code> demande.",
        "« Introuvable » : le même nombre que sur toutes les pages perdues du monde."
      ],
      reussite: "Vert. Tu rouvres la porte, pour voir : rouge, aussitôt. Tu la refermes. Maître Palais s'essuie le front avec la serviette verte."
    }
  ],
  fin: "Mais toute la ville a eu le temps de lire. Boîte 42 : <em>Clapot, né un 21 août, à midi</em>. « Le 21 ! s'écrie Frangipane. Mais c'est le jour de la course ! Il aura quatre-vingts ans ! » Tout le monde se tait. Elle joint les mains. « On va lui faire une <em>surprise</em>. »",
  acquis: "Tu sais fermer une page sur la donnée, et prouver qu'elle reste fermée.",
  suite: "Mercredi, onze heures. M. Demi entre en courant, un gâteau sous chaque bras. « Je rends quarante ans, j'en prends soixante, vite, j'ai un train. » Il souffle toutes les bougies d'un coup. Enfin, presque. Au milieu, il tousse."
};
