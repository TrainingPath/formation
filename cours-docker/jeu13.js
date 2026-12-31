/* Leçon 13 — « L'adresse est à l'intérieur », épisode 13 : démarré n'est pas prêt, une sonde qui dit vrai, une politique de redémarrage, attendre la santé.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Ouvert, mais pas prêt",
  decor: "colis-ravin",
  decorFin: "colis-griffes",
  avant: "Un soir, dans la neige, votre campement ressemblait à un village. Chacun est allé se mettre à sa place, sans qu'on lui dise.",
  debut: "Dimanche, un ravin. En travers, un pont-levis, et c'est une caisse. « Ouvre ! » Elle s'ouvre. « C'est ouvert ! » crie Tison, et il s'élance. Elle est ouverte, oui. Le pont, lui, commence à peine à descendre. Tison court dans le vide un assez long moment, avant de s'en apercevoir.",
  but: "Ne pas confondre « démarré » et « prêt ».",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le pont a une sonde : une petite question, posée chaque seconde, « es-tu en bas ? ». Il met deux secondes à descendre. Tu demandes son état tout de suite, puis un peu plus tard.",
      demande: "Il manque un mot à la seconde réponse. Lequel ?",
      montre: ["docker run -d --name pont pont-levis", "", "docker inspect pont --format '{{.State.Health.Status}}'", "# starting", "", "sleep 5", "docker inspect pont --format '{{.State.Health.Status}}'"],
      reponses: ["healthy"],
      faux: [
        { t: "running", non: "Celui-là dit qu'elle tourne. Elle tournait déjà quand Tison est tombé." },
        { t: "starting", non: "Le tablier est en bas depuis trois secondes. La sonde l'a vu." },
        { t: "unhealthy", non: "Ce serait pour un pont coincé. Celui-ci est descendu." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nHEALTHCHECK --interval=1s --timeout=1s --retries=9 CMD test -f /baisse\\nCMD [\"sh\", \"-c\", \"sleep 2; touch /baisse; exec sleep 600\"]\\n' | docker build -q -t pont-levis - > /dev/null 2>&1", "n=0; docker() { n=$((n+1)); command docker \"$@\" > sortie; if [ $n = 3 ]; then cat sortie; fi; if [ $n = 2 ]; then grep -q starting sortie; fi; }", "@"] },
      indices: [
        "Trois états : au démarrage, en bonne santé, malade.",
        "Le premier est écrit. Le pont est en bas : est-ce le dernier ?",
        "« En bonne santé », en anglais."
      ],
      reussite: "« Je suis prêt », dit le pont. Il l'aurait dit tout seul. Il suffisait de lui poser la question.",
      trouve: "Démarré : le programme tourne. <code>healthy</code> : il a répondu à la sonde, il est prêt."
    },
    {
      type: "toucher", code: true,
      recit: "Encore faut-il poser la bonne question. Le pont suivant a sa sonde, dans le plan. Elle a été écrite par quelqu'un de très optimiste. On passera dès qu'elle dira oui.",
      demande: "Quelle sonde dit la vérité ?",
      montre: ["# compose.yaml", "services:", "  pont:", "    image: pont-levis", "    healthcheck:", "      interval: 1s", "      @"],
      choix: [
        { t: "test: [\"CMD-SHELL\", \"exit 0\"]", non: "« Tout va bien », sans même regarder. C'est comme cela qu'on perd un chef de convoi." },
        { t: "test: [\"CMD-SHELL\", \"echo baissé\"]", non: "Elle dit « baissé ». Elle ne va pas voir." },
        { t: "test: [\"CMD-SHELL\", \"test -f /baisse\"]", oui: true },
        { t: "test: [\"CMD-SHELL\", \"exit 1\"]", non: "Celle-là voit tout en noir. Le pont est en bas, et l'on attend encore." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# compose.override.yaml", "services:", "  pont: { healthcheck: { retries: 9 } }", "# terminal", "printf 'FROM alpine\\nCMD [\"sh\", \"-c\", \"sleep 4; touch /baisse; exec sleep 600\"]\\n' | docker build -q -t pont-levis - > /dev/null 2>&1", "docker compose up -d --wait > /dev/null 2>&1", "docker compose exec -T pont ls /baisse"], sortie: "/baisse" },
      indices: [
        "Laquelle regarde vraiment quelque chose ?",
        "Une sonde doit pouvoir dire oui, et pouvoir dire non.",
        "Le pont pose un fichier, <code>/baisse</code>, quand il touche l'autre bord."
      ],
      reussite: "Elle regarde, elle attend, elle regarde encore. « Maintenant », dit-elle. Tison envoie d'abord son sifflet, pour vérifier.",
      trouve: "Une bonne sonde vérifie le vrai service. <code>exit 0</code> ment toujours."
    },
    {
      type: "toucher", code: true,
      recit: "Le gardien du pont a un défaut : au bout d'un moment, il croit qu'il a fini. Il s'en va, content, avec le code 0. Il faut qu'il revienne, sauf si c'est toi qui l'as renvoyé.",
      demande: "Quelle consigne lui laisser ?",
      montre: ["# compose.yaml", "services:", "  gardien:", "    image: gardien", "    restart: @"],
      choix: [
        { t: "\"no\"", non: "C'est ce qui se passe quand on ne dit rien : il part, et personne ne l'appelle." },
        { t: "unless-stopped", oui: true },
        { t: "on-failure:3", non: "Celle-là ne rappelle que ceux qui échouent. Lui, il est parti avec un zéro, et le sourire." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# terminal", "printf 'FROM alpine\\nCMD [\"sh\", \"-c\", \"sleep 1; exit 0\"]\\n' | docker build -q -t gardien - > /dev/null 2>&1", "docker compose up -d > /dev/null 2>&1", "sleep 4", "if [ $(docker inspect $(docker compose ps -aq gardien) --format '{{.RestartCount}}') -gt 0 ]; then echo \"il est revenu\"; else echo \"il est parti\"; fi"], sortie: "il est revenu" },
      indices: [
        "Il ne plante pas. Il s'en va poliment. Cela élimine une des trois.",
        "Il faut qu'il revienne toujours, à une exception près.",
        "« Sauf si on l'a arrêté », en anglais."
      ],
      reussite: "Il revient, un peu surpris, avec son sac. « J'avais oublié quelque chose ? — Votre pont », dit Tison.",
      trouve: "<code>restart: unless-stopped</code> : il revient toujours, sauf si c'est toi qui l'as arrêté."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le convoi. Le plan dit qu'il part après le pont. <em>Après</em>, oui, mais après quoi ? Après qu'on l'a ouvert, et l'on tombe. Il faut attendre que le pont soit sain.",
      demande: "En trois lignes : le convoi dépend de <code>pont</code>, à condition qu'il soit en bonne santé.",
      montre: ["# compose.yaml", "services:", "  pont:", "    image: pont-levis", "  convoi:", "    image: convoi", "    @"],
      reponses: ["depends_on:\n  pont:\n    condition: service_healthy"],
      faux: [
        { t: "depends_on:\n  - pont", non: "L'ordre est bon, mais il n'attend que l'ouverture. Demande à Tison ce qu'il en pense." },
        { t: "depends_on:\n  pont:\n    condition: service_started", non: "Démarré. Pas prêt. C'est tout le problème." },
        { t: "depends_on:\n  pont:\n    condition: healthy", non: "Compose ne connaît que trois conditions, et elles commencent toutes par <code>service_</code>." }
      ],
      preuve: { lang: "compose", options: { seul: true }, dans: ["@", "# compose.override.yaml", "services:", "  pont: { volumes: [\"bord:/bord\"] }", "  convoi: { volumes: [\"bord:/bord\"] }", "volumes:", "  bord:", "# terminal", "printf 'FROM alpine\\nHEALTHCHECK --interval=1s --timeout=1s --retries=9 CMD test -f /bord/baisse\\nCMD [\"sh\", \"-c\", \"sleep 3; touch /bord/baisse; exec sleep 600\"]\\n' | docker build -q -t pont-levis - > /dev/null 2>&1", "printf 'FROM alpine\\nCMD [\"sh\", \"-c\", \"if [ -f /bord/baisse ]; then echo on passe; else echo plouf; fi\"]\\n' | docker build -q -t convoi - > /dev/null 2>&1", "docker compose up -d > /dev/null 2>&1", "sleep 1", "docker compose logs --no-log-prefix convoi"], sortie: "on passe" },
      indices: [
        "On commence par <code>depends_on</code>, mais pas avec un tiret.",
        "Sous le nom du pont, un mot de plus : <code>condition</code>.",
        "<code>service_</code>, puis le mot de tout à l'heure."
      ],
      reussite: "On attend. On attend. « Healthy. » On s'engage, un par un, puis dix par dix. Au milieu, une planche craque : la charrette de la maire bascule dans le vide, avec les enfants dessus."
    }
  ],
  fin: "Plume l'attrape. Au vol, entre deux griffes. Comme on attrape une plume. Elle la repose de l'autre côté, si doucement que Noisette, assise à l'arrière, n'a pas lâché sa tartine. Il y a un silence. Et puis cent cinquante personnes se mettent à applaudir.",
  acquis: "Tu sais demander à un service s'il est prêt, et faire attendre ceux qui dépendent de lui.",
  suite: "Plume recule. Elle recule encore, jusqu'aux arbres. « Arrêtez, dit-elle. — Ils te disent merci ! crie Tison. — Ils ne savent pas. » Et elle s'en va au bout du champ, et met la tête sous son aile. Noisette la suit, avec sa tartine. Personne ne l'en empêche."
};
