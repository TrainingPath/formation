/* Leçon 17 — « Un mont et une merveille », épisode 17 : donner un nom à l'atelier, la bibliothèque restée derrière, ce que peut faire quelqu'un sans pouvoirs, le programme et rien autour.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Toi sort",
  decor: "mont-attente",
  decorFin: "mont-souris",
  avant: "Elle disait « toi » pour « moi ». Quelqu'un grandit, là-dessous, et n'a plus de place.",
  debut: "« Toi sort », dit la petite voix, mercredi, à la tombée de la nuit. Cette fois, on comprend. Personne ne se couche. Tout Plate-Couture est là, avec des lampes, des pelles, une échelle. M. Mont fait bouillir de l'eau. Beaucoup d'eau. « Pour quoi faire ? demande Tison. — On ne sait jamais », dit le géant.",
  but: "Ne livrer que l'essentiel : le programme, et rien autour.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "En attendant, tu prépares la boîte à livrer. La première est un atelier : compilateur, sources, copeaux. Neuf cent soixante-dix mégaoctets. Une seconde boîte viendra y prendre le programme, et rien d'autre. Il faut donc que l'atelier ait un nom.",
      demande: "Comment le nommer <em>build</em> ?",
      montre: ["FROM debian:stable @", "RUN apt-get update && apt-get install -y g++ cmake", "COPY . /src", "RUN cmake -S /src -B /build && cmake --build /build"],
      choix: [
        { t: "--name build", non: "C'est ainsi qu'on nomme un conteneur, au démarrage. La recette, elle, n'a pas ce mot-là." },
        { t: "AS build", oui: true },
        { t: "# build", non: "Un petit mot au crayon, au bout de la ligne. Docker croit que c'est la suite, et s'embrouille." },
        { t: "TO build", non: "« Vers <em>build</em>. » On ne va nulle part, on donne un nom." }
      ],
      preuve: { lang: "dockerfile", dans: ["# atelier.txt", "@", "# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "add_executable(caisse main.cpp)", "# main.cpp", "#include <iostream>", "int main() { std::cout << \"la caisse voyage léger\\n\"; }", "# terminal", "{ cat atelier.txt; printf 'FROM debian:stable-slim\\nCOPY --from=build /build/caisse /usr/local/bin/caisse\\nCMD [\"caisse\"]\\n'; } > Dockerfile", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"rien à emporter\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "la caisse voyage léger" },
      indices: [
        "On le dit sur la première ligne, juste après l'image de départ.",
        "« Debian stable, <em>en tant que</em> build. »",
        "Deux lettres, en anglais."
      ],
      reussite: "L'atelier a un nom. La seconde boîte n'aura qu'à l'appeler. Dehors, la montagne gronde, tout bas. Tout le monde lève sa lampe.",
      trouve: "<code>FROM … AS build</code> : un étage qui a un nom, et qu'on jette à la fin."
    },
    {
      type: "toucher", code: true,
      recit: "La petite boîte est prête. On la lance, et elle s'éteint : <em>libmysqlcppconn.so.7 : introuvable</em>. Pour parler à la base, le programme se sert d'une bibliothèque. Elle est restée dans l'atelier.",
      demande: "Qu'ajoute-t-on, et rien de plus ?",
      montre: ["FROM debian:stable-slim", "@", "# puis on y pose le programme, pris dans l'atelier"],
      choix: [
        { t: "RUN apt-get update && apt-get install -y g++ cmake", non: "L'atelier entier est revenu. Et la bibliothèque manque toujours." },
        { t: "RUN apt-get update && apt-get install -y libmysqlcppconn7t64", oui: true },
        { t: "RUN apt-get update && apt-get install -y libmysqlcppconn-dev", non: "Elle démarre… avec tous les outils pour fabriquer, dont plus personne n'a besoin." },
        { t: "COPY --from=build /src /src", non: "Les sources ? Elle ne sait pas les lire : il n'y a plus de compilateur." }
      ],
      preuve: { lang: "dockerfile", dans: ["# suite.txt", "@", "# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "add_executable(caisse main.cpp)", "target_link_libraries(caisse mysqlcppconn)", "# main.cpp", "#include <mysql_driver.h>", "#include <iostream>", "int main() { sql::mysql::get_mysql_driver_instance(); std::cout << \"elle parle à la base\\n\"; }", "# terminal", "{ printf 'FROM debian:stable AS build\\nRUN apt-get update && apt-get install -y g++ cmake libmysqlcppconn-dev\\nCOPY CMakeLists.txt main.cpp /src/\\nRUN cmake -S /src -B /build && cmake --build /build\\n'; cat suite.txt; printf 'COPY --from=build /build/caisse /usr/local/bin/caisse\\nCMD [\"caisse\"]\\n'; } > Dockerfile", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1", "docker run --rm $COMPOSE_PROJECT_NAME 2> /dev/null || echo \"elle s'éteint\"", "docker run --rm $COMPOSE_PROJECT_NAME sh -c 'test -e /usr/include/mysql_driver.h && echo \"avec les outils\" || echo \"sans les outils\"'", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "elle parle à la base\nsans les outils" },
      indices: [
        "Il lui faut de quoi <em>tourner</em>, pas de quoi <em>fabriquer</em>.",
        "Chez Debian, les paquets qui finissent par <code>-dev</code> servent à fabriquer.",
        "Le même nom que celui qui manque, avec son numéro, et sans <code>-dev</code>."
      ],
      reussite: "Elle parle. On n'a pris que la bibliothèque, dans sa petite boîte. Le nom exact dépend de la Debian : <code>apt-cache search</code> le souffle volontiers.",
      trouve: "Dans la seconde boîte : le programme, et les bibliothèques dont il a besoin pour tourner."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Si quelqu'un entre dans la boîte par effraction, il a les pouvoirs de celui qui l'habite. On y loge donc quelqu'un qui n'en a aucun. Un nommé <code>app</code>. On essaie de lui faire écrire dans le registre des comptes.",
      demande: "Qu'affiche cette boîte ? Deux lignes.",
      montre: ["FROM debian:stable-slim", "RUN useradd -m app", "USER app", "CMD whoami; echo \"à moi\" >> /etc/passwd && echo \"écrit\" || echo \"refusé\""],
      reponses: ["app\nrefusé"],
      faux: [
        { t: "root\nécrit", non: "C'est ce qui arrive quand on oublie la troisième ligne." },
        { t: "app\nécrit", non: "Ce registre n'est pas à lui. Il n'a pas de quoi le toucher." },
        { t: "root\nrefusé", non: "<code>root</code> a tous les pouvoirs. On ne lui refuse rien. Mais est-ce lui ?" }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1", "docker run --rm $COMPOSE_PROJECT_NAME 2> /dev/null", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"] },
      indices: [
        "La troisième ligne dit qui l'on est, à partir de là.",
        "<code>/etc/passwd</code> appartient à <code>root</code>.",
        "D'abord un nom, ensuite une réponse."
      ],
      reussite: "Refusé. Le voleur se retrouve dans la peau de quelqu'un qui n'a le droit de rien. Il s'excuse, et ressort par la fenêtre.",
      trouve: "<code>USER app</code> : la boîte tourne sans pouvoirs. Un intrus n'en aura pas non plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Onze heures et demie. « Ça bouge ! » crie Galette. C'était son chapeau. Tu finis la recette, à la lueur des lampes. Dans la petite boîte : le programme, quelqu'un sans pouvoirs, et l'ordre de démarrer.",
      demande: "En trois lignes : prends <code>/build/caisse</code> dans l'étage <code>build</code>, pose-le en <code>/usr/local/bin/caisse</code> ; deviens <code>app</code> ; démarre sur <code>caisse</code>.",
      montre: ["FROM debian:stable-slim", "RUN useradd -m app", "@"],
      reponses: ["COPY --from=build /build/caisse /usr/local/bin/caisse\nUSER app\nENTRYPOINT [\"caisse\"]", "COPY --from=build /build/caisse /usr/local/bin/\nUSER app\nENTRYPOINT [\"caisse\"]", "COPY --from=build /build/caisse /usr/local/bin/caisse\nUSER app\nCMD [\"caisse\"]", "COPY --from=build /build/caisse /usr/local/bin/caisse\nUSER app\nENTRYPOINT [\"/usr/local/bin/caisse\"]"],
      faux: [
        { t: "COPY /build/caisse /usr/local/bin/caisse\nUSER app\nENTRYPOINT [\"caisse\"]", non: "Il cherche chez toi, pas dans l'atelier. Dis-lui de quel étage cela vient." },
        { t: "COPY --from=build /build/caisse /usr/local/bin/caisse\nENTRYPOINT [\"caisse\"]", non: "Tout marche, et avec tous les pouvoirs. Il manque quelqu'un." },
        { t: "COPY --from=build . /usr/local/bin/\nUSER app\nENTRYPOINT [\"caisse\"]", non: "Tu emportes l'atelier entier, copeaux compris. On ne voulait qu'un fichier." }
      ],
      preuve: { lang: "dockerfile", dans: ["# suite.txt", "@", "# caisse.sh", "#!/bin/sh", "echo \"$(whoami) ouvre la caisse\"", "# terminal", "{ printf 'FROM debian:stable-slim AS build\\nCOPY caisse.sh /build/caisse\\nRUN chmod 755 /build/caisse\\n'; cat suite.txt; } > Dockerfile", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"pas de boîte\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME 2> /dev/null || echo \"rien ne démarre\"", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "app ouvre la caisse" },
      indices: [
        "<code>COPY</code>, avec une option qui dit de quel étage : <code>--from=</code> et son nom.",
        "Puis d'où, puis où.",
        "Le mot qui change de personne. Et celui du démarrage, avec ses crochets et ses guillemets."
      ],
      reussite: "Cent cinquante-neuf mégaoctets, au lieu de neuf cent soixante-dix. Six fois moins à porter. M. Mont approuve. Il est le seul, ici, à savoir ce que cela fait."
    }
  ],
  fin: "Minuit. La montagne gronde. Plus fort. Les lampes tremblent. Tout en bas, une fente s'ouvre, large comme une main. Plus personne ne bouge. Quelque chose remue, dans le noir. Et il sort… une souris. Avec une petite valise. Elle regarde la foule, les pelles, l'échelle. « Bonsoir », dit-elle.",
  acquis: "Tu sais livrer une petite boîte, sans atelier dedans, et sans pouvoirs.",
  suite: "On rit à en pleurer, parce qu'on a eu très peur. « Tout ça pour une souris ! » On va se coucher. Dans la rue vide, la souris pose sa valise. « C'est bien chauffé, là-dedans, dit-elle à Tison. Mais il y a quelqu'un qui prend <em>toute</em> la place. »"
};
