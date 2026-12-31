/* Leçon 9 — « Compte jusqu'à un milliard », épisode 9 : hasMany, la propriété et la méthode, create par la relation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Je ne m'en souviens pas",
  decor: "compte-kiosque",
  decorFin: "compte-carnets",
  avant: "Cabriole est cachée au fond du puits. C'était « pour rire », dit-elle. Au suivant.",
  debut: "Fanfare habite un kiosque à musique. Il a soixante médailles, une voix de trombone, et pas un souvenir. « 1710 ? Connais pas. Patience ? Jamais vue. » Mais derrière lui, sur une étagère qui plie, il y a ses carnets. Un par an. Trois cent dix-sept. Tous à son nom.",
  but: "Fais parler les carnets, puisque leur maître a tout oublié.",
  etapes: [
    {
      type: "toucher",
      recit: "Un carnet appartient à Fanfare. Fanfare, lui, <em>a plusieurs</em> carnets. C'est le même lien, vu de l'autre bout. « Et où est-ce écrit, que c'est à moi ? » demande-t-il, soudain méfiant.",
      demande: "Quelle colonne Eloquent va-t-il lire ?",
      montre: ["// app/Models/Joueur.php", "public function carnets()", "{", "    return $this->hasMany(Carnet::class);", "}"],
      choix: [
        { t: "joueurs.carnet_id", non: "Une seule case, pour trois cent dix-sept carnets ? La clé reste chez l'enfant." },
        { t: "carnets.joueur_id", oui: true },
        { t: "joueurs.carnets", non: "<code>hasMany</code> ne crée aucune colonne. Il décrit un lien qui existe déjà." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('carnets', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id')->constrained('joueurs'); $table->integer('annee'); $table->string('mot'); $table->timestamps(); });", "// app/Models/Carnet.php", "protected $fillable = ['annee', 'mot'];", "// app/Models/Joueur.php", "@", "// console", "DB::table('joueurs')->insert(['id' => 2, 'nom' => 'Fanfare']);", "preg_match('~where (\\S+) = 2~', str_replace('\"', '', Joueur::find(2)->carnets()->toRawSql()), $m);", "echo $m[1];"], sortie: "carnets.joueur_id" },
      indices: [
        "Qui porte la clé étrangère ? L'enfant, toujours.",
        "Ici, l'enfant, c'est le carnet.",
        "Le nom du parent, en minuscules, et <code>_id</code>."
      ],
      reussite: "C'est écrit au bas de chaque carnet, en tout petit. À lui. À lui. À lui. « On m'aura imité », dit Fanfare. Une médaille tombe.",
      trouve: "<code>hasMany</code> se déclare chez le parent. La clé étrangère, elle, reste chez l'enfant : <code>carnets.joueur_id</code>."
    },
    {
      type: "toucher", code: true,
      recit: "On ne veut que 1710. Si on sort les trois cent dix-sept carnets pour n'en garder qu'un, l'étagère s'effondre. Et Fanfare avec.",
      demande: "Quelle écriture fait trier <em>la base</em>, avant de rien sortir ?",
      montre: ["$lus = @;"],
      choix: [
        { t: "$fanfare->carnets->where('annee', 1710)", non: "Sans parenthèses, la question est déjà partie : tout est par terre, et c'est PHP qui trie." },
        { t: "$fanfare->carnets()->where('annee', 1710)", non: "Avec des parenthèses, on prépare. Mais rien n'est encore parti." },
        { t: "$fanfare->carnets()->where('annee', 1710)->get()", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('carnets', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id')->constrained('joueurs'); $table->integer('annee'); $table->string('mot'); $table->timestamps(); });", "// app/Models/Carnet.php", "protected $fillable = ['annee', 'mot'];", "// app/Models/Joueur.php", "public function carnets() { return $this->hasMany(Carnet::class); }", "// console", "DB::table('joueurs')->insert(['id' => 2, 'nom' => 'Fanfare']);", "foreach (range(1710, 2026) as $a) DB::table('carnets')->insert(['joueur_id' => 2, 'annee' => $a, 'mot' => '']);", "$sortis = 0; Carnet::retrieved(function () use (&$sortis) { $sortis++; });", "$fanfare = Joueur::find(2);", "@", "echo count($lus), ' gardé, ', $sortis, ' sorti';"], sortie: "1 gardé, 1 sorti" },
      indices: [
        "Avec, ou sans parenthèses ? Ce n'est pas la même chose.",
        "<code>carnets()</code> laisse la question ouverte : on peut encore la préciser.",
        "Et quand elle est prête, on l'envoie."
      ],
      reussite: "Un seul carnet glisse dans ta main. <em>1er août 1710. Très bon gâteau. Un peu mal au ventre.</em> « Ah ! dit Fanfare. Le ventre, je m'en souviens. »",
      trouve: "<code>->carnets</code> rend tout, tout de suite. <code>->carnets()</code> attend qu'on précise, puis <code>get()</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu en ouvres un autre. Puis un autre. Fanfare regarde ailleurs. Il joue deux notes, fausses. À la date du 1er août, chaque année, il y a un seul mot.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// carnets", "//  joueur_id  annee  mot", "//  2          1711   Patience", "//  1          1711   Patience", "//  2          1712   Patience", "//  2          1713   Patience", "", "$f = Joueur::find(2);    // Fanfare", "echo $f->carnets()->where('mot', 'Patience')->count();"],
      reponses: ["3"],
      faux: [
        { t: "4", non: "L'un des quatre n'est pas à lui. Regarde les <code>joueur_id</code>." },
        { t: "1", non: "Il l'a écrit plus d'une fois." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('carnets', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id')->constrained('joueurs'); $table->integer('annee'); $table->string('mot'); $table->timestamps(); });", "// app/Models/Carnet.php", "protected $fillable = ['annee', 'mot'];", "// app/Models/Joueur.php", "public function carnets() { return $this->hasMany(Carnet::class); }", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole'], ['id' => 2, 'nom' => 'Fanfare']]);", "foreach ([[2, 1711], [1, 1711], [2, 1712], [2, 1713]] as [$j, $a]) DB::table('carnets')->insert(['joueur_id' => $j, 'annee' => $a, 'mot' => 'Patience']);", "@"] },
      indices: [
        "<code>$f->carnets()</code> ne regarde que les siens.",
        "Combien de lignes portent le <code>joueur_id</code> 2 ?",
        "Et toutes celles-là disent « Patience »."
      ],
      reussite: "Trois sur trois. Et 1714. Et 1715. Et tous les autres, jusqu'à l'été dernier. Pour quelqu'un qu'il n'a « jamais vu », c'est beaucoup. « Une coïncidence », dit le trombone, très bas.",
      trouve: "<code>->carnets()->count()</code> fait compter la base, sans sortir un seul carnet."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il prend une page blanche. Sa patte tremble : les médailles tintent. « Celui de cette année, dit-il. Je crois que je voudrais écrire autre chose. » Il attend. Il ne sait pas comment on commence.",
      demande: "Crée, par la relation de <code>$fanfare</code>, un carnet : <code>annee</code> 2027, <code>mot</code> « Pardon ».",
      reponses: ["$fanfare->carnets()->create(['annee' => 2027, 'mot' => 'Pardon']);", "$fanfare->carnets()->create(['mot' => 'Pardon', 'annee' => 2027]);"],
      faux: [
        { t: "Carnet::create(['annee' => 2027, 'mot' => 'Pardon']);", non: "À qui est ce carnet ? Il n'y a pas de nom au bout. La base le refuse." },
        { t: "$fanfare->carnets->create(['annee' => 2027, 'mot' => 'Pardon']);", non: "Sans parenthèses, tu tiens une pile de carnets. Une pile ne sait pas écrire." },
        { t: "$fanfare->carnets()->save(['annee' => 2027, 'mot' => 'Pardon']);", non: "<code>save</code> attend un carnet déjà fabriqué. Toi, tu donnes ses cases." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('carnets', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id')->constrained('joueurs'); $table->integer('annee'); $table->string('mot'); $table->timestamps(); });", "// app/Models/Carnet.php", "protected $fillable = ['annee', 'mot'];", "// app/Models/Joueur.php", "public function carnets() { return $this->hasMany(Carnet::class); }", "// console", "DB::table('joueurs')->insert(['id' => 2, 'nom' => 'Fanfare']);", "$fanfare = Joueur::find(2);", "@", "$c = Carnet::first(); echo $c->joueur_id, ', ', $c->annee, ', ', $c->mot;"], sortie: "2, 2027, Pardon" },
      indices: [
        "Passe par la relation : elle mettra le <code>joueur_id</code> toute seule.",
        "Avec des parenthèses : <code>$fanfare->carnets()</code>",
        "<code>->create([…]);</code>, et un tableau avec les deux cases."
      ],
      reussite: "Son numéro se pose tout seul au bout de la ligne. C'est bien <em>son</em> carnet. Il souffle sur l'encre. « Ça alors, dit-il. J'ai moins mal au ventre. »"
    }
  ],
  fin: "« Je m'en souvenais, dit-il enfin. Un jour par an. — Qui lui a dit un milliard ? — Pas moi. Moi, j'ai ri. » Il passe la patte sur ses médailles. « J'ai une voix qui porte. On était déjà loin. Elle a dû m'entendre rire longtemps. »",
  acquis: "Tu sais descendre d'un parent à ses enfants, les filtrer, et en créer un par la relation.",
  suite: "Il viendra se cacher. Derrière son trombone, dit-il. « Et demandez à Osselet. Il n'a jamais rien oublié, lui, le pauvre. C'était le plus petit. Il marchait derrière. » Fanfare hésite. « C'est le seul de nous qui s'est retourné. »"
};
