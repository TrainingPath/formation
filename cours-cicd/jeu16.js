/* Leçon 16 — « On livre demain », épisode 16 : GITHUB_ENV sert aux étapes suivantes, une étiquette et pas chaque commit, remonter jusqu'au commit, construire et ranger.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "La Réserve",
  decor: "demain-reserve",
  decorFin: "demain-semaine",
  avant: "Le jour vide portera le numéro 2.0.0. Il n'y en avait jamais eu. Et le Relecteur demande si vous avez les yeux fragiles.",
  debut: "Mercredi. Au bout du couloir, il y a une porte, et derrière, la Réserve. Des jours, à perte de vue, roulés, étiquetés, du sol au plafond. C'est là que vont les versions qu'on a choisies. Jusqu'ici, on les y portait sur le dos. Ce soir, on écrit une deuxième marche à suivre : celle-ci ne vérifie rien, elle range.",
  but: "Faire ranger chaque version choisie par la chaîne, sous le bon numéro.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "L'étiquette s'appelle <code>v1.6.0</code>. Une Seconde lui enlève son <em>v</em>, écrit le reste sur le tableau des Secondes, <code>GITHUB_ENV</code>, et aussitôt le relit à voix haute. Puis la Seconde suivante le lit à son tour.",
      demande: "Qu'entend-on, en deux lignes ?",
      montre: ["steps:", "  - run: |", "      echo \"VERSION=${GITHUB_REF_NAME#v}\" >> \"$GITHUB_ENV\"", "      echo \"la première : [$VERSION]\"", "  - run: echo \"la deuxième : [$VERSION]\""],
      reponses: ["la première : []\nla deuxième : [1.6.0]"],
      faux: [
        { t: "la première : [1.6.0]\nla deuxième : [1.6.0]", non: "Le tableau est dans son dos. Elle l'a écrit pour les suivantes : elle-même ne le voit pas." },
        { t: "la première : []\nla deuxième : [v1.6.0]", non: "Le petit dièse a retiré le <em>v</em>, avant qu'on écrive." }
      ],
      preuve: { lang: "actions", dans: ["# etapes.yml", "@", "# evenement.json", "{ \"ref\": \"refs/tags/v1.6.0\" }", "# terminal", "mkdir -p .github/workflows; { printf 'name: Ranger\\non: push\\njobs:\\n  ranger:\\n    runs-on: ubuntu-latest\\n'; sed 's/^/    /' etapes.yml; } > .github/workflows/release.yml; rm etapes.yml", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine push -e evenement.json | grep \"^la \""] },
      indices: [
        "Pour qui écrit-on sur ce tableau ?",
        "Une variable de <code>GITHUB_ENV</code> existe à partir de l'étape suivante.",
        "Entre les crochets de la première, il n'y a rien."
      ],
      reussite: "« Rien », dit la première, très fort. Tout le monde sursaute. On n'aime plus beaucoup ce mot-là, ici.",
      trouve: "Ce qu'on écrit dans <code>GITHUB_ENV</code> sert aux étapes suivantes, pas à celle qui l'écrit."
    },
    {
      type: "toucher",
      recit: "Cette marche-là part quand on pousse une étiquette, et seulement alors : <code>tags: [\"v*\"]</code>. M. Hier trouve cela compliqué. « Mettons <code>branches: [main]</code>, dit-il. Comme l'autre. »",
      demande: "Que verrait-on, au bout d'un mois ?",
      choix: [
        { t: "La même chose : il y a une étiquette par jour", non: "Il y a une étiquette par jour. Mais vingt fusions par soir." },
        { t: "Six cents demains à la Réserve, et personne pour dire lequel est le bon", oui: true },
        { t: "Rien du tout : une image ne se range que si elle a une étiquette", non: "Elle se rangerait très bien, sans que personne l'ait choisie. C'est tout l'ennui." }
      ],
      indices: [
        "Combien de fois par soir quelque chose entre-t-il dans <code>main</code> ?",
        "À chaque fois, la marche partirait.",
        "Vérifier, c'est à chaque changement. Livrer, c'est quand on le décide."
      ],
      reussite: "M. Hier pense à ses étagères, et retire sa phrase. « Une étiquette, dit-il. Une. »",
      trouve: "On vérifie à chaque commit. On publie à chaque étiquette : c'est elle qui dit « celui-là »."
    },
    {
      type: "ordonner",
      recit: "Une lettre du monde : « Dimanche, il y avait deux hirondelles dans mon salon. » D'où viennent-elles ? Le jour a un numéro dans l'ourlet. M. Hier se frotte les mains : remonter le temps, il adore cela.",
      demande: "Pars du salon, et remonte jusqu'à la ligne écrite.",
      morceaux: ["Le jour déroulé sur le monde", "L'image demain:1.5.0, à la Réserve", "L'étiquette v1.5.0, dans Git", "Le commit « feat: des hirondelles »"],
      intrus: [
        { t: "L'image demain:latest", non: "« Le dernier », oui, mais le dernier quand ? Ce nom-là ne mène nulle part." }
      ],
      indices: [
        "On commence par ce que le lecteur a vu.",
        "Dans l'ourlet, il y a le numéro de l'image.",
        "L'image et l'étiquette portent le même. Et l'étiquette est collée sur un commit."
      ],
      reussite: "En quatre pas, on est dans le cahier de Tison. Il avait écrit « partout ». Il aurait dû écrire « dehors ».",
      trouve: "Un seul numéro relie le jour livré, l'image, l'étiquette et le commit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à le faire faire. La Réserve est à l'adresse <code>localhost:5000</code>. L'image s'appelle <code>demain</code>. Et <code>VERSION</code> est au tableau, écrite par l'étape d'avant.",
      demande: "En deux commandes : emballe tout ce dossier sous son nom complet, avec sa version ; puis envoie-le.",
      montre: ["- name: Emballer et ranger", "  run: |", "    @"],
      reponses: ["docker build -t localhost:5000/demain:$VERSION .\ndocker push localhost:5000/demain:$VERSION", "docker build -t localhost:5000/demain:${VERSION} .\ndocker push localhost:5000/demain:${VERSION}", "docker build -t \"localhost:5000/demain:$VERSION\" .\ndocker push \"localhost:5000/demain:$VERSION\""],
      faux: [
        { t: "docker build -t demain:$VERSION .\ndocker push demain:$VERSION", non: "Rien, dans ce nom, ne dit où il va. Il part frapper à une autre porte." },
        { t: "docker build -t localhost:5000/demain .\ndocker push localhost:5000/demain", non: "Il est rangé. Sous le nom de <code>latest</code>, comme tous les autres. M. Hier pâlit." },
        { t: "docker build -t localhost:5000/demain:VERSION .\ndocker push localhost:5000/demain:VERSION", non: "Il s'appelle maintenant « VERSION », en toutes lettres. Il manque un petit signe." }
      ],
      preuve: { lang: "actions", options: { seul: true }, dans: ["# etapes.yml", "@", "# evenement.json", "{ \"ref\": \"refs/tags/v1.6.0\" }", "# Dockerfile", "FROM busybox", "CMD [\"echo\", \"demain\"]", "# terminal", "mkdir -p .github/workflows; { printf 'name: Ranger\\non: push\\njobs:\\n  ranger:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n      - run: echo \"VERSION=${GITHUB_REF_NAME#v}\" >> \"$GITHUB_ENV\"\\n'; sed 's/^/      /' etapes.yml; } > .github/workflows/release.yml; rm etapes.yml", "docker run -d --name reserve -p 5000:5000 registry:2 > /dev/null; sleep 1", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine push -e evenement.json > /dev/null", "curl -s http://localhost:5000/v2/demain/tags/list | python3 -c 'import json, sys; print(\"à la Réserve :\", *(json.load(sys.stdin).get(\"tags\") or [\"rien\"]))'"], sortie: "à la Réserve : 1.6.0" },
      indices: [
        "Le nom complet : l'adresse, une barre, <code>demain</code>, deux-points, la version.",
        "La version est dans une variable : un dollar devant.",
        "<code>docker build -t</code>, sans oublier le point. Puis <code>docker push</code>, le même nom."
      ],
      reussite: "La porte s'ouvre, un tube roule dans le couloir, tourne à gauche, et se range tout seul entre hier et demain. M. Hier vérifie l'étiquette. Elle est droite."
    }
  ],
  fin: "Plus personne ne porte de jours sur le dos. Les Secondes s'assoient, toutes en même temps. C'est étrange, un atelier assis. Rosée a fait un dessin de sa semaine. Lundi, l'herbe du parc. Mardi, les toiles d'araignées. Mercredi, les tentes. Et tout au bout, une case blanche.",
  acquis: "Tu sais faire publier une version par la chaîne, et remonter d'une version livrée jusqu'à la ligne écrite.",
  suite: "« Tu as oublié le dimanche », dit Tison. « Non. Le dimanche, je n'ai rien. » Elle le dit avec un grand sourire. « C'est mon jour préféré. » On lui caresse les cheveux. Mme Matin regarde ailleurs. Pauvre petite, pense-t-on. Elle n'a pas compris."
};
