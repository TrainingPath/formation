/* Leçon 16 — « Cap sur nulle part », épisode 16 : Hash::make, Auth::attempt, le refus vague, @auth et @guest.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Admettons",
  decor: "cap-coupee",
  decorFin: "cap-rien",
  avant: "Personne ne connaît ton visage : n'importe qui peut dire qu'il est toi. Une chaloupe blanche approche.",
  debut: "Trois coups, bien espacés. « Bonsoir, dit Graticule. <em>Admettons</em> que je sois Capitaine Sans-Nom. » Il ne ment pas : il admet. Madame Coupée pose son tricot. Elle ne regarde ni son chapeau, ni ses gants. « Admettons, dit-elle. Le mot de passe ? »",
  but: "Prouve que c'est bien toi.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Madame Coupée garde les mots de passe dans son tricot. Si on le lui volait, il ne faudrait pas qu'on puisse les lire. Elle a seulement besoin de pouvoir <em>vérifier</em>.",
      demande: "Que tricote-t-elle ?",
      montre: ["$m = Matelot::create(['nom' => 'Sans-Nom', 'passe' => @]);"],
      choix: [
        { t: "$secret", non: "En clair, dans la laine. Le premier voleur de pelotes est capitaine." },
        { t: "strrev($secret)", non: "À l'envers ? Il a un miroir." },
        { t: "Hash::make($secret)", oui: true },
        { t: "Hash::check($secret)", non: "Vérifier, c'est pour plus tard, et il faudra comparer à quelque chose. Il faut d'abord <em>fabriquer</em> l'empreinte." }
      ],
      preuve: { lang: "laravel", dans: ["// database/migrations/1_a.php", "Schema::create('matelots', function (Blueprint $table) { $table->id(); $table->string('nom'); $table->string('passe'); $table->timestamps(); });", "// app/Models/Matelot.php", "protected $fillable = ['nom', 'passe'];", "// console", "$secret = 'sardine';", "@", "echo in_array($secret, [$m->passe, strrev($m->passe)]) ? 'lisible' : 'illisible', Hash::check($secret, $m->passe) ? ', mais vérifiable' : '';"], sortie: "illisible, mais vérifiable" },
      indices: [
        "Une empreinte : on sait la refaire, on ne sait pas la défaire.",
        "En anglais, ce hachis-là s'appelle <em>hash</em>.",
        "Et l'on veut en fabriquer une : <code>make</code>."
      ],
      reussite: "Soixante signes sans queue ni tête, au point mousse. Impossible d'en remonter le fil. « On peut vérifier, dit-elle. Pas deviner. » Et elle coupe sa laine d'un coup de dents.",
      trouve: "<code>Hash::make()</code> fabrique une empreinte. On ne garde jamais le mot de passe lui-même."
    },
    {
      type: "toucher",
      recit: "« Boussole ? » propose Graticule. Raté. Il n'a pas l'air déçu : il a ouvert son carnet. Selon ce qu'on va lui répondre, il en saura un peu plus. Ou rien.",
      demande: "Quelle réponse ne lui apprend rien ?",
      choix: [
        { t: "« Le nom est juste, mais pas le mot de passe. »", non: "Il note : « Le nom est juste. » La moitié du travail est faite." },
        { t: "« Identifiants incorrects. »", oui: true },
        { t: "« Ce capitaine-là n'existe pas. »", non: "Il barre ce nom, et il essaie le suivant. Il a toute la nuit." },
        { t: "« Vous brûlez, il commence par un R. »", non: "Madame Coupée te regarde. Très longuement." }
      ],
      indices: [
        "Imagine qu'il note chaque mot de la réponse.",
        "Est-ce le nom qui est faux, ou le mot de passe ? Ne le dis pas.",
        "La plus vague est la meilleure."
      ],
      reussite: "« Identifiants incorrects. » Il attend la suite. Il n'y a pas de suite. Il écrit la phrase, il la regarde, et il ne sait pas quoi en faire. C'est exactement ce qu'il fallait.",
      trouve: "Un refus de connexion reste vague. Dire ce qui est faux, c'est dire ce qui est juste."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au-dessus de la passerelle, une petite voile. Elle ne dit pas la même chose à tout le monde. Graticule, qui n'est pas entré, se penche pour la lire. Il a sorti ses lunettes.",
      demande: "Que lit-il ?",
      montre: ["@auth", "    <p>Bonsoir, {{ Auth::user()->name }}. Soupe à sept heures.</p>", "@endauth", "@guest", "    <p>Qui va là ?</p>", "@endguest"],
      reponses: ["Qui va là ?"],
      faux: [
        { t: "Bonsoir, Graticule. Soupe à sept heures.", non: "Pour la soupe, il faut être connecté. Il a essayé, il n'est pas entré." },
        { t: "Bonsoir, Sans-Nom. Soupe à sept heures.", non: "Il a dit « admettons ». Le navire, lui, n'a rien admis du tout." }
      ],
      preuve: { lang: "blade", dans: ["{{-- resources/views/v.blade.php --}}", "@", "// routes/web.php", "Route::get('/', fn () => view('v'));", "// console", "lire('GET /');"] },
      indices: [
        "Deux blocs, et un seul s'affiche.",
        "<code>@auth</code>, c'est pour ceux qui sont connectés.",
        "« Guest », c'est l'invité : celui qui n'est pas entré."
      ],
      reussite: "« Qui va là ? », lit-il à voix haute. Il réfléchit un bon moment. « C'est une excellente question », dit-il. Et il la note.",
      trouve: "<code>@auth</code> : pour qui est connecté. <code>@guest</code> : pour les autres. <code>Auth::user()</code> : qui c'est."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« À toi », dit Madame Coupée. Elle n'a aucun faible pour les chapeaux. Elle compare ce qu'on lui dit avec ce qu'elle a tricoté, un point c'est tout. À son règlement, il manque une condition.",
      demande: "Complète : essaie de connecter avec <code>$identifiants</code>.",
      montre: ["$identifiants = $request->validate([", "    'email' => 'required|email', 'password' => 'required',", "]);", "if (@) {", "    $request->session()->regenerate();", "    return redirect()->intended('/');", "}", "return back()->withErrors(['email' => 'Identifiants incorrects.']);"],
      reponses: ["Auth::attempt($identifiants)", "Auth::attempt($identifiants) === true"],
      faux: [
        { t: "Auth::check()", non: "Ça demande si quelqu'un est <em>déjà</em> entré. Personne, pour l'instant. Et personne n'entrera jamais." },
        { t: "$identifiants", non: "Les deux cases sont remplies, donc c'est vrai. Pour tout le monde. Graticule essuie ses pieds, et il entre." },
        { t: "Hash::make($identifiants['password'])", non: "Tu fabriques une empreinte, et tu ne la compares à rien." },
        { t: "Auth::user($identifiants)", non: "Ça, c'est demander qui est là. Il faut d'abord <em>tenter</em> de le faire entrer." }
      ],
      preuve: { lang: "laravel", affiche: true, dans: ["// routes/web.php", "Route::get('/', fn () => 'À bord : ' . (Auth::user()->name ?? 'personne'));", "Route::get('/passerelle', fn () => csrf_field());", "Route::post('/passerelle', function (Request $request) {", "@", "});", "// console", "User::create(['name' => 'Sans-Nom', 'email' => 'capitaine@nulle.part', 'password' => 'rien']);", "visiter('POST /passerelle email=capitaine@nulle.part&password=boussole', 'GET /', 'POST /passerelle email=capitaine@nulle.part&password=rien', 'GET /');"], sortie: "→ /passerelle\nÀ bord : personne\n→ /\nÀ bord : Sans-Nom" },
      indices: [
        "C'est la façade <code>Auth</code> qui s'en occupe.",
        "« Tenter », en anglais. Elle rend vrai si l'empreinte correspond.",
        "<code>Auth::att…($identifiants)</code>"
      ],
      reussite: "« Alors ? Ce mot de passe ? » dit Madame Coupée. Tu regardes Graticule droit dans les yeux. « Rien », dis-tu. Elle hoche la tête, et elle t'ouvre la passerelle."
    }
  ],
  fin: "« Mais… ce capitaine n'a rien dit ! proteste Graticule. — Si », dit Madame Coupée. Et elle reprend son tricot. Il reste là un moment, sous la lanterne, le crayon en l'air. Puis il écrit, parce qu'il note toujours tout : « Mot de passe : a refusé de répondre. »",
  acquis: "Tu sais garder une empreinte plutôt qu'un mot de passe, connecter quelqu'un, et refuser sans rien trahir.",
  suite: "« Il n'est même pas méchant, dit Tison. Il veut juste <em>savoir</em>. » C'est bien ce qui fait peur. Prouver qui l'on est, c'est réglé. Reste à dire qui a le droit d'aller où. Et là-bas, dans la brume, une petite lumière vient de s'allumer. On vous attend."
};
