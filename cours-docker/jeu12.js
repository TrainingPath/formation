/* Leçon 12 — « L'adresse est à l'intérieur », épisode 12 : le nom du service, up ne refait que ce qui change, down et down -v, un service entier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Le village d'un soir",
  decor: "colis-plan",
  decorFin: "colis-campement",
  avant: "Ceux qui vous suivent sont tous du même village. Un matin de novembre, il n'y était plus. Quand la maire l'a dit, Plume a tout lâché.",
  debut: "Samedi. Ils sont cent, il y a quarante caisses, et il neige. Les ouvrir une à une, avec les bons noms, on y serait encore à minuit. « Et si on écrivait ce qu'on veut, dis-tu, au lieu de dire quoi faire ? » Un seul plan, posé dans la neige. Tison le lit à l'envers. « On dirait un village. »",
  but: "Décrire tout un campement dans un fichier, et l'ouvrir d'une seule commande.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur le plan, chaque caisse a un nom. L'abri doit savoir à qui demander la liste des gens. On le lui dit dans ses réglages.",
      demande: "Où l'abri trouvera-t-il la Greffière ?",
      montre: ["# compose.yaml", "services:", "  greffe:", "    image: greffe:1.0", "  abri:", "    image: abri:0.2", "    environment:", "      LISTE_HOST: @", "    depends_on:", "      - greffe"],
      choix: [
        { t: "localhost", non: "« Ici », pour l'abri, c'est l'abri. On a déjà crié dans cette soupière-là." },
        { t: "greffe:1.0", non: "Cela, c'est le moule dont elle sort. On appelle les gens par leur nom, pas par celui de leur moule." },
        { t: "greffe", oui: true },
        { t: "depends_on", non: "Ce mot-là dit qui se lève avant qui. Il ne donne l'adresse de personne." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# terminal", "printf 'FROM busybox\\nRUN mkdir /www && echo \"cent noms\" > /www/index.html\\nCMD [\"httpd\", \"-f\", \"-p\", \"3306\", \"-h\", \"/www\"]\\n' | docker build -q -t greffe:1.0 - > /dev/null 2>&1", "printf 'FROM busybox\\nCMD [\"sh\", \"-c\", \"sleep 1; wget -qO- http://$LISTE_HOST:3306/\"]\\n' | docker build -q -t abri:0.2 - > /dev/null 2>&1", "docker compose run --rm abri 2> /dev/null"], sortie: "cent noms" },
      indices: [
        "Compose tend une corde entre toutes les caisses du plan. Tout seul.",
        "Sur cette corde, on s'appelle par le nom écrit dans le plan.",
        "Quel est le mot, juste sous <code>services</code> ?"
      ],
      reussite: "L'abri demande la liste, et la Greffière répond, en tournant une page. Personne n'a tendu de corde. Elle est venue avec le plan.",
      trouve: "Dans Compose, le nom du service est aussi son adresse, pour tous les autres."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La soupe, la lampe, l'abri : tout est ouvert, tout fonctionne. Tison préférerait une lampe plus récente. Il change un chiffre sur le plan, et redonne la même commande, <code>docker compose up -d</code>.",
      demande: "Combien de caisses sont refaites ?",
      montre: ["# compose.yaml", "services:", "  soupe: { image: \"soupe:1.0\" }", "  lampe: { image: \"lampe:2.1\" }      # c'était 2.0", "  abri:  { image: \"abri:0.2\" }"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Il compare le plan et le terrain. Ce qui n'a pas bougé, il n'y touche pas." },
        { t: "0", non: "Le chiffre a changé. Il l'a bien vu." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# terminal", "for x in soupe:1.0 lampe:2.0 lampe:2.1 abri:0.2; do printf 'FROM alpine\\nENV MOI=%s\\nCMD [\"sleep\", \"600\"]\\n' $x | docker build -q -t $x - > /dev/null 2>&1; done", "sed 's/lampe:2.1/lampe:2.0/' compose.yaml > hier.yaml", "docker compose -f hier.yaml up -d > /dev/null 2>&1", "docker compose up -d 2>&1 | grep -c Recreated"] },
      indices: [
        "Que voit Compose, quand il compare le plan à ce qui est déjà ouvert ?",
        "La soupe et l'abri sont exactement comme sur le plan.",
        "Compte les lignes qui ont changé."
      ],
      reussite: "La soupe n'a pas refroidi. L'abri n'a pas bougé. Une lampe s'est éteinte, une autre s'est allumée. Mme Perron n'a même pas levé les yeux de son bol.",
      trouve: "Relancer <code>up -d</code> ne refait que ce qui a changé dans le plan."
    },
    {
      type: "toucher", code: true,
      recit: "Il faudra tout replier, à l'aube, et repartir sans laisser de trace. Mais la Greffière a rangé cent noms dans son volume, et l'on en aura besoin demain.",
      demande: "Quelle commande replie toutes les caisses, sans toucher aux volumes ?",
      montre: ["@"],
      choix: [
        { t: "docker compose stop", non: "Elles s'endorment sur place. Elles ne sont pas repliées : elles encombrent encore le pré." },
        { t: "docker compose down -v", non: "Ce <code>v</code>, à la fin, veut dire <em>volumes</em>. Cent noms partent avec la neige." },
        { t: "docker compose down", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  greffe: { image: alpine, command: \"sleep 600\", init: true, volumes: [\"noms:/noms\"] }", "  lampe: { image: alpine, command: \"sleep 600\", init: true }", "volumes:", "  noms:", "# terminal", "docker compose up -d > /dev/null 2>&1", "@ > /dev/null 2>&1", "echo \"$(docker compose ps -aq | wc -l) caisse, $(docker volume ls -q | grep -c noms) volume\""], sortie: "0 caisse, 1 volume" },
      indices: [
        "Endormir n'est pas replier.",
        "Le contraire de <code>up</code>.",
        "Et surtout, rien derrière."
      ],
      reussite: "Un seul mot, et il ne restera qu'un pré, avec des traces de pas. Les noms, eux, dormiront dans leur coffre.",
      trouve: "<code>docker compose down</code> : tout se replie, les volumes restent. Avec <code>-v</code>, eux aussi disparaissent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque la lampe, à l'entrée, pour ceux qui arrivent tard. Elle sort du moule <code>lampe:2.1</code>. De dehors, on la voit au 8080 ; dedans, elle brille au 80.",
      demande: "Ajoute le service <code>lampe</code> : son image, puis son port.",
      montre: ["# compose.yaml", "services:", "  soupe:", "    image: soupe:1.0", "  @"],
      reponses: ["lampe:\n  image: lampe:2.1\n  ports:\n    - \"8080:80\"", "lampe:\n  image: lampe:2.1\n  ports:\n    - 8080:80", "lampe:\n  ports:\n    - \"8080:80\"\n  image: lampe:2.1"],
      faux: [
        { t: "lampe:\n  image: lampe:2.1\n  ports:\n    - \"80:8080\"", non: "Dehors, puis dedans. Comme pour la soupe, le premier jour." },
        { t: "lampe:\n  build: lampe:2.1\n  ports:\n    - \"8080:80\"", non: "<code>build</code> cherche un dossier, avec une recette. Ce moule-là est déjà fait." },
        { t: "lampe:\n  image: lampe:2.1", non: "Elle brille, dans sa caisse, pour elle toute seule." }
      ],
      preuve: { lang: "compose", options: { seul: true }, dans: ["@", "# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t soupe:1.0 - > /dev/null 2>&1", "docker tag nginx:alpine lampe:2.1", "docker compose up -d > /dev/null 2>&1", "sleep 1", "curl -s -o /dev/null -w 'on voit la lampe : %{http_code}' http://localhost:8080"], sortie: "on voit la lampe : 200" },
      indices: [
        "Son nom, deux-points. En dessous, un peu à droite, ce qu'elle est.",
        "<code>image:</code> d'abord. Puis <code>ports:</code>, qui est une liste.",
        "Une liste, en YAML : un tiret, une espace, la valeur entre guillemets."
      ],
      reussite: "Tu donnes la commande. Une seule. Et dans la neige, tout se déplie en même temps : la soupe, le four, l'abri, la lampe à l'entrée. Cela sent le pain."
    }
  ],
  fin: "Les marcheurs entrent. Personne ne parle. Ils vont se mettre, tous, sans se consulter, à des endroits très précis : le boulanger ici, le facteur là, les enfants au milieu. Comme des gens qui rentrent chez eux. M. Targette lève sa clé, devant rien du tout. Il la tourne.",
  acquis: "Tu sais décrire plusieurs conteneurs dans un seul plan, les ouvrir ensemble, et les replier sans rien perdre.",
  suite: "Mme Perron pose sa chaise. Elle recule, elle penche la tête. « Un peu plus à gauche. » Elle la déplace. « Non, dit-elle. Ce n'est pas ici. » Elle la remet sur son dos. « C'était bien, quand même », dit M. Miche. À l'aube, on replie tout. Cent personnes aident, sans un mot."
};
