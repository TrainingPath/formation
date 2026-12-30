/* Leçon 2 — « Dragons à louer », épisode 2 : Docker Compose, service_healthy, le nom des services, les volumes, /actuator/health.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Réveillé n'est pas prêt",
  decor: "relais-reveil",
  decorFin: "relais-duel",
  avant: "Tu refais le Relais, où l'on loue des dragons. Hier soir, Eulalie, la crapaude du comptoir, est partie avec sa valise.",
  debut: "Vendredi, six heures. Le chevalier Esquive secoue Grandiose. Un œil s'ouvre. « Il est réveillé ! » Grandiose se lève, décolle, et emporte la porte de l'écurie sur le dos. « Réveillé, note Maître Barème, n'est pas prêt. » C'est exactement ce qui arrive à ton application : elle part, et sa base bâille encore.",
  but: "Faire démarrer l'application et sa base, dans le bon ordre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Deux boîtes voyagent ensemble : l'application, et sa base. La base démarre en une seconde. Mais avant de répondre, elle s'étire, elle cherche ses lunettes, elle demande quel jour on est.",
      demande: "L'application doit attendre que la base soit <em>prête</em>. Choisis la condition.",
      montre: ["services:", "  app:", "    depends_on:", "      bdd: { condition: @ }"],
      choix: [
        { t: "service_started", non: "C'est Grandiose à six heures : un œil ouvert, et la porte sur le dos." },
        { t: "service_healthy", oui: true },
        { t: "service_completed_successfully", non: "Ça, c'est attendre qu'elle ait <em>fini</em>. Une base ne finit jamais. On y est encore demain." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# compose.override.yaml", "services:", "  app:", "    image: mysql:8.4", "    command: [\"mysql\", \"-hbdd\", \"-uroot\", \"-pci\", \"-Ne\", \"SELECT 'la base répond'\"]", "  bdd:", "    image: mysql:8.4", "    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }", "    healthcheck:", "      test: [\"CMD\", \"mysqladmin\", \"ping\", \"-h\", \"127.0.0.1\"]", "      interval: 1s", "      retries: 60", "# terminal", "timeout 60 docker compose run --rm -T --quiet-pull app"], sortie: "la base répond" },
      indices: [
        "Démarrée ne suffit pas.",
        "Docker lui prend le pouls toutes les cinq secondes.",
        "En anglais, elle est « en bonne santé »."
      ],
      reussite: "L'application patiente, sagement. Puis elle entre, et la base lui répond. Esquive attend aussi. Beaucoup moins sagement.",
      trouve: "Démarrée n'est pas prête : on attend <code>service_healthy</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Reste à joindre la base. Chaque boîte a son petit monde à elle : dans celle de l'application, <code>localhost</code>, c'est l'application. Pour appeler une voisine, on lit le nom écrit sur sa boîte.",
      demande: "Complète l'adresse de la base.",
      montre: ["services:", "  app:", "    environment:", "      SPRING_DATASOURCE_URL:", "        jdbc:mysql://@:3306/relais", "  bdd:", "    image: mysql:8.4"],
      choix: [
        { t: "localhost", non: "C'est se téléphoner à soi-même. « Allô ? » répond l'application. Personne." },
        { t: "mysql", non: "C'est ce qu'il y a <em>dans</em> la boîte. Pas le nom écrit dessus." },
        { t: "bdd", oui: true }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# compose.override.yaml", "services:", "  app:", "    image: mysql:8.4", "    command: [\"sh\", \"-c\", \"h=$${SPRING_DATASOURCE_URL#jdbc:mysql://}; mysql -h$${h%%:*} -P3306 --protocol=tcp -uroot -pci -Ne \\\"SELECT 'la base répond'\\\"\"]", "    depends_on:", "      bdd: { condition: service_healthy }", "  bdd:", "    image: mysql:8.4", "    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }", "    healthcheck:", "      test: [\"CMD\", \"mysqladmin\", \"ping\", \"-h\", \"127.0.0.1\"]", "      interval: 1s", "      retries: 60", "# terminal", "timeout 60 docker compose run --rm -T --quiet-pull app"], sortie: "la base répond" },
      indices: [
        "Le nom est dans ce fichier.",
        "Il est écrit sous <code>services:</code>, comme <code>app</code>.",
        "Trois lettres, pour « base de données »."
      ],
      reussite: "Elles se parlent. L'application donne des nouvelles, la base demande encore quel jour on est.",
      trouve: "Dans Compose, on appelle un service par son nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison renverse son thé dans la boîte de la base. On en déballe une neuve, identique. Vide. Plus un dragon dedans ! Il faut un tiroir <em>hors</em> de la boîte. Il s'appelle <code>donnees</code>, et MySQL range tout dans <code>/var/lib/mysql</code>.",
      demande: "Branche le tiroir sur cet endroit.",
      montre: ["  bdd:", "    image: mysql:8.4", "    volumes: [@]", "volumes: { donnees: {} }"],
      reponses: ["\"donnees:/var/lib/mysql\"", "donnees:/var/lib/mysql"],
      faux: [
        { t: "\"/var/lib/mysql:donnees\"", non: "À l'envers. D'abord le tiroir, ensuite l'endroit où on le branche." },
        { t: "\"donnees\"", non: "Un tiroir, oui. Mais branché où ?" },
        { t: "\"donnees:/var/mysql\"", non: "Il est branché à côté. MySQL range tout dans son endroit à lui, et le tiroir reste vide." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "services:", "@", "# compose.override.yaml", "services:", "  bdd:", "    image: mysql:8.4", "    environment: { MYSQL_ROOT_PASSWORD: ci, MYSQL_DATABASE: relais }", "    healthcheck:", "      test: [\"CMD\", \"mysqladmin\", \"ping\", \"-h\", \"127.0.0.1\"]", "      interval: 1s", "      retries: 60", "# terminal", "m() { docker compose exec -T bdd mysql -uroot -pci -Ne \"$1\" relais 2>/dev/null; }", "docker compose up -d --wait --quiet-pull 2>/dev/null", "m \"CREATE TABLE registre (dragon VARCHAR(20)); INSERT INTO registre VALUES ('Grandiose')\"", "docker compose down 2>/dev/null; docker compose up -d --wait 2>/dev/null", "m \"SELECT dragon FROM registre\" || echo \"le registre est vide\""], sortie: "Grandiose" },
      indices: [
        "Deux morceaux, collés par un deux-points.",
        "Le tiroir d'abord, l'endroit ensuite.",
        "<code>\"donnees:/…/mysql\"</code>"
      ],
      reussite: "Tison renverse un deuxième thé, pour voir. On jette la boîte, on en ouvre une autre. Grandiose y est toujours, un peu froissé.",
      trouve: "La boîte se jette. Le tiroir, le <em>volume</em>, reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Huit heures moins cinq. « Mais comment savoir s'il est <em>vraiment</em> prêt ? demande Esquive. — On lui demande », dit Maître Barème. Ton application a une adresse pour cela, offerte par Actuator.",
      demande: "Complète l'adresse : demande-lui sa santé.",
      montre: ["$ curl localhost:8080@"],
      reponses: ["/actuator/health"],
      faux: [
        { t: "/health", non: "<code>404</code>. Il manque le nom du module, juste devant." },
        { t: "/actuator", non: "C'est le sommaire. Tu veux la page « santé »." },
        { t: "/actuator/sante", non: "Il ne parle qu'anglais." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// pom : web, actuator", "// console", "visiter(\"GET\" + \"\"\"", "@", "\"\"\".strip().replace(\"$ curl localhost:8080\", \" \"));"], sortie: "{\"groups\":[\"liveness\",\"readiness\"],\"status\":\"UP\"}" },
      indices: [
        "D'abord le module, ensuite la question.",
        "Le module porte son propre nom, en minuscules.",
        "<code>/act…/hea…</code>"
      ],
      reussite: "<code>UP</code> : debout, et prêt. Grandiose part au duel. Esquive gagne, comme toujours : c'est compris dans le prix. La foule l'acclame. Lui, le chevalier."
    }
  ],
  fin: "Retour à midi. « Un peu mou, sur la fin », dit Esquive en rendant les rênes. Grandiose passe sous le mètre. Vingt-neuf mètres cinquante. Et dans son box, quelqu'un a glissé un papier plié. Pas de signature. Juste : <em>Tu as déjà été plus grand.</em>",
  acquis: "Tu sais faire vivre une application et sa base côte à côte, et leur demander comment elles vont.",
  suite: "Personne n'a vu entrer personne. « Il nous faut un gardien, dit Maître Barème. Quelqu'un qui contrôle <em>tout</em>, à <em>chaque</em> passage, et que rien n'attendrit. » Il pose une annonce. Le lendemain, on frappe au portail. Avec le bec."
};
