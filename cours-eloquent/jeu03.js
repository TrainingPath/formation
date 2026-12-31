/* Leçon 3 — « Compte jusqu'à un milliard », épisode 3 : protected $table, $fillable, l'assignation de masse.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Le bas de la page",
  decor: "compte-cailloux",
  decorFin: "compte-trappe",
  avant: "C'est une partie de cache-cache. Et quelqu'un a dit à la voix de compter jusqu'à un milliard, au lieu de vingt.",
  debut: "Des cailloux blancs font le tour du mur. Marelle les pose elle-même, un par jour. Elle a sept ans et deux genoux écorchés. « C'est pour retrouver le chemin, quand je vais lui parler. — Parler à <em>qui</em> ? — Ben, à elle. » Tison s'étrangle avec rien du tout.",
  but: "Apprends à ton modèle où regarder, et qui a le droit d'y écrire quoi.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque caillou est noté sur le mur. Tu crées un modèle, <code>Caillou</code>. Il cherche la table <code>caillous</code>, et revient les pattes vides. « Bijou, caillou, chou, genou… récite Marelle. Il ne connaît pas la chanson ? »",
      demande: "Quelle ligne lui montre la bonne table ?",
      montre: ["// app/Models/Caillou.php", "class Caillou extends Model", "{", "    @", "}"],
      choix: [
        { t: "protected $fillable = ['cailloux'];", non: "Cette ligne-là dit quelles cases on a le droit de remplir. Lui, il cherche une table." },
        { t: "protected $table = 'cailloux';", oui: true },
        { t: "protected $primaryKey = 'cailloux';", non: "La clé primaire est une colonne. Ici, c'est la table entière qu'il ne trouve pas." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cailloux', function (Blueprint $table) { $table->id(); $table->string('lieu'); $table->string('couleur'); $table->timestamps(); });", "@", "// console", "DB::table('cailloux')->insert(['lieu' => 'le puits', 'couleur' => 'blanc']);", "echo Caillou::find(1)->lieu;"], sortie: "le puits" },
      indices: [
        "La convention se trompe. Il faut lui donner le vrai nom.",
        "Quelle propriété parle d'une table ?",
        "« Table » se dit pareil en anglais."
      ],
      reussite: "Il la trouve du premier coup. Bijou, caillou, chou, genou, hibou, joujou, pou : sept mots que l'anglais ne devine pas. On ne les lui apprend pas. On lui montre la table.",
      trouve: "Quand la convention se trompe, <code>protected $table</code> donne le vrai nom de la table."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la cour, les grands ont inscrit Marelle à leur partie. Ils ont rempli la fiche à sa place, toutes les cases d'un coup, en pouffant. <code>Joueur::create</code> a tout pris, sans regarder.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Joueur extends Model", "{", "    protected $fillable = ['nom', 'compte'];", "}", "", "$j = Joueur::create(['nom' => 'Marelle', 'compte' => true]);", "echo $j->compte ? 'Compte !' : 'Va te cacher !';"],
      reponses: ["Compte !"],
      faux: [
        { t: "Va te cacher !", non: "Ce serait gentil. Mais <code>compte</code> est sur la liste : ils ont coché la case pour elle." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->boolean('compte')->default(false); $table->timestamps(); });", "// console", "@"] },
      indices: [
        "<code>create</code> remplit les colonnes que <code>$fillable</code> autorise.",
        "<code>compte</code> fait partie de la liste.",
        "La case vaut donc <code>true</code>. Que dit le programme, alors ?"
      ],
      reussite: "« Compte jusqu'à mille ! » crient-ils. Marelle met la tête contre l'arbre. Eux filent se baigner. « Allez la chercher », dit Tison. Il a une drôle de voix. « Tout de suite. S'il vous plaît. »",
      trouve: "<code>create</code> remplit toutes les colonnes permises par <code>$fillable</code>, même celles qu'on n'aurait pas dû proposer."
    },
    {
      type: "toucher", code: true,
      recit: "« Personne ne devrait pouvoir choisir ça <em>pour</em> quelqu'un », dit Dame Pouce. Tu ouvres le modèle <code>Joueur</code>. Le bas de la page est noir de suie. « Il n'y a jamais rien, en bas des pages », dit Tison.",
      demande: "Un formulaire ne doit plus jamais pouvoir toucher à <code>compte</code>. Quelle ligne ?",
      montre: ["class Joueur extends Model", "{", "    @", "}", "", "$j = Joueur::create(['nom' => 'Marelle', 'compte' => true]);", "echo $j->compte ? 'Compte !' : 'Va te cacher !';"],
      choix: [
        { t: "protected $guarded = [];", non: "Rien n'est interdit : toutes les cases leur sont ouvertes." },
        { t: "protected $fillable = ['compte'];", non: "C'est justement la seule case qu'il fallait leur retirer." },
        { t: "protected $fillable = ['nom'];", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('joueurs', function (Blueprint $table) { $table->id(); $table->string('nom')->default(''); $table->boolean('compte')->default(false); $table->timestamps(); });", "// console", "@"], sortie: "Va te cacher !" },
      indices: [
        "Une liste blanche : seuls les invités entrent.",
        "Qu'est-ce qu'on a le droit d'écrire sur une fiche d'inscription ?",
        "Son nom. Et c'est tout."
      ],
      reussite: "« Va te cacher ! » dit le mur. Marelle regarde la cour vide. « Où ça ? Il n'y a plus personne pour chercher. »",
      trouve: "<code>$fillable</code> est une liste blanche : tout ce qui n'y est pas est ignoré."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle ramasse un caillou. « C'est pas grave. Moi, j'ai quelqu'un. » Elle le pose un pas plus loin que les autres. Il faut l'écrire sur le mur. Le modèle, d'un bout à l'autre, cette fois.",
      demande: "Complète le modèle : la table <code>cailloux</code>, et seules <code>lieu</code> et <code>couleur</code> remplissables.",
      montre: ["// app/Models/Caillou.php", "class Caillou extends Model", "{", "    @", "}"],
      reponses: ["protected $table = 'cailloux';\nprotected $fillable = ['lieu', 'couleur'];", "protected $table = 'cailloux';\nprotected $fillable = ['couleur', 'lieu'];", "protected $fillable = ['lieu', 'couleur'];\nprotected $table = 'cailloux';", "protected $fillable = ['couleur', 'lieu'];\nprotected $table = 'cailloux';"],
      faux: [
        { t: "protected $fillable = ['lieu', 'couleur'];", non: "Il va encore chercher <code>caillous</code>." },
        { t: "protected $table = 'cailloux';", non: "Il trouve la table, mais il n'ose rien y écrire : sa liste blanche est vide." },
        { t: "protected $table = 'cailloux';\nprotected $fillable = ['lieu'];", non: "Et la couleur ? Elle serait ignorée, sans un mot." },
        { t: "protected $table = 'cailloux';\nprotected $fillable = 'lieu', 'couleur';", non: "En PHP, une liste tient entre des crochets." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cailloux', function (Blueprint $table) { $table->id(); $table->string('lieu'); $table->string('couleur')->nullable(); $table->timestamps(); });", "@", "// console", "$c = Caillou::create(['id' => 99, 'lieu' => 'derrière le mur', 'couleur' => 'blanc']);", "echo $c->id, ', ', $c->lieu, ', ', $c->couleur;"], sortie: "1, derrière le mur, blanc" },
      indices: [
        "Deux lignes. L'une donne le nom de la table, l'autre la liste blanche.",
        "<code>protected $table = '…';</code>",
        "<code>protected $fillable = ['…', '…'];</code>"
      ],
      reussite: "Le caillou se pose. Le chemin contourne le mur et descend dans la brume. « Elle ne me répond pas, dit-elle. Elle compte. Mais elle m'<em>écoute</em>. » Tison est devenu très pâle, pour un dragon."
    }
  ],
  fin: "« Comment sais-tu que c'est une dame ? demande Dame Pouce. — Ben, ça s'entend. » Trois cent dix-sept ans qu'un village entier dit <em>il</em>. Personne n'avait écouté. Et au bout des cailloux, dans l'herbe haute, il y a une trappe. Une date est peinte dessus : 1er août 1710.",
  acquis: "Tu sais relier un modèle à sa table, et choisir ce qu'on a le droit de remplir.",
  suite: "Le jour où tout a commencé. La trappe n'est pas fermée à clé. Personne n'avait osé. « On pourrait la laisser fermée, dit Tison. Les trappes, c'est fait pour ça. » Tu la soulèves. Dessous, dans le noir, des rouleaux. Des centaines. Et ils portent tous une heure."
};
