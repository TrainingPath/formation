/* Leçon 2 — « Compte jusqu'à un milliard », épisode 2 : les conventions, DB::table, toSql, DB::listen.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "D'habitude, c'est vingt",
  decor: "compte-pouce",
  decorFin: "compte-regle",
  avant: "Derrière le mur, une voix compte depuis 317 ans. Une dragonne de craie t'a soufflé un secret : « Chut ! On joue. »",
  debut: "« On ne <em>joue</em> pas avec le Compteur », dit Dame Pouce. Elle lève le pouce, et tout s'arrête : les gens, les poules, une goutte au bout du robinet. C'est sa magie. Elle dure trois secondes. Toi, tu as eu le temps de voir. Au pied du mur, sous la mousse, trois mots gravés : RÈGLE DU JEU.",
  but: "Retrouve la règle du jeu, sans te faire entendre.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "« Règle 1 : <em>qui compte ne regarde pas.</em> Règle 2 : <em>qui est trouvé compte à son tour.</em> » Des règles qu'on n'explique à personne : tout le monde les connaît. Eloquent a les siennes. Tu lui donnes un nom, il devine le reste.",
      demande: "Dans quelle table ira-t-il chercher, sans qu'on lui dise rien ?",
      montre: ["class CoinSombre extends Model", "{", "}"],
      reponses: ["coin_sombres"],
      faux: [
        { t: "coins_sombres", non: "En français, oui. Lui ne met qu'un seul <code>s</code>, à la toute fin." },
        { t: "coinsombres", non: "Il y a deux mots. Il les sépare d'un tiret bas." },
        { t: "coin_sombre", non: "La table en contient beaucoup : il lui faut un pluriel." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Models/CoinSombre.php", "class CoinSombre extends Model { }", "// console", "echo (new CoinSombre)->getTable() === '@' ? 'trouvée' : 'introuvable';"], sortie: "trouvée" },
      indices: [
        "Le nom du modèle, en minuscules, au pluriel.",
        "Deux mots collés en font deux, reliés par un tiret bas.",
        "C'est un pluriel à l'anglaise : un seul <code>s</code>, au bout du bout."
      ],
      reussite: "« Ce n'est pas du français », dit Dame Pouce, choquée. C'est une <em>convention</em>. Justement, sous la mousse, voici la règle 3 : <em>qui touche la Base est sauvé.</em>",
      trouve: "Modèle <code>CoinSombre</code>, table <code>coin_sombres</code>, clé étrangère <code>coin_sombre_id</code> : Eloquent devine les noms."
    },
    {
      type: "toucher",
      recit: "Chaque question posée au mur fait <em>toc</em>. Et s'il entendait ? On vous sert du gâteau au miel, pour vous calmer. Tison, qui a mangé une bougie ce matin, repousse l'assiette. Toi, tu prépares ta question sans l'envoyer.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["echo DB::table('joueurs')", "    ->where('taille', '<', 15)", "    ->toSql();"],
      choix: [
        { t: "select * from joueurs where taille &lt; 15", non: "Presque. La valeur n'est pas dans la phrase : elle voyage à part." },
        { t: "select * from joueurs where taille &lt; ?", oui: true },
        { t: "Cabriole", non: "Rien n'est parti. Il n'y a donc pas de réponse, seulement la question." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole', 'taille' => 12], ['nom' => 'Fanfare', 'taille' => 20]]);", "ob_start();", "@", "echo str_replace(['\"', '<'], ['', '&lt;'], ob_get_clean());"], sortie: "select * from joueurs where taille &lt; ?" },
      indices: [
        "<code>toSql()</code> montre du SQL. Il n'exécute rien.",
        "Une valeur ne se mélange jamais à la phrase.",
        "À la place du nombre, il y a un trou."
      ],
      reussite: "La question, avec un trou à la place du nombre. Et pas le moindre <em>toc</em>. De l'autre côté, la voix n'a rien remarqué.",
      trouve: "<code>toSql()</code> montre la question sans la poser. Le <code>?</code> garde la place de la valeur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu colles l'oreille à l'ardoise. <code>DB::listen</code> fait la même chose : il entend chaque question qui part vraiment.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["DB::listen(function ($query) {", "    echo 'toc ';", "});", "", "DB::table('joueurs')->toSql();", "DB::table('joueurs')->count();", "DB::table('cachettes')->count();"],
      reponses: ["toc toc"],
      faux: [
        { t: "toc toc toc", non: "L'une des trois montre sa question sans l'envoyer. Elle ne fait aucun bruit." },
        { t: "toc", non: "Il y a deux questions qui partent vraiment." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille')->default(1); $table->boolean('compte')->default(false); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); });", "@"] },
      indices: [
        "La fonction s'exécute à chaque requête <em>envoyée</em>.",
        "<code>toSql()</code> n'envoie rien. <code>count()</code>, si.",
        "Combien de <code>count()</code> ?"
      ],
      reussite: "Deux. Et entre deux nombres, l'oreille contre la pierre, tu entends autre chose. Quelqu'un respire. Et, tu en jurerais, quelqu'un <em>sourit</em>. Un sourire, ça s'entend.",
      trouve: "<code>DB::listen</code> entend chaque requête envoyée. Une question qu'on prépare ne fait pas de bruit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La règle 4 est cachée sous la plus grosse motte de mousse. On ne l'arrache pas : on demande au mur. Mais avant de cogner, on relit sa question. Une fois. Lentement.",
      demande: "Dans la table <code>regles</code>, prépare la ligne où <code>numero</code> vaut 4, et montre son SQL sans l'envoyer.",
      montre: ["echo @;"],
      reponses: ["DB::table('regles')->where('numero', 4)->toSql()", "DB::table('regles')->where('numero', '=', 4)->toSql()"],
      faux: [
        { t: "DB::table('regles')->where('numero', 4)->get()", non: "<em>Toc !</em> Celle-là est partie. On voulait seulement la relire." },
        { t: "DB::table('regles')->toSql()", non: "Toutes les règles ? Il manque la condition." },
        { t: "DB::table('regles')->where('numero', 4)", non: "La question est prête, mais rien ne la <em>montre</em>." }
      ],
      preuve: { lang: "laravel", dans: ["Schema::create('regles', function (Blueprint $table) { $table->id(); $table->integer('numero'); });", "ob_start();", "@", "echo str_replace('\"', '', ob_get_clean());"], sortie: "select * from regles where numero = ?" },
      indices: [
        "D'abord la table, puis la condition, puis « montre-moi le SQL ».",
        "<code>DB::table('…')</code>, et <code>->where('…', 4)</code>.",
        "Pour finir, la méthode qui n'envoie rien : <code>->to…()</code>"
      ],
      reussite: "Rien n'a cogné. La question est bonne. Tu l'envoies, une fois : <em>toc.</em> La mousse tombe d'un bloc. Dessous, la règle 4 est toute propre, comme si on l'avait gravée ce matin."
    }
  ],
  fin: "<em>Règle 4 : on compte jusqu'à vingt.</em> Tu relis. Vingt. Évidemment, vingt ! Tout le monde a joué à ce jeu-là. On ferme les yeux, on compte, et les autres vont se cacher. C'est une partie de cache-cache. Derrière le mur, la voix dit : « …huit cent trente-cinq mille neuf cent douze. »",
  acquis: "Tu connais les conventions d'Eloquent, et tu sais lire une requête avant de l'envoyer.",
  suite: "Vingt. Pas un milliard. Quelqu'un lui a donc dit un <em>autre</em> nombre. Qui ? Et pourquoi ? Il reste une règle, la cinquième, tout en bas. La pierre est noire, comme léchée par une flamme. On lit : <em>Quand on rentre, on…</em> Et puis plus rien. Tison dit qu'il commence à faire froid."
};
