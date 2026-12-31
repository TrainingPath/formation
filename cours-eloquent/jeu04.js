/* Leçon 4 — « Compte jusqu'à un milliard », épisode 4 : les migrations, nullable, Schema::table, up et down.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Trois minutes après",
  decor: "compte-rouleaux",
  decorFin: "compte-griffe",
  avant: "Sous la trappe, des centaines de rouleaux, tous datés. Le premier est du 1er août 1710.",
  debut: "Ce sont des plans. Chacun construit un bout du terrain de jeu : une marelle, un banc, un mur. On appelle cela des <em>migrations</em>. <code>up</code> construit, <code>down</code> démonte. Dame Pouce descend la première, le pouce en l'air, au cas où. Tison, lui, garde la trappe. « On ne sait jamais. Elle pourrait s'enfuir. »",
  but: "Cherche, dans les plans, ce qui a changé ce jour-là.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le premier plan ouvre la partie. Une colonne pour le jour où elle commence. Une autre pour le jour où elle finit. Mais quand on commence à jouer, on ne sait pas encore quand on finira.",
      demande: "Quelle ligne prévoit une date qui peut rester vide ?",
      montre: ["Schema::create('parties', function (Blueprint $table) {", "    $table->id();", "    $table->date('debut');", "    @", "});"],
      choix: [
        { t: "$table->date('fin');", non: "Celle-là est obligatoire. Sans date de fin, on ne pourrait même pas commencer." },
        { t: "$table->date('fin')->nullable();", oui: true },
        { t: "$table->date('fin')->default(0);", non: "Une case vide et un zéro, ce n'est pas la même chose. Et zéro n'est pas une date." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "@", "// console", "DB::table('parties')->insert(['debut' => '1710-08-01']);", "echo DB::table('parties')->value('fin') === null ? 'La partie est en cours.' : 'La partie est finie.';"], sortie: "La partie est en cours." },
      indices: [
        "Une colonne facultative, en SQL, accepte <code>NULL</code>.",
        "En PHP, on l'ajoute au bout de la ligne, avec une flèche.",
        "« Qui peut être nul », en anglais."
      ],
      reussite: "La case est vide. Elle l'est depuis trois cent dix-sept ans. <em>La partie est en cours.</em> « Mon arrière-arrière-grand-mère n'était pas née, souffle Dame Pouce. Et personne n'a encore gagné ? »",
      trouve: "<code>nullable()</code> permet à une colonne de rester vide. Vide veut dire « pas encore »."
    },
    {
      type: "ordonner", code: true,
      recit: "Trois rouleaux parlent de la partie. Ils sont tombés de l'étagère, tout mélangés. Heureusement, un plan porte toujours son heure de naissance. C'est elle, et elle seule, qui décide de l'ordre.",
      demande: "Dans quel ordre <code>php artisan migrate</code> les joue-t-il ?",
      morceaux: ["1710_08_01_163500_create_joueurs_table", "1710_08_01_164000_create_parties_table", "1710_08_01_164300_add_jusqua_to_parties_table"],
      preuve: { lang: "laravel", dans: ["// database/migrations/1710_08_01_164300_add_jusqua_to_parties_table.php", "Schema::table('parties', function (Blueprint $table) { $table->integer('jusqua')->default(1000000000); });", "// database/migrations/1710_08_01_163500_create_joueurs_table.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); });", "// database/migrations/1710_08_01_164000_create_parties_table.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); });", "// console", "$ordre = <<<'FIN'", "@", "FIN;", "$vrai = DB::table('migrations')->where('migration', 'like', '1710%')->orderBy('id')->pluck('migration')->implode(\"\\n\");", "echo $ordre === $vrai ? 'dans l\\'ordre' : 'mélangés';"], sortie: "dans l'ordre" },
      indices: [
        "Une date se lit de gauche à droite : l'année, le mois, le jour, puis l'heure.",
        "<code>163500</code> : il est 16 h 35, et zéro seconde.",
        "Du plus tôt au plus tard : 16 h 35, 16 h 40, 16 h 43."
      ],
      reussite: "16 h 35, les joueurs. 16 h 40, la partie. 16 h 43, un rajout. « Trois minutes après », dit Marelle, qui sait bien lire l'heure. Un rajout, en pleine partie ?",
      trouve: "Les migrations se jouent par date. À 16 h 40, la partie. À 16 h 43, un rajout."
    },
    {
      type: "toucher", code: true,
      recit: "Tu déroules le troisième plan. Il ne construit rien de neuf. Il ouvre une table qui existe déjà, et y glisse une colonne de plus. L'encre a giclé partout. On devait être pressé.",
      demande: "Quel mot ouvre une table qui existe déjà ?",
      montre: ["public function up(): void", "{", "    Schema::@('parties', function (Blueprint $table) {", "        $table->integer('jusqua')->default(1000000000);", "    });", "}"],
      choix: [
        { t: "create", non: "Elle est là depuis trois minutes. Le mur répondrait : « Cette table existe déjà ! »" },
        { t: "dropIfExists", non: "Celui-là démolit. Adieu, la partie." },
        { t: "table", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->date('debut'); });", "// database/migrations/2_b.php", "@", "// console", "DB::table('parties')->insert(['debut' => '1710-08-01']);", "echo DB::table('parties')->value('jusqua');"], sortie: "1000000000" },
      indices: [
        "On ne crée pas ce qui est déjà là.",
        "On ne veut pas le détruire non plus.",
        "Le mot le plus simple : ce qu'on ouvre, tout bêtement."
      ],
      reussite: "Par défaut : un <em>milliard</em>. Ce n'est pas une erreur. Personne ne se trompe de neuf cent quatre-vingt-dix-neuf millions neuf cent quatre-vingt-dix-neuf mille neuf cent quatre-vingts.",
      trouve: "<code>Schema::table</code> modifie une table existante. À 16 h 43, quelqu'un a ajouté « un milliard »."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sur ce plan-là, <code>down</code> est resté vide. On n'avait pas prévu de revenir en arrière. Une migration qu'on ne sait pas défaire, c'est la moitié d'un plan. Tu la termines.",
      demande: "Écris la ligne qui retire la colonne <code>jusqua</code>.",
      montre: ["public function down(): void", "{", "    Schema::table('parties', function (Blueprint $table) {", "        @", "    });", "}"],
      reponses: ["$table->dropColumn('jusqua');", "$table->dropColumn(['jusqua']);"],
      faux: [
        { t: "$table->drop('jusqua');", non: "<code>drop</code> emporterait la table entière. On n'enlève qu'une colonne." },
        { t: "Schema::dropColumn('jusqua');", non: "La table est déjà ouverte : elle s'appelle <code>$table</code>." },
        { t: "$table->dropColumn(jusqua);", non: "Le nom de la colonne est un texte : il lui faut des guillemets." },
        { t: "$table->dropColumn('parties');", non: "Ça, c'est le nom de la table. Quelle colonne faut-il retirer ?" }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->date('debut'); });", "// database/migrations/2_b.php", "public function up(): void { Schema::table('parties', function (Blueprint $table) { $table->integer('jusqua')->default(1000000000); }); }", "@", "// console", "Artisan::call('migrate:rollback', ['--step' => 1, '--force' => true]);", "echo Schema::hasTable('parties') ? 'La partie est là, ' : 'Plus de partie, ', Schema::hasColumn('parties', 'jusqua') ? 'le milliard aussi.' : 'sans le milliard.';"], sortie: "La partie est là, sans le milliard." },
      indices: [
        "<code>up</code> a ajouté. <code>down</code> retire, exactement, la même chose.",
        "« Laisser tomber une colonne », en anglais.",
        "<code>$table->drop…('…');</code>"
      ],
      reussite: "Tu joues <code>php artisan migrate:rollback</code>. Le mot « milliard » s'efface du plan. Mais de l'autre côté du mur, la voix continue. Elle a promis. Aucune commande n'annule une promesse."
    }
  ],
  fin: "16 h 40, la partie commence. 16 h 43, quelqu'un lui dit un milliard. Et elle, sans discuter, ferme les yeux. Au dos du rouleau, il y a une marque de brûlure, toute noire. C'est une patte. Enfin, un bout de patte : le reste ne tenait pas sur la feuille.",
  acquis: "Tu sais lire un plan, le dater, et défaire ce qu'il a fait.",
  suite: "« Ce n'est pas la mienne », dit Tison, du haut de la trappe. Évidemment, pas la sienne ! Elle fait douze fois sa taille. Un dragon immense est passé par ici. Et s'il y avait une partie, alors il y avait des joueurs. Il suffit de faire l'appel."
};
