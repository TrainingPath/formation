/* Leçon 13 — « Cap sur nulle part », épisode 13 : la session, les messages flash, APP_DEBUG.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "À ne lire qu'une fois",
  decor: "cap-mot",
  decorFin: "cap-gant",
  avant: "Les cent seize vont bien, et L'Éloquente n'a pas craqué. Tu t'es laissé un mot, qui ne se lira qu'une fois.",
  debut: "Un navire a deux mémoires. La première dure tout le voyage. L'autre ne tient que le temps d'une page : on la lit, et elle s'efface. « Tu te trompais toujours entre les deux, dit le poulpe. — Quand ça ? » Il remet ses bras sur sa bouche. Il commence à fatiguer.",
  but: "Lis ton propre message, sans le perdre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "On essaie d'abord la première. D'habitude, entre deux pages, un navire a tout oublié : chaque visite recommence à zéro. Sauf si l'on note quelque chose dans la <em>session</em>.",
      demande: "On visite <code>/barre</code>, puis <code>/pont</code>, puis encore <code>/pont</code>. Que répond la dernière page ?",
      montre: ["// routes/web.php", "Route::get('/barre', function () {", "    session(['cap' => 'plein sud']);", "    return 'Noté.';", "});", "Route::get('/pont', function () {", "    return session('cap', 'aucun cap');", "});"],
      reponses: ["plein sud"],
      faux: [
        { t: "aucun cap", non: "C'est la réponse de secours, quand rien n'a été noté. Or, on est passé par <code>/barre</code>." },
        { t: "Noté.", non: "Ça, c'est ce que répond <code>/barre</code>." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "ob_start(); visiter('GET /barre', 'GET /pont'); ob_end_clean(); visiter('GET /pont');"] },
      indices: [
        "Avec un tableau, <code>session()</code> écrit. Avec un nom, elle lit.",
        "Ce qui est écrit dans la session tient d'une page à l'autre.",
        "Le deuxième argument ne sert que si la case est vide."
      ],
      reussite: "Plein sud, encore, et encore. Celle-là ne lâche rien. C'est parfait pour un cap. Pour un secret, c'est une catastrophe : il resterait affiché jusqu'au bout du voyage.",
      trouve: "<code>session(['cle' => …])</code> écrit, <code>session('cle', 'défaut')</code> relit. Ça tient d'une page à l'autre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "L'autre mémoire, maintenant. Avant d'ouvrir l'enveloppe, mieux vaut savoir comment elle s'efface. « On n'a droit qu'à une lecture, dit le poulpe. Si tu clignes des yeux, tant pis. »",
      demande: "Le formulaire part, la cabine s'affiche. Puis on appuie sur F5. Que lit-on <em>après</em> F5 ?",
      montre: ["// routes/web.php", "Route::post('/ouvrir', function () {", "    return redirect()->route('cabine')->with('mot', 'Salut, toi.');", "});", "{{-- resources/views/cabine.blade.php --}}", "<p>{{ session('mot', 'Plus rien.') }}</p>"],
      reponses: ["Plus rien."],
      faux: [
        { t: "Salut, toi.", non: "Ça, c'était la première fois. <code>with()</code> attache un message qui ne vit que jusqu'à la page suivante." },
        { t: "404", non: "La cabine existe toujours. C'est le mot qui a disparu." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// routes/web.php", "Route::get('/ouvrir', fn () => csrf_field());", "Route::get('/cabine', fn () => view('cabine'))->name('cabine');", "// console", "ob_start(); visiter('POST /ouvrir', 'ACTUALISER'); ob_end_clean(); lire('ACTUALISER');"] },
      indices: [
        "C'est un message <em>flash</em>. Combien de temps dure un éclair ?",
        "La première page l'affiche. Et la suivante ?",
        "La session n'a plus rien : on lit la réponse de secours."
      ],
      reussite: "Une seule lecture, donc. Tu ouvres l'enveloppe. « Ils vont bien. Ne cherche pas où. Dès que tu le sauras, il le saura. » L'encre pâlit. C'est fini.",
      trouve: "<code>->with('cle', …)</code> après une redirection : un message flash. Il se lit une fois, puis il disparaît."
    },
    {
      type: "toucher", code: true,
      recit: "Un choc ! Une erreur, quelque part. Et <em>L'Éloquente</em>, de surprise, affiche <em>tout</em> sur ses voiles : les fichiers, les lignes, le contenu des tiroirs. À un mille, une longue-vue se lève.",
      demande: "Quelle ligne cache ces détails aux étrangers ?",
      montre: ["# .env", "@"],
      choix: [
        { t: "APP_NAME=Personne", non: "Joli nom. Et sous ce nom, en grand : tout le contenu des tiroirs." },
        { t: "APP_DEBUG=true", non: "C'est exactement ce qui est écrit en ce moment. Et la longue-vue se régale." },
        { t: "APP_DEBUG=false", oui: true },
        { t: "DEBUG=false", non: "Presque. Personne à bord ne connaît cette étiquette : il lui manque un morceau." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// routes/web.php", "Route::get('/', function () { throw new Exception('tiroir 3 : la liste des noms'); });", "// console", "echo str_contains(page('GET /'), 'tiroir 3') ? 'on lit tout' : 'on ne lit rien';"], sortie: "on ne lit rien" },
      indices: [
        "« Débogage », en anglais. Très utile chez soi, à la maison.",
        "Il faut l'<em>éteindre</em> quand des étrangers regardent.",
        "Vrai ou faux ? Faux."
      ],
      reussite: "Les voiles redeviennent blanches, avec trois mots d'excuse. C'est tout ce qu'un étranger a besoin de lire. La longue-vue se replie. Mais pas tout de suite.",
      trouve: "<code>APP_DEBUG=true</code> montre tout : bien chez soi. Devant des visiteurs : <code>false</code>, toujours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Réponds-toi, dit Bigorneau. Comme ça, la prochaine fois, tu sauras que tu savais. » C'est idiot, et c'est très malin. Tu prends la même encre bleue, celle qui ne se lit qu'une fois.",
      demande: "Redirige vers la route <code>cabine</code>, avec le message flash <code>mot</code> : « Bien reçu. »",
      montre: ["Route::post('/repondre', function () {", "    @", "});"],
      reponses: ["return redirect()->route('cabine')->with('mot', 'Bien reçu.');", "return to_route('cabine')->with('mot', 'Bien reçu.');"],
      faux: [
        { t: "session(['mot' => 'Bien reçu.']);\nreturn redirect()->route('cabine');", non: "Le mot arrive bien. Mais il reste affiché tout le voyage, sous le nez de tout le monde." },
        { t: "return redirect()->route('cabine');", non: "Tu cours à la cabine, et tu as oublié le mot en chemin." },
        { t: "return view('cabine')->with('mot', 'Bien reçu.');", non: "Ça, c'est donner une variable à une vue. Un message flash voyage avec une <em>redirection</em>." },
        { t: "redirect()->route('cabine')->with('mot', 'Bien reçu.');", non: "Tout est prêt, et rien n'est rendu. Il manque le premier mot de la ligne." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// routes/web.php", "Route::get('/repondre', fn () => csrf_field());", "Route::get('/cabine', fn () => view('cabine'))->name('cabine');", "@", "{{-- resources/views/cabine.blade.php --}}", "<p>{{ session('mot', 'Plus rien.') }}</p>", "// console", "lire('POST /repondre', 'ACTUALISER', 'ACTUALISER');"], sortie: "→ /cabine\nBien reçu.\nPlus rien." },
      indices: [
        "On rend une redirection, vers une route qui a un nom.",
        "À la fin de la ligne, on attache le message.",
        "<code>return redirect()->route('…')->with('…', '…');</code>"
      ],
      reussite: "« Dès que tu le sauras, il le saura. » Vous y pensez au même moment, et vous vous retournez. Sur le pont de <em>L'Exacte</em>, une main gantée tient un compas, bien à plat. Elle attend."
    }
  ],
  fin: "Voilà pourquoi tu as bu l'eau bleue. Graticule suit ce que tu <em>sais</em>. Alors tu as décidé de ne plus rien savoir. Tu as arraché les pages, vidé la cale, fait jurer tout le monde. Et depuis treize jours, sans le vouloir, port après port, tu remets tout en place.",
  acquis: "Tu sais garder une donnée d'une page à l'autre, faire passer un message d'un soir, et cacher tes erreurs aux étrangers.",
  suite: "« Arrête-toi là, dit <em>L'Éloquente</em>. Huit jours encore, et il devra rendre sa carte. » C'est raisonnable. C'est même très simple. Mais sous la coiffe de ton chapeau, quelque chose crisse. Une deuxième enveloppe, cachetée. De ton écriture : « Surtout pas. »"
};
