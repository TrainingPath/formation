/* Leçon 10 — « Chut, elle dort », épisode 10 : deux empreintes du même mot, Auth::attempt, un groupe gardé, le numéro de la personne connectée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Deux mille huit cents fois le même",
  decor: "chut-guichet",
  decorFin: "chut-voiles",
  avant: "Trois rôles, trois badges. Et une toux, hier soir, que personne n'avoue.",
  debut: "Samedi. Le mot de passe se chuchote au guichet. Mais une ville qui se tait depuis trois cents ans a de très bonnes oreilles. À midi, toute la rue connaît celui de Mme Duvet. C'est <em>chut</em>. C'est aussi celui du boulanger, du coq, et de deux mille huit cents autres personnes.",
  but: "Reconnaître quelqu'un, sans jamais garder son secret.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On ne range jamais le mot. On le <em>hache</em>, comme un fruit au mixeur, avec un grain de sel tiré au hasard. Le boulanger et Mme Duvet ont choisi le même. Un curieux compare leurs deux purées.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["$boulanger = Hash::make('chut');", "$duvet = Hash::make('chut');", "echo $boulanger === $duvet ? 'pareil' : 'différent';"],
      reponses: ["différent"],
      faux: [
        { t: "pareil", non: "Le mot est le même. Mais chacun a eu son propre grain de sel." },
        { t: "chut", non: "Le mot ne ressort jamais du mixeur. C'est tout l'intérêt." }
      ],
      preuve: { lang: "laravel", dans: ["// console", "@"] },
      indices: [
        "Regarde le grain de sel : il est tiré au hasard, à chaque fois.",
        "Le fruit est le même. Le sel, non.",
        "Les deux purées ne se ressemblent pas."
      ],
      reussite: "Différent. Même en volant tout le registre, impossible de savoir que deux mille huit cents personnes ont choisi le même mot. Ce qui vaut mieux pour elles.",
      trouve: "<code>Hash::make</code> sale, puis hache : le même mot donne deux empreintes différentes."
    },
    {
      type: "toucher", code: true,
      recit: "Mais alors, demain, comment reconnaître Mme Duvet ? On ne peut pas retrouver son mot. On ne peut même pas refaire la même purée.",
      demande: "Quelle ligne sait vérifier ?",
      montre: ["echo @ ? 'Bonjour, Mme Duvet.' : 'Qui êtes-vous ?';"],
      choix: [
        { t: "User::where('password', 'chut')->exists()", non: "Le mot en clair n'est nulle part dans la base. Heureusement." },
        { t: "User::where('password', Hash::make('chut'))->exists()", non: "Un nouveau grain de sel, une nouvelle purée. Elle ne ressemble à aucune autre." },
        { t: "Auth::attempt(['email' => 'duvet@chut', 'password' => 'chut'])", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// console", "User::factory()->create(['email' => 'duvet@chut', 'password' => Hash::make('chut')]);", "@"], sortie: "Bonjour, Mme Duvet." },
      indices: [
        "Il faut refaire le mélange avec <em>le même</em> grain de sel.",
        "Il est rangé avec la purée. Laravel sait où le chercher.",
        "On lui donne l'e-mail et le mot. Il <em>tente</em> la connexion."
      ],
      reussite: "« Bonjour, Mme Duvet », écrit Tic. Il a repris le sel dans l'ancienne purée, refait le mélange, et comparé. Il ne connaît toujours pas le mot. Il est bien le seul, dans cette rue.",
      trouve: "<code>Auth::attempt</code> reçoit le mot tapé, et compare les empreintes à ta place."
    },
    {
      type: "toucher",
      recit: "La vitrine, tout le monde peut la regarder. Pour louer, il faut avoir dit son nom. Le portier s'appelle <code>auth</code>, et il garde tout un groupe à la fois.",
      demande: "Un passant, sans compte, visite ces trois adresses. Laquelle lui répond ?",
      montre: ["// routes/web.php", "Route::get('/vitrine', fn () => 'Cent vingt silences.');", "Route::middleware('auth')->group(function () {", "    Route::get('/mes-locations', fn () => 'Les vôtres.');", "    Route::get('/louer', fn () => 'Lequel ?');", "});"],
      choix: [
        { t: "/mes-locations", non: "Elle est dans le groupe. Le portier l'envoie d'abord se présenter." },
        { t: "/vitrine", oui: true },
        { t: "/louer", non: "Dans le groupe, elle aussi. Pas de nom, pas de bocal." }
      ],
      preuve: { lang: "laravel", dans: ["@", "Route::get('/login', fn () => 'Votre mot ?')->name('login');", "// console", "foreach (['/vitrine', '/mes-locations', '/louer'] as $a) { ob_start(); visiter(\"GET $a\"); if (!str_starts_with(ob_get_clean(), '→')) echo $a; }"] },
      indices: [
        "Qu'y a-t-il <em>dans</em> les accolades du groupe ?",
        "Le portier ne garde que ces adresses-là.",
        "La troisième est restée dehors, sur la rue."
      ],
      reussite: "Les autres ? Reconduits, très doucement, vers la page de connexion. À onze heures du soir, quelqu'un s'y présente : une dame, sous trois voiles. Elle tape son mot sans se tromper.",
      trouve: "<code>middleware('auth')</code> : un portier. Un groupe le partage entre plusieurs routes."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle achète trois silences. Toujours les mêmes, les plus épais. Sur la fiche, il faut le numéro de la personne connectée. Pas son nom : elle ne l'a pas donné, et tu ne le demandes pas.",
      demande: "Range dans $client l'identifiant de la personne connectée.",
      montre: ["// au guichet, juste avant d'écrire la fiche", "@"],
      reponses: ["$client = auth()->id();", "$client = Auth::id();", "$client = auth()->user()->id;", "$client = Auth::user()->id;"],
      faux: [
        { t: "$client = auth()->user();", non: "C'est la personne tout entière, avec son nom et son e-mail. On ne demandait qu'un numéro." },
        { t: "auth()->id();", non: "Tu l'as demandé, on te l'a dit, et tu ne l'as rangé nulle part." },
        { t: "$client = $request->id;", non: "Le numéro que la visiteuse <em>écrit</em> ? Elle pourrait écrire celui d'une autre." },
        { t: "$client = User::first()->id;", non: "Le tout premier inscrit de la ville. Ce soir, ce n'est pas lui." }
      ],
      preuve: { lang: "laravel", dans: ["// routes/web.php", "Route::get('/fiche', function (Request $request) {", "@", "return is_numeric($client) ? \"Client $client\" : 'Client : une personne entière';", "})->middleware('auth');", "// console", "User::factory()->create(); User::factory()->create(['id' => 412]); comme(User::find(412)); visiter('GET /fiche');"], sortie: "Client 412" },
      indices: [
        "<code>auth()</code> connaît la personne qui est là.",
        "On veut son identifiant, et rien d'autre.",
        "<code>$client = auth()->…();</code>"
      ],
      reussite: "Client 412. C'est tout ce que dit la fiche, et c'est tout ce que tu veux savoir. Enfin. Presque."
    }
  ],
  fin: "Par la fenêtre, tu la regardes s'en aller. Au milieu de la place vide, elle ouvre un bocal. Puis elle se plie en deux. Ses épaules tremblent. Longtemps. « Elle pleure », chuchote Tison. Elle se redresse, s'essuie les yeux, remet ses trois voiles, et rentre chez elle, très droite.",
  acquis: "Tu sais garder une empreinte, vérifier un mot, et poster un portier.",
  suite: "Dimanche matin. Il y a du monde devant la boutique. Beaucoup de monde, sur la pointe des pieds. La vitrine affiche les locations de toute la ville : qui, quand, et <em>pourquoi</em>. Et à Chut, on ne loue pas un silence quand on n'a rien à cacher."
};
