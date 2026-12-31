/* Leçon 5 — « Cap sur nulle part », épisode 5 : passer des données à la vue, @foreach, @forelse, $loop.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Merci pour rien",
  decor: "cap-cageot",
  decorFin: "cap-prince",
  avant: "Du dehors, on ne voit que les voiles, et Badigeon y peint ce qu'elle veut. Dans les sardines, quelqu'un a éternué.",
  debut: "Au fond du cageot, il y a un dragon de mer. Neuf ans, une sardine sur la tête. Il s'appelle Bigorneau. « Je voudrais aller nulle part, s'il vous plaît. » Tison éclate de rire. Le poulpe ne rit pas. Rabot ne rit pas. « On va d'abord te mettre sur la liste », dit doucement <em>L'Éloquente</em>.",
  but: "Affiche qui est à bord.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Le contrôleur prépare une petite caisse : des étiquettes, et ce qu'il y a dedans. La vue ouvre la caisse, et chaque étiquette devient une variable. Badigeon attend, le pinceau levé.",
      demande: "Complète la vue : elle doit afficher le nombre de personnes à bord.",
      montre: ["// app/Http/Controllers/BordController.php", "public function index()", "{", "    $equipage = ['Bâbord', 'Rabot', 'Badigeon', 'Bigorneau'];", "    return view('bord', ['noms' => $equipage, 'combien' => count($equipage)]);", "}", "{{-- resources/views/bord.blade.php --}}", "<h1>{{ @ }} à bord</h1>"],
      reponses: ["$combien", "count($noms)"],
      faux: [
        { t: "$equipage", non: "Ce nom-là est resté dans le contrôleur. La vue ne connaît que les étiquettes de la caisse." },
        { t: "combien", non: "Il lui manque son dollar : c'est une variable." },
        { t: "$noms", non: "Ça, c'est toute la liste. On veut leur nombre." },
        { t: "count($equipage)", non: "La vue ne sait pas ce qu'est <code>$equipage</code>. Regarde les étiquettes, à gauche des flèches." }
      ],
      preuve: { lang: "blade", dans: ["@", "// console", "visiter('GET /');", "// routes/web.php", "Route::get('/', [BordController::class, 'index']);"], sortie: "<h1>4 à bord</h1>" },
      indices: [
        "Le deuxième argument de <code>view()</code> est la caisse.",
        "À gauche de chaque flèche, une étiquette. À droite, ce qu'il y a dedans.",
        "L'étiquette, avec un dollar devant."
      ],
      reussite: "« Quatre à bord », lit Tison. Il recompte sur ses griffes. Il y a aussi Madame Coupée, à la passerelle. Et lui. Et toi. On n'est jamais d'accord sur ce qui compte.",
      trouve: "<code>view('nom', ['cle' => $valeur])</code> : dans la vue, la clé devient <code>$cle</code>. Rien d'autre ne passe."
    },
    {
      type: "toucher", code: true,
      recit: "Badigeon peint la suite, et s'arrête net. « Une variable que je ne connais pas ! » Sur la voile, en lettres rouges : <em>Undefined variable $total</em>. Le contrôleur jure qu'il a bien compté.",
      demande: "Touche la ligne à corriger.",
      montre: ["$noms = ['Bâbord', 'Rabot', 'Bigorneau'];", "$total = count($noms);", "return view('bord', ['noms' => $noms]);"],
      choix: [
        { t: "$noms = ['Bâbord', 'Rabot', 'Bigorneau'];", non: "Trois noms, bien écrits. Ils arrivent tous les trois." },
        { t: "$total = count($noms);", non: "Il a bien compté. Mais à qui l'a-t-il dit ?" },
        { t: "return view('bord', ['noms' => $noms]);", oui: true }
      ],
      preuve: { lang: "laravel", corrige: "return view('bord', ['noms' => $noms, 'total' => $total]);", dans: ["// routes/web.php", "Route::get('/', function () {", "@", "});", "{{-- resources/views/bord.blade.php --}}", "<p>{{ $total }} noms, dont {{ $noms[2] }}</p>", "// console", "visiter('GET /');"], sortie: "<p>3 noms, dont Bigorneau</p>" },
      indices: [
        "La vue ne voit que ce qu'on lui donne.",
        "Le compte est fait, mais il est resté dans le contrôleur.",
        "Ouvre la caisse : qu'est-ce qu'il y manque ?"
      ],
      reussite: "Le total était resté sur le quai. On le met dans la caisse. « Trois noms », lit Bigorneau, et il pose une nageoire sur le sien. C'est la première liste où il est content d'être.",
      trouve: "« Undefined variable » dans une vue : le contrôleur a oublié une clé."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans une boucle, Blade offre une variable en cadeau : <code>$loop</code>. Elle sait où l'on en est. Le poulpe s'en méfie : elle a deux façons de compter, et l'une des deux commence à zéro.",
      demande: "Qu'est-ce qui s'écrit pour Rabot ?",
      montre: ["{{-- $noms contient 'Bâbord', 'Rabot', 'Bigorneau' --}}", "@foreach ($noms as $n)", "    {{ $loop->index }}. {{ $n }}", "@endforeach"],
      reponses: ["1. Rabot"],
      faux: [
        { t: "2. Rabot", non: "Ça, ce serait <code>$loop->iteration</code>, qui commence à 1. <code>index</code> commence à zéro." },
        { t: "0. Rabot", non: "Zéro, c'est pour le premier : Bâbord." },
        { t: "Rabot", non: "Il y a aussi quelque chose devant le point." }
      ],
      preuve: { lang: "blade", dans: ["{{-- resources/views/v.blade.php --}}", "@", "// routes/web.php", "Route::get('/', fn () => view('v', ['noms' => ['Bâbord', 'Rabot', 'Bigorneau']]));", "// console", "echo explode(\"\\n\", trim(preg_replace('~\\n\\s*~', \"\\n\", page('GET /'))))[1];"] },
      indices: [
        "<code>index</code> et <code>iteration</code> ne partent pas du même nombre.",
        "Comme dans un tableau PHP, le premier porte le numéro zéro.",
        "Rabot est le deuxième."
      ],
      reussite: "Rabot est très fier d'être numéro un. En fouillant sous les sardines, Tison a trouvé autre chose. Un gros livre, doré sur la tranche. Le livre d'or du navire.",
      trouve: "<code>$loop->index</code> part de 0, <code>$loop->iteration</code> part de 1."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un livre d'or ! Des dizaines de gens ont donc voyagé ici, et laissé un mot. On va l'afficher sur la grande voile. S'il n'y a personne, il faudra le dire aussi, poliment.",
      demande: "Avec <code>@forelse</code> : une puce <code>&lt;li></code> par <code>$s</code> de <code>$signatures</code>. Si elle est vide : <code>&lt;p>Personne.&lt;/p></code>",
      reponses: ["@forelse ($signatures as $s)\n    <li>{{ $s }}</li>\n@empty\n    <p>Personne.</p>\n@endforelse"],
      faux: [
        { t: "@foreach ($signatures as $s)\n    <li>{{ $s }}</li>\n@empty\n    <p>Personne.</p>\n@endforeach", non: "<code>@foreach</code> ne prévoit pas la page blanche. Il en faut une qui sache quoi faire du vide." },
        { t: "@forelse ($signatures as $s)\n    <li>{{ $s }}</li>\n@else\n    <p>Personne.</p>\n@endforelse", non: "Ce n'est pas « sinon », c'est « si c'est vide ». En anglais." },
        { t: "@forelse ($signatures as $s)\n    <li>{{ $s }}</li>\n@empty\n    <p>Personne.</p>\n@endforeach", non: "On referme avec le même mot que celui qui a ouvert." },
        { t: "@forelse ($signatures as $s)\n    <li>$s</li>\n@empty\n    <p>Personne.</p>\n@endforelse", non: "Sans ses accolades, Badigeon peint un dollar et un s, autant de fois qu'il y a de gens." }
      ],
      preuve: { lang: "blade", page: true, dans: ["{{-- resources/views/v.blade.php --}}", "@", "// routes/web.php", "Route::get('/{n}', fn (int $n) => view('v', ['signatures' => array_slice(['Merci pour rien !', 'Merci de m’avoir emmenée nulle part.', 'Merci pour rien, vraiment.'], 0, $n)]));", "// console", "visiter('GET /3', 'GET /0');"], sortie: "<li>Merci pour rien !</li>\n<li>Merci de m’avoir emmenée nulle part.</li>\n<li>Merci pour rien, vraiment.</li>\n<p>Personne.</p>" },
      indices: [
        "Quatre mots de Blade : on ouvre, « vide », on ferme, et les accolades au milieu.",
        "<code>@forelse (… as …)</code>, la puce, <code>@empty</code>, le paragraphe.",
        "On referme avec <code>@endforelse</code>."
      ],
      reussite: "Quarante pages, et toujours la même chose. « Merci pour rien. » « Merci de m'avoir emmenée nulle part. » Tison est outré. « Quelle bande d'ingrats ! » Bigorneau, lui, sourit jusqu'aux nageoires."
    }
  ],
  fin: "« Tu fuis quelqu'un ? » demandes-tu à Bigorneau. Il sort une affiche, pliée en huit. « PERDU : Prince des Marées. Récompense. — Je ne suis pas perdu, dit-il. Je sais très bien où je suis. C'est eux qui ne savent pas. » C'est la chose la plus sensée qu'on ait dite à bord depuis cinq jours.",
  acquis: "Tu sais passer des données du contrôleur à la vue, les parcourir, et prévoir la page vide.",
  suite: "À l'aube, la voile blanche est contre vous, bord à bord. Un navire si droit qu'on le dirait tracé à la règle : <em>L'Exacte</em>. Un homme mince, en gants blancs, soulève son chapeau. « Pardonnez-moi, dit-il. J'ai quelques questions. »"
};
