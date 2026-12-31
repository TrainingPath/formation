/* Leçon 15 — « Chut, elle dort », épisode 15 : la dernière page, les guillemets doubles, la base coupe elle-même, la recherche complète.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Zéro résultat",
  decor: "chut-registres",
  decorFin: "chut-etagere",
  avant: "Tison en est à deux bruits. Demain soir, c'est au comptoir de lire une histoire à la colline.",
  debut: "Jeudi. Toutes les histoires qu'on <em>lui</em> a lues sont notées dans un registre. Une par soir, depuis trois cents ans : cent neuf mille cinq cents titres. Défense de lire deux fois la même. « On en a pour la nuit », dit Molleton. « Page un », écrit Tic, et il s'assoit.",
  but: "Trouver une histoire qu'on ne lui a jamais lue.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dix titres par page. Au-delà, l'ardoise déborde, et la craie grince. Tison veut voir les histoires de dragons. Il y en a vingt-sept, dans tout le registre.",
      demande: "On ouvre la page 3. Combien de titres y lit-on ?",
      montre: ["// 27 titres contiennent « dragon »", "// l'adresse : /histoires?page=3", "$page = Histoire::where('titre', 'like', '%dragon%')->paginate(10);", "echo count($page);"],
      reponses: ["7"],
      faux: [
        { t: "10", non: "Dix, c'est le maximum. La dernière page prend ce qui reste." },
        { t: "27", non: "Ça, c'est le compte de <em>toutes</em> les pages : <code>$page->total()</code>." },
        { t: "3", non: "C'est le numéro de la page. On compte les titres qu'il y a dessus." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_15_000001_histoires.php", "Schema::create('histoires', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->timestamps(); });", "// app/Models/Histoire.php", "protected $guarded = [];", "// routes/web.php", "Route::get('/histoires', function () {", "ob_start();", "@", "return ob_get_clean();", "});", "// console", "foreach (range(1, 27) as $n) Histoire::create(['titre' => \"Le Dragon n° $n\"]); Histoire::create(['titre' => 'Le Lac endormi']);", "visiter('GET /histoires?page=3');"] },
      indices: [
        "Dix sur la première page, dix sur la deuxième.",
        "Il y en avait vingt-sept.",
        "Vingt-sept moins vingt."
      ],
      reussite: "Sept. <em>Le Dragon mélancolique. Le Dragon qui attendait. L'Adieu du dragon.</em> « Elles sont toutes tristes », remarque Tison. Il tourne les pages en arrière. Elles sont <em>toutes</em> tristes.",
      trouve: "<code>paginate(10)</code> : dix par page, et la dernière prend ce qui reste."
    },
    {
      type: "toucher", code: true,
      recit: "Tu tapes « neige » dans la recherche. Zéro. « dragon ». Zéro, alors qu'il y en a vingt-sept. Cette recherche ne trouve jamais rien, et elle a l'air de trouver ça normal.",
      demande: "Touche la ligne qui cherche de travers.",
      montre: ["$q = $request->query('recherche', '');", "$page = Histoire::where('titre', 'like', '%{$q}%')", "    ->orderBy('titre')", "    ->paginate(10);"],
      choix: [
        { t: "$q = $request->query('recherche', '');", non: "Elle lit le mot dans l'adresse. Elle l'a bien lu : « dragon »." },
        { t: "$page = Histoire::where('titre', 'like', '%{$q}%')", oui: true },
        { t: "    ->orderBy('titre')", non: "Elle range par ordre alphabétique. Encore faudrait-il qu'il y ait quelque chose à ranger." },
        { t: "    ->paginate(10);", non: "Elle coupe en pages de dix. Zéro, coupé en dix, ça fait zéro." }
      ],
      preuve: { lang: "laravel", corrige: "$page = Histoire::where('titre', 'like', \"%{$q}%\")", dans: ["// database/migrations/2027_07_15_000001_histoires.php", "Schema::create('histoires', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->timestamps(); });", "// app/Models/Histoire.php", "protected $guarded = [];", "// routes/web.php", "Route::get('/histoires', function (Request $request) {", "@", "return $page->total() . ' dragons';", "});", "// console", "foreach (range(1, 27) as $n) Histoire::create(['titre' => \"Le Dragon n° $n\"]); Histoire::create(['titre' => 'Le Lac endormi']);", "visiter('GET /histoires?recherche=dragon');"], sortie: "27 dragons" },
      indices: [
        "Le mot est bien arrivé dans <code>$q</code>. Et ensuite ?",
        "En PHP, il y a deux sortes de guillemets.",
        "Entre guillemets <em>simples</em>, une variable n'est pas remplacée."
      ],
      reussite: "Elle cherchait un titre avec des accolades dedans. Maintenant, « dragon » répond vingt-sept, et « neige », quatre cents. On respire. Pas trop fort.",
      trouve: "<code>\"%{$q}%\"</code>, entre guillemets <em>doubles</em> : sinon, <code>$q</code> reste du texte."
    },
    {
      type: "toucher", code: true,
      recit: "Tu demandes la première page. Tic réfléchit longtemps. Très longtemps. Il est en train de remonter les cent neuf mille titres de la cave, un par un, pour les trier à la main.",
      demande: "Laquelle ne remonte que dix titres ?",
      montre: ["$page = @;"],
      choix: [
        { t: "Histoire::all()->sortBy('titre')->take(10)", non: "Il remonte tout, il trie, et il redescend cent neuf mille quatre cent quatre-vingt-dix titres." },
        { t: "Histoire::orderBy('titre')->get()->take(10)", non: "La base trie, c'est mieux. Mais <code>get()</code> remonte <em>tout</em>. On n'en garde dix qu'après." },
        { t: "Histoire::orderBy('titre')->paginate(10)", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_15_000001_histoires.php", "Schema::create('histoires', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->timestamps(); });", "// app/Models/Histoire.php", "protected $guarded = [];", "// console", "foreach (range(1, 27) as $n) Histoire::create(['titre' => \"Titre $n\"]);", "$remontes = 0; Histoire::retrieved(function () use (&$remontes) { $remontes++; });", "@", "echo $remontes, ' titres remontés';"], sortie: "10 titres remontés" },
      indices: [
        "Tout ce qui vient après <code>get()</code> ou <code>all()</code> se passe en PHP.",
        "Il faut que la base trie <em>et</em> coupe.",
        "Cherche celle qui découpe en pages."
      ],
      reussite: "Dix titres, tout de suite. Alors tu essaies « drôle ». Zéro résultat. « Farce » ? Zéro. « Rire » ? Zéro. « Blague » ? Tic vérifie la recherche. Elle marche très bien.",
      trouve: "On trie et l'on coupe <em>dans la base</em>. PHP ne reçoit que la page."
    },
    {
      type: "ecrire", comme: "code",
      recit: "En trois cents ans, on ne lui a jamais lu une seule histoire drôle. Rire, ça fait du bruit. Il faut tout de même finir la recherche : filtrée, triée, coupée, et que les liens n'oublient pas le mot.",
      demande: "Range dans $page : le titre contient $q, trié par titre, dix par page, recherche gardée.",
      montre: ["$q = $request->query('recherche', '');", "@"],
      reponses: ["$page = Histoire::where('titre', 'like', \"%{$q}%\")->orderBy('titre')->paginate(10)->withQueryString();", "$page = Histoire::where('titre', 'like', \"%$q%\")->orderBy('titre')->paginate(10)->withQueryString();"],
      faux: [
        { t: "$page = Histoire::where('titre', 'like', '%{$q}%')->orderBy('titre')->paginate(10)->withQueryString();", non: "Les guillemets simples sont revenus. Il cherche encore des accolades." },
        { t: "$page = Histoire::where('titre', 'like', \"%{$q}%\")->orderBy('titre')->paginate(10);", non: "La page 1 est parfaite. Le lien vers la page 2, lui, a oublié le mot cherché." },
        { t: "$page = Histoire::where('titre', 'like', \"%{$q}%\")->paginate(10)->withQueryString();", non: "Et l'ordre alphabétique ? Dans quel ordre veux-tu qu'elles sortent ?" },
        { t: "$page = Histoire::where('titre', 'like', \"%{$q}%\")->orderBy('titre')->get();", non: "Tout d'un coup, sans couper. L'ardoise déborde." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_15_000001_histoires.php", "Schema::create('histoires', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->timestamps(); });", "// app/Models/Histoire.php", "protected $guarded = [];", "// routes/web.php", "Route::get('/histoires', function (Request $request) {", "@", "return $page->first()->titre . ' | ' . str_replace('http://localhost', '', $page->nextPageUrl());", "});", "// console", "foreach (range(35, 11) as $n) Histoire::create(['titre' => \"Dragon $n\"]); Histoire::create(['titre' => 'Aube']);", "visiter('GET /histoires?recherche=dragon');"], sortie: "Dragon 11 | /histoires?recherche=dragon&page=2" },
      indices: [
        "Quatre maillons, dans l'ordre où on les a dits.",
        "Le motif entre guillemets doubles : <code>\"%{$q}%\"</code>.",
        "Le dernier garde le texte de l'adresse : <code>withQueryString()</code>."
      ],
      reussite: "« Moi, j'en connais une, dit Tison. — Non, dit tout le monde. — Elle n'a jamais été lue. — Non. — Elle parle d'un dragon. — <em>Non.</em> »"
    }
  ],
  fin: "À trois heures du matin, tu trouves. Un seul livre n'a jamais servi : il était tombé derrière l'étagère, sur un coussin. <em>La Longue Attente du roi Fulbert</em>. Huit cents pages. Personne n'y sourit avant la page 612. « Parfait », dit Molleton. Tison te regarde comme si on lui avait marché sur la queue.",
  acquis: "Tu sais chercher, trier, couper en pages, et garder la recherche d'une page à l'autre.",
  suite: "Vendredi soir. On a posé le fauteuil tout contre la colline. Tu n'avais jamais été si près. L'édredon sent la soupe, la laine, et trois cents ans de lessives. Tu ouvres le livre. Tison s'assoit sur l'accoudoir. Il est très sage. C'est inquiétant."
};
