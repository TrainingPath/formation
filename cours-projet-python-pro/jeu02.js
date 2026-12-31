/* Leçon 2 — « Frapper avant d'entrer », épisode 2 : écouter sur 0.0.0.0, le cache du Dockerfile, une variable vide n'est pas absente, compose exec et check.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Dedans, dehors",
  decor: "toc-balais",
  decorFin: "toc-verre",
  avant: "Hier soir, à 22 h 14, on a frappé à la vieille porte verte. Derrière, il n'y a qu'un mur.",
  debut: "Ce matin, tout en bas de la rue, la famille du 300 ouvre sa porte pour prendre le lait. Derrière, il y a un placard à balais. Ce n'est même pas le sien. Au 299, un escalier. Au 298, le dentiste. « Qu'est-ce que c'est que ça ? » demande M. Vasistas, le voisin. Il est ravi.",
  but: "Mettre la boutique en boîtes. Et vérifier qu'on y répond.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Toi, tu ranges. L'application dans une boîte, la base dans une autre, et Compose démarre tout. Tu ouvres le port 8000. Tu frappes. Rien. Pourtant, dedans, le serveur jure qu'il écoute.",
      demande: "Quelle adresse lui faire écouter ?",
      montre: ["services:", "  app:", "    build: .", "    ports: [\"8000:8000\"]", "    command: python manage.py runserver @"],
      choix: [
        { t: "127.0.0.1:8000", non: "127.0.0.1, c'est « moi-même ». Dans une boîte, cela veut dire : dans la boîte. Il n'entend que ceux qui y sont déjà." },
        { t: "0.0.0.0:8000", oui: true },
        { t: "bdd:8000", non: "<code>bdd</code>, c'est l'autre boîte. On n'écoute pas à la porte des voisins." },
        { t: "0.0.0.0:3306", non: "Dehors, le 8000 mène au 8000 de dedans. Et lui, il attend au 3306." }
      ],
      preuve: { lang: "compose", options: { seul: true }, dans: ["# Dockerfile", "FROM python:3.14-slim", "RUN pip install -q --no-cache-dir --root-user-action=ignore django==6.1.4 && django-admin startproject ville /app", "WORKDIR /app", "RUN sed -i \"s/ALLOWED_HOSTS = \\[\\]/ALLOWED_HOSTS = ['*']/\" ville/settings.py", "# compose.yaml", "@", "# terminal", "docker compose up -d --build > sortie 2>&1 || { echo \"rien ne démarre\"; exit 0; }", "for i in 1 2 3 4 5 6 7 8; do curl -s -o /dev/null http://127.0.0.1:8000/ && { echo \"on répond\"; exit 0; }; sleep 1; done", "echo \"personne\""], sortie: "on répond" },
      indices: [
        "Il écoute, mais qui peut l'entendre ?",
        "Une adresse veut dire « moi seul ». Une autre, « d'où que cela vienne ».",
        "Et le port doit être celui de droite, dans <code>ports</code>."
      ],
      reussite: "On répond ! Une boîte a deux côtés, comme une porte. Il écoutait bien. Mais du mauvais.",
      trouve: "Dans un conteneur : <code>0.0.0.0</code>. Sinon, on n'entend que le dedans."
    },
    {
      type: "ecrire",
      recit: "Tu corriges une faute dans une page, et tu reconstruis la boîte. Docker est paresseux, et il a bien raison : tant que rien n'a bougé, il reprend la couche d'hier.",
      demande: "Combien de ces lignes refait-il pour de bon ? En chiffres.",
      montre: ["FROM python:3.14-slim", "WORKDIR /app", "COPY requirements.txt .", "RUN pip install -r requirements.txt", "COPY . ."],
      reponses: ["1"],
      faux: [
        { t: "5", non: "Il les relit toutes. Il n'en refait pas une dont rien n'a changé." },
        { t: "2", non: "<code>pip install</code> ? La liste des ingrédients est la même qu'hier. Il garde les siens." },
        { t: "3", non: "<code>requirements.txt</code> est copié à part, exprès. Tu n'y as pas touché." },
        { t: "0", non: "Ta correction doit bien entrer quelque part." }
      ],
      preuve: { lang: "dockerfile", options: { seul: true }, dans: ["# requirements.txt", "packaging==26.0", "# page.html", "Une faulte", "# Dockerfile", "@", "# terminal", "docker build -q . > /dev/null 2>&1; echo \"Une faute\" > page.html", "docker build --progress=plain . 2>&1 | python3 -c '", "import re, sys", "texte = sys.stdin.read(); pas = dict(re.findall(r\"^(#\\d+) \\[(\\d)/5\\]\", texte, re.M)); garde = set(re.findall(r\"^(#\\d+) CACHED\", texte, re.M))", "print(len([p for p, n in pas.items() if n != \"1\" and p not in garde]))'"], sortie: "1" },
      indices: [
        "Tu as changé une page. Laquelle de ces lignes la fait entrer ?",
        "Avant elle, tout est comme hier.",
        "Après elle, il n'y a plus rien."
      ],
      reussite: "La dernière. Si tu avais tout copié d'abord, il réinstallerait tout, à chaque virgule. L'ordre des lignes, c'est du temps gagné.",
      trouve: "Du plus stable au plus changeant : la liste d'abord, le code à la fin."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Reste à trouver la base. Elle est dans l'autre boîte, et son nom est <code>bdd</code>. Si personne ne donne d'adresse, on ira là. Or, dans <code>.env.docker</code>, quelqu'un a écrit <code>DB_HOST=</code>. Et puis plus rien.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# .env.docker contient : DB_HOST=", "hote = os.environ.get(\"DB_HOST\", \"bdd\")", "print(\"hôte : [\" + hote + \"]\")"],
      reponses: ["hôte : []"],
      faux: [
        { t: "hôte : [bdd]", non: "<code>bdd</code>, c'est pour une variable <em>absente</em>. Celle-ci est là. Elle ne dit rien, mais elle est là." },
        { t: "hôte : [None]", non: "<code>None</code>, c'est quand il n'y a pas de variable, et pas de remplaçante non plus." }
      ],
      preuve: { lang: "python", dans: ["import os", "os.environ[\"DB_HOST\"] = \"\"", "@"] },
      indices: [
        "La variable existe-t-elle ? Regarde le commentaire.",
        "Le second mot de <code>get</code> ne sert que si elle n'existe pas.",
        "Entre les crochets, on lit ce qu'il y a après le signe égal."
      ],
      reussite: "Rien, entre deux crochets. « Il n'y a personne, dit Mme Chambranle. — Si, dis-tu. Il y a quelqu'un, et il ne dit rien. »",
      trouve: "Vide n'est pas absent."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les deux boîtes tournent. Tu voudrais que Django examine l'application. Mais il n'est plus sur ta machine : il n'y a plus rien, sur ta machine. Il est dans la boîte.",
      demande: "Dans le conteneur app, déjà ouvert, lance la commande check de manage.py.",
      reponses: ["docker compose exec app python manage.py check"],
      faux: [
        { t: "python manage.py check", non: "Sur ta machine ? Il n'y a pas de Django, sur ta machine. C'est tout l'intérêt." },
        { t: "docker compose run app python manage.py check", non: "Celui-là ouvre une boîte de plus, rien que pour cela. La tienne est déjà ouverte : entre dedans.", marche: true },
        { t: "docker exec app python manage.py check", non: "Docker tout seul ne connaît pas <code>app</code> : c'est Compose qui a donné ce nom." },
        { t: "docker compose exec python manage.py check", non: "Dans quelle boîte ? Compose cherche un service qui s'appellerait <code>python</code>." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM python:3.14-slim", "RUN pip install -q --no-cache-dir --root-user-action=ignore django==6.1.4 && django-admin startproject ville /app", "WORKDIR /app", "# compose.yaml", "services:", "  app:", "    build: .", "    command: python manage.py runserver 0.0.0.0:8000", "# terminal", "docker compose up -d --build > sortie 2>&1", "python() { echo \"ici, il n'y a pas de Python\"; }", "@"], sortie: "System check identified no issues (0 silenced)." },
      indices: [
        "Compose sait entrer dans une boîte qui tourne.",
        "On dit : entre dans telle boîte, et lance telle commande.",
        "Le verbe est <code>exec</code>. Ensuite, le nom de la boîte, puis la commande entière."
      ],
      reussite: "<em>No issues.</em> Rien à signaler. « Dedans, tout va bien, dis-tu. — C'est dehors que cela ne va pas », dit Mme Chambranle."
    }
  ],
  fin: "Le soir, on veille : quatre personnes, un chronomètre. M. Vasistas a collé un verre contre la vieille porte, et son oreille contre le verre. 22 h 14. Toc, toc, toc. Il tombe de sa chaise. « Qui est là ? » crie Tison, la bouche contre le bois. Rien.",
  acquis: "Tu sais mettre une application en boîte, et aller lui parler dedans.",
  suite: "« Il y a quelqu'un, dit M. Vasistas. — Où ? — Derrière. » On ouvre : le mur. En partant, il montre l'entrée neuve. Un petit écran, un chiffre : <em>En attente : 2</em>. « Qu'est-ce que c'est que ça ? — Un compteur de passages, dit Mme Chambranle. Il compte mal. »"
};
