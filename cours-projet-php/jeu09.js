/* Leçon 9 — « Chut, elle dort », épisode 9 : la valeur de départ et la liste blanche, le cast vers un enum, un rôle qui n'existe pas, les trois cas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Chut, elle dort",
  titre: "Le plus gros badge",
  decor: "chut-badges",
  decorFin: "chut-toux",
  avant: "Tison a éternué : un bruit sur trois. Mme Pincelèvres revient, avec des badges.",
  debut: "Vendredi. Trois badges, dans une boîte doublée de velours. Le client loue. Le vendeur remplit les rayons. L'administrateur s'occupe des comptes. Tison tend déjà la patte vers le plus gros. « Client », dit Mme Pincelèvres. Elle a les lèvres si pincées qu'on ne les voit plus.",
  but: "Donner à chacun un rôle, et un seul, parmi trois.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On n'a pas refait la table <code>users</code> : trois mille inscrits, déjà. On lui a juste ajouté une colonne. Tison remplit sa fiche, avec application. Dans la case « rôle », il écrit <em>administrateur</em>.",
      demande: "On relit sa ligne, dans la base. Quel rôle y a-t-il ?",
      montre: ["// database/migrations/2027_07_09_ajouter_role.php", "Schema::table('users', function (Blueprint $table) {", "    $table->string('role')->default('client');", "});", "// app/Models/User.php", "class User extends Authenticatable {", "    protected $fillable = ['name', 'email', 'password'];", "}", "// console", "User::create(['name' => 'Tison', 'email' => 'tison@chut',", "    'password' => 'chut', 'role' => 'administrateur']);"],
      reponses: ["client"],
      faux: [
        { t: "administrateur", non: "Il l'a demandé. Mais <code>role</code> n'est pas sur la liste blanche : Eloquent a fait celui qui n'entend pas." },
        { t: "vendeur", non: "Personne n'a écrit ce mot-là." },
        { t: "null", non: "Cette colonne n'est jamais vide : elle a une valeur de départ." }
      ],
      preuve: { lang: "laravel", dans: ["@", "echo DB::table('users')->value('role');"] },
      indices: [
        "Regarde la liste blanche du modèle. Le rôle y est-il ?",
        "Ce qui n'y est pas est ignoré, sans un mot.",
        "La colonne prend alors sa valeur de départ."
      ],
      reussite: "<em>client</em>. Tison relit trois fois. « C'est une erreur. — Non, dit Molleton. C'est une liste blanche. » On ne se nomme pas soi-même. Même avec une couronne.",
      trouve: "<code>default('client')</code> pour tous, et <code>role</code> hors de <code>$fillable</code> : personne ne se nomme tout seul."
    },
    {
      type: "toucher", code: true,
      recit: "Dans la base, un rôle n'est qu'un mot : <code>vendeur</code>. Dans le code, on voudrait un vrai badge, qu'on ne peut pas mal écrire. C'est le travail d'un <em>cast</em>.",
      demande: "Quelle ligne change le mot en badge, à la lecture ?",
      montre: ["// app/Models/User.php", "class User extends Authenticatable", "{", "    protected $casts = [", "        @", "    ];", "}"],
      choix: [
        { t: "'role' => 'string',", non: "C'est déjà du texte. Le voilà converti en texte." },
        { t: "'role' => Role::class,", oui: true },
        { t: "'role' => Role::CLIENT,", non: "Ça, c'est <em>un</em> badge. Laravel veut savoir de quelle <em>boîte</em> ils sortent." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Enums/Role.php", "enum Role: string { case CLIENT = 'client'; case VENDEUR = 'vendeur'; case ADMINISTRATEUR = 'administrateur'; }", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "@", "// console", "DB::table('users')->insert(['name' => 'Molleton', 'email' => 'm@chut', 'password' => 'x', 'role' => 'vendeur']);", "echo User::first()->role instanceof Role ? 'un vrai badge' : 'un mot';"], sortie: "un vrai badge" },
      indices: [
        "On donne au cast le <em>type</em> à fabriquer.",
        "La boîte entière, pas un badge en particulier.",
        "« La classe Role », en PHP, s'écrit avec deux fois deux points."
      ],
      reussite: "Le mot entre, le badge ressort. Maître Molleton épingle le sien, en feutre, comme tout le reste. Il est vendeur depuis trente ans. Il est très ému.",
      trouve: "<code>'role' => Role::class</code> : du texte dans la base, un <em>enum</em> dans le code."
    },
    {
      type: "toucher",
      recit: "Un soir de fatigue, quelqu'un a corrigé la base à la main. Dans la colonne « rôle » de M. Duvet, il a écrit <code>clietn</code>.",
      demande: "Le lendemain, on lit son rôle. Que se passe-t-il ?",
      montre: ["enum Role: string {", "    case CLIENT = 'client';", "    case VENDEUR = 'vendeur';", "    case ADMINISTRATEUR = 'administrateur';", "}"],
      choix: [
        { t: "Le rôle est vide, et personne ne le sait", non: "Ce serait très Chut. Mais un enum ne laisse pas passer une chose pareille en silence." },
        { t: "PHP s'arrête : ce rôle n'existe pas", oui: true },
        { t: "PHP prend le rôle qui ressemble le plus", non: "PHP ne devine pas. Et entre nous, c'est mieux." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Enums/Role.php", "@", "// database/migrations/2027_07_09_000001_role.php", "Schema::table('users', function (Blueprint $t) { $t->string('role')->default('client'); });", "// app/Models/User.php", "class User extends Authenticatable { use HasFactory; protected $guarded = []; protected $casts = ['role' => Role::class, 'password' => 'hashed'];", "public function locations() { return $this->hasMany(Location::class, 'client_id'); } public function achats() { return $this->hasMany(Achat::class, 'client_id'); } }", "// console", "DB::table('users')->insert(['name' => 'Duvet', 'email' => 'd@chut', 'password' => 'x', 'role' => 'clietn']);", "try { echo User::first()->role->value; } catch (\\ValueError $e) { echo 'arrêt sur ', strtok($e->getMessage(), ' '); }"], sortie: "arrêt sur \"clietn\"" },
      indices: [
        "Un enum, c'est une liste fermée.",
        "Le mot n'est pas dans la liste.",
        "PHP préfère s'arrêter plutôt que d'inventer."
      ],
      reussite: "Enfin une erreur qui parle. « Pas si fort », dit Molleton. On corrige deux lettres, et M. Duvet redevient quelqu'un.",
      trouve: "Un <em>enum</em> est une liste fermée. Ce qui n'y est pas arrête le programme."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La boîte neuve n'a qu'un badge. Chacun porte un nom, en majuscules, et cache au dos le mot qu'on rangera dans la base, en minuscules.",
      demande: "Ajoute VENDEUR, puis ADMINISTRATEUR, sur le modèle du premier.",
      montre: ["// app/Enums/Role.php", "enum Role: string", "{", "    case CLIENT = 'client';", "    @", "}"],
      reponses: ["case VENDEUR = 'vendeur';\ncase ADMINISTRATEUR = 'administrateur';"],
      faux: [
        { t: "case VENDEUR;\ncase ADMINISTRATEUR;", non: "Rien au dos ? L'enum a promis du texte : <code>: string</code>. Chaque badge doit avoir son mot." },
        { t: "case VENDEUR = vendeur;\ncase ADMINISTRATEUR = administrateur;", non: "Sans guillemets, ce ne sont pas des mots. PHP cherche des choses qui s'appelleraient ainsi." },
        { t: "case VENDEUR = 'vendeur', ADMINISTRATEUR = 'administrateur';", non: "Un badge par ligne. Chacun a droit à son <code>case</code>." },
        { t: "case VENDEUR = 'client';\ncase ADMINISTRATEUR = 'client';", non: "Trois badges, le même mot au dos. En relisant la base, impossible de savoir qui est qui. PHP refuse." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "echo implode(', ', array_map(fn ($r) => $r->value, Role::cases()));"], sortie: "client, vendeur, administrateur" },
      indices: [
        "Une ligne par badge.",
        "Le mot <code>case</code>, le nom en majuscules, un signe égal, le mot entre guillemets.",
        "Et un point-virgule à la fin de chacune."
      ],
      reussite: "Toi, tu es vendeur, comme Molleton. Mme Pincelèvres garde le troisième. Quant à Tison, il a cousu le sien sur sa couronne. À l'envers. Comme ça, on ne lit pas."
    }
  ],
  fin: "Le soir, une vieille maison lit à la colline <em>La Patience des pierres</em>. Le lecteur a sommeil : il tourne deux pages d'un coup. Quelqu'un tousse. Une toux polie, de dame. Il revient en arrière, et lit celle qui manquait. « Qui a toussé ? » demande Mme Pincelèvres, le carnet ouvert. Personne.",
  acquis: "Tu sais ajouter une colonne sans rien perdre, et enfermer les rôles dans une liste.",
  suite: "« Des badges, c'est bien, dit Molleton. Encore faut-il savoir qui les porte. » À la porte, il faudra donner un mot de passe. « À voix basse ? demande Tison. — À Chut, chuchote toute la rue, on entend <em>tout</em>. »"
};
