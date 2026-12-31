/* Leçon 16 — « Dragon méchant », épisode 16 : un port ouvert pour rien, qui peut parler à qui, un conteneur où l'on n'installe rien, le moindre privilège.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Et s'il entre quand même ?",
  decor: "frousse-murs",
  decorFin: "frousse-passe",
  avant: "Dans l'album du roi Hubert, deux cases sont vides. Leurs noms sont déjà écrits : Haute-Frousse, Basse-Frousse.",
  debut: "Jeudi. Il reste cinq jours. On a fermé toutes les portes. « Et s'il entre quand même ? » demande Tison. Silence. Personne n'aime cette question. C'est la meilleure. La tour est faite de boîtes : le portillon, le guichet, le Registre. Des conteneurs. Si l'une cède, jusqu'où va-t-il ?",
  but: "Faire en sorte qu'une porte forcée ne donne que sur un placard.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu fais le tour de la tour, par dehors, avec une petite lampe, et tu frappes à tous les ports. Le 443 répond : c'est le portillon, tout va bien. Mais un autre répond aussi. Très aimablement.",
      demande: "Touche la ligne à enlever.",
      montre: ["services:", "  portillon:", "    image: portillon:3.0", "    ports: [\"443:443\"]", "  guichet:", "    image: guichet:3.0", "  registre:", "    image: mysql:8.4", "    ports: [\"3306:3306\"]"],
      choix: [
        { t: "    image: portillon:3.0", non: "Le portillon, avec sa version. Rien à redire." },
        { t: "    ports: [\"443:443\"]", non: "Il faut bien une entrée. Une seule, et c'est celle-là." },
        { t: "    image: guichet:3.0", non: "Le guichet n'a pas de porte sur la rue. On passe par le portillon. C'est parfait." },
        { t: "    ports: [\"3306:3306\"]", oui: true }
      ],
      preuve: { lang: "python", corrige: "    # rien sur la rue", dans: ["import re", "texte = \"\"\"", "@", "\"\"\"", "print(\"sur la rue :\", \", \".join(re.findall(r'ports: \\[\"(\\d+):', texte)))"], sortie: "sur la rue : 443" },
      indices: [
        "Un port publié, c'est une porte qui donne sur la rue.",
        "Qui a besoin de parler au Registre ? Le guichet. Il habite dedans.",
        "3306, c'est la porte de MySQL."
      ],
      reussite: "Le Registre, avec son zéro tout au fond, donnait directement sur la rue. « C'était pour regarder de chez moi, dit Fumiste. Une fois. » On mure. On ne force pas une porte qui n'existe pas.",
      trouve: "Un seul service publié, et c'est l'entrée. La base ne s'expose jamais."
    },
    {
      type: "toucher",
      recit: "Dedans, on met des murs. Un réseau pour le portillon et le guichet. Un autre pour le guichet et le Registre. Le portillon et le Registre n'ont plus aucun couloir en commun.",
      demande: "Quelqu'un vient de forcer le portillon. Qu'est-ce qu'il peut toucher, de là où il est ?",
      choix: [
        { t: "Le Registre, et tout ce qu'il contient", non: "Il n'y a pas de couloir. Il peut crier son nom, personne n'entend." },
        { t: "Le guichet, et rien au-delà", oui: true },
        { t: "Toute la tour : il est dedans", non: "C'était vrai hier, quand il n'y avait qu'un seul grand couloir." },
        { t: "Rien du tout", non: "Il partage un réseau avec M. Soit. Il peut lui parler. Encore heureux que M. Soit ait appris." }
      ],
      preuve: { lang: "atelier", dans: ["# reponses.md", "@", "# compose.yaml", "services:", "  portillon: { image: busybox, command: sleep 60, networks: [entree] }", "  guichet: { image: busybox, command: sleep 60, networks: [entree, fond] }", "  registre: { image: busybox, command: sleep 60, networks: [fond] }", "networks: { entree: {}, fond: {} }", "# terminal", "docker compose up -d --quiet-pull > /dev/null 2>&1", "for x in guichet registre; do docker compose exec -T portillon ping -c 1 -W 2 $x > /dev/null 2>&1 && echo \"le portillon touche : $x\" || echo \"le portillon ne trouve pas : $x\"; done"], sortie: "le portillon touche : guichet\nle portillon ne trouve pas : registre" },
      indices: [
        "Suis les couloirs. Avec qui le portillon en partage-t-il un ?",
        "Un seul voisin direct.",
        "Le Registre est derrière ce voisin, dans un autre couloir."
      ],
      reussite: "Un placard, et M. Soit, qui n'obéit plus aux papiers bizarres. Tison mesure le couloir avec ses pattes. « Il n'ira pas loin. — Non. Et c'est tout ce qu'on lui demande. »",
      trouve: "Segmenter : chacun ne voit que son voisin direct. Une porte forcée n'ouvre pas la suivante."
    },
    {
      type: "ecrire",
      recit: "On enferme maintenant le guichet dans une boîte où l'on ne peut rien écrire, sauf dans <code>/tmp</code>, un petit bac qui se vide tout seul. Puis tu joues à l'intrus. Tu essaies d'y cacher une fausse clé.",
      demande: "Pour chaque essai, O s'il réussit, N sinon.",
      montre: ["docker run --rm --read-only --tmpfs /tmp busybox \\", "  touch /bin/fausse-cle", "docker run --rm --read-only --tmpfs /tmp busybox \\", "  touch /tmp/fausse-cle"],
      reponses: ["NO", "N O", "N, O"],
      faux: [
        { t: "OO", non: "<em>Read-only</em> : dans <code>/bin</code>, on lit, on ne pose rien." },
        { t: "NN", non: "Il reste un endroit où l'on peut écrire : le petit bac." },
        { t: "ON", non: "C'est l'inverse. Le bac est le seul endroit qui accepte quelque chose." }
      ],
      preuve: { lang: "atelier", dans: ["# terminal", "docker() { command docker \"$@\" 2> /dev/null && printf O || printf N; }", "@"], sortie: "NO" },
      indices: [
        "<code>--read-only</code> : tout le système de fichiers est en lecture seule.",
        "<code>--tmpfs</code> : sauf ce dossier-là, qui vit en mémoire.",
        "<code>/bin</code> d'abord, <code>/tmp</code> ensuite."
      ],
      reussite: "Dans le bac, elle tient. Et quand la boîte s'arrête, le bac se vide. La fausse clé n'aura vécu qu'une seconde. « C'est court », dit Tison, qui s'attache vite.",
      trouve: "<code>read_only</code>, et <code>/tmp</code> en <code>tmpfs</code> : un intrus ne peut rien installer qui dure."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à le graver dans la marche à suivre du guichet. En lecture seule. Sans aucune des <em>capacités</em> du noyau. Et avec l'interdiction d'en gagner une seule, une fois en route.",
      demande: "Écris les trois réglages, dans cet ordre : <code>read_only</code>, <code>cap_drop</code>, <code>security_opt</code>.",
      montre: ["services:", "  guichet:", "    image: guichet:3.0", "    tmpfs: [/tmp]", "    @"],
      reponses: ["read_only: true\ncap_drop: [ALL]\nsecurity_opt: [no-new-privileges:true]"],
      faux: [
        { t: "read_only: true\ncap_drop: [ALL]\nprivileged: true", non: "<code>privileged</code> rend d'un coup tout ce que tu viens d'enlever. Et un peu plus." },
        { t: "read_only: false\ncap_drop: [ALL]\nsecurity_opt: [no-new-privileges:true]", non: "Alors l'intrus posera sa clé où il veut." },
        { t: "read_only: true\ncap_add: [ALL]\nsecurity_opt: [no-new-privileges:true]", non: "<em>Add</em>, ajouter. Tu viens de tout lui donner." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# terminal", "docker tag busybox guichet:3.0", "docker compose config --format json | python3 -c '", "import json, sys", "g = json.load(sys.stdin)[\"services\"][\"guichet\"]", "print(\"lecture seule :\", g.get(\"read_only\"), \"| capacités retirées :\", g.get(\"cap_drop\"), \"| nouveaux droits interdits :\", \"no-new-privileges:true\" in g.get(\"security_opt\", []))'", "docker compose run --rm guichet sh -c 'grep CapEff /proc/self/status | tr -d \"\\t\"; touch /bin/x 2> /dev/null && echo \"la clé tient\" || echo \"la clé ne tient pas\"' 2> /dev/null"], sortie: "lecture seule : True | capacités retirées : ['ALL'] | nouveaux droits interdits : True\nCapEff:0000000000000000\nla clé ne tient pas" },
      indices: [
        "Le premier vaut <code>true</code>. Les deux autres sont des listes, entre crochets.",
        "On retire tout : <code>[ALL]</code>.",
        "Le dernier : <code>no-new-privileges:true</code>, entre crochets."
      ],
      reussite: "M. Soit s'installe dans sa nouvelle boîte. Il ne peut rien y accrocher, rien y cacher, rien y changer. « Soit », dit-il. Il s'y trouve très bien. Il n'a jamais rien eu à accrocher."
    }
  ],
  fin: "En partant, tu ramasses un badge, tombé dans l'escalier. Il ouvre tout. Le guichet, le vestiaire, les archives, le journal du guet. Tout. C'est celui du général Estoc. « Pourquoi peut-il aller partout ? — Mais parce qu'il est <em>général</em> », dit la régente. Tu notes d'y penser demain.",
  acquis: "Tu sais limiter les dégâts : peu de portes, des murs dedans, et presque aucun droit.",
  suite: "La ramoneuse est sortie de la cheminée, toute noire. Elle avait très bien écouté. « Une porte forcée ne donne que sur un placard », répète-t-elle. On voit seulement ses yeux, et ses dents : elle sourit. En bas, dans la cour, le général cherche son badge. Tu le lui rends."
};
