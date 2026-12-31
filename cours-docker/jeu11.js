/* Leçon 11 — « L'adresse est à l'intérieur », épisode 11 : MYSQL_DATABASE, l'initialisation ne joue qu'une fois, le mot de passe d'un volume existant, les deux montages.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Je ne me répète pas",
  decor: "colis-greffe",
  decorFin: "colis-fracas",
  avant: "Cinquante personnes marchent derrière vous, dont une maire, « de rien, pour l'instant ». Elles se connaissent toutes. Un petit peu, disent-elles.",
  debut: "Vendredi. Ils sont soixante. « Il faut une liste », dit Tison. Il ouvre la caisse de la Greffière. C'est une dame en gris, avec une mémoire immense, et des principes. « La première fois qu'on m'ouvre, on me dit ce que je garde, et pour qui. Ensuite, c'est écrit. Je ne me répète pas. »",
  but: "Confier des données à MySQL, dans un conteneur, et savoir ce qu'il n'écoute qu'une fois.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Elle attend, le crayon levé. Pour qu'elle prépare d'avance un registre nommé <code>liste</code>, il suffit de le lui souffler en l'ouvrant. Mais elle ne comprend que ses mots à elle.",
      demande: "Quel mot attend-elle ?",
      montre: ["docker run -d --name greffe \\", "  -e MYSQL_ROOT_PASSWORD=principes \\", "  -e @=liste \\", "  mysql:8.4"],
      choix: [
        { t: "MYSQL_NAME", non: "Elle ne connaît pas ce mot. Elle ne dit rien, et elle n'a rien préparé." },
        { t: "DATABASE", non: "Presque. Tous ses mots à elle commencent de la même façon. Regarde celui du dessus." },
        { t: "MYSQL_DATABASE", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "prete() { until docker exec greffe mysql -h 127.0.0.1 -uroot -p$1 -e 'SELECT 1' > /dev/null 2>&1; do sleep 1; done; }", "demander() { docker exec greffe mysql -h 127.0.0.1 -uroot -pprincipes -N -e \"$1\" 2> /dev/null; }", "{", "@", "} > /dev/null", "prete principes", "demander \"SHOW DATABASES LIKE 'liste'\""], sortie: "liste" },
      indices: [
        "Regarde comment s'appelle l'autre variable.",
        "Ses mots commencent tous par <code>MYSQL_</code>.",
        "Un registre, dans sa langue, c'est une base de données."
      ],
      reussite: "Elle sort un registre neuf, écrit « liste » sur la couverture, et souffle sur l'encre. « Et le mot de passe est noté. Dans ma tête. »",
      trouve: "L'image <code>mysql</code> se règle au départ, avec des variables <code>MYSQL_…</code>"
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On lui laisse un dossier, <code>init</code>, avec les noms à inscrire. Deux, d'abord. Puis Tison y ajoute les trois autres, jette la caisse, et rouvre la Greffière, sur le même volume. « Comme ça, elle relira tout. »",
      demande: "Combien de noms a-t-elle, à la fin ?",
      montre: ["# init/gens.sql : 2 noms", "ouvrir            # volume « liste », tout neuf", "", "# init/gens.sql : 5 noms, maintenant", "docker rm -f greffe", "ouvrir            # le même volume « liste »", "", "demander \"SELECT COUNT(*) FROM liste.gens\""],
      reponses: ["2"],
      faux: [
        { t: "5", non: "Elle n'a pas relu. Elle a trouvé son registre déjà écrit, et elle a rangé le dossier." },
        { t: "7", non: "Elle n'a rien ajouté non plus : le dossier <code>init</code>, elle ne l'ouvre que devant un volume vide." },
        { t: "0", non: "La caisse a été jetée. Le volume, non." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# init/gens.sql", "CREATE TABLE liste.gens (nom VARCHAR(40));", "INSERT INTO liste.gens VALUES ('Perron'), ('Targette');", "# terminal", "prete() { until docker exec greffe mysql -h 127.0.0.1 -uroot -p$1 -e 'SELECT 1' > /dev/null 2>&1; do sleep 1; done; }", "demander() { docker exec greffe mysql -h 127.0.0.1 -uroot -pprincipes -N -e \"$1\" 2> /dev/null; }", "ouvrir() {", "  command docker run -d --name greffe -v liste:/var/lib/mysql -v ./init:/docker-entrypoint-initdb.d -e MYSQL_ROOT_PASSWORD=principes -e MYSQL_DATABASE=liste mysql:8.4 > /dev/null", "  prete principes", "  echo \"INSERT INTO liste.gens VALUES ('Miche'), ('Cartable'), ('Baluchon');\" >> init/gens.sql", "}", "docker() { if [ $1 = rm ]; then command docker \"$@\" > /dev/null; else command docker \"$@\"; fi; }", "@"] },
      indices: [
        "Quand ouvre-t-elle le dossier <code>init</code> ? Elle l'a dit elle-même.",
        "La première fois seulement : quand son volume est vide.",
        "La seconde fois, son volume était-il vide ?"
      ],
      reussite: "« Je vous l'avais dit », soupire-t-elle. Tison lui tend la nouvelle liste. Elle la pose sous sa tasse. Pour ajouter quelqu'un, il faudra le lui demander poliment, en SQL.",
      trouve: "Variables et dossier <code>init</code> ne jouent qu'au premier démarrage, sur un volume vide."
    },
    {
      type: "toucher",
      recit: "Les Curieux ont entendu le mot de passe. Il faut en changer. Tison jette la caisse, garde le volume, et rouvre la Greffière, en lui soufflant un nouveau mot.",
      demande: "Lequel ouvre le registre, maintenant ?",
      montre: ["docker run -d --name greffe -v liste:/var/lib/mysql \\", "  -e MYSQL_ROOT_PASSWORD=principes mysql:8.4", "", "docker rm -f greffe", "", "docker run -d --name greffe -v liste:/var/lib/mysql \\", "  -e MYSQL_ROOT_PASSWORD=silence mysql:8.4"],
      choix: [
        { t: "<code>principes</code>, l'ancien", oui: true },
        { t: "<code>silence</code>, le nouveau", non: "Elle l'a entendu, et elle n'en a rien fait. Son registre avait déjà un maître." },
        { t: "Aucun des deux : elle est vexée", non: "Vexée, oui. Mais elle a toujours ses comptes, tels qu'ils étaient." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "prete() { until docker exec greffe mysql -h 127.0.0.1 -uroot -p$1 -e 'SELECT 1' > /dev/null 2>&1; do sleep 1; done; }", "demander() { docker exec greffe mysql -h 127.0.0.1 -uroot -pprincipes -N -e \"$1\" 2> /dev/null; }", "docker() { command docker \"$@\" > /dev/null; if [ $1 = run ]; then unset -f docker; prete principes; docker() { command docker \"$@\" > /dev/null; }; fi; }", "@", "unset -f docker", "for mot in principes silence; do docker exec greffe mysql -h 127.0.0.1 -uroot -p$mot -N -e \"SELECT 'ouvert avec $mot'\" 2> /dev/null || true; done"], sortie: "ouvert avec principes" },
      indices: [
        "Où sont rangés les comptes ? Dans la caisse, ou dans le volume ?",
        "Ce qu'on souffle au départ ne compte que devant un volume vide.",
        "Celui-ci a déjà servi."
      ],
      reussite: "Pour en changer, il faut entrer avec l'ancien, et le demander de l'intérieur. « C'est la moindre des choses », dit la Greffière.",
      trouve: "Changer <code>MYSQL_ROOT_PASSWORD</code> sur un volume existant ne change rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence de zéro, avec les soixante noms. Il lui faut deux choses sous la main : le volume <code>liste</code>, où elle range tout (<code>/var/lib/mysql</code>), et ton dossier <code>./init</code> (<code>/docker-entrypoint-initdb.d</code>).",
      demande: "Écris les deux branchements, sur la même ligne.",
      montre: ["docker run -d --name greffe \\", "  -e MYSQL_ROOT_PASSWORD=principes \\", "  -e MYSQL_DATABASE=liste \\", "  @ \\", "  mysql:8.4"],
      reponses: ["-v liste:/var/lib/mysql -v ./init:/docker-entrypoint-initdb.d", "-v ./init:/docker-entrypoint-initdb.d -v liste:/var/lib/mysql"],
      faux: [
        { t: "-v liste:/var/lib/mysql", non: "Elle saura où ranger. Elle n'aura rien à lire." },
        { t: "-v /var/lib/mysql:liste -v /docker-entrypoint-initdb.d:./init", non: "Tout est à l'envers : d'abord ce qui est à toi, ensuite sa place dans la caisse." },
        { t: "-v ./init:/docker-entrypoint-initdb.d", non: "Elle lira. Mais tout ce qu'elle écrit partira avec la caisse." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# init/gens.sql", "CREATE TABLE liste.gens (nom VARCHAR(40));", "INSERT INTO liste.gens VALUES ('Perron'), ('Targette'), ('Miche');", "# terminal", "prete() { until docker exec greffe mysql -h 127.0.0.1 -uroot -p$1 -e 'SELECT 1' > /dev/null 2>&1; do sleep 1; done; }", "demander() { docker exec greffe mysql -h 127.0.0.1 -uroot -pprincipes -N -e \"$1\" 2> /dev/null; }", "{", "@", "} > /dev/null", "prete principes", "demander \"SELECT CONCAT(COUNT(*), ' noms') FROM liste.gens\"", "docker volume ls -q | grep -x liste"], sortie: "3 noms\nliste" },
      indices: [
        "Deux fois la même option, celle du levain.",
        "Un nom tout simple pour le volume. Un point et une barre pour ton dossier.",
        "À gauche, ce qui est à toi. À droite, l'endroit où elle va le chercher."
      ],
      reussite: "Elle lit, elle recopie, elle range. Soixante noms, d'une écriture parfaite. « Il me manque les adresses », dit-elle. Et elle fait signe à la première personne de la file."
    }
  ],
  fin: "« Adresse ? — Rue de la Balançoire, dit Mme Perron. — Rue de la Balançoire, dit le facteur. — Place de la Fontaine, dit la maire. — Rue de la Balançoire… » La Greffière lève son crayon. « Vous habitez tous au même endroit. » Personne ne répond. « Et c'est où ? » demande Tison.",
  acquis: "Tu sais mettre MySQL dans un conteneur, et tu sais ce qu'il n'écoute que la première fois.",
  suite: "« Nulle part, dit la maire. Le premier novembre, on était tous au bal, au bord de la rivière. Au retour, il n'y avait plus de village. On s'est dispersés. Et puis, on a vu passer la caisse rouge. » Un grand fracas : Plume a lâché toutes les autres. Sauf la rouge."
};
