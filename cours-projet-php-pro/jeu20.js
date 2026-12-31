/* Leçon 20 — « Qui a mangé l'âge du capitaine ? », épisode 20 : le journal après la transaction, LOG_CHANNEL=stderr, renommer en trois sorties, garder les lignes sans le nom.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Soixante-dix-neuf étés",
  decor: "age-aveu",
  decorFin: "age-fours",
  avant: "« Boîte 42. Objet : droit à l'oubli. Je vous prie d'effacer mon âge. » C'est signé Clapot.",
  debut: "Vendredi. « C'était moi », dit le capitaine. Personne ne crie. « À quatre-vingts ans, on rend sa casquette. Alors, une nuit, j'ai sorti mon âge pour le jeter au lac. Elle a fini sa laitue, et elle l'a mangé. Puis elle m'a regardé, comme si elle me connaissait depuis toujours. »",
  but: "Rendre un âge, tenir un journal honnête, et protéger quelqu'un.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Depuis, j'ai quelqu'un de mon âge à qui parler. » On lui rendra le sien demain. Mais il faudra noter juste. Hier, le journal a dit « rendu », et la base avait tout annulé, une seconde après.",
      demande: "Où écrit-on dans le journal ?",
      montre: ["public function rendre(Boite $boite): void", "{", "    @", "}"],
      choix: [
        { t: "Log::info('rendu', ['boite' => $boite->id]);\nDB::transaction(function () use ($boite) {\n    $boite->update(['bougies' => 79]);\n});", non: "Tu notes avant d'essayer. C'est de l'optimisme, pas un journal." },
        { t: "DB::transaction(function () use ($boite) {\n    $boite->update(['bougies' => 79]);\n    Log::info('rendu', ['boite' => $boite->id]);\n});", non: "Trop tôt encore : c'est au moment de valider que la base peut tout refuser. Et le journal, lui, ne s'annule pas." },
        { t: "DB::transaction(function () use ($boite) {\n    $boite->update(['bougies' => 79]);\n});\nLog::info('rendu', ['boite' => $boite->id]);", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_20_000001_boites.php", "Schema::create('boites', function (Blueprint $t) { $t->id(); $t->unsignedInteger('bougies')->nullable(); $t->timestamps(); });", "DB::unprepared('CREATE TABLE sceaux (client INTEGER REFERENCES users(id) DEFERRABLE INITIALLY DEFERRED); CREATE TRIGGER t AFTER UPDATE ON boites WHEN NEW.id = 2 BEGIN INSERT INTO sceaux VALUES (999); END');", "// app/Models/Boite.php", "protected $guarded = [];", "// app/Services/BoiteService.php", "@", "// console", "foreach ([1, 2] as $n) { $b = Boite::create([]); try { (new BoiteService)->rendre($b); } catch (Exception $e) { } } DB::purge();", "echo Boite::whereNotNull('bougies')->count(), ' âge rendu, ', substr_count(@file_get_contents('storage/logs/laravel.log'), 'rendu'), ' ligne au journal';"], sortie: "1 âge rendu, 1 ligne au journal" },
      indices: [
        "Le journal ne sait pas revenir en arrière. La base, si.",
        "Il faut donc attendre que plus rien ne puisse être annulé.",
        "Quand la transaction est-elle vraiment finie ? Après ses accolades."
      ],
      reussite: "Le journal ne note plus que ce qui a eu lieu. « C'est plus reposant », dit l'huissier, qui en a lu d'autres.",
      trouve: "On écrit au journal <em>après</em> la transaction, quand plus rien ne peut être annulé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et où va-t-il, ce journal ? Dans un fichier, au fond du conteneur. Le jour où l'on change de boîte, il part avec l'ancienne. Il vaut mieux parler tout haut : Docker écoute la sortie d'erreurs, et garde tout.",
      demande: "Envoie le journal sur cette sortie-là.",
      montre: ["# .env", "APP_ENV=production", "@"],
      reponses: ["LOG_CHANNEL=stderr"],
      faux: [
        { t: "LOG_CHANNEL=single", non: "Un fichier, dans la boîte. On jette la boîte, on jette l'histoire." },
        { t: "LOG_LEVEL=stderr", non: "Le niveau, c'est <em>combien</em> on en dit. Pas <em>où</em> on le dit." },
        { t: "LOG_CHANNEL=docker", non: "Laravel ne connaît pas ce canal-là. Docker écoute, mais c'est à nous de parler au bon endroit." }
      ],
      preuve: { lang: "bash", dans: ["@", "# terminal", "composer create-project laravel/laravel boutique > /dev/null; cat .env >> boutique/.env; cd boutique", "echo '<?php Illuminate\\Support\\Facades\\Artisan::command(\"noter\", fn () => Illuminate\\Support\\Facades\\Log::info(\"boite 42 rendue\"));' > routes/console.php", "php artisan noter 2>&1 > /dev/null | grep -o \"boite 42 rendue\" || echo \"Docker n'a rien entendu\""], sortie: "boite 42 rendue" },
      indices: [
        "Laravel appelle « canal » l'endroit où part son journal.",
        "La variable est faite de deux mots : <code>LOG</code>, et le mot anglais pour « canal ».",
        "La sortie d'erreurs : <em>standard error</em>, en six lettres."
      ],
      reussite: "Le journal parle tout haut. Le baron le trouve passionnant. Le soir, il en lit des passages à ses chevaliers.",
      trouve: "Dans un conteneur, le journal sort par <code>stderr</code>. C'est Docker qui garde."
    },
    {
      type: "ordonner",
      recit: "« Et si, demain, ça se passe mal ? » demande Frangipane. On remettra la version d'hier, en cinq minutes. Il faut donc qu'elle sache encore lire la base. Renommer une colonne, par exemple, se fait en trois sorties.",
      demande: "Range les trois sorties.",
      morceaux: ["Ajouter la nouvelle colonne, sans toucher à l'ancienne", "Faire passer tout le code à la nouvelle colonne", "Supprimer l'ancienne, dont plus personne ne se sert"],
      indices: [
        "À chaque marche, le code d'hier doit encore trouver ce qu'il cherche.",
        "On ne peut pas se servir d'une colonne qui n'existe pas encore.",
        "Et l'on n'enlève l'ancienne que lorsque plus personne ne la regarde."
      ],
      reussite: "À chaque marche, on peut redescendre d'une. « Comme avec un escalier », dit Tison. « Ou comme avec l'âge », dit le capitaine. Il sourit un peu.",
      trouve: "Ajouter, basculer, supprimer. À chaque sortie, la version d'avant marche encore."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le capitaine retire sa demande. Il en fait une autre. « Dans le registre, effacez <em>son</em> nom à elle. Elle n'y est pour rien. » On garde les lignes, pour les comptes. On retire seulement qui.",
      demande: "Dans les Location dont client_id est celui de $vitesse, mets client_id à null.",
      montre: ["DB::transaction(function () use ($vitesse) {", "    @", "});"],
      reponses: ["Location::where('client_id', $vitesse->id)->update(['client_id' => null]);", "$vitesse->locations()->update(['client_id' => null]);"],
      faux: [
        { t: "Location::where('client_id', $vitesse->id)->delete();", non: "Le nom s'en va, et les lignes avec. À la fin de l'année, les comptes ne tomberont plus juste." },
        { t: "Location::query()->update(['client_id' => null]);", non: "Toute la ville devient anonyme d'un coup. On ne sait plus qui doit rendre quoi." },
        { t: "$vitesse->delete();", non: "La base refuse : des lignes portent encore son numéro. Et ce n'est pas la tortue qu'on veut effacer." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_08_04_000001_rayons.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom', 100)->unique(); $t->timestamps(); });", "// app/Models/Categorie.php", "use HasFactory; protected $guarded = []; public function ages() { return $this->hasMany(Age::class); }", "// database/factories/CategorieFactory.php", "class CategorieFactory extends Factory { protected $model = \\App\\Models\\Categorie::class; public function definition(): array { return ['nom' => 'Rayon en plâtre']; } }", "// database/migrations/2027_08_04_000002_ages.php", "Schema::create('ages', function (Blueprint $t) { $t->id(); $t->string('nom', 200); $t->unsignedInteger('bougies')->default(20); $t->decimal('prix_achat', 6, 2)->default(80); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained()->restrictOnDelete(); $t->index('nom'); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->nullable()->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('age_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Age.php", "use HasFactory; protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2', 'prix_achat' => 'decimal:2', 'stock_location' => 'integer', 'stock_vente' => 'integer'];", "public function categorie() { return $this->belongsTo(Categorie::class); }", "public function getEstLouableAttribute(): bool { return $this->stock_location > 0; }", "public function scopeLouables($q) { return $q->where('stock_location', '>', 0); }", "// app/Models/Location.php", "protected $guarded = []; public function age() { return $this->belongsTo(Age::class); }", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; public function locations() { return $this->hasMany(Location::class, 'client_id'); } }", "// console", "[$vitesse, $autre] = User::factory()->count(2)->create(); $a = Age::create(['nom' => 'x']);", "foreach ([$vitesse, $vitesse, $autre] as $qui) Location::create(['client_id' => $qui->id, 'age_id' => $a->id]);", "@", "echo Location::count(), ' lignes, dont ', Location::whereNull('client_id')->count(), ' sans nom ; ', User::count(), ' clientes';"], sortie: "3 lignes, dont 2 sans nom ; 2 clientes" },
      indices: [
        "On ne supprime rien : on modifie.",
        "D'abord choisir les bonnes lignes, avec <code>where</code>. Puis les changer toutes, d'un coup.",
        "<code>update</code> reçoit un tableau : la colonne, et sa nouvelle valeur. Ici, rien."
      ],
      reussite: "Les lignes sont là. Le nom n'y est plus. La tortue mâche une feuille, l'air de rien."
    }
  ],
  fin: "« Elle a trois ans, dit le capitaine. Elle avait soixante-dix-neuf étés devant elle. Je les lui ai mis derrière. » Il pose sa casquette sur le comptoir. « Demain, je reprends les miens. Tous. » La tortue s'est endormie contre son bras. Frangipane pleure dans la pâte.",
  acquis: "Tu sais tenir un journal honnête, et oublier quelqu'un sans rien casser.",
  suite: "Il rentre chez lui. Frangipane ferme la porte, allume les trois fours, et soulève la première cloche. « Les Grands âges. Il nous en reste combien ? — Douze. — Et combien sommes-nous, dans cette ville ? » Tison craque une allumette. La nuit va être longue."
};
