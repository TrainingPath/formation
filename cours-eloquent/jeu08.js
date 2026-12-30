/* Leçon 8 — « Compte jusqu'à un milliard », épisode 8 : belongsTo, associate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "C'était pour rire",
  decor: "compte-foire",
  decorFin: "compte-puits",
  avant: "Dans treize jours, Patience ouvrira les yeux. Il faut que quelqu'un se cache. À commencer par ceux qui sont partis.",
  debut: "L'ancien champ de foire est dur comme du pain d'épice. Trois cent dix-sept ans qu'il a séché. Dedans, des empreintes. « On dirait des gens pressés, dit Marelle. — Et contents », dit Tison. Il n'a pas l'air content, lui. Au bout de chaque trace, un petit numéro : <code>joueur_id</code>.",
  but: "Remonte des traces jusqu'au premier des trois dragons.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une trace <em>appartient</em> à quelqu'un : c'est elle qui porte le numéro. Eloquent peut le suivre, et te rendre le dragon entier. À une condition : que la méthode porte le bon nom.",
      demande: "Quel nom, pour qu'il trouve tout seul la colonne <code>joueur_id</code> ?",
      montre: ["// app/Models/Trace.php", "public function @()", "{", "    return $this->belongsTo(Joueur::class);", "}"],
      choix: [
        { t: "joueurs", non: "Il chercherait <code>joueurs_id</code>. Une trace n'a qu'un propriétaire." },
        { t: "joueur", oui: true },
        { t: "proprietaire", non: "Joli. Mais il chercherait <code>proprietaire_id</code>, et ne trouverait rien." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('traces', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id')->constrained('joueurs'); $table->timestamps(); });", "// app/Models/Joueur.php", "class Joueur extends Model { }", "// app/Models/Trace.php", "@", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole'], ['nom' => 'Fanfare'], ['nom' => 'Osselet']]); DB::table('traces')->insert([['joueur_id' => 2], ['joueur_id' => 1], ['joueur_id' => 3]]);", "$nom = collect((new ReflectionClass(Trace::class))->getMethods())->firstWhere('class', Trace::class)->name;", "echo Trace::find(1)->$nom?->nom ?? 'à personne';"], sortie: "Fanfare" },
      indices: [
        "Il prend le nom de la méthode, et y ajoute <code>_id</code>.",
        "La colonne s'appelle <code>joueur_id</code>. Retire les trois derniers signes.",
        "Au singulier, comme la colonne."
      ],
      reussite: "Le nom de la méthode, un tiret bas, <code>id</code> : il n'a pas cherché plus loin. Les traces s'allument l'une après l'autre, comme des fenêtres.",
      trouve: "<code>joueur()</code> et <code>belongsTo</code> : Eloquent suit la colonne <code>joueur_id</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La première file droit au buffet. La deuxième saute par-dessus les bancs, deux par deux. La troisième traîne derrière, et se retourne souvent. Tu choisis celle qui saute.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// traces", "//  id  joueur_id", "//  1   2", "//  2   1", "//  3   3", "// joueurs", "//  1 Cabriole, 2 Fanfare,", "//  3 Osselet", "", "$t = Trace::find(2);", "echo $t->joueur->nom;"],
      reponses: ["Cabriole"],
      faux: [
        { t: "Fanfare", non: "Tu as pris le numéro de la trace. Regarde plutôt son <code>joueur_id</code>." },
        { t: "1", non: "C'est son numéro. Mais <code>->joueur</code> rend le dragon entier, et on lui demande son nom." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('traces', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id')->constrained('joueurs'); $table->timestamps(); });", "// app/Models/Joueur.php", "class Joueur extends Model { }", "// app/Models/Trace.php", "public function joueur() { return $this->belongsTo(Joueur::class); }", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole'], ['nom' => 'Fanfare'], ['nom' => 'Osselet']]); DB::table('traces')->insert([['joueur_id' => 2], ['joueur_id' => 1], ['joueur_id' => 3]]);", "@"] },
      indices: [
        "Trouve la trace dont l'<code>id</code> vaut 2.",
        "Quel numéro de joueur porte-t-elle ?",
        "Le joueur 1. Comment s'appelle-t-il ?"
      ],
      reussite: "Cabriole ! Trois cent trente ans, une canne, et elle court encore plus vite que toi. Tu la rattrapes au troisième village. « Patience ? Quelle Patience ? Ah… <em>elle.</em> C'était pour rire ! » Elle ne rit pas.",
      trouve: "<code>$t->joueur</code> remonte de la trace jusqu'au dragon, sans écrire de <code>JOIN</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Toi, dit-elle à Tison, ta tête me dit quelque chose. — J'ai une tête très courante. » Tu lui racontes tout. Elle écoute, debout sur une patte. Puis elle accepte de se cacher. Le puits lui plaît.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["$c = Joueur::find(1);    // Cabriole, sans cachette", "$c->cachette()->associate($puits);", "", "$vue = Joueur::find(1);  // on relit le mur", "echo $vue->cachette === null ? 'Trouvée !' : 'Où est-elle ?';"],
      reponses: ["Trouvée !"],
      faux: [
        { t: "Où est-elle ?", non: "Le lien est noué dans ta main. Mais le mur, lui, n'a rien reçu." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('cachette_id')->nullable()->constrained('cachettes'); $table->timestamps(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Joueur.php", "public function cachette() { return $this->belongsTo(Cachette::class); }", "// console", "DB::table('cachettes')->insert(['nom' => 'le puits']); DB::table('joueurs')->insert(['nom' => 'Cabriole']); $puits = Cachette::find(1);", "@"] },
      indices: [
        "<code>associate</code> pose le lien. Mais où ?",
        "Y a-t-il un <code>save()</code> quelque part ?",
        "Le mur ne sait rien : il ne voit aucune cachette."
      ],
      reussite: "« On me voit encore », constate Cabriole, la tête dans le puits et le derrière dehors. « Tu n'as pas touché la Base », dit Marelle. Cabriole se fige. Elle avait oublié cette phrase.",
      trouve: "<code>associate</code> pose le lien en mémoire. Rien n'est en base avant <code>save()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Toujours les mêmes règles, alors. » Elle a posé sa canne. Elle a dans l'œil quelque chose qui n'avait pas servi depuis longtemps. « Vas-y, dit-elle. Cette fois, je me cache pour de bon. »",
      demande: "Par la relation, associe <code>$c</code> à la cachette <code>$puits</code>. Puis enregistre.",
      montre: ["$c = Joueur::find(1);", "@"],
      reponses: ["$c->cachette()->associate($puits);\n$c->save();", "$c->cachette()->associate($puits)->save();"],
      faux: [
        { t: "$c->cachette()->associate($puits);", non: "Encore le derrière dehors. Il manque le dernier geste." },
        { t: "$c->cachette->associate($puits);\n$c->save();", non: "Sans parenthèses, tu demandes la cachette elle-même, et il n'y en a pas encore. Il te faut la <em>relation</em>." },
        { t: "$c->cachette = $puits;\n$c->save();", non: "<code>cachette</code> n'est pas une colonne : c'est un lien. Il faut le nouer." },
        { t: "$c->cachette()->associate($puits);\n$puits->save();", non: "Qui vient de changer ? Pas le puits. C'est Cabriole qui porte le numéro." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('cachette_id')->nullable()->constrained('cachettes'); $table->timestamps(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Joueur.php", "public function cachette() { return $this->belongsTo(Cachette::class); }", "// console", "DB::table('cachettes')->insert(['nom' => 'le puits']); DB::table('joueurs')->insert(['nom' => 'Cabriole']); $puits = Cachette::find(1);", "@", "echo Joueur::find(1)->cachette?->nom ?? 'nulle part';"], sortie: "le puits" },
      indices: [
        "Deux gestes : nouer le lien, puis courir au mur.",
        "La relation s'écrit avec des parenthèses : <code>$c->cachette()</code>",
        "<code>->asso…($puits);</code> sur une ligne, et l'enregistrement de <code>$c</code> sur la suivante."
      ],
      reussite: "<em>Toc.</em> Elle a touché le mur, du bout de sa canne, si vite que tu n'as rien vu. Et quand tu te retournes vers le puits, il n'y a plus personne. Un puits. Tout bête."
    }
  ],
  fin: "« Qui lui a dit un milliard ? demandes-tu au puits. — Pas moi ! » C'est parti un peu vite. « Elle a dit oui tout de suite, tu sais. Elle avait l'air si contente. On était déjà loin quand je me suis demandé si elle riait, elle aussi. » Le puits renifle.",
  acquis: "Tu sais remonter d'une ligne à celle dont elle dépend, et changer ce lien.",
  suite: "Au suivant : Fanfare. « Lui, il ne vous dira rien, prévient le puits. Il a une mémoire épouvantable. Il oublie tout ce qui le dérange. » Tison demande si quelqu'un d'autre a mal au ventre."
};
