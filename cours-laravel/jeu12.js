/* Leçon 12 — « Cap sur nulle part », épisode 12 : validate(), required, in, min, max, @error.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Par oui ou par non",
  decor: "cap-craque",
  decorFin: "cap-mouette",
  avant: "Capitaine Sans-Nom, c'est toi. Tu as emmené cent seize passagers, et tu ne sais plus ce que tu en as fait.",
  debut: "Une dragonne de bois qui craque quand elle ment, c'est un excellent témoin. À condition de ne pas la laisser bavarder : elle noie tout. Il faut des questions fermées, et des réponses qu'on <em>vérifie</em> avant d'y croire. Tout ce qui vient du dehors est suspect. Même en bois.",
  but: "Fais parler L'Éloquente. Par oui, ou par non.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, régler l'instrument. « As-tu mangé les biscuits ? — Quels biscuits ? C'est compliqué. Et qu'appelle-t-on <em>manger</em> ? » Non. Il faut une réponse, et deux mots possibles.",
      demande: "Quelle règle n'accepte que « oui » ou « non », et refuse le silence ?",
      montre: ["$request->validate(['reponse' => @]);", "return 'Noté : ' . $request->input('reponse');"],
      choix: [
        { t: "'in:oui,non'", non: "Le silence passe entre les mailles : si la case n'arrive pas du tout, personne ne la contrôle." },
        { t: "'required|in:oui,non'", oui: true },
        { t: "'required|max:3'", non: "« Bof » tient en trois lettres. Elle est ravie." },
        { t: "'required|string'", non: "Elle prend une grande inspiration, et elle commence un poème." }
      ],
      preuve: { lang: "laravel", dans: ["// routes/web.php", "Route::get('/q', fn () => csrf_field());", "Route::post('/q', function (Request $request) {", "@", "});", "// console", "visiter('POST /q', 'POST /q reponse=bof', 'POST /q reponse=non');"], sortie: "→ /q\n→ /q\nNoté : non" },
      indices: [
        "Deux règles, séparées par une barre verticale.",
        "La première interdit le silence : « obligatoire », en anglais.",
        "La deuxième donne la liste des mots permis, après <code>in:</code>"
      ],
      reussite: "« As-tu mangé les biscuits ? — Non. » <em>Crac !</em> L'instrument marche à merveille. « C'était pour une dégustation », proteste-t-elle. <em>Crac.</em>",
      trouve: "<code>required</code> : obligatoire. <code>in:oui,non</code> : une liste fermée. La barre <code>|</code> sépare les règles d'un champ."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Une mouette apporte une réponse déjà remplie, « pour vous aider. G. » Dans l'enveloppe, la case <code>reponse</code>. Et une deuxième, glissée dessous : <code>cap</code>.",
      demande: "Le formulaire apporte <code>reponse=oui</code> et <code>cap=nord</code>. Que répond le navire ?",
      montre: ["$valides = $request->validate([", "    'reponse' => 'required|in:oui,non',", "]);", "return 'Cases reçues : ' . count($valides);"],
      reponses: ["Cases reçues : 1"],
      faux: [
        { t: "Cases reçues : 2", non: "Personne n'a donné de règle à <code>cap</code>. Il n'entre donc pas dans <code>$valides</code>." },
        { t: "Cases reçues : 0", non: "« Oui » est une bonne réponse. Cette case-là passe." },
        { t: "Cases reçues : oui", non: "<code>count</code> compte les cases. Il ne lit pas ce qu'il y a dedans." }
      ],
      preuve: { lang: "laravel", dans: ["// routes/web.php", "Route::get('/q', fn () => csrf_field());", "Route::post('/q', function (Request $request) {", "@", "});", "// console", "visiter('POST /q reponse=oui&cap=nord');"] },
      indices: [
        "<code>validate()</code> ne rend que ce qu'il a contrôlé.",
        "Combien de champs ont une règle ?",
        "Un seul des deux."
      ],
      reussite: "La case de trop est restée dehors, avec la mouette. Elle a l'air vexée. Au loin, Graticule hausse une épaule. « Il fallait essayer », dit l'épaule.",
      trouve: "<code>validate()</code> rend les champs contrôlés, et rien d'autre. Une case ajoutée en douce ne passe pas."
    },
    {
      type: "toucher", code: true,
      recit: "« Sont-ils vivants ? — Ah, ça ! C'est une <em>très</em> longue histoire, qui commence un soir de… » Refusé. Il faut lui dire pourquoi, sur la voile, juste sous la case.",
      demande: "Qu'est-ce qui affiche l'explication du refus ?",
      montre: ["@error('reponse')", "    <p>@</p>", "@enderror"],
      choix: [
        { t: "{{ old('reponse') }}", non: "Ça, c'est ce qu'elle a répondu. Tu lui rends son poème." },
        { t: "{{ $reponse }}", non: "Cette variable n'existe pas ici. Blade t'en offre une autre, faite pour cela." },
        { t: "{{ $message }}", oui: true }
      ],
      preuve: { lang: "blade", dans: ["{{-- resources/views/q.blade.php --}}", "@csrf", "@", "// routes/web.php", "Route::get('/q', fn () => view('q'));", "Route::post('/q', function (Request $request) { $request->validate(['reponse' => 'required|in:oui,non']); });", "// console", "visiter('POST /q reponse=poeme', 'ACTUALISER');"], sortie: "→ /q\n<p>The selected reponse is invalid.</p>" },
      indices: [
        "Dans ce bloc, Blade fournit une variable toute prête.",
        "Elle contient… un message.",
        "Et l'on affiche une variable avec ses doubles accolades."
      ],
      reussite: "« <em>The selected reponse is invalid.</em> » Elle lit. Elle se tait. Autour d'elle, sans bruit, tout l'équipage s'est approché. Le poulpe se tient les mains. Toutes.",
      trouve: "<code>@error('champ')</code> ne s'affiche qu'en cas de refus, et <code>$message</code> dit pourquoi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cette fois, tu écris la question toi-même. Elle ne doit être ni vide, ni trop courte, ni interminable. Et la réponse : oui, ou non. Rien d'autre. Ta main tremble un peu.",
      demande: "Règles : <code>question</code>, obligatoire, 5 à 100 caractères ; <code>reponse</code>, obligatoire, « oui » ou « non ».",
      montre: ["$valides = $request->validate([", "    @", "]);"],
      reponses: ["'question' => 'required|min:5|max:100',\n'reponse' => 'required|in:oui,non',", "'question' => 'required|min:5|max:100',\n'reponse' => 'required|in:oui,non'", "'question' => 'required|string|min:5|max:100',\n'reponse' => 'required|in:oui,non',", "'question' => 'required|string|min:5|max:100',\n'reponse' => 'required|in:oui,non'", "'question' => 'required|max:100|min:5',\n'reponse' => 'required|in:oui,non',", "'question' => ['required', 'min:5', 'max:100'],\n'reponse' => ['required', 'in:oui,non'],"],
      faux: [
        { t: "'question' => 'required|min:5',\n'reponse' => 'required|in:oui,non',", non: "Elle peut donc durer trois jours. Il manque la limite du haut." },
        { t: "'question' => 'required|max:100',\n'reponse' => 'required|in:oui,non',", non: "« Euh ? » passe. Il manque la limite du bas." },
        { t: "'question' => 'min:5|max:100',\n'reponse' => 'in:oui,non',", non: "Et si elle n'envoie rien du tout ? Deux silences, et tout passe." },
        { t: "'question' => 'required|5|100',\n'reponse' => 'required|in:oui,non',", non: "Cinq quoi ? Cent quoi ? Chaque limite a un nom : la plus petite, la plus grande." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// routes/web.php", "Route::get('/q', fn () => csrf_field());", "Route::post('/q', function (Request $request) {", "@", "return $valides['question'] . ' — ' . $valides['reponse'];", "});", "// console", "ob_start(); visiter('POST /q question=Euh&reponse=non', 'POST /q question=' . str_repeat('a', 101) . '&reponse=non', 'POST /q reponse=non', 'POST /q question=Oui+ou+non', 'POST /q question=Oui+ou+non&reponse=bof'); if (ob_get_clean() !== str_repeat(\"→ /q\\n\", 5)) echo 'une mauvaise réponse est passée. ';", "visiter('POST /q question=Leur+ai-je+fait+du+mal+%3F&reponse=non');"], sortie: "Leur ai-je fait du mal ? — non" },
      indices: [
        "Une ligne par champ : son nom, une flèche, ses règles.",
        "Pour la question, trois règles : obligatoire, minimum, maximum.",
        "<code>required|min:…|max:…</code>, puis <code>required|in:…</code>"
      ],
      reussite: "« Est-ce que je leur ai fait du mal ? » Le navire entier retient son souffle. <em>L'Éloquente</em> ouvre un œil, puis l'autre. Elle te regarde bien en face. « Non », dit-elle."
    }
  ],
  fin: "Tu attends le craquement. Le vent. La mer. Une mouette. Rien. « Ils vont bien ? — Oui. » Rien. « Tous ? — Tous. » Tison éclate en sanglots, et met le feu à son pompon. « Alors, <em>où</em> sont-ils ? » Elle ouvre la gueule, et la referme. On ne répond pas à cela par oui.",
  acquis: "Tu sais valider ce qui arrive du dehors, et expliquer un refus.",
  suite: "« C'est <em>toi</em> qui m'as fait jurer, dit-elle. Et tu t'es laissé un mot. Tu as dit : il ne se lira qu'une fois. » Dans la cabine, sous l'oreiller, il y a une enveloppe mince. Et, dessus : « Respire d'abord. »"
};
