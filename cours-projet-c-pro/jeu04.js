/* Leçon 4 — « Le client d'en bas », épisode 4 : l'ordre des scripts, un schéma n'est lu qu'une fois, la première lettre, monter schema.sql en lecture seule.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  moteur: "mysql",
  titre: "Trente-sept lettres",
  decor: "bas-biscuits",
  decorFin: "bas-lecture",
  base: "CREATE TABLE lettre (id INT PRIMARY KEY, jour DATE NOT NULL, texte VARCHAR(100) NOT NULL);\nINSERT INTO lettre VALUES (1, '2026-03-17', 'La gouttière a lâché. Je voudrais louer un parapluie.'), (2, '2025-05-02', 'Je ne suis pas sorti depuis mardi. Je voudrais louer un parapluie.'), (3, '2027-11-21', 'Bonjour. Je voudrais louer un parapluie. Merci.'), (4, '2024-11-12', 'Bonjour. Depuis cette nuit, il me faudrait un parapluie.'), (5, '2025-11-12', 'Un an déjà. Quel temps !'), (6, '2026-08-30', 'Est-ce que ma lettre est bien arrivée ?');",
  avant: "Au parapluie, il manque une baleine. Et dehors, une baleine nous suit.",
  debut: "Quatre cents brasses. Le client d'en bas n'a pas écrit une lettre : il en a écrit trente-sept. Mme Embellie les gardait dans une boîte à biscuits. « Je croyais à une blague. » On va leur faire une vraie place, dans la base. Il restait douze biscuits. On les laisse dans la boîte.",
  but: "Donner un plan à la base, et le garder avec le code.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le plan des tables tient dans des fichiers. La base les lit seule, à sa naissance, dans l'ordre des noms : celui du terminal. Il y en a trois : le plan, les lettres, et les réponses qu'on n'a jamais envoyées.",
      demande: "Dans quel ordre ? Qu'est-ce qui s'affiche ?",
      montre: ["# 10-lettres.sql, 2-reponses.sql et 01-schema.sql, dans plans/", "ls plans"],
      reponses: ["01-schema.sql\n10-lettres.sql\n2-reponses.sql"],
      faux: [
        { t: "01-schema.sql\n2-reponses.sql\n10-lettres.sql", non: "Un, deux, dix : tu comptes. Lui, il compare signe par signe. Le premier signe de 10, c'est 1." },
        { t: "10-lettres.sql\n2-reponses.sql\n01-schema.sql", non: "C'est l'ordre où je te les ai donnés. Il s'en moque." }
      ],
      preuve: { lang: "bash", dans: ["mkdir plans; touch plans/10-lettres.sql plans/2-reponses.sql plans/01-schema.sql", "@"] },
      indices: [
        "Ce ne sont pas des nombres, pour lui. Ce sont des noms.",
        "Compare les premiers signes : 1, 2, 0.",
        "0 passe d'abord, puis 1, puis 2."
      ],
      reussite: "Dix passe avant deux. Voilà pourquoi l'on écrit 01, 02, 03, avec un zéro devant : le jour où il y en aura dix, l'ordre tiendra encore.",
      trouve: "Les scripts passent dans l'ordre des noms : 01-, 02-, avec le zéro."
    },
    {
      type: "ecrire",
      recit: "Le plan dit : un numéro, un texte. Tu ajoutes une troisième colonne, <code>jour</code>, dans <code>schema.sql</code>. Tu arrêtes la cale, tu la relances. Le volume, avec les lettres dedans, n'a pas bougé.",
      demande: "Combien de colonnes compte la table, maintenant ? En chiffres.",
      reponses: ["2"],
      faux: [
        { t: "3", non: "Il aurait fallu qu'elle relise le plan. Elle ne le lit qu'une fois : quand le volume est vide." },
        { t: "0", non: "Rien n'est perdu : le volume a tout gardé. Tel que c'était." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  cale:", "    image: mysql:8.4", "    environment: { MYSQL_ROOT_PASSWORD: cale, MYSQL_DATABASE: boutique }", "    volumes:", "      - registre:/var/lib/mysql", "      - ./schema.sql:/docker-entrypoint-initdb.d/01-schema.sql:ro", "    healthcheck:", "      test: [\"CMD\", \"mysql\", \"-h127.0.0.1\", \"-uroot\", \"-pcale\", \"boutique\", \"-e\", \"SELECT 1 FROM lettre LIMIT 1\"]", "      interval: 2s", "      retries: 60", "volumes:", "  registre:", "# schema.sql", "CREATE TABLE lettre (id INT, texte VARCHAR(500));", "# terminal", "docker compose up -d --wait > /dev/null 2>&1", "docker compose down > /dev/null 2>&1", "echo \"CREATE TABLE lettre (id INT, texte VARCHAR(500), jour DATE);\" > schema.sql", "docker compose up -d --wait > /dev/null 2>&1", "docker compose exec -T cale mysql -h127.0.0.1 -uroot -pcale -N -e \"SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'boutique'\" 2> /dev/null"], sortie: "2" },
      indices: [
        "Quand la base lit-elle le plan ?",
        "À sa naissance, sur un volume vide. Et le sien ?",
        "Il est plein. Elle garde donc la table comme elle était."
      ],
      reussite: "Un plan ne sert qu'à la naissance. Pour changer une base qui vit, on ajoute un script : <code>02-ajout-jour.sql</code>. On ne réécrit pas le passé : on écrit la suite.",
      trouve: "<code>schema.sql</code> n'est lu qu'une fois. Ensuite, chaque changement a son script à lui."
    },
    {
      type: "requete",
      recit: "Les lettres sont rangées comme elles étaient dans la boîte : n'importe comment. « Depuis quand nous écrit-il ? » demande Mme Embellie. Elle a honte, un peu.",
      demande: "Montre <code>jour</code> et <code>texte</code> de la toute première lettre.",
      tables: "lettre (id, jour, texte)",
      solution: "SELECT jour, texte FROM lettre ORDER BY jour LIMIT 1;",
      faux: [
        { t: "SELECT jour, texte FROM lettre ORDER BY id LIMIT 1;", non: "Le numéro 1, c'est celle qui était sur le dessus. Pas la plus vieille." },
        { t: "SELECT jour, texte FROM lettre ORDER BY jour DESC LIMIT 1;", non: "Tu tiens la dernière. Celle que nous lui portons." },
        { t: "SELECT jour, texte FROM lettre ORDER BY jour;", non: "Elle est tout en haut. Mais toutes les autres suivent." }
      ],
      indices: [
        "Range-les par date.",
        "La plus ancienne vient d'abord, sans rien demander de plus.",
        "Puis n'en garde qu'une : <code>LIMIT</code>."
      ],
      reussite: "Le 12 novembre 2024. Il y a trois ans. « Tiens, dit Maître Beaufixe. J'avais fini mon chef-d'œuvre la veille. » Il se gratte la barbe. « Quel beau mois de novembre. »",
      trouve: "La première lettre date du lendemain du beau temps."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On range enfin le plan à sa place : le dossier que la base lit en naissant, <code>/docker-entrypoint-initdb.d</code>. Et en lecture seule. On a vu ce que font les gens, avec une boîte ouverte.",
      demande: "Monte <code>./schema.sql</code> dans ce dossier, sous le nom <code>01-schema.sql</code>, en lecture seule.",
      montre: ["services:", "  cale:", "    image: mysql:8.4", "    volumes:", "      - registre:/var/lib/mysql", "      @", "volumes:", "  registre:"],
      reponses: ["- ./schema.sql:/docker-entrypoint-initdb.d/01-schema.sql:ro"],
      faux: [
        { t: "- ./schema.sql:/docker-entrypoint-initdb.d/01-schema.sql", non: "Il est à la bonne place. Mais la base peut écrire dessus. Il manque deux lettres, au bout." },
        { t: "- schema.sql:/docker-entrypoint-initdb.d/01-schema.sql:ro", non: "Sans <code>./</code> devant, Compose croit que c'est le nom d'un volume, et il ne le connaît pas." },
        { t: "- /docker-entrypoint-initdb.d/01-schema.sql:./schema.sql:ro", non: "À l'envers. D'abord ce qui est dehors, ensuite l'endroit où on le pose." },
        { t: "- ./schema.sql:/docker-entrypoint-initdb.d:ro", non: "Tu mets un fichier à la place d'un dossier. Il manque le nom qu'il portera." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# schema.sql", "CREATE TABLE lettre (id INT, texte VARCHAR(500));", "# lire.py", "import json, os, sys", "v = json.load(sys.stdin)[\"services\"][\"cale\"][\"volumes\"][1]", "print(v[\"type\"], os.path.basename(v[\"source\"]), \"->\", v[\"target\"], \"(lecture seule)\" if v.get(\"read_only\") else \"\")", "# terminal", "docker compose config --format json 2> /dev/null | python3 lire.py 2> /dev/null || echo \"Compose ne comprend pas\""], sortie: "bind schema.sql -> /docker-entrypoint-initdb.d/01-schema.sql (lecture seule)" },
      indices: [
        "Trois morceaux, séparés par deux points.",
        "Dehors, dedans, puis comment.",
        "« Read only », en deux lettres."
      ],
      reussite: "Le plan voyage avec le code. Qu'on refasse la cale ici, ailleurs, ou dans dix ans, ce sera la même, tiroir pour tiroir. Mme Embellie referme la boîte."
    }
  ],
  fin: "On les lit à voix haute, l'une après l'autre. <em>Je ne suis pas sorti depuis mardi. La gouttière a lâché. Quel temps !</em> Personne ne comprend. « Une gouttière, dit Tison. Au fond de la mer. — C'est une façon de parler », dit Maître Beaufixe. Toutes finissent pareil : <em>Je voudrais louer un parapluie. Merci.</em>",
  acquis: "Tu sais où vit le plan d'une base, quand elle le lit, et comment le faire évoluer.",
  suite: "20 h 12. <em>Plic.</em> Encore. Au même endroit. Tison ne dit rien : il a mis deux capuches. Mme Embellie rouvre la boîte, pour se remettre. Elle compte. « Il y avait douze biscuits. Il en reste six. » Tout le monde regarde tout le monde. « C'est la pression », dit Maître Beaufixe."
};
