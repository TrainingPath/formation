/* Leçon 11 — « Cap sur nulle part », épisode 11 : belongsTo, hasMany, le problème N+1, with().
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Au bout de la ligne",
  decor: "cap-fil",
  decorFin: "cap-sans-nom",
  avant: "Cent seize passagers, « arrivés nulle part ». Et c'est écrit de ta main.",
  debut: "Au bout de chaque ligne, un numéro : <code>capitaine_id</code>. Une clé étrangère. « Il ne faut pas tirer là-dessus », dit <em>L'Éloquente</em>. Le bois ne craque pas. Elle a peur, pour de vrai. « Je t'en prie. » Tu regardes Bigorneau, qui dort dans ton chapeau. Et tu tires.",
  but: "Trouve qui a emmené les cent seize.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un passager n'a qu'un capitaine. Un capitaine a beaucoup de passagers. C'est le même fil, vu de ses deux bouts. On commence par le bout du passager.",
      demande: "Quel mot complète ce bout-ci ?",
      montre: ["// app/Models/Passager.php", "class Passager extends Model", "{", "    public function capitaine()", "    {", "        return $this->@(Capitaine::class);", "    }", "}"],
      choix: [
        { t: "hasMany", non: "« A plusieurs capitaines » ? Ce serait une mutinerie. Et chacun voudrait la barre." },
        { t: "belongsTo", oui: true },
        { t: "belongsToMany", non: "Il faudrait un carnet de plus, entre les deux. Ici, un simple numéro suffit." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('capitaines', function (Blueprint $table) { $table->id(); $table->string('pseudo'); $table->timestamps(); });", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('capitaine_id')->constrained(); $table->timestamps(); });", "// app/Models/Capitaine.php", "class Capitaine extends Model { }", "@", "// console", "DB::table('capitaines')->insert(['pseudo' => '???']); DB::table('passagers')->insert(['nom' => 'la géante', 'capitaine_id' => 1]);", "echo Passager::find(1)->capitaine instanceof Capitaine ? 'le fil tient' : 'le fil casse';"], sortie: "le fil tient" },
      indices: [
        "Le numéro est écrit sur la ligne du passager. C'est donc lui qui…",
        "« Appartient à », en anglais.",
        "<code>belongs…</code>, au singulier."
      ],
      reussite: "Le fil se tend. Il est solide. Il traverse la cale, il passe sous la porte, il monte l'escalier. Il va vers l'avant. Vers les cabines.",
      trouve: "Celui qui porte la clé étrangère <code>belongsTo</code> l'autre. L'autre <code>hasMany</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On remonte le fil, puis on le redescend : du fantôme à son capitaine, du capitaine à tous ses passagers. Pas une seule ligne de SQL. Le poulpe a lâché la barre pour regarder.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// passagers :   nom           capitaine_id", "//               la géante     1", "//               le fantôme    1", "//               le facteur    2", "$capitaine = Passager::where('nom', 'le fantôme')->first()->capitaine;", "echo $capitaine->passagers->count();"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "Le fantôme n'était pas seul, avec ce capitaine-là." },
        { t: "3", non: "Le facteur, lui, voyage avec quelqu'un d'autre." },
        { t: "le fantôme", non: "On est parti de lui, mais à la fin, on compte." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('capitaines', function (Blueprint $table) { $table->id(); $table->string('pseudo'); $table->timestamps(); });", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('capitaine_id')->constrained(); $table->timestamps(); });", "// app/Models/Capitaine.php", "public function passagers() { return $this->hasMany(Passager::class); }", "// app/Models/Passager.php", "public function capitaine() { return $this->belongsTo(Capitaine::class); }", "// console", "DB::table('capitaines')->insert([['pseudo' => 'A'], ['pseudo' => 'B']]); DB::table('passagers')->insert([['nom' => 'la géante', 'capitaine_id' => 1], ['nom' => 'le fantôme', 'capitaine_id' => 1], ['nom' => 'le facteur', 'capitaine_id' => 2]]);", "@"] },
      indices: [
        "Quel numéro de capitaine porte le fantôme ?",
        "Combien de lignes portent ce même numéro ?",
        "La géante, et lui."
      ],
      reussite: "Deux, sur ce petit bout de page. Toute la page dit la même chose. Tu en tournes une. Une autre. Partout le même numéro : 1. Un seul capitaine, pour cent seize personnes.",
      trouve: "<code>$p->capitaine</code> remonte, <code>$c->passagers</code> redescend. Sans parenthèses, on reçoit le résultat."
    },
    {
      type: "ecrire",
      recit: "Tu veux lire le nom du capitaine de <em>chacun</em>. <em>L'Éloquente</em> plonge dans la cale, remonte, replonge, remonte… Elle ruisselle. « À chaque tour de boucle, je redescends ! »",
      demande: "Il y a 116 passagers. Combien de requêtes, en tout ?",
      montre: ["foreach (Passager::all() as $p) {", "    echo $p->capitaine->pseudo;", "}"],
      reponses: ["117"],
      faux: [
        { t: "116", non: "Et la toute première, celle qui a rapporté la liste ?" },
        { t: "1", non: "Une pour la liste. Mais le capitaine n'était pas dans la liste : elle redescend le chercher à chaque tour." },
        { t: "2", non: "Ce serait beau. Il faudrait lui avoir dit d'avance qu'on voudrait aussi les capitaines." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('capitaines', function (Blueprint $table) { $table->id(); $table->string('pseudo'); $table->timestamps(); });", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('capitaine_id')->constrained(); $table->timestamps(); });", "// app/Models/Capitaine.php", "class Capitaine extends Model { }", "// app/Models/Passager.php", "public function capitaine() { return $this->belongsTo(Capitaine::class); }", "// console", "DB::table('capitaines')->insert(['pseudo' => '???']); foreach (range(1, 116) as $i) DB::table('passagers')->insert(['nom' => \"n° $i\", 'capitaine_id' => 1]);", "ob_start(); $o = ordres(function () {", "@", "}); ob_end_clean(); echo count($o);"], sortie: "117" },
      indices: [
        "Une première requête rapporte tous les passagers.",
        "Ensuite, à chaque tour, une requête de plus.",
        "Une, plus cent seize."
      ],
      reussite: "Une, puis cent seize. Elle éternue des copeaux. « On appelle cela le problème N + 1. Moi, j'appelle cela un rhume. » Il doit y avoir moyen de descendre une seule fois, avec un grand panier.",
      trouve: "Une requête pour la liste, plus une par ligne : c'est le N+1. Il se cache dans les boucles."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Avec un panier, dit-elle. Dis-moi <em>avant</em> de descendre que tu voudras aussi les capitaines. » Tout le monde s'est approché. Rabot tient la lanterne. Elle tremble.",
      demande: "Complète : ramène tous les passagers, avec leur <code>capitaine</code> chargé d'avance.",
      montre: ["foreach (@ as $p) {", "    echo $p->capitaine->pseudo;", "}"],
      reponses: ["Passager::with('capitaine')->get()"],
      faux: [
        { t: "Passager::all()->with('capitaine')", non: "Trop tard : elle est déjà remontée. Il faut le dire avant." },
        { t: "Passager::with('capitaine')", non: "Elle a pris son panier, et elle attend en haut de l'escalier. Il manque l'ordre de partir." },
        { t: "Passager::with('capitaine_id')->get()", non: "Ça, c'est le numéro. On nomme la <em>relation</em> : la méthode écrite dans le modèle." },
        { t: "Passager::all()", non: "C'est le rhume assuré. Cent dix-sept descentes." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('capitaines', function (Blueprint $table) { $table->id(); $table->string('pseudo'); $table->timestamps(); });", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->foreignId('capitaine_id')->constrained(); $table->timestamps(); });", "// app/Models/Capitaine.php", "class Capitaine extends Model { }", "// app/Models/Passager.php", "public function capitaine() { return $this->belongsTo(Capitaine::class); }", "// console", "DB::table('capitaines')->insert(['pseudo' => 'Sans-Nom']); foreach (range(1, 116) as $i) DB::table('passagers')->insert(['nom' => \"n° $i\", 'capitaine_id' => 1]);", "ob_start(); $o = ordres(function () {", "@", "}); $dit = ob_get_clean(); echo count($o), ' requêtes, ', substr_count($dit, 'Sans-Nom'), ' fois : Sans-Nom';"], sortie: "2 requêtes, 116 fois : Sans-Nom" },
      indices: [
        "« Avec », en anglais.",
        "D'abord <code>with(…)</code>, avec le nom de la relation. Ensuite, l'envoi.",
        "<code>Passager::with('…')->get()</code>"
      ],
      reussite: "Deux descentes, un seul panier. La réponse tombe, cent seize fois la même : <em>Sans-Nom</em>. Le capitaine de l'affiche. À côté du nom, un dessin : un chapeau. Tison lève lentement les yeux vers ta tête."
    }
  ],
  fin: "« Enlève-le, dit Tison. Enlève ce chapeau. — Ça n'y changera rien. » Cent seize personnes. Tu les as prises à bord, une par une, et tu les as emmenées nulle part. Le poulpe pleure. Rabot pleure. Badigeon a pris la couleur de la pluie. « Dis quelque chose », supplie Tison.",
  acquis: "Tu sais relier deux modèles, suivre le lien dans les deux sens, et éviter le N+1.",
  suite: "« On n'a pas le droit de <em>raconter</em>, souffle Madame Coupée. On a promis. — Et si je pose une question à laquelle on répond par oui, ou par non ? » Tous les regards se tournent vers l'avant. <em>L'Éloquente</em> a fermé les yeux. Elle sait bien qu'elle craque."
};
