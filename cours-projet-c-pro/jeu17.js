/* Leçon 17 — « Le client d'en bas », épisode 17 : le compilateur reste à l'atelier, la bibliothèque qui manque à l'arrivée, un secret dans l'image, un utilisateur sans droits.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Le strict nécessaire",
  decor: "bas-lest",
  decorFin: "bas-fanon",
  avant: "Il fait jour au fond de la mer. La lumière vient de là où l'on va, et La Cocotte est trop lourde.",
  debut: "1 700 brasses. On se déleste. Par le sas s'en vont l'enclume, le fer à repasser, la table qui pendait, onze casseroles. Et La Cocotte accélère. « Bizarre, dit Tison. Pour descendre, il vaut mieux être lourd, non ? » Personne ne répond. On jette aussi la malle de Maître Beaufixe. On va encore plus vite.",
  but: "N'emporter que ce qui sert à l'arrivée.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Ton image a deux étages. Dans le premier, l'atelier : le compilateur, le code, le désordre. Dans le second, on ne pose que le programme. <code>main.c</code> dit « bon voyage ». Tu lances l'image, puis tu y cherches gcc.",
      demande: "Qu'est-ce qui s'affiche, en deux lignes ?",
      montre: ["FROM debian:12 AS atelier", "RUN apt-get update && apt-get install -y gcc libc6-dev", "WORKDIR /src", "COPY main.c .", "RUN gcc main.c -o app", "", "FROM debian:12-slim", "COPY --from=atelier /src/app /usr/local/bin/app", "CMD app; command -v gcc || echo \"pas de gcc\""],
      reponses: ["bon voyage\npas de gcc"],
      faux: [
        { t: "bon voyage\n/usr/bin/gcc", non: "Il est dans le premier étage. Et du premier étage, on n'a rapporté qu'un fichier." },
        { t: "pas de gcc", non: "Le programme est bien là : on l'a copié, tout fabriqué. Il n'a plus besoin de personne." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# main.c", "#include <stdio.h>", "int main(void) { puts(\"bon voyage\"); return 0; }", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1", "docker run --rm $COMPOSE_PROJECT_NAME", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"] },
      indices: [
        "Il y a deux <code>FROM</code>. Seul le dernier part en voyage.",
        "Qu'a-t-on rapporté de l'atelier ? Une ligne le dit.",
        "Le programme, et rien d'autre."
      ],
      reussite: "L'atelier reste à terre. L'image est plus légère, et si un curieux s'y glisse, il n'y trouve aucun outil. « On aurait pu faire pareil avec les casseroles », dit Mme Embellie.",
      trouve: "Deux étages : on compile dans le premier, on n'emporte du premier que le programme."
    },
    {
      type: "toucher", code: true,
      recit: "On ajoute les empreintes salées. À l'atelier, tout compile. À l'arrivée : <code>libsodium.so.23: cannot open shared object file</code>. Le programme a fait le voyage. Pas la bibliothèque dont il se sert en marchant.",
      demande: "Que poser dans le second étage, et rien de plus ?",
      montre: ["FROM debian:12-slim", "@", "COPY --from=atelier /src/app /usr/local/bin/app", "CMD [\"app\"]"],
      choix: [
        { t: "RUN apt-get update && apt-get install -y gcc", non: "Le compilateur ? On ne fabrique plus rien, ici. Et la bibliothèque manque toujours." },
        { t: "RUN apt-get update && apt-get install -y libsodium-dev", non: "Cela marcherait, avec dans les valises tout ce qui sert à <em>compiler</em> avec elle. Le strict nécessaire, on a dit." },
        { t: "RUN apt-get update && apt-get install -y libsodium23", oui: true },
        { t: "COPY --from=atelier /usr/include /usr/include", non: "Ce sont les en-têtes. On les lit pour compiler, pas pour marcher." }
      ],
      preuve: { lang: "dockerfile", dans: ["# suite.txt", "@", "# main.c", "#include <sodium.h>", "#include <stdio.h>", "int main(void) { puts(sodium_init() < 0 ? \"?\" : \"bon voyage\"); return 0; }", "# terminal", "{ printf 'FROM debian:12 AS atelier\\nRUN apt-get update && apt-get install -y gcc libc6-dev libsodium-dev\\nWORKDIR /src\\nCOPY main.c .\\nRUN gcc main.c -o app -lsodium\\n'; cat suite.txt; } > Dockerfile", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1", "docker run --rm $COMPOSE_PROJECT_NAME 2> /dev/null || echo \"coulé\"", "docker run --rm $COMPOSE_PROJECT_NAME sh -c 'test -e /usr/include/sodium.h && echo \"avec les outils\" || echo \"léger\"'", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "bon voyage\nléger" },
      indices: [
        "Il lui manque un fichier dont le nom est dans le message.",
        "Il y a deux paquets : l'un pour compiler, l'autre pour tourner.",
        "Celui qui finit par <code>-dev</code> est pour l'atelier."
      ],
      reussite: "Bon voyage. Une bibliothèque a deux moitiés : celle qui aide à construire, et celle qui aide à marcher. On laisse la première à l'atelier, avec l'enclume.",
      trouve: "À l'arrivée, il faut la bibliothèque qui fait marcher, pas celle en <code>-dev</code> qui fait compiler."
    },
    {
      type: "toucher", code: true,
      recit: "Avant de fermer, Tourteau inspecte les bagages. Il soulève une ligne après l'autre, du bout de la pince. À la troisième, il lève la rouge, et il ne la baisse plus.",
      demande: "Quelle ligne emporte un secret chez tous ceux qui auront l'image ?",
      choix: [
        { t: "FROM debian:12-slim", non: "Une image toute petite. C'est même pour cela qu'on l'a choisie." },
        { t: "COPY --from=atelier /src/app /usr/local/bin/app", non: "Le programme, tout seul. C'est lui qui voyage." },
        { t: "COPY .env /etc/cocotte.env", oui: true },
        { t: "CMD [\"app\"]", non: "Ce qu'on lance en arrivant. Rien à cacher." }
      ],
      preuve: { lang: "dockerfile", corrige: "WORKDIR /", dans: ["# suite.txt", "@", "# .env", "DB_PASSWORD=courgette-ravie", "# terminal", "{ printf 'FROM alpine:3.22 AS atelier\\nRUN mkdir /src && echo ici > /src/app\\n'; cat suite.txt; } > Dockerfile", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1", "docker run --rm $COMPOSE_PROJECT_NAME sh -c 'cat /etc/cocotte.env 2> /dev/null || echo \"rien à lire\"'", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "rien à lire" },
      indices: [
        "Une image, cela se copie, et cela se fouille.",
        "Quel fichier devait rester à terre, depuis le premier jour ?",
        "Le nom commence par un point."
      ],
      reussite: "Un secret cuit dans une image y reste, même si on l'efface à la ligne d'après. On le donne au démarrage, par l'environnement. Tourteau baisse la pince. Il a eu une crampe.",
      trouve: "Pas de secret dans une image : on le donne au démarrage."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Par défaut, dans un conteneur, on est <code>root</code> : le maître à bord. Si quelqu'un prend le programme, il prend tout. On va donc engager un matelot, qui n'a le droit de presque rien.",
      demande: "En deux lignes : crée l'utilisateur système matelot, avec <code>useradd -r</code> ; puis passe-lui la main.",
      montre: ["FROM debian:12-slim", "COPY --from=atelier /src/app /usr/local/bin/app", "@", "CMD [\"app\"]"],
      reponses: ["RUN useradd -r matelot\nUSER matelot"],
      faux: [
        { t: "RUN useradd -r matelot", non: "Il est engagé. Mais c'est toujours <code>root</code> qui tient la barre." },
        { t: "USER matelot", non: "Personne ne s'appelle ainsi, à bord. Engage-le d'abord." },
        { t: "USER matelot\nRUN useradd -r matelot", non: "Il passe la main à quelqu'un qui n'existe pas encore." },
        { t: "RUN useradd -r matelot\nRUN USER matelot", non: "<code>USER</code> est une instruction du Dockerfile. Ce n'est pas une commande à lancer." }
      ],
      preuve: { lang: "dockerfile", dans: ["# suite.txt", "@", "# app.sh", "#!/bin/sh", "whoami", "# terminal", "{ printf 'FROM debian:12-slim AS atelier\\nCOPY app.sh /src/app\\nRUN chmod 755 /src/app\\n'; cat suite.txt; } > Dockerfile", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"pas d'image\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME 2> /dev/null || echo \"personne\"", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "matelot" },
      indices: [
        "Une commande lancée pendant la construction : <code>RUN</code>.",
        "Puis une instruction qui dit sous quel nom on continue.",
        "On engage d'abord. On passe la main ensuite."
      ],
      reussite: "À bord de l'image : un programme, une bibliothèque, un matelot. Rien d'autre. Vous, vous avez encore Gontran, le Grand-Pépin, et une chaussette. Le strict nécessaire."
    }
  ],
  fin: "Une ombre couvre tout le hublot. La baleine. Son œil remplit la vitre : brun, calme, un peu moqueur. Elle ouvre la gueule. Des bouteilles, des centaines, rangées comme dans une cave. Du bout de la langue, elle en pousse une vers le sas. Et, avec elle, une grande lame noire, souple, un peu ébréchée.",
  acquis: "Tu sais fabriquer une image légère, sans outils, sans secret, et sans maître à bord.",
  suite: "« Un fanon, dit le capitaine. Elle en perd, avec l'âge. » Mme Embellie le tourne, le plie, le pose contre le Grand-Pépin. Il est juste à la taille. « Autrefois, dit-elle tout bas, on les faisait avec ça. Vous vouliez savoir ce qu'il lui manquait ? Une baleine. »"
};
