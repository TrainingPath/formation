/* Leçon 19 — « Dragons à louer », épisode 19 : répétition et production, curl -f, les gestes du serveur, /actuator/health.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Une signature",
  decor: "relais-repetition",
  decorFin: "relais-tresor",
  avant: "Mercredi, à midi, les vingt dragons du docteur partent en Grande Tournée. Quand ils marchent, ils font <em>ding</em>.",
  debut: "Lundi, répétition générale. Le défilé fait le tour du village, et il rentre. Mercredi, il ne rentrera pas. Ton application suit le même chemin : d'abord la répétition, un petit monde à part. Ensuite, la <em>vraie</em> maison, avec de vrais gens dedans. Maître Barème a sorti son plus beau stylo.",
  but: "Livrer, puis aller voir. Sinon, ce n'est pas livré.",
  etapes: [
    {
      type: "toucher",
      recit: "Le code fusionné part tout seul en répétition, dix fois par jour s'il le faut. Pour la vraie maison, on a écrit <code>environment: production</code>, et l'on a coché une case.",
      demande: "Qui ouvre la porte de la vraie maison ?",
      choix: [
        { t: "Le robot, dès que tout est vert", non: "C'est vrai pour la répétition. Pour la vraie maison, on veut en plus un regard." },
        { t: "Un humain, après avoir relu", oui: true },
        { t: "Personne : elle s'ouvre le mercredi", non: "Les portes qui s'ouvrent toutes seules, on a déjà donné." }
      ],
      indices: [
        "Une machine sait dire « c'est vert ». Elle ne sait pas dire « c'est une bonne idée ».",
        "L'approbation demande quelqu'un.",
        "Quelqu'un qui <em>lit</em>."
      ],
      reussite: "Un clic humain, après lecture. Maître Barème répète le geste, le stylo en l'air. <em>Après</em> lecture, il a compris. Enfin, il l'a noté.",
      trouve: "Répétition : automatique. Production : une étiquette, <em>et</em> un accord humain."
    },
    {
      type: "toucher", code: true,
      recit: "La nouvelle boîte est en place. « C'est parti ! » dit le robot, et il rentre chez lui. Or la base dort encore, et l'application répond <code>503</code>. <code>curl</code> est content quand même : il a reçu <em>une</em> réponse.",
      demande: "Quelle option le rend exigeant ?",
      montre: ["curl @ localhost:8080/actuator/health \\", "  && echo \"livré\" \\", "  || echo \"ROUGE\""],
      choix: [
        { t: "-s", non: "« En silence. » Il échoue toujours. Mais plus discrètement." },
        { t: "-v", non: "« Bavard. » Il te raconte tout le voyage, et il finit content." },
        { t: "-fs", oui: true }
      ],
      preuve: { lang: "bash", dans: ["cat > serveur.py <<'FIN'", "import http.server, sys", "code = int(sys.argv[1])", "class S(http.server.BaseHTTPRequestHandler):", "    def do_GET(self):", "        c, t = (code, '{\"status\":\"%s\"}' % (\"UP\" if code == 200 else \"DOWN\")) if self.path == \"/actuator/health\" else (200, \"bienvenue\") if self.path == \"/\" else (404, \"\")", "        self.send_response(c); self.end_headers(); self.wfile.write(t.encode())", "    def log_message(self, *a): pass", "s = http.server.HTTPServer((\"127.0.0.1\", 0), S); print(s.server_port, flush=True); s.serve_forever()", "FIN", "unset http_proxy https_proxy", "sante() { [ -z \"$SRV\" ] || kill $SRV; rm -f porte; python3 serveur.py $1 > porte & SRV=$!; until [ -s porte ]; do command sleep .05; done; PORTE=$(cat porte); }", "trap 'kill $SRV' EXIT", "curl() { command curl ${*/localhost:8080/localhost:$PORTE} 2>/dev/null; }", "sante 503", "@"], sortie: "ROUGE" },
      indices: [
        "Il doit <em>échouer</em> quand la réponse est mauvaise.",
        "« Échouer », en anglais, commence par un f.",
        "La seule des trois qui contient cette lettre."
      ],
      reussite: "ROUGE. Le robot revient, un peu gêné, son manteau sur le bras. La base se réveille, demande quel jour on est. Cette fois, on attend qu'elle réponde.",
      trouve: "<code>curl -f</code> : une mauvaise réponse est un échec."
    },
    {
      type: "ordonner",
      recit: "Sur le serveur, il n'y a presque rien : une recette, et un utilisateur qui ne sait que déployer. Ni code, ni Java. Le robot s'y connecte, et fait toujours les mêmes gestes.",
      demande: "Range-les.",
      morceaux: [
        "Noter la nouvelle version dans .env.version",
        "Tirer cette image du registre (pull)",
        "Relancer les conteneurs (up -d)",
        "Attendre un peu, puis demander la santé"
      ],
      intrus: [
        { t: "Recopier le code source sur le serveur", non: "Il n'en a aucun besoin. Tout est dans l'image." }
      ],
      indices: [
        "On ne peut pas tirer une image sans savoir laquelle.",
        "Et l'on ne relance rien tant qu'elle n'est pas arrivée.",
        "La dernière question : « ça va ? »"
      ],
      reussite: "Noter, tirer, relancer, demander. Quatre gestes, et pas une main humaine. Tison les a dansés. C'est une danse assez courte.",
      trouve: "Noter, tirer, relancer, vérifier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« On ne dit pas <em>livré</em>, dit Tison. On va <em>voir</em>. » Il apprend vite. La boîte neuve tourne. L'application écoute sur <code>localhost:8080</code>.",
      demande: "Demande-lui sa santé, et que la commande échoue si elle va mal.",
      montre: ["docker compose up -d", "sleep 15", "@"],
      reponses: ["curl -fs localhost:8080/actuator/health", "curl -f localhost:8080/actuator/health", "curl -sf localhost:8080/actuator/health", "curl -fs http://localhost:8080/actuator/health", "curl -f http://localhost:8080/actuator/health"],
      faux: [
        { t: "curl localhost:8080/actuator/health", non: "Elle répond <code>DOWN</code>, il l'affiche, et il s'en va, ravi. Rends-le exigeant." },
        { t: "curl -fs localhost:8080", non: "C'est la page d'accueil. Elle, elle sourit toujours." },
        { t: "curl -fs localhost:8080/health", non: "<code>404</code>. Souviens-toi de Grandiose, au réveil : il manque le nom du module." }
      ],
      preuve: { lang: "bash", dans: ["cat > serveur.py <<'FIN'", "import http.server, sys", "code = int(sys.argv[1])", "class S(http.server.BaseHTTPRequestHandler):", "    def do_GET(self):", "        c, t = (code, '{\"status\":\"%s\"}' % (\"UP\" if code == 200 else \"DOWN\")) if self.path == \"/actuator/health\" else (200, \"bienvenue\") if self.path == \"/\" else (404, \"\")", "        self.send_response(c); self.end_headers(); self.wfile.write(t.encode())", "    def log_message(self, *a): pass", "s = http.server.HTTPServer((\"127.0.0.1\", 0), S); print(s.server_port, flush=True); s.serve_forever()", "FIN", "unset http_proxy https_proxy", "sante() { [ -z \"$SRV\" ] || kill $SRV; rm -f porte; python3 serveur.py $1 > porte & SRV=$!; until [ -s porte ]; do command sleep .05; done; PORTE=$(cat porte); }", "trap 'kill $SRV' EXIT", "curl() { command curl ${*/localhost:8080/localhost:$PORTE} 2>/dev/null; }", "docker() { :; }; sleep() { :; }", "verifier() {", "@", "}", "for etat in 503 200; do sante $etat; verifier > /dev/null && echo \"$etat : livré\" || echo \"$etat : ROUGE\"; done"], sortie: "503 : ROUGE\n200 : livré" },
      indices: [
        "La commande, l'option exigeante, l'adresse complète.",
        "L'adresse de la santé, tu l'as déjà écrite, un matin, à six heures.",
        "<code>curl -f… localhost:8080/act…/hea…</code>"
      ],
      reussite: "<code>UP</code>. C'est livré, et cette fois, c'est vrai. Maître Barème range son stylo. Puis il le ressort : on lui tend une feuille."
    }
  ],
  fin: "« L'ordre de départ, pour mercredi. Une simple formalité, dit le docteur Pommade. Un homme de votre <em>précision</em> n'a pas besoin de relire. » Maître Barème rougit, jusqu'à la pointe du chapeau. Et il signe. Sans relire. Au portail, l'oie ouvre le bec. Puis elle le referme : les signatures ne sont pas sur sa liste.",
  acquis: "Tu sais livrer sans te connecter au serveur, et vérifier que c'est vraiment livré.",
  suite: "Minuit. Tison te tire jusqu'à la tour du Trésor. Porte fermée, sceaux intacts. Et à l'intérieur, plus un seul écu ! Rien n'est entré, rien n'est sorti. Sauf les gardiens, chaque matin, très droits, très lourds. <em>Ding</em>, fait quelqu'un, là-bas, dans l'écurie."
};
