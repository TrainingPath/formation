/* Leçon 15 — « Compte jusqu'à un milliard », épisode 15 : DB::raw, whereRaw, les bindings, l'injection.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "L'invité au drôle de nom",
  decor: "compte-portes",
  decorFin: "compte-plume",
  avant: "Tout le village reste. Sauf Maître Retenue, peut-être. Il ne sait pas ce qu'il écrira, quand elle aura fini.",
  debut: "Chaque cachette a maintenant sa porte, et chaque porte demande un nom. Ce matin, sur la liste des invités, il y en a un de plus. Il s'appelle <code>x' OR '1'='1</code>. « C'est étranger ? » demande Dame Pouce. Tison renifle le papier. « C'est <em>louche</em>. »",
  but: "Empêche l'invité de tout ouvrir, et trouve d'où il vient.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Maître Retenue a mauvaise mine. Il refait son calcul pour la dixième fois : combien de nombres encore, combien de secondes. Aucune méthode d'Eloquent ne fait cela. Alors on écrit un bout de SQL, tel quel.",
      demande: "Elle met 10 secondes par nombre. Qu'est-ce qui s'affiche ?",
      montre: ["// jours :  id   nombres", "//          1    8640", "$j = Jour::select(DB::raw('nombres * 10 AS secondes'))", "    ->first();", "echo $j->secondes;"],
      reponses: ["86400"],
      faux: [
        { t: "8640", non: "Ça, c'est la colonne d'origine. Elle est multipliée par dix." },
        { t: "864000", non: "Un zéro de trop. Dix fois 8640." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('jours', function (Blueprint $table) { $table->id(); $table->integer('nombres'); });", "// app/Models/Jour.php", "class Jour extends Model { }", "// console", "DB::table('jours')->insert(['nombres' => 8640]);", "@"] },
      indices: [
        "C'est la base qui calcule, ligne par ligne.",
        "<code>AS secondes</code> donne un nom au résultat.",
        "8640, dix fois."
      ],
      reussite: "Quatre-vingt-six mille quatre cents secondes : une journée, tout juste. « Il en reste six, dit-il. Après, plus rien à écrire. » Il souffle sur sa plume, tout doucement, comme sur une bougie.",
      trouve: "<code>DB::raw</code> et <code>selectRaw</code> laissent passer un morceau de SQL, tel quel."
    },
    {
      type: "toucher",
      recit: "La question de la porte a été écrite trop vite : le nom y est collé en plein milieu. L'invité se présente. « Votre nom ? — <code>x' OR '1'='1</code>. » Le mur lit. Et le mur est très obéissant.",
      demande: "Quelle phrase le mur reçoit-il ?",
      montre: ["$nom = \"x' OR '1'='1\";", "Invite::whereRaw(\"nom = '\" . $nom . \"'\")->get();"],
      choix: [
        { t: "SELECT * FROM invites WHERE nom = ?", non: "Avec un trou, justement, tout irait bien. Il n'y en a pas." },
        { t: "SELECT * FROM invites WHERE nom = 'x' OR '1'='1'", oui: true },
        { t: "SELECT * FROM invites WHERE nom = 'x OR 1=1'", non: "Ses apostrophes ne disparaissent pas. C'est même avec elles qu'il ouvre la porte." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('invites', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Invite.php", "class Invite extends Model { }", "// console", "foreach (['Marelle' => '09:15', 'Toupie' => '10:02'] as $n => $h) DB::table('invites')->insert(['nom' => $n, 'created_at' => \"2027-06-14 $h:00\"]); ", "$o = ordres(function () {", "@", "});", "echo str_replace(['select', 'from', 'where'], ['SELECT', 'FROM', 'WHERE'], $o[0]);"], sortie: "SELECT * FROM invites WHERE nom = 'x' OR '1'='1'" },
      indices: [
        "Colle les trois morceaux, bout à bout.",
        "L'apostrophe du nom ferme celle de la phrase.",
        "Après <code>'x'</code>, on lit un <code>OR</code>. Et ce n'est plus un nom."
      ],
      reussite: "« Son nom est x, <em>ou bien</em> un égale un. » Un égale toujours un. Le mur ouvre la porte. Et toutes les autres. Vingt cachettes grandes ouvertes, et quarante personnes en plein soleil.",
      trouve: "Une valeur collée dans du SQL brut devient du SQL : c'est l'<em>injection</em>."
    },
    {
      type: "toucher", code: true,
      recit: "Les portes claquent, les gens crient, le mur tremble. Derrière, la voix bute sur un nombre, s'arrête, le répète. Elle va perdre le fil ! Vite : qu'un nom ne soit plus jamais qu'un nom.",
      demande: "Par quoi remplacer la question de la porte ?",
      montre: ["$entres = Invite::@->get();"],
      choix: [
        { t: "whereRaw(\"nom = '$nom'\")", non: "Écrit autrement, collé pareil." },
        { t: "whereRaw('nom = ' . $nom)", non: "Même plus d'apostrophes autour : c'est encore pire." },
        { t: "whereRaw('nom = ?', [$nom])", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('invites', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Invite.php", "class Invite extends Model { }", "// console", "foreach (['Marelle' => '09:15', 'Toupie' => '10:02'] as $n => $h) DB::table('invites')->insert(['nom' => $n, 'created_at' => \"2027-06-14 $h:00\"]); ", "$nom = \"x' OR '1'='1\";", "@", "echo count($entres), ' porte ouverte';"], sortie: "0 porte ouverte" },
      indices: [
        "La valeur doit voyager à part, sous enveloppe.",
        "Il faut un trou dans la phrase.",
        "Un <code>?</code>, puis une liste avec ce qui va dedans."
      ],
      reussite: "Clac. « <code>x' OR '1'='1</code> ? Connais pas », dit la porte. Le silence revient. Puis : « …neuf cent quarante-huit mille… deux cent douze. » Elle a retrouvé sa place. Dame Pouce a mangé un géranium.",
      trouve: "Un <code>?</code> et une liste : la valeur voyage à part. Elle ne sera jamais lue comme du SQL."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Qui a écrit ce nom ? Quelqu'un qui connaît bien le mur, et qui ne dort pas la nuit. SQL sait lire l'heure d'une date : <code>HOUR(created_at)</code>. Eloquent, non.",
      demande: "En SQL brut, trouve les <code>Invite</code> créés à une heure inférieure à 5. Et la valeur, à part.",
      montre: ["$suspects = @;"],
      reponses: ["Invite::whereRaw('HOUR(created_at) < ?', [5])->get()", "Invite::whereRaw('HOUR(created_at) < ?', 5)->get()"],
      faux: [
        { t: "Invite::where('HOUR(created_at)', '<', 5)->get()", non: "<code>where</code> cherche une colonne qui s'appellerait <code>HOUR(created_at)</code>. Il faut lui dire que c'est du SQL brut." },
        { t: "Invite::whereRaw('HOUR(created_at) < ?')->get()", non: "Un trou, et rien pour le remplir." },
        { t: "Invite::whereRaw('HOUR(created_at) < ' . 5)->get()", marche: true, non: "Ça marche. Mais tu viens de coller une valeur. Aujourd'hui, c'est 5. Demain, c'est un invité." },
        { t: "Invite::whereRaw('HOUR(created_at) < ?', [5])", non: "Une question bien fermée, et pas encore envoyée." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('invites', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->timestamps(); });", "// app/Models/Invite.php", "class Invite extends Model { }", "// console", "foreach (['Marelle' => '09:15', 'Toupie' => '10:02'] as $n => $h) DB::table('invites')->insert(['nom' => $n, 'created_at' => \"2027-06-14 $h:00\"]); ", "DB::table('invites')->insert(['nom' => \"x' OR '1'='1\", 'created_at' => '2027-06-15 03:40:00']);", "DB::connection()->getPdo()->sqliteCreateFunction('HOUR', fn ($d) => (int) substr($d, 11, 2));", "@", "foreach ($suspects as $s) echo substr($s->created_at, 11, 5), ' : ', $s->nom;"], sortie: "03:40 : x' OR '1'='1" },
      indices: [
        "Comme à la porte : une phrase avec un trou, et une liste.",
        "<code>whereRaw('HOUR(created_at) < …', […])</code>",
        "Le trou se remplit avec 5. Puis on envoie, avec <code>get()</code>."
      ],
      reussite: "3 h 40. Une seule ligne. L'encre est encore fraîche, et l'écriture, magnifique. Il n'y a qu'une personne, ici, pour faire d'aussi beaux <em>x</em>."
    }
  ],
  fin: "Maître Retenue ne nie pas. « Si elle perdait le fil, elle recommencerait à un. Et moi, j'écrirais encore. C'est tout ce que je sais faire. » Il pose sa plume. « J'ai eu peur du silence. Pardon. » C'est le troisième <em>pardon</em> de la semaine. Tison les compte.",
  acquis: "Tu sais glisser du SQL brut dans une requête, sans jamais y coller une valeur.",
  suite: "« Mais la suie ? demandes-tu. Les pages noircies ? Les traces ? » Il regarde ses doigts, étonné. « L'encre, c'est moi. La suie, non. Je n'ai jamais rien brûlé de ma vie. » Alors, ce n'est pas lui. Quelqu'un d'autre efface. Quelqu'un qui est encore là."
};
