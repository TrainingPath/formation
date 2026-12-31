/* Leçon 4 — « Cap sur nulle part », épisode 4 : les vues Blade, {{ }}, le layout, @yield et @section.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Des voiles qui mentent",
  decor: "cap-squelette",
  decorFin: "cap-portrait",
  avant: "Il y a un poste vide à bord, celui du capitaine. Son chapeau te va très bien. Et vos voiles terrifient les pêcheurs.",
  debut: "Sur les voiles, un squelette géant rit de toutes ses dents. « Un <em>chef-d'œuvre</em> », dit Badigeon. C'est une caméléone, avec un pinceau au bout de la queue. « Du dehors, on ne voit jamais le navire. On voit ce que je peins. Un glacier. Un chalutier. Un goûter d'anniversaire. »",
  but: "Fais peindre quelque chose de plus gentil.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« J'ai tout en réserve. » Les voiles sont pliées dans <code>resources/views</code>, par sujet. Celle des sardines est dans un sous-dossier : <code>voiles/sardines.blade.php</code>.",
      demande: "Comment le contrôleur la demande-t-il ?",
      montre: ["public function index()", "{", "    return @;", "}"],
      choix: [
        { t: "view('voiles/sardines.blade.php')", non: "On ne dit jamais <code>.blade.php</code> à Badigeon. Elle le sait, elle trouve cela vexant." },
        { t: "view('sardines')", non: "Dans quel tiroir ? Elle a tout retourné, elle n'a rien trouvé." },
        { t: "view('voiles.sardines')", oui: true },
        { t: "'voiles.sardines'", non: "Ça, c'est un texte. Il s'affichera tel quel, en tout petit, sur une voile blanche." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/VoileController.php", "class VoileController extends Controller {", "@", "}", "// routes/web.php", "Route::get('/', [VoileController::class, 'index']);", "{{-- resources/views/voiles/sardines.blade.php --}}", "<h1>Sardines</h1>", "// console", "visiter('GET /');"], sortie: "<h1>Sardines</h1>" },
      indices: [
        "Une fonction dont le nom veut dire « vue ».",
        "On dit le dossier, puis la voile, sans l'extension.",
        "Entre les deux, un point remplace la barre."
      ],
      reussite: "La voile se déplie : <em>Sardines</em>, avec des yeux tout ronds. Elle a du talent. « On voit les yeux d'abord, dit-elle. Le reste, les gens l'inventent. »",
      trouve: "<code>view('dossier.nom')</code> : le contrôleur choisit la voile. Un point pour chaque dossier, jamais l'extension."
    },
    {
      type: "toucher", code: true,
      recit: "Un marchand veut son nom sur la voile. Son nom, dit-il, s'écrit <code>&lt;h1>COULEZ-MOI&lt;/h1></code>. Badigeon le regarde d'un œil, et de l'autre. « Il y en a qui essaient de me faire peindre des <em>ordres</em>. »",
      demande: "Comment écrire <code>$nom</code> pour que ses chevrons restent de simples dessins ?",
      montre: ["<p>Client : @</p>"],
      choix: [
        { t: "{!! $nom !!}", non: "Tout ce qu'il a écrit devient vrai. En lettres géantes, en travers du mât." },
        { t: "{{ $nom }}", oui: true },
        { t: "<?php echo $nom; ?>", non: "Ça marche aussi, comme avant : sans aucune protection. À la main, il faut y penser à chaque fois." },
        { t: "{ $nom }", non: "Une seule paire d'accolades ? Badigeon a peint des accolades." }
      ],
      preuve: { lang: "blade", dans: ["// routes/web.php", "Route::get('/', fn () => view('v', ['nom' => '<h1>COULEZ-MOI</h1>']));", "{{-- resources/views/v.blade.php --}}", "@", "// console", "visiter('GET /');"], sortie: "<p>Client : &lt;h1&gt;COULEZ-MOI&lt;/h1&gt;</p>" },
      indices: [
        "Il faut <em>échapper</em> : rendre les chevrons inoffensifs.",
        "Blade le fait tout seul, avec l'écriture la plus courante.",
        "Deux accolades de chaque côté."
      ],
      reussite: "Sur la voile, on lit son nom tel qu'il l'a dit, chevrons compris, en tout petit. Le marchand est furieux. Badigeon lui offre un pinceau sans poils.",
      trouve: "<code>{{ $x }}</code> affiche, et désamorce. <code>{!! $x !!}</code> affiche tel quel : jamais pour ce qu'un visiteur a écrit."
    },
    {
      type: "toucher", code: true,
      recit: "« Toutes mes voiles ont le même ourlet, la même corde, la même signature. Je ne vais pas les repeindre quarante fois ! » Elle a donc cousu une voile commune, <code>voile.blade.php</code>, avec un trou au milieu.",
      demande: "Comment fait-on ce trou, nommé <code>contenu</code> ?",
      montre: ["{{-- resources/views/voile.blade.php --}}", "<nav>L'Éloquente</nav>", "@"],
      choix: [
        { t: "{{ contenu }}", non: "Elle chercherait une chose appelée contenu, et elle ne la trouverait pas." },
        { t: "@yield('contenu')", oui: true },
        { t: "@extends('contenu')", non: "Ça, c'est ce que dit une voile qui en <em>habille</em> une autre. Ici, c'est la voile commune." },
        { t: "@endsection", non: "On ferme quelque chose qu'on n'a pas ouvert." }
      ],
      preuve: { lang: "blade", dans: ["// routes/web.php", "Route::get('/', fn () => view('p'));", "@", "{{-- resources/views/p.blade.php --}}", "@extends('voile')", "@section('contenu')", "<p>Harengs</p>", "@endsection", "// console", "visiter('GET /');"], sortie: "<nav>L'Éloquente</nav>\n<p>Harengs</p>" },
      indices: [
        "Un mot anglais : « céder la place ».",
        "C'est une directive : elle commence par une arobase.",
        "<code>@yi…</code>"
      ],
      reussite: "Un ourlet, une corde, une signature, et un trou bien rond au milieu. Tison passe la tête dedans. « Je suis une voile ! » Un pêcheur, au loin, change de cap.",
      trouve: "La voile commune a des trous : <code>@yield('nom')</code>. Chaque page les remplit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les pêcheurs reviennent, avec des fourches. Vite, une voile rassurante. Elle s'appuie sur la voile commune, et elle remplit son trou, <code>contenu</code>. Badigeon a trempé son pinceau. Elle attend tes ordres.",
      demande: "En trois lignes, remplis le trou <code>contenu</code> avec <code>&lt;h1>Harengs frais&lt;/h1></code>.",
      montre: ["@extends('voile')", "@"],
      reponses: ["@section('contenu')\n    <h1>Harengs frais</h1>\n@endsection", "@section('contenu')\n    <h1>Harengs frais</h1>\n@stop"],
      faux: [
        { t: "@yield('contenu')\n    <h1>Harengs frais</h1>\n@endsection", non: "<code>@yield</code>, c'est le trou. Ici, on apporte la pièce qui va dedans." },
        { t: "@section('contenu')\n    <h1>Harengs frais</h1>", non: "Tu as ouvert la pièce, et tu ne l'as pas refermée." },
        { t: "@section('contenu', '<h1>Harengs frais</h1>')", non: "La forme courte ne sert qu'au texte : elle désamorce les chevrons." },
        { t: "@section('harengs')\n    <h1>Harengs frais</h1>\n@endsection", non: "Elle a cousu une très belle pièce, pour un trou qui n'existe pas. Relis son nom." }
      ],
      preuve: { lang: "blade", page: true, dans: ["// routes/web.php", "Route::get('/', fn () => view('p'));", "{{-- resources/views/voile.blade.php --}}", "<nav>L'Éloquente, honnête chalutier</nav>", "@yield('contenu')", "{{-- resources/views/p.blade.php --}}", "@", "// console", "visiter('GET /');"], sortie: "<nav>L'Éloquente, honnête chalutier</nav>\n<h1>Harengs frais</h1>" },
      indices: [
        "On ouvre une section, on y met le titre, on la referme.",
        "La section porte exactement le nom du trou.",
        "<code>@section('…')</code> d'abord, <code>@endsection</code> à la fin."
      ],
      reussite: "Vous voilà chalutier. Les pêcheurs baissent leurs fourches. Ils vous vendent même deux cageots de sardines. « À des confrères ! » Rabot attrape un filet, pour faire vrai."
    }
  ],
  fin: "Contre la cabine, une toile est tournée vers le mur. Tu la retournes. Un hamac. Un chapeau. Et, sous le chapeau, à la place du visage : rien, la toile blanche. « Le modèle a bougé », dit Badigeon, très vite. Elle est devenue exactement de la couleur du mur.",
  acquis: "Tu sais écrire une vue Blade, y afficher une donnée sans danger, et lui donner un cadre commun.",
  suite: "Ce soir, un cageot de sardines a éternué. Puis il a dit pardon. Tison est formel : les sardines ne disent jamais pardon. « Combien sommes-nous à bord, exactement ? » demandes-tu. Tout le monde répond en même temps. Personne ne donne le même nombre."
};
