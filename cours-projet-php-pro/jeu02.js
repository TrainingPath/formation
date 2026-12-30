/* Leçon 2 — « Qui a mangé l'âge du capitaine ? », épisode 2 : le port est au serveur web, un volume en lecture seule, chacun attend celui dont il a besoin, /health répond 503.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Qui a mangé l'âge du capitaine ?",
  titre: "Dites trente-trois",
  decor: "age-docteur",
  decorFin: "age-tortue",
  avant: "Les soixante-dix-neuf ans du capitaine ont disparu de leur boîte. Quelqu'un les a mangés. Tison a du sucre sur le museau.",
  debut: "Lundi. Le docteur Tilleul, des thermes, ausculte toute la maison. « Dites trente-trois. » Qui a pris soixante-dix-neuf ans dans la nuit aura au moins mal aux genoux. En attendant ton tour, tu montes la boutique : trois pièces, trois conteneurs.",
  but: "Que la boutique tienne debout, et qu'elle sache dire comment elle va.",
  etapes: [
    {
      type: "toucher",
      recit: "Nginx tient le comptoir, PHP la cuisine, MySQL la chambre froide. Le docteur veut entrer. Il frappe à la porte 8080 de ta machine, et il a froid aux mains.",
      demande: "Sous quel service écris-tu <code>ports: [\"8080:80\"]</code> ?",
      choix: [
        { t: "<code>app</code>", non: "La cuisine ne reçoit personne. Elle attend qu'on lui passe les commandes." },
        { t: "<code>web</code>", oui: true },
        { t: "<code>bdd</code>", non: "La chambre froide, grande ouverte sur la rue ? Tout fond avant midi, et chacun se sert." }
      ],
      indices: [
        "Un port, c'est une porte ouverte sur la rue. Une seule suffit.",
        "Qui a pour métier d'accueillir ?",
        "C'est le service de Nginx."
      ],
      reussite: "Il entre, s'essuie les pieds, et commence par Tison. « Dites trente-trois. — Trente-trois. — Vous avez la langue bleue. — C'est la tarte. »",
      trouve: "Seul le serveur web ouvre une porte sur ta machine. Les autres se parlent par leur nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le plan de la salle est un petit fichier, que tu prêtes au comptoir. Tison, qui s'ennuie, y dessine des moustaches. Un plan, ça se consulte. Ça ne se gribouille pas.",
      demande: "Ajoute les deux lettres de la lecture seule.",
      montre: ["services:", "  web:", "    image: nginx:alpine", "    volumes:", "      - ./salle.conf:/etc/nginx/conf.d/default.conf:@"],
      reponses: ["ro"],
      faux: [
        { t: "rw", non: "Lire <em>et</em> écrire. Les moustaches reviennent, avec un chapeau." },
        { t: "r", non: "Presque. Docker veut les deux lettres." },
        { t: "lecture", non: "C'est bien l'idée. Docker la dit en anglais, et en abrégé." }
      ],
      preuve: { lang: "compose", dans: ["# salle.conf", "server { listen 80; }", "# compose.yaml", "@", "# terminal", "docker compose up -d --quiet-pull > /dev/null 2>&1 || { echo \"le comptoir ne s'ouvre pas\"; exit 0; }", "docker compose exec -T web sh -c 'echo \"# moustaches\" >> /etc/nginx/conf.d/default.conf' 2> /dev/null || true", "grep -q moustaches salle.conf && echo \"le plan a des moustaches\" || echo \"le plan est intact\""], sortie: "le plan est intact" },
      indices: [
        "Deux mots anglais : lire, et seulement.",
        "<em>read only</em>. Garde les initiales.",
        "Deux petites lettres, collées après les deux points."
      ],
      reussite: "Tison appuie, appuie encore. Le crayon casse. Le docteur note : <em>vigoureux, aucun âge de trop</em>.",
      trouve: "Un volume qui finit par <code>:ro</code> : le conteneur lit, il n'écrit pas."
    },
    {
      type: "ordonner",
      recit: "On ouvre tout d'un coup, et la cuisine s'évanouit : la chambre froide était debout, mais pas encore froide. <em>Démarrée</em> n'est pas <em>prête</em>. Chacun attend donc celui dont il a besoin.",
      demande: "Range le réveil de la maison.",
      morceaux: ["La base démarre", "La base répond enfin au <code>ping</code>", "La cuisine, <code>app</code>, démarre", "Le comptoir, <code>web</code>, démarre"],
      indices: [
        "Le comptoir passe ses commandes à la cuisine. Sans elle, il ne sert à rien.",
        "La cuisine a besoin de la base, et d'une base qui répond.",
        "On commence donc au fond de la maison, et l'on finit sur la rue."
      ],
      reussite: "Dans cet ordre, personne ne s'évanouit. Le docteur passe à Frangipane. « Âge ? — Non. » Il écrit : <em>refuse de répondre, mais depuis longtemps</em>.",
      trouve: "<code>healthcheck</code> et <code>depends_on</code> : on attend que la base soit prête, pas seulement debout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et la maison ? » Le docteur colle son stéthoscope au mur. À l'adresse <code>/health</code>, elle essaie de parler à sa base. Quand la base ne répond pas, il faut l'avouer : deux mots, et un nombre.",
      demande: "Réponds en JSON : statut vaut ko. Avec le code qui dit « service indisponible ».",
      montre: ["Route::get('/health', function () {", "    try {", "        DB::select('select 1');", "        return response()->json(['statut' => 'ok']);", "    } catch (\\Throwable $e) {", "        @", "    }", "});"],
      reponses: ["return response()->json(['statut' => 'ko'], 503);"],
      faux: [
        { t: "return response()->json(['statut' => 'ko']);", non: "Elle dit « ko » avec un 200, qui veut dire « tout va bien ». Le docteur ne lit que le nombre. Il s'en va, ravi." },
        { t: "return response()->json(['statut' => 'ko'], 500);", non: "500, c'est une faute dans notre code. Ici, le code va bien : c'est la base qui manque." },
        { t: "return response()->json(['statut' => 'ok'], 503);", non: "« Je vais bien », dit-elle, en s'évanouissant." },
        { t: "abort(503);", non: "Le nombre est bon. Mais elle rend une page entière, et le docteur attend du JSON." }
      ],
      preuve: { lang: "laravel", dans: ["// routes/web.php", "@", "// console", "visiter('GET /health'); rename('database/database.sqlite', 'ailleurs'); visiter('GET /health');"], sortie: "{\"statut\":\"ok\"}\n503 {\"statut\":\"ko\"}" },
      indices: [
        "Regarde la ligne d'au-dessus : c'est presque la même.",
        "<code>json(…)</code> prend un deuxième argument : le code de la réponse.",
        "Les 500 et quelques disent « c'est ma faute ». Celui qu'il te faut finit par 3."
      ],
      reussite: "On débranche la chambre froide : 503. On la rebranche : ok. « Cette maison est en meilleure santé que moi », dit le docteur."
    }
  ],
  fin: "« Le dragon ? Une indigestion, et pas un jour de plus. Vous non plus. Elle non plus. » Il s'arrête devant la petite tortue, sous son châle. « Quel âge ? — Trois ans, dit Frangipane. — Elle fait un peu plus. » Il range son stéthoscope. « L'air du lac. »",
  acquis: "Tu sais monter une boutique en trois conteneurs, et lui apprendre à dire comment elle va.",
  suite: "Il faut donc chercher dehors. Le capitaine passe la tête. « Toujours rien ? Ne vous donnez pas de mal. » Derrière lui, un monsieur immense et tout maigre, une serviette autour du cou. Il regarde les gâteaux. Il n'a pas l'air d'avoir faim. Il a l'air d'avoir un métier."
};
