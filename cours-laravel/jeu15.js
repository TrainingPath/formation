/* Leçon 15 — « Cap sur nulle part », épisode 15 : les tests, préparer-agir-vérifier, RefreshDatabase, assertStatus.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "On répète",
  decor: "cap-geraniums",
  decorFin: "cap-repetition",
  avant: "Nulle-Part est une île, où tu caches ceux que l'on cherche trop. Tu le sais, maintenant. Donc Graticule le sait aussi.",
  debut: "<em>L'Exacte</em> va plus vite que vous. On ne peut pas la semer. On ne peut plus oublier non plus : Tison a arrosé les géraniums avec le reste de l'eau bleue. Ils ne savent plus qu'ils sont des géraniums. Il reste six jours pour apprendre à une île à ne pas être là.",
  but: "Répète, avant de n'avoir droit qu'à un essai.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "« On fait semblant, dit Badigeon. Cent fois, s'il le faut. » Une répétition a trois temps : on prépare, on agit, on regarde. Rabot a mis des gants de cuisine. C'est lui qui fera Graticule.",
      demande: "Range cette répétition : préparer, agir, vérifier.",
      montre: ["public function test_la_geante_est_chez_elle(): void", "{", "    @", "}"],
      morceaux: ["Habitant::create(['nom' => 'Prunelle']);", "$reponse = $this->get('/habitants');", "$reponse->assertSee('Prunelle');"],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Habitant.php", "protected $fillable = ['nom'];", "// routes/web.php", "Route::get('/habitants', fn () => Habitant::all()->pluck('nom')->implode(', '));", "// tests/Feature/PlageTest.php", "class PlageTest extends TestCase { use RefreshDatabase;", "@", "}", "// console", "essayer('la répétition');"], sortie: "la répétition : vert" },
      indices: [
        "Pour voir la géante, il faut d'abord qu'elle existe.",
        "Et pour regarder la réponse, il faut avoir demandé.",
        "Créer, puis demander, puis vérifier."
      ],
      reussite: "Vert. La géante est bien chez elle. « Fait ? » demande Rabot, très raide, une louche en guise de compas. C'est troublant. Il a même trouvé la voix.",
      trouve: "Un test a trois temps : préparer, agir, vérifier. Son nom commence par <code>test_</code>."
    },
    {
      type: "ecrire",
      recit: "Deuxième scène. Rabot frappe à la plage. Le poulpe ouvre. On lui a pourtant répété cent fois de ne pas répondre. Mais il est tellement bien élevé.",
      demande: "De quelle couleur est cette répétition ?",
      montre: ["// routes/web.php", "Route::get('/plage', function () {", "    return 'Bienvenue à tous !';", "});", "// tests/Feature/PlageTest.php", "public function test_la_plage_ne_repond_pas(): void", "{", "    $this->get('/plage')->assertStatus(404);", "}"],
      reponses: ["rouge"],
      faux: [
        { t: "verte", non: "La route existe : elle répond 200, avec le sourire. La répétition attendait 404." },
        { t: "vert", non: "La route existe : elle répond 200, avec le sourire. La répétition attendait 404." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "essayer('la plage');"], sortie: "la plage : rouge" },
      indices: [
        "Que répond vraiment l'adresse <code>/plage</code> ?",
        "Et qu'est-ce que la répétition attendait ?",
        "200 d'un côté, 404 de l'autre."
      ],
      reussite: "Rouge. Et c'est une excellente nouvelle : mieux vaut se tromper devant Rabot et sa louche que devant l'autre. « Bienvenue à tous », répète tristement le poulpe. Il est confus.",
      trouve: "Vert : ce qu'on attendait arrive. Rouge : il arrive autre chose. Un test rouge t'évite une catastrophe."
    },
    {
      type: "toucher", code: true,
      recit: "Troisième scène. Le décor est encore plein de la deuxième : des miettes, une botte, une géante de trop. On attend un habitant, on en trouve deux. Il faudrait balayer <em>avant chaque</em> essai.",
      demande: "Quelle ligne donne une base neuve à chaque test ?",
      montre: ["class PlageTest extends TestCase", "{", "    @", "", "    public function test_un(): void", "    {", "        Habitant::create(['nom' => 'Prunelle']);", "        $this->assertDatabaseCount('habitants', 1);", "    }", "", "    public function test_deux(): void", "    {", "        Habitant::create(['nom' => 'Malepeur']);", "        $this->assertDatabaseCount('habitants', 1);", "    }", "}"],
      choix: [
        { t: "$this->refresh();", non: "Une instruction toute seule, au milieu d'une classe ? PHP refuse d'aller plus loin." },
        { t: "use RefreshDatabase;", oui: true },
        { t: "protected $refresh = true;", non: "Une propriété que personne ne lira jamais. Le balai reste dans le placard." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Habitant.php", "protected $fillable = ['nom'];", "// tests/Feature/PlageTest.php", "@", "// console", "essayer('les deux');"], sortie: "les deux : vert" },
      indices: [
        "C'est un <em>trait</em> : un morceau de code qu'on ajoute à une classe.",
        "On l'ajoute avec <code>use</code>.",
        "« Rafraîchir la base de données », en anglais."
      ],
      reussite: "Un coup de balai avant chaque essai, et chaque essai commence à neuf. « On peut faire ça avec les journées, aussi ? » demande Tison. Personne ne sait. Il y aurait des volontaires.",
      trouve: "<code>use RefreshDatabase;</code> : une base neuve avant chaque test. Tes vraies données ne risquent rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La scène la plus importante. Un jour, bientôt, quelqu'un demandera l'île par son nom. Le poulpe respire un grand coup. Que doit-il répondre, exactement ?",
      demande: "Vérifie qu'un <code>GET</code> sur <code>/nulle-part</code> répond 404.",
      montre: ["public function test_il_n_y_a_rien(): void", "{", "    @", "}"],
      reponses: ["$this->get('/nulle-part')->assertStatus(404);", "$reponse = $this->get('/nulle-part');\n$reponse->assertStatus(404);", "$this->get('/nulle-part')->assertNotFound();", "$reponse = $this->get('/nulle-part');\n$reponse->assertNotFound();"],
      faux: [
        { t: "$this->get('/nulle-part');", non: "Tu poses la question, et tu n'écoutes pas la réponse. Celle-là ne sera jamais rouge." },
        { t: "$this->get('/nulle-part')->assertStatus(200);", non: "200 ? « Tout va bien, voici l'île » ? C'est exactement l'inverse." },
        { t: "get('/nulle-part')->assertStatus(404);", non: "Qui demande ? C'est le test lui-même. En PHP, il se nomme avec un dollar." },
        { t: "$this->assertStatus(404);", non: "Tu vérifies une réponse, et personne n'a posé de question." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// routes/web.php", "Route::get('/', fn () => 'ok');", "// tests/Feature/RienTest.php", "class RienTest extends TestCase {", "@", "}", "// console", "essayer('sans île');", "file_put_contents('routes/web.php', file_get_contents('routes/web.php') . \"Route::get('/nulle-part', fn () => 'Coucou !');\");", "essayer('avec une île');"], sortie: "sans île : vert\navec une île : rouge" },
      indices: [
        "On agit : <code>$this->get(…)</code>. On vérifie, dans la foulée.",
        "Ce qu'on vérifie, c'est le code de la réponse : son <em>statut</em>.",
        "<code>->assertStatus(…);</code>"
      ],
      reussite: "Vert, tant qu'il n'y a rien. Rouge, dès que l'île se montre. Le difficile, ce sera de répondre « rien » à l'un, et « bonjour » aux autres. À la même adresse."
    }
  ],
  fin: "On répète tout le jour. Le poulpe apprend à dire « introuvable » sans rougir. Rabot taille son crayon exactement comme Graticule. Bigorneau, assis sur un tonneau, prend des notes. Puis il lève une nageoire. « Et s'il dit qu'il est <em>toi</em> ? »",
  acquis: "Tu sais écrire un test qui passe par toute l'application, et qui peut vraiment virer au rouge.",
  suite: "Tout le monde se tait. Personne n'a jamais vu ton visage. C'était même tout l'intérêt. N'importe qui peut donc monter à bord, soulever son chapeau, et dire : « Sans-Nom, c'est moi. » Et là-bas, justement, une chaloupe blanche se détache."
};
