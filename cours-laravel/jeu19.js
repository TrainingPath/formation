/* Leçon 19 — « Cap sur nulle part », épisode 19 : les logs sans secrets, paginate(), links(), latest().
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "La page deux",
  decor: "cap-boite",
  decorFin: "cap-mouette-poste",
  avant: "Un jour « interdit », l'autre « introuvable » : Graticule veut une preuve écrite. Or, un navire note tout.",
  debut: "Le journal de bord n'est plus dans sa boîte. À sa place, un reçu, tracé à la règle : « Emprunté pour la nuit. Merci. G. » Tu te tournes vers <em>L'Éloquente</em>. « Qu'est-ce qu'il y avait, là-dedans ? » Elle fait un bruit de vieille armoire. « Tout », dit-elle.",
  but: "Découvre ce que Graticule a pu lire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le navire écrit dans son journal tout ce qui lui arrive, du plus banal au plus grave. C'est très utile, après un naufrage. Mais un journal, tout l'équipage le lit. Et parfois, quelqu'un d'autre.",
      demande: "Touche la ligne qui n'aurait jamais dû exister.",
      montre: ["Log::info('Départ du port', ['quai' => 7]);", "Log::info('Capitaine à bord', ['passe' => $passe]);", "Log::warning('Voile blanche en vue', ['milles' => 1]);", "Log::debug('Soupe servie', ['bols' => 9]);"],
      choix: [
        { t: "Log::info('Départ du port', ['quai' => 7]);", non: "Un quai, un numéro. Tout le port peut le savoir." },
        { t: "Log::info('Capitaine à bord', ['passe' => $passe]);", oui: true },
        { t: "Log::warning('Voile blanche en vue', ['milles' => 1]);", non: "Une situation louche, à surveiller : <code>warning</code> est fait pour cela." },
        { t: "Log::debug('Soupe servie', ['bols' => 9]);", non: "Neuf bols de soupe. Ce n'est pas un secret, c'est une fierté." }
      ],
      preuve: { lang: "laravel", corrige: "Log::info('Capitaine à bord', ['chapeau' => true]);", dans: ["$passe = 'sardine';", "@", "echo str_contains(file_get_contents('storage/logs/laravel.log'), 'sardine') ? 'le secret est dedans' : 'rien de secret';"], sortie: "rien de secret" },
      indices: [
        "Lis ce qui est entre crochets : c'est ce qui sera écrit en clair.",
        "Que pourrait-on faire, avec chacune de ces lignes ?",
        "L'une d'elles ouvre la passerelle."
      ],
      reussite: "Ton mot de passe, en toutes lettres ! Tu relis, le cœur battant : « passe : rien ». Il aura cru que la case était vide. Cette chance-là ne reviendra pas deux fois.",
      trouve: "Un journal se lit, se copie, s'emprunte. Jamais de mot de passe dedans."
    },
    {
      type: "ecrire",
      recit: "Il a emprunté autre chose : le livre d'or, et ses cent dix-sept signatures. Le navire n'en montre jamais tant d'un coup. Dix par page, pas une de plus.",
      demande: "Sur <code>?page=2</code>, quel est le numéro de la première signature affichée ?",
      montre: ["$signatures = Signature::orderBy('id')->paginate(10);"],
      reponses: ["11"],
      faux: [
        { t: "10", non: "Celle-là ferme la première page." },
        { t: "2", non: "C'est le numéro de la page, pas celui de la signature." },
        { t: "20", non: "Celle-là ferme la deuxième page. On cherche celle qui l'ouvre." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id(); $table->string('mot'); $table->timestamps(); });", "// app/Models/Signature.php", "class Signature extends Model { }", "// routes/web.php", "Route::get('/livre', function () {", "@", "return $signatures->first()->id;", "});", "// console", "foreach (range(1, 117) as $i) DB::table('signatures')->insert(['mot' => \"n° $i\"]);", "visiter('GET /livre?page=2');"], sortie: "11" },
      indices: [
        "Combien de signatures y a-t-il sur la première page ?",
        "La deuxième commence juste après.",
        "Dix, plus une."
      ],
      reussite: "La onzième. Et c'est là que tout se gâte. Sur la première page, dix fois « Merci pour rien ». Mais la onzième est de Prunelle, et Prunelle écrit comme elle parle : beaucoup.",
      trouve: "<code>paginate(10)</code> lit <code>?page=</code> tout seul, et ne remonte que dix lignes."
    },
    {
      type: "toucher", code: true,
      recit: "« Chère plage de Nulle-Part, je t'écris de la deuxième cabane à gauche… » Tu pâlis. L'a-t-il lue ? Tu regardes la voile du livre d'or. Dix signatures. Et dessous, rien. Badigeon a oublié quelque chose.",
      demande: "Quelle ligne aurait montré le chemin de la page 2 ?",
      montre: ["@foreach ($signatures as $s)", "    <p>{{ $s->mot }}</p>", "@endforeach", "@"],
      choix: [
        { t: "{{ $signatures->count() }}", non: "« 10 », écrit en bas de la page. Cela n'a jamais mené personne nulle part." },
        { t: "{{ $signatures->links() }}", oui: true },
        { t: "@yield('page 2')", non: "Un trou, dans une voile commune que personne ne remplit." }
      ],
      preuve: { lang: "blade", dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id(); $table->string('mot'); $table->timestamps(); });", "// app/Models/Signature.php", "class Signature extends Model { }", "// routes/web.php", "Route::get('/livre', fn () => view('livre', ['signatures' => Signature::paginate(10)]));", "{{-- resources/views/livre.blade.php --}}", "@", "// console", "foreach (range(1, 117) as $i) DB::table('signatures')->insert(['mot' => \"n° $i\"]);", "echo str_contains(page('GET /livre'), 'page=2') ? 'on peut tourner la page' : 'une seule page, dirait-on';"], sortie: "on peut tourner la page" },
      indices: [
        "Il faut afficher les liens vers les autres pages.",
        "« Liens », en anglais.",
        "C'est la liste paginée elle-même qui sait les fabriquer."
      ],
      reussite: "Elle a oublié les liens ! Sans eux, le visiteur croit avoir tout lu. « C'est un bug, dit le poulpe. — C'est le plus bel oubli de ma carrière », dit Badigeon. Et elle devient dorée.",
      trouve: "Sans <code>{{ $liste->links() }}</code>, personne ne verra jamais les pages suivantes. Un bug silencieux."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On ne compte pas deux fois sur un oubli. Si les signatures les plus <em>récentes</em> passent devant, celle de Prunelle, qui est vieille d'un an, coule tout au fond du livre. Vite, avant qu'il ne revienne.",
      demande: "Range dans <code>$signatures</code> les signatures, les plus récentes d'abord, dix par page.",
      montre: ["$signatures = @;"],
      reponses: ["Signature::latest()->paginate(10)", "Signature::orderBy('created_at', 'desc')->paginate(10)", "Signature::orderByDesc('created_at')->paginate(10)"],
      faux: [
        { t: "Signature::paginate(10)", non: "Dix par page, mais les plus vieilles devant. Prunelle est toujours page deux." },
        { t: "Signature::latest()->get()", non: "Les plus récentes d'abord, et les cent dix-sept d'un seul coup." },
        { t: "Signature::latest()->limit(10)->get()", non: "Dix, et pas une de plus : il n'y a plus de deuxième page du tout. C'est louche, un livre d'or d'une page." },
        { t: "Signature::orderBy('created_at')->paginate(10)", non: "Du plus vieux au plus neuf. C'est l'autre sens." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// database/migrations/1_a.php", "Schema::create('signatures', function (Blueprint $table) { $table->id(); $table->string('mot'); $table->timestamps(); });", "// app/Models/Signature.php", "class Signature extends Model { }", "// console", "foreach (range(1, 117) as $i) DB::table('signatures')->insert(['mot' => \"n° $i\", 'created_at' => now()->subDays(200 - $i)]);", "@", "echo count($signatures), ' par page, sur ', $signatures->total(), '. En tête : la ', $signatures->first()->mot;"], sortie: "10 par page, sur 117. En tête : la n° 117" },
      indices: [
        "Deux morceaux : le tri, puis le découpage en pages.",
        "Le tri a un raccourci : « les dernières », en anglais.",
        "<code>Signature::latest()->…(10)</code>"
      ],
      reussite: "Dix par dix, les plus récentes devant. Prunelle est maintenant à la page onze. « Personne n'est jamais allé à la page onze », dit le poulpe. C'est vrai pour tous les livres d'or du monde."
    }
  ],
  fin: "Au matin, une mouette rapporte le journal, avec un mot. « Merci. Passagers mécontents, capitaine muet, soupe excellente. Je n'ai pas de preuve. Je passerai donc voir moi-même, après-demain, à midi, quand la brume se lèvera. Respectueusement, G. »",
  acquis: "Tu sais découper une longue liste en pages, et tenir un journal qui ne trahit personne.",
  suite: "« Elle se lève ? dit Tison. La <em>brume</em> ? — Une fois l'an, répond <em>L'Éloquente</em>. Une heure. À midi. » Pas un craquement. Dans deux jours, il ne posera plus de questions. Il regardera. Et l'on ne peut pas répondre 404 à des yeux."
};
