/* Leçon 17 — « Compte jusqu'à un milliard », épisode 17 : DB::transaction, lockForUpdate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Une moitié de pardon",
  decor: "compte-silence",
  decorFin: "compte-pardon",
  avant: "À 17 heures pile, le premier jour, Patience s'est mise à compter dix fois plus lentement. Personne ne sait pourquoi.",
  debut: "Trois heures du matin. Le village entier se réveille, d'un coup. Il ne s'est rien passé. C'est exactement cela, le problème. Il ne se passe <em>rien</em>. Dix secondes. Vingt. Trente. Pour la première fois depuis trois cent dix-sept ans, derrière le mur, personne ne compte.",
  but: "Comprends ce qui a arrêté Patience.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu cours. Elle a la bouche ouverte, sur un nombre qui ne vient pas. Devant son nez, sur l'ardoise, quelqu'un a commencé à écrire. Et s'est sauvé au milieu.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["try {", "    Mot::create(['texte' => 'Pardon.']);", "    throw new Exception('Il se sauve !');", "    Mot::create(['texte' => 'Signé : moi.']);", "} catch (Exception $e) {", "}", "echo Mot::count();"],
      reponses: ["1"],
      faux: [
        { t: "2", non: "Il n'est jamais arrivé à la seconde ligne." },
        { t: "0", non: "Rien n'a effacé la première. Elle est sur le mur." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('mots', function (Blueprint $table) { $table->id(); $table->string('texte'); $table->timestamps(); });", "// app/Models/Mot.php", "protected $fillable = ['texte'];", "// console", "@"] },
      indices: [
        "Suis le programme, ligne par ligne, jusqu'à ce qu'il tombe.",
        "Après <code>throw</code>, on saute tout droit au <code>catch</code>.",
        "Le premier mot était déjà écrit. Le second, non."
      ],
      reussite: "« <em>Pardon.</em> » Et puis c'est tout. Pas de nom. Pas de raison. Patience l'a senti, du front. Elle attend la suite. On ne peut pas compter et attendre en même temps.",
      trouve: "Deux écritures, une panne au milieu : la première reste, toute seule."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Une moitié de pardon, c'est pire que rien, dit Marelle. On se demande toute la nuit pourquoi. » Il fallait que les deux phrases partent ensemble. Ou aucune.",
      demande: "Et là, qu'est-ce qui s'affiche ?",
      montre: ["try {", "    DB::transaction(function () {", "        Mot::create(['texte' => 'Pardon.']);", "        throw new Exception('Il se sauve !');", "        Mot::create(['texte' => 'Signé : moi.']);", "    });", "} catch (Exception $e) {", "}", "echo Mot::count();"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "L'erreur est sortie du bloc. Alors tout ce qu'il contenait est défait, même ce qui était écrit." },
        { t: "2", non: "Il s'est sauvé avant la seconde ligne, encore une fois." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('mots', function (Blueprint $table) { $table->id(); $table->string('texte'); $table->timestamps(); });", "// app/Models/Mot.php", "protected $fillable = ['texte'];", "// console", "@"] },
      indices: [
        "Une transaction : tout, ou rien.",
        "L'exception sort de la fonction. Que fait alors la base ?",
        "Elle revient en arrière : <code>ROLLBACK</code>."
      ],
      reussite: "Le mur est propre, comme si personne n'était venu. La grande paupière frémit. « …six cent quarante, quarante et un, quarante-deux, quarante-trois ! » dit Patience, d'une traite, pour rattraper son retard.",
      trouve: "<code>DB::transaction</code> : si une erreur sort du bloc, tout ce qu'il a écrit est annulé."
    },
    {
      type: "toucher", code: true,
      recit: "Au matin, une dispute. Il reste une place dans la grange. Cabriole, qui en a assez du puits, et Fanfare ont regardé au même instant. Et tous les deux ont lu : <em>1 place</em>.",
      demande: "Comment lire cette place sans que l'autre la lise aussi ?",
      montre: ["DB::transaction(function () {", "    $grange = Cachette::where('id', 2)->@->first();", "    // … et la suite", "});"],
      choix: [
        { t: "withTrashed()", non: "Ça montre les cachettes supprimées. Ça ne ferme aucune porte." },
        { t: "lockForUpdate()", oui: true },
        { t: "latest()", non: "La plus récente. Et toujours deux dragons pour une place." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->integer('places'); $table->timestamps(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// console", "DB::connection()->setQueryGrammar(new Illuminate\\Database\\Query\\Grammars\\MySqlGrammar(DB::connection()));", "$o = DB::pretend(function () {", "@", "});", "echo str_contains($o[0]['query'], 'for update') ? 'Occupé !' : 'La porte bâille.';"], sortie: "Occupé !" },
      indices: [
        "Il faut poser un verrou sur la ligne, le temps de la transaction.",
        "« Verrouiller », en anglais : <em>lock</em>.",
        "En SQL, on écrirait <code>SELECT … FOR UPDATE</code>."
      ],
      reussite: "« Occupé ! » crie Cabriole en claquant la porte de la grange. Fanfare attend, relit : <em>0 place</em>. Il s'en va bouder derrière son trombone. Il en dépasse des deux côtés.",
      trouve: "<code>lockForUpdate()</code> réserve la ligne jusqu'à la fin de la transaction."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Deux gestes, toujours ensemble : inscrire qui entre, et retirer une place. S'il en manque un, il y a un fantôme dans la grange. « C'est comme le pardon », dit Marelle. Tison s'en va.",
      demande: "Écris la première ligne : ces deux écritures, ou aucune. Elles ont besoin de <code>$grange</code>.",
      montre: ["@", "    Entree::create(['nom' => 'Cabriole']);", "    $grange->decrement('places');", "});"],
      reponses: ["DB::transaction(function () use ($grange) {"],
      faux: [
        { t: "DB::transaction(function () {", non: "Dans la fonction, <code>$grange</code> n'existe pas. Il faut la faire entrer, avec <code>use</code>." },
        { t: "DB::transaction(function ($grange) {", non: "Entre ces parenthèses-là, c'est Laravel qui donne quelque chose, et ce n'est pas la grange. Une variable du dehors entre avec <code>use</code>." },
        { t: "DB::beginTransaction(function () use ($grange) {", non: "Celui-là ouvre une transaction, et ne joue pas ta fonction. Personne n'est entré." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->integer('places'); $table->timestamps(); });", "Schema::create('entrees', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Entree.php", "protected $fillable = ['nom'];", "// console", "DB::table('cachettes')->insert(['places' => 1]); $grange = Cachette::find(1);", "@", "echo Entree::count(), ' entrée, ', Cachette::find(1)->places, ' place';"], sortie: "1 entrée, 0 place" },
      indices: [
        "Tout, ou rien : c'est le mot de l'étape 2.",
        "<code>DB::transaction(function () …</code>",
        "Entre la parenthèse et l'accolade : <code>use ($grange)</code>"
      ],
      reussite: "Une entrée, zéro place : les deux d'un coup. Tu veux le montrer à Tison. Il est resté devant le mur. Il gratte l'ardoise, tout doucement, là où il y avait un mot."
    }
  ],
  fin: "Car il reste une marque. À côté de l'endroit où le mot était écrit, une patte s'est appuyée, longtemps. L'ardoise est roussie. Tu approches ta lanterne. Tu t'attends à une empreinte grande comme une table. Elle est plus petite que ton pouce.",
  acquis: "Tu sais grouper des écritures : toutes, ou aucune.",
  suite: "Une patte minuscule. Tout le monde se tourne vers Osselet, le plus petit des trois. « Moi ? dit le foin. Je n'ai jamais craché une étincelle de ma vie ! » Il dit vrai : il tousse, et il ne sort que de la poussière. Mais alors, qui ?"
};
