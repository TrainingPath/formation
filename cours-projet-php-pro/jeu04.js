/* Leçon 4 — « Qui a mangé l'âge du capitaine ? », épisode 4 : unique(), migrer deux fois, une fabrique qui en appelle une autre, une clé étrangère qui protège.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Sous cloche",
  decor: "age-grands-ages",
  decorFin: "age-paillasson",
  avant: "La tortue a dit son premier mot. Et sur la place, un très vieux monsieur, que personne ne connaît, joue à la marelle avec un cartable.",
  debut: "Mercredi. Le monsieur à la marelle a disparu. C'est sûrement écrit dans le cahier, quelque part entre deux taches de beurre. Tu recopies tout dans de vraies tables : les rayons, les âges, leurs prix, leurs stocks. Frangipane dicte. Elle a la bouche pleine.",
  but: "Des tables solides, que l'on peut refaire à l'identique.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Deux étagères portent la même étiquette, <em>Grands âges</em>. Sur l'une, douze gâteaux sous cloche. Sur l'autre, une araignée. Elle y tient beaucoup. Deux rayons ne doivent plus jamais avoir le même nom.",
      demande: "Complète la ligne du nom.",
      montre: ["Schema::create('categories', function (Blueprint $t) {", "    $t->id();", "    $t->string('nom', 100)@;", "    $t->timestamps();", "});"],
      reponses: ["->unique()"],
      faux: [
        { t: "->index()", non: "Un répertoire trié : on trouve plus vite. Mais deux fois le même nom, il veut bien." },
        { t: "->primary()", non: "La table a déjà une clé : son numéro. Elle n'en veut pas une deuxième." },
        { t: "->unique", non: "C'est une méthode. Sans ses parenthèses, elle ne se lance pas, et personne ne te prévient." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "@", "// app/Models/Categorie.php", "protected $guarded = [];", "// console", "foreach (['Enfances', 'Grands âges', 'Grands âges'] as $n) try { Categorie::create(['nom' => $n]); echo \"$n : bienvenue\\n\"; } catch (Exception $e) { echo \"$n : déjà pris\\n\"; }"], sortie: "Enfances : bienvenue\nGrands âges : bienvenue\nGrands âges : déjà pris" },
      indices: [
        "On accroche une exigence de plus au bout de la colonne, avec une flèche.",
        "Un seul de chaque. Comment dit-on cela d'un objet qui n'a pas de double ?",
        "Le mot est le même en anglais et en français. N'oublie pas les parenthèses."
      ],
      reussite: "L'araignée garde l'étagère, et perd l'étiquette. Elle boude. Il lui reste trois autres coins.",
      trouve: "<code>unique()</code> : la base refuse deux lignes qui ont la même valeur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et si je lance la recette deux fois ? demande Frangipane. J'aurai deux boutiques ? » Laravel note chaque migration jouée dans une table, qui s'appelle justement <code>migrations</code>. Il y a trois fichiers : les clients, les rayons, les âges.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["Artisan::call('migrate');", "echo DB::table('migrations')->count(), ' ';", "", "Artisan::call('migrate');", "echo DB::table('migrations')->count();"],
      reponses: ["3 3"],
      faux: [
        { t: "3 6", non: "Il ne rejoue jamais ce qui est déjà noté. Sinon, à quoi bon noter ?" },
        { t: "3 0", non: "Rien n'est effacé. La seconde fois, il lit sa liste, et se rassoit." },
        { t: "6", non: "Il y a deux <code>echo</code>, donc deux nombres." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', fn (Blueprint $t) => $t->id());", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', fn (Blueprint $t) => $t->id());", "// console", "Artisan::call('db:wipe');", "@"] },
      indices: [
        "La première fois, rien n'est noté. Il joue donc tout.",
        "La seconde fois, il compare les fichiers et sa liste.",
        "Tout y est déjà. La table a-t-elle une raison de changer ?"
      ],
      reussite: "Une seule boutique. Frangipane paraît un peu déçue. Elle avait déjà choisi les rideaux de la deuxième.",
      trouve: "<code>migrate</code> ne joue que les migrations nouvelles. On peut le relancer sans crainte."
    },
    {
      type: "toucher", code: true,
      recit: "Pour ses essais, Maître Palais veut des gâteaux en plâtre. Sa base est neuve à chaque fois : pas un rayon, pas une étagère. Et un âge sans rayon, la base n'en veut pas.",
      demande: "Que met-on pour le rayon ?",
      montre: ["// database/factories/AgeFactory.php", "class AgeFactory extends Factory", "{", "    public function definition(): array", "    {", "        return [", "            'nom' => 'Âge en plâtre',", "            'categorie_id' => @,", "        ];", "    }", "}"],
      choix: [
        { t: "1", non: "Le rayon numéro 1 ? La base est vide. Il n'y a pas de rayon numéro 1." },
        { t: "null", non: "Pas de rayon du tout : c'est justement ce qu'elle refuse." },
        { t: "Categorie::factory()", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->foreignId('categorie_id')->constrained(); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; public function categorie() { return $this->belongsTo(Categorie::class); }", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = [];", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "@", "// console", "try { $a = Age::factory()->create(); echo $a->nom, ', sur : ', $a->categorie->nom; } catch (Exception $e) { echo 'la base refuse'; }"], sortie: "Âge en plâtre, sur : Rayon en plâtre" },
      indices: [
        "La base est vide. Il faut donc que quelqu'un fabrique aussi le rayon.",
        "Les rayons ont leur propre fabrique.",
        "Une fabrique peut en appeler une autre."
      ],
      reussite: "Un gâteau en plâtre, sur une étagère en plâtre. Maître Palais en croque un quand même. Par conscience.",
      trouve: "Une fabrique peut en appeler une autre : <code>Categorie::factory()</code> crée le rayon qu'il faut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "M. Demi, le comptable, fait tout à moitié, sauf les économies. « Les Grands âges ne se louent jamais. Jetez-moi ce rayon. » Douze gâteaux attendent sous leur cloche. « Ce sont les meilleurs, dit Frangipane. Ils ont eu le temps. »",
      demande: "Relie chaque âge à son rayon, par categorie_id, et empêche de jeter un rayon encore plein.",
      montre: ["Schema::create('ages', function (Blueprint $t) {", "    $t->id();", "    $t->string('nom', 200);", "    @", "    $t->timestamps();", "});"],
      reponses: ["$t->foreignId('categorie_id')->constrained()->restrictOnDelete();"],
      faux: [
        { t: "$t->foreignId('categorie_id')->constrained()->cascadeOnDelete();", non: "On jette l'étagère, et les gâteaux avec. C'est exactement ce que voulait M. Demi." },
        { t: "$t->foreignId('categorie_id');", non: "Un numéro, sans lien. On peut jeter le rayon : les gâteaux restent en l'air." },
        { t: "$t->foreignId('categorie_id')->restrictOnDelete();", non: "L'interdiction s'accroche à un lien, et il n'y en a pas : il manque <code>constrained()</code>." },
        { t: "$t->foreignId('categorie_id')->constrained();", marche: true, non: "La base refuserait déjà. Mais écris-le en toutes lettres : dans six mois, on saura que c'était voulu." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "// database/migrations/2027_08_04_000002_ages.php", "@", "// app/Models/Age.php", "protected $guarded = [];", "// app/Models/Categorie.php", "protected $guarded = [];", "// console", "$plein = Categorie::create(['nom' => 'Grands âges']); $vide = Categorie::create(['nom' => 'Araignée']); Age::create(['nom' => 'Quatre-vingts ans', 'categorie_id' => $plein->id]);", "foreach ([$plein, $vide] as $r) try { $r->delete(); echo \"$r->nom : jeté\\n\"; } catch (Exception $e) { echo \"$r->nom : la base refuse\\n\"; }", "echo Age::count(), ' gâteau';"], sortie: "Grands âges : la base refuse\nAraignée : jeté\n1 gâteau" },
      indices: [
        "Trois maillons : la colonne, le lien, l'interdiction.",
        "<code>foreignId</code> crée la colonne, <code>constrained()</code> le lien.",
        "Le dernier maillon dit ce qui est défendu <em>à la suppression</em> : <code>restrict…</code>"
      ],
      reussite: "M. Demi tire sur l'étagère. La base dit non. Il tire encore, à moitié. Non. Les douze gâteaux n'ont pas bougé d'une miette."
    }
  ],
  fin: "Le cahier est recopié. Sous une tache de confiture, une ligne : <em>quatre-vingts ans, loués mercredi dernier. Nom : A. Payé en billes.</em> « Un voleur qui paie en billes, dit Frangipane. Ce sont les pires. » À la fenêtre, la tortue regarde passer les pédalos. À chaque pédalo, elle salue.",
  acquis: "Tu sais écrire des tables que la base protège, et les refaire à l'identique.",
  suite: "On sonne. Personne. Sur le paillasson, un gâteau de quatre-vingts bougies, éteintes, avec trois billes et un mot : <em>Merci. À mercredi. A.</em> Tison se cache derrière toi. « Il sait où on habite. »"
};
