/* Leçon 9 — « Cap sur nulle part », épisode 9 : Eloquent, find et findOrFail, $fillable, save, create.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Cent dix-sept",
  decor: "cap-registre",
  decorFin: "cap-colonne",
  avant: "Sous la cale neuve, une vieille cale : un an de malles et de parapluies, et un registre des passagers, écrit de ta main.",
  debut: "<em>L'Éloquente</em> parle au registre, et le registre répond. Elle est faite pour cela : tu lui parles en PHP, elle lui parle en SQL. « Demande, soupire-t-elle. Sur un registre, je ne sais pas mentir. » Tu tends l'oreille. Pas un craquement.",
  but: "Lis le registre des passagers.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Un numéro, un passager. Si tu demandes un numéro qui n'existe pas, il y a deux façons de le prendre. L'une te rend <code>null</code>, et tu trébuches dessus à la ligne suivante. »",
      demande: "Que mettre, pour qu'un numéro absent donne une vraie page 404 ?",
      montre: ["public function show(int $id)", "{", "    $p = Passager::@($id);", "    return $p->nom;", "}"],
      choix: [
        { t: "find", non: "Elle te rend <code>null</code>, et tu demandes son nom à personne. Le navire s'arrête : erreur 500." },
        { t: "findOrFail", oui: true },
        { t: "all", non: "Tout le registre, d'un coup. Et quel est le nom de tout un registre ?" }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Passager.php", "protected $fillable = ['nom'];", "// app/Http/Controllers/PassagerController.php", "@", "// routes/web.php", "Route::get('/passagers/{id}', [PassagerController::class, 'show']);", "// console", "Passager::create(['nom' => 'la géante Prunelle']); Passager::create(['nom' => 'le roi Quinze-et-Demi']);", "visiter('GET /passagers/2', 'GET /passagers/400');"], sortie: "le roi Quinze-et-Demi\n404" },
      indices: [
        "« Trouve, ou bien échoue », en anglais.",
        "L'échec, ici, c'est la page 404. Elle vient toute seule.",
        "<code>findOr…</code>"
      ],
      reussite: "« Le roi Quinze-et-Demi. » Tu ne sais pas ce qu'un roi venait faire dans une cale. Le numéro quatre cents, lui, est introuvable, et il le dit très proprement.",
      trouve: "<code>find($id)</code> rend la ligne, ou <code>null</code>. <code>findOrFail($id)</code> rend la ligne, ou une page 404."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une mouette apporte une fiche déjà remplie, « pour gagner du temps. G. » Il y a ajouté une case que personne n'avait demandée. Le modèle, lui, a une liste blanche : <code>$fillable</code>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Passager extends Model", "{", "    protected $fillable = ['nom', 'destination'];", "}", "", "$p = Passager::create(['nom' => 'Bigorneau', 'prince' => true]);", "echo $p->prince ? 'Votre Altesse !' : 'Bonjour, petit.';"],
      reponses: ["Bonjour, petit."],
      faux: [
        { t: "Votre Altesse !", non: "<code>prince</code> n'est pas dans la liste blanche. Cette case-là tombe à l'eau, sans un bruit." },
        { t: "Bigorneau", non: "On n'affiche pas son nom, mais l'une des deux phrases de la dernière ligne." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('destination')->nullable(); $table->boolean('prince')->default(false); $table->timestamps(); });", "// console", "@"] },
      indices: [
        "Regarde quelles colonnes ont le droit d'être remplies d'un coup.",
        "Deux noms dans la liste blanche. Trois cases dans la vraie vie.",
        "Une case ignorée reste vide, et vide veut dire « faux »."
      ],
      reussite: "La case « prince » a coulé, sans un bruit. « Dommage, dit Graticule, de loin. C'était pour vous rendre service. » Bigorneau s'est glissé sous ton manteau. Il tremble un peu.",
      trouve: "<code>$fillable</code> : les seules colonnes qu'on peut remplir en bloc. Le reste est ignoré."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une ligne est mal orthographiée : « la <em>jéante</em> Prunelle ». Tu la corriges. Tison referme le registre, satisfait. « Attends, dit <em>L'Éloquente</em>. Tu ne l'as corrigée que dans ta main. »",
      demande: "Quelle ligne manque ?",
      montre: ["$p = Passager::find(1);", "$p->nom = 'la géante Prunelle';", "@"],
      reponses: ["$p->save();", "$p->update();"],
      faux: [
        { t: "Passager::save();", non: "Le registre entier ? C'est cette fiche-là qu'on enregistre, celle que tu tiens." },
        { t: "$p->create();", non: "Une deuxième fiche, et toute vide ? Celle-ci existe déjà. On la <em>garde</em>." },
        { t: "save($p);", non: "Personne ne s'appelle <code>save</code> tout court, à bord. C'est la fiche qui sait s'enregistrer." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Passager.php", "protected $fillable = ['nom'];", "// console", "Passager::create(['nom' => 'la jéante Prunelle']);", "@", "echo Passager::find(1)->nom;"], sortie: "la géante Prunelle" },
      indices: [
        "Changer l'objet ne change pas la base.",
        "Il faut lui dire de s'enregistrer. En anglais, quatre lettres.",
        "<code>$p->…();</code>"
      ],
      reussite: "Voilà. Prunelle est une géante avec un g. Dans la marge, tu retrouves un petit dessin : elle, toute souriante, qui tient le navire dans le creux de sa main. C'est toi qui dessines comme ça.",
      trouve: "Modifier une ligne : <code>find</code>, changer la propriété, puis <code>save()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Bigorneau veut être dans le registre, lui aussi. Avec les autres. « À la plume, s'il vous plaît. » Pour la case « destination », il n'hésite pas une seconde.",
      demande: "Crée le <code>Passager</code> : <code>nom</code> « Bigorneau », <code>destination</code> « nulle part ».",
      montre: ["$p = @;"],
      reponses: ["Passager::create(['nom' => 'Bigorneau', 'destination' => 'nulle part'])", "Passager::create(['destination' => 'nulle part', 'nom' => 'Bigorneau'])", "Passager::create(['nom' => 'Bigorneau', 'destination' => 'nulle part',])"],
      faux: [
        { t: "new Passager(['nom' => 'Bigorneau', 'destination' => 'nulle part'])", non: "Il existe, mais seulement dans ta main. Il n'a pas de numéro." },
        { t: "Passager::create('Bigorneau', 'nulle part')", non: "Deux textes, sans étiquette. Il faut un tableau : la colonne, une flèche, la valeur." },
        { t: "Passager::find('Bigorneau')", non: "Tu le cherches, alors qu'il est devant toi, la plume dans la nageoire." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('destination')->nullable(); $table->timestamps(); });", "// app/Models/Passager.php", "protected $fillable = ['nom', 'destination'];", "// console", "foreach (range(1, 116) as $i) DB::table('passagers')->insert(['nom' => \"n° $i\"]);", "@", "echo 'n° ', $p->id, ' : ', $p->nom, ', ', $p->destination;"], sortie: "n° 117 : Bigorneau, nulle part" },
      indices: [
        "Le modèle, <code>::</code>, puis « créer » en anglais.",
        "Entre les parenthèses, un tableau : chaque colonne, et sa valeur.",
        "<code>Passager::create(['nom' => …, 'destination' => …])</code>"
      ],
      reussite: "« Numéro cent dix-sept », dit <em>L'Éloquente</em>. Il signe, en tirant la langue. Cent dix-sept. Tu remontes la colonne du doigt. Il y en a donc cent seize avant lui."
    }
  ],
  fin: "Une géante. Des jumeaux. Un fantôme, un roi, deux dragons savants. Cent seize personnes sont montées à bord, en un an. Tu cherches la page de celles qui en sont descendues, dans un port, n'importe lequel. Tu tournes les feuilles. Tu les tournes encore. Il n'y a pas de page.",
  acquis: "Tu sais créer, lire et modifier des lignes avec un modèle Eloquent, et protéger les colonnes.",
  suite: "« Zéro ? dit Tison. Personne n'est descendu ? » Vous regardez la mer, tous les deux, par-dessus bord. Elle est très profonde, par ici. « Il faut poser la question autrement, dit-il, et sa voix tremble un peu. Mieux. Avec des <em>conditions</em>. »"
};
