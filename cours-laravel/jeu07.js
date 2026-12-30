/* Leçon 7 — « Cap sur nulle part », épisode 7 : MVC, où va quel code, le contrôleur maigre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Cap sur nulle part",
  titre: "Ta propre écriture",
  decor: "cap-cabine",
  decorFin: "cap-journal",
  avant: "Graticule suit un compas qui montre ce que l'autre sait. Dans la doublure de ton manteau, cousue de ta main : une clé.",
  debut: "La clé ouvre la cabine du fond. Un tourbillon est passé par là. Des listes peintes sur les voiles, des additions dans le carnet du poulpe, des adresses dans la vaisselle. Rabot barre la porte, les bras en croix. « Pas fait ! » C'est la première fois qu'il dit autre chose.",
  but: "Range la cabine, chaque chose à sa place.",
  etapes: [
    {
      type: "toucher",
      recit: "Trois tiroirs. Le <em>modèle</em> sait ce qui est vrai. La <em>vue</em> le montre. Le <em>contrôleur</em> fait la navette. Tison te tend un papier tout collant : « Un hamac ne porte qu'une personne à la fois. »",
      demande: "Dans quel tiroir range-t-on cette règle ?",
      choix: [
        { t: "<code>app/Models/</code>", oui: true },
        { t: "<code>app/Http/Controllers/</code>", non: "Lui, il court d'un tiroir à l'autre. S'il devait en plus retenir toutes les règles, il ne courrait plus." },
        { t: "<code>resources/views/</code>", non: "Change la peinture : la règle change-t-elle ? Non. Ce n'est donc pas une affaire de peinture." },
        { t: "<code>routes/web.php</code>", non: "Là, on range les adresses, et rien que les adresses." }
      ],
      indices: [
        "Cette règle resterait vraie si l'on repeignait tout le navire.",
        "Elle parle des choses elles-mêmes : les hamacs, les gens.",
        "Les données, et leurs règles."
      ],
      reussite: "Dans le tiroir du modèle, il y a déjà d'autres règles, bien pliées. « On ne demande pas son nom à un passager. » « On ne dit pas d'où l'on vient. » Drôle de chalutier.",
      trouve: "Modèle : les données et leurs règles. Vue : l'affichage. Contrôleur : la navette."
    },
    {
      type: "ordonner",
      recit: "Le long du mur, il y avait un schéma, avec des flèches. Il est en morceaux sous le lit. C'est le trajet d'une question, depuis le quai jusqu'au quai. Bigorneau rassemble les bouts.",
      demande: "Remets le trajet dans l'ordre.",
      morceaux: ["Un navigateur demande une adresse.", "Le routeur la confie à un contrôleur.", "Le contrôleur interroge le modèle.", "Le contrôleur donne les données à une vue.", "La page HTML repart vers le navigateur."],
      indices: [
        "Tout part du navigateur, et tout y revient.",
        "On ne peut rien peindre avant d'avoir les données.",
        "Qui lit la liste des adresses ? C'est lui qui passe en deuxième."
      ],
      reussite: "Le schéma est complet. Derrière, au crayon, quelqu'un a ajouté : « Celui qui demande ne voit que la dernière flèche. Tout le reste, il ne le saura jamais. » C'est souligné deux fois.",
      trouve: "Adresse, routeur, contrôleur, modèle, vue, page. Le visiteur ne voit que la fin."
    },
    {
      type: "ecrire",
      recit: "Il reste un tas de papiers à trier. Sur le premier, on lit : <code>&lt;h1>{{ $titre }}&lt;/h1></code>. Le poulpe tend quatre tiroirs à la fois, pour aller plus vite.",
      demande: "Dans quel dossier va ce papier ?",
      reponses: ["resources/views", "resources/views/", "views", "resources"],
      faux: [
        { t: "app/Models", non: "Un modèle ne sait pas ce qu'est un titre en gros. Ce n'est pas son affaire." },
        { t: "app/Http/Controllers", non: "Du HTML dans un contrôleur ? C'est comme ranger la soupe dans le tiroir à cartes." },
        { t: "routes", non: "Ce n'est pas une adresse. C'est ce que l'on voit, une fois arrivé." },
        { t: "public", non: "Là, il n'y a que l'échelle. Et ce papier a encore ses accolades : Badigeon doit passer dessus." }
      ],
      indices: [
        "Ces doubles accolades, c'est l'écriture de Badigeon.",
        "Tout ce qui s'affiche se range au même endroit.",
        "Regarde les noms de dossiers de l'épisode 1 : l'un d'eux veut dire « vues »."
      ],
      reussite: "Tiroir des voiles. Et ainsi de suite, une heure durant. Le tas baisse. Sous le tout dernier papier, il y a un cahier, épais, noir, fermé par un élastique. Rabot s'est caché les yeux.",
      trouve: "Si changer l'apparence oblige à toucher un fichier, ce fichier est une vue."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un journal de bord. Le modèle <code>Journal</code> en connaît les pages : <code>Journal::pages()</code> les rend. La voile <code>journal</code> sait les montrer. Au contrôleur, il ne reste qu'une ligne à dire.",
      demande: "Rends la vue <code>journal</code>, en lui donnant <code>pages</code> : ce que rend le modèle.",
      montre: ["public function index()", "{", "    @", "}"],
      reponses: ["return view('journal', ['pages' => Journal::pages()]);", "return view('journal')->with('pages', Journal::pages());", "$pages = Journal::pages();\nreturn view('journal', ['pages' => $pages]);", "$pages = Journal::pages();\nreturn view('journal', compact('pages'));"],
      faux: [
        { t: "return Journal::pages();", non: "Tu jettes les pages sur le quai, en vrac. Il manque la voile." },
        { t: "return view('journal');", non: "La voile est là, mais tu ne lui as rien donné à montrer." },
        { t: "return view('journal', [Journal::pages()]);", non: "Les pages sont dans la caisse, sans étiquette. La vue cherche <code>$pages</code>." },
        { t: "view('journal', ['pages' => Journal::pages()]);", non: "Le contrôleur prépare tout, et il oublie de le rendre." }
      ],
      preuve: { lang: "laravel", page: true, dans: ["// app/Models/Journal.php", "class Journal { public static function pages() { return ['Jour 1. Une passagère. Elle pleurait en montant.', 'Jour 364. Il approche.', 'Jour 365. Si tu lis ceci, ARRÊTE. N’apprends plus rien.']; } }", "// app/Http/Controllers/JournalController.php", "class JournalController extends Controller {", "@", "}", "{{-- resources/views/journal.blade.php --}}", "@foreach ($pages as $p)", "<p>{{ $p }}</p>", "@endforeach", "// routes/web.php", "Route::get('/', [JournalController::class, 'index']);", "// console", "visiter('GET /');"], sortie: "<p>Jour 1. Une passagère. Elle pleurait en montant.</p>\n<p>Jour 364. Il approche.</p>\n<p>Jour 365. Si tu lis ceci, ARRÊTE. N’apprends plus rien.</p>" },
      indices: [
        "Le contrôleur maigre : il demande au modèle, il donne à la vue.",
        "<code>return view(…)</code>, avec la caisse en deuxième argument.",
        "L'étiquette <code>'pages'</code>, une flèche, puis l'appel au modèle."
      ],
      reussite: "Un an de voyages. Tison pose à côté ta liste de courses, celle de Port-Tartine. « C'est la même écriture, dit-il. C'est ton <em>r</em> qui ressemble à un <em>v</em>. »"
    }
  ],
  fin: "Tu te retournes. Ils sont tous dans l'embrasure : le poulpe, Rabot, Badigeon, Madame Coupée et son tricot. Personne ne respire. « Vous êtes tous nouveaux, c'est bien ça ? » demandes-tu. Et tout là-bas, à l'avant du navire, dans le grand silence : <em>crac, crac, crac</em>.",
  acquis: "Tu sais où va chaque morceau de code, et pourquoi un contrôleur reste maigre.",
  suite: "« On a promis de ne rien te dire, lâche le poulpe. — À qui ? — À <em>toi</em>. » Et il se plaque huit bras sur la bouche. Un journal ne suffit pas. Un navire garde tout dans sa cale. Or la cale, Rabot vient de la vider. Elle est propre. Trop propre."
};
