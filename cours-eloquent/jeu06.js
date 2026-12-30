/* Leçon 6 — « Compte jusqu'à un milliard », épisode 6 : update de masse, delete, SoftDeletes, onlyTrashed.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Sous tous les lits",
  decor: "compte-lits",
  decorFin: "compte-gouter",
  avant: "Elle s'appelle Patience. Elle compte, les yeux fermés. Trois dragons se cachent quelque part, depuis 317 ans.",
  debut: "On a cherché sous les lits, dans les puits, dans la soupe. Rien. « Ils sont <em>vraiment</em> forts », dit Marelle. Tu retournes au mur. Au bout des lignes, il y a une dernière colonne, que personne n'avait lue : <code>deleted_at</code>. « On devrait rentrer, dit Tison. J'ai froid. » C'est un dragon. Il n'a jamais froid.",
  but: "Découvre où sont passés les trois autres.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, une injustice à réparer. Quarante affiches, dans tout le village, crient : LE COMPTEUR ARRIVE ! Elle a un nom, maintenant. Dame Pouce tient l'éponge. Elle préférerait ne la passer qu'une fois.",
      demande: "Quelle ligne les corrige toutes, en un seul <code>UPDATE</code> ?",
      montre: ["// 40 affiches disent « Le Compteur », une autre cherche un chat", "@"],
      choix: [
        { t: "Affiche::where('nom', 'Le Compteur')->update(['nom' => 'Patience']);", oui: true },
        { t: "Affiche::firstWhere('nom', 'Le Compteur')->update(['nom' => 'Patience']);", non: "Une seule affiche. Il en resterait trente-neuf." },
        { t: "Affiche::where('nom', 'Le Compteur')->save(['nom' => 'Patience']);", non: "<code>save</code> est le geste d'un objet. Ici, on tient une requête." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('affiches', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Affiche.php", "protected $fillable = ['nom'];", "// console", "foreach (range(1, 40) as $i) DB::table('affiches')->insert(['nom' => 'Le Compteur']); DB::table('affiches')->insert(['nom' => 'Chat perdu']);", "@", "echo Affiche::where('nom', 'Patience')->count(), ' sur ', Affiche::count();"], sortie: "40 sur 41" },
      indices: [
        "On ne charge pas les affiches une par une : on parle à la requête.",
        "D'abord <em>lesquelles</em>, ensuite <em>quoi</em>.",
        "<code>where(…)</code>, puis <code>update([…])</code>, sans rien entre les deux."
      ],
      reussite: "PATIENCE ARRIVE. Un seul coup d'éponge, quarante affiches. « On dirait que ça fait moins peur », dit une voix, dans la file des charrettes. Quelqu'un repose sa valise.",
      trouve: "Sur une requête, <code>update</code> change toutes les lignes trouvées, en un seul <code>UPDATE</code>."
    },
    {
      type: "toucher",
      recit: "Revenons à <code>deleted_at</code>. Chez les joueurs, on n'efface jamais personne. Quand quelqu'un quitte la partie, on note la date au bout de sa ligne. Un mot, dans le modèle, s'en occupe : <code>use SoftDeletes;</code>",
      demande: "Avec ce mot-là, que demande vraiment cette ligne ?",
      montre: ["$j->delete();"],
      choix: [
        { t: "DELETE FROM joueurs WHERE id = 1", non: "Ça, c'est sans le mot. La ligne disparaîtrait pour toujours." },
        { t: "UPDATE joueurs SET deleted_at = NOW() WHERE id = 1", oui: true },
        { t: "UPDATE joueurs SET nom = NULL WHERE id = 1", non: "On ne lui prend pas son nom. On note seulement quand il est parti." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->softDeletes(); $table->timestamps(); });", "// app/Models/Joueur.php", "use SoftDeletes;", "// console", "DB::table('joueurs')->insert(['nom' => 'Cabriole']);", "$j = Joueur::find(1);", "$o = ordres(function () use ($j) {", "@", "});", "echo preg_replace([\"~, updated_at = '[^']*'~\", \"~'[-: 0-9]+'~\", '~^update~', '~ set ~', '~ where ~'], ['', 'NOW()', 'UPDATE', ' SET ', ' WHERE '], $o[0]);"], sortie: "UPDATE joueurs SET deleted_at = NOW() WHERE id = 1" },
      indices: [
        "« Soft », en anglais : « en douceur ».",
        "La ligne doit rester au mur.",
        "On ne supprime donc rien : on <em>modifie</em> une colonne."
      ],
      reussite: "La ligne reste. Avec une date, au bout : celle du départ. Tu remontes la colonne du doigt. Cabriole. Fanfare. Osselet. Ils en ont une tous les trois. Tison a fermé les yeux.",
      trouve: "Avec <code>SoftDeletes</code>, <code>delete()</code> n'efface rien : il écrit une date dans <code>deleted_at</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu ajoutes le mot au modèle. Maintenant, Eloquent ne montre plus que ceux qui sont <em>encore</em> dans la partie. Tu refais l'appel. Tu connais déjà la réponse. Tu voudrais te tromper.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// joueurs", "//  id  nom       deleted_at", "//  1   Cabriole  1710-08-01", "//  2   Fanfare   1710-08-01", "//  3   Osselet   1710-08-01", "//  5   Patience", "", "class Joueur extends Model", "{", "    use SoftDeletes;", "}", "", "echo Joueur::count();"],
      reponses: ["1"],
      faux: [
        { t: "4", non: "Il y a quatre lignes au mur. Mais trois d'entre elles ont une date, au bout." },
        { t: "3", non: "Ce sont ceux qui sont partis. Le modèle, lui, compte ceux qui restent." },
        { t: "0", non: "Il reste quelqu'un. Regarde la dernière ligne." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->softDeletes(); $table->timestamps(); });", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole', 'deleted_at' => '1710-08-01 16:47:00'], ['id' => 2, 'nom' => 'Fanfare', 'deleted_at' => '1710-08-01 16:47:00'], ['id' => 3, 'nom' => 'Osselet', 'deleted_at' => '1710-08-01 16:47:00'], ['id' => 5, 'nom' => 'Patience', 'deleted_at' => null]]);", "@"] },
      indices: [
        "Une ligne qui a une date dans <code>deleted_at</code> devient invisible.",
        "Qui n'a pas de date ?",
        "Patience, et personne d'autre."
      ],
      reussite: "Une. Ils ne se cachent pas. Ils ne se sont <em>jamais</em> cachés. Elle a fermé les yeux à 16 h 43. À 16 h 47, ils étaient déjà partis.",
      trouve: "Les lignes qui ont une date dans <code>deleted_at</code> sont invisibles. Il reste 1 joueuse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Partis <em>où</em> ? Il y a une case pour ça, <code>motif</code>. Dame Pouce propose un tremblement de terre. Une guerre. Un enlèvement. Marelle ne propose rien. Elle a déjà vu ça, dans la cour.",
      demande: "Appelle les joueurs qui ont quitté la partie, et eux seulement.",
      montre: ["foreach (@ as $j) {", "    echo $j->nom . ' : ' . $j->motif . \"\\n\";", "}"],
      reponses: ["Joueur::onlyTrashed()->get()", "Joueur::withTrashed()->whereNotNull('deleted_at')->get()"],
      faux: [
        { t: "Joueur::withTrashed()->get()", non: "Ça, c'est tout le monde. Patience n'est jamais partie, elle." },
        { t: "Joueur::all()", non: "Ceux qui sont partis sont invisibles, maintenant. Tu n'appelles que Patience." },
        { t: "Joueur::trashed()->get()", non: "<code>trashed()</code> s'adresse à un seul joueur : « es-tu parti ? »" },
        { t: "Joueur::onlyTrashed()", non: "La question est prête. Il faut l'envoyer." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('motif')->default(''); $table->softDeletes(); $table->timestamps(); });", "// app/Models/Joueur.php", "use SoftDeletes;", "// console", "DB::table('joueurs')->insert([['id' => 1, 'nom' => 'Cabriole', 'motif' => 'goûter', 'deleted_at' => '1710-08-01 16:47:00'], ['id' => 2, 'nom' => 'Fanfare', 'motif' => 'goûter', 'deleted_at' => '1710-08-01 16:47:00'], ['id' => 3, 'nom' => 'Osselet', 'motif' => 'goûter', 'deleted_at' => '1710-08-01 16:47:00'], ['id' => 5, 'nom' => 'Patience', 'motif' => '', 'deleted_at' => null]]);", "@"], sortie: "Cabriole : goûter\nFanfare : goûter\nOsselet : goûter" },
      indices: [
        "« Trashed » : mis à la corbeille.",
        "<code>withTrashed</code> les ajoute aux autres. Toi, tu ne veux qu'eux.",
        "« Seulement », en anglais, collé à <code>Trashed</code>. Puis on envoie, avec <code>get()</code>."
      ],
      reussite: "<em>Goûter. Goûter. Goûter.</em> Trois fois le même mot, griffonné à la va-vite. Ce jour-là, il y avait une foire au miel, de l'autre côté de la colline. Elle ouvrait à cinq heures."
    }
  ],
  fin: "« Alors, dit Marelle, personne ne se cache ? » Personne. On a dit un milliard à Patience pour être tranquilles. Pour ne pas l'attendre. Et elle a cru que c'était pour jouer. Elle compte depuis trois cent dix-sept ans, toute contente, pour des gens partis au bout de quatre minutes.",
  acquis: "Tu sais modifier, supprimer sans effacer, et retrouver ce qui a été supprimé.",
  suite: "Dans quinze jours, elle ouvrira les yeux. Elle cherchera derrière chaque arbre, avec un grand sourire. Et il n'y aura personne. Dame Pouce lève le pouce. Tout s'arrête, trois secondes. Puis la voix reprend, et cette fois, plus personne n'en a peur. C'est bien pire."
};
