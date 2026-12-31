/* Leçon 20 — « Cap sur nulle part », épisode 20 : le projet, dans l'ordre : données, règles, adresses, contrôleur, vues, tests.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Beaucoup de bleu",
  decor: "cap-couture",
  decorFin: "cap-bleu",
  avant: "Demain, à midi, la brume se lèvera pour une heure. Graticule ne demandera plus rien : il regardera.",
  debut: "« Du dehors, on ne voit jamais le navire. On voit ce que je peins. » Tout le monde se tourne vers Badigeon. Elle est devenue toute blanche. « Il me faudrait du bleu, dit-elle. <em>Beaucoup</em> de bleu. » Il reste une nuit, cent dix-sept personnes, et une île à faire disparaître.",
  but: "Monte tout, dans le bon ordre, avant l'aube.",
  etapes: [
    {
      type: "ordonner",
      recit: "Tout le monde parle en même temps. Le roi veut commencer par peindre, parce que c'est joli. « On ne peint pas une toile qui n'est pas cousue ! » crie Badigeon. On part des données, vers ce qui se voit.",
      demande: "Range les travaux dans l'ordre du métier.",
      morceaux: ["La migration : la structure des données", "Le modèle : leurs règles", "Les routes : les adresses", "Le contrôleur : celui qui y répond", "Les vues : ce que l'on voit", "Les tests : la preuve"],
      indices: [
        "On ne peut pas montrer une table qui n'existe pas.",
        "Les adresses, puis celui qui y répond, puis ce qu'il montre.",
        "La preuve arrive en dernier : il faut quelque chose à vérifier."
      ],
      reussite: "Chacun a son poste. La géante tend la toile, les jumeaux cousent, les dragons savants tiennent les lanternes. Le fantôme donne son drap. C'était son seul vêtement. Il est très courageux.",
      trouve: "Des données vers l'affichage : migration, modèle, routes, contrôleur, vues, tests."
    },
    {
      type: "toucher", code: true,
      recit: "Le livre d'or, lui, doit rester ouvert. Un livre fermé, ce serait louche. On relit la méthode qui enregistre une signature. L'une de ses lignes croit sur parole le premier venu.",
      demande: "Touche-la.",
      montre: ["$valides = $request->validate([", "    'auteur' => 'required|max:100', 'contenu' => 'required|min:5|max:500',", "]);", "$valides['user_id'] = $request->input('user_id');", "Signature::create($valides);", "return redirect()->route('signatures.index');"],
      choix: [
        { t: "'auteur' => 'required|max:100', 'contenu' => 'required|min:5|max:500',", non: "Deux cases, deux règles. Celle-là se méfie très bien." },
        { t: "$valides['user_id'] = $request->input('user_id');", oui: true },
        { t: "Signature::create($valides);", non: "Elle enregistre ce qu'on lui donne. La question, c'est de savoir ce qu'on lui a donné." },
        { t: "return redirect()->route('signatures.index');", non: "Une redirection après un POST : c'est exactement ce qu'il faut." }
      ],
      preuve: { lang: "laravel", corrige: "$valides['user_id'] = Auth::id();", dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->nullable()->constrained(); $table->string('auteur'); $table->text('contenu'); $table->timestamps(); });", "// app/Models/Signature.php", "protected $fillable = ['auteur', 'contenu', 'user_id'];", "// routes/web.php", "Route::get('/', fn () => csrf_field())->name('signatures.index');", "Route::post('/', function (Request $request) {", "@", "});", "// console", "User::factory()->create();", "visiter('POST / auteur=G&contenu=Belle+vue&user_id=1');", "echo Signature::first()->user_id ? 'signé à la place du capitaine' : 'signé par un inconnu';"], sortie: "→ /\nsigné par un inconnu" },
      indices: [
        "L'une de ces lignes prend quelque chose dans le formulaire, sans l'avoir contrôlé.",
        "Qui est en train de signer ? Qui est bien placé pour le savoir ?",
        "Le serveur sait qui est connecté. Le formulaire, lui, raconte ce qu'il veut."
      ],
      reussite: "Il suffisait d'ajouter une case cachée pour signer « Sans-Nom ». Désormais, c'est le navire qui dit qui tient la plume. Pas la plume.",
      trouve: "Qui est connecté, le serveur le sait : <code>Auth::id()</code>. Jamais une case du formulaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Graticule n'a pas de compte. S'il signe, il n'y aura pas de <code>user_id</code>. Et si la base refuse la case vide, il verra une erreur. Une erreur, pour lui, c'est une preuve.",
      demande: "Que glisser à cet endroit, pour qu'une signature sans compte soit acceptée ?",
      montre: ["$table->foreignId('user_id')@->constrained();"],
      reponses: ["->nullable()"],
      faux: [
        { t: "->default(0)", non: "L'utilisateur numéro zéro ? Il n'existe pas. Et la clé étrangère, elle, vérifie." },
        { t: "->optional()", non: "C'est bien l'idée. Mais Rabot attend le mot des bases de données : celui de la case vide." },
        { t: "->unique()", non: "Une seule signature par personne ? Et toujours pas de case vide." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id();", "@", "$table->string('auteur'); $table->timestamps(); });", "// console", "DB::table('signatures')->insert(['auteur' => 'G']);", "echo 'signature acceptée';"], sortie: "signature acceptée" },
      indices: [
        "La colonne doit accepter <code>NULL</code>.",
        "On l'a déjà fait, pour ceux qui ne savaient pas où ils allaient.",
        "Une flèche, le mot anglais « qui peut être nul », et ses parenthèses."
      ],
      reussite: "Sans compte, sans un froncement de sourcils. « Qu'il signe, dit Madame Coupée. Qu'il signe donc. » Elle a cousu trois cents mouchoirs bout à bout, sans lever les yeux.",
      trouve: "Une clé étrangère peut être vide : <code>foreignId('…')->nullable()->constrained()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière page, celle du livre d'or. Dehors, Badigeon est en haut d'une échelle de deux cents barreaux. Un pinceau dans chaque main, et un troisième au bout de la queue.",
      demande: "Les signatures dont <code>publie</code> est vrai, avec leur <code>user</code> d'avance, les plus récentes d'abord, dix par page.",
      montre: ["return view('signatures.index', [", "    'signatures' => @,", "]);"],
      reponses: ["Signature::with('user')->where('publie', true)->latest()->paginate(10)", "Signature::with('user')->latest()->where('publie', true)->paginate(10)", "Signature::where('publie', true)->with('user')->latest()->paginate(10)", "Signature::where('publie', true)->latest()->with('user')->paginate(10)", "Signature::latest()->with('user')->where('publie', true)->paginate(10)", "Signature::latest()->where('publie', true)->with('user')->paginate(10)", "Signature::with('user')->where('publie', true)->orderBy('created_at', 'desc')->paginate(10)"],
      faux: [
        { t: "Signature::where('publie', true)->latest()->paginate(10)", non: "Dix signatures, et dix descentes dans la cale pour retrouver qui les a écrites. Prends un panier." },
        { t: "Signature::with('user')->latest()->paginate(10)", non: "Même celles que tu as cachées ? Surtout celles-là, on dirait." },
        { t: "Signature::with('user')->where('publie', true)->paginate(10)", non: "Les plus vieilles sont devant. Bonjour, Prunelle." },
        { t: "Signature::with('user')->where('publie', true)->latest()->get()", non: "Toutes d'un coup. La page fait douze mètres de haut." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained(); $table->boolean('publie'); $table->timestamps(); });", "// app/Models/Signature.php", "public function user() { return $this->belongsTo(User::class); }", "{{-- resources/views/signatures/index.blade.php --}}", "ok", "// console", "User::factory()->create(); foreach (range(1, 117) as $i) DB::table('signatures')->insert(['user_id' => 1, 'publie' => $i !== 11, 'created_at' => now()->subDays(200 - $i)]);", "function index() {", "@", "}", "$o = ordres(function () use (&$l) { $l = index()->getData()['signatures']; foreach ($l as $s) $s->user->name; });", "echo count($l), ' signatures sur ', $l->total(), ', ', count($o), ' requêtes, en tête la n° ', $l->first()->id;"], sortie: "10 signatures sur 116, 3 requêtes, en tête la n° 117" },
      indices: [
        "Quatre maillons, reliés par des flèches. Le dernier découpe en pages.",
        "Le panier, le filtre, le tri : <code>with</code>, <code>where</code>, <code>latest</code>.",
        "<code>Signature::with('user')->where(…)->latest()->paginate(…)</code>"
      ],
      reussite: "Trois requêtes, et pas un secret qui dépasse. Tu relis toutes les signatures à la lanterne, jusqu'à la dernière. Tu les avais tous oubliés. Eux, non. Ils ont écrit ton chapeau dans toutes les marges."
    }
  ],
  fin: "À l'aube, la toile fait deux milles de long. Il y a le drap du fantôme, la cape du roi, la nappe du dimanche. Badigeon redescend de son échelle, bleue de la tête à la queue. « C'est mon chef-d'œuvre, dit-elle. Regarde bien. » Tu regardes. La mer. Le ciel. Et rien d'autre.",
  acquis: "Tu sais monter une application Laravel entière, des données jusqu'à la page.",
  suite: "C'est tellement vide qu'une mouette s'y cogne. Derrière la toile, cent dix-sept personnes n'osent plus bouger. Il est onze heures. La brume commence à pâlir. Bigorneau te tire par la manche. « La peinture, chuchote-t-il. Elle n'est pas <em>sèche</em>. »"
};
