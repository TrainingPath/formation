/* Leçon 14 — « L'adresse est à l'intérieur », épisode 14 : un dossier branché se voit aussitôt, il cache celui de l'image, ne lire que le vrai plan, écrire l'override.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Une ligne chacun",
  decor: "colis-craie",
  decorFin: "colis-devoir",
  avant: "Plume a rattrapé la charrette de la maire au vol, entre deux griffes. Cent cinquante personnes ont applaudi. « Ils ne savent pas », a-t-elle dit.",
  debut: "Lundi. Noisette dessine à la craie sur le mur de l'abri. D'habitude, on sait comment cela finit : on replie, on déplie, tout est blanc. Mais ce mur-là n'est pas tout à fait un mur. Tison l'a branché sur son cahier de voyage. Ce qu'on dessine d'un côté se voit de l'autre.",
  but: "Brancher un dossier à toi dans une caisse, et garder ces réglages-là pour toi.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le cahier, il y avait une fontaine. Tison a ouvert l'abri. Ensuite, Noisette a gommé la page, et elle a recommencé. Personne n'a touché à l'abri. Personne n'a refait le moule.",
      demande: "Que lit-on sur le mur ?",
      montre: ["echo \"une fontaine\" > cahier/dessin", "docker run -d --name abri -v ./cahier:/mur alpine sleep 600", "", "echo \"une balançoire\" > cahier/dessin", "docker exec abri cat /mur/dessin"],
      reponses: ["une balançoire"],
      faux: [
        { t: "une fontaine", non: "C'était vrai à l'ouverture. Mais ce mur n'est pas une copie du cahier : c'est le cahier." },
        { t: "une fontaine\nune balançoire", non: "Elle a gommé avant de recommencer. Un seul chevron, pas deux." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "mkdir cahier", "docker() { if [ $1 = run ]; then command docker \"$@\" > /dev/null; else command docker \"$@\"; fi; }", "@"] },
      indices: [
        "Le mur et le cahier sont un seul et même endroit, vu de deux côtés.",
        "Qu'y a-t-il dans le cahier, au moment où l'on regarde ?",
        "Un <code>></code> tout seul remplace la page."
      ],
      reussite: "Elle a dessiné dehors, et c'est apparu dedans. Tison fait le tour de l'abri deux fois, pour comprendre. Il se cogne.",
      trouve: "Un dossier à toi, branché dans la caisse : ce qui change d'un côté change de l'autre, aussitôt."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Mme Papillote avait déjà mis un dessin, sur ce mur, en fondant le moule : un soleil, pour faire joli. Tison branche le cahier exactement au même endroit.",
      demande: "Que trouve-t-on sur le mur ?",
      montre: ["# dans le moule : /mur/soleil", "# dans le cahier : cahier/clocher", "", "docker run --rm -v ./cahier:/mur abri:0.2 ls /mur"],
      reponses: ["clocher"],
      faux: [
        { t: "soleil", non: "Il est toujours dans le moule. Mais on a posé le cahier devant." },
        { t: "clocher\nsoleil", non: "Les deux ne se mélangent pas. Le cahier prend toute la place." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "mkdir cahier && echo \"un clocher\" > cahier/clocher", "printf 'FROM alpine\\nRUN mkdir /mur && echo soleil > /mur/soleil\\n' | docker build -q -t abri:0.2 - > /dev/null 2>&1", "@"] },
      indices: [
        "Brancher un dossier, c'est le poser devant ce qu'il y avait.",
        "Ce qui est derrière n'est pas effacé. On ne le voit plus, c'est tout.",
        "Un seul nom."
      ],
      reussite: "« Il manque quelque chose, tout en haut », dit Tison, la tête penchée. Noisette regarde son clocher. « Je sais », dit-elle.",
      trouve: "Le dossier branché cache ce que l'image avait au même endroit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison a tout écrit dans un second plan, à lui : <code>compose.override.yaml</code>. Compose le lit tout seul, par-dessus <code>compose.yaml</code>. Ici, c'est commode. Mais demain, sur la route, on ne veut plus du cahier. Seulement du vrai plan.",
      demande: "Ouvre tout, en arrière-plan, en ne lisant que <code>compose.yaml</code>.",
      reponses: ["docker compose -f compose.yaml up -d"],
      faux: [
        { t: "docker compose up -d", non: "Quand on ne lui dit rien, il lit les deux. C'est justement ce qu'on ne veut pas." },
        { t: "docker compose -f compose.override.yaml up -d", non: "Celui-là, c'est le plan de Tison. Tout seul, il ne tient pas debout." },
        { t: "docker compose up -d -f compose.yaml", non: "Dis-lui quel plan lire avant de lui dire quoi faire." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  abri:", "    image: alpine", "    command: echo \"le vrai plan\"", "# compose.override.yaml", "services:", "  abri:", "    command: echo \"le plan de Tison\"", "# terminal", "@ > /dev/null 2>&1", "sleep 1", "docker compose logs --no-log-prefix abri"], sortie: "le vrai plan" },
      indices: [
        "Il y a une option pour nommer le plan qu'on veut. Elle a une seule lettre.",
        "<code>-f</code>, comme <em>file</em>, et le nom du fichier.",
        "Elle se met juste après <code>docker compose</code>."
      ],
      reussite: "Le mur redevient un mur. « Et mes dessins ? dit Noisette. — Ils sont dans le cahier », dit Tison. Il le serre contre lui.",
      trouve: "Avec <code>-f compose.yaml</code>, Compose ne lit que ce plan-là. L'autre reste à la maison."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle a fini. Elle voudrait que l'abri le dise tout haut, à tout le monde. Dans le plan de Tison, il faut brancher <code>./cahier</code> sur <code>/mur</code>, et changer la commande : <code>cat /mur/dessin</code>.",
      demande: "Complète : le branchement, puis la commande.",
      montre: ["# compose.override.yaml", "services:", "  abri:", "    @"],
      reponses: ["volumes:\n  - ./cahier:/mur\ncommand: cat /mur/dessin", "command: cat /mur/dessin\nvolumes:\n  - ./cahier:/mur"],
      faux: [
        { t: "volumes:\n  - /mur:./cahier\ncommand: cat /mur/dessin", non: "À gauche, ce qui est à toi. À droite, sa place dans la caisse." },
        { t: "volumes: ./cahier:/mur\ncommand: cat /mur/dessin", non: "On peut en brancher plusieurs. C'est donc une liste, même quand il n'y en a qu'un." },
        { t: "volumes:\n  - cahier:/mur\ncommand: cat /mur/dessin", non: "Sans le point et la barre, <code>cahier</code> est un volume, pas ton dossier." }
      ],
      preuve: { lang: "compose", options: { seul: true }, dans: ["@", "# compose.yaml", "services:", "  abri:", "    image: alpine", "    command: echo \"mur blanc\"", "# terminal", "mkdir cahier && echo \"la place\" > cahier/dessin", "docker compose up > /dev/null 2>&1 || true", "docker compose logs --no-log-prefix abri 2>&1"], sortie: "la place" },
      indices: [
        "Deux mots du plan, l'un sous l'autre : <code>volumes:</code> et <code>command:</code>.",
        "Sous <code>volumes:</code>, un tiret, puis ton dossier, deux-points, le mur.",
        "Après <code>command:</code>, exactement ce que tu taperais."
      ],
      reussite: "« La place », lit l'abri, de sa grosse voix de caisse. C'était écrit sous le dessin, en tout petit. Cent cinquante personnes lèvent la tête en même temps."
    }
  ],
  fin: "« C'est quoi ? » demandes-tu. Noisette montre. « La fontaine. La balançoire. Le clocher. Et là, moi. » Elle écrit « moi » dessous, avec un petit rond sur le i. Tu sors la feuille déchirée. C'est la même écriture. « Ah, dit-elle. Mon devoir. »",
  acquis: "Tu sais brancher ton dossier dans une caisse, et garder ces réglages-là hors du vrai plan.",
  suite: "« Décris ton village, une ligne chacun, dit M. Cartable, tout bas. C'était la veille. Ils étaient vingt et un. Le lendemain, il ne restait que les copies. Je les ai portées à une magicienne. » Tout le monde regarde la caisse rouge. « C'est nous, dit Noisette. C'est nous, qu'on livre. »"
};
