/* Leçon 5 — « Compte jusqu'à un milliard », épisode 5 : all, find, firstOrCreate, where et first.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Le 4 porte malheur",
  decor: "compte-geraniums",
  decorFin: "compte-retenue",
  avant: "À 16 h 43, un dragon immense a dit « un milliard ». Reste à savoir qui jouait avec lui.",
  debut: "La page des joueurs est tout en bas du mur, derrière les géraniums de Dame Pouce. « Les géraniums d'abord », dit-elle. Dehors, la moitié du village a déjà bouclé ses valises. Il reste seize jours. Tu t'agenouilles dans la terre, tu souffles sur l'ardoise, et tu fais l'appel.",
  but: "Fais l'appel des joueurs de 1710, et trouve qui compte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Ils sont quelques-uns, pas plus : on peut se permettre de les appeler tous d'un coup. Sur une page de cent mille lignes, on ne ferait jamais cela.",
      demande: "Que mettre dans la boucle, pour les avoir tous ?",
      montre: ["foreach (@ as $j) {", "    echo $j->id . ' ';", "}"],
      choix: [
        { t: "Joueur::first()", non: "Le premier, et lui seul. Les autres attendraient encore." },
        { t: "Joueur::find()", non: "<code>find</code> veut un numéro. Sans numéro, il ne sait pas qui chercher." },
        { t: "Joueur::all()", oui: true }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole', 'compte' => 0], ['id' => 2, 'nom' => 'Fanfare', 'compte' => 0], ['id' => 3, 'nom' => 'Osselet', 'compte' => 0], ['id' => 5, 'nom' => 'Patience', 'compte' => 1]]);", "@"], sortie: "1 2 3 5" },
      indices: [
        "On les veut <em>tous</em>.",
        "« Tous », en anglais.",
        "Trois lettres, et des parenthèses vides."
      ],
      reussite: "Quatre joueurs. « Il en manque un, dis-tu : 1, 2, 3, 5. — Le 4 porte malheur, répond Tison. Tout le monde le saute. » Dame Pouce approuve : sa rue n'a pas de numéro 4.",
      trouve: "<code>Joueur::all()</code> rapporte toutes les lignes : 1, 2, 3 et 5."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu veux en avoir le cœur net. « Numéro 4 ? » Le mur ne crie pas, ne tremble pas, ne s'excuse pas. C'est le piège, avec <code>find</code> : il peut revenir sans personne, et ne rien dire.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// joueurs : 1, 2, 3 et 5", "$j = Joueur::find(4);", "echo $j === null ? 'Personne.' : 'Présent !';"],
      reponses: ["Personne."],
      faux: [
        { t: "Présent !", non: "Relis la liste : 1, 2, 3 et 5." },
        { t: "null", non: "<code>$j</code> vaut bien <code>null</code>. Mais regarde ce qu'on affiche dans ce cas-là." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole', 'compte' => 0], ['id' => 2, 'nom' => 'Fanfare', 'compte' => 0], ['id' => 3, 'nom' => 'Osselet', 'compte' => 0], ['id' => 5, 'nom' => 'Patience', 'compte' => 1]]);", "@"] },
      indices: [
        "Y a-t-il une ligne 4, au mur ?",
        "Quand il ne trouve rien, <code>find</code> rend <code>null</code>.",
        "<code>condition ? si vrai : si faux</code>"
      ],
      reussite: "Personne. « Tu vois », dit Tison. Il a l'air soulagé. Toi, tu remarques que l'ardoise, entre le 3 et le 5, est un peu plus noire qu'ailleurs. De la suie, sans doute.",
      trouve: "<code>find</code> rend <code>null</code> quand il n'y a personne. <code>findOrFail</code>, lui, le crie."
    },
    {
      type: "toucher", code: true,
      recit: "Dehors, la file s'allonge pour la dernière charrette. Dame Pouce a si peur qu'on l'oublie qu'elle s'est inscrite neuf fois. « Dix », corrige-t-elle en passant.",
      demande: "Quel appel n'inscrit quelqu'un que s'il n'y est pas déjà ?",
      montre: ["// places : Dame Pouce y est déjà, une fois.", "foreach (['Dame Pouce', 'Marelle'] as $nom) {", "    @;", "}", "echo Place::count();"],
      choix: [
        { t: "Place::create(['nom' => $nom])", non: "Et une deuxième Dame Pouce. C'est comme ça qu'on arrive à dix." },
        { t: "Place::firstOrCreate(['nom' => $nom])", oui: true },
        { t: "Place::firstWhere('nom', $nom)", non: "Il cherche, et c'est tout. Marelle resterait au bord de la route." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('places', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Place.php", "protected $fillable = ['nom'];", "// console", "DB::table('places')->insert(['nom' => 'Dame Pouce']);", "@"], sortie: "2" },
      indices: [
        "Il faut deux gestes en un : chercher, puis, peut-être, créer.",
        "« Le premier, ou bien crée-le », en anglais.",
        "<code>firstOr…</code>"
      ],
      reussite: "Une place chacune. Dame Pouce regarde la charrette avec regret, comme si elle venait de perdre neuf amies.",
      trouve: "<code>firstOrCreate</code> cherche d'abord, et ne crée que s'il ne trouve pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quatre joueurs, et une colonne <code>compte</code>. Pour trois d'entre eux, elle vaut <code>false</code>. Derrière le mur, la voix énumère ses nombres, sans se presser. Le quatrième, c'est elle.",
      demande: "Range dans <code>$elle</code> le premier <code>Joueur</code> dont <code>compte</code> vaut <code>true</code>.",
      montre: ["$elle = @;", "echo $elle->nom;"],
      reponses: ["Joueur::where('compte', true)->first()", "Joueur::firstWhere('compte', true)", "Joueur::where('compte', '=', true)->first()", "Joueur::where('compte', 1)->first()", "Joueur::firstWhere('compte', 1)", "Joueur::where('compte', true)->firstOrFail()"],
      faux: [
        { t: "Joueur::where('compte', true)->get()", non: "<code>get</code> rend une liste. Même d'une seule personne, une liste n'a pas de <code>nom</code>." },
        { t: "Joueur::first()", non: "La toute première ligne. Celle-là ne compte pas." },
        { t: "Joueur::find(true)", non: "<code>find</code> ne connaît que les numéros." },
        { t: "Joueur::where('compte', true)", non: "La question est prête, mais elle n'est pas partie." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole', 'compte' => 0], ['id' => 2, 'nom' => 'Fanfare', 'compte' => 0], ['id' => 3, 'nom' => 'Osselet', 'compte' => 0], ['id' => 5, 'nom' => 'Patience', 'compte' => 1]]);", "@"], sortie: "Patience" },
      indices: [
        "On filtre d'abord, on prend le premier ensuite.",
        "<code>Joueur::where('…', …)</code>, puis une flèche.",
        "« Premier », en anglais, avec des parenthèses vides."
      ],
      reussite: "<em>Patience.</em> Maître Retenue, le scribe, lâche sa plume. Il recopie les nombres depuis quarante ans, son père avant lui. En haut de chaque registre, il y a écrit « patience ». Ils croyaient que c'était un conseil."
    }
  ],
  fin: "Elle s'appelle Patience. Ce n'est pas un monstre. C'est une joueuse. Elle est là depuis le premier jour, les yeux fermés, parce que c'est la règle : <em>qui compte ne regarde pas.</em> « Et les trois autres ? demande Marelle. Cabriole, Fanfare, Osselet ? — Eux, dis-tu, ils se cachent. »",
  acquis: "Tu sais créer une ligne, les lire toutes, ou trouver celle que tu cherches.",
  suite: "Trois dragons, cachés quelque part, sans bouger, depuis trois cent dix-sept ans, pour ne pas perdre. « Les pauvres ! dit Marelle. Il faut leur dire qu'ils ont gagné ! » Tout le village se met à chercher sous les lits. Tout le village, sauf Tison."
};
