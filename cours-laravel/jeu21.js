/* Leçon 21 — « Cap sur nulle part », épisode 21 : l'examen. Tout le cours, et la dernière réponse.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Ici, rien",
  decor: "cap-midi",
  decorFin: "cap-gant-bleu",
  avant: "Toute l'île est derrière une toile où Badigeon a peint… la mer. La peinture n'est pas sèche.",
  debut: "Midi. La brume se lève d'un coup, comme un rideau. <em>L'Exacte</em> est à cent mètres de la toile. Graticule est debout à l'avant, la carte sur un pupitre, le crayon taillé. Derrière la toile, cent seize personnes retiennent leur souffle. Et un fantôme, qui n'en a pas.",
  but: "Réponds à sa dernière question.",
  etapes: [
    {
      type: "toucher",
      recit: "« Procédons dans l'ordre », dit-il. Il ouvre le registre des adresses, et il pose le doigt sur <code>/nulle-part</code>. Il n'est pas connecté, bien sûr. Le poulpe a une ligne toute prête. Tu l'arrêtes à temps.",
      demande: "Avec cette ligne, que recevrait Graticule ?",
      montre: ["Route::get('/nulle-part', [PlageController::class, 'index'])", "    ->middleware('auth');"],
      choix: [
        { t: "Une page 404 : il n'y a rien ici", non: "Ce serait parfait. Mais cette garde-là ne dit pas « il n'y a rien ». Elle dit autre chose." },
        { t: "La page de connexion : qui êtes-vous ?", oui: true },
        { t: "La plage", non: "La garde fait son travail : il n'entre pas. Mais que lui dit-elle ?" }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/PlageController.php", "public function index() { return 'Du sable !'; }", "// routes/web.php", "Route::get('/entrer', fn () => 'qui êtes-vous ?')->name('login');", "@", "// console", "visiter('GET /nulle-part', 'ACTUALISER');"], sortie: "→ /entrer\nqui êtes-vous ?" },
      indices: [
        "Il n'est pas connecté : la garde l'arrête.",
        "Où envoie-t-elle ceux qu'elle ne connaît pas ?",
        "Vers Madame Coupée, et sa pelote."
      ],
      reussite: "« Connectez-vous. » Une porte fermée, c'est encore une porte. On ne ferme pas à clé une pièce qui n'existe pas. Le poulpe rature sa ligne, avec six bras.",
      trouve: "<code>middleware('auth')</code> envoie vers la connexion. Pour un secret, c'est déjà un aveu."
    },
    {
      type: "toucher", code: true,
      recit: "En attendant, il signe le livre d'or : « Très belle vue. » Et, sans en avoir l'air, il glisse dans le formulaire une case de plus, <code>user_id</code>, avec ton numéro. Il vérifie toujours tout.",
      demande: "Touche la ligne qui le laisserait signer à ta place.",
      montre: ["$valides = $request->validate([", "    'auteur' => 'required|max:100', 'contenu' => 'required|min:5|max:500',", "]);", "Signature::create($request->all());", "return redirect()->route('signatures.index')->with('succes', 'Merci !');"],
      choix: [
        { t: "'auteur' => 'required|max:100', 'contenu' => 'required|min:5|max:500',", non: "Les règles sont bonnes. Mais encore faut-il se servir de ce qu'elles rendent." },
        { t: "Signature::create($request->all());", oui: true },
        { t: "return redirect()->route('signatures.index')->with('succes', 'Merci !');", non: "Une redirection, un message d'un instant. C'est du travail soigné, comme il dit." }
      ],
      preuve: { lang: "laravel", corrige: "Signature::create($valides);", dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->nullable()->constrained(); $table->string('auteur'); $table->text('contenu'); $table->timestamps(); });", "// app/Models/Signature.php", "protected $fillable = ['auteur', 'contenu', 'user_id'];", "// routes/web.php", "Route::get('/', fn () => csrf_field())->name('signatures.index');", "Route::post('/', function (Request $request) {", "@", "});", "// console", "User::factory()->create();", "visiter('POST / auteur=G&contenu=Belle+vue&user_id=1');", "echo Signature::first()->user_id ? 'signé à la place du capitaine' : 'signé par un inconnu';"], sortie: "→ /\nsigné par un inconnu" },
      indices: [
        "On a bien contrôlé les cases. Et ensuite ?",
        "<code>all()</code>, c'est <em>tout</em> ce qui est arrivé. Même ce qu'on n'attendait pas.",
        "La ligne qui enregistre n'utilise pas ce qu'on vient de valider."
      ],
      reussite: "On n'enregistre que ce qu'on a vérifié. La case de trop tombe à l'eau. <em>Plouf.</em> Il la regarde couler. « Excellent », dit-il. On dirait qu'il est content pour vous.",
      trouve: "Valider ne suffit pas : on enregistre <code>$valides</code>, jamais <code>$request->all()</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Derrière la toile, sans un bruit, <em>L'Éloquente</em> a fait passer l'autre registre. Il reste une ligne à remplir. Bigorneau prend la plume. Il s'applique. Cette fois, il met les majuscules.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// 116 passagers sont déjà arrivés, il en manque un", "$p = Passager::where('nom', 'Bigorneau')->first();", "$p->destination = 'Nulle-Part';", "$p->arrive = true;", "$p->save();", "echo Passager::where('arrive', true)->count();"],
      reponses: ["117"],
      faux: [
        { t: "116", non: "Et Bigorneau ? Sa ligne vient d'être enregistrée." },
        { t: "1", non: "On compte tous ceux qui sont arrivés, pas seulement le dernier." },
        { t: "118", non: "On a modifié une ligne. On n'en a pas ajouté." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('destination')->nullable(); $table->boolean('arrive')->default(false); $table->timestamps(); });", "// app/Models/Passager.php", "class Passager extends Model { }", "// console", "foreach (range(1, 116) as $i) DB::table('passagers')->insert(['nom' => \"n° $i\", 'arrive' => true]); DB::table('passagers')->insert(['nom' => 'Bigorneau']);", "@"] },
      indices: [
        "Cent seize sont déjà notés comme arrivés.",
        "La ligne de Bigorneau change, et elle est bien enregistrée.",
        "Un de plus."
      ],
      reussite: "« Arrivé : Nulle-Part. » Il relit la ligne trois fois. Puis il se met les deux nageoires sur la bouche, pour ne pas crier. Personne ne crie. C'est le plus grand silence du monde.",
      trouve: "Lire, changer, enregistrer, compter : la cale dit toujours la vérité. La voile, elle, montre ce qu'on veut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Dernière question », dit Graticule. Son compas montre droit devant. Ses yeux ne voient que la mer. « Y a-t-il quelque chose, à cette adresse ? » Le poulpe te regarde. Tout le monde te regarde.",
      demande: "Si personne n'est connecté, coupe avec un 404. Sinon, rends la vue <code>plage</code>.",
      montre: ["Route::get('/nulle-part', function () {", "    @", "});"],
      reponses: ["if (!Auth::check()) {\n    abort(404);\n}\nreturn view('plage');", "if (Auth::check()) {\n    return view('plage');\n}\nabort(404);", "if (!Auth::user()) {\n    abort(404);\n}\nreturn view('plage');", "if (Auth::guest()) {\n    abort(404);\n}\nreturn view('plage');", "abort_if(!Auth::check(), 404);\nreturn view('plage');", "abort_unless(Auth::check(), 404);\nreturn view('plage');", "if (!Auth::check()) {\n    return abort(404);\n}\nreturn view('plage');", "if (!Auth::check()) {\n    abort(404);\n} else {\n    return view('plage');\n}", "if (Auth::check()) {\n    return view('plage');\n} else {\n    abort(404);\n}", "if (!Auth::check()) abort(404);\nreturn view('plage');", "if (Auth::check() === false) {\n    abort(404);\n}\nreturn view('plage');"],
      faux: [
        { t: "if (!Auth::check()) {\n    abort(403);\n}\nreturn view('plage');", non: "« Interdit » ? On a déjà donné. On n'interdit pas le vide." },
        { t: "abort(404);", non: "Introuvable pour tout le monde. Même pour ceux qui y habitent : ils ne rentreraient plus chez eux." },
        { t: "return view('plage');", non: "Cent dix-sept personnes lui font coucou." },
        { t: "if (Auth::check()) {\n    abort(404);\n}\nreturn view('plage');", non: "À l'envers : on montre l'île à l'inconnu, et l'on perd les habitants." },
        { t: "if (!Auth::check()) {\n    return redirect()->route('login');\n}\nreturn view('plage');", non: "Une porte fermée, c'est encore une porte." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// routes/web.php", "@", "{{-- resources/views/plage.blade.php --}}", "Bienvenue à Nulle-Part !", "// console", "visiter('GET /nulle-part'); comme(User::factory()->create()); visiter('GET /nulle-part');"], sortie: "404\nBienvenue à Nulle-Part !" },
      indices: [
        "Une condition, puis une réponse. L'inconnu d'abord.",
        "« Quelqu'un est-il connecté ? » : <code>Auth::check()</code>. Le contraire, avec un point d'exclamation.",
        "<code>if (…) { abort(…); }</code>, puis <code>return view(…);</code>"
      ],
      reussite: "« 404, dit le poulpe. Introuvable. » Il ne rougit même pas. Graticule regarde la mer, vide, jusqu'au bout. Il regarde son compas. Puis il tend la main, et il effleure la toile."
    }
  ],
  fin: "Quand il la retire, il y a du bleu sur le gant blanc. Un tout petit peu. Il le regarde longtemps. Personne ne respire plus. Alors il remet la main dans sa poche, il se penche sur sa carte, et dans la dernière case, d'une écriture parfaitement droite, il inscrit : « Ici, rien. »",
  acquis: "Tu tiens Laravel d'un bout à l'autre : l'adresse, le contrôleur, les données, la vue. Et ce que l'on ne dit pas.",
  suite: "La carte est complète, et tout le monde la croit. Plus personne ne cherchera. Dans un coin de la case, en tout petit, il a dessiné un dragon, un doigt sur la bouche. Au port, on te demande d'où tu viens. « De nulle part », dis-tu."
};
