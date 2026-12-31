/* Leçon 20 — « L'adresse est à l'intérieur », épisode 20 : pas de build sur le serveur, ce qu'un retour arrière ne défait pas, --env-file, tirer puis ouvrir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Demain, minuit",
  decor: "colis-colline",
  decorFin: "colis-ici",
  avant: "Le premier novembre, une dragonne épuisée a lu un panneau, dans le brouillard. C'était écrit : Bon-Repos. Ils le savaient tous. Personne ne lui en veut.",
  debut: "Dimanche 20 février. Demain, à minuit, c'est le Grand Ménage : ce qui n'a pas d'adresse sera effacé. On est sur une colline, avec deux cents personnes, un village dans une boîte, et pas d'adresse. « On n'est pas arrivés, dit Tison. — On est où ? — Nulle part. » Mme Perron pose sa chaise.",
  but: "Mettre en place, pour de vrai, une image venue du registre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« De toute façon, il faut être prêts », dis-tu. Tu ouvres le plan. Sur cette colline, il n'y a pas d'atelier, pas de recette, pas de farine. Il y a l'herbe, le plan, et une route vers le Dépôt.",
      demande: "Touche la ligne qui ne peut pas marcher ici.",
      montre: ["# compose.yaml", "services:", "  village:", "    build: .", "    restart: unless-stopped", "    ports:", "      - \"8000:8000\""],
      choix: [
        { t: "build: .", oui: true },
        { t: "restart: unless-stopped", non: "Celle-là, on la voudra partout. Même ici." },
        { t: "- \"8000:8000\"", non: "Il faut bien une porte, pour y entrer." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, corrige: "image: localhost:5000/village:1.1.0", dans: ["@", "# terminal", "command docker run -d --name depot -p 5000:5000 registry:2 > /dev/null; sleep 1", "fondre() { printf \"FROM busybox\\nRUN mkdir /village && for n in $(seq -s ' ' $1); do echo rue > /village/rue\\$n; done\\nCMD [\\\"sh\\\", \\\"-c\\\", \\\"echo \\$(ls /village | wc -l) rues\\\"]\\n\" | command docker build -q -t localhost:5000/village:1.0.0 - > /dev/null 2>&1; }", "printf 'FROM busybox\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t localhost:5000/village:1.1.0 - > /dev/null 2>&1", "docker push localhost:5000/village:1.1.0 > /dev/null 2>&1", "docker rmi localhost:5000/village:1.1.0 > /dev/null 2>&1", "docker compose up -d > /dev/null 2>&1", "echo \"$(docker compose ps -q | wc -l) village debout\""], sortie: "1 village debout" },
      indices: [
        "Laquelle de ces lignes a besoin d'ingrédients ?",
        "Ici, on ne fond rien. On ouvre ce qui est déjà fait.",
        "Il faudrait <code>image:</code>, avec un nom et une version."
      ],
      reussite: "On ne cuisine pas sur la table des invités. Le village est déjà cuit, il attend au Dépôt : <code>village:1.1.0</code>.",
      trouve: "En production, <code>image:</code>, jamais <code>build:</code>. Le serveur ne fabrique rien."
    },
    {
      type: "toucher",
      recit: "« Et si ça se passe mal ? demande la maire. — On remet la version d'avant. » La Greffière lève son crayon. « Un instant. La nouvelle version m'a fait ajouter une colonne à mon registre. » Le registre est dans un volume.",
      demande: "On remet la 1.1.0. Qu'est-ce qui revient en arrière ?",
      montre: ["# le plan dit : village:1.1.1, qui ajoute « pre » au registre", "docker compose up -d", "", "# le plan dit : village:1.1.0", "docker compose up -d"],
      choix: [
        { t: "Tout : le programme, et le registre", non: "On a changé de moule. Le registre, lui, n'est pas dans le moule." },
        { t: "Le programme. Le registre garde sa colonne", oui: true },
        { t: "Rien : une version, c'est pour toujours", non: "L'ancien moule est toujours au Dépôt. On peut le rouvrir quand on veut." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  village:", "    image: village:${V:-1.1.0}", "    volumes: [\"registre:/registre\"]", "volumes:", "  registre:", "# terminal", "printf 'FROM alpine\\nRUN echo 1.1.0 > /version\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t village:1.1.0 - > /dev/null 2>&1", "printf 'FROM alpine\\nRUN echo 1.1.1 > /version\\nCMD [\"sh\", \"-c\", \"touch /registre/pre; exec sleep 600\"]\\n' | docker build -q -t village:1.1.1 - > /dev/null 2>&1", "n=0; docker() { n=$((n+1)); if [ $n = 1 ]; then V=1.1.1 command docker \"$@\" > /dev/null 2>&1; sleep 1; else command docker \"$@\" > /dev/null 2>&1; fi; }", "@", "unset -f docker", "docker compose exec -T village sh -c 'echo \"programme $(cat /version), registre : $(ls /registre)\"'"], sortie: "programme 1.1.0, registre : pre" },
      indices: [
        "Qu'est-ce qu'on remplace, quand on change une version dans le plan ?",
        "Où est rangé le registre ? Dans la caisse, ou à côté ?",
        "Ce qui est dans un volume survit à toutes les caisses."
      ],
      reussite: "« On ne me fait pas revenir en arrière, dit la Greffière. On me prévient avant. » Elle referme son registre. Il y a deux cent douze noms, et toujours pas d'adresse.",
      trouve: "Revenir en arrière change l'image, pas les données. Une migration, cela se prévoit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le plan est le même partout. Ce qui change est dans de petits fichiers à part, que l'on ne montre à personne. Il y en a deux dans ta poche : un pour l'atelier, un pour la colline.",
      demande: "Quelle image cette commande va-t-elle ouvrir ?",
      montre: ["# compose.yaml", "services:", "  village:", "    image: village:${VERSION}", "# .env", "VERSION=brouillon", "# .env.prod", "VERSION=1.1.0", "", "# terminal", "docker compose --env-file .env.prod up -d"],
      reponses: ["village:1.1.0"],
      faux: [
        { t: "village:brouillon", non: "<code>.env</code>, c'est celui qu'il prend quand on ne lui dit rien. Là, on lui a dit." },
        { t: "village:${VERSION}", non: "Le dollar et les accolades attendent une valeur. Va la chercher." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "for v in brouillon 1.1.0; do printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t village:$v - > /dev/null 2>&1; done", "docker() { command docker \"$@\" > /dev/null 2>&1; }", "@", "command docker ps --filter name=village --format '{{.Image}}'"] },
      indices: [
        "La commande nomme un fichier. Lequel ?",
        "Que vaut <code>VERSION</code>, dans celui-là ?",
        "Mets cette valeur à la place du dollar et des accolades."
      ],
      reussite: "La bonne version, au bon endroit. Enfin, « au bon endroit ». Tison regarde autour de lui. Il n'y a que de l'herbe, et du vent.",
      trouve: "<code>--env-file .env.prod</code> : le même plan, avec les réglages de la vraie vie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voilà. Il n'y a plus que deux gestes à faire, et le village sera là. Aller chercher l'image au Dépôt. Puis tout ouvrir, en arrière-plan. Les deux avec <code>.env.prod</code>.",
      demande: "Écris les deux commandes Compose.",
      reponses: ["docker compose --env-file .env.prod pull\ndocker compose --env-file .env.prod up -d"],
      faux: [
        { t: "docker compose pull\ndocker compose up -d", non: "Il prend <code>.env</code>, et ramène un brouillon." },
        { t: "docker compose --env-file .env.prod up -d\ndocker compose --env-file .env.prod pull", non: "On va chercher, puis on ouvre. Sinon, il ouvre ce qui traînait déjà là." },
        { t: "docker compose --env-file .env.prod build\ndocker compose --env-file .env.prod up -d", non: "On ne cuisine pas sur la table des invités." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  village:", "    image: localhost:5000/village:${VERSION}", "# .env", "VERSION=brouillon", "# .env.prod", "VERSION=1.1.0", "# terminal", "command docker run -d --name depot -p 5000:5000 registry:2 > /dev/null; sleep 1", "fondre() { printf \"FROM busybox\\nRUN mkdir /village && for n in $(seq -s ' ' $1); do echo rue > /village/rue\\$n; done\\nCMD [\\\"sh\\\", \\\"-c\\\", \\\"echo \\$(ls /village | wc -l) rues\\\"]\\n\" | command docker build -q -t localhost:5000/village:1.0.0 - > /dev/null 2>&1; }", "moule() { printf 'FROM alpine\\nRUN echo '\"$1\"' > /mot\\nCMD [\"sleep\", \"600\"]\\n' | command docker build -q -t localhost:5000/village:$2 - > /dev/null 2>&1; }", "moule \"le vrai village\" 1.1.0; docker push localhost:5000/village:1.1.0 > /dev/null 2>&1", "moule \"un brouillon\" brouillon; docker push localhost:5000/village:brouillon > /dev/null 2>&1", "moule \"un vieux reste\" 1.1.0", "{", "@", "} > /dev/null 2>&1", "docker compose --env-file .env.prod exec -T village cat /mot"], sortie: "le vrai village" },
      indices: [
        "Tirer, puis ouvrir : <code>pull</code>, puis <code>up -d</code>.",
        "Le fichier de réglages se donne juste après <code>docker compose</code>.",
        "<code>--env-file .env.prod</code>, dans les deux commandes."
      ],
      reussite: "Tout est prêt. Tu as le doigt sur la dernière touche. Tu n'appuies pas : il manque l'endroit. Alors tu entends Mme Perron. « Un peu à gauche. » Et puis plus rien."
    }
  ],
  fin: "Elle a reculé. Elle penche la tête. Cette fois, elle ne reprend pas sa chaise. « C'est bien, ici », dit-elle. Tison regarde la caisse, et puis toi. « On est arrivés ? » Tu soulèves le couvercle. Sur le dessus, une feuille, un petit rond sur chaque i. Noisette la lit, puisque c'est la sienne : « Ici. »",
  acquis: "Tu sais mettre une image en place sur un serveur, avec ses réglages, et revenir en arrière sans te mentir.",
  suite: "« J'habite où ? Ici », explique-t-elle. Tison s'assied dans l'herbe. « On aurait pu s'arrêter le premier jour ! — Non, dit la maire. Le premier jour, vous étiez trois. » Elle montre la route, derrière, et tous ceux qui sont là. « On ne livrait pas. On ramassait. »"
};
