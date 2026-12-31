/* Leçon 18 — « Cap sur nulle part », épisode 18 : routes/api.php, le JSON automatique, 422, 404 plutôt que 403.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "On n'interdit pas le vide",
  decor: "cap-automate",
  decorFin: "cap-gomme",
  avant: "À Graticule, le poulpe a répondu « interdit ». Il en a conclu qu'il y avait quelque chose.",
  debut: "Il n'use plus sa voix. Il a mis à l'eau une machine, une boîte à antennes, qui pose mille questions à la minute, et ne parle que le JSON. <em>Bip. /api/plage ? Bip. /api/cabanes/1 ? Bip.</em> Ça ne dort pas. Ça ne se vexe pas. Et surtout, ça <em>compare</em> les réponses.",
  but: "Réponds à la machine, sans rien avouer.",
  etapes: [
    {
      type: "ecrire",
      recit: "Une machine n'a pas besoin de voiles : elle veut des faits, tout nus. On lui réserve un fichier de routes, <code>routes/api.php</code>. Pour commencer, quelque chose d'inoffensif : la météo.",
      demande: "À quelle adresse trouve-t-elle cette réponse ?",
      montre: ["// routes/api.php", "Route::get('/meteo', function () {", "    return ['ciel' => 'gris', 'sardines' => 3];", "});"],
      reponses: ["/api/meteo", "api/meteo"],
      faux: [
        { t: "/meteo", non: "C'est ce qu'on a écrit. Mais dans ce fichier-là, Laravel ajoute quelque chose devant, tout seul." },
        { t: "/routes/api/meteo", non: "Le dossier du fichier ne se voit pas du dehors. Seulement un petit mot, devant." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "foreach (app('router')->getRoutes() as $r) if (str_ends_with($r->uri(), 'meteo')) echo '/', $r->uri(), PHP_EOL;", "visiter('GET /api/meteo', 'GET /meteo');"], sortie: "/api/meteo\n{\"ciel\":\"gris\",\"sardines\":3}\n404" },
      indices: [
        "Toutes les routes de ce fichier reçoivent le même préfixe.",
        "Il porte le nom du fichier.",
        "Une barre, <code>api</code>, une barre, puis la météo."
      ],
      reussite: "Un ciel gris, trois sardines, entre deux accolades. Le tableau est devenu du JSON tout seul. La machine avale, et redemande. Badigeon est vexée : « Elle ne regarde même pas les <em>dessins</em>. »",
      trouve: "<code>routes/api.php</code> : tout commence par <code>/api</code>. Un tableau ou un modèle devient du JSON, sans rien faire."
    },
    {
      type: "toucher",
      recit: "Elle essaie de <em>déposer</em> un objet, pour voir s'il coule. Elle a oublié une case. À un visiteur, on rendrait son formulaire. À une machine, on répond par un nombre.",
      demande: "Quel code reçoit-elle ?",
      montre: ["// la machine envoie : {\"nom\": \"caillou\"}", "$request->validate([", "    'nom' => 'required',", "    'poids' => 'required',", "]);"],
      choix: [
        { t: "201", non: "« Créé » ? Il manque le poids. Rien n'a été créé du tout." },
        { t: "404", non: "L'adresse existe. C'est ce qu'elle apporte qui ne va pas." },
        { t: "422", oui: true },
        { t: "302", non: "Ça, c'est renvoyer un navigateur vers le formulaire. Une machine n'a pas de formulaire." }
      ],
      preuve: { lang: "laravel", dans: ["// routes/api.php", "Route::post('/objets', function (Request $request) {", "@", "return response()->json([], 201);", "});", "// console", "ob_start(); visiter('POST /api/objets {\"nom\":\"caillou\"}'); echo substr(ob_get_clean(), 0, 3);"] },
      indices: [
        "Les données sont arrivées, et elles sont refusées.",
        "Un code qui commence par 4 : l'erreur vient de celui qui demande.",
        "Quatre cent vingt-deux."
      ],
      reussite: "422, avec les raisons, bien rangées : « The poids field is required. » La machine clignote. Elle n'a pas de poids à donner. Elle n'a jamais soulevé un caillou de sa vie.",
      trouve: "201 : créé. 204 : fait, rien à ajouter. 404 : introuvable. 422 : données refusées, avec les raisons."
    },
    {
      type: "toucher", code: true,
      recit: "<em>Cabane 1 ? Interdit. Cabane 2 ? Interdit. Cabane 999 ? Introuvable.</em> La machine s'allume comme un lampion. Deux réponses différentes ! Elle vient tout simplement de compter vos cabanes.",
      demande: "Que mettre, pour que la cabane 1 réponde comme la 999 ?",
      montre: ["public function show(Request $request, int $id)", "{", "    $cabane = Cabane::findOrFail($id);", "    if (!$request->user()) {", "        @;", "    }", "    return $cabane;", "}"],
      choix: [
        { t: "abort(403)", non: "C'est justement ce qu'on a. « Interdit », c'est déjà un aveu." },
        { t: "return null", non: "200, et une page vide. Une case vide, c'est encore une case." },
        { t: "abort(404)", oui: true },
        { t: "abort(500)", non: "« Quelque chose s'est cassé, ici. » Ici, donc. Quelque chose." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('cabanes', function (Blueprint $table) { $table->id(); $table->timestamps(); });", "// app/Models/Cabane.php", "class Cabane extends Model { }", "// app/Http/Controllers/CabaneController.php", "@", "// routes/api.php", "Route::get('/cabanes/{id}', [CabaneController::class, 'show']);", "// console", "Cabane::create();", "foreach ([1, 999] as $i) { ob_start(); visiter(\"GET /api/cabanes/$i\"); $r = substr(ob_get_clean(), 0, 3); echo \"$i : $r\\n\"; }"], sortie: "1 : 404\n999 : 404" },
      indices: [
        "Que répond <code>findOrFail</code>, quand la cabane n'existe pas ?",
        "Il faut exactement le même code.",
        "« Introuvable », même si elle est là."
      ],
      reussite: "Cabane 1 : introuvable. Cabane 999 : introuvable. La machine compare. Elle recompare. Deux réponses identiques : elle déteste cela. Un filet de fumée lui sort d'une antenne.",
      trouve: "403, c'est avouer qu'il y a quelque chose. 404, c'est ne rien dire du tout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Mieux encore : ne pas avoir à mentir. Ne chercher que parmi ce qu'on a le droit de montrer. Ce qui est caché ne sera pas trouvé, voilà tout. Comme si cela n'avait jamais existé.",
      demande: "Rends le <code>Lieu</code> de cet id, cherché parmi ceux dont <code>visible</code> vaut vrai. Sinon : 404.",
      montre: ["public function show(int $id)", "{", "    return @;", "}"],
      reponses: ["Lieu::where('visible', true)->findOrFail($id)", "Lieu::where('visible', 1)->findOrFail($id)", "Lieu::where('visible', '=', true)->findOrFail($id)"],
      faux: [
        { t: "Lieu::findOrFail($id)", non: "Elle demande le numéro 2, et tu lui montres la plage. En JSON, mais tout de même." },
        { t: "Lieu::where('visible', true)->find($id)", non: "Un lieu caché donne <code>null</code> : 200, et du vide. Pour elle, c'est un indice." },
        { t: "Lieu::where('visible', true)->get()", non: "Toute la liste, d'un coup ? Elle n'en demandait qu'un." },
        { t: "Lieu::find($id)->where('visible', true)", non: "Tu trouves d'abord, et tu tries après. C'est l'ordre inverse qu'il faut." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('lieux', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->boolean('visible'); });", "// app/Models/Lieu.php", "protected $table = 'lieux';", "// app/Http/Controllers/LieuController.php", "@", "// routes/api.php", "Route::get('/lieux/{id}', [LieuController::class, 'show']);", "// console", "DB::table('lieux')->insert([['nom' => 'le rocher aux mouettes', 'visible' => 1], ['nom' => 'la plage', 'visible' => 0]]);", "foreach ([1, 2, 99] as $i) { ob_start(); visiter(\"GET /api/lieux/$i\"); $r = ob_get_clean(); echo $i, ' : ', str_starts_with($r, '404') ? 'introuvable' : json_decode($r)->nom, \"\\n\"; }"], sortie: "1 : le rocher aux mouettes\n2 : introuvable\n99 : introuvable" },
      indices: [
        "La condition d'abord, la recherche ensuite.",
        "La condition : <code>where('visible', true)</code>.",
        "La recherche qui donne un 404 toute seule : <code>findOrFail</code>."
      ],
      reussite: "<em>Bip.</em> La plage, la lune, le numéro 99 : pour elle, tout est pareil. Introuvable, introuvable. Elle compare une dernière fois, elle tremble, et elle s'éteint. On l'entend couler. <em>Blop.</em>"
    }
  ],
  fin: "Dans la brume, on gomme. Graticule efface « Ici, quelque chose ». Puis la gomme s'arrête, au milieu du mot. « Hier, vous m'avez dit <em>interdit</em>, remarque-t-il. Aujourd'hui, <em>introuvable</em>. Lequel des deux jours vous trompiez-vous ? » Il ne dit pas « mentiez ». Il est poli. Il est très, très fort.",
  acquis: "Tu sais répondre en JSON, avec le bon code, et te taire quand il le faut.",
  suite: "« Il lui faut une preuve, dit Bigorneau. Quelque chose d'écrit. » Et tu penses aux carnets. Un navire note tout : qui monte, qui descend, à quelle heure, et où. Depuis un an. À l'arrière, une planche grince. Ce n'est pas <em>L'Éloquente</em>."
};
