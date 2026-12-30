/* Leçon 18 — « Compte jusqu'à un milliard », épisode 18 : $casts, mutateur, $hidden, accesseur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Ce que la page garde pour elle",
  decor: "compte-lampe",
  decorFin: "compte-patte",
  avant: "Quelqu'un a écrit « Pardon » à Patience, la nuit, et s'est sauvé. Sa patte est plus petite que ton pouce.",
  debut: "Tu ne dors plus. Tu relis la page de la partie, encore et encore. Tout y est : l'heure, la phrase, les joueurs. Et pourtant, il y manque quelque chose. Une page ne dit jamais que ce qu'on lui a permis de dire. Tison ne te quitte pas. Il ne parle plus.",
  but: "Fais dire à la page ce qu'elle garde pour elle.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La base ne range que des textes et des nombres. <code>1710-08-01 16:43:00</code>, pour elle, c'est une suite de signes. Un <em>cast</em>, dans le modèle, et la date se met à répondre.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// $casts, dans Partie :", "//  'debut' => 'datetime'", "// Dans la base :", "//  1710-08-01 16:43:00", "", "echo $partie->debut", "    ->format('d/m/Y, H:i');"],
      reponses: ["01/08/1710, 16:43"],
      faux: [
        { t: "1710-08-01 16:43:00", non: "C'est le texte brut. <code>format</code> le range autrement." },
        { t: "08/01/1710, 16:43", non: "<code>d</code>, c'est le jour. Il passe devant le mois." },
        { t: "01/08/1710", non: "Il y a une suite dans le format, après la virgule." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->dateTime('debut'); $table->string('phrase'); $table->integer('dit_par'); });", "// app/Models/Partie.php", "public $timestamps = false;", "protected $casts = ['debut' => 'datetime'];", "// console", "DB::table('parties')->insert(['debut' => '1710-08-01 16:43:00', 'phrase' => 'un milliard !', 'dit_par' => 4]);", "$partie = Partie::find(1);", "@"] },
      indices: [
        "Suis le format, lettre par lettre.",
        "<code>d</code> le jour, <code>m</code> le mois, <code>Y</code> l'année, avec des barres.",
        "Une virgule, une espace, puis l'heure et les minutes."
      ],
      reussite: "Le premier août, à 16 h 43. « Il faisait beau », dit Tison. C'est sa première phrase de la journée. Tu attends la suite. Elle ne vient pas.",
      trouve: "<code>$casts</code> change la valeur brute en vrai type : une date, un booléen, un tableau…"
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le modèle a aussi un <em>mutateur</em>. Il passe sur chaque mot, juste avant qu'on l'écrive. C'est pour cela que la page a l'air si calme. La vraie phrase, elle, a été criée.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// Dans Partie, sur phrase :", "//   set: fn ($v) => strtolower(trim($v))", "$partie->phrase = '   UN MILLIARD !   ';", "$partie->save();", "echo Partie::find(1)->phrase;"],
      reponses: ["un milliard !"],
      faux: [
        { t: "UN MILLIARD !", non: "Le mutateur est passé par là : <code>strtolower</code>, tout en minuscules." },
        { t: "un milliard", non: "Il a retiré les espaces des deux bouts. Le point d'exclamation, il l'a laissé." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->dateTime('debut'); $table->string('phrase'); $table->integer('dit_par'); });", "// app/Models/Partie.php", "public $timestamps = false;", "protected function phrase(): Attribute { return Attribute::make(set: fn ($v) => strtolower(trim($v))); }", "// console", "DB::table('parties')->insert(['debut' => '1710-08-01 16:43:00', 'phrase' => 'un milliard !', 'dit_par' => 4]);", "$partie = Partie::find(1);", "@"] },
      indices: [
        "<code>trim</code> enlève les espaces, au début et à la fin.",
        "<code>strtolower</code> met en minuscules.",
        "La base a reçu la phrase <em>après</em> le nettoyage."
      ],
      reussite: "Bien sage, en minuscules. Alors qu'on l'avait hurlé, pour amuser les autres. « Ça a marché ? demandes-tu, à voix basse. — Quoi ? — De les faire rire. — Oui », dit Tison.",
      trouve: "Un mutateur, <code>set</code>, transforme la valeur juste avant qu'elle parte dans la base."
    },
    {
      type: "toucher", code: true,
      recit: "Tu fais réciter toute la ligne, en JSON. Trois colonnes répondent. Il y en a quatre dans la table. Quelqu'un a ajouté un mot au modèle, pour que l'une d'elles se taise.",
      demande: "Quelle ligne fait taire la colonne <code>dit_par</code> ?",
      montre: ["// app/Models/Partie.php", "class Partie extends Model", "{", "    @", "}"],
      choix: [
        { t: "protected $appends = ['dit_par'];", non: "Au contraire : ça ajoute une voix au chœur." },
        { t: "protected $casts = ['dit_par' => 'boolean'];", non: "Elle parlerait encore. Elle dirait seulement « vrai » ou « faux »." },
        { t: "protected $hidden = ['dit_par'];", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->dateTime('debut'); $table->string('phrase'); $table->integer('dit_par'); });", "@", "// console", "DB::table('parties')->insert(['debut' => '1710-08-01 16:43:00', 'phrase' => 'un milliard !', 'dit_par' => 4]);", "echo str_contains(Partie::find(1)->toJson(), 'dit_par') ? 'elle parle' : 'elle se tait';"], sortie: "elle se tait" },
      indices: [
        "Elle existe toujours. On ne la <em>montre</em> plus.",
        "« Caché », en anglais.",
        "<code>protected $hid…</code>"
      ],
      reussite: "Cachée. Pas effacée : cachée. « Pourquoi ne pas l'avoir effacée ? » demandes-tu au mur. C'est Tison qui répond, très bas. « Parce que ça, ce serait mentir. »",
      trouve: "<code>$hidden</code> retire une colonne du JSON. Elle est toujours dans la table."
    },
    {
      type: "ecrire", comme: "code",
      recit: "<code>$hidden</code> ne cache que dans le JSON. Si tu poses la question à l'objet, il répondra. Il te faut un <em>accesseur</em>, pour que la réponse soit une phrase entière. Ta main n'est pas très sûre.",
      demande: "L'attribut <code>aveu</code> donne « numéro », une espace, puis <code>dit_par</code>. Écris la ligne du <code>get</code>.",
      montre: ["protected function aveu(): Attribute", "{", "    return Attribute::make(", "        @", "    );", "}"],
      reponses: ["get: fn () => 'numéro ' . $this->dit_par,", "get: fn () => 'numéro ' . $this->dit_par", "get: fn () => \"numéro $this->dit_par\",", "get: fn () => \"numéro $this->dit_par\"", "get: fn () => \"numéro {$this->dit_par}\",", "get: fn () => \"numéro {$this->dit_par}\""],
      faux: [
        { t: "set: fn () => 'numéro ' . $this->dit_par,", non: "<code>set</code> agit quand on écrit. Ici, on lit." },
        { t: "get: 'numéro ' . $this->dit_par,", non: "Il faut une fonction : le calcul se refait à chaque lecture. <code>fn () => …</code>" },
        { t: "get: fn () => 'numéro ' . dit_par,", non: "<code>dit_par</code> est à l'objet : il faut passer par <code>$this</code>." },
        { t: "get: fn () => 'numéro' . $this->dit_par,", non: "Il manque l'espace, entre le mot et le nombre." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('parties', function (Blueprint $table) { $table->id(); $table->dateTime('debut'); $table->string('phrase'); $table->integer('dit_par'); });", "// app/Models/Partie.php", "public $timestamps = false;", "protected $hidden = ['dit_par'];", "@", "// console", "DB::table('parties')->insert(['debut' => '1710-08-01 16:43:00', 'phrase' => 'un milliard !', 'dit_par' => 4]);", "echo Partie::find(1)->aveu;"], sortie: "numéro 4" },
      indices: [
        "Une petite fonction fléchée, après <code>get:</code>",
        "<code>get: fn () => '…' . $this->…,</code>",
        "Le texte finit par une espace. La colonne, c'est <code>dit_par</code>."
      ],
      reussite: "<em>Numéro 4.</em> Mais il n'y a pas de numéro 4. Un, deux, trois, cinq : tu as fait l'appel toi-même. « Le 4 porte malheur », récite Dame Pouce. Qui lui avait dit cela, déjà ?"
    }
  ],
  fin: "Il y a un numéro 4. Il y en a toujours eu un. Depuis le premier jour, à chaque question, le mur répond : <em>un, deux, trois, cinq</em>. Comme si on lui avait demandé, une fois pour toutes, de ne pas voir quelqu'un. Tu lèves la main vers l'ardoise.",
  acquis: "Tu sais convertir, nettoyer et calculer un attribut, et choisir ce qui se montre.",
  suite: "Une petite patte se pose sur ta main. Elle tremble. Elle est très chaude. Sur ta peau, elle laisse une trace de suie, plus petite que ton pouce. « Ne demande pas, dit Tison. S'il te plaît. »"
};
