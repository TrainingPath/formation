/* Leçon 9 — « Qui a mangé l'âge du capitaine ? », épisode 9 : douze signes au moins, une empreinte lente, un cookie en HTTPS, la règle par défaut.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Interdit aux moins de douze",
  decor: "age-nuit",
  decorFin: "age-tableau",
  avant: "Cette nuit, quelqu'un a essayé d'ouvrir la page de la boîte 42. Mot de passe : « laitue ». Trois fois.",
  debut: "Lundi. Ici, tout le monde a le même genre de mot de passe : son plat préféré, son prénom, son pédalo. « Le mien, dit Frangipane, c'est mon â… » Elle met la main devant sa bouche. Il est temps d'ouvrir des comptes sérieux : client, vendeur, admin.",
  but: "Des comptes que l'on n'ouvre pas avec une feuille de salade.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le visiteur de la nuit reviendra peut-être. Il fera un effort. Tu essaies trois mots d'avance, avec la règle de la leçon. Elle n'admire rien. Elle compte.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["$regle = Password::min(12);", "", "foreach (['laitue', 'L@1tue!', 'une laitue du jardin'] as $mot) {", "    $essai = Validator::make(['mot' => $mot], ['mot' => $regle]);", "    echo $essai->passes() ? 'oui ' : 'non ';", "}"],
      reponses: ["non non oui"],
      faux: [
        { t: "non oui oui", non: "Un signe bizarre, un chiffre, une grimace. Mais sept lettres en tout. Elle ne regarde que ça." },
        { t: "non non non", non: "Compte la dernière, espaces comprises. Elle est bien plus longue qu'elle n'en a l'air." },
        { t: "oui oui oui", non: "Alors n'importe quelle salade ouvrirait la porte." }
      ],
      preuve: { lang: "laravel", dans: ["// console", "use Illuminate\\Validation\\Rules\\Password;", "@"] },
      indices: [
        "Une seule question par mot : a-t-il douze signes ?",
        "Six, puis sept, puis vingt.",
        "Deux refus, et une bonne surprise."
      ],
      reussite: "« Interdit aux moins de douze », résume Tison. Frangipane l'écrit sur la porte. Anatole, qui a neuf ans, fait demi-tour. On lui court après.",
      trouve: "<code>Password::min(12)</code> : c'est la longueur qui compte, pas les grimaces."
    },
    {
      type: "toucher", code: true,
      recit: "On ne garde jamais un mot de passe : on garde son empreinte. Et on la veut <em>lente</em> à fabriquer. Un client n'attend qu'une fois. Le voleur, lui, en essaie des millions.",
      demande: "Quelle recette d'empreinte choisis-tu ?",
      montre: ["// config/hashing.php", "return [", "    'driver' => @,", "];"],
      choix: [
        { t: "'md5'", non: "Des milliards par seconde : le voleur adore. Laravel n'en veut même pas." },
        { t: "'argon2id'", oui: true },
        { t: "'base64'", non: "Ça ne hache pas, ça déguise. Et un déguisement, on le retire." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "$purée = Hash::make('laitue'); echo Hash::info($purée)['algoName'], ', ', strlen($purée), ' signes, ', Hash::check('laitue', $purée) ? 'reconnue' : 'perdue';"], sortie: "argon2id, 97 signes, reconnue" },
      indices: [
        "Deux des trois sont faites pour aller vite. Ce n'est pas ce qu'on cherche.",
        "La leçon en nomme deux de bonnes : bcrypt, et celle-ci.",
        "Elle porte le nom d'un gaz, à une lettre près."
      ],
      reussite: "« laitue » devient quatre-vingt-dix-sept signes de purée. Personne n'en refera jamais une laitue.",
      trouve: "Une bonne empreinte est lente, exprès, et ne se défait pas : <code>argon2id</code>, ou <code>bcrypt</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quand on entre, le navigateur reçoit un cookie qui dit « c'est bien moi ». Il le montre à chaque page. Sur une ligne en clair, n'importe qui le lit par-dessus son épaule, et le recopie.",
      demande: "Dans le .env, exige que le cookie de session ne voyage qu'en HTTPS.",
      montre: ["# .env", "SESSION_DRIVER=file", "@"],
      reponses: ["SESSION_SECURE_COOKIE=true"],
      faux: [
        { t: "SESSION_SECURE_COOKIE=false", non: "Le bon nom, et la mauvaise réponse. Il voyage en clair, et maintenant c'est écrit." },
        { t: "SESSION_HTTP_ONLY=true", non: "Celle-là le cache au JavaScript. C'est utile, et déjà fait. Mais il voyage toujours en clair." },
        { t: "COOKIE_SECURE=true", non: "Laravel cherche un nom qui commence par <code>SESSION_</code>. Celui-ci, il ne le lira jamais." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// routes/web.php", "Route::get('/', fn () => 'bonjour');", "// console", "foreach (Visiteur::demander('GET', '/')[1]->headers->getCookies() as $c) if (str_contains($c->getName(), 'session')) echo $c->isSecure() ? 'HTTPS seulement' : 'en clair aussi';"], sortie: "HTTPS seulement" },
      indices: [
        "Trois mots, avec des tirets bas. Le premier est <code>SESSION</code>, le dernier <code>COOKIE</code>.",
        "Celui du milieu est l'un des trois réglages de la leçon : <code>secure</code>, <code>http_only</code>, <code>same_site</code>.",
        "Et l'on répond par vrai, en anglais, sans guillemets."
      ],
      reussite: "Désormais, le cookie voyage sous enveloppe. Tison voulait en goûter un. « Ce ne sont pas ces cookies-là », dit Maître Palais, avec regret.",
      trouve: "<code>secure</code> : HTTPS seulement. <code>http_only</code> : caché au JavaScript. <code>same_site</code> : pas envoyé d'ailleurs."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste « motdepasse2027 ». Quatorze signes, donc il passe. Et il traîne dans toutes les listes de voleurs. La règle de la maison sera donc double, et elle vaudra partout, sans qu'on la recopie.",
      demande: "Fixe la règle par défaut : 12 signes au moins, et jamais un mot de passe déjà fuité.",
      montre: ["// app/Providers/AppServiceProvider.php", "class AppServiceProvider extends ServiceProvider", "{", "    public function boot(): void", "    {", "        @", "    }", "}"],
      reponses: ["Password::defaults(fn () => Password::min(12)->uncompromised());", "Password::defaults(function () {\n    return Password::min(12)->uncompromised();\n});", "Password::defaults(Password::min(12)->uncompromised());"],
      faux: [
        { t: "Password::min(12)->uncompromised();", non: "Une belle règle, dite à voix haute dans une pièce vide. Personne ne l'a notée." },
        { t: "Password::defaults(fn () => Password::min(12));", non: "« motdepasse2027 » passe toujours. Le voleur aussi." },
        { t: "Password::defaults(fn () => Password::min(8)->uncompromised());", non: "Huit ? « laitue42 » suffirait. Et il l'a sûrement déjà essayé." }
      ],
      preuve: { lang: "laravel", dans: ["// app/Providers/AppServiceProvider.php", "use Illuminate\\Validation\\Rules\\Password;", "@", "// console", "use Illuminate\\Validation\\Rules\\Password;", "app()->instance(\\Illuminate\\Contracts\\Validation\\UncompromisedVerifier::class, new class implements \\Illuminate\\Contracts\\Validation\\UncompromisedVerifier { public function verify($data) { return $data['value'] !== 'motdepasse2027'; } });", "foreach (['laitue42', 'motdepasse2027', 'une laitue du jardin'] as $mot) echo $mot, ' : ', Validator::make(['m' => $mot], ['m' => Password::defaults()])->passes() ? 'accepté' : 'refusé', \"\\n\";"], sortie: "laitue42 : refusé\nmotdepasse2027 : refusé\nune laitue du jardin : accepté" },
      indices: [
        "<code>Password::defaults(…)</code> note la règle pour toute la maison.",
        "On lui donne une petite fonction, qui rend la règle.",
        "La règle : la longueur, puis le mot anglais pour « pas compromis »."
      ],
      reussite: "On prévient le capitaine : quelqu'un en veut à son compte. Il change tout de suite. « Vingt signes ! — Lesquels ? — C'est un secret. Il y a un légume. »"
    }
  ],
  fin: "La tortue ouvre la bouche. On court s'asseoir. « <em>Qui.</em> » Maître Palais écrit au tableau : <em>C'est. Moi. Qui.</em> « Une question », dit le docteur. « De la philosophie », dit Frangipane. Le capitaine se lève d'un bond. « Elle est fatiguée, cette petite. Il faut la laisser. »",
  acquis: "Tu sais garder un mot de passe sans le connaître, et refuser les mauvais.",
  suite: "Chacun a maintenant son compte, et sa page. La boîte 12 est à la page 12. La boîte 13, à la page 13. « C'est très pratique », dit une dame. Elle regarde l'adresse, tout en haut. Elle regarde son voisin. Elle change un chiffre."
};
