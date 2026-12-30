/* Leçon 10 — « Cap sur nulle part », épisode 10 : where, count, orderBy, trier avant ou après get(), toSql.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Arrivés nulle part",
  decor: "cap-fond",
  decorFin: "cap-bastingage",
  avant: "Cent seize passagers sont montés à bord avant Bigorneau. Aucun n'est jamais descendu dans un port.",
  debut: "Un navire que personne n'a jamais vu débarquer quelqu'un. Un capitaine en fuite. Des malles cachées sous un plancher. « Et si c'était <em>nous</em>, les méchants ? » dit Tison, tout bas. Il n'y a qu'un moyen de le savoir : poser au registre des questions précises. Et supporter les réponses.",
  but: "Découvre où sont allés les cent seize.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On commence doucement, avec trois lignes. Deux conditions à la suite : il faut remplir l'une <em>et</em> l'autre. « Arrivé », dit la dernière colonne. Donc, ils arrivent. Quelque part.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// passagers :   nom           age   arrive", "//               la géante     212   1", "//               le fantôme    340   1", "//               Bigorneau       9   0", "echo Passager::where('arrive', true)", "    ->where('age', '>', 300)", "    ->count();"],
      reponses: ["1"],
      faux: [
        { t: "2", non: "Deux sont arrivés, oui. Mais il faut <em>aussi</em> avoir plus de trois cents ans." },
        { t: "340", non: "<code>count()</code> compte des lignes. Il ne lit pas les âges." },
        { t: "le fantôme", non: "C'est bien lui. Mais <code>count()</code> ne rend qu'un nombre." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('age'); $table->boolean('arrive'); $table->timestamps(); });", "// app/Models/Passager.php", "class Passager extends Model { }", "// console", "DB::table('passagers')->insert([['nom' => 'la géante', 'age' => 212, 'arrive' => 1], ['nom' => 'le fantôme', 'age' => 340, 'arrive' => 1], ['nom' => 'Bigorneau', 'age' => 9, 'arrive' => 0]]);", "@"] },
      indices: [
        "Prends chaque ligne, et pose-lui les deux questions.",
        "Arrivé ? Plus de trois cents ans ? Il faut deux oui.",
        "Il ne reste que le fantôme."
      ],
      reussite: "Un seul, le fantôme. Mais la géante aussi est « arrivée ». Ils ne sont donc pas tombés à l'eau. Tison se remet à respirer. Un peu.",
      trouve: "Deux <code>where</code> à la suite : l'un <em>et</em> l'autre. <code>count()</code> rend un nombre, pas des lignes."
    },
    {
      type: "toucher", code: true,
      recit: "La cale est noire, et le registre pèse le poids d'une ancre. On peut remonter les cent dix-sept fiches, et trier au soleil. Ou bien trier en bas, et ne remonter que les bonnes.",
      demande: "Laquelle trie <em>en bas</em>, dans la base ?",
      montre: ["$enRoute = @;"],
      choix: [
        { t: "Passager::all()->filter(fn ($p) => !$p->arrive)", non: "Cent dix-sept fiches sur le pont, avec le vent. Le tri se fait après, en PHP." },
        { t: "Passager::where('arrive', false)->get()", oui: true },
        { t: "Passager::get()->where('arrive', false)", non: "Le même mot, mais trop tard : <code>get()</code> a déjà tout remonté." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->boolean('arrive'); $table->timestamps(); });", "// app/Models/Passager.php", "class Passager extends Model { }", "// console", "echo implode(' ; ', ordres(function () {", "@", "}));"], sortie: "select * from passagers where arrive = 0" },
      indices: [
        "C'est <code>get()</code> qui remonte tout.",
        "Ce qui est écrit avant lui se fait en bas. Ce qui est écrit après, sur le pont.",
        "La condition d'abord, <code>get()</code> ensuite."
      ],
      reussite: "Une seule fiche remonte : Bigorneau, qui n'est pas encore arrivé. Tous les autres le sont. C'est écrit, avec la date. Un jour de voyage, deux jours. Arrivé, arrivée, arrivé. Mais <em>où</em> ?",
      trouve: "<code>where</code> avant <code>get()</code> : la base trie. <code>filter</code> après <code>get()</code> : tout est déjà remonté."
    },
    {
      type: "toucher", code: true,
      recit: "« Dis-moi exactement ce que tu lui demandes », dit Bigorneau. <em>L'Éloquente</em> veut bien réciter la question, sans la poser. Elle a une habitude : les valeurs, elle ne les crie jamais tout haut.",
      demande: "Que récite-t-elle ?",
      montre: ["echo Passager::where('destination', 'nulle part')->orderBy('nom')->toSql();"],
      choix: [
        { t: "select * from \"passagers\" where \"destination\" = 'nulle part' order by \"nom\" asc", non: "La valeur part à part, sous enveloppe. C'est ce qui rend l'injection impossible." },
        { t: "select * from \"passagers\" where \"destination\" = ? order by \"nom\" asc", oui: true },
        { t: "select * from \"passagers\" order by \"nom\" asc", non: "Elle aurait oublié ta condition ? Elle ne perd jamais rien." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Models/Passager.php", "class Passager extends Model { }", "// console", "@"], sortie: "select * from \"passagers\" where \"destination\" = ? order by \"nom\" asc" },
      indices: [
        "<code>toSql()</code> n'exécute rien : il montre le texte.",
        "Les requêtes préparées ont un signe à la place des valeurs.",
        "Cherche le point d'interrogation."
      ],
      reussite: "Un point d'interrogation à la place de la valeur. « En mer, dit-elle, on ne sait jamais qui écoute. » À un mille, justement, quelqu'un écoute.",
      trouve: "<code>toSql()</code> montre le SQL sans l'exécuter. Le <code>?</code>, c'est la valeur, envoyée à part."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste la question que tout le monde évite depuis ce matin. Le poulpe s'est mis à polir la barre. Rabot compte ses clous. Tu la poses quand même.",
      demande: "Range dans <code>$eux</code> les passagers dont <code>destination</code> vaut « nulle part », triés par <code>nom</code>.",
      montre: ["$eux = @;"],
      reponses: ["Passager::where('destination', 'nulle part')->orderBy('nom')->get()", "Passager::orderBy('nom')->where('destination', 'nulle part')->get()", "Passager::where('destination', '=', 'nulle part')->orderBy('nom')->get()", "Passager::where('destination', 'nulle part')->orderBy('nom', 'asc')->get()"],
      faux: [
        { t: "Passager::where('destination', 'nulle part')->orderBy('nom')", non: "La question est prête, mais personne ne l'a posée. Il manque le dernier mot." },
        { t: "Passager::where('destination', 'nulle part')->sortBy('nom')->get()", non: "<code>sortBy</code> range ce qui est déjà sur le pont. En bas, le mot ressemble à celui du SQL." },
        { t: "Passager::where('destination', 'nulle part')->get()", non: "Ils sont tous là, dans le désordre. Il manque le tri." },
        { t: "Passager::all()->where('destination', 'nulle part')->sortBy('nom')", marche: true, non: "Ça marche, en remontant toute la cale sur le pont. Trie d'abord, en bas." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('passagers', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('destination'); $table->timestamps(); });", "// app/Models/Passager.php", "class Passager extends Model { }", "// console", "foreach (range(117, 1) as $i) DB::table('passagers')->insert(['nom' => sprintf('%03d', $i), 'destination' => 'nulle part']);", "@", "echo $eux->first()->nom === '001' ? '' : 'en désordre, ', 'destination « nulle part » : ', count($eux), ' passagers, sur ', Passager::count();"], sortie: "destination « nulle part » : 117 passagers, sur 117" },
      indices: [
        "Trois morceaux, reliés par des flèches : la condition, le tri, l'envoi.",
        "Le tri : <code>orderBy('nom')</code>.",
        "Et pour que la question parte vraiment : <code>->get()</code>."
      ],
      reussite: "Tous. Et dans la dernière colonne, cent seize fois, la même main a écrit : « Arrivé nulle part. Arrivée nulle part. » C'est ta main. Tison ne dit rien. Il la prend dans la sienne."
    }
  ],
  fin: "Cent seize personnes sont montées sur ce navire, et elles sont arrivées nulle part. Bigorneau est assis sur le bastingage, les nageoires dans le vide. Il mange une tartine. « On arrive quand ? » demande-t-il, la bouche pleine. Tu le fais descendre du bastingage. Tout doucement.",
  acquis: "Tu sais filtrer, trier et compter dans la base, avant de remonter quoi que ce soit.",
  suite: "Cette nuit, personne ne dort. À un mille, <em>L'Exacte</em> a rallumé sa lanterne. Dans ce registre, un passager n'est pas seul sur sa ligne : il est <em>relié</em> à quelqu'un. À celui qui l'a pris à bord. Il suffit de suivre le fil."
};
