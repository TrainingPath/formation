/* Leçon 10 — « Compte jusqu'à un milliard », épisode 10 : belongsToMany, la table pivot, sync, withPivot.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Le plus grand dragon de Valbraise",
  decor: "compte-tiroir",
  decorFin: "compte-rire",
  avant: "Fanfare a écrit « Pardon ». Il reste Osselet, le plus petit, celui qui s'est retourné.",
  debut: "Osselet habite un tiroir. Il est si maigre qu'on voit le jour à travers. « Je vous attendais, dit-il. Je vous attends depuis trois cent dix-sept ans. » Il n'a rien oublié, ni un jour, ni une partie. Tout est dans son cahier : quel joueur, dans quelle cachette, tout l'été 1710.",
  but: "Lis le cahier d'Osselet, et trouve qui a dit « un milliard ».",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un joueur a connu plusieurs cachettes. Une cachette a connu plusieurs joueurs. Aucune des deux tables ne peut porter l'autre : il faut un cahier, entre les deux. Eloquent en devine même le nom.",
      demande: "Comment s'appelle la table du milieu ?",
      montre: ["// app/Models/Joueur.php", "public function cachettes()", "{", "    return $this->belongsToMany(Cachette::class);", "}"],
      reponses: ["cachette_joueur"],
      faux: [
        { t: "joueur_cachette", non: "Par ordre alphabétique : le <code>c</code> passe avant le <code>j</code>." },
        { t: "cachettes_joueurs", non: "Le bon ordre. Mais les deux au singulier." },
        { t: "joueurs_cachettes", non: "Au singulier, tous les deux, et par ordre alphabétique." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachette_joueur', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id')->constrained('cachettes'); $table->foreignId('joueur_id')->constrained('joueurs'); $table->string('heure')->nullable(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Joueur.php", "public function cachettes() { return $this->belongsToMany(Cachette::class); }", "// console", "echo (new Joueur)->cachettes()->getTable() === '@' ? 'le cahier' : 'rien';"], sortie: "le cahier" },
      indices: [
        "Les deux modèles, en minuscules, reliés par un tiret bas.",
        "Au singulier, tous les deux.",
        "Dans l'ordre du dictionnaire : <code>c…_j…</code>"
      ],
      reussite: "« J'avais pensé à <em>Mes plus beaux souvenirs</em>, dit Osselet. Mais c'est plus pratique comme ça. » Il l'ouvre à la première page. Chaque ligne ne contient que deux numéros.",
      trouve: "<code>belongsToMany</code> passe par une table pivot : les deux noms au singulier, par ordre alphabétique."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« J'étais bon, dit-il, et son œil s'allume. On ne me trouvait jamais. Je rentrais dans les arrosoirs. »",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// cachettes", "//  1 arrosoir, 2 foin,", "//  3 cloche", "// cachette_joueur", "//  cachette_id  joueur_id", "//  1            3", "//  2            1", "//  3            3", "", "$osselet = Joueur::find(3);", "foreach ($osselet->cachettes as $c) {", "    echo $c->nom . ' ';", "}"],
      reponses: ["arrosoir cloche"],
      faux: [
        { t: "foin", non: "Ça, c'est la cachette du joueur 1. Osselet a le numéro 3." },
        { t: "cloche", non: "Deux lignes du cahier portent son numéro." },
        { t: "arrosoir foin cloche", non: "Le foin n'est pas à lui : regarde la deuxième ligne du cahier." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachette_joueur', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id')->constrained('cachettes'); $table->foreignId('joueur_id')->constrained('joueurs'); $table->string('heure')->nullable(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Joueur.php", "public function cachettes() { return $this->belongsToMany(Cachette::class); }", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole'], ['nom' => 'Fanfare'], ['nom' => 'Osselet']]); DB::table('cachettes')->insert([['nom' => 'arrosoir'], ['nom' => 'foin'], ['nom' => 'cloche']]); DB::table('cachette_joueur')->insert([['cachette_id' => 1, 'joueur_id' => 3, 'heure' => '10 h'], ['cachette_id' => 2, 'joueur_id' => 1, 'heure' => '16 h 47'], ['cachette_id' => 3, 'joueur_id' => 3, 'heure' => '11 h']]);", "@"] },
      indices: [
        "Cherche, dans le cahier, les lignes qui portent le <code>joueur_id</code> 3.",
        "Quels <code>cachette_id</code> y a-t-il en face ?",
        "1 et 3. Comment s'appellent ces deux cachettes ?"
      ],
      reussite: "« Et Patience ? » Il tourne les pages. Rien. « Elle est arrivée le dernier jour. C'était sa première partie. » Il baisse la voix. « Elle avait apporté des billes pour tout le monde. »",
      trouve: "<code>->cachettes</code> suit le pivot, et rend les cachettes elles-mêmes."
    },
    {
      type: "toucher", code: true,
      recit: "Osselet veut bien revenir. Dans la liste, il a encore ses deux cachettes d'autrefois. « L'arrosoir est percé. La cloche me donne mal à la tête. Mettez-moi dans le foin, et c'est tout. »",
      demande: "Quelle fin de ligne ne lui laisse que la cachette 2 ?",
      montre: ["// Osselet a déjà les cachettes 1 et 3", "$osselet->cachettes()->@;"],
      choix: [
        { t: "attach(2)", non: "Il en aurait trois. <code>attach</code> ajoute, sans rien enlever." },
        { t: "detach(2)", non: "Il n'a pas encore la 2 : on ne peut pas la lui retirer." },
        { t: "sync([2])", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachette_joueur', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id')->constrained('cachettes'); $table->foreignId('joueur_id')->constrained('joueurs'); $table->string('heure')->nullable(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Joueur.php", "public function cachettes() { return $this->belongsToMany(Cachette::class); }", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole'], ['nom' => 'Fanfare'], ['nom' => 'Osselet']]); DB::table('cachettes')->insert([['nom' => 'arrosoir'], ['nom' => 'foin'], ['nom' => 'cloche']]); DB::table('cachette_joueur')->insert([['cachette_id' => 1, 'joueur_id' => 3, 'heure' => '10 h'], ['cachette_id' => 2, 'joueur_id' => 1, 'heure' => '16 h 47'], ['cachette_id' => 3, 'joueur_id' => 3, 'heure' => '11 h']]);", "$osselet = Joueur::find(3);", "@", "echo $osselet->cachettes()->orderBy('cachettes.id')->pluck('nom')->implode(', ');"], sortie: "foin" },
      indices: [
        "Il ne s'agit pas d'ajouter, ni de retirer. Il donne la liste <em>finale</em>.",
        "Ce qui n'est pas dans la liste doit partir.",
        "« Synchroniser », en plus court."
      ],
      reussite: "« La liste finale, c'est ça », dit le mur, et il range le reste. Osselet plie ses os dans le foin. On ne voit plus rien. « Lui, il est <em>vraiment</em> fort », admire Marelle.",
      trouve: "<code>attach</code> ajoute, <code>detach</code> retire, <code>sync</code> fait correspondre à la liste donnée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Le milliard, dit le foin. J'ai tout noté : qui était où, et à quelle heure. » Le cahier a une troisième colonne, <code>heure</code>. Eloquent ne la lit que si on la demande.",
      demande: "Écris la relation avec <code>Cachette</code>, en déclarant la colonne <code>heure</code> du pivot.",
      montre: ["public function cachettes()", "{", "    @", "}"],
      reponses: ["return $this->belongsToMany(Cachette::class)->withPivot('heure');", "return $this->belongsToMany(Cachette::class, 'cachette_joueur')->withPivot('heure');"],
      faux: [
        { t: "return $this->belongsToMany(Cachette::class);", non: "Le lien marche. Mais l'heure reste muette." },
        { t: "return $this->hasMany(Cachette::class)->withPivot('heure');", non: "<code>hasMany</code> n'a pas de cahier. Ici, c'est plusieurs <em>à</em> plusieurs." },
        { t: "$this->belongsToMany(Cachette::class)->withPivot('heure');", non: "La relation est bonne, mais la méthode ne la <em>rend</em> pas." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachettes', function (Blueprint $table) { $table->id(); $table->string('nom'); });", "Schema::create('cachette_joueur', function (Blueprint $table) { $table->id(); $table->foreignId('cachette_id')->constrained('cachettes'); $table->foreignId('joueur_id')->constrained('joueurs'); $table->string('heure')->nullable(); });", "// app/Models/Cachette.php", "class Cachette extends Model { }", "// app/Models/Joueur.php", "@", "// console", "DB::table('joueurs')->insert([['nom' => 'Cabriole'], ['nom' => 'Fanfare'], ['nom' => 'Osselet']]); DB::table('cachettes')->insert([['nom' => 'arrosoir'], ['nom' => 'foin'], ['nom' => 'cloche']]); DB::table('cachette_joueur')->insert([['cachette_id' => 1, 'joueur_id' => 3, 'heure' => '10 h'], ['cachette_id' => 2, 'joueur_id' => 1, 'heure' => '16 h 47'], ['cachette_id' => 3, 'joueur_id' => 3, 'heure' => '11 h']]);", "echo Joueur::find(1)->cachettes->first()->pivot->heure ?? 'aucune heure';"], sortie: "16 h 47" },
      indices: [
        "La même relation qu'au début, et un mot de plus au bout.",
        "« Avec le pivot », en anglais, tout collé.",
        "<code>return $this->belongsToMany(…)->with…('…');</code>"
      ],
      reussite: "16 h 43. Deux noms étaient encore au pied du mur. Patience, et un autre, illisible : la page est brûlée. « C'est lui qui l'a dit, souffle Osselet. Le plus grand de nous tous. »"
    }
  ],
  fin: "« Il avait une voix à plier les arbres. C'était le plus grand dragon de Valbraise. » Un silence. Puis une petite voix, à tes pieds. « C'était moi », dit Tison. Tout le monde éclate de rire. Même le foin. Même toi. Tison ouvre la bouche, la referme, et regarde ses pattes.",
  acquis: "Tu sais relier plusieurs lignes à plusieurs autres, et lire ce que note le pivot.",
  suite: "D'habitude, il insiste. Il crie qu'il était immense, et qu'on verra bien. Pas cette fois. Mais tu n'as pas le temps d'y penser : Osselet a sorti un caillou de son foin. Une griffe y a fondu sa marque, large comme une assiette. « Il est revenu, dit-il. Plusieurs fois. »"
};
