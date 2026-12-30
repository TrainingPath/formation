/* Leçon 14 — « Compte jusqu'à un milliard », épisode 14 : whereHas, groupBy, withCount trié, whereDoesntHave.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Qui reste ?",
  decor: "compte-vote",
  decorFin: "compte-baguette",
  avant: "Le géant reste introuvable. Et la moitié du village a toujours une valise devant sa porte.",
  debut: "Sur la place, deux jarres. Un caillou dans la blanche, on reste. Dans la noire, on part. « Et si elle est fâchée ? » dit quelqu'un. « Et si elle est <em>énorme</em> ? » dit un autre. Elle est énorme, tout le monde le sait. Marelle n'a pas le droit de voter : elle a sept ans.",
  but: "Fais les comptes du village.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Avant de voter, Dame Pouce veut savoir. Qui a déjà fait sa valise ? Elle ne veut pas voir les valises. Elle veut voir les <em>gens</em>.",
      demande: "Quels habitants ont au moins une valise <code>pleine</code> ?",
      montre: ["$gens = Habitant::@->get();"],
      choix: [
        { t: "with('valises')", non: "Tout le monde sort, avec ses valises. Même ceux qui n'en ont pas." },
        { t: "where('pleine', true)", non: "<code>pleine</code> est une colonne des valises. Un habitant, lui, n'est ni plein ni vide." },
        { t: "whereHas('valises', function ($q) { $q->where('pleine', true); })", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('valises', function (Blueprint $table) { $table->id(); $table->foreignId('habitant_id'); $table->boolean('pleine'); });", "// app/Models/Valise.php", "class Valise extends Model { }", "// app/Models/Habitant.php", "public function valises() { return $this->hasMany(Valise::class); }", "// console", "DB::table('habitants')->insert([['nom' => 'le boulanger'], ['nom' => 'Marelle'], ['nom' => 'Dame Pouce']]); DB::table('valises')->insert([['habitant_id' => 1, 'pleine' => 1], ['habitant_id' => 1, 'pleine' => 1], ['habitant_id' => 2, 'pleine' => 0], ['habitant_id' => 3, 'pleine' => 1]]);", "@", "echo $gens->pluck('nom')->implode(', ');"], sortie: "le boulanger, Dame Pouce" },
      indices: [
        "On veut des habitants. Mais la condition porte sur leurs valises.",
        "« Où il y a », en anglais.",
        "<code>whereHas</code>, le nom de la relation, et une condition."
      ],
      reussite: "Vingt et un noms. Dont celui de Dame Pouce. « C'est une toute petite valise, dit-elle. Juste mes géraniums. »",
      trouve: "<code>whereHas</code> garde les parents dont au moins un enfant remplit la condition."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Les cailloux tombent, un à un. Maître Retenue les note, puis les regroupe. On n'entend que la voix, derrière le mur, qui compte aussi.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// votes, colonne choix : rester, partir, rester, partir, partir", "$lignes = Vote::selectRaw('choix, COUNT(*) AS nb')", "    ->groupBy('choix')", "    ->orderByDesc('nb')", "    ->get();", "", "foreach ($lignes as $l) {", "    echo $l->choix . ' ' . $l->nb . ' ';", "}"],
      reponses: ["partir 3 rester 2"],
      faux: [
        { t: "rester 2 partir 3", non: "Le plus grand nombre passe devant : <code>orderByDesc</code>." },
        { t: "5", non: "Un total <em>par groupe</em>, pas un total général." },
        { t: "partir rester", non: "Et les nombres ? <code>$l->nb</code> les affiche aussi." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('votes', function (Blueprint $table) { $table->id(); $table->string('choix'); });", "// app/Models/Vote.php", "class Vote extends Model { }", "// console", "foreach (['rester', 'partir', 'rester', 'partir', 'partir'] as $c) DB::table('votes')->insert(['choix' => $c]);", "@"] },
      indices: [
        "<code>groupBy</code> fait un paquet par choix.",
        "Compte ce qu'il y a dans chaque paquet.",
        "Le plus gros paquet d'abord : son nom, son nombre, puis l'autre."
      ],
      reussite: "Pour ces cinq-là. Et pour tout le village : vingt et un partent, dix-neuf restent. Dame Pouce ouvre la bouche pour l'annoncer. Quelqu'un lève la main. C'est Toupie. Il a neuf ans.",
      trouve: "<code>groupBy</code> fait un paquet par valeur. <code>COUNT(*)</code> compte dans chaque paquet."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Je voudrais demander quelque chose au mur », dit Toupie. Il est tout rouge. « Dans la cour, à cache-cache… C'est qui, qui compte ? À chaque fois ? »",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// enfants : 1 Marelle, 2 Toupie", "// parties, colonne enfant_id (qui a compté) : 1, 1, 2, 1, 1", "$e = Enfant::withCount('parties')", "    ->orderByDesc('parties_count')", "    ->first();", "", "echo $e->nom . ' : ' . $e->parties_count;"],
      reponses: ["Marelle : 4"],
      faux: [
        { t: "Toupie : 1", non: "Le plus grand nombre passe devant : c'est l'autre qui sort la première." },
        { t: "Marelle : 5", non: "Il y a cinq parties. Mais l'une d'elles est à Toupie." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('enfants', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->foreignId('enfant_id'); });", "// app/Models/Partie.php", "class Partie extends Model { }", "// app/Models/Enfant.php", "public function parties() { return $this->hasMany(Partie::class); }", "// console", "DB::table('enfants')->insert([['nom' => 'Marelle'], ['nom' => 'Toupie']]); foreach ([1, 1, 2, 1, 1] as $e) DB::table('parties')->insert(['enfant_id' => $e]);", "@"] },
      indices: [
        "<code>withCount</code> donne à chaque enfant le nombre de ses parties.",
        "Combien de fois lit-on 1, dans la liste ? Et 2 ?",
        "On trie du plus grand au plus petit, et on prend le premier de la liste."
      ],
      reussite: "Quatre sur cinq. Depuis janvier, trente et une sur trente-deux. « On te disait mille, dit Toupie à Marelle, et on allait se baigner. C'était mon idée. Pardon. » Tison ne respire plus.",
      trouve: "<code>withCount</code> donne un nombre à chaque ligne, et l'on peut trier dessus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Silence. Puis le père de Toupie rentre chez lui, et l'on entend des tiroirs. Il range sa valise. Une autre porte. Une autre encore. Dame Pouce, elle, replante ses géraniums. Il faut tout recompter.",
      demande: "Compte les <code>Habitant</code> qui n'ont plus aucune ligne dans <code>valises</code>.",
      montre: ["echo @;"],
      reponses: ["Habitant::doesntHave('valises')->count()", "Habitant::whereDoesntHave('valises')->count()"],
      faux: [
        { t: "Habitant::has('valises')->count()", non: "Ça, ce sont ceux qui partent encore." },
        { t: "Habitant::where('valises', 0)->count()", non: "<code>valises</code> est une relation, pas une colonne." },
        { t: "Habitant::doesntHave('valises')->get()", non: "On voulait leur nombre. Pas les faire tous défiler." },
        { t: "Habitant::count()", non: "Tous les habitants, avec ou sans valise. On ne veut que ceux qui n'en ont plus." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('habitants', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('valises', function (Blueprint $table) { $table->id(); $table->foreignId('habitant_id'); });", "// app/Models/Valise.php", "class Valise extends Model { }", "// app/Models/Habitant.php", "public function valises() { return $this->hasMany(Valise::class); }", "// console", "foreach (range(1, 41) as $i) DB::table('habitants')->insert(['nom' => \"n° $i\"]); DB::table('valises')->insert(['habitant_id' => 41]);", "@"], sortie: "40" },
      indices: [
        "Le contraire de <code>has</code>.",
        "« N'a pas », en anglais : <code>doesnt…</code>",
        "Entre les parenthèses, la relation. Au bout, le nombre : <code>count()</code>"
      ],
      reussite: "Quarante. Le quarante et unième, c'est un voyageur de passage. « Alors, on reste, dit Dame Pouce, et elle a un drôle de rhume. Bien. Qui sait se cacher, ici ? » Personne."
    }
  ],
  fin: "On s'entraîne jusqu'au soir. Le boulanger se cache derrière une baguette. Dame Pouce ferme les yeux, et croit qu'on ne la voit plus. Toupie et Marelle comptent chacun leur tour. Tison, lui, est assis tout seul, face au mur. « Il a dit pardon, dit-il. Comme ça. À neuf ans. »",
  acquis: "Tu sais compter par groupe, et filtrer des lignes d'après celles qui en dépendent.",
  suite: "Une seule personne n'a mis son caillou nulle part. Maître Retenue serre ses registres contre lui, comme un enfant. « Et après ? demande-t-il. Quand elle aura fini ? Quarante ans que j'écris ses nombres. Qu'est-ce que j'écrirai, moi ? » Personne ne sait quoi lui répondre."
};
