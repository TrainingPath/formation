/* Leçon 13 — « Qui a mangé l'âge du capitaine ? », épisode 13 : l'affichage brut d'un texte de client, l'ordre d'un middleware, nosniff, l'affichage échappé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Ne reniflez pas",
  decor: "age-danse",
  decorFin: "age-ponton",
  avant: "Vendredi 13. Un client a fait écrire un mot sur son gâteau, au sucre glace, entre deux chevrons.",
  debut: "On apporte le gâteau en vitrine. Dessus, il est écrit : <em>&lt;dansez></em>. Et tout le monde danse. Maître Palais, le docteur, l'huissier avec son sablier. Personne ne l'a décidé. La vitrine obéit à ce qu'elle affiche, dès que c'est entre chevrons.",
  but: "Une vitrine qui montre tout, et qui n'obéit à personne.",
  etapes: [
    {
      type: "toucher",
      recit: "La faute vient de <code>{!! !!}</code>, qui affiche sans rien neutraliser. Tu le cherches partout, en dansant. Il est dans trois pages. Deux montrent des mots de Frangipane. La troisième, les mots de n'importe qui.",
      demande: "Laquelle a fait danser tout le monde ?",
      montre: ["$ grep \"{!!\" *.blade.php", "accueil.blade.php:<h1>{!! $enseigne !!}</h1>", "commandes.blade.php:<p>{!! $commande->mot !!}</p>", "recettes.blade.php:<p>{!! $recette->texte !!}</p>"],
      choix: [
        { t: "<code>{!! $enseigne !!}</code>", non: "L'enseigne, c'est nous qui l'avons écrite. Elle ne fait danser personne, hélas." },
        { t: "<code>{!! $commande->mot !!}</code>", oui: true },
        { t: "<code>{!! $recette->texte !!}</code>", non: "Les recettes sont de la main de Frangipane. Elle écrit « pétrir », jamais « polka »." }
      ],
      preuve: { lang: "bash", avant: ["echo '<h1>{!! $enseigne !!}</h1>' > accueil.blade.php; echo '<p>{!! $commande->mot !!}</p>' > commandes.blade.php; echo '<p>{!! $recette->texte !!}</p>' > recettes.blade.php; echo '<p>{{ $total }}</p>' > caisse.blade.php"], ecran: ["echo '$ grep \"{!!\" *.blade.php'; grep \"{!!\" *.blade.php"] },
      indices: [
        "Pour chacune, demande : qui a écrit ce texte ?",
        "L'enseigne et les recettes viennent de la maison.",
        "Un mot sur un gâteau, c'est quelqu'un d'autre qui le dicte."
      ],
      reussite: "Tu effaces le mot. Tout le monde s'arrête, une jambe en l'air. « Personne n'a rien vu », dit l'huissier, en remettant son chapeau.",
      trouve: "<code>{!! !!}</code> : seulement pour ce qu'on a écrit soi-même. Jamais pour ce que tape un client."
    },
    {
      type: "ordonner", code: true,
      recit: "Un filtre va coller une consigne sur chaque page, à la sortie : <em>défense de t'encadrer</em>. Un voleur ne pourra plus la glisser, invisible, sous un faux bouton. Mais pour étiqueter une page, il faut d'abord qu'elle soit cuite.",
      demande: "Range le corps du filtre.",
      montre: ["public function handle(Request $request, Closure $next): Response", "{", "    @", "}"],
      morceaux: ["$response = $next($request);", "$response->headers->set('X-Frame-Options', 'DENY');", "return $response;"],
      intrus: [{ t: "return $next($request);", non: "Elle part sans étiquette, et tout ce qui suit ne sert plus à rien." }],
      preuve: { lang: "laravel", dans: ["// app/Http/Middleware/SecurityHeaders.php", "@", "// bootstrap/app.php", "return Illuminate\\Foundation\\Application::configure(basePath: dirname(__DIR__))->withRouting(web: __DIR__.'/../routes/web.php')->withMiddleware(fn (Illuminate\\Foundation\\Configuration\\Middleware $m) => $m->append(App\\Http\\Middleware\\SecurityHeaders::class))->withExceptions(fn () => null)->create();", "// routes/web.php", "Route::get('/', fn () => 'vitrine');", "// console", "[$code, $r, $page] = Visiteur::demander('GET', '/'); echo $code === 200 ? $page : 'panne', ' ; cadre : ', $r->headers->get('X-Frame-Options') ?? 'permis';"], sortie: "vitrine ; cadre : DENY" },
      indices: [
        "Pour poser une étiquette, il faut tenir la page.",
        "<code>$next($request)</code> laisse travailler la suite, et rend la page.",
        "On la reçoit, on l'étiquette, on la rend."
      ],
      reussite: "Chaque page sort avec sa consigne. Tison en décolle une, et se la met sur le ventre. On ne pourra plus l'encadrer non plus. Il regrette aussitôt.",
      trouve: "<code>$next($request)</code> d'abord. Les en-têtes se posent <em>sur</em> la réponse, puis on la rend."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un client dépose une <em>photo.jpg</em>. Tison s'approche, renifle. « Ça sent le programme. » Et il le lance. Les navigateurs ont le même défaut : ils devinent ce qu'est un fichier, au nez.",
      demande: "Donne à l'en-tête la valeur qui le leur interdit.",
      montre: ["$response->headers->set('X-Content-Type-Options', '@');"],
      reponses: ["nosniff"],
      faux: [
        { t: "no-sniff", non: "Sans trait d'union. Au moindre doute, le navigateur fait comme s'il n'avait rien lu." },
        { t: "DENY", non: "Ça, c'est la consigne des cadres. Le nez, c'est un autre mot." },
        { t: "true", non: "Vrai, mais quoi ? Cet en-tête ne connaît qu'un seul mot, et ce n'est pas celui-là." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Middleware/SecurityHeaders.php", "public function handle(Request $request, Closure $next): Response { $response = $next($request);", "@", "return $response; }", "// bootstrap/app.php", "return Illuminate\\Foundation\\Application::configure(basePath: dirname(__DIR__))->withRouting(web: __DIR__.'/../routes/web.php')->withMiddleware(fn (Illuminate\\Foundation\\Configuration\\Middleware $m) => $m->append(App\\Http\\Middleware\\SecurityHeaders::class))->withExceptions(fn () => null)->create();", "// routes/web.php", "Route::get('/', fn () => 'vitrine');", "// console", "echo 'consigne : ', Visiteur::demander('GET', '/')[1]->headers->get('X-Content-Type-Options');"], sortie: "consigne : nosniff" },
      indices: [
        "« Ne renifle pas », en anglais, et en un seul mot.",
        "Renifler : <em>to sniff</em>.",
        "Le mot « non », collé devant, avec ses deux premières lettres anglaises."
      ],
      reussite: "« Ne reniflez pas », traduit le docteur. Tison se bouche le nez, très digne, et se cogne au poêle.",
      trouve: "<code>nosniff</code> : un fichier est ce qu'il dit être. On ne devine pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les mots des clients, on veut les montrer quand même. Certains sont très beaux. Mais que ce soient des mots, et rien d'autre. Avec leurs chevrons, si ça leur fait plaisir.",
      demande: "Écris une cellule &lt;td> qui affiche le mot de $commande, sans danger.",
      montre: ["<table>", "@foreach ($commandes as $commande)", "    <tr>", "        @", "    </tr>", "@endforeach", "</table>"],
      reponses: ["<td>{{ $commande->mot }}</td>"],
      faux: [
        { t: "<td>{!! $commande->mot !!}</td>", non: "Et ça repart. La polka, cette fois. L'huissier mène." },
        { t: "<td>$commande->mot</td>", non: "Blade affiche exactement ça : un dollar, une flèche, et du charabia." },
        { t: "<td>{{ $commande }}</td>", non: "La commande entière : le prix, l'adresse, tout. On ne voulait que le mot." },
        { t: "{{ $commande->mot }}", non: "Le mot est bien affiché. Mais hors de sa cellule : il manque les deux balises." }
      ],
      preuve: { lang: "blade", dans: ["// app/Models/Commande.php", "protected $guarded = [];", "// routes/web.php", "Route::get('/', fn () => view('commandes', ['commandes' => [new \\App\\Models\\Commande(['mot' => '<dansez>', 'adresse' => 'secrète'])]]));", "{{-- resources/views/commandes.blade.php --}}", "@", "// console", "visiter('GET /');"], sortie: "<table>\n<tr>\n<td>&lt;dansez&gt;</td>\n</tr>\n</table>" },
      indices: [
        "Une balise qui ouvre, le mot, une balise qui ferme.",
        "Blade a deux façons d'afficher. Prends celle qui neutralise.",
        "Deux accolades de chaque côté, et rien d'autre."
      ],
      reussite: "<em>&lt;dansez></em>, lit-on dans la vitrine. Personne ne danse. Maître Palais a l'air un peu déçu. Il avait enfin trouvé le rythme."
    }
  ],
  fin: "« Mais qui a commandé ce gâteau ? » Pas de nom. Une adresse : <em>pédalo numéro 4</em>. « C'était pour elle, dit le capitaine. Elle adorait danser. — Qui ? » Il regarde la tortue. « Je veux dire, elle adore<em>ra</em>. Quand elle sera grande. »",
  acquis: "Tu sais montrer les mots des autres sans leur obéir.",
  suite: "À la fermeture, Maître Palais pose sa serviette rouge. Il n'a pourtant rien mangé. Il montre l'écran du doigt : quelque part dans le dépôt, il a trouvé un nombre. Tout seul, sur une ligne. Frangipane lit par-dessus son épaule. Elle s'assied par terre."
};
