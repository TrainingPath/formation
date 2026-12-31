/* Leçon 11 — « Compte jusqu'à un milliard », épisode 11 : unique, hasManyThrough, hasOne, latestOfMany.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "La plus fraîche",
  decor: "compte-volets",
  decorFin: "compte-chambre",
  avant: "Le plus grand dragon de Valbraise a dit « un milliard ». Et il est revenu, plusieurs fois.",
  debut: "S'il est revenu, on peut le suivre. Dame Pouce a fait fermer tous les volets. Un géant se promène dans les rues, la nuit, depuis trois siècles, et personne ne l'a jamais vu ? « Il doit être très discret, dit Marelle. — Ou très gêné », dit Tison.",
  but: "Trouve la dernière trace du géant.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La sécurité d'abord. À l'auberge, chaque chambre aura une clé, et une seule. « Et si quelqu'un en fait forger une deuxième ? » Un modèle ne peut rien contre cela. La base, si.",
      demande: "Quelle ligne interdit une deuxième clé pour la même chambre ?",
      montre: ["Schema::create('cles', function (Blueprint $table) {", "    $table->id();", "    @", "});"],
      choix: [
        { t: "$table->foreignId('chambre_id')->constrained('chambres');", non: "La chambre doit exister, et c'est tout. Rien n'empêche d'en forger dix clés." },
        { t: "$table->foreignId('chambre_id')->unique()->constrained('chambres');", oui: true },
        { t: "$table->foreignId('chambre_id')->nullable()->constrained('chambres');", non: "Une clé sans chambre ? Ce n'est pas le problème. On n'en veut pas deux pour la même." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('chambres', function (Blueprint $table) { $table->id(); });", "@", "// console", "DB::table('chambres')->insert(['id' => 7]); DB::table('cles')->insert(['chambre_id' => 7]);", "try { DB::table('cles')->insert(['chambre_id' => 7]); echo 'Deux clés !'; } catch (Exception $e) { echo 'Refusée : une seule clé.'; }"], sortie: "Refusée : une seule clé." },
      indices: [
        "Il faut une contrainte de plus sur la clé étrangère.",
        "Chaque <code>chambre_id</code> ne doit apparaître qu'une fois.",
        "« Unique » s'écrit pareil en anglais."
      ],
      reussite: "Une chambre, une clé. Tu accroches la tienne à ton cou. Tison dort avec toi, comme toujours. « Personne ne peut entrer », dis-tu pour le rassurer. Il ne répond pas.",
      trouve: "Un 1-1 n'est sûr que si la clé étrangère est <code>unique()</code>, dans la base."
    },
    {
      type: "toucher", code: true,
      recit: "Les traces sont dans les maisons. Les maisons, dans les rues. Toi, tu veux toutes les traces d'une rue, d'un coup, sans faire du porte-à-porte. Il faut passer <em>à travers</em> les maisons.",
      demande: "Dans quel ordre nommer les deux modèles ?",
      montre: ["// app/Models/Rue.php", "public function traces()", "{", "    return $this->hasManyThrough(@);", "}"],
      choix: [
        { t: "Maison::class, Trace::class", non: "D'abord ce qu'on veut. Ensuite ce qu'on traverse." },
        { t: "Trace::class", non: "Et par où passe-t-on ? Une trace ne connaît pas sa rue." },
        { t: "Trace::class, Maison::class", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('rues', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('maisons', function (Blueprint $table) { $table->id(); $table->foreignId('rue_id'); });", "Schema::create('traces', function (Blueprint $table) { $table->id(); $table->foreignId('maison_id'); });", "// app/Models/Maison.php", "class Maison extends Model { }", "// app/Models/Trace.php", "class Trace extends Model { }", "@", "// console", "DB::table('rues')->insert(['nom' => 'rue du Puits']); DB::table('maisons')->insert([['id' => 1, 'rue_id' => 1], ['id' => 2, 'rue_id' => 1], ['id' => 3, 'rue_id' => 2]]);", "DB::table('traces')->insert([['maison_id' => 1], ['maison_id' => 1], ['maison_id' => 2], ['maison_id' => 3]]);", "echo Rue::find(1)->traces->count(), ' traces, rue du Puits';"], sortie: "3 traces, rue du Puits" },
      indices: [
        "La méthode s'appelle <code>traces</code> : c'est cela qu'on veut.",
        "Le modèle final passe en premier.",
        "La maison n'est qu'un couloir."
      ],
      reussite: "Trois, rue du Puits. Cinq, rue Basse. Toutes mènent au même endroit : le mur. Il y vient la nuit. Il s'arrête devant. Et puis il repart.",
      trouve: "<code>hasManyThrough</code> : ce qu'on veut d'abord, ce qu'on traverse ensuite."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et lui, le géant ? Il en a laissé beaucoup, des traces, en trois siècles. Tu demandes <em>sa</em> trace, au singulier, avec <code>hasOne</code>. Le mur t'en donne une, sans dire qu'il y en avait d'autres.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// trace() : return $this->hasOne(Trace::class);", "// ses traces, dans la table :", "//   1   1721-08-01   le pont", "//   2   1810-08-01   le lavoir", "//   3   1950-08-01   le mur", "echo $geant->trace->lieu;"],
      reponses: ["le pont"],
      faux: [
        { t: "le mur", non: "C'est la plus récente. Mais personne ne le lui a demandé : il prend la première qu'il trouve." },
        { t: "le pont, le lavoir, le mur", non: "<code>hasOne</code> n'en rend jamais qu'une." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('traces', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id'); $table->date('vue_le'); $table->string('lieu'); });", "// app/Models/Trace.php", "class Trace extends Model { }", "// app/Models/Joueur.php", "public function trace() { return $this->hasOne(Trace::class); }", "// console", "DB::table('joueurs')->insert(['nom' => '']);", "foreach (['1721' => 'le pont', '1810' => 'le lavoir', '1950' => 'le mur'] as $a => $l) DB::table('traces')->insert(['joueur_id' => 1, 'vue_le' => \"$a-08-01\", 'lieu' => $l]);", "$geant = Joueur::find(1);", "@"] },
      indices: [
        "On n'a pas dit <em>laquelle</em> on voulait.",
        "Il s'arrête à la première venue.",
        "La toute première ligne de la liste."
      ],
      reussite: "1721. Elle est énorme, et froide comme la pierre. « Il revient toujours le même jour, remarque Maître Retenue. Le 1er août. » Mais ce n'est pas <em>celle-là</em> qu'il te faut.",
      trouve: "<code>hasOne</code> tout seul prend la première venue, même s'il y en a dix."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La plus fraîche. Celle qui fume encore. Dame Pouce s'est mise derrière toi, le pouce levé. Toute la place attend. Quelque part, un volet claque.",
      demande: "Écris la relation : <em>une</em> <code>Trace</code>, la plus récente d'après <code>vue_le</code>.",
      montre: ["public function derniereTrace()", "{", "    @", "}"],
      reponses: ["return $this->hasOne(Trace::class)->latestOfMany('vue_le');"],
      faux: [
        { t: "return $this->hasOne(Trace::class);", non: "La première venue, encore. 1721." },
        { t: "return $this->hasOne(Trace::class)->latestOfMany();", non: "Sans colonne, il prend le plus grand numéro. Or on n'a pas noté les traces dans l'ordre." },
        { t: "return $this->hasMany(Trace::class)->latestOfMany('vue_le');", non: "<code>hasMany</code> les rapporte toutes. On n'en veut qu'une." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('traces', function (Blueprint $table) { $table->id(); $table->foreignId('joueur_id'); $table->date('vue_le'); $table->string('lieu'); });", "// app/Models/Trace.php", "class Trace extends Model { }", "// app/Models/Joueur.php", "@", "// console", "DB::table('joueurs')->insert(['nom' => '']);", "foreach (['1721-08-01' => 'le pont', '2027-06-11' => 'ta chambre', '1950-08-01' => 'le mur', '1810-08-01' => 'le lavoir'] as $a => $l) DB::table('traces')->insert(['joueur_id' => 1, 'vue_le' => $a, 'lieu' => $l]);", "$t = Joueur::find(1)->derniereTrace; echo $t->vue_le, ', ', $t->lieu;"], sortie: "2027-06-11, ta chambre" },
      indices: [
        "Une seule trace : on part de <code>hasOne</code>.",
        "« La dernière de beaucoup », en anglais, tout collé.",
        "<code>->latestOf…('…')</code>, avec le nom de la colonne de date."
      ],
      reussite: "« 11 juin, lit Maître Retenue. C'est cette nuit. » Il remonte ses lunettes. « Lieu… » Il s'arrête. Il te regarde. Il relit. « Ta chambre. »"
    }
  ],
  fin: "Tu montes l'escalier, une marche après l'autre. La clé est à ton cou. Personne n'a pu entrer. La porte grince. Le lit, la chaise, ton sac. Sur le plancher, une marque roussie, minuscule. Et sur l'oreiller, Tison, qui n'a rien vu, rien entendu. Il ronfle très fort. Un peu trop fort.",
  acquis: "Tu sais relier un à un, traverser une table, et prendre la dernière ligne d'une série.",
  suite: "« Toute petite, cette marque, dit Dame Pouce. — Il marchait sur la pointe des griffes », explique Maître Retenue. Tout le monde trouve cela très logique. Et le lendemain, au bas du mur, un coin d'ardoise est tout noir. Quelqu'un efface derrière vous."
};
