/* Leçon 2 — « Le client d'en bas », épisode 2 : le nom du service, un conteneur neuf n'a pas de mémoire, le volume, reconstruire l'image.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Plic",
  decor: "bas-chaudiere",
  decorFin: "bas-goutte",
  avant: "Au fond de la mer, quelqu'un veut louer un parapluie. On le lui apporte, dans une cocotte en cuivre.",
  debut: "Deux cents brasses. La Cocotte a deux compartiments, et une cloison étanche au milieu. À l'avant, ton programme. À l'arrière, dans la cale, la base : le registre de la boutique. Et entre les deux, en ciré jaune, Tison. La chaudière, c'est lui. « Si je me mouille, dit-il, on s'arrête. »",
  but: "Faire parler deux compartiments, et ne rien perdre en route.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un tuyau relie les deux compartiments. On souffle dedans, on dit à qui l'on veut parler, et l'autre répond. Dans <code>compose.yaml</code>, le service de la base s'appelle <code>cale</code>. Le tien, <code>avant</code>.",
      demande: "À quelle adresse ton programme trouve-t-il la base ?",
      montre: ["services:", "  avant:", "    build: .", "    environment:", "      DB_HOST: @"],
      choix: [
        { t: "localhost", non: "« Chez moi », c'est son propre compartiment. Il parlerait tout seul." },
        { t: "cale", oui: true },
        { t: "avant", non: "C'est lui. Il s'appelle, et il ne répond pas." },
        { t: "mysql:8.4", non: "C'est le modèle de la boîte. Pas le nom qu'on lui a donné." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "  cale:", "    image: alpine:3.22", "    command: nc -lk -p 3306 -e echo \"ici la cale, j'écoute\"", "# Dockerfile", "FROM alpine:3.22", "CMD [\"sh\", \"-c\", \"sleep 1; nc -w 2 $DB_HOST 3306\"]", "# terminal", "docker compose up -d cale > /dev/null 2>&1", "docker compose build avant > /dev/null 2>&1", "docker compose run --rm avant 2> /dev/null"], sortie: "ici la cale, j'écoute" },
      indices: [
        "Chaque service a son propre « chez moi ».",
        "Compose met tout le monde sur le même réseau, et donne à chacun une adresse.",
        "Cette adresse, c'est le nom écrit dans <code>services</code>."
      ],
      reussite: "« CALE À L'ÉCOUTE », répond une voix de tôle, tout au bout du tuyau. Le capitaine sursaute, et le note.",
      trouve: "D'un conteneur à l'autre, on s'appelle par le nom du service."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la cale, à chaque réveil, la base note la visite dans son registre, puis compte les lignes. Tu la réveilles une fois. Tu la réveilles encore. Et chaque fois, Compose sort une boîte toute neuve.",
      demande: "Qu'est-ce qui s'affiche, en deux lignes ?",
      montre: ["# compose.yaml", "services:", "  cale:", "    image: alpine:3.22", "    command: sh -c \"echo visite >> /registre; wc -l < /registre\"", "# terminal", "docker compose run --rm cale", "docker compose run --rm cale"],
      reponses: ["1\n1"],
      faux: [
        { t: "1\n2", non: "Il faudrait que la seconde se souvienne de la première. Elle vient de naître." },
        { t: "2\n2", non: "Chacune compte ce qu'elle trouve chez elle. Il n'y a qu'une ligne : la sienne." }
      ],
      preuve: { lang: "atelier" },
      indices: [
        "La première écrit une ligne, et la compte.",
        "Puis on la jette, avec tout ce qu'il y avait dedans : c'est ce que veut dire <code>--rm</code>.",
        "La seconde ouvre un registre vide."
      ],
      reussite: "Un conteneur n'a pas de souvenirs. On le jette, et le registre part avec. « 14 h 12, écrit le capitaine. La cale ne nous reconnaît pas. »",
      trouve: "Ce qu'on écrit dans un conteneur disparaît avec lui."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut un tiroir qui ne soit pas dans la boîte : on le branche au réveil, et il reste quand elle s'en va. Compose appelle cela un volume. Le nôtre est déclaré tout en bas : <code>registre</code>.",
      demande: "Comment le brancher sur le dossier <code>/cale</code> ?",
      montre: ["services:", "  cale:", "    image: alpine:3.22", "    command: sh -c \"echo visite >> /cale/livre; wc -l < /cale/livre\"", "    volumes:", "      - @", "volumes:", "  registre:"],
      choix: [
        { t: "/cale:registre", non: "À l'envers. D'abord le tiroir, ensuite l'endroit où on le glisse." },
        { t: "registre", non: "Quel tiroir, oui. Mais où le brancher ?" },
        { t: "registre:/cale", oui: true },
        { t: "registre:/registre", non: "Il est bien branché. Pas là où l'on écrit." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# terminal", "docker compose run --rm cale 2> /dev/null || echo \"pas de registre\"", "docker compose run --rm cale 2> /dev/null || echo \"pas de registre\""], sortie: "1\n2" },
      indices: [
        "Deux morceaux, et deux points au milieu.",
        "Ce qui est dehors s'écrit à gauche.",
        "Ce qui est dedans, à droite : le dossier où la commande écrit."
      ],
      reussite: "Une ligne, puis deux. La boîte change, le tiroir reste. « La cale se souvient de nous », note le capitaine. Il a l'air touché.",
      trouve: "Un volume, <code>dehors:dedans</code>, survit aux conteneurs."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'écran dit : <em>0 brasse</em>. Tu corriges <code>main.c</code>. Tu relances avec <code>docker compose up</code>. <em>0 brasse.</em> Compose a ressorti l'image d'hier. Personne ne lui a dit d'en refaire une.",
      demande: "Écris la commande qui reconstruit l'image, puis démarre tout.",
      reponses: ["docker compose up --build", "docker compose up --build -d", "docker compose up -d --build", "docker compose build && docker compose up", "docker compose build && docker compose up -d"],
      faux: [
        { t: "docker compose up", non: "C'est ce que tu viens de faire. Il prend l'image qu'il a déjà." },
        { t: "docker compose build", non: "L'image est neuve. Mais c'est toujours l'ancienne boîte qui tourne." },
        { t: "docker compose down", non: "Tout s'arrête. Et demain, il ressortira la même." }
      ],
      preuve: { lang: "atelier", dans: ["# compose.yaml", "services:", "  avant:", "    build: .", "# Dockerfile", "FROM alpine:3.22", "COPY ecran.txt .", "CMD [\"cat\", \"ecran.txt\"]", "# ecran.txt", "0 brasse", "# terminal", "docker compose up > /dev/null 2>&1", "echo \"200 brasses\" > ecran.txt", "{ @; } > /dev/null 2>&1", "sleep 1", "docker compose logs --no-log-prefix avant 2> /dev/null | tail -1"], sortie: "200 brasses" },
      indices: [
        "La commande est presque celle que tu connais.",
        "Il lui manque une option, avec deux tirets.",
        "« Construire », en anglais."
      ],
      reussite: "<em>200 brasses.</em> « 200 brasses », écrit le capitaine Tirandeau. Il se penche sur l'écran, puis sur la corde. « 20 h 06. Tout le monde est d'accord. »"
    }
  ],
  fin: "20 h 12. <em>Plic.</em> Une goutte. En plein sur la capuche de Tison. Il ne bouge plus d'une écaille. « C'était quoi, ça ? » Tout le monde lève la tête. Le cuivre est sec. Les rivets sont secs. « C'est la pression », dit Maître Beaufixe. Tison se pousse d'un pas, tout doucement. On attend. Rien.",
  acquis: "Tu sais relier deux conteneurs, garder ce qu'ils écrivent, et reconstruire une image.",
  suite: "Tu poses un doigt sur la capuche. C'est de l'eau. Une goutte, ce n'est rien. Mais au-dessus de la goutte, il y a la coque ; et au-dessus de la coque, il y a toute la mer. « Et si elle revient demain ? » demande Tison."
};
