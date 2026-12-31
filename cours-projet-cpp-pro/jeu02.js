/* Leçon 2 — « Un mont et une merveille », épisode 2 : se placer dans le bon dossier de l'image, une image qu'on n'a pas refaite, aller chercher ou fabriquer, l'application et sa base dans un même fichier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Et toi ?",
  decor: "mont-foule",
  decorFin: "mont-toi",
  avant: "Une montagne, livrée à domicile. Et un écho qui pose une question, la nuit, tout seul.",
  debut: "Au matin, tout Plate-Couture est au pied de la pente, en bonnet. « C'est l'écho, dit Mme Merveille. Il est compris dans le prix. — Un écho, ça répète, dit Galette, le boulanger. — C'est un modèle récent. » Toi, tu as deux boîtes à faire parler ensemble : ton programme, et sa base.",
  but: "Faire tourner ton programme et sa base, chacun dans sa boîte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La première boîte a sa recette. On part d'une Debian, on installe les outils, on copie le code dans <code>/src</code>, on compile. Et CMake ne trouve rien : il cherche sur le pas de la porte. Le code est dans <code>/src</code>.",
      demande: "Quelle ligne manque ?",
      montre: ["FROM debian:stable", "RUN apt-get update && apt-get install -y g++ cmake", "COPY . /src", "@", "RUN cmake -S . -B build && cmake --build build", "CMD [\"./build/caisse\"]"],
      choix: [
        { t: "RUN cd /src", non: "Il y va, et la ligne s'arrête là. La suivante repart de la porte, comme si de rien n'était." },
        { t: "COPY /src .", non: "Celle-ci cherche un dossier <code>/src</code> chez toi, pas dans la boîte. Il n'y en a pas." },
        { t: "WORKDIR /src", oui: true },
        { t: "ENTRYPOINT /src", non: "Ça, c'est pour le jour où la boîte démarre. On n'en est qu'à la fabriquer." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "add_executable(caisse main.cpp)", "# main.cpp", "#include <iostream>", "int main() { std::cout << \"la caisse est ouverte\\n\"; }", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"rien ne se compile\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "la caisse est ouverte" },
      indices: [
        "Il faut se placer dans le bon dossier, et y rester pour toutes les lignes d'après.",
        "Chaque <code>RUN</code> oublie où le précédent se trouvait.",
        "« Dossier de travail », en anglais, en un seul mot."
      ],
      reussite: "« La caisse est ouverte », dit la boîte. C'est sa toute première phrase. Tison trouve qu'elle a une belle voix.",
      trouve: "<code>WORKDIR</code> : à partir d'ici, tout se passe dans ce dossier."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Ta caisse salue : « Bonsoir. » Il est dix heures du matin. Tu corriges le mot, tu relances. Mais Compose garde sous la main l'image d'hier. Tant qu'on ne lui demande pas de la refaire, il prend celle-là.",
      demande: "Qu'affichent ces deux lancements ? Deux lignes.",
      montre: ["cat mot.txt                     # Bonsoir", "docker compose run --rm app", "", "echo \"Bonjour\" > mot.txt        # c'est corrigé", "docker compose run --rm app"],
      reponses: ["Bonsoir\nBonsoir"],
      faux: [
        { t: "Bonsoir\nBonjour", non: "Le mot a changé dans ton dossier. L'image, elle, est toujours celle de tout à l'heure." },
        { t: "Bonjour\nBonjour", non: "La première fois, le mot n'était pas encore corrigé." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  app:", "    build: .", "# Dockerfile", "FROM alpine:3.22", "COPY mot.txt .", "CMD [\"cat\", \"mot.txt\"]", "# mot.txt", "Bonsoir", "# terminal", "docker compose build app > /dev/null 2>&1", "{", "@", "} 2> /dev/null | tail -2"] },
      indices: [
        "La boîte ne lit pas ton dossier. Elle lit ce qu'on y a copié, le jour où on l'a faite.",
        "Entre les deux lancements, personne n'a refait l'image.",
        "Deux fois la même chose."
      ],
      reussite: "Bonsoir, dit-elle au facteur. Bonsoir, dit-elle au lait. Avec <code>--build</code>, elle se réveille enfin à la bonne heure.",
      trouve: "Le code a changé ? <code>docker compose up --build</code> : on refait l'image, puis on démarre."
    },
    {
      type: "toucher", code: true,
      recit: "La seconde boîte, c'est la base. Celle-là, tu ne la fabriques pas : elle existe, toute prête. Dans le fichier de Compose, un mot veut dire « va la chercher ». Un autre veut dire « fabrique-la, d'après ce dossier ».",
      demande: "Quel mot mettre devant <code>mysql:8.4</code> ?",
      montre: ["services:", "  db:", "    @ mysql:8.4"],
      choix: [
        { t: "build:", non: "« Fabrique-la, d'après le dossier <em>mysql:8.4</em>. » Il cherche. Il n'y a pas de dossier à ce nom." },
        { t: "from:", non: "C'est un mot du Dockerfile. Ici, on ne le connaît pas." },
        { t: "image:", oui: true },
        { t: "hostname:", non: "Tu lui donnes un drôle de nom. Mais tu ne dis pas d'où elle vient." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "    environment: { MYSQL_ROOT_PASSWORD: test }", "# terminal", "docker compose create db > /dev/null 2>&1 && docker compose ps -a --format '{{.Service}} : {{.Image}}' || echo \"pas de base\""], sortie: "db : mysql:8.4" },
      indices: [
        "Un moule tout prêt, avec son nom et son numéro.",
        "Comment appelle-t-on ce moule, chez Docker ?",
        "Un conteneur se crée à partir d'une…"
      ],
      reussite: "La base arrive, toute prête, avec son étiquette. « Moi aussi, j'aime bien quand c'est déjà fait », dit Galette. Il n'a jamais compris les gens qui cuisinent.",
      trouve: "<code>image:</code> va chercher une boîte toute prête. <code>build:</code> fabrique la nôtre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« C'est qui ? » redemande la montagne. Colline met ses mains en porte-voix. « C'est moi ! — …moi ! répète la montagne. — Moi ! » dit, après elle, la petite voix. Elle a l'air ravie. Toi, tu relies tes deux boîtes.",
      demande: "Les trois réglages de <code>app</code> : fabriquée depuis ce dossier ; démarrée après <code>db</code> ; secrets lus dans <code>.env</code>.",
      montre: ["services:", "  db:", "    image: mysql:8.4", "    env_file: .env", "  app:", "    @"],
      reponses: ["build: .\ndepends_on: [db]\nenv_file: .env", "build: .\ndepends_on:\n  - db\nenv_file: .env", "build: .\ndepends_on: [db]\nenv_file: [.env]"],
      faux: [
        { t: "image: .\ndepends_on: [db]\nenv_file: .env", non: "Va chercher l'image qui s'appelle « point ». Il ne la trouve pas. La nôtre, il faut la fabriquer." },
        { t: "build: .\ndepends_on: [app]\nenv_file: .env", non: "Elle attend d'avoir démarré pour démarrer. Elle peut attendre longtemps." },
        { t: "build: .\ndepends_on: [db]", non: "Et les secrets ? Elle ne saura pas parler à la base. Dis-lui où les lire." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# Dockerfile", "FROM alpine:3.22", "CMD echo \"mot de passe : ${#MYSQL_ROOT_PASSWORD} signes\"", "# .env", "MYSQL_ROOT_PASSWORD=edelweiss", "# terminal", "docker compose build app > /dev/null 2>&1", "docker compose run --rm app 2> /dev/null || echo \"rien ne démarre\"", "docker compose ps --services 2> /dev/null"], sortie: "mot de passe : 9 signes\ndb" },
      indices: [
        "Trois lignes, trois mots. Tu les as tous vus dans la leçon.",
        "Fabriquer depuis ce dossier : le mot, deux-points, et un point.",
        "« Dépend de », avec le nom de l'autre boîte entre crochets. Puis le fichier des réglages, comme pour <code>db</code>."
      ],
      reussite: "Les deux boîtes démarrent, l'une après l'autre, et se saluent. Un dépôt, une commande, et tout Plate-Couture pourrait avoir la même caisse. Personne n'en veut, mais on pourrait."
    }
  ],
  fin: "« Et toi ? » crie Colline. Un long silence. Le vent passe, un paquet de neige tombe d'un sapin. On dirait que quelqu'un réfléchit. Et puis, tout doucement : « Toi. » Tison ouvre son <em>Manuel du guide</em>, à la page des échos. Il n'y a rien sur ceux qui réfléchissent.",
  acquis: "Tu sais décrire deux boîtes dans un seul fichier, et les faire démarrer d'une seule commande.",
  suite: "« Il y a quelqu'un, là-haut, dit Mme Niveau. Quelqu'un de perdu. — C'est compris dans le prix ? demande Galette. — Non », dit Mme Merveille, et pour une fois, elle ne sourit pas. On montera demain, à l'aube. Tison devient très pâle. Il est guide de haute montagne. C'est sa première."
};
