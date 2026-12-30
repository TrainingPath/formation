/* Leçon 14 — « Qui a mangé l'âge du capitaine ? », épisode 14 : env() après config:cache, le modèle vide du .env, ce que l'histoire de Git garde, une clé neuve.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Un très joli nombre",
  decor: "age-secret",
  decorFin: "age-cle",
  avant: "Maître Palais a trouvé un nombre, tout seul sur une ligne, dans le dépôt. Frangipane s'est assise par terre.",
  debut: "Samedi. « C'est mon âge », dit-elle. La clé de la chambre froide, dans le dépôt, où toute l'équipe a pu la lire. « Et vous, vous l'avez lu ? — Non. — Bien. » Tison, lui, a lu. Il ouvre la bouche. On lui met un éclair dedans.",
  but: "Que les secrets restent dehors, et que ceux qui sont sortis ne servent plus.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, la vitrine. L'enseigne de la vraie boutique est devenue bizarre, cette nuit. En production, on met la configuration en conserve, avec <code>config:cache</code>. Et <code>env()</code> ne sait pas ouvrir une conserve.",
      demande: "Après config:cache, qu'affiche la page ?",
      montre: ["# .env", "ENSEIGNE=Frangipane", "", "// routes/web.php", "Route::get('/', fn () => var_export(env('ENSEIGNE'), true));"],
      reponses: ["NULL"],
      faux: [
        { t: "'Frangipane'", non: "Chez toi, oui. Mais la conserve est fermée, et plus personne ne lit le <code>.env</code>." },
        { t: "Frangipane", non: "C'est ce qu'on espérait. Mais une fois la conserve fermée, le <code>.env</code> n'est plus lu." },
        { t: "''", non: "Pas un texte vide : rien du tout. PHP a un mot pour ça." }
      ],
      preuve: { lang: "laravel", dans: ["@", "// console", "Artisan::call('config:cache'); visiter('GET /');"] },
      indices: [
        "Avec la conserve, Laravel n'ouvre plus le <code>.env</code> du tout.",
        "<code>env()</code> cherche donc un réglage que personne n'a chargé.",
        "Que rend PHP quand il n'y a rien ? <code>var_export</code> l'écrit en capitales."
      ],
      reussite: "Chez toi, tout allait bien. C'est le pire genre de panne. Tu passes par <code>config()</code>, et l'enseigne revient. Frangipane n'a rien remarqué. Elle compte sur ses doigts. Elle recommence.",
      trouve: "<code>env()</code> seulement dans <code>config/</code>. Partout ailleurs, <code>config()</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Comment le nombre est-il arrivé là ? Quelqu'un a recopié le <code>.env</code> dans son modèle, celui qui part dans le dépôt. Par gentillesse, pour que les nouveaux aient tout sous la main.",
      demande: "Que devait dire cette ligne du modèle ?",
      montre: ["# .env.example", "APP_NAME=\"Âge d'Or\"", "@", "DB_CONNECTION=mysql"],
      choix: [
        { t: "APP_KEY=base64:Y2VudCB2aW5ndD8=", non: "Une vraie clé, dans un fichier que tout le monde lit. C'est ce qu'on est en train de réparer." },
        { t: "# demander à Frangipane", non: "Elle dira « vilain ». Et sans la ligne, Artisan ne sait pas où écrire la clé du nouveau." },
        { t: "APP_KEY=", oui: true }
      ],
      preuve: { lang: "bash", dans: ["@", "# terminal", "composer create-project laravel/laravel boutique > /dev/null; cp .env.example boutique/; cd boutique; cp .env.example .env", "php artisan key:generate > /dev/null 2>&1 || true", "grep -q \"^APP_KEY=base64:\" .env && echo \"le nouveau a sa clé\" || echo \"le nouveau n'a pas de clé\"", "grep -q \"base64\" .env.example && echo \"et tout le monde a la nôtre\" || true"], sortie: "le nouveau a sa clé" },
      indices: [
        "Le modèle dit <em>quelles</em> clés il faut. Jamais ce qu'elles valent.",
        "Le nouveau doit voir qu'il en manque une.",
        "Le nom, le signe égal, et puis rien."
      ],
      reussite: "Le nom, et rien derrière. Un nouveau voit tout de suite ce qui manque, et fabrique la sienne.",
      trouve: "<code>.env.example</code> : les clés, sans les valeurs. Lui part dans le dépôt, et c'est exprès."
    },
    {
      type: "ecrire",
      recit: "Tu effaces le nombre, tu envoies. Maître Palais secoue la tête : l'histoire garde tout ce qu'on efface. Il le prouve sur un autre fichier, pris au hasard. Le carnet de la chambre froide.",
      demande: "Avec quoi a-t-on ouvert la boîte 42 ?",
      montre: ["$ git log -p carnet.txt   (extrait)", "fix: rien à voir", " boîte 12, midi : rien à signaler", "-boîte 42, minuit : ouverte avec sa propre clé"],
      reponses: ["sa propre clé", "avec sa propre clé", "sa clé"],
      faux: [
        { t: "rien", non: "C'est ce que dit le message. Regarde plutôt la ligne qui commence par un moins." },
        { t: "un pied-de-biche", non: "Non, aucune trace. Lis la ligne effacée : celle qui commence par un moins." }
      ],
      preuve: { lang: "bash", avant: ["carnet; page carnet.txt \"boîte 12, midi : rien à signaler\" \"boîte 42, minuit : ouverte avec sa propre clé\"; photo \"feat: le carnet\"; page carnet.txt \"boîte 12, midi : rien à signaler\"; photo \"fix: rien à voir\""], ecran: ["echo '$ git log -p carnet.txt   (extrait)'; git log -p -1 --format=%s carnet.txt | grep -v '^diff\\|^index\\|^---\\|^+++\\|^@@\\|^$'"] },
      indices: [
        "Un moins au début : la ligne a été enlevée. Mais elle est toujours là, dans l'histoire.",
        "Elle dit l'heure, et comment on a ouvert.",
        "Lis ce qui vient après « avec »."
      ],
      reussite: "« On lui a donc volé sa clé aussi ! » dit Frangipane. « Ah non, dit le capitaine, je l'ai toujours. » Il la montre. Un silence. « Alors, dit l'huissier, c'est un expert. »",
      trouve: "Supprimer ne suffit pas : l'histoire de Git garde tout. Un secret sorti est perdu pour toujours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un secret qu'on a lu ne se cache pas mieux : il se <em>remplace</em>. Frangipane sort un gâteau du four, le dos tourné. « Il m'en faut un autre », dit-elle. Elle ne dit pas si c'est plus, ou moins.",
      demande: "Demande à Artisan de fabriquer une nouvelle clé pour l'application.",
      montre: ["# l'ancienne clé est révoquée", "@"],
      reponses: ["php artisan key:generate"],
      faux: [
        { t: "php artisan make:key", non: "<code>make:</code> fabrique des fichiers de code. Une clé, c'est un autre rayon." },
        { t: "php artisan config:cache", non: "Il met l'ancienne en conserve. Bien au frais. Bien lisible." },
        { t: "php artisan key:new", non: "Presque. Il <em>génère</em>, en anglais." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel boutique > /dev/null; cd boutique; avant=$(grep ^APP_KEY= .env)", "{", "@", "} > /dev/null", "apres=$(grep ^APP_KEY= .env); [ \"$avant\" = \"$apres\" ] && echo \"la même clé\" || echo \"une clé neuve, de $(echo \"${apres#APP_KEY=base64:}\" | base64 -d | wc -c) octets\""], sortie: "une clé neuve, de 32 octets" },
      indices: [
        "Deux mots collés par deux points, comme beaucoup de commandes d'Artisan.",
        "Le premier veut dire « clé », en anglais.",
        "Le second : ce que fait un groupe électrogène, en anglais, quand il fait du courant."
      ],
      reussite: "Elle souffle. On entend beaucoup de bougies. Ou alors, elle souffle lentement. Personne n'ose se retourner."
    }
  ],
  fin: "Au tableau : une boîte ouverte à minuit, avec la bonne clé. Une feuille de laitue. Un visiteur qui aime la salade. « On cherche donc quelqu'un qui a la clé du capitaine, et qui mange de la laitue », dit Tison. Tout le monde réfléchit. Près du poêle, on entend mâcher.",
  acquis: "Tu sais garder un secret dehors, et remplacer celui qui est sorti.",
  suite: "Demain, c'est le 15 août. Le maire passe commande. « Un âge <em>moyen</em>, dit-il. Rien d'extravagant. » Tu tapes « moyen » dans la recherche : un seul résultat. Frangipane commande sans regarder. Le camion arrive à l'aube. Il y a un pont-levis dessus."
};
