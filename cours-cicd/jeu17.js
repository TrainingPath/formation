/* Leçon 17 — « On livre demain », épisode 17 : une clé que tout le monde peut lire, des apostrophes qui figent, curl -f, vérifier après avoir livré.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Attention au coin !",
  decor: "demain-trappe",
  decorFin: "demain-mains",
  avant: "La chaîne vérifie, emballe et range toute seule. Rosée n'a rien, le dimanche. C'est son jour préféré.",
  debut: "Jeudi, minuit moins vingt. D'habitude, à cette heure-ci, tout le monde est à la Trappe. On tire, on pousse, on crie « attention au coin ! ». Ce soir, la chaîne va essayer de le faire seule. Elle a une clé, un chemin, et une liste de gestes. Ce sont ceux de nos mains, dans l'ordre.",
  but: "Faire livrer demain par la chaîne, et ne la croire qu'une fois qu'on a vérifié.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La clé sort du coffre. On la pose dans un fichier, <code>cle</code>. La Trappe la regarde, et refuse d'y toucher : <em>Permissions are too open.</em> Tout le monde, sur la machine, pourrait la lire. Elle est très pudique.",
      demande: "Que faire, avant de s'en servir ?",
      montre: ["@", "ssh-keygen -y -f cle > cle.pub && echo \"la clé tourne\""],
      choix: [
        { t: "chmod 777 cle", non: "Maintenant, tout le monde peut la lire, la changer, et la manger. Elle n'a jamais été aussi gênée." },
        { t: "chmod 600 cle", oui: true },
        { t: "mv cle cle.txt", non: "Elle a changé de nom. Tout le monde la voit encore. Et l'on ne la trouve plus." }
      ],
      preuve: { lang: "bash", dans: ["ssh-keygen -q -t ed25519 -N \"\" -f cle -C aube; rm cle.pub; chmod 644 cle", "{", "@", "} 2> /dev/null || echo \"la Trappe refuse\""], sortie: "la clé tourne" },
      indices: [
        "Il faut que son propriétaire soit seul à pouvoir la lire.",
        "Trois chiffres : lui, son groupe, les autres.",
        "Lire et écrire pour lui, rien pour les autres."
      ],
      reussite: "La Trappe accepte la clé, du bout des doigts. On entend la serrure. Et derrière, très loin, le monde qui respire.",
      trouve: "Une clé privée ne se laisse lire que par son propriétaire : <code>chmod 600</code>. Sinon, <code>ssh</code> la refuse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "De l'autre côté, il y a un petit fichier, qui dit quelle version dérouler. La chaîne connaît la version. Elle envoie l'ordre par le tuyau, bien serré entre deux apostrophes.",
      demande: "Que contient le fichier, là-bas ?",
      montre: ["VERSION=1.7.0", "", "ssh monde 'echo \"VERSION=$VERSION\" > .env.version'", "ssh monde 'cat .env.version'"],
      reponses: ["VERSION="],
      faux: [
        { t: "VERSION=1.7.0", non: "Les apostrophes ont tout figé : c'est <code>$VERSION</code> qui a voyagé. Et là-bas, personne ne la connaît." },
        { t: "VERSION=$VERSION", non: "De l'autre côté, on a bien cherché ce que valait <code>VERSION</code>. Et l'on n'a rien trouvé." }
      ],
      preuve: { lang: "bash", dans: ["mkdir monde; ssh() { (cd \"$1\"; env -i PATH=\"$PATH\" bash -c \"$2\"); }", "@"] },
      indices: [
        "Entre apostrophes, le dollar n'est qu'un dollar. L'ordre part tel quel.",
        "Qui va remplacer <code>$VERSION</code>, alors ? Le monde. Et que vaut-elle, là-bas ?",
        "Là-bas, personne ne l'a jamais écrite."
      ],
      reussite: "Le monde a reçu l'ordre de dérouler rien du tout. On l'arrête de justesse. Des guillemets, donc : la chaîne remplace, <em>puis</em> elle envoie.",
      trouve: "Entre guillemets, la valeur part. Entre apostrophes, c'est le nom qui part, et l'autre côté l'ignore."
    },
    {
      type: "ecrire",
      recit: "Demain est déroulé. Va-t-il bien ? On le lui demande, à l'adresse <code>/sante/</code>. Il répond <code>503</code> : « Non. » Deux façons de poser la question.",
      demande: "Pour chacune, V si l'étape est verte, R si elle est rouge.",
      montre: ["# le monde répond : 503", "curl -s http://monde.example/sante/", "curl -fs http://monde.example/sante/"],
      reponses: ["VR"],
      faux: [
        { t: "RR", non: "La première est très polie. On lui a répondu : elle est contente. Elle n'a pas écouté la réponse." },
        { t: "VV", non: "La seconde a une lettre de plus, et cette lettre change tout." },
        { t: "RV", non: "Tu y es presque. Dans l'autre sens." }
      ],
      preuve: { lang: "bash", dans: ["cat > monde.py <<'FIN'", "import http.server, socketserver, sys", "class Monde(http.server.BaseHTTPRequestHandler):", "    def do_GET(self):", "        self.send_response(503); self.end_headers(); self.wfile.write(b\"non\")", "    def log_message(self, *a): pass", "s = socketserver.TCPServer((\"127.0.0.1\", 0), Monde); print(s.server_address[1], flush=True); s.serve_forever()", "FIN", "python3 monde.py > port & monde=$!; until [ -s port ]; do sleep .05; done", "curl() { command curl --noproxy '*' $(echo \"$*\" | sed \"s#http://monde.example#http://127.0.0.1:$(cat port)#\") > /dev/null && printf V || printf R; }", "@", "kill $monde"], sortie: "VR" },
      indices: [
        "Une réponse, même mauvaise, reste une réponse.",
        "Que veut dire le petit <em>f</em> ? <em>Fail</em> : échouer.",
        "Sans lui, tout va toujours bien."
      ],
      reussite: "« Il a répondu ! dit Tison. — Il a répondu <em>non</em>. » Avec le petit <em>f</em>, la lampe devient rouge. On préfère savoir.",
      trouve: "<code>curl</code> se contente d'une réponse. <code>curl -f</code> échoue si ce n'est pas un succès."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière étape, celle qui dit si l'on a vraiment livré. Demain s'installe : on lui laisse dix secondes. Puis on demande sa santé à <code>http://monde.example/sante/</code>, sans bavardage, et rouge s'il va mal.",
      demande: "Écris les deux commandes.",
      montre: ["- name: Vérifier la santé", "  run: |", "    @"],
      reponses: ["sleep 10\ncurl -fs http://monde.example/sante/", "sleep 10\ncurl -sf http://monde.example/sante/", "sleep 10\ncurl -f -s http://monde.example/sante/", "sleep 10\ncurl -s -f http://monde.example/sante/"],
      faux: [
        { t: "curl -fs http://monde.example/sante/", non: "Il n'est même pas encore déplié. Laisse-lui le temps d'ouvrir les yeux." },
        { t: "sleep 10\ncurl -s http://monde.example/sante/", non: "Il dit « non », et la lampe est verte." },
        { t: "curl -fs http://monde.example/sante/\nsleep 10", non: "Tu lui demandes, et ensuite tu attends. L'inverse serait plus gentil." }
      ],
      preuve: { lang: "bash", dans: ["cat > monde.py <<'FIN'", "import http.server, socketserver, sys, time", "time.sleep(.7)", "class Monde(http.server.BaseHTTPRequestHandler):", "    def do_GET(self):", "        self.send_response(int(sys.argv[1])); self.end_headers(); self.wfile.write(b\"...\")", "    def log_message(self, *a): pass", "socketserver.TCPServer.allow_reuse_address = True", "s = socketserver.TCPServer((\"127.0.0.1\", int(sys.argv[2])), Monde); s.serve_forever()", "FIN", "cat > etape.yml <<'FIN'", "@", "FIN", "python3 -c 'import yaml; print(yaml.safe_load(open(\"etape.yml\"))[0][\"run\"])' > etape.sh", "port=$(python3 -c 'import socket; s = socket.socket(); s.bind((\"127.0.0.1\", 0)); print(s.getsockname()[1])')", "sed -i \"s#http://monde.example#http://127.0.0.1:$port#; s/sleep 10/sleep 1.5/; s/curl /curl --noproxy '*' /\" etape.sh", "for etat in \"200 il va bien\" \"503 il va mal\"; do python3 monde.py ${etat%% *} $port & m=$!; bash -e etape.sh > /dev/null && echo \"${etat#* } : vert\" || echo \"${etat#* } : rouge\"; kill $m; wait $m 2> /dev/null || true; done"], sortie: "il va bien : vert\nil va mal : rouge" },
      indices: [
        "D'abord attendre, ensuite demander.",
        "<code>sleep</code>, puis un nombre de secondes.",
        "<code>curl</code>, avec les deux petites lettres, puis l'adresse."
      ],
      reussite: "Minuit. La Trappe s'ouvre. Personne n'a rien touché. Demain glisse, tourne le coin sans rien accrocher, et se déroule. Dix secondes. « Je vais bien, merci », répond-il."
    }
  ],
  fin: "On est tous debout autour de la Trappe, les manches relevées. On a les mains vides. On ne sait pas où les mettre. Personne n'a crié « attention au coin ». Tison le dit quand même, tout bas, pour voir. « Bon, dit Mme Matin. Eh bien. Bonne nuit. »",
  acquis: "Tu sais faire livrer par la chaîne, et ne dire « c'est fait » qu'après avoir vérifié.",
  suite: "Le lendemain soir, il y a un mot sous la porte. Il a dû être glissé très tôt. L'écriture est un peu inquiète. « Cette nuit, je n'ai entendu personne. D'habitude, vous criez. J'ai cru que vous étiez partis. » Et en dessous, plus petit : « Il ne reste que quatre jours. »"
};
