/* Leçon 8 — « Cap sur nulle part », épisode 8 : les migrations, up et down, les types de colonnes, nullable.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Un plancher de trop",
  decor: "cap-cale",
  decorFin: "cap-trappe",
  avant: "Le journal du bord est de ta main : tu as passé un an sur ce navire, et tu as tout oublié. L'équipage a promis de se taire. À toi.",
  debut: "Une cale nue, du bois neuf, pas une étagère. « On la remeuble, dis-tu. On y rangera ce qu'on apprendra. » Chez <em>L'Éloquente</em>, on ne cloue rien au hasard. On écrit un plan, une <em>migration</em>, et Rabot l'exécute. Si l'on coule, on refait la même. Rabot transpire.",
  but: "Construis une cale, et écoute bien le plancher.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Chaque étagère a sa largeur. Un nom de passager tient en cent lettres. Une lettre d'adieu, non. Rabot a sorti son mètre. « Fait ? » Pas encore : il attend la bonne planche.",
      demande: "Quelle ligne prévoit un <code>nom</code> de cent caractères au plus ?",
      montre: ["Schema::create('passagers', function (Blueprint $table) {", "    $table->id();", "    @", "});"],
      choix: [
        { t: "$table->text('nom');", non: "Ça tient, bien sûr. C'est la planche des longs textes : aucune limite. Pour un nom, c'est un hamac de géant." },
        { t: "$table->string('nom', 100);", oui: true },
        { t: "$table->integer('nom');", non: "Des nombres entiers. Ce serait un navire où l'on appelle les gens par leur numéro." },
        { t: "$table->nom(100);", non: "Rabot fouille sa caisse. Il n'a pas de planche « nom »." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_passagers.php", "@", "// console", "echo DB::select(\"select type from pragma_table_info('passagers') where name = 'nom'\")[0]->type;"], sortie: "varchar" },
      indices: [
        "Un texte court, avec une longueur maximale.",
        "En programmation, une petite suite de caractères porte un nom de ficelle.",
        "<code>string</code>, le nom, puis la longueur."
      ],
      reussite: "Toc, toc. « Fait. » Une étagère, à la bonne largeur. Rabot n'a pas mesuré. Il l'a sciée d'avance, tout à l'heure, sans qu'on lui dise rien. Comme s'il en avait déjà posé une pareille.",
      trouve: "Une migration décrit la table en PHP : <code>string</code> pour un texte court, <code>text</code> pour un long, <code>integer</code>, <code>boolean</code>…"
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et si on s'est trompé ? » demande Bigorneau. Un bon plan dit aussi comment tout défaire. Rabot tient la page <code>up</code>. Sur la page <code>down</code>, il n'y a rien.",
      demande: "Écris la ligne qui défait tout : elle supprime la table <code>passagers</code>, si elle existe.",
      montre: ["public function up(): void", "{", "    Schema::create('passagers', function (Blueprint $table) {", "        $table->id();", "    });", "}", "", "public function down(): void", "{", "    @", "}"],
      reponses: ["Schema::dropIfExists('passagers');"],
      faux: [
        { t: "Schema::drop('passagers');", marche: true, non: "Si elle est là, c'est bon. Si elle n'y est plus, Rabot s'arrête net, le marteau en l'air. Ajoute « si elle existe »." },
        { t: "Schema::delete('passagers');", non: "Ce mot-là vide des lignes. Pour enlever un meuble entier, Rabot en connaît un autre : « laisser tomber »." },
        { t: "Schema::dropIfExists('passager');", non: "Il cherche un meuble au singulier. Celui-ci en contient plusieurs." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_passagers.php", "@", "// console", "Artisan::call('migrate:rollback');", "echo Schema::hasTable('passagers') ? 'elle est encore là' : 'plus rien';"], sortie: "plus rien" },
      indices: [
        "C'est l'inverse exact de <code>Schema::create</code>.",
        "« Laisse tomber, si ça existe », en anglais, en un seul mot.",
        "<code>Schema::dropIf…('passagers');</code>"
      ],
      reussite: "« Pas fait », dit Rabot, et l'étagère disparaît. « Fait. » Elle revient. Bigorneau applaudit. Il voudrait qu'on puisse défaire autre chose que des étagères, parfois.",
      trouve: "<code>up()</code> construit, <code>down()</code> défait. <code>php artisan migrate</code>, <code>php artisan migrate:rollback</code>."
    },
    {
      type: "toucher",
      recit: "Les planches sont posées. Et là, tu y penses : on a oublié la destination ! Rabot attrape son plan, une gomme à la main. Mais ce plan-là est déjà exécuté, et Rabot ne relit jamais un plan déjà fait.",
      demande: "Que fait-on ?",
      choix: [
        { t: "On corrige l'ancien plan, et on relance <code>php artisan migrate</code>", non: "« Fait », dit Rabot, sans bouger. Pour lui, celui-là est fini. Il ne se passe rien du tout." },
        { t: "On écrit un <em>nouveau</em> plan, qui ajoute la colonne", oui: true },
        { t: "On lance <code>php artisan migrate:fresh</code>", non: "Ça marche… en jetant d'abord tout ce qu'il y a dans la cale. Et s'il y avait quelque chose dedans ?" }
      ],
      indices: [
        "Un plan exécuté, d'autres navires l'ont peut-être déjà recopié.",
        "On ne réécrit pas l'histoire : on la continue.",
        "Rabot n'exécute que ce qu'il n'a pas encore fait."
      ],
      reussite: "Un plan de plus, daté, à la suite des autres. Rabot les garde tous, dans l'ordre, depuis le premier. « Tu en as combien ? » demandes-tu. Il ferme le tiroir. Un peu vite.",
      trouve: "On ne modifie jamais une migration déjà exécutée. On en ajoute une."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier coup de crayon. Deux étagères : une pour le nom, une pour la destination. Celle-ci doit pouvoir rester vide. Il y a des gens qui montent à bord sans savoir où ils vont. Tu connais cela.",
      demande: "Ajoute <code>nom</code>, 100 caractères au plus, puis <code>destination</code>, un texte court qui peut rester vide.",
      montre: ["Schema::create('passagers', function (Blueprint $table) {", "    $table->id();", "    @", "    $table->timestamps();", "});"],
      reponses: ["$table->string('nom', 100);\n$table->string('destination')->nullable();", "$table->string('nom', 100);\n$table->string('destination', 100)->nullable();", "$table->string('nom', 100);\n$table->string('destination', 255)->nullable();", "$table->string('destination')->nullable();\n$table->string('nom', 100);"],
      faux: [
        { t: "$table->string('nom', 100);\n$table->string('destination');", non: "Sans destination, on ne monte pas : la base refuse la case vide. Il manque la permission." },
        { t: "$table->string('nom', 100);\n$table->string('destination')->default('');", non: "Un texte vide, ce n'est pas « on ne sait pas ». C'est « on sait, et ça ne s'appelle pas »." },
        { t: "$table->string('nom', 100)->nullable();\n$table->string('destination');", non: "La permission est sur la mauvaise planche. C'est la destination qu'on peut ignorer." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_passagers.php", "@", "// console", "DB::table('passagers')->insert(['nom' => 'Bigorneau']);", "foreach (DB::table('passagers')->get() as $p) echo $p->nom, ' va : ', $p->destination ?? 'on ne sait pas', \"\\n\";"], sortie: "Bigorneau va : on ne sait pas" },
      indices: [
        "Deux textes courts, deux lignes qui commencent par <code>$table->string</code>.",
        "« Qui peut être <code>null</code> », en anglais.",
        "À la fin de la deuxième ligne : <code>->nullable()</code>."
      ],
      reussite: "Toc, toc. « Fait. » Toc, toc… <em>tonk</em>. Le marteau a sonné creux. Rabot s'arrête. Il te regarde. « Pas fait exprès », dit-il. Sous le plancher neuf, il y a un autre plancher."
    }
  ],
  fin: "La trappe grince. Dessous, une vieille cale, pleine à craquer : des malles, des parapluies, un berceau, une couronne toute petite. Et un registre, énorme. Sur la tranche, une étiquette, de ton écriture : « PASSAGERS ». Rabot s'assied par terre, la tête dans ses copeaux. On dirait qu'il attendait cela depuis longtemps.",
  acquis: "Tu sais décrire une table en PHP, la construire, et la défaire.",
  suite: "Des malles, des chapeaux, des noms. Et pas un seul passager. Ni sur le pont, ni dans les hamacs. « Où sont-ils ? » demande Tison. Personne ne répond. Une seule personne à bord sait lire ce registre. Elle est en bois. Et elle ment très mal."
};
