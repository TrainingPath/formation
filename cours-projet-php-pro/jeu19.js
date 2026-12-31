/* Leçon 19 — « Qui a mangé l'âge du capitaine ? », épisode 19 : chmod 600, accept-new, curl -f devant un 503, migrer dans le conteneur sans clavier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Tout est allé si vite",
  decor: "age-lac",
  decorFin: "age-rire",
  avant: "La tortue a quitté la pâtisserie hier soir, sans son châle. Elle a une nuit d'avance.",
  debut: "Jeudi. On retrouve ses traces au bout du ponton. Elles s'arrêtent net. Le pédalo numéro 4 est au large, minuscule, avec deux silhouettes. Trop loin pour crier. Mais chaque pédalo a un petit écran, branché sur la boutique. Pour leur écrire, il faut la mettre en ligne.",
  but: "Que la boutique parte toute seule sur son serveur, et que l'on sache si elle est arrivée.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Le serveur habite la cabane du maître-nageur. Un robot y va pour toi, avec une clé SSH dans un fichier. SSH la refuse : <em>Permissions 0644 are too open</em>. Tout le monde peut la lire. Il n'en veut pas.",
      demande: "Quel nombre laisse lire et écrire son propriétaire, et personne d'autre ?",
      montre: ["chmod @ cle"],
      reponses: ["600", "0600"],
      faux: [
        { t: "644", non: "C'est ce qu'elle a déjà : tout le monde peut la lire. Les deux derniers chiffres parlent des autres." },
        { t: "777", non: "Tout le monde peut tout. La clé est sous le paillasson, avec une flèche." },
        { t: "400", marche: true, non: "SSH l'accepterait. Mais tu ne pourrais plus la remplacer toi-même. On a dit lire <em>et</em> écrire." }
      ],
      preuve: { lang: "bash", dans: ["ssh-keygen -q -t ed25519 -N '' -C robot -f cle; chmod 644 cle", "@", "ssh-keygen -y -f cle > /dev/null 2>&1 && echo \"SSH accepte la clé\" || echo \"SSH refuse la clé\""], sortie: "SSH accepte la clé" },
      indices: [
        "Trois chiffres : toi, ton groupe, les autres.",
        "Lire vaut 4, écrire vaut 2. On additionne.",
        "Pour les deux derniers : rien du tout."
      ],
      reussite: "SSH regarde la clé, et ne dit plus rien. Chez lui, c'est un compliment.",
      trouve: "<code>chmod 600</code> : une clé que d'autres peuvent lire n'est plus une clé."
    },
    {
      type: "toucher",
      recit: "Le robot n'a jamais vu cette cabane. Est-ce bien la bonne ? Il ne peut que noter sa tête, la première fois. Mais si demain elle a une <em>autre</em> tête, il doit s'enfuir en courant.",
      demande: "Quel réglage fait exactement cela ?",
      choix: [
        { t: "<code>StrictHostKeyChecking=no</code>", non: "N'importe qui peut se déguiser en cabane. Il lui donne la clé, et il dit merci." },
        { t: "<code>StrictHostKeyChecking=accept-new</code>", oui: true },
        { t: "<code>StrictHostKeyChecking=yes</code>", non: "Il refuse même de faire connaissance. La première fois, il reste sur le ponton." }
      ],
      indices: [
        "Deux moments : la première rencontre, et toutes les suivantes.",
        "La première, on accepte. Ensuite, on ne supporte aucun changement.",
        "Cherche les mots qui veulent dire « accepter le nouveau »."
      ],
      reussite: "Il note : <em>cabane bleue, un seau devant</em>. Demain, si le seau a bougé, il n'entre pas.",
      trouve: "<code>accept-new</code> : on fait connaissance une fois, puis on se méfie de tout changement."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La boutique est partie. Est-elle <em>arrivée</em> ? Le robot frappe à <code>/health</code>. Au fond de la cabane, la base dort encore, sur une bouée. La maison répond donc 503.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["curl -fs $BOUTIQUE/health && echo \"en ligne\" || echo \"on attend\""],
      reponses: ["on attend"],
      faux: [
        { t: "en ligne", non: "Sans le <code>-f</code>, oui : curl serait ravi d'avoir reçu une réponse, n'importe laquelle. Avec lui, un 503 est un échec." },
        { t: "503", non: "Avec <code>-f</code> et <code>-s</code>, il garde le nombre pour lui. Il ne reste qu'une des deux phrases." },
        { t: "{\"statut\":\"ko\"}", non: "La maison l'a bien dit. Mais devant une erreur, <code>-f</code> jette la page, et échoue." }
      ],
      preuve: { lang: "bash", dans: ["page sante.php '<?php http_response_code(is_file(\"debout\") ? 503 : 200); echo is_file(\"debout\") ? \"{\\\"statut\\\":\\\"ko\\\"}\" : \"ok\";'", "port=$(python3 -c 'import socket; s = socket.socket(); s.bind((\"127.0.0.1\", 0)); print(s.getsockname()[1])'); BOUTIQUE=http://127.0.0.1:$port", "command php -S 127.0.0.1:$port sante.php > /dev/null 2>&1 & serveur=$!", "for i in $(seq 50); do curl -s $BOUTIQUE/health > /dev/null && break; sleep .1; done; touch debout", "@", "kill $serveur"] },
      indices: [
        "<code>&amp;&amp;</code> : si ça réussit. <code>||</code> : sinon.",
        "<code>-f</code> veut dire <em>fail</em> : un code d'erreur compte comme un échec.",
        "503 est un code d'erreur. C'est donc la phrase d'après les deux barres."
      ],
      reussite: "On attend. Dix secondes plus tard, la base se retourne sur sa bouée, et ouvre un œil. « En ligne », dit le robot.",
      trouve: "<code>curl -f</code> : une erreur devient un échec. Sans lui, un 503 passe pour une réponse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque la table des messages. Dans la cabane, PHP n'est pas installé : il vit dans le conteneur <code>app</code>. En production, Artisan demande si l'on est bien sûr. Il n'y a personne. Il y a un seau.",
      demande: "Par Compose, sans terminal, joue les migrations dans app, sans qu'on te pose la question.",
      montre: ["# sur le serveur, dans /srv/boutique", "@"],
      reponses: ["docker compose exec -T app php artisan migrate --force"],
      faux: [
        { t: "php artisan migrate --force", non: "PHP ? Quel PHP ? Dans cette cabane, il n'y en a pas. Il est <em>dans</em> le conteneur." },
        { t: "docker compose exec -T app php artisan migrate", non: "« Êtes-vous sûr ? » demande Artisan. Le seau ne répond pas. Il renonce." },
        { t: "docker compose exec app php artisan migrate --force", marche: true, non: "Ça passe, avec un Compose récent, qui voit bien qu'il n'y a personne. Mais dis-le lui : sur un vieux serveur, tout s'arrêterait là." },
        { t: "docker compose exec -T web php artisan migrate --force", non: "<code>web</code>, c'est Nginx. Il tient le comptoir, il ne sait pas cuisiner." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  web:", "    image: nginx:alpine", "  app:", "    image: php:8.5-cli-alpine", "    working_dir: /var/www", "    command: sleep 160", "    volumes:", "      - ./boutique:/var/www", "      - ${ATELIER}:${ATELIER}:ro", "# terminal", "composer create-project laravel/laravel boutique > /dev/null; sed -i 's/APP_ENV=local/APP_ENV=production/' boutique/.env", "export ATELIER=$(dirname \"$(dirname \"$(readlink -f boutique/vendor/laravel)\")\")", "echo '<?php return new class extends Illuminate\\Database\\Migrations\\Migration { function up() { Illuminate\\Support\\Facades\\Schema::create(\"messages\", fn ($t) => $t->id()); } };' > boutique/database/migrations/2027_08_19_000000_messages.php", "docker compose up -d --quiet-pull > /dev/null 2>&1; php() { echo \"php: command not found\" >&2; return 127; }", "{", "@", "} > /dev/null 2>&1 || true", "python3 -c 'import sqlite3; print(\"la table des messages est là\" if sqlite3.connect(\"boutique/database/database.sqlite\").execute(\"select count(*) from sqlite_master where name = ?\", (\"messages\",)).fetchone()[0] else \"pas de table\")'"], sortie: "la table des messages est là" },
      indices: [
        "D'abord entrer dans le conteneur, avec Compose : <code>exec</code>.",
        "Une option en majuscule dit « pas de terminal » : <code>-T</code>. Puis le nom du service.",
        "À la fin, l'ordre d'Artisan, et l'option qui le fait taire."
      ],
      reussite: "Au large, un petit écran s'allume : <em>Revenez. Il y a de la tarte.</em> Le pédalo ne bouge pas. Mais on entend un drôle de bruit, très lent, qui fait des ronds dans l'eau."
    }
  ],
  fin: "C'est la tortue. Elle <em>rit</em>. L'histoire des deux escargots. Il la lui avait racontée il y a quinze jours, et elle vient d'arriver à la fin. À côté d'elle, le capitaine rit aussi, et il s'essuie les yeux. Ça faisait très longtemps que personne n'avait ri à celle-là.",
  acquis: "Tu sais livrer sans les mains, et vérifier que c'est arrivé.",
  suite: "Le pédalo revient au port, sans se presser. Personne ne dit rien. À la boutique, une demande vient d'arriver, dans les formes, avec un numéro de client : <em>Boîte 42. Objet : droit à l'oubli. Je vous prie d'effacer mon âge. Clapot.</em>"
};
