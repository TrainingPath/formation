/* Leçon 14 — « Chut, elle dort », épisode 14 : ce qu'affichent les doubles accolades, un lien ne doit rien changer, {!! !!}, la boucle de Blade.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Trois mètres de haut",
  decor: "chut-affiche",
  decorFin: "chut-eclairs",
  avant: "L'orage passe ce soir, avec son silence loué. Tison en est à un bruit sur trois.",
  debut: "Mercredi. À Chut, il n'y a pas de crieur public. Il y a un <em>afficheur</em> public : ce que Tic écrit apparaît sur la façade de la mairie, en grand. Blade, le peintre de Laravel, met chaque silence à sa place, un par ligne. Toute la ville a le nez en l'air. Il ne faudrait pas faire de faute.",
  but: "Afficher le catalogue, sans laisser une farce crier à ta place.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "N'importe qui peut proposer un silence, et lui donner un nom. Cette nuit, quelqu'un en a proposé un. En HTML, un <code>h1</code>, ça s'écrit en <em>très</em> gros.",
      demande: "Blade l'affiche avec {{ }}. Quel texte la ville lit-elle, exactement ?",
      montre: ["{{-- le titre de ce silence, dans la base : <h1>BOUM</h1> --}}", "<li>{{ $silence->titre }}</li>"],
      reponses: ["<h1>BOUM</h1>"],
      faux: [
        { t: "BOUM", non: "Il faudrait que les balises agissent. Entre <code>{{ }}</code>, elles ne sont plus que des dessins." },
        { t: "{{ $silence->titre }}", non: "Ça, c'est ce que le peintre lit. Lui, il met la valeur à la place." }
      ],
      preuve: { lang: "blade", dans: ["{{-- resources/views/affiche.blade.php --}}", "@", "// console", "echo trim(html_entity_decode(strip_tags(view('affiche', ['silence' => (object) ['titre' => '<h1>BOUM</h1>']])->render())));"] },
      indices: [
        "Les doubles accolades <em>échappent</em> : elles désarment les chevrons.",
        "Le navigateur ne voit donc pas une balise. Il voit des lettres.",
        "Toutes les lettres, chevrons compris."
      ],
      reussite: "La ville lit, sagement, un titre un peu bizarre, écrit tout petit. Quelqu'un hausse les épaules. Une vieille dame le recopie sur sa liste de courses.",
      trouve: "<code>{{ }}</code> affiche le texte tel quel : les balises n'agissent pas."
    },
    {
      type: "toucher", code: true,
      recit: "À côté de chaque silence, de quoi le louer. Le premier peintre avait fait au plus simple. Ce matin, un moineau s'est promené sur la façade. Il a loué quarante silences.",
      demande: "Touche la ligne du premier peintre.",
      montre: ["<h2>{{ $silence->titre }}</h2>", "<p>{{ $silence->prix_location }} feutrines</p>", "<a href=\"/louer/{{ $silence->id }}\">Louer</a>"],
      choix: [
        { t: "<h2>{{ $silence->titre }}</h2>", non: "Un titre, rien qu'un titre. On peut marcher dessus toute la journée." },
        { t: "<p>{{ $silence->prix_location }} feutrines</p>", non: "Un prix. Le moineau l'a lu. Il a trouvé ça raisonnable." },
        { t: "<a href=\"/louer/{{ $silence->id }}\">Louer</a>", oui: true }
      ],
      preuve: { lang: "blade", corrige: "<form method=\"POST\" action=\"/louer/{{ $silence->id }}\"> @csrf <button>Louer</button></form>", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "// app/Models/Silence.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Location.php", "protected $guarded = []; public function silence() { return $this->belongsTo(Silence::class); }", "// app/Models/Achat.php", "protected $guarded = []; protected $casts = ['montant' => 'decimal:2']; public function silence() { return $this->belongsTo(Silence::class); }", "// routes/web.php", "Route::get('/', fn () => view('vitrine', ['silence' => Silence::first()]));", "Route::match(['get', 'post'], '/louer/{silence}', function (Silence $silence) { $silence->decrement('stock_location'); return 'loué'; });", "{{-- resources/views/vitrine.blade.php --}}", "@", "// console", "Silence::create(['titre' => 'Neige', 'stock_location' => 40]);", "preg_match_all('~<a href=\"([^\"]+)\"~', page('GET /'), $liens); foreach ($liens[1] as $l) page(\"GET $l\");", "echo Silence::first()->stock_location, ' bocaux après le passage du moineau';"], sortie: "40 bocaux après le passage du moineau" },
      indices: [
        "Un moineau ne remplit pas de formulaire. Il se pose, c'est tout.",
        "Quelle ligne agit dès qu'on la touche ?",
        "Suivre un lien, c'est un <code>GET</code> : c'est fait pour <em>lire</em>."
      ],
      reussite: "Un lien, on le suit pour regarder, et regarder ne doit rien changer. Un formulaire, on l'envoie exprès. On a récupéré trente-neuf silences. Le moineau garde le dernier.",
      trouve: "Ce qui change la base passe par un formulaire <code>POST</code>, avec <code>@csrf</code>. Jamais par un lien."
    },
    {
      type: "toucher", code: true,
      recit: "Tison trouve que l'affiche manque de panache. Il remonte sur l'échelle, et change deux accolades. Juste deux. Et sur la mairie, en lettres de trois mètres : <strong>BOUM</strong>.",
      demande: "Qu'a-t-il écrit ?",
      montre: ["{{-- resources/views/affiche.blade.php --}}", "<li>", "@", "</li>"],
      choix: [
        { t: "{{ $silence->titre }}", non: "C'était comme ça avant. Et c'était écrit tout petit, balises comprises." },
        { t: "{!! $silence->titre !!}", oui: true },
        { t: "{{-- $silence->titre --}}", non: "Un commentaire : le peintre l'aurait lu, et la ville n'aurait rien vu." }
      ],
      preuve: { lang: "blade", dans: ["@", "// console", "$p = view('affiche', ['silence' => (object) ['titre' => '<h1>BOUM</h1>']])->render(); echo str_contains($p, '<h1>') ? 'trois mètres de haut' : 'tout petit, ou rien';"], sortie: "trois mètres de haut" },
      indices: [
        "Cette fois, les balises <em>agissent</em>.",
        "Il existe une écriture qui n'échappe rien.",
        "Elle porte des points d'exclamation. À Chut, ça aurait dû l'alerter."
      ],
      reussite: "Un BOUM écrit, ça compte. « Deux », dit Mme Pincelèvres. Elle s'est retournée contre le mur. Ses épaules tremblent. « Cette fois, chuchote Molleton, elle est <em>vraiment</em> fâchée. »",
      trouve: "<code>{!! !!}</code> n'échappe rien : à garder pour ce dont on est absolument sûr."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vite, on repeint. Un silence par ligne, son titre, rien d'autre, et les accolades qu'il faut. Derrière les collines, le ciel est déjà violet.",
      demande: "Pour chaque $silence de $silences, une puce &lt;li> avec son titre.",
      montre: ["{{-- resources/views/catalogue.blade.php --}}", "<ul>", "    @", "</ul>"],
      reponses: ["@foreach ($silences as $silence)\n    <li>{{ $silence->titre }}</li>\n@endforeach"],
      faux: [
        { t: "@foreach ($silences as $silence)\n    <li>{!! $silence->titre !!}</li>\n@endforeach", non: "Tison t'a pris le pinceau des mains. Et le BOUM est toujours dans la base." },
        { t: "@foreach ($silences as $silence)\n    <li>{{ $silence->titre }}</li>", non: "La boucle s'ouvre, et ne se referme jamais. Le peintre peindrait jusqu'à la mer." },
        { t: "@foreach ($silences as $silence)\n    <li>{{ $silences->titre }}</li>\n@endforeach", non: "Le titre de qui ? <code>$silences</code>, c'est toute la liste. On veut <em>celui-ci</em>." },
        { t: "<li>{{ $silences }}</li>", non: "Toute la liste dans une seule puce. Ça va être long à lire, sur une jambe." }
      ],
      preuve: { lang: "blade", dans: ["@", "// console", "echo trim(preg_replace('~\\s+~', ' ', html_entity_decode(strip_tags(view('catalogue', ['silences' => [(object) ['titre' => 'Neige.'], (object) ['titre' => '<h1>BOUM</h1>.'], (object) ['titre' => 'Bibliothèque.']]])->render()))));"], sortie: "Neige. <h1>BOUM</h1>. Bibliothèque." },
      indices: [
        "Trois lignes : on ouvre la boucle, on écrit la puce, on referme.",
        "Les ordres de Blade commencent par une arobase.",
        "<code>@foreach (… as …)</code> puis <code>@endforeach</code>. Au milieu, <code>{{ }}</code>."
      ],
      reussite: "L'affiche est redevenue sage. Tison rend le pinceau. « Et de deux », dit-il, d'une toute petite voix. Il essaie de ne plus respirer trop fort."
    }
  ],
  fin: "Dix heures du soir. L'orage arrive, et ouvre son bocal. Des éclairs grands comme des arbres, violets, blancs, roses, partout. Et pas un son. Trois mille personnes sont montées sur les toits. Personne ne dit rien. Pour une fois, ce n'est pas parce que c'est interdit.",
  acquis: "Tu sais afficher une liste, désarmer ce qui vient des autres, et protéger un geste.",
  suite: "« Elle n'a même pas ouvert un œil », dit Tison, très bas. Il l'a regardée tout le long. « Enfin. Un, peut-être. » On ne l'écoute pas. Il y a plus grave. Vendredi, c'est votre tour de lire. Et vous n'avez pas d'histoire."
};
