/* Leçon 21 — « Compte jusqu'à un milliard », épisode 21 : tout le cours, dans la dernière demi-heure.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Prêts ou pas",
  decor: "compte-pieds",
  decorFin: "compte-yeux",
  avant: "Tison a touché la Base. Ce matin, à huit heures, Patience ouvrira les yeux.",
  debut: "Sept heures et demie. Le soleil passe par-dessus le mur. Pas un volet, pas une poule. On dirait un village vide. On voit seulement, si l'on cherche bien, deux pieds sous chaque rideau. Le boulanger tient sa baguette devant lui, bien droite. Tison est assis à côté de toi. Il ne se cache pas.",
  but: "Que tout soit prêt, quand elle ouvrira les yeux.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un dernier contrôle, sur la pointe des pieds. Tout le monde a-t-il sa cachette ? Il lui reste cent quatre-vingts nombres. Ce n'est vraiment pas le moment de la faire sursauter.",
      demande: "Il y a quarante habitants. Quelle boucle ne frappe que deux fois ?",
      montre: ["foreach (@ as $h) {", "    echo $h->cachette->nom;", "}"],
      choix: [
        { t: "Habitant::all()", non: "Quarante et un coups sur son front, à la dernière minute !" },
        { t: "Habitant::with('cachette')->get()", oui: true },
        { t: "Habitant::withCount('cachette')->get()", non: "Ça <em>compte</em> les cachettes. Leurs noms, il faudrait encore aller les chercher un par un." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('maisons', function (Blueprint $table) { $table->id(); $table->string('rue'); });", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id'); $table->foreignId('maison_id'); });", "// app/Models/Maison.php", "class Maison extends Model { }", "// app/Models/Cachette.php", "public function habitants() { return $this->hasMany(Habitant::class); }", "// app/Models/Habitant.php", "public function cachette() { return $this->belongsTo(Cachette::class); }", "public function maison() { return $this->belongsTo(Maison::class); }", "// console", "foreach (range(1, 20) as $i) DB::table('cachettes')->insert(['nom' => \"n° $i\"]); foreach (range(1, 40) as $i) { DB::table('maisons')->insert(['rue' => 'rue Basse']); DB::table('habitants')->insert(['cachette_id' => ($i + 1) >> 1, 'maison_id' => $i]); }", "ob_start(); $o = ordres(function () {", "@", "}); ob_end_clean(); echo count($o), ' toc';"], sortie: "2 toc" },
      indices: [
        "La relation est lue dans une boucle. Attention au N+1.",
        "Il faut annoncer la cachette d'avance.",
        "« Avec », en anglais."
      ],
      reussite: "<em>Toc. Toc.</em> Ils y sont tous. Cabriole dans la grange, Osselet dans le foin, Fanfare derrière son trombone. On le voit très bien. Personne n'ose le lui dire.",
      trouve: "Une relation lue dans une boucle se charge d'avance, avec <code>with</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il ne manque personne ? » souffle Dame Pouce, de sous son chapeau. Tu poses la question une dernière fois. Tu connais la réponse. Elle est assise à côté de toi.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// nom, cachette_id, compte", "//  Cabriole  2     non", "//  Tison     null  non", "//  Patience  null  oui", "", "$j = Joueur::where('compte', false)", "    ->whereNull('cachette_id')", "    ->first();", "echo $j->nom;"],
      reponses: ["Tison"],
      faux: [
        { t: "Patience", non: "Elle non plus n'a pas de cachette. Mais c'est elle qui compte." },
        { t: "Cabriole", non: "Elle en a une, elle : la 2." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('cachette_id')->nullable(); $table->boolean('compte'); });", "// app/Models/Joueur.php", "class Joueur extends Model { }", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole', 'cachette_id' => 2, 'compte' => 0], ['nom' => 'Tison', 'cachette_id' => null, 'compte' => 0], ['nom' => 'Patience', 'cachette_id' => null, 'compte' => 1]]);", "@"] },
      indices: [
        "Deux conditions, et il faut les deux.",
        "Pas de cachette. Et ce n'est pas la personne qui compte.",
        "Il est tout petit, et il a une couronne."
      ],
      reussite: "« Je ne me cacherai pas, dit Tison. Je me suis assez caché. » Il descend, tout seul, le chemin de cailloux, de l'autre côté du mur. Il ne dit plus qu'il a le vertige.",
      trouve: "Tison n'a pas de cachette. Il n'en veut pas."
    },
    {
      type: "toucher", code: true,
      recit: "Toupie sort la tête de son tonneau. « Pour la prochaine partie, dit-il, on refait la fiche. Chacun met son nom. Et personne ne décide, à la place d'un autre, qui va compter. »",
      demande: "Quelle ligne, dans le modèle, tiendra cette promesse ?",
      montre: ["// app/Models/Joueur.php", "class Joueur extends Model", "{", "    @", "}", "// console", "$j = Joueur::create(['nom' => 'Marelle', 'compte' => true]);", "echo $j->compte ? 'Tu comptes !' : 'Tu joues !';"],
      choix: [
        { t: "protected $guarded = [];", non: "Toutes les cases, ouvertes à tout le monde. C'est par là que tout a commencé." },
        { t: "protected $fillable = ['nom', 'compte'];", non: "La case <code>compte</code> est encore sur la fiche. On la cochera pour quelqu'un, un jour, en riant." },
        { t: "protected $fillable = ['nom'];", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->boolean('compte')->default(false); $table->timestamps(); });", "@"], sortie: "Tu joues !" },
      indices: [
        "Une liste blanche : seul ce qu'on y met peut être rempli.",
        "Que doit-on pouvoir écrire sur la fiche ?",
        "Son nom. Et rien d'autre."
      ],
      reussite: "« Tu joues ! » Marelle le relit deux fois. Sept heures cinquante-huit. Dame Pouce lève le pouce : tout s'arrête, trois secondes. Juste assez pour que Tison arrive aux pieds de Patience.",
      trouve: "<code>$fillable = ['nom']</code> : personne ne choisit plus pour les autres."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Elle a compté toute seule pendant trois cent dix-sept ans, dit Marelle. Pas les dix derniers. » Tout le village est inscrit dans <code>joueurs</code>. Et <code>compte</code> n'y est vrai que pour une seule.",
      demande: "En un seul <code>UPDATE</code>, mets <code>compte</code> à <code>true</code> pour tous les <code>Joueur</code> où il vaut <code>false</code>.",
      reponses: ["Joueur::where('compte', false)->update(['compte' => true]);", "Joueur::where('compte', '=', false)->update(['compte' => true]);", "Joueur::where('compte', 0)->update(['compte' => 1]);", "Joueur::where('compte', 0)->update(['compte' => true]);", "Joueur::where('compte', false)->update(['compte' => 1]);"],
      faux: [
        { t: "Joueur::where('compte', false)->first()->update(['compte' => true]);", non: "Un seul. On les veut tous." },
        { t: "Joueur::where('compte', false)->get()->update(['compte' => true]);", non: "<code>get</code> les fait tous descendre du mur. Une pile d'objets ne se met pas à jour d'un geste : parle à la requête." },
        { t: "Joueur::where('compte', false)->save(['compte' => true]);", non: "<code>save</code> est le geste d'un objet. Ici, on parle à toute la table." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->boolean('compte'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "foreach (range(1, 45) as $i) DB::table('joueurs')->insert(['nom' => \"n° $i\", 'compte' => $i === 5]);", "@", "echo Joueur::where('compte', true)->count(), ' voix';"], sortie: "45 voix" },
      indices: [
        "On filtre, puis on change, sans charger personne.",
        "<code>Joueur::where('…', false)</code>, puis une flèche.",
        "<code>->update(['…' => true]);</code>"
      ],
      reussite: "De partout, des voix s'y mettent. « …quatre-vingt-dix-huit ! Quatre-vingt-dix-neuf ! » De l'autre côté, la sienne tremble. « Un milliard. Prêts ou pas… » Patience ouvre les yeux."
    }
  ],
  fin: "Devant elle, un seul dragon n'est pas caché. Il est minuscule. « Trouvé », dit-elle. « Un milliard, c'était moi, dit Tison. C'était pour partir sans toi. — Je sais. Je vous ai entendus. — Alors, pourquoi tu as… — J'ai compté très lentement, dit Patience. Pour vous laisser le temps de revenir. »",
  acquis: "Tu sais tout ce qu'il faut pour faire parler une base. Et pour l'écouter.",
  suite: "« J'étais grand, à l'époque. — Tu étais immense, dit-elle. Mais jamais autant que ce matin. » Derrière elle, un rideau pouffe. Patience lève la tête. « Il y a… du <em>monde</em> ? » Alors elle se retourne vers le mur et, pour la première fois de sa vie, elle triche. « Un, deux… vingt ! »"
};
