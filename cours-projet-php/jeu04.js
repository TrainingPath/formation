/* Leçon 4 — « Chut, elle dort », épisode 4 : le cast decimal, la liste blanche qui ignore sans rien dire, les quatre gestes, la relation belongsTo.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Un mi bémol magnifique",
  decor: "chut-orchestre",
  decorFin: "chut-mains",
  avant: "La cave a ses rayons. Un seul bocal n'a pas de fournisseur : il vient du puits, sous l'escalier.",
  debut: "Dimanche. Maestro Tacet lève sa baguette. Quatre-vingts musiciens soufflent, frottent, frappent. Pas un son. Les tambours sont en laine, les archets n'ont pas de crins. Le public suit sur la partition. À la page 12, une dame pleure. Et à la fin, trois mille paires de mains s'agitent en l'air.",
  but: "Donner un modèle à chaque silence, et lui trouver sa famille.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Un mi bémol magnifique », chuchote une voisine. De retour au comptoir : chaque table a son <em>modèle</em>. Celui-ci s'appelle <code>Silence</code>, au singulier, et il trouve tout seul la table <code>silences</code>.",
      demande: "Qu'est-ce qui s'affiche, au centime près ?",
      montre: ["// app/Models/Silence.php", "protected $fillable = ['titre', 'prix_location'];", "protected $casts = ['prix_location' => 'decimal:2'];", "// console", "$silence = Silence::create(['titre' => 'Neige', 'prix_location' => 4.5]);", "echo $silence->prix_location;"],
      reponses: ["4.50"],
      faux: [
        { t: "4.5", non: "C'est ce qu'on a écrit. Mais <code>decimal:2</code> y tient : deux chiffres après la virgule, toujours." },
        { t: "4,50", non: "Sur l'étiquette, oui. PHP, lui, écrit ses nombres à l'anglaise, avec un point." },
        { t: "5", non: "Il n'arrondit pas à l'entier. <code>:2</code>, c'est le nombre de chiffres après la virgule." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "@"] },
      indices: [
        "On a rangé 4.5. Un <em>cast</em> convertit ce qu'on relit.",
        "<code>decimal:2</code> : un nombre décimal, avec deux chiffres après la virgule.",
        "Il manque un zéro."
      ],
      reussite: "4.50, comme sur l'étiquette. « Je disais donc, reprend Tison. Il ronfle. Mais il ronfle <em>si fort</em>… — Chut », fait toute la boutique. Dehors, on n'entend plus la colline. Puis si.",
      trouve: "Un <em>cast</em> convertit la colonne à la lecture. <code>decimal:2</code> : deux chiffres après la virgule."
    },
    {
      type: "toucher", code: true,
      recit: "Tison inscrit trois bocaux de <em>Silence de bibliothèque</em>. Il relit : zéro. Il recommence. Zéro. Eloquent n'a rien dit. Pas une erreur, pas un soupir.",
      demande: "Touche la ligne à compléter.",
      montre: ["// app/Models/Silence.php", "class Silence extends Model", "{", "    protected $fillable = ['titre', 'prix_location'];", "}", "// console", "$s = Silence::create(['titre' => 'Bibliothèque', 'stock_location' => 3]);", "echo $s->fresh()->stock_location;"],
      choix: [
        { t: "class Silence extends Model", non: "Le modèle a tous les pouvoirs d'Eloquent. Il ne lui manque pas d'ancêtre." },
        { t: "    protected $fillable = ['titre', 'prix_location'];", oui: true },
        { t: "$s = Silence::create(['titre' => 'Bibliothèque', 'stock_location' => 3]);", non: "Le trois est bien là. Il s'est perdu en route, à l'entrée du modèle." },
        { t: "echo $s->fresh()->stock_location;", non: "Elle lit ce qu'il y a dans la base. Ce n'est pas sa faute, si c'est zéro." }
      ],
      preuve: { lang: "laravel", corrige: "    protected $fillable = ['titre', 'prix_location', 'stock_location'];", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "@"], sortie: "3" },
      indices: [
        "Quelque part, il y a une liste de ce qui a le droit d'entrer.",
        "Le titre est entré. Le stock, non.",
        "C'est une liste blanche. Il y manque un nom."
      ],
      reussite: "« Il aurait pu le dire. — Il l'a dit, répond Molleton. À sa façon. » À Chut, même les erreurs sont discrètes. Il faut apprendre à remarquer ce qui manque.",
      trouve: "<code>$fillable</code>, la liste blanche. Une colonne qui n'y est pas est ignorée, sans un mot."
    },
    {
      type: "ordonner", code: true,
      recit: "Un silence abîmé : quelqu'un a éternué dedans, en 1904. Maître Molleton veut tout faire dans l'ordre. L'inscrire, le solder à trois feutrines, vérifier le prix <em>dans la base</em>, puis l'effacer.",
      demande: "Range les quatre gestes.",
      morceaux: ["$s = Silence::create(['titre' => 'Éternué', 'prix_location' => 4.5]);", "$s->update(['prix_location' => 3]);", "echo Silence::find(1)->prix_location;", "$s->delete();"],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Silence.php", "protected $guarded = []; protected $casts = ['prix_location' => 'decimal:2'];", "// console", "@", "echo ', puis ', Silence::count(), ' bocal';"], sortie: "3.00, puis 0 bocal" },
      indices: [
        "On ne peut rien corriger avant d'avoir créé.",
        "On vérifie le <em>nouveau</em> prix : donc après l'avoir changé.",
        "Une fois effacé, il n'y a plus rien à lire."
      ],
      reussite: "Créé, corrigé, relu, effacé. Le bocal est vide. « Santé », chuchote Molleton, par habitude.",
      trouve: "<code>create</code>, <code>find</code>, <code>update</code>, <code>delete</code> : les quatre gestes, sans une ligne de SQL."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque silence a sa famille : <em>Neige</em>, <em>Nuit</em>, <em>Gêne</em>. La table <code>silences</code> porte un <code>categorie_id</code>. Il manque au modèle la méthode qui dit à qui il appartient.",
      demande: "Écris la méthode publique categorie : un silence appartient à une Categorie.",
      montre: ["// app/Models/Silence.php", "class Silence extends Model", "{", "    protected $fillable = ['titre', 'categorie_id'];", "    @", "}"],
      reponses: ["public function categorie()\n{\n    return $this->belongsTo(Categorie::class);\n}"],
      faux: [
        { t: "public function categorie()\n{\n    return $this->hasMany(Categorie::class);\n}", non: "Un silence avec <em>plusieurs</em> familles ? C'est l'inverse : une famille a plusieurs silences." },
        { t: "public function categorie()\n{\n    $this->belongsTo(Categorie::class);\n}", non: "Il a trouvé la famille, et il n'en parle à personne. Il manque <code>return</code>." },
        { t: "public function categories()\n{\n    return $this->belongsTo(Categorie::class);\n}", non: "Une seule famille, au singulier. C'est ce nom-là qu'on lira ensuite : <code>$silence->categorie</code>." },
        { t: "public function categorie()\n{\n    return belongsTo(Categorie::class);\n}", non: "<em>Qui</em> appartient ? Le silence lui-même. En PHP, il se nomme <code>$this</code>." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/2027_07_03_000001_comptoir.php", "Schema::create('categories', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('fournisseurs', function (Blueprint $t) { $t->id(); $t->string('nom'); $t->timestamps(); });", "Schema::create('silences', function (Blueprint $t) { $t->id(); $t->string('titre'); $t->decimal('prix_achat', 6, 2)->default(40); $t->decimal('prix_location', 6, 2)->default(4.5); $t->unsignedInteger('stock_vente')->default(0); $t->unsignedInteger('stock_location')->default(0); $t->foreignId('categorie_id')->nullable()->constrained(); $t->foreignId('fournisseur_id')->nullable()->constrained(); $t->timestamps(); });", "Schema::create('locations', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_debut')->nullable(); $t->unsignedInteger('nb_jours')->default(7); $t->timestamps(); });", "Schema::create('achats', function (Blueprint $t) { $t->id(); $t->foreignId('client_id')->constrained('users'); $t->foreignId('silence_id')->constrained(); $t->dateTime('date_achat')->nullable(); $t->decimal('montant', 6, 2); $t->timestamps(); });", "// app/Models/Categorie.php", "protected $guarded = []; public function silences() { return $this->hasMany(Silence::class); }", "@", "// console", "Categorie::create(['nom' => 'Neige']); Categorie::create(['nom' => 'Nuit']); Silence::create(['titre' => 'Lac gelé', 'categorie_id' => 2]);", "echo Silence::find(1)->categorie->nom;"], sortie: "Nuit" },
      indices: [
        "« Appartient à », en anglais, en deux mots collés.",
        "La clé étrangère est du côté du silence : c'est lui qui appartient.",
        "<code>return $this->…(Categorie::class);</code>, dans une méthode publique au bon nom."
      ],
      reussite: "« Et le Grand Silence, demande Tison, il est de quelle famille ? » Maître Molleton cherche longtemps dans ses tiroirs. « Il faudrait <em>lui</em> demander », dit-il. À qui, il ne le dit pas."
    }
  ],
  fin: "Après le concert, Maestro Tacet range sa baguette dans du coton. « Vous n'avez jamais eu envie de les <em>entendre</em> ? » demande Tison. Le Maestro blêmit. « Personne ne les a jamais entendus, dit-il. Eux non plus. » Derrière lui, la colline respire. Exactement en mesure.",
  acquis: "Tu sais créer, lire, corriger, effacer, et relier un modèle à un autre.",
  suite: "Lundi, la boutique ouvre pour de bon. Devant la porte, un couple, des cernes jusqu'au menton. Entre eux, un berceau. Dedans, Clairon, huit mois, prend une très, <em>très</em> grande inspiration. « Vite », chuchote le père."
};
