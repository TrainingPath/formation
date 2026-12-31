/* Leçon 6 — « Cap sur nulle part », épisode 6 : le formulaire, @csrf, Request, la redirection après un POST.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "L'Exacte",
  decor: "cap-exacte",
  decorFin: "cap-compas",
  avant: "Bigorneau, prince en fuite, veut aller « nulle part ». Un navire blanc, tout droit, vous a rejoints.",
  debut: "« Graticule, géomètre du roi. Je finis la carte du monde. Il me reste une case blanche, et quinze jours. » Il est poli. Il est même charmant. « Je n'ai jamais rien écrit de faux, voyez-vous. Mais ce qui manque m'empêche de dormir. Puis-je vous faire remplir un formulaire ? »",
  but: "Réponds-lui, sans qu'il touche à la barre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il remplit le vôtre d'abord, pour donner l'exemple. Une seule case : son nom. Quand on lui demande où vous devriez aller, il repose sa plume. « Je ne me permettrais pas. »",
      demande: "Il a rempli <code>nom</code> avec « Graticule », et rien d'autre. Que répond le navire ?",
      montre: ["public function store(Request $request)", "{", "    $nom = $request->input('nom');", "    $cap = $request->input('cap', 'tout droit');", "    return $nom . ' propose : ' . $cap;", "}"],
      reponses: ["Graticule propose : tout droit"],
      faux: [
        { t: "Graticule propose :", non: "La case <code>cap</code> manque, mais le code a prévu quoi dire dans ce cas." },
        { t: "Graticule propose : cap", non: "<code>cap</code>, c'est l'étiquette de la case. Pas ce qu'il y a dedans." },
        { t: "nom propose : tout droit", non: "On lit ce qui est <em>dans</em> la case <code>nom</code>." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/CapController.php", "class CapController extends Controller {", "@", "}", "// routes/web.php", "Route::get('/cap', fn () => '<form>' . csrf_field() . '</form>');", "Route::post('/cap', [CapController::class, 'store']);", "// console", "visiter('POST /cap nom=Graticule');"] },
      indices: [
        "<code>input('nom')</code> rend ce qui est arrivé dans cette case.",
        "Le deuxième argument sert quand la case n'est pas arrivée du tout.",
        "Le point colle les morceaux, espaces compris."
      ],
      reussite: "« Tout droit, répète-t-il. C'est une belle réponse. » Il la recopie, à la règle. On ne peut pas lui en vouloir. C'est bien ce qui est agaçant.",
      trouve: "<code>$request->input('cle', 'défaut')</code> lit ce que le formulaire apporte."
    },
    {
      type: "toucher",
      recit: "Dans la nuit, un ordre arrive à la barre : « Cap au nord ! » Il a l'air de venir de toi. Mais il a été écrit sur un <em>autre</em> navire. Il n'a pas le sceau que <code>@csrf</code> met sur les tiens.",
      demande: "Que répond le navire ?",
      montre: ["<!-- écrit ailleurs, envoyé en ton nom -->", "<form method=\"POST\" action=\"https://leloquente.example/cap\">", "    <input type=\"hidden\" name=\"cap\" value=\"nord\">", "</form>"],
      choix: [
        { t: "200", non: "« Tout va bien », et l'on vire au nord ? N'importe qui pourrait donc tenir la barre." },
        { t: "404", non: "L'adresse existe. C'est le sceau qui manque." },
        { t: "419", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// routes/web.php", "Route::post('/cap', fn () => 'on vire');", "// resources/views/faux.blade.php", "@", "// console", "visiter('POST /cap cap=nord');"] },
      indices: [
        "Ce papier ne porte pas le jeton secret de ta session.",
        "Laravel a un code à lui, pour dire « cette page a expiré ».",
        "Quatre cent dix-neuf."
      ],
      reussite: "419. La barre n'a pas bougé d'un doigt. Madame Coupée, qui garde la passerelle et tricote depuis mille ans, renifle l'ordre. « De l'encre à quatre décimales. Ça vient d'en face. »",
      trouve: "<code>@csrf</code> met un jeton secret dans tes formulaires. Un formulaire venu d'ailleurs ne l'a pas : 419."
    },
    {
      type: "toucher", code: true,
      recit: "Graticule signe le livre d'or. Puis il appuie sur F5, pour voir. Puis encore. « Je vérifie toujours trois fois. » Si l'on ne fait rien, son nom y sera trois fois aussi.",
      demande: "Par quoi finir, pour qu'il ne signe qu'<em>une</em> fois ?",
      montre: ["public function store(Request $request)", "{", "    $this->graver($request->input('nom'));", "    @", "}"],
      choix: [
        { t: "return view('merci');", non: "La page s'affiche, mais le navigateur garde le formulaire dans sa main. À chaque F5, il le renvoie." },
        { t: "return redirect()->route('merci');", oui: true },
        { t: "return 'Merci !';", non: "C'est gentil, et F5 grave un deuxième nom. Puis un troisième." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/LivreController.php", "class LivreController extends Controller {", "private function graver(string $nom) { file_put_contents('livre.txt', \"$nom\\n\", FILE_APPEND); }", "@", "}", "{{-- resources/views/merci.blade.php --}}", "<p>Merci</p>", "// routes/web.php", "Route::get('/signer', fn () => csrf_field());", "Route::post('/signer', [LivreController::class, 'store']);", "Route::get('/merci', fn () => view('merci'))->name('merci');", "// console", "ob_start(); visiter('POST /signer nom=Graticule', 'ACTUALISER', 'ACTUALISER'); ob_end_clean();", "echo 'signatures : ', count(file('livre.txt'));"], sortie: "signatures : 1" },
      indices: [
        "F5 refait la dernière demande. Laquelle vaut-il mieux qu'il refasse ?",
        "Après un POST, on envoie le navigateur ailleurs, en GET.",
        "On <em>redirige</em>, vers une route qui a un nom."
      ],
      reussite: "Une signature, une seule. « Pas de doublon, note-t-il. Du travail soigné. » Il a l'air sincère. Il l'est toujours. Tison lui offre un biscuit. On ne sait plus très bien qui surveille qui.",
      trouve: "POST, puis redirection, puis GET. Recharger la page ne refait qu'une lecture."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À vous de remplir le sien. Le formulaire a son bouton, il lui manque le reste. Madame Coupée te regarde par-dessus ses aiguilles. Elle n'acceptera rien qui n'ait pas de sceau.",
      demande: "En deux lignes : le sceau, puis un champ <code>input</code> de type <code>text</code>, nommé <code>cap</code>.",
      montre: ["<form method=\"POST\" action=\"{{ route('cap') }}\">", "    @", "    <button>Virer de bord</button>", "</form>"],
      reponses: ["@csrf\n<input type=\"text\" name=\"cap\">", "@csrf\n<input name=\"cap\" type=\"text\">", "@csrf\n<input type=\"text\" name=\"cap\" value=\"{{ old('cap') }}\">", "@csrf\n<input type=\"text\" name=\"cap\" />"],
      faux: [
        { t: "<input type=\"text\" name=\"cap\">", non: "Madame Coupée le retourne, le renifle, et le jette. Pas de sceau." },
        { t: "@csrf\n<input type=\"text\" id=\"cap\">", non: "Un <code>id</code>, c'est pour la décoration. Sans <code>name</code>, la case voyage sans étiquette, et l'on n'en retrouve rien." },
        { t: "csrf\n<input type=\"text\" name=\"cap\">", non: "Badigeon a écrit « csrf » sur la voile, en jolies lettres. Il manque l'arobase." }
      ],
      preuve: { lang: "blade", dans: ["{{-- resources/views/f.blade.php --}}", "@", "// routes/web.php", "Route::get('/cap', fn () => view('f'))->name('cap');", "// console", "preg_match_all('~<input[^>]* name=\"(\\w+)\"~', page('GET /cap'), $m); echo implode(', ', $m[1]);"], sortie: "_token, cap" },
      indices: [
        "Le sceau tient en un mot de Blade.",
        "L'étiquette d'un champ, c'est son attribut <code>name</code>.",
        "<code>@csrf</code>, puis <code>&lt;input type=\"text\" name=\"…\"></code>"
      ],
      reussite: "Dans la case, tu écris la vérité : « Je ne sais pas. » Graticule la lit. Il la relit. Il range la feuille dans un classeur, avec beaucoup de soin, comme on range une chose rare."
    }
  ],
  fin: "« Vous ne savez pas où vous allez, dit-il. C'est curieux. » Il ouvre un gant. Dedans, un compas de cuivre, sans nord. L'aiguille cherche, hésite, et se tourne vers toi. « Il ne montre pas le nord. Il montre ce que l'autre <em>sait</em>. » L'aiguille fait un tour complet. Puis un autre. « Et vous ne savez rien. »",
  acquis: "Tu sais recevoir un formulaire : le jeton, les champs, et la redirection qui évite les doublons.",
  suite: "<em>L'Exacte</em> recule d'un mille. Pas plus. Le soir, en ôtant ton manteau, tu sens quelque chose de dur dans la doublure. Quelqu'un l'a cousu à l'intérieur, avec de très mauvais points. Tu connais ces points. Ce sont les tiens. Dedans, il y a une clé."
};
