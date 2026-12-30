/* Leçon 13 — « Compte jusqu'à un milliard », épisode 13 : where, orWhere et ses parenthèses, orderBy, take.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "Tu brûles",
  decor: "compte-suspects",
  decorFin: "compte-ombre",
  avant: "Le géant frappe au mur, la nuit, et ne dit rien. Il est temps de le trouver.",
  debut: "« Froid », dit Marelle quand on s'éloigne. « Tiède. Tu brûles ! » On cherche un dragon comme on cherche un objet : en resserrant. Le mur connaît tous les dragons de Valbraise, quatre cent douze. Chaque <code>where</code> en écarte. Tison a proposé de tenir la liste. « Comme ça, je rends service. »",
  but: "Resserre la recherche, jusqu'au géant.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Que sait-on de lui ? Il jouait ici en 1710. Il fait plus de quatre-vingts pas de long. « C'est déjà beaucoup », dit Maître Retenue. « C'est déjà trop », dit Tison, qui a le hoquet.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// dragons", "//  nom            taille ne_en", "//  Grand-Gel      95     1804", "//  Vieux-Soufflet 88     1502", "//  Tison          1      1698", "", "$d = Dragon::where('taille', '>', 80)", "    ->where('ne_en', '<', 1710)", "    ->first();", "echo $d->nom;"],
      reponses: ["Vieux-Soufflet"],
      faux: [
        { t: "Grand-Gel", non: "Plus de quatre-vingts pas, oui. Mais en 1710, il n'était pas né." },
        { t: "Tison", non: "Né avant 1710, c'est vrai. Mais plus de quatre-vingts pas ? Il faut remplir les <em>deux</em> conditions." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('dragons', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->integer('ne_en'); $table->boolean('miel'); });", "// app/Models/Dragon.php", "class Dragon extends Model { }", "// console", "foreach ([['Grand-Gel', 95, 1804, 0], ['Vieux-Soufflet', 88, 1502, 0], ['Tison', 1, 1698, 1]] as [$n, $t, $a, $m]) DB::table('dragons')->insert(['nom' => $n, 'taille' => $t, 'ne_en' => $a, 'miel' => $m]);", "@"] },
      indices: [
        "Deux <code>where</code> à la suite : « et ».",
        "Lesquels dépassent 80 pas ? Et parmi eux, lequel est né avant 1710 ?",
        "Il n'en reste qu'un, avec un tiret dans son nom, comme l'autre."
      ],
      reussite: "Vieux-Soufflet ! On court chez lui. Il dort. Il dort depuis 1600, dit sa voisine, qui a gardé les reçus. Ce n'est pas lui. « Froid », dit Marelle.",
      trouve: "Deux <code>where</code> à la suite : un « et ». Il faut remplir les deux conditions."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Ajoute qu'il aime le miel, dit Dame Pouce. Tout le monde, ce jour-là, aimait le miel. » Tu ajoutes un <code>orWhere</code>, vite, sans faire attention. La liste qui sort est… surprenante.",
      demande: "Quels noms s'affichent, dans l'ordre de la table ?",
      montre: ["// nom, taille, ne_en, miel", "//  Grand-Gel       95 1804 non", "//  Vieux-Soufflet  88 1502 non", "//  Tison            1 1698 oui", "", "$liste = Dragon::where('taille', '>', 80)", "    ->where('ne_en', '<', 1710)", "    ->orWhere('miel', true)->get();", "", "foreach ($liste as $d) {", "    echo $d->nom . ' ';", "}"],
      reponses: ["Vieux-Soufflet Tison"],
      faux: [
        { t: "Vieux-Soufflet", non: "Ce serait raisonnable. Mais le « ou » s'est échappé : aimer le miel suffit pour être sur la liste." },
        { t: "Tison", non: "Et celui qui remplissait déjà les deux premières conditions ?" },
        { t: "Grand-Gel Vieux-Soufflet Tison", non: "Grand-Gel n'aime pas le miel, et il est né trop tard. Rien ne le sauve." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('dragons', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->integer('ne_en'); $table->boolean('miel'); });", "// app/Models/Dragon.php", "class Dragon extends Model { }", "// console", "foreach ([['Grand-Gel', 95, 1804, 0], ['Vieux-Soufflet', 88, 1502, 0], ['Tison', 1, 1698, 1]] as [$n, $t, $a, $m]) DB::table('dragons')->insert(['nom' => $n, 'taille' => $t, 'ne_en' => $a, 'miel' => $m]);", "@"] },
      indices: [
        "« Et » passe avant « ou », comme la multiplication avant l'addition.",
        "La question devient : (grand <em>et</em> vieux) <em>ou</em> gourmand.",
        "Qui est grand et vieux ? Qui aime le miel ?"
      ],
      reussite: "Vieux-Soufflet, et… Tison ! Tout le village éclate de rire. « Je n'aime pas le miel », dit Tison. Il ne rit pas. « C'est une erreur de parenthèses », lui expliques-tu. « Voilà », dit-il.",
      trouve: "Un <code>orWhere</code> sans parenthèses s'échappe : à lui seul, il suffit pour entrer dans la liste."
    },
    {
      type: "toucher", code: true,
      recit: "On corrige. Il fait plus de quatre-vingts pas, <em>dans tous les cas</em>. Et il est né avant 1710, <em>ou</em> bien il aime le miel. Le « ou » doit rester enfermé.",
      demande: "Quelle écriture met le « ou » entre parenthèses ?",
      montre: ["$liste = Dragon::where('taille', '>', 80)", "    @", "    ->get();"],
      choix: [
        { t: "->where('ne_en', '<', 1710)->orWhere('miel', true)", non: "C'est la question de tout à l'heure. Tison reviendrait sur la liste." },
        { t: "->where(function ($q) { $q->where('ne_en', '<', 1710)->orWhere('miel', true); })", oui: true },
        { t: "->orWhere('ne_en', '<', 1710)->orWhere('miel', true)", non: "Grand, ou vieux, ou gourmand : autant prendre tout le monde." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('dragons', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->integer('ne_en'); $table->boolean('miel'); });", "// app/Models/Dragon.php", "class Dragon extends Model { }", "// console", "foreach ([['Grand-Gel', 95, 1804, 0], ['Vieux-Soufflet', 88, 1502, 0], ['Tison', 1, 1698, 1]] as [$n, $t, $a, $m]) DB::table('dragons')->insert(['nom' => $n, 'taille' => $t, 'ne_en' => $a, 'miel' => $m]);", "foreach ([['Brioche', 85, 1900, 1], ['Longue-Traîne', 79, 1300, 0], ['Basse-Cour', 60, 1400, 0]] as [$n, $t, $a, $m]) DB::table('dragons')->insert(['nom' => $n, 'taille' => $t, 'ne_en' => $a, 'miel' => $m]);", "@", "echo $liste->pluck('nom')->implode(', ');"], sortie: "Vieux-Soufflet, Brioche" },
      indices: [
        "Une fonction, donnée à <code>where</code>, ouvre une parenthèse.",
        "Ce qu'elle contient forme un seul bloc.",
        "Cherche celle qui commence par <code>where(function…</code>"
      ],
      reussite: "Deux noms. L'un dort depuis 1600. L'autre, Brioche, est née en 1900 : elle aime le miel, et n'a jamais fait de mal à personne. « Glacé », dit Marelle.",
      trouve: "Une fonction, dans <code>where</code>, fait une paire de parenthèses."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Plus simple, dit Dame Pouce. On prend les plus grands, et on va les voir un par un. — Oui, dit Tison. Les <em>très</em> grands. Cherchez du côté des très, très grands. »",
      demande: "Les trois plus grands <code>Dragon</code> nés (<code>ne_en</code>) avant 1710, le plus grand d'abord.",
      montre: ["$suspects = @;"],
      reponses: ["Dragon::where('ne_en', '<', 1710)->orderByDesc('taille')->take(3)->get()", "Dragon::where('ne_en', '<', 1710)->orderByDesc('taille')->limit(3)->get()", "Dragon::where('ne_en', '<', 1710)->orderBy('taille', 'desc')->take(3)->get()", "Dragon::where('ne_en', '<', 1710)->orderBy('taille', 'desc')->limit(3)->get()", "Dragon::orderByDesc('taille')->where('ne_en', '<', 1710)->take(3)->get()", "Dragon::orderByDesc('taille')->where('ne_en', '<', 1710)->limit(3)->get()"],
      faux: [
        { t: "Dragon::where('ne_en', '<', 1710)->orderBy('taille')->take(3)->get()", non: "Ça, ce sont les trois plus <em>petits</em>. Tison sortait le premier. Il a eu très peur." },
        { t: "Dragon::orderByDesc('taille')->take(3)->get()", non: "Sans la date, Grand-Gel revient. En 1710, il n'était pas né." },
        { t: "Dragon::where('ne_en', '<', 1710)->orderByDesc('taille')->get()", non: "Toute la liste. On n'en veut que trois." },
        { t: "Dragon::where('ne_en', '<', 1710)->orderByDesc('taille')->take(3)", non: "Une belle question, qui attend toujours. Envoie-la." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('dragons', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->integer('taille'); $table->integer('ne_en'); $table->boolean('miel'); });", "// app/Models/Dragon.php", "class Dragon extends Model { }", "// console", "foreach ([['Grand-Gel', 95, 1804, 0], ['Vieux-Soufflet', 88, 1502, 0], ['Tison', 1, 1698, 1]] as [$n, $t, $a, $m]) DB::table('dragons')->insert(['nom' => $n, 'taille' => $t, 'ne_en' => $a, 'miel' => $m]);", "foreach ([['Brioche', 85, 1900, 1], ['Longue-Traîne', 79, 1300, 0], ['Basse-Cour', 60, 1400, 0]] as [$n, $t, $a, $m]) DB::table('dragons')->insert(['nom' => $n, 'taille' => $t, 'ne_en' => $a, 'miel' => $m]);", "@", "$noms = []; foreach ($suspects as $s) $noms[] = $s->nom; echo implode(', ', $noms);"], sortie: "Vieux-Soufflet, Longue-Traîne, Basse-Cour" },
      indices: [
        "Filtrer, trier, limiter, envoyer : quatre morceaux.",
        "Du plus grand au plus petit : <code>orderByDesc('…')</code>",
        "« Prendre », en anglais, avec le nombre 3. Et <code>get()</code> pour finir."
      ],
      reussite: "Vieux-Soufflet dormait. Longue-Traîne vivait au fond de la mer. Basse-Cour n'a jamais quitté sa grotte. Trois alibis. « Glacé, glacé, glacé », dit Marelle. Le géant n'est dans aucune liste."
    }
  ],
  fin: "« C'est impossible, dit Maître Retenue. Un dragon pareil, ça ne disparaît pas. — À moins qu'il ait <em>rapetissé</em> », dit Dame Pouce, pour plaisanter. Tout le monde rit. Tison rit aussi. Il rit plus fort que les autres, et il s'arrête un peu après.",
  acquis: "Tu sais filtrer, enfermer un « ou », trier et limiter.",
  suite: "Tant pis pour le géant. Il reste huit jours, et un problème bien plus gros que lui : les valises. Elles sont toujours devant les portes. Se cacher pour une dragonne, c'est une belle idée. Mais qui va vraiment rester ? Dame Pouce soupire. « On vote », dit-elle."
};
