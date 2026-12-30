/* Leçon 12 — « Compte jusqu'à un milliard », épisode 12 : le N+1, with, les relations imbriquées, withCount.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Toc toc toc",
  decor: "compte-listes",
  decorFin: "compte-nuit",
  avant: "Le géant est entré dans ta chambre, cette nuit-là. Et quelqu'un noircit les pages du mur.",
  debut: "Cacher un village, ça ne s'improvise pas. Quarante habitants, vingt cachettes, et des listes, des listes, des listes. Maître Retenue vérifie tout, deux fois. <em>Toc, toc, toc</em>, fait le mur. Et derrière, pour la première fois depuis toujours, la voix ralentit. « …neuf cent… vingt-deux… euh… »",
  but: "Pose tes questions en faisant le moins de bruit possible.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Elle a dit <em>euh</em>, souffle Marelle. Elle ne dit <em>jamais</em> euh. » Si Patience perd le fil, elle recommence à un. Tout le monde se tourne vers Maître Retenue, et vers sa liste.",
      demande: "Il y a 40 habitants. Combien de requêtes, combien de <em>toc</em>, en tout ?",
      montre: ["foreach (Habitant::all() as $h) {", "    echo $h->cachette->nom;", "    echo $h->maison->rue;", "}"],
      reponses: ["81"],
      faux: [
        { t: "41", non: "Il lit <em>deux</em> relations par habitant." },
        { t: "80", non: "Et la toute première, celle qui rapporte la liste ?" },
        { t: "3", non: "Il aurait fallu prévenir le mur. Là, il y retourne à chaque ligne." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('maisons', function (Blueprint $table) { $table->id(); $table->string('rue'); });", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id'); $table->foreignId('maison_id'); });", "// app/Models/Maison.php", "class Maison extends Model { }", "// app/Models/Cachette.php", "public function habitants() { return $this->hasMany(Habitant::class); }", "// app/Models/Habitant.php", "public function cachette() { return $this->belongsTo(Cachette::class); }", "public function maison() { return $this->belongsTo(Maison::class); }", "// console", "foreach (range(1, 20) as $i) DB::table('cachettes')->insert(['nom' => \"n° $i\"]); foreach (range(1, 40) as $i) { DB::table('maisons')->insert(['rue' => 'rue Basse']); DB::table('habitants')->insert(['cachette_id' => ($i + 1) >> 1, 'maison_id' => $i]); }", "ob_start(); $o = ordres(function () {", "@", "}); ob_end_clean(); echo count($o);"], sortie: "81" },
      indices: [
        "Une requête pour la liste des habitants.",
        "Puis, à chaque tour, une pour la cachette et une pour la maison.",
        "1, plus 40 fois 2."
      ],
      reussite: "Quatre-vingt-un coups, sur le front d'une dragonne qui essaie de se concentrer. Maître Retenue devient tout rouge. « Je vérifiais », dit-il.",
      trouve: "Une relation lue dans une boucle coûte une requête par ligne. C'est le problème N+1."
    },
    {
      type: "toucher", code: true,
      recit: "« Il faut lui dire <em>avant</em> ce dont on aura besoin, dit Marelle. — À qui ? — Au mur ! Comme ça, il prépare tout, et on ne la dérange plus. »",
      demande: "Par quoi commencer la boucle, pour n'entendre que trois <em>toc</em> ?",
      montre: ["foreach (@ as $h) {", "    echo $h->cachette->nom;", "    echo $h->maison->rue;", "}"],
      choix: [
        { t: "Habitant::with('cachette')->get()", non: "Et les maisons ? Quarante-deux coups, encore." },
        { t: "Habitant::all()->with(['cachette', 'maison'])", non: "Trop tard : la liste est déjà descendue. Il fallait prévenir avant." },
        { t: "Habitant::with(['cachette', 'maison'])->get()", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('maisons', function (Blueprint $table) { $table->id(); $table->string('rue'); });", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id'); $table->foreignId('maison_id'); });", "// app/Models/Maison.php", "class Maison extends Model { }", "// app/Models/Cachette.php", "public function habitants() { return $this->hasMany(Habitant::class); }", "// app/Models/Habitant.php", "public function cachette() { return $this->belongsTo(Cachette::class); }", "public function maison() { return $this->belongsTo(Maison::class); }", "// console", "foreach (range(1, 20) as $i) DB::table('cachettes')->insert(['nom' => \"n° $i\"]); foreach (range(1, 40) as $i) { DB::table('maisons')->insert(['rue' => 'rue Basse']); DB::table('habitants')->insert(['cachette_id' => ($i + 1) >> 1, 'maison_id' => $i]); }", "ob_start(); $o = ordres(function () {", "@", "}); ob_end_clean(); echo count($o), ' toc';"], sortie: "3 toc" },
      indices: [
        "On prévient d'abord, on envoie ensuite.",
        "Il y a deux relations à annoncer.",
        "Une liste, entre crochets, dans <code>with</code>."
      ],
      reussite: "<em>Toc. Toc. Toc.</em> Les habitants, les cachettes, les maisons. Trois questions, et tout est là. La voix respire, et reprend, plus sûre : « …vingt-trois. »",
      trouve: "<code>with([…])</code> charge les relations d'avance : une requête par relation, jamais une par ligne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vingt cachettes, et certaines débordent. Du tonneau, on a entendu sortir un « pardon », puis un « aïe ». On ne veut pas savoir <em>qui</em> est dedans. Seulement combien.",
      demande: "Quelle propriété contient ce nombre ?",
      montre: ["foreach (Cachette::withCount('habitants')->get() as $c) {", "    echo $c->nom . ' : ' . $c->@ . \"\\n\";", "}"],
      reponses: ["habitants_count"],
      faux: [
        { t: "count_habitants", non: "D'abord le nom de la relation. Ensuite, <code>_count</code>." },
        { t: "habitant_count", non: "Comme le nom de la relation : au pluriel." },
        { t: "habitants", non: "Ça, c'est la relation : elle les ferait tous sortir. On voulait leur nombre." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id'); });", "// app/Models/Habitant.php", "class Habitant extends Model { }", "// app/Models/Cachette.php", "public function habitants() { return $this->hasMany(Habitant::class); }", "// console", "DB::table('cachettes')->insert([['nom' => 'le tonneau'], ['nom' => 'le lavoir']]); foreach ([1, 1, 1, 1, 1, 2] as $c) DB::table('habitants')->insert(['cachette_id' => $c]);", "@"], sortie: "le tonneau : 5\nle lavoir : 1" },
      indices: [
        "Le nom de la relation, et quelque chose au bout.",
        "« Compter », en anglais, après un tiret bas.",
        "<code>habitants_…</code>"
      ],
      reussite: "Cinq dans le tonneau. Un seul dans le lavoir, et il s'ennuie. En un <em>toc</em>, on a de quoi équilibrer tout le village.",
      trouve: "<code>withCount</code> ajoute un nombre à chaque ligne, sans charger personne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière liste. Pour chaque cachette, ses habitants ; et pour chaque habitant, sa maison. Il faudra bien ramener tout le monde chez soi. Trois étages à descendre, et pas un coup de trop.",
      demande: "Charge toutes les <code>Cachette</code>, avec leurs <code>habitants</code>, et la <code>maison</code> de chacun.",
      montre: ["foreach (@ as $c) {", "    foreach ($c->habitants as $h) {", "        echo $h->maison->rue;", "    }", "}"],
      reponses: ["Cachette::with('habitants.maison')->get()", "Cachette::with(['habitants.maison'])->get()", "Cachette::with(['habitants', 'habitants.maison'])->get()"],
      faux: [
        { t: "Cachette::with('habitants')->get()", non: "Il manque les maisons : une question de plus par habitant." },
        { t: "Cachette::with(['habitants', 'maison'])->get()", non: "Une cachette n'a pas de maison. Ce sont ses <em>habitants</em> qui en ont une." },
        { t: "Cachette::with('habitants->maison')->get()", non: "Entre deux relations, on met un point, pas une flèche." },
        { t: "Cachette::with('habitants.maison')", non: "Le mur est prévenu. Il attend qu'on lui dise d'y aller." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('maisons', function (Blueprint $table) { $table->id(); $table->string('rue'); });", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id'); $table->foreignId('maison_id'); });", "// app/Models/Maison.php", "class Maison extends Model { }", "// app/Models/Cachette.php", "public function habitants() { return $this->hasMany(Habitant::class); }", "// app/Models/Habitant.php", "public function cachette() { return $this->belongsTo(Cachette::class); }", "public function maison() { return $this->belongsTo(Maison::class); }", "// console", "foreach (range(1, 20) as $i) DB::table('cachettes')->insert(['nom' => \"n° $i\"]); foreach (range(1, 40) as $i) { DB::table('maisons')->insert(['rue' => 'rue Basse']); DB::table('habitants')->insert(['cachette_id' => ($i + 1) >> 1, 'maison_id' => $i]); }", "ob_start(); $o = ordres(function () {", "@", "}); $rues = ob_get_clean(); echo count($o), ' toc, ', substr_count($rues, 'Basse'), ' maisons';"], sortie: "3 toc, 40 maisons" },
      indices: [
        "<code>with</code>, puis <code>get</code>.",
        "Une relation <em>de</em> relation : on les relie par un point.",
        "<code>'habitants.…'</code>"
      ],
      reussite: "Trois <em>toc</em>, tout le village, et chacun retrouvera son lit. Derrière le mur, la voix file, claire et droite. Elle n'a pas perdu un nombre. Dame Pouce s'assoit par terre."
    }
  ],
  fin: "Cette nuit-là, tu laisses <code>DB::listen</code> contre le mur, par prudence. À trois heures douze, il note un <em>toc</em>. Un seul. Très doux. Quelqu'un est venu jusqu'à la Base, a levé la patte, a frappé une fois. Et n'a rien demandé.",
  acquis: "Tu sais repérer un N+1, et charger les relations d'avance.",
  suite: "Le géant. Il vient la voir la nuit, et il ne dit rien. Au matin, Tison bâille à se décrocher la mâchoire. « Mal dormi ? — Ce sont les volets », dit-il. Dame Pouce tape du poing. « Assez ! On va le trouver. On va jouer à <em>tu brûles</em>. »"
};
