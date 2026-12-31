/* Leçon 17 — « Cap sur nulle part », épisode 17 : les middlewares, leur ordre, $next, les Gates, le 403.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Onze minutes de soleil",
  decor: "cap-ile",
  decorFin: "cap-brume",
  avant: "Madame Coupée sait maintenant qui tu es. Dans la brume, une lumière s'est allumée : on vous attend.",
  debut: "La brume s'écarte, et la voilà. Des cabanes, des lampions, du linge qui sèche, et cent seize personnes sur la plage, qui agitent n'importe quoi. « Capitaine ! » crie une géante, et toutes les mouettes s'envolent. C'est le plus beau jour de ta vie. Il dure onze minutes. Puis, dans le blanc, une cloche.",
  but: "Mets une garde devant chaque porte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "C'est <em>L'Exacte</em>. Dans une brume pareille, on ne voit pas sa propre main. Graticule ne voit donc rien : il <em>demande</em>. Une adresse, une réponse. Il faut des gardes sur le chemin des questions.",
      demande: "Qu'ajouter, pour réserver la plage à ceux qui sont connectés ?",
      montre: ["Route::get('/plage', [PlageController::class, 'index'])", "    @;"],
      choix: [
        { t: "->name('auth')", non: "Elle s'appelle « auth », maintenant. Et elle est grande ouverte." },
        { t: "->middleware('auth')", oui: true },
        { t: "->auth()", non: "Cette garde-là ne répond pas à ce nom. Il faut dire quelle <em>sorte</em> de chose on pose sur le chemin." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/PlageController.php", "public function index() { return 'Du sable !'; }", "// routes/web.php", "Route::get('/entrer', fn () => 'qui es-tu ?')->name('login');", "@", "// console", "visiter('GET /plage');"], sortie: "→ /entrer" },
      indices: [
        "Un filtre placé au milieu du chemin.",
        "En anglais, « logiciel du milieu ».",
        "Une flèche, <code>middle…</code>, et le nom de la garde."
      ],
      reussite: "Première garde en place. Elle ne dit ni oui, ni non : elle renvoie les curieux vers la passerelle de Madame Coupée, qui vient d'entamer une nouvelle pelote.",
      trouve: "<code>->middleware('auth')</code> : un filtre avant le contrôleur. Sans connexion, retour à la page d'entrée."
    },
    {
      type: "toucher", code: true,
      recit: "Une deuxième garde, pour les cabanes : être connecté ne suffit pas, il faut être <em>d'ici</em>. Elle lit la fiche de celui qui passe. Encore faut-il qu'il en ait une.",
      demande: "Qui faut-il poster ici, pour que rien ne bute et que seuls les habitants passent ?",
      montre: ["// la garde « habitant » lit $request->user()->habitant", "Route::get('/cabanes', fn () => 'Par ici !')", "    ->middleware(@);"],
      choix: [
        { t: "'auth'", non: "Elle demande « qui es-tu ? », et elle se contente de la réponse. Un étranger bien poli entre sans problème." },
        { t: "'habitant'", non: "Et si celui qui passe n'est pas connecté du tout ? Elle lit une fiche qui n'existe pas. Erreur 500." },
        { t: "['auth', 'habitant']", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Middleware/EstHabitant.php", "public function handle(Request $request, Closure $next): Response { if (!$request->user()->habitant) abort(403); return $next($request); }", "// database/migrations/1_a.php", "Schema::table('users', fn (Blueprint $table) => $table->boolean('habitant')->default(false));", "// routes/web.php", "Route::aliasMiddleware('habitant', \\App\\Http\\Middleware\\EstHabitant::class);", "Route::get('/entrer', fn () => 'qui es-tu ?')->name('login');", "@", "// console", "[$a, $b] = [User::factory()->create(), User::factory()->create()]; $b->habitant = true; $b->save();", "visiter('GET /cabanes'); comme($a); visiter('GET /cabanes'); comme($b); visiter('GET /cabanes');"], sortie: "→ /entrer\n403\nPar ici !" },
      indices: [
        "Deux questions à poser. Une seule garde ne suffit pas.",
        "D'abord « qui es-tu ? », ensuite « es-tu d'ici ? »",
        "Deux noms, dans un tableau : <code>auth</code> en premier."
      ],
      reussite: "D'abord « qui es-tu ? », ensuite « es-tu d'ici ? » La deuxième garde, c'est Prunelle, la géante. Elle se penche, elle te regarde de tout près, et elle te soulève de terre. « Te <em>revoilà</em> ! »",
      trouve: "Plusieurs filtres se suivent, dans un tableau : <code>auth</code> d'abord, le rôle ensuite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu écris toi-même la garde des potagers. Elle sait refuser : 403, interdit. Elle a même l'air d'aimer cela. Mais quand tout est en règle, elle reste plantée là, et personne ne passe.",
      demande: "Quelle ligne laisse la requête continuer son chemin ?",
      montre: ["public function handle(Request $request, Closure $next): Response", "{", "    if (!$request->user()->habitant) {", "        abort(403);", "    }", "    @", "}"],
      reponses: ["return $next($request);"],
      faux: [
        { t: "$next($request);", non: "Le chemin continue, on arrive aux potagers, et la réponse se perd au retour. Il faut la <em>rendre</em>." },
        { t: "return true;", non: "« Vrai », dit la garde. C'est gentil. Mais il faut une réponse, pas une opinion." },
        { t: "return $next;", non: "Tu montres la suite du doigt, sans y envoyer personne. Il faut lui confier la requête." },
        { t: "return $request;", non: "Tu rends sa question au visiteur. Il la connaissait déjà." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Middleware/EstHabitant.php", "@", "// database/migrations/1_a.php", "Schema::table('users', fn (Blueprint $table) => $table->boolean('habitant')->default(false));", "// routes/web.php", "Route::get('/potagers', fn () => 'Des radis !')->middleware(\\App\\Http\\Middleware\\EstHabitant::class);", "// console", "$u = User::factory()->create(); comme($u); visiter('GET /potagers'); $u->habitant = true; visiter('GET /potagers');"], sortie: "403\nDes radis !" },
      indices: [
        "La méthode reçoit deux choses. La deuxième, c'est « la suite ».",
        "La suite est une fonction : on l'appelle, en lui confiant la requête.",
        "Et l'on rend ce qu'elle répond : <code>return $next(…);</code>"
      ],
      reussite: "Elle s'écarte, et voilà les potagers. Le roi Quinze-et-Demi est à genoux dans les radis, la couronne de travers. Il n'a jamais été aussi heureux. Il t'en montre un. C'est un beau radis.",
      trouve: "<code>return $next($request);</code> : on passe au suivant. Sans cette ligne, personne n'entre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et les cabanes ? Chacun peut repeindre la sienne, pas celle du voisin. Sauf toi, qui répares tout. C'est trop fin pour une garde sur le chemin : il faut regarder <em>cette cabane-là</em>. Il faut une <em>Gate</em>.",
      demande: "Autorise celui dont l'<code>id</code> est le <code>user_id</code> de la cabane, ou celui qui <code>est_admin</code>.",
      montre: ["Gate::define('repeindre', function (User $user, Cabane $cabane) {", "    return @;", "});"],
      reponses: ["$user->id === $cabane->user_id || $user->est_admin", "$cabane->user_id === $user->id || $user->est_admin", "$user->est_admin || $user->id === $cabane->user_id", "$user->est_admin || $cabane->user_id === $user->id", "$user->id == $cabane->user_id || $user->est_admin", "$user->est_admin || $user->id == $cabane->user_id"],
      faux: [
        { t: "$user->id === $cabane->user_id", non: "Et toi ? Tu ne pourrais même plus réparer un volet." },
        { t: "$user->est_admin", non: "Alors Prunelle ne peut plus peindre sa propre porte. Elle est très grande, et très triste." },
        { t: "$user->id === $cabane->user_id && $user->est_admin", non: "Il faudrait être chez soi <em>et</em> tout réparer. L'un <em>ou</em> l'autre suffit." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::table('users', fn (Blueprint $table) => $table->boolean('est_admin')->default(false)); Schema::create('cabanes', function (Blueprint $table) { $table->id(); $table->foreignId('user_id')->constrained(); $table->timestamps(); });", "// app/Models/Cabane.php", "protected $fillable = ['user_id'];", "// console", "$gens = ['Prunelle' => User::factory()->create(), 'le voisin' => User::factory()->create(), 'toi' => User::factory()->create()]; $gens['toi']->est_admin = true; $cabane = Cabane::create(['user_id' => 1]);", "@", "foreach ($gens as $nom => $u) echo $nom, ' : ', Gate::forUser($u)->allows('repeindre', $cabane) ? 'oui' : 'non', \"\\n\";"], sortie: "Prunelle : oui\nle voisin : non\ntoi : oui" },
      indices: [
        "Deux raisons d'avoir le droit. Une seule suffit.",
        "La première compare deux numéros : <code>$user->id</code> et <code>$cabane->user_id</code>.",
        "Entre les deux, « ou » : <code>||</code>"
      ],
      reussite: "Prunelle repeint sa porte en rouge. Le voisin repose son pinceau. Toi, tu répares un volet, et tu fais semblant de ne pas entendre la cloche. Elle s'est rapprochée."
    }
  ],
  fin: "« Pardonnez-moi, dit une voix aimable, dans le blanc. Puis-je voir la plage ? » Le poulpe se redresse, très fier. « 403 ! Interdit ! » Un silence. Puis un petit bruit : on taille un crayon. « Interdit ? dit la voix. Donc, il y a quelque chose. On n'interdit pas le <em>vide</em>. »",
  acquis: "Tu sais poser des filtres sur le chemin d'une requête, en écrire un, et décider au cas par cas avec une Gate.",
  suite: "Le poulpe se tourne vers toi. « J'ai dit une bêtise ? — Non. C'est moi. » Vous avez mis une garde devant une porte qui ne devait pas exister. Il reste quatre jours. Et sur sa carte, au crayon, dans la case blanche, il y a maintenant : « Ici, quelque chose. »"
};
