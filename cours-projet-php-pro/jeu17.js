/* Leçon 17 — « Qui a mangé l'âge du capitaine ? », épisode 17 : --no-dev, ce qui reste dans l'image finale, root puis www-data, copier et donner.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Une couche très ancienne",
  decor: "age-detecteur",
  decorFin: "age-phrase",
  avant: "Plus que quatre jours. Frangipane préfère épouser un baron plutôt que de dire son âge. Le baron est arrivé avec des fleurs.",
  debut: "Mardi. La boutique doit tenir dans une boîte : une image, fermée, la même partout. L'huissier a apporté un appareil qui ressemble à un fer à friser. « Un détecteur. Il lit l'âge de tout ce qu'on lui montre, couche par couche. Et si c'est grave, il sonne. »",
  but: "Une boîte légère, sans outils oubliés, et qui n'a pas tous les droits.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On pèse la boîte. Trop lourde. Dedans, il y a les gâteaux en plâtre, les assiettes, la serviette, et tout ce qui sert à <em>essayer</em>. Un client, lui, n'a pas besoin d'un goûteur. Maître Palais se vexe un peu.",
      demande: "Quelle option laisse les outils d'essai à la maison ?",
      montre: ["FROM composer:2 AS build", "WORKDIR /app", "COPY composer.json composer.lock ./", "RUN composer install @ --no-scripts --no-interaction"],
      reponses: ["--no-dev"],
      faux: [
        { t: "--no-tests", non: "Composer ne connaît pas cette option. Il range à part les outils du <em>développement</em>, essais compris." },
        { t: "--optimize-autoloader", non: "Celle-là range mieux les classes. Elle n'en retire aucune : Maître Palais est toujours dans la boîte." },
        { t: "--prod", non: "L'idée est bonne. Mais Composer le dit à l'envers : <em>sans</em> quelque chose." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# terminal", "composer create-project laravel/laravel boutique > /dev/null; rm -r boutique/vendor; cd boutique", "eval \"$(sed -n 's/^RUN //p' ../Dockerfile)\" > /dev/null 2>&1", "[ -d vendor/laravel/framework ] && echo \"Laravel est dans la boîte\"", "[ -e vendor/bin/phpunit ] && echo \"le goûteur aussi\" || echo \"le goûteur est resté dehors\""], sortie: "Laravel est dans la boîte\nle goûteur est resté dehors" },
      indices: [
        "Dans <code>composer.json</code>, ces outils-là sont rangés à part, sous un nom qui finit par <em>dev</em>.",
        "L'option dit « sans eux », en anglais.",
        "Deux tirets, « non », un tiret, et l'abréviation de développement."
      ],
      reussite: "La boîte perd la moitié de son poids. Maître Palais la regarde partir sans lui, la serviette à la main.",
      trouve: "<code>--no-dev</code> : ni PHPUnit, ni Pint, ni fausses données en production."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Dockerfile a deux étages. Le premier est un atelier : on y travaille, on y laisse des miettes. Le second est la boîte que l'on livre. Une fois la boîte finie, on y cherche l'outil <code>composer</code>, dans tous les coins.",
      demande: "Combien d'exemplaires trouve-t-on ?",
      montre: ["FROM composer:2 AS build", "WORKDIR /app", "COPY . .", "RUN composer install --no-dev", "", "FROM php:8.5-fpm-alpine", "COPY --from=build /app /var/www"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Il y en a un, mais au premier étage. Et le premier étage, on ne le livre pas." },
        { t: "2", non: "Deux étages, oui. Mais un seul est livré, et il est reparti d'une autre image." }
      ],
      preuve: { lang: "dockerfile", dans: ["# composer.json", "{ \"name\": \"ridule/boutique\", \"require\": {} }", "# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"la boîte ne se ferme pas\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME sh -c 'find / -type f -name composer 2> /dev/null | wc -l'"] },
      indices: [
        "La boîte livrée part du <em>second</em> <code>FROM</code>.",
        "Qu'est-ce qui passe d'un étage à l'autre ? Seulement ce que <code>COPY --from</code> prend.",
        "Il prend un dossier. Pas l'outil qui l'a rempli."
      ],
      reussite: "L'atelier reste à l'atelier. Dans la boîte, il n'y a que le gâteau. Frangipane trouve ça très bien élevé.",
      trouve: "Plusieurs étages : seul le dernier est livré, avec ce que <code>COPY --from</code> y apporte."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans une boîte, on est d'abord <code>root</code> : tous les droits, toutes les clés. Si un voleur y entre, il les a aussi. Une ligne change cela. Tu demandes « qui suis-je ? » avant, et après.",
      demande: "On ouvre la boîte. Qu'est-ce qui s'affiche ?",
      montre: ["FROM php:8.5-fpm-alpine", "RUN whoami > /tmp/avant", "USER www-data", "CMD [\"sh\", \"-c\", \"echo $(cat /tmp/avant) $(whoami)\"]"],
      reponses: ["root www-data"],
      faux: [
        { t: "root root", non: "La seconde question vient après <code>USER</code>. On n'est plus la même personne." },
        { t: "www-data www-data", non: "La première est posée avant <code>USER</code>. À ce moment-là, on a encore toutes les clés." },
        { t: "www-data root", non: "Les bonnes réponses, à l'envers. Lis le fichier de haut en bas." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"la boîte ne se ferme pas\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME"] },
      indices: [
        "Deux réponses, dans l'ordre : avant la ligne, puis après.",
        "Avant, personne n'a rien dit : c'est donc le tout-puissant.",
        "Après, c'est le nom écrit à côté de <code>USER</code>."
      ],
      reussite: "Avant, on pouvait tout. Après, presque rien. C'est exactement ce qu'il faut pour vendre des gâteaux.",
      trouve: "<code>USER www-data</code> : le moindre privilège. Même un voleur n'aurait que de petites clés."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La boutique s'ouvre, et se fige aussitôt. Elle n'arrive pas à écrire son journal : le dossier est à <code>root</code>, et elle ne l'est plus. Il ne suffit pas de lui apporter ses affaires. Il faut les lui <em>donner</em>.",
      demande: "Copie ici le dossier /app de l'étage build, en le donnant à www-data, utilisateur et groupe.",
      montre: ["FROM php:8.5-fpm-alpine", "WORKDIR /var/www", "@", "USER www-data"],
      reponses: ["COPY --from=build --chown=www-data:www-data /app .", "COPY --chown=www-data:www-data --from=build /app ."],
      faux: [
        { t: "COPY --from=build /app .", non: "Tout y est, et tout est à <code>root</code>. Elle ne peut même pas noter qu'elle ne peut rien noter." },
        { t: "COPY --chown=www-data:www-data . .", non: "Tu prends ta cuisine à toi, épluchures comprises, au lieu de ce que l'atelier a préparé." },
        { t: "COPY --from=build --chown=www-data /app .", marche: true, non: "Ça suffit ici, par chance : le groupe porte le même numéro. Écris les deux, avec « : » au milieu." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "FROM alpine AS build", "RUN mkdir -p /app/storage && echo gâteaux > /app/vitrine", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"la boîte ne se ferme pas\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME sh -c 'echo ouvert >> storage/journal && echo \"$(whoami) écrit son journal, et vend des $(cat vitrine)\"' 2> /dev/null || echo \"elle se fige\""], sortie: "www-data écrit son journal, et vend des gâteaux" },
      indices: [
        "Une seule ligne, qui fait deux choses : prendre, et donner.",
        "Prendre : <code>--from=</code>, avec le nom de l'étage.",
        "Donner : <code>--chown=</code>, avec l'utilisateur, deux points, le groupe. Puis d'où, et vers où."
      ],
      reussite: "Elle s'ouvre, note l'heure, et vend un premier gâteau. L'huissier branche son détecteur."
    }
  ],
  fin: "Il le passe sur la boîte : rien. Elle est propre. Il le range, et frôle le poêle. <em>BIP.</em> Il recule. Il avance. <em>BIP.</em> Sur le cadran : <em>tortue, trois ans. Une couche très ancienne : 79.</em> Vitesse lève la tête. « <em>… gé</em> », dit-elle, soulagée.",
  acquis: "Tu sais livrer une boîte légère, propre, et qui n'a que de petites clés.",
  suite: "Au tableau, Maître Palais recolle les morceaux. <em>C'est moi qui l'ai mangé.</em> Quinze jours qu'elle essayait de le dire. Tout le monde regarde la tortue : le châle, les lunettes, l'appétit. « Mais la boîte est à deux mètres du sol, dit Tison. Qui la lui a <em>donnée</em> ? »"
};
