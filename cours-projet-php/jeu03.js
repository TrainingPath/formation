/* Leçon 3 — « Chut, elle dort », épisode 3 : unsignedInteger, nullable avant constrained, le dernier lot, les deux stocks.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Ne pas confondre",
  decor: "chut-cave",
  decorFin: "chut-puits",
  avant: "Le comptoir répond. Quelqu'un d'autre aussi, peut-être. Le 16, ce sera ton tour de <em>lui</em> lire une histoire.",
  debut: "Samedi. À la cave, des milliers de bocaux. <em>Silence de neige. Silence de bibliothèque. Silence gêné. Silence d'après une bêtise.</em> Tison colle l'oreille à chacun. « Celui-là est un peu différent. » Rien n'est rangé. Il faut des rayons, et un plan que Tic puisse refaire les yeux fermés : une <em>migration</em>.",
  but: "Bâtir les rayons, sans jamais mélanger ce qu'on loue et ce qu'on vend.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« L'an dernier, chuchote Molleton, le vieux registre a compté jusqu'à <em>moins un</em>. J'ai loué un bocal qui n'existait pas. Le client a attendu sept jours devant une étagère vide. Très poliment. »",
      demande: "Quelle ligne interdit à MySQL de descendre sous zéro ?",
      montre: ["// database/migrations/2027_07_03_create_silences_table.php", "Schema::create('silences', function (Blueprint $table) {", "    $table->id();", "    $table->string('titre');", "    @", "});"],
      choix: [
        { t: "$table->integer('stock')->default(0);", non: "Un entier, oui. Mais un entier sait très bien descendre à la cave. Et plus bas." },
        { t: "$table->unsignedInteger('stock')->default(0);", oui: true },
        { t: "$table->string('stock')->default(0);", non: "Du texte ? « moins un », ça s'écrit très bien." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "config(['database.default' => 'mysql']);", "$ordre = DB::pretend(fn () => (require 'database/migrations/2027_07_03_create_silences_table.php')->up())[0]['query'];", "echo str_contains($ordre, '`stock` int unsigned') ? 'MySQL refuse' : 'MySQL accepte', ' moins un bocal';"], sortie: "MySQL refuse moins un bocal" },
      indices: [
        "On compte des bocaux. Il y en a zéro, un, deux… et c'est tout.",
        "« Sans signe », en anglais.",
        "Sans signe <em>moins</em>, donc."
      ],
      reussite: "Zéro, et pas une marche plus bas. Il en faudra deux, de ces compteurs : un pour ce qu'on <em>loue</em>, un pour ce qu'on <em>vend</em>. « Ne les confonds jamais, dit Molleton. Jamais. »",
      trouve: "<code>unsignedInteger</code> : un entier qui n'est jamais négatif. Parfait pour un stock."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque silence a un fournisseur : la neige, la bibliothèque, les chats, qui livrent le mardi. Mais tout en haut, il y a un bocal plus gros que les autres. <em>Grand Silence. Fournisseur :</em> et puis rien.",
      demande: "Quelle ligne accepte une case vide ?",
      montre: ["// database/migrations/2027_07_04_create_silences_table.php", "Schema::create('silences', function (Blueprint $table) {", "    $table->id();", "    $table->string('titre');", "    @", "});"],
      choix: [
        { t: "$table->foreignId('fournisseur_id')->constrained();", non: "Un fournisseur, et tout de suite. Le Grand Silence reste sur le trottoir." },
        { t: "$table->foreignId('fournisseur_id')->constrained()->nullable();", non: "Presque. Mais après <code>constrained()</code>, on ne parle plus à la colonne : on parle à la clé. La colonne n'a rien entendu." },
        { t: "$table->foreignId('fournisseur_id')->nullable()->constrained();", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_create_fournisseurs_table.php", "Schema::create('fournisseurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "@", "// console", "try { DB::table('silences')->insert(['titre' => 'Grand Silence', 'fournisseur_id' => null]); echo 'entre, et rejoint son étagère'; } catch (Exception $e) { echo 'reste dehors'; }"], sortie: "entre, et rejoint son étagère" },
      indices: [
        "« Rien », dans une base, se dit <code>null</code>.",
        "C'est à la <em>colonne</em> qu'il faut le permettre, pas à la clé.",
        "Donc, juste après avoir créé la colonne."
      ],
      reussite: "Le Grand Silence rejoint son étagère. Le bocal est tiède. « Il vient d'où, alors ? » demande Tison. Maître Molleton soulève une trappe. Un vieil escalier s'enfonce entre deux rochers rouges.",
      trouve: "<code>nullable()</code> se place <em>avant</em> <code>constrained()</code> : c'est la colonne qui peut rester vide."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Hier, Tic a construit la table des catégories. Ce matin, d'un seul coup, celle des silences et celle des locations. Puis il a vu une faute, et il a demandé à défaire. Pas tout : <em>le dernier lot</em>.",
      demande: "Laquelle des trois tables tient encore debout ?",
      montre: ["php artisan migrate            # hier : categories", "php artisan migrate            # ce matin : silences, locations", "php artisan migrate:rollback"],
      reponses: ["categories"],
      faux: [
        { t: "silences", non: "Elle est montée ce matin, avec le dernier lot. Elle est redescendue avec lui." },
        { t: "locations", non: "Ce matin aussi. Quand on défait un lot, on défait tout le lot." },
        { t: "aucune", non: "<code>rollback</code> n'est pas si gourmand : un lot, le dernier, et il s'arrête." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel comptoir; cd comptoir; rm database/migrations/*", "plan() { echo \"<?php use Illuminate\\Support\\Facades\\Schema; return new class extends Illuminate\\Database\\Migrations\\Migration { function up() { Schema::create('$1', fn (\\$t) => \\$t->id()); } function down() { Schema::drop('$1'); } };\" > database/migrations/$2_create_$1_table.php; }", "jour=0; plan categories 2027_07_02_000000", "php() { jour=$((jour + 1)); if [ $jour = 2 ]; then plan silences 2027_07_03_000000; plan locations 2027_07_03_000001; fi; command php \"$@\" > /dev/null; }", "@", "for t in categories silences locations; do if command php -r 'exit((new PDO(\"sqlite:database/database.sqlite\"))->query(\"SELECT 1 FROM sqlite_master WHERE name = \\\"$argv[1]\\\"\")->fetch() ? 0 : 1);' $t; then echo $t; fi; done"] },
      indices: [
        "<code>rollback</code> ne défait pas tout. Un seul lot.",
        "Un lot, c'est ce qu'un même <code>migrate</code> a construit ensemble.",
        "Ce matin, il en a construit deux, d'un coup. Et hier ?"
      ],
      reussite: "Les catégories n'ont pas bougé. Tic corrige, et relance. Toi, tu descends. Vingt et une marches, toutes mouillées de silence. Passé la première, tu n'entends même plus tes pas.",
      trouve: "<code>migrate:rollback</code> défait le dernier lot. Tout le lot, et rien que lui."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est le puits. On y descend un bocal ouvert, on le remonte fermé, plein. Depuis trois cents ans, il n'a jamais baissé. Reste à poser les deux compteurs : jamais négatifs, zéro au départ.",
      demande: "Ajoute stock_vente, puis stock_location.",
      montre: ["// database/migrations/2027_07_05_create_silences_table.php", "Schema::create('silences', function (Blueprint $table) {", "    $table->id();", "    $table->string('titre');", "    @", "});"],
      reponses: ["$table->unsignedInteger('stock_vente')->default(0);\n$table->unsignedInteger('stock_location')->default(0);", "$table->unsignedInteger('stock_location')->default(0);\n$table->unsignedInteger('stock_vente')->default(0);"],
      faux: [
        { t: "$table->unsignedInteger('stock')->default(0);", non: "Un seul compteur pour les deux rayons ? C'est comme ça qu'un monsieur est reparti avec un silence <em>à vie</em>." },
        { t: "$table->unsignedInteger('stock_vente');\n$table->unsignedInteger('stock_location');", non: "Et si on ne dit rien, il y en a combien ? La base ne devine pas. Il lui faut une valeur de départ." },
        { t: "$table->integer('stock_vente')->default(0);\n$table->integer('stock_location')->default(0);", non: "On vient d'en parler : ces deux-là sauraient descendre sous zéro." },
        { t: "$table->unsignedInteger('stock_vente', 'stock_location')->default(0);", non: "Deux colonnes, deux lignes. Ici, le deuxième nom serait pris pour autre chose." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "DB::table('silences')->insert(['titre' => 'Neige']); $s = DB::table('silences')->first();", "config(['database.default' => 'mysql']);", "$ordre = DB::pretend(fn () => (require 'database/migrations/2027_07_05_create_silences_table.php')->up())[0]['query'];", "echo \"$s->stock_vente à vendre, $s->stock_location à louer, \", substr_count($ordre, ' int unsigned'), ' compteurs jamais négatifs';"], sortie: "0 à vendre, 0 à louer, 2 compteurs jamais négatifs" },
      indices: [
        "Deux colonnes, une par rayon : deux lignes, presque jumelles.",
        "Un entier sans signe, puis sa valeur de départ.",
        "<code>$table->unsignedInteger('…')->default(…);</code>"
      ],
      reussite: "Entre les deux rayons, Molleton accroche une pancarte : <em>NE PAS CONFONDRE</em>. Puis une deuxième, plus grande. On sent qu'il s'est passé quelque chose."
    }
  ],
  fin: "En remontant, tu vois la ville d'en haut. Sous l'édredon, la colline monte, et descend. Trois mille carrés, un par maison. « Tiens, dit Tison. Il est remonté jusqu'au menton. Qui la borde ? — Oh, personne, dit Molleton. Personne n'oserait. » Tison regarde encore. « Ah. »",
  acquis: "Tu sais traduire un plan en migration, laisser une case vide, et défaire un lot.",
  suite: "« Demain, c'est dimanche, dit Molleton. Il y a concert. » L'Orchestre de Chut n'a pas manqué un dimanche en trois cents ans. Tison se redresse. De la musique, enfin. « Et ils jouent bien ? — Oh, ça, dit Molleton, personne ne sait. »"
};
