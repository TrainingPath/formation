/* Leçon 20 — « Compte jusqu'à un milliard », épisode 20 : la synthèse, relations, filtres, transaction, scopes.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Le mieux caché de tous",
  decor: "compte-empreinte",
  decorFin: "compte-toc",
  avant: "Le dragon immense qui a dit « un milliard », c'était Tison. Il s'est sauvé.",
  debut: "C'est demain. Quarante habitants, trois dragons, vingt cachettes : tout est prêt. Il ne manque que lui. Tu l'as appelé toute la nuit. Derrière le mur, Patience approche de la fin, et sa voix monte un peu, comme quand on court vers quelqu'un. Et si Tison n'était pas là, demain ?",
  but: "Trouve Tison, avec tout ce que tu sais faire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu connais ses habitudes. Pas trop haut. Près de quelque chose de chaud. Et jamais une cachette où il y aurait déjà quelqu'un : ce soir, il aurait honte.",
      demande: "Quelle question donne les cachettes <em>vides</em>, la plus basse d'abord ?",
      montre: ["$ou = Cachette::@->get();"],
      choix: [
        { t: "has('joueurs')->orderBy('hauteur')", non: "Dans celles-là, il y a déjà quelqu'un." },
        { t: "doesntHave('joueurs')->orderByDesc('hauteur')", non: "La plus haute d'abord ? Il ne grimpe même pas sur une chaise." },
        { t: "doesntHave('joueurs')->orderBy('hauteur')", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('hauteur'); });", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id'); });", "// app/Models/Joueur.php", "class Joueur extends Model { }", "// app/Models/Cachette.php", "public function joueurs() { return $this->hasMany(Joueur::class); }", "// console", "DB::table('cachettes')->insert([['nom' => 'la cloche', 'hauteur' => 20], ['nom' => 'le puits', 'hauteur' => 0], ['nom' => 'le four', 'hauteur' => 1], ['nom' => 'la niche', 'hauteur' => 0]]); DB::table('joueurs')->insert(['cachette_id' => 2]);", "@", "echo $ou->pluck('nom')->implode(', ');"], sortie: "la niche, le four, la cloche" },
      indices: [
        "Vide : une cachette qui <em>n'a pas</em> de joueur.",
        "La plus basse d'abord : du plus petit au plus grand.",
        "<code>orderByDesc</code> ferait l'inverse."
      ],
      reussite: "La niche : vide. Le four : tiède, et vide. Mais dans le four, il y a une assiette de gâteau au miel. Personne n'y a touché. À côté, trois miettes de suie.",
      trouve: "Dans le four : du gâteau au miel, intact. Il est passé par là."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sa dernière trace, alors. Elle est de cette nuit. Et pour une fois, il n'a pas cherché à l'effacer. On dirait presque qu'il l'a laissée exprès.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// traces : vue_le, lieu,", "// et joueur_id", "//  2027-06-19  le four    4", "//  2027-06-20  la grange  1", "//  2027-06-20  la trappe  4", "// derniereTrace() : la plus", "// récente, d'après vue_le", "", "$t = Joueur::withoutGlobalScope('visibles')", "    ->with('derniereTrace')->find(4);", "", "echo $t->derniereTrace->lieu;"],
      reponses: ["la trappe"],
      faux: [
        { t: "le four", non: "C'était hier. On veut la plus récente." },
        { t: "la grange", non: "Cette trace-là est à Cabriole : regarde le <code>joueur_id</code>." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->boolean('est_visible'); $table->boolean('compte'); $table->timestamps(); });", "Schema::create('traces', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id'); $table->date('vue_le'); $table->string('lieu'); });", "// app/Models/Trace.php", "class Trace extends Model { }", "// app/Models/Joueur.php", "protected static function booted() { static::addGlobalScope('visibles', function ($query) { $query->where('est_visible', true); }); }", "public function derniereTrace() { return $this->hasOne(Trace::class)->latestOfMany('vue_le'); }", "// console", "foreach ([['Cabriole', 12, 1, 0], ['Fanfare', 20, 1, 0], ['Osselet', 8, 1, 0], ['?', 90, 0, 0], ['Patience', 70, 1, 1]] as [$n, $t, $v, $c]) DB::table('joueurs')->insert(['nom' => $n, 'taille' => $t, 'est_visible' => $v, 'compte' => $c]);", "foreach ([[4, '2027-06-19', 'le four'], [1, '2027-06-20', 'la grange'], [4, '2027-06-20', 'la trappe']] as [$j, $v, $l]) DB::table('traces')->insert(['joueur_id' => $j, 'vue_le' => $v, 'lieu' => $l]);", "@"] },
      indices: [
        "Le joueur 4, c'est lui.",
        "Garde les lignes qui portent son numéro.",
        "Et parmi elles, la date la plus tardive."
      ],
      reussite: "La trappe. Dessous, il y a les plans. Et tout au fond, une empreinte de 1710, brûlée dans la pierre. C'est le seul endroit du monde où il est encore immense.",
      trouve: "Tison est sous la trappe, dans sa propre empreinte."
    },
    {
      type: "toucher",
      recit: "Il est roulé en boule, au creux du talon. « C'était toujours moi qui comptais, dit-il. J'étais trop grand, on me trouvait tout de suite. Elle est arrivée, et elle a dit : moi, je veux bien. »",
      demande: "« J'écris <em>Pardon</em>, et je me sauve avant de signer. » Que change ce bloc ?",
      montre: ["DB::transaction(function () {", "    Mot::create(['texte' => 'Pardon.']);", "    Mot::create(['texte' => 'Signé : Tison.']);", "});"],
      choix: [
        { t: "S'il se sauve au milieu, aucun mot n'est écrit. Il pourra recommencer.", oui: true },
        { t: "S'il se sauve au milieu, le premier mot reste, et l'autre viendra plus tard.", non: "C'est ce qui est arrivé l'autre nuit. Une moitié, et Patience qui attend." },
        { t: "Même s'il se sauve au milieu, les deux mots partent.", non: "Personne ne peut signer à sa place." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('mots', function (Blueprint $table) { $table->id(); $table->string('texte'); $table->timestamps(); });", "// app/Models/Mot.php", "protected $fillable = ['texte'];", "// console", "@", "$apres = Mot::count();", "Mot::query()->delete();", "try { DB::transaction(function () { Mot::create(['texte' => 'Pardon.']); throw new Exception('Il se sauve !'); }); } catch (Exception $e) { }", "echo $apres === 2 && Mot::count() === 0 ? \"S'il se sauve au milieu, aucun mot n'est écrit. Il pourra recommencer.\" : 'une moitié';"], sortie: "S'il se sauve au milieu, aucun mot n'est écrit. Il pourra recommencer." },
      indices: [
        "Une transaction : tout, ou rien.",
        "Et « rien », ici, c'est une bonne nouvelle.",
        "Rien n'est gâché : on revient au début."
      ],
      reussite: "« J'ai dit un milliard. Ils ont ri. Pour une fois, on ne riait pas de moi. » Il renifle. « On devait revenir après le goûter. Et je me suis endormi. Onze ans. »",
      trouve: "Une transaction, c'est tout ou rien. Et si c'est rien, on peut recommencer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et après onze ans, qu'est-ce qu'on dit ? Et après cent ? » Tu ne sais pas. Tu ouvres la main. Sa ligne est là, en craie, immense et minuscule. Il faut quelqu'un pour l'aider à partir.",
      demande: "Mets <code>est_visible</code> à <code>true</code> sur <code>$t</code>, puis enregistre.",
      montre: ["// Dans Joueur :", "//  $fillable = ['nom']", "", "$t = Joueur::withoutGlobalScope('visibles')->find(4);", "@"],
      reponses: ["$t->est_visible = true;\n$t->save();", "$t->est_visible = 1;\n$t->save();"],
      faux: [
        { t: "$t->update(['est_visible' => true]);", non: "La liste blanche n'a que <code>nom</code> : la case serait ignorée, sans un mot. Celle-là se remplit à la main." },
        { t: "$t->est_visible = true;", non: "Il est visible dans ta main. Il lui reste à courir jusqu'au mur." },
        { t: "Joueur::where('id', 4)->update(['est_visible' => true]);", non: "La règle est toujours là : elle ne le trouve pas." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->boolean('est_visible'); $table->boolean('compte'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected static function booted() { static::addGlobalScope('visibles', function ($query) { $query->where('est_visible', true); }); }", "protected $fillable = ['nom'];", "// console", "foreach ([['Cabriole', 12, 1, 0], ['Fanfare', 20, 1, 0], ['Osselet', 8, 1, 0], ['?', 90, 0, 0], ['Patience', 70, 1, 1]] as [$n, $t, $v, $c]) DB::table('joueurs')->insert(['nom' => $n, 'taille' => $t, 'est_visible' => $v, 'compte' => $c]);", "@", "echo Joueur::count(), ' joueurs';"], sortie: "5 joueurs" },
      indices: [
        "Deux lignes : changer la case, puis enregistrer.",
        "<code>$t->est_visible = …;</code>",
        "Et pour finir, la toute première chose que tu as apprise ici : <code>$t->…();</code>"
      ],
      reussite: "Il regarde le mur. Il regarde tes mains. Puis il court, sur ses toutes petites pattes, sans se retourner, et il touche la Base. <em>Toc.</em> Cette fois, il s'est sauvé du bon côté."
    }
  ],
  fin: "Un, deux, trois, quatre, cinq. Ils sont tous là. Au pied du mur, on peut enfin lire la règle 5 : Tison en a frotté la suie. <em>Quand on rentre, on prévient celui qui compte.</em> « C'est moi qui l'avais cachée, dit-il. Le premier soir. Je ne voulais plus la voir. »",
  acquis: "Tu sais assembler tout le cours : relations, filtres, transactions, et ce qui se cache dans un modèle.",
  suite: "Demain, huit heures. « Et si elle est fâchée ? demande Tison. — Alors, elle sera fâchée. — Et si elle pleure ? » Tu n'as pas de réponse. Derrière le mur, la voix dit : « Neuf cent quatre-vingt-dix-neuf millions neuf cent quatre-vingt-quinze mille. » Elle a l'air si contente."
};
