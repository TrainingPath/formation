/* Leçon 2 — « Contre vents et petites marées », épisode 2 : les ports de Compose, un secret venu d'ailleurs, up -d, MapHealthChecks.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Contre vents et petites marées",
  titre: "Une île a toujours une anse",
  decor: "marees-ile-blanche",
  decorFin: "marees-arche",
  avant: "Tu tiens le Comptoir des Vents à bord de la <em>Coquille</em>, une des douze de la Régate. La capitaine Bernique est à bord par erreur.",
  debut: "Dimanche. L'Île Blanche. Pas un arbre, pas un caillou : une falaise lisse, qui sonne creux quand on cogne. Au sommet, de grands cercles bruns. « D'anciens lacs », dit la capitaine, sans lâcher la barre. Elle est très pâle. On lui propose de descendre à terre. « Bernique ! » On lui propose de rester à bord. « Bernique ! » C'est sa façon de dire non.",
  but: "Loger l'application et sa base dans deux caisses, et prendre leur pouls.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Dans la cale, deux caisses : l'application, et sa base. On appelle cela des conteneurs. L'application écoute au fond de la sienne, au numéro 8080. Les clients, eux, frappent à la coque, au 9000.",
      demande: "Relie la coque à la caisse : le port de dehors, puis celui de dedans.",
      montre: ["services:", "  app:", "    build: .", "    ports:", "      - @", "    environment:", "      ASPNETCORE_URLS: http://+:8080"],
      reponses: ["\"9000:8080\"", "9000:8080"],
      faux: [
        { t: "\"8080:9000\"", non: "À l'envers : on frappe au 8080, et derrière, au 9000, il n'y a personne." },
        { t: "\"9000\"", non: "Dehors, d'accord. Et dedans ? Il faut les deux, avec « : » au milieu." },
        { t: "\"8080:8080\"", non: "Ça marcherait. Mais les clients frappent au 9000, et personne ne leur a dit." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# terminal", "docker compose config --format json | python3 -c 'import json, sys; p = json.load(sys.stdin)[\"services\"][\"app\"][\"ports\"][0]; print(\"dehors\", p.get(\"published\"), \"| dedans\", p[\"target\"])'"], sortie: "dehors 9000 | dedans 8080" },
      indices: [
        "Deux numéros, séparés par « : ».",
        "On vient de dehors : le numéro de la coque d'abord.",
        "<code>\"dehors:dedans\"</code>"
      ],
      reussite: "Toc, toc : ça répond. En haut du mât, il y a Vigie, sept ans, des lunettes rondes. « Capitaine ! L'île a une anse ! — Toutes les îles ont une anse, Vigie. » On passe dessous, toutes voiles dehors.",
      trouve: "<code>\"dehors:dedans\"</code> : le port de la machine, puis celui du conteneur."
    },
    {
      type: "toucher", code: true,
      recit: "La base veut un mot de passe. Or <code>compose.yaml</code> va dans le coffre du bord, où tout l'équipage le relit. Et le cuisinier est bavard.",
      demande: "Qu'écrit-on dans le fichier ?",
      montre: ["services:", "  bdd:", "    image: mysql:8.4", "    environment:", "      MYSQL_PASSWORD: @"],
      choix: [
        { t: "moussaillon", non: "Tout l'équipage le connaît, maintenant. Le cuisinier l'a déjà mis en chanson." },
        { t: "${DB_PASSWORD}", oui: true },
        { t: "DB_PASSWORD", non: "Sans le dollar et les accolades, le mot de passe serait… « DB_PASSWORD ». On l'essaierait en premier." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# terminal", "echo \"reçu par la caisse : $(DB_PASSWORD=embruns docker compose config --format json | python3 -c 'import json, sys; print(json.load(sys.stdin)[\"services\"][\"bdd\"][\"environment\"][\"MYSQL_PASSWORD\"])')\""], sortie: "reçu par la caisse : embruns" },
      indices: [
        "Le fichier dit <em>où</em> trouver le mot de passe. Pas ce qu'il est.",
        "On nomme une variable, que la machine remplira.",
        "Un dollar, et des accolades."
      ],
      reussite: "Le mot de passe vient de dehors, au moment du départ. Dans le fichier, il n'y a que sa place, vide. Le cuisinier chante autre chose.",
      trouve: "<code>${NOM}</code> : la place d'un secret, jamais le secret."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout est écrit : deux caisses, un port, un secret. Reste à les faire tourner. Pas toutes les deux au premier plan, à bavarder dans ton terminal : tu en as besoin, toi, du terminal.",
      demande: "Démarre tout avec Compose, en arrière-plan.",
      montre: ["# à côté de compose.yaml", "@"],
      reponses: ["docker compose up -d", "docker compose up --detach"],
      faux: [
        { t: "docker compose up", non: "Elles tournent… et elles parlent, elles parlent. Le clavier n'est plus à toi." },
        { t: "docker compose start", non: "« Redémarre », lui dis-tu. Mais elles n'ont jamais démarré. Il faut les <em>monter</em>." },
        { t: "docker up -d", non: "Docker tout court ne connaît pas les deux caisses ensemble. C'est Compose qui les réunit." },
        { t: "docker compose logs -f app", non: "C'est pour écouter. Il n'y a encore personne qui parle." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  app: { image: \"alpine:3\", command: [\"sleep\", \"90\"], init: true }", "  bdd: { image: \"alpine:3\", command: [\"sleep\", \"90\"], init: true }", "# geste.sh", "@", "# terminal", "timeout 20 bash geste.sh > /dev/null 2>&1 && echo \"clavier rendu\" || echo \"clavier occupé\"", "echo \"dans la cale : $(docker compose ps --format '{{.Service}}' | sort | tr '\\n' ' ')\""], sortie: "clavier rendu\ndans la cale : app bdd " },
      indices: [
        "L'outil a deux mots : <code>docker compose</code>.",
        "On les « monte », en anglais. Puis on les détache.",
        "<code>docker compose up -…</code>"
      ],
      reussite: "Deux caisses qui ronronnent, et le clavier est libre. Tison s'est assis dessus. Il sert de feu de position : une écharpe rouge à gauche, une verte à droite. Il a surtout très peur de l'eau.",
      trouve: "<code>docker compose up -d</code> : tout démarre, et l'on garde la main."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une caisse allumée peut contenir une application évanouie. Il faut une adresse où lui prendre le pouls. .NET a déjà engagé le médecin : <code>AddHealthChecks()</code>. Il n'a pas encore de cabinet.",
      demande: "Ouvre son cabinet, à l'adresse /health.",
      montre: ["builder.Services.AddHealthChecks();", "var app = builder.Build();", "@"],
      reponses: ["app.MapHealthChecks(\"/health\");"],
      faux: [
        { t: "app.MapHealthChecks();", non: "Un cabinet, oui. Mais dans quelle rue ?" },
        { t: "app.MapGet(\"/health\");", non: "Tu ouvres la porte sans dire qui est derrière. Il y a une méthode exprès pour lui." },
        { t: "MapHealthChecks(\"/health\");", non: "Qui l'ouvre ? L'application." },
        { t: "app.HealthChecks(\"/health\");", non: "Presque. Toutes les méthodes qui posent une adresse commencent par <code>Map</code>." }
      ],
      preuve: { lang: "dotnet", dans: ["// Program.cs", "var builder = WebApplication.CreateBuilder(args);", "@", "app.Run();", "// console", "Visiter(\"GET /health\");"], sortie: "Healthy" },
      indices: [
        "C'est l'application, <code>app</code>, qui pose les adresses.",
        "« Placer sur la carte », en anglais, puis le nom du service.",
        "<code>app.Map…(\"/health\");</code>"
      ],
      reussite: "<code>Healthy</code>. L'application va bien. « Et vous, capitaine ? » demande Vigie. Pas de réponse. Mais elle a lâché la barre. D'une main."
    }
  ],
  fin: "Sur la plage, le grand oiseau raide lève un drapeau vert. Il ne sourit pas. On ne voit pas avec quoi il le ferait. La mer, derrière l'arche, sent un peu le thé. « Le thé, capitaine ! — Mange ta soupe, Vigie. » Neuf heures. <em>Fffff.</em> La nuit tombe comme un couvercle.",
  acquis: "Tu sais loger une application et sa base, et leur demander si elles vont bien.",
  suite: "Lundi, une île rose. Elle brille. Elle sent très bon. Et d'après les vieux marins, elle est chaque jour un peu plus petite que la veille. « Elle maigrit », dit Tison, avec respect."
};
