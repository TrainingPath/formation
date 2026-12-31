/* Leçon 3 — « Cap sur nulle part », épisode 3 : les contrôleurs, make:controller, les noms convenus.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "« Fait », dit Rabot",
  decor: "cap-rabot",
  decorFin: "cap-chapeau",
  avant: "À Port-Tartine, on t'a pris pour quelqu'un d'autre, et le poulpe a changé de sujet. On recherche Capitaine Sans-Nom.",
  debut: "Rabot est le charpentier du bord. Un petit magicien couvert de copeaux, qui ne connaît qu'un mot. On lui dit ce qu'on veut, exactement. Il disparaît sous l'établi. Trois coups de marteau. « Fait. » Et c'est fait. Il ne demande jamais pourquoi. Il ne demande jamais rien, d'ailleurs.",
  but: "Donne un poste à chacun.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Toutes les réponses sont écrites en vrac dans la liste du poulpe. Il s'y perd. Il lui faudrait un poste à lui, avec ses gestes rangés dedans : une classe, <code>BarreController</code>.",
      demande: "Que dis-tu à Rabot ?",
      montre: ["@", "ls app/Http/Controllers"],
      choix: [
        { t: "php artisan make:BarreController", non: "Il a compris « fabrique », et le reste, non. D'abord la sorte d'objet, puis son nom." },
        { t: "php artisan make:controller BarreController", oui: true },
        { t: "php artisan controller BarreController", non: "Un contrôleur, oui… mais tu ne lui as pas dit quoi en faire. Il manque le verbe." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel eloquente", "cd eloquente", "{", "@", "} | tail -2"], sortie: "BarreController.php\nController.php" },
      indices: [
        "Un verbe anglais, deux-points, une sorte d'objet, puis le nom.",
        "« Fabrique », en anglais.",
        "<code>make:</code>, et ce qu'on veut fabriquer."
      ],
      reussite: "Toc, toc, toc. « Fait. » Un poste tout neuf, avec ses tiroirs et son écriteau, dans le bon dossier. Le poulpe s'y installe, et chaque bras trouve sa place du premier coup.",
      trouve: "<code>php artisan make:controller NomController</code> fabrique la classe, au bon endroit."
    },
    {
      type: "toucher", code: true,
      recit: "La liste des adresses n'a plus besoin de tout raconter. Elle dit seulement à qui s'adresser : quelle classe, et quel geste. Bâbord a déplié son poste, il attend qu'on l'appelle.",
      demande: "Comment la route désigne-t-elle le geste <code>index</code> du poste ?",
      montre: ["// app/Http/Controllers/BarreController.php", "class BarreController extends Controller", "{", "    public function index()", "    {", "        return 'Toute la barre à gauche !';", "    }", "}", "// routes/web.php", "Route::get('/barre', @);"],
      choix: [
        { t: "BarreController::index()", non: "Là, tu l'appelles tout de suite, toi-même. C'est à Laravel de l'appeler, au bon moment." },
        { t: "[BarreController::class, 'index']", oui: true },
        { t: "'BarreController.index'", non: "Un simple bout de texte. Personne à bord ne porte ce nom-là." },
        { t: "new BarreController", non: "Tout le poste, d'un coup ? Et quel geste, là-dedans ?" }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "visiter('GET /barre');"], sortie: "Toute la barre à gauche !" },
      indices: [
        "Deux choses à dire : quelle classe, quelle méthode.",
        "Deux choses, dans un tableau.",
        "La classe s'écrit avec <code>::class</code>, la méthode entre apostrophes."
      ],
      reussite: "« Toute la barre à gauche ! » Le navire vire si fort que Tison traverse le pont sur le ventre, en laissant une trace de suie. Au retour, il la repasse dans l'autre sens.",
      trouve: "<code>[NomController::class, 'methode']</code> : la route ne fait que désigner. Le contrôleur travaille."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque poste a les mêmes gestes, avec les mêmes noms. Ainsi, si Bâbord s'enrhume, n'importe quel poulpe peut le remplacer. <code>index</code> montre tout le monde. Il en reste un à deviner.",
      demande: "La deuxième ligne montre <em>un seul</em> passager. Quel est le nom convenu de cette méthode ?",
      montre: ["// routes/web.php", "Route::get('/passagers', [PassagerController::class, 'index']);", "Route::get('/passagers/{id}', [PassagerController::class, '@']);"],
      reponses: ["show"],
      faux: [
        { t: "index", non: "Celui-là montre toute la liste. On n'en veut qu'un." },
        { t: "create", non: "Celui-là montre un formulaire vide, pour en ajouter un." },
        { t: "store", non: "Celui-là range un nouveau venu. On ne veut que regarder." },
        { t: "display", non: "Joli, mais personne ne l'attend. Il y a un mot plus court, celui de tous les spectacles." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Http/Controllers/PassagerController.php", "class PassagerController extends Controller {", "public function index() { return 'tous'; }", "public function show(int $id) { return 'Passager n° ' . $id; }", "public function create() { return 'un formulaire'; }", "public function store() { return 'rangé'; }", "}", "@", "// console", "visiter('GET /passagers/3');"], sortie: "Passager n° 3" },
      indices: [
        "« Montrer », en anglais.",
        "Quatre lettres.",
        "Comme dans « one man … »."
      ],
      reussite: "« Et si je veux l'appeler autrement ? » demande Tison. Tu peux. Mais le prochain poulpe te cherchera dans tout le navire, avec ses huit bras, et il aura raison d'être fâché.",
      trouve: "<code>index</code> : la liste. <code>show</code> : un seul. <code>create</code> : le formulaire. <code>store</code> : enregistrer. Des noms que tout le monde connaît."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Rabot a fabriqué le poste des hamacs, mais il l'a laissé vide. « Fait ? » demande-t-il. Pas encore. Il manque un geste : dire quel hamac porte quel numéro.",
      demande: "Écris la méthode publique <code>show</code> : elle reçoit <code>int $id</code>, et rend « Hamac n° » suivi d'une espace et de l'id.",
      montre: ["class HamacController extends Controller", "{", "    @", "}"],
      reponses: ["public function show(int $id)\n{\n    return 'Hamac n° ' . $id;\n}", "public function show(int $id)\n{\n    return \"Hamac n° $id\";\n}", "public function show(int $id)\n{\n    return \"Hamac n° {$id}\";\n}", "public function show(int $id): string\n{\n    return 'Hamac n° ' . $id;\n}", "public function show($id)\n{\n    return 'Hamac n° ' . $id;\n}"],
      faux: [
        { t: "private function show(int $id)\n{\n    return 'Hamac n° ' . $id;\n}", non: "Privée, Laravel ne peut pas l'appeler. Il frappe, et personne n'ouvre." },
        { t: "public function show()\n{\n    return 'Hamac n° ' . $id;\n}", non: "Quel id ? La méthode ne le reçoit pas." },
        { t: "public function index(int $id)\n{\n    return 'Hamac n° ' . $id;\n}", non: "<code>index</code>, c'est pour toute la chambrée. On en montre un seul." },
        { t: "public function show(int $id)\n{\n    'Hamac n° ' . $id;\n}", non: "Elle le sait, et elle ne le dit pas. Il manque <code>return</code>." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// app/Http/Controllers/HamacController.php", "@", "// routes/web.php", "Route::get('/hamacs/{id}', [HamacController::class, 'show']);", "// console", "visiter('GET /hamacs/1');"], sortie: "Hamac n° 1" },
      indices: [
        "Une fonction dans une classe, que tout le monde peut appeler.",
        "<code>public function</code>, son nom, puis ce qu'elle reçoit entre parenthèses.",
        "Au milieu : <code>return</code>, le texte, un point, <code>$id</code>."
      ],
      reussite: "« Hamac n° 1 ». C'est le tien. Rabot regarde le hamac, il te regarde, il regarde le hamac. Il l'a taillé sur mesure. « Quand ça ? » demandes-tu. Il rougit jusqu'aux copeaux. « … Fait. »"
    }
  ],
  fin: "Le soir, chacun est à son poste : le poulpe à la barre, Rabot sous l'établi. Il en reste un, vide. Une chaise, une longue-vue, un chapeau pendu à un clou. « C'est à qui ? — À personne », dit <em>L'Éloquente</em>. <em>Crac.</em> Tu essaies le chapeau. Il te va très bien.",
  acquis: "Tu sais ranger le code dans un contrôleur, et y envoyer une route.",
  suite: "Tison l'essaie aussi. Il disparaît dedans. À l'aube, vous croisez des pêcheurs. Ils lèvent la tête, ils hurlent, et ils rament dans l'autre sens. Tu lèves la tête à ton tour. Et tu découvres enfin ce qu'il y a de peint sur vos voiles."
};
