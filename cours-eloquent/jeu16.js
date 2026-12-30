/* Leçon 16 — « Compte jusqu'à un milliard », épisode 16 : paginate, lastPage, simplePaginate, withQueryString.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Compte jusqu'à un milliard",
  titre: "À cinq heures pile",
  decor: "compte-registres",
  decorFin: "compte-cinq",
  avant: "Maître Retenue a avoué pour l'invité. Pas pour la suie. Quelqu'un d'autre efface.",
  debut: "Pour se faire pardonner, Maître Retenue ouvre la salle des registres. Toutes les heures de Patience, depuis la première : deux millions sept cent mille lignes. « On commence par où ? demande Marelle. — Par la première page », dit Tison. Puis, aussitôt : « Ou par une autre. N'importe laquelle. »",
  but: "Feuillette les heures de Patience, page par page.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un rouleau de cette longueur ferait trois fois le tour du village. On le coupe en pages. Pour t'échauffer, tu prends le cahier du premier jour : vingt lignes à peine.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["// Ce cahier a 20 lignes.", "$page = Heure::orderBy('id')->paginate(8);", "echo $page->lastPage();"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "Deux pages, cela fait seize lignes. Il leur faut une page aussi, aux quatre dernières." },
        { t: "2.5", non: "Une page à moitié vide reste une page entière." },
        { t: "20", non: "Ça, c'est <code>total()</code> : le nombre de lignes." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('heures', function (Blueprint $table) { $table->id(); $table->integer('annee'); $table->string('quand'); $table->integer('nombres'); });", "// app/Models/Heure.php", "class Heure extends Model { }", "// console", "foreach (range(0, 19) as $i) DB::table('heures')->insert(['annee' => 1710, 'quand' => (16 + $i) % 24 . ' h', 'nombres' => $i ? 360 : 1000]);", "@"] },
      indices: [
        "<code>lastPage()</code> : le numéro de la dernière page.",
        "Huit lignes sur la première, huit sur la deuxième.",
        "Et les quatre qui restent ?"
      ],
      reussite: "Huit, huit, et quatre. Maître Retenue approuve, la gorge serrée. En quarante ans, personne ne lui avait jamais parlé de mise en page.",
      trouve: "<code>paginate(8)</code> découpe en pages de 8 lignes, et sait combien il y en a : <code>lastPage()</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Marelle cherche l'année de sa grand-mère : 1960. Première page, parfait. Elle touche « page suivante »… et se retrouve en 1710. « J'avais dit 1960 ! » Le lien a oublié sa recherche.",
      demande: "Que manque-t-il au bout ?",
      montre: ["$heures = Heure::where('annee', $annee)", "    ->orderBy('id')", "    ->paginate(8)", "    ->@;"],
      choix: [
        { t: "withQueryString()", oui: true },
        { t: "get()", non: "<code>paginate</code> a déjà tout rapporté. Et le lien oublierait toujours l'année." },
        { t: "links()", non: "Ça dessine les liens. Ça ne leur rend pas la mémoire." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('heures', function (Blueprint $table) { $table->id(); $table->integer('annee'); $table->string('quand'); $table->integer('nombres'); });", "// app/Models/Heure.php", "class Heure extends Model { }", "// routes/web.php", "Route::get('/heures', function (Request $request) {", "$annee = $request->input('annee');", "@", "return str_replace('http://localhost', '', $heures->nextPageUrl());", "});", "// console", "foreach (range(0, 19) as $i) DB::table('heures')->insert(['annee' => 1710, 'quand' => (16 + $i) % 24 . ' h', 'nombres' => $i ? 360 : 1000]);", "DB::table('heures')->update(['annee' => 1960]);", "visiter('GET /heures?annee=1960');"], sortie: "/heures?annee=1960&page=2" },
      indices: [
        "Ce qui suit le <code>?</code>, dans une adresse, s'appelle en anglais <em>query string</em>.",
        "Il faut garder tout ce que Marelle a demandé, et le mettre dans chaque lien.",
        "« Avec », en anglais, puis ces deux mots collés."
      ],
      reussite: "« Page 2, 1960 », dit le mur, qui a retenu la question. Marelle est toute fière. Tison, lui, s'est couché sur le tout premier cahier. Il a soudain très envie de faire la sieste, juste là.",
      trouve: "<code>withQueryString()</code> recopie la recherche dans les liens des pages."
    },
    {
      type: "toucher", code: true,
      recit: "Pour lire le registre entier, autre souci. À chaque page, le mur recompte d'abord ses deux millions de lignes, et Patience sursaute. « On s'en moque, du total, dit Marelle. On veut juste <em>suivant</em>. »",
      demande: "Quelle écriture évite le grand <code>COUNT</code> ?",
      montre: ["$heures = Heure::orderBy('id')->@;"],
      choix: [
        { t: "get()", non: "Deux millions de lignes d'un coup. La salle est trop petite." },
        { t: "paginate(15)", non: "C'est lui qui compte tout, pour connaître le numéro de la dernière page." },
        { t: "simplePaginate(15)", oui: true }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('heures', function (Blueprint $table) { $table->id(); $table->integer('annee'); $table->string('quand'); $table->integer('nombres'); });", "// app/Models/Heure.php", "class Heure extends Model { }", "// console", "foreach (range(0, 19) as $i) DB::table('heures')->insert(['annee' => 1710, 'quand' => (16 + $i) % 24 . ' h', 'nombres' => $i ? 360 : 1000]);", "$o = ordres(function () use (&$heures) {", "@", "});", "echo count($heures), ' lignes, ', str_contains(implode($o), 'count(') ? 'avec' : 'sans', ' COUNT';"], sortie: "15 lignes, sans COUNT" },
      indices: [
        "On veut toujours quinze lignes à la fois.",
        "Mais pas le total, ni les numéros des pages.",
        "C'est la version la plus simple."
      ],
      reussite: "Plus de sursaut. Les pages défilent : 1711, 1800, 1950. Trois cent soixante nombres par heure : un toutes les dix secondes. Jamais un de plus. « Sauf la première heure », dit Maître Retenue.",
      trouve: "<code>simplePaginate</code> ne compte pas le total : juste « précédent » et « suivant »."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Comment ça, sauf la première ? » Tison ne dormait pas. Il se pousse, lentement. Il regarde le plancher. « Lis, dit-il. Il faut bien que quelqu'un la lise. »",
      demande: "Les <code>Heure</code>, triées par <code>id</code>, 8 par page, avec des liens qui gardent la recherche.",
      montre: ["$heures = @;"],
      reponses: ["Heure::orderBy('id')->paginate(8)->withQueryString()"],
      faux: [
        { t: "Heure::orderBy('id')->paginate(8)", non: "À la page suivante, Marelle va encore perdre sa recherche." },
        { t: "Heure::orderBy('id')->get()->paginate(8)", non: "<code>paginate</code> remplace <code>get</code>. Il ne vient pas après." },
        { t: "Heure::orderBy('id')->withQueryString()->paginate(8)", non: "On découpe d'abord. Ce sont les <em>pages</em> qui ont des liens." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('heures', function (Blueprint $table) { $table->id(); $table->integer('annee'); $table->string('quand'); $table->integer('nombres'); });", "// app/Models/Heure.php", "class Heure extends Model { }", "// routes/web.php", "Route::get('/heures', function () {", "@", "return $heures->map(fn ($h) => \"$h->quand : $h->nombres\")->implode(\"\\n\") . (str_contains($heures->nextPageUrl(), 'annee=1710') ? '' : ' (recherche perdue)');", "});", "// console", "foreach (range(0, 19) as $i) DB::table('heures')->insert(['annee' => 1710, 'quand' => (16 + $i) % 24 . ' h', 'nombres' => $i ? 360 : 1000]);", "visiter('GET /heures?annee=1710');"], sortie: "16 h : 1000\n17 h : 360\n18 h : 360\n19 h : 360\n20 h : 360\n21 h : 360\n22 h : 360\n23 h : 360" },
      indices: [
        "Trier, découper, puis retenir la recherche.",
        "<code>orderBy('…')</code>, puis <code>paginate(…)</code>.",
        "Et au bout, <code>withQuery…()</code>."
      ],
      reussite: "Mille, pour commencer. Entre 16 h 43 et 17 h, elle comptait à toute allure : un nombre par seconde. Et puis, d'un coup, dix fois plus lentement. Et plus jamais autre chose."
    }
  ],
  fin: "« Elle a ralenti, dit Dame Pouce. — Elle devait être fatiguée. — Au bout d'un quart d'heure ? » Maître Retenue pose le doigt sur la ligne. Avant 17 h, elle se dépêche. À 17 h pile, elle prend tout son temps. « Que s'est-il passé, à cinq heures ? »",
  acquis: "Tu sais découper un résultat en pages, sans perdre la recherche ni tout recompter.",
  suite: "« L'ouverture de la foire au miel, dit Tison. Avec la fanfare. On l'entendait d'ici. » Il se mord la langue. « C'était sur l'affiche », ajoute-t-il. Tu les connais toutes, les affiches du village. Il n'y en a jamais eu pour la foire."
};
