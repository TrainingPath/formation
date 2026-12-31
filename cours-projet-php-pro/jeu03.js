/* Leçon 3 — « Qui a mangé l'âge du capitaine ? », épisode 3 : un mot devant chaque message, une machine vide qu'on installe, une branche à jour, Pint qui vérifie sans rien changer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Une assiette propre",
  decor: "age-palais",
  decorFin: "age-premier-mot",
  avant: "Dans la maison, personne n'a mangé l'âge du capitaine : le docteur est formel. Un monsieur immense vient d'entrer, une serviette autour du cou.",
  debut: "Mardi. Maître Palais est goûteur. Il ne parle pas, il mange. Tout ce qui veut sortir d'ici passe par lui, sur une assiette neuve. Serviette verte, ça sort. Serviette rouge, ça reste. « Avant lui, dit Frangipane, on découvrait les ratés le jour du mariage. »",
  but: "Que rien n'entre dans main sans avoir été goûté.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Pour commencer, tu ajoutes un contrôle, et rien d'autre : la boîte 42 n'est jamais vide. Chaque message a un mot devant : <code>feat</code> pour le neuf, <code>fix</code> pour le réparé, <code>chore</code> pour le ménage.",
      demande: "Et pour un essai qu'on ajoute, quel mot ?",
      montre: ["git commit -m \"@: la boîte 42 n'est jamais vide\""],
      reponses: ["test"],
      faux: [
        { t: "feat", non: "Les clients ne verront aucune différence. Rien de neuf pour eux." },
        { t: "fix", non: "Rien n'est réparé. On a seulement fabriqué de quoi s'en apercevoir." },
        { t: "chore", non: "Ce n'est pas du ménage. C'est un piège, et il est tendu." },
        { t: "tests", non: "Au singulier, comme les trois autres." }
      ],
      preuve: { lang: "bash", dans: ["carnet; page tests/BoiteTest.php \"la boîte 42 n'est jamais vide\"; git add .", "{", "@", "} > /dev/null", "git log --format=%s"], sortie: "test: la boîte 42 n'est jamais vide" },
      indices: [
        "Un mot court, au singulier, en anglais comme les trois autres.",
        "Ce que tu ajoutes va dans un dossier qui porte presque ce nom-là.",
        "Quatre lettres. PHPUnit ne vit que pour ça."
      ],
      reussite: "Dans six mois, on lira l'histoire du projet comme une carte : le neuf, le réparé, le ménage, les pièges. Le piège de la boîte 42 est rouge. C'est normal. Elle est vide.",
      trouve: "<code>feat</code>, <code>fix</code>, <code>chore</code>, <code>test</code> : le premier mot dit à quoi sert le commit."
    },
    {
      type: "toucher", code: true,
      recit: "Première assiette. Maître Palais la retourne, regarde dessous, et fait non de la tête : elle est vide. Une machine neuve n'a que ce qu'il y a dans le dépôt. Et <code>vendor/</code> n'y va jamais.",
      demande: "Quelle étape remplit l'assiette, juste avant de goûter ?",
      montre: ["steps:", "  - uses: actions/checkout@v4", "  - uses: shivammathur/setup-php@v2", "  - run: @", "  - run: php artisan test"],
      choix: [
        { t: "php artisan migrate", non: "Artisan a besoin des bibliothèques, lui aussi. Il attend devant l'assiette, avec les autres." },
        { t: "composer install --no-interaction --prefer-dist", oui: true },
        { t: "npm install", non: "Ça, c'est la maison d'à côté, celle de JavaScript." }
      ],
      preuve: { lang: "atelier", dans: ["# ci.yml", "@", "# terminal", "composer create-project laravel/laravel boutique > /dev/null; rm -r boutique/vendor; cd boutique", "serviette=verte", "while read -r l; do eval \"$l\" > /dev/null 2>&1 < /dev/null || { serviette=rouge; break; }; done < <(sed -n 's/^ *- run: //p' ../ci.yml)", "echo \"serviette $serviette\""], sortie: "serviette verte" },
      indices: [
        "Quel fichier du dépôt dit de quelles bibliothèques on a besoin ?",
        "C'est <code>composer.json</code>. Qui sait le lire ?",
        "On ne crée rien, on n'ajoute rien : on installe ce qui est écrit."
      ],
      reussite: "L'assiette se remplit. Maître Palais goûte tout, dans l'ordre, sans un mot, et pose le noyau de la cerise au bord. Serviette verte.",
      trouve: "Chaque contrôle part d'une machine vide : récupérer le code, installer, puis goûter."
    },
    {
      type: "toucher",
      recit: "Sur une branche, la recette « prix » est devenue « tarif ». Sur l'autre, on l'appelle encore « prix ». Deux serviettes vertes. On fusionne les deux, et <code>main</code> devient rouge vif. Maître Palais a l'air trahi.",
      demande: "Quelle règle de protection l'aurait évité ?",
      montre: ["branche tarif      : vert", "branche comptoir   : vert", "les deux, sur main : rouge"],
      choix: [
        { t: "<code>Require a pull request before merging</code>", non: "Il y en avait une par branche, et relue. Toute seule, chacune était juste." },
        { t: "<code>Require status checks to pass</code>", non: "Ils sont passés, tous les deux. Mais la seconde branche a été goûtée avant l'arrivée de la première." },
        { t: "<code>Require branches to be up to date</code>", oui: true }
      ],
      preuve: { lang: "bash", avant: ["carnet; git switch -q -c main; page prix.php \"<?php function prix() { return 4; }\"; page essai.php \"<?php require 'prix.php'; if (is_file('comptoir.php')) require 'comptoir.php';\"; photo \"feat: une recette\"", "git switch -q -c tarif; page prix.php \"<?php function tarif() { return 4; }\"; photo \"chore: tarif\"", "git switch -q -c comptoir main; page comptoir.php \"<?php echo prix();\"; photo \"feat: le comptoir\"", "goute() { command php -d display_errors=0 essai.php > /dev/null 2>&1 && echo vert || echo rouge; }"], ecran: ["git switch -q tarif; echo \"branche tarif      : $(goute)\"; git switch -q comptoir; echo \"branche comptoir   : $(goute)\"", "git switch -q main; git merge -q tarif; git merge -q comptoir -m \"les deux\" > /dev/null; echo \"les deux, sur main : $(goute)\""] },
      indices: [
        "Chaque branche a été goûtée toute seule. Le mélange, jamais.",
        "La seconde aurait dû reprendre <code>main</code>, et repasser à table.",
        "Cherche les mots qui veulent dire « à jour »."
      ],
      reussite: "Maintenant, la seconde branche doit reprendre <code>main</code> avant d'entrer. Elle rougit à temps, chez elle, sans témoin. C'est plus digne.",
      trouve: "Deux branches vertes peuvent faire un <code>main</code> rouge. On remet la sienne à jour, et on la regoûte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la forme. Une espace de trop, et deux personnes se fâchent une heure. Que Pint tranche. Mais chez Maître Palais, il ne recolle rien en cachette : il regarde, et il dit oui ou non.",
      demande: "Lance Pint à la manière de Maître Palais : il vérifie, sans rien changer.",
      montre: ["# dans le dossier du projet", "@"],
      reponses: ["./vendor/bin/pint --test", "vendor/bin/pint --test"],
      faux: [
        { t: "./vendor/bin/pint", non: "Il recolle tout, et annonce que c'est propre. Sur une machine qu'on jette dans cinq minutes. Chez toi, l'espace est toujours là." },
        { t: "pint --test", non: "Il habite dans <code>vendor/bin</code>. Appelé sans son adresse, il n'entend pas." },
        { t: "php artisan test", non: "Ce sont les essais, ça. La forme, c'est l'affaire de Pint." },
        { t: "./vendor/bin/pint --check", non: "Bonne idée, mauvais mot. Pint ne connaît pas cette option." }
      ],
      preuve: { lang: "bash", dans: ["composer create-project laravel/laravel boutique > /dev/null; cd boutique", "printf '%s\\n' '<?php' '' 'namespace App\\Models;' '' 'class Boite' '{' '    public function  ouvrir(): void {}' '}' > app/Models/Boite.php; cp app/Models/Boite.php avant", "{", "@", "} > dit 2>&1 && echo \"serviette verte\" || echo \"serviette rouge\"", "grep -o \"1 style issue\" dit; cmp -s avant app/Models/Boite.php && echo \"rien n'a bougé\""], sortie: "serviette rouge\n1 style issue\nrien n'a bougé" },
      indices: [
        "Pint est installé par Composer : il habite dans <code>vendor</code>, au rayon des outils.",
        "Sans option, il corrige. Avec une option, il ne fait que regarder.",
        "L'option porte le nom du premier mot que tu as écrit aujourd'hui."
      ],
      reussite: "Rouge : une espace de trop, ligne 7. Frangipane la ramasse, et la mange. Vert. Maître Palais sourit. C'est rare, et un peu effrayant."
    }
  ],
  fin: "Le soir, la petite tortue lève la tête. Elle s'appelle Vitesse, elle fait les livraisons, et elle n'a jamais parlé de sa vie. Elle ouvre la bouche. « <em>C'est…</em> » Tout le monde se penche. On attend. On attend encore. « C'est quoi ? » demande Tison. Elle regarde le lac.",
  acquis: "Tu sais faire goûter chaque changement par une machine neuve, avant qu'il n'entre.",
  suite: "« Son premier mot ! dit Frangipane. On ne va pas lui en demander deux. » Dehors, sur la place, un monsieur de quatre-vingts ans joue à la marelle. Il saute, il rit, il a un cartable. Le fouet lui tombe des mains. « Celui-là, je ne l'ai jamais vu. »"
};
