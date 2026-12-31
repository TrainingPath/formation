/* Leçon 19 — « Compte jusqu'à un milliard », épisode 19 : les scopes locaux, le scope global, withoutGlobalScope.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Sous la suie",
  decor: "compte-suie",
  decorFin: "compte-immense",
  avant: "C'est le numéro 4 qui a dit « un milliard ». Le mur refuse de le montrer. Et Tison te demande de ne pas insister.",
  debut: "Tu ne demandes rien. Mais Marelle, Dame Pouce, les dragons, tout le village est déjà là. Quelqu'un ouvre le modèle <code>Joueur</code>. On souffle sur la suie, en bas de la page. « Il n'y a jamais rien, en bas des pages », dit Tison, tout bas. Si. Il y a quelque chose.",
  but: "Trouve la règle invisible, et regarde qui elle cachait.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "En haut de la page, il y a des <em>scopes</em> ordinaires : des questions à qui l'on a donné un nom. Ils ne font rien, tant qu'on ne les appelle pas.",
      demande: "Comment appelle-t-on celui-ci ?",
      montre: ["// app/Models/Joueur.php", "public function scopePlusGrandsQue($query, $pas)", "{", "    return $query->where('taille', '>', $pas);", "}", "// console", "$geants = @->count();"],
      choix: [
        { t: "Joueur::scopePlusGrandsQue(80)", non: "Le mot <code>scope</code> reste dans le modèle. Dehors, on l'oublie." },
        { t: "Joueur::plusGrandsQue(80)", oui: true },
        { t: "Joueur::where('plusGrandsQue', 80)", non: "Ce n'est pas une colonne. C'est une question toute faite, avec un nom." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->boolean('est_visible'); $table->boolean('compte'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected static function booted() { static::addGlobalScope('visibles', function ($query) { $query->where('est_visible', true); }); }", "// console", "foreach ([['Cabriole', 12, 1, 0], ['Fanfare', 20, 1, 0], ['Osselet', 8, 1, 0], ['?', 90, 0, 0], ['Patience', 70, 1, 1]] as [$n, $t, $v, $c]) DB::table('joueurs')->insert(['nom' => $n, 'taille' => $t, 'est_visible' => $v, 'compte' => $c]);", "$o = ordres(function () use (&$geants) {", "@", "});", "echo $geants, ' géant, ', str_contains($o[0], 'taille > 80') ? 'bien cherché' : 'mal cherché';"], sortie: "0 géant, bien cherché" },
      indices: [
        "On retire le mot <code>scope</code>.",
        "Et la première lettre qui reste devient minuscule.",
        "<code>$query</code> arrive tout seul : on ne donne que le nombre de pas."
      ],
      reussite: "Zéro. Pas un joueur de plus de quatre-vingts pas. « Vous voyez bien », dit Tison. Il le dit sans y croire. Tout le monde regarde plus bas, là où la suie s'en va.",
      trouve: "<code>scopePlusGrandsQue</code> s'appelle <code>plusGrandsQue()</code> : le mot <code>scope</code> disparaît."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "<code>booted</code> : ce qui se fait tout seul, quand le modèle s'éveille. Et dedans, un scope que personne n'appelle jamais. Il est là, c'est tout. Il écoute chaque question, et y ajoute un petit bout.",
      demande: "Il y a cinq lignes au mur. Qu'est-ce qui s'affiche ?",
      montre: ["// joueurs", "//  id           1 2 3 4 5", "//  est_visible  1 1 1 0 1", "// app/Models/Joueur.php", "protected static function booted()", "{", "    static::addGlobalScope('visibles', function ($query) {", "        $query->where('est_visible', true);", "    });", "}", "// console", "echo Joueur::count();"],
      reponses: ["4"],
      faux: [
        { t: "5", non: "Il y en a cinq au mur. Mais la règle s'ajoute à toutes les questions, même à celle-là." },
        { t: "1", non: "C'est l'inverse : elle garde ceux qui sont visibles." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->boolean('est_visible'); $table->boolean('compte'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected $guarded = [];", "// console", "foreach ([['Cabriole', 12, 1, 0], ['Fanfare', 20, 1, 0], ['Osselet', 8, 1, 0], ['?', 90, 0, 0], ['Patience', 70, 1, 1]] as [$n, $t, $v, $c]) DB::table('joueurs')->insert(['nom' => $n, 'taille' => $t, 'est_visible' => $v, 'compte' => $c]);", "@"] },
      indices: [
        "Personne n'a appelé la règle. Elle s'applique quand même.",
        "Combien de lignes ont un 1 dans <code>est_visible</code> ?",
        "Cinq lignes, moins celle qui porte un 0."
      ],
      reussite: "Quatre. C'est donc cela. Depuis le premier jour, à chacune de tes questions, le mur ajoutait tout bas : <em>sauf lui.</em> Quelqu'un est le mieux caché de tous. Et il s'est caché tout seul.",
      trouve: "Un scope <em>global</em> s'ajoute à toutes les questions du modèle, sans qu'on le voie."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Il n'y a qu'à le rendre visible ! » dit Dame Pouce, la craie à la main. « Allez, montre-toi ! » C'est une bonne idée. Elle a un seul défaut.",
      demande: "Le scope <code>visibles</code> est toujours là. Qu'est-ce qui s'affiche ?",
      montre: ["// joueurs", "//  id           1 2 3 4 5", "//  est_visible  1 1 1 0 1", "Joueur::where('id', 4)->update(['est_visible' => true]);", "", "echo Joueur::count();"],
      reponses: ["4"],
      faux: [
        { t: "5", non: "Même pour modifier, la règle s'ajoute. Le mur n'a pas trouvé de numéro 4 : il n'a donc rien changé." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->boolean('est_visible'); $table->boolean('compte'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected static function booted() { static::addGlobalScope('visibles', function ($query) { $query->where('est_visible', true); }); }", "protected $guarded = [];", "// console", "foreach ([['Cabriole', 12, 1, 0], ['Fanfare', 20, 1, 0], ['Osselet', 8, 1, 0], ['?', 90, 0, 0], ['Patience', 70, 1, 1]] as [$n, $t, $v, $c]) DB::table('joueurs')->insert(['nom' => $n, 'taille' => $t, 'est_visible' => $v, 'compte' => $c]);", "@"] },
      indices: [
        "Un <code>update</code> est une question, lui aussi : « où est cette ligne-là ? »",
        "La règle ajoute : « parmi les visibles ».",
        "Il n'en fait pas partie. Rien n'a donc bougé."
      ],
      reussite: "Rien. On ne peut pas changer quelqu'un que le mur refuse de voir. « Il faut lui demander d'oublier sa règle, dit Maître Retenue. Une seule fois. » Personne ne regarde Tison. Toi, si.",
      trouve: "Le scope global agit aussi sur les <code>update</code>. Pour l'écarter : <code>withoutGlobalScope('…')</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "C'est à toi. Ils attendent. Tison a fermé les yeux, très fort, comme quand on croit que cela rend invisible. Tu voudrais dire autre chose. Mais il n'y a que cette phrase-là.",
      demande: "Trouve le <code>Joueur</code> numéro 4, en écartant le scope <code>visibles</code>.",
      montre: ["$quatre = @;"],
      reponses: ["Joueur::withoutGlobalScope('visibles')->find(4)", "Joueur::withoutGlobalScope('visibles')->findOrFail(4)", "Joueur::withoutGlobalScope('visibles')->where('id', 4)->first()", "Joueur::withoutGlobalScope('visibles')->firstWhere('id', 4)"],
      faux: [
        { t: "Joueur::find(4)", non: "Toujours personne. La règle est encore là." },
        { t: "Joueur::withTrashed()->find(4)", non: "Il n'a jamais quitté la partie. Ce n'est pas <em>cette</em> règle-là qui le cache." },
        { t: "Joueur::withoutGlobalScope('visibles')->get()", non: "Tout le monde descendrait du mur. Un seul suffit." },
        { t: "Joueur::find(4)->withoutGlobalScope('visibles')", non: "Trop tard : <code>find</code> est déjà revenu sans personne." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->boolean('est_visible'); $table->boolean('compte'); $table->timestamps(); });", "// app/Models/Joueur.php", "protected static function booted() { static::addGlobalScope('visibles', function ($query) { $query->where('est_visible', true); }); }", "// console", "foreach ([['Cabriole', 12, 1, 0], ['Fanfare', 20, 1, 0], ['Osselet', 8, 1, 0], ['?', 90, 0, 0], ['Patience', 70, 1, 1]] as [$n, $t, $v, $c]) DB::table('joueurs')->insert(['nom' => $n, 'taille' => $t, 'est_visible' => $v, 'compte' => $c]);", "@", "echo $quatre->taille, ' pas';"], sortie: "90 pas" },
      indices: [
        "D'abord écarter la règle, ensuite chercher.",
        "<code>Joueur::without…('visibles')</code>",
        "Puis une flèche, et <code>find</code>, avec son numéro."
      ],
      reussite: "Une griffe se décolle du mur. Puis une patte, large comme une table. Une épaule. Des ailes. L'ardoise ne suffit pas : la craie déborde sur les toits, sur le ciel. Quatre-vingt-dix pas."
    }
  ],
  fin: "Et tout en haut, sur la tête immense, une couronne. Le village lève les yeux vers elle. Puis, un par un, tout le monde les baisse. Au pied du mur, Tison n'est pas plus haut qu'une botte. Il porte la même. « Je vous l'avais dit, murmure-t-il. C'était moi. »",
  acquis: "Tu sais donner un nom à une question, et repérer celle qui s'ajoute en secret à toutes les autres.",
  suite: "Il s'approche de la grande empreinte brûlée. Il y pose la patte. Elle y tient douze fois. « J'étais grand », dit-il. Cette fois, personne ne rit. Et avant qu'un seul mot te vienne, il se sauve. Pas vers le mur. De l'autre côté."
};
