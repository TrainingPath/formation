/* Leçon 15 — « L'adresse est à l'intérieur », épisode 15 : ce qui reste dans l'image finale, tout reprendre de l'étage, --target, le second étage.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Le gâteau, pas la cuisine",
  decor: "colis-falaise",
  decorFin: "colis-corde",
  avant: "La recette de la caisse rouge est un devoir d'école : « Décris ton village, une ligne chacun. » Il est là-dedans, tout entier. Et ils marchent derrière.",
  debut: "Mardi, la falaise de Tire-la-Langue. Cent mètres, tout droit. Il y a un monte-charge, gros comme un panier à salade. Son règlement tient en un mot : LÉGER. La caisse à pain pèse comme un âne. « C'est normal, dit M. Miche. Il y a le pain. Et il y a tout ce qu'il a fallu pour le faire. »",
  but: "Fabriquer dans un étage, et n'emporter que le résultat.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Alors on écrit la recette en deux étages. Au premier, on fait tout le bazar qu'on veut. Le second repart d'une base propre, et va chercher, dans le premier, ce dont il a besoin.",
      demande: "Que reste-t-il dans le panier ?",
      montre: ["# Dockerfile", "FROM alpine AS fournil", "RUN mkdir /moulin", "RUN echo \"du pain\" > /pain", "", "FROM alpine", "COPY --from=fournil /pain /pain", "", "# terminal", "docker build -t panier .", "docker run --rm panier ls / | grep -E \"moulin|pain\""],
      reponses: ["pain"],
      faux: [
        { t: "moulin\npain", non: "Le moulin est au premier étage. Personne n'est allé le chercher, et le premier étage, on le jette." },
        { t: "moulin", non: "C'est l'inverse : une seule chose a changé d'étage." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["docker() { if [ $1 = build ]; then command docker \"$@\" > /dev/null 2>&1; else command docker \"$@\"; fi; }", "@"] },
      indices: [
        "Combien de <code>FROM</code> ? Seul le dernier compte, à la fin.",
        "Qu'est-ce qui passe d'un étage à l'autre ?",
        "Une seule ligne <code>COPY</code>, une seule chose."
      ],
      reussite: "Un panier, un pain. La cuisine est restée en bas, avec la vaisselle. « On ne monte jamais la vaisselle », dit M. Miche, gravement.",
      trouve: "Seul le dernier étage devient l'image. <code>COPY --from</code> va y chercher ce qu'on garde."
    },
    {
      type: "toucher", code: true,
      recit: "Tison fait pareil, avec la soupe. Deux étages, <code>AS</code>, <code>COPY --from</code>, tout y est. Il pose la caisse sur le plateau. La corde fait <em>couic</em>. Elle est aussi lourde qu'avant.",
      demande: "Touche la ligne qui a tout remonté.",
      montre: ["# Dockerfile", "FROM alpine AS cuisine", "RUN mkdir /epluchures", "RUN echo \"du potage\" > /soupe", "FROM alpine AS bol", "COPY --from=cuisine / /", "CMD [\"cat\", \"/soupe\"]"],
      choix: [
        { t: "FROM alpine AS cuisine", non: "Un étage, avec un nom. C'est très bien." },
        { t: "RUN mkdir /epluchures", non: "En bas, on a le droit de salir. C'est même fait pour." },
        { t: "FROM alpine AS bol", non: "On repart d'une base propre. Elle l'était, à ce moment-là." },
        { t: "COPY --from=cuisine / /", oui: true },
        { t: "CMD [\"cat\", \"/soupe\"]", non: "Celle-là sert la soupe. Elle ne pèse rien." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, corrige: "COPY --from=cuisine /soupe /soupe", dans: ["@", "# terminal", "docker build -q -t soupe:2.0 . > /dev/null 2>&1", "docker run --rm soupe:2.0", "docker run --rm soupe:2.0 sh -c 'if [ -d /epluchures ]; then echo \"et les épluchures\"; else echo \"sans les épluchures\"; fi'"], sortie: "du potage\nsans les épluchures" },
      indices: [
        "Une seule de ces lignes parle aux deux étages.",
        "Que veut dire <code>/</code>, tout seul ?",
        "Il est allé chercher la soupe. Et la casserole. Et la cuisine."
      ],
      reussite: "« J'ai pris tout, dit Tison. Pour être sûr de ne rien oublier. » Il va remettre les épluchures où il les a trouvées.",
      trouve: "D'un étage à l'autre, on ne prend que ce qui sert. Tout prendre, c'est n'avoir rien allégé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le pain a un goût de cave. Il faudrait aller voir dans la cuisine. Mais d'ordinaire, on la jette. Sauf si l'on demande à Docker de s'arrêter à cet étage-là : <code>--target</code>.",
      demande: "Construis seulement l'étage <code>fournil</code>, sous le nom <code>essai</code>. Tout est ici.",
      montre: ["# Dockerfile", "FROM alpine AS fournil", "RUN mkdir /moulin", "RUN echo \"du pain\" > /pain", "", "FROM alpine", "COPY --from=fournil /pain /pain"],
      reponses: ["docker build --target fournil -t essai .", "docker build -t essai --target fournil ."],
      faux: [
        { t: "docker build -t essai .", non: "Il va jusqu'au bout, et il jette la cuisine en sortant." },
        { t: "docker build --target essai -t fournil .", non: "Tu as échangé l'étage et l'étiquette." },
        { t: "docker build --target fournil -t essai", non: "Il ne sait pas où sont les ingrédients. C'est un tout petit signe, à la fin." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine AS fournil", "RUN mkdir /moulin", "RUN echo \"du pain\" > /pain", "", "FROM alpine", "COPY --from=fournil /pain /pain", "# terminal", "@ > /dev/null 2>&1", "docker run --rm essai ls -d /moulin 2> /dev/null"], sortie: "/moulin" },
      indices: [
        "C'est la construction habituelle, avec une option de plus.",
        "<code>--target</code>, puis le nom de l'étage.",
        "Et n'oublie pas : <em>ici</em>, c'est un point."
      ],
      reussite: "On entre dans la cuisine. Dans le moulin, il y a une chaussette. Elle est à Tison. Personne ne veut savoir comment.",
      trouve: "<code>--target</code> s'arrête à un étage. C'est ainsi qu'on visite la cuisine."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière caisse est en Python. En haut, <code>pip</code> a préparé tous les paquets, bien rangés dans <code>/wheels</code>. Il reste à écrire le second étage : prendre <code>/wheels</code>, puis installer tout ce qu'il y a dedans, sans garder de cache.",
      demande: "Écris ces deux lignes.",
      montre: ["# Dockerfile", "FROM python:3.14-slim AS builder", "COPY requirements.txt .", "RUN pip wheel --no-cache-dir -r requirements.txt -w /wheels", "", "FROM python:3.14-slim", "@", "COPY soupe.py .", "CMD [\"python\", \"soupe.py\"]"],
      reponses: ["COPY --from=builder /wheels /wheels\nRUN pip install --no-cache-dir /wheels/*"],
      faux: [
        { t: "COPY /wheels /wheels\nRUN pip install --no-cache-dir /wheels/*", non: "Docker cherche dans ton dossier. Dis-lui dans quel étage regarder." },
        { t: "COPY --from=builder /wheels /wheels\nRUN pip install --no-cache-dir -r requirements.txt", non: "Ce papier-là est resté à l'autre étage. Les paquets sont prêts : il n'y a plus qu'à les ouvrir." },
        { t: "RUN pip install --no-cache-dir /wheels/*\nCOPY --from=builder /wheels /wheels", non: "Il ouvre les paquets avant de les avoir reçus." }
      ],
      preuve: { lang: "dockerfile", options: { seul: true }, dans: ["@", "# requirements.txt", "six==1.17.0", "# soupe.py", "import six", "print(\"la soupe est prête\")", "# terminal", "docker build -q -t soupe:3.0 . > /dev/null 2>&1", "docker run --rm soupe:3.0"], sortie: "la soupe est prête" },
      indices: [
        "La première ligne, tu l'as déjà vue : c'est celle du pain, avec d'autres noms.",
        "L'étage s'appelle <code>builder</code>. <code>/wheels</code> va dans <code>/wheels</code>.",
        "Pour installer tout un dossier : <code>/wheels/*</code>, sans oublier <code>--no-cache-dir</code>."
      ],
      reussite: "Panier par panier, tout monte. Le pain sans le moulin, la soupe sans la cuisine. En haut, M. Miche goûte, et ferme les yeux. En bas, il ne reste qu'une caisse."
    }
  ],
  fin: "La rouge. Dès qu'on la pose, les cordes gémissent. « On ne pourrait pas l'alléger ? » demande Tison. Vingt et un enfants viennent se mettre devant. On ne les avait jamais vus tous ensemble. Ils ne disent rien. Ils se donnent la main.",
  acquis: "Tu sais écrire une recette en deux étages, et n'emporter que ce qui sert.",
  suite: "« Il y a une ligne de chacun, là-dedans, dit M. Cartable. On n'en enlève pas une. » Alors on tire. Cent quatre-vingts personnes, sur une seule corde. Et les Curieux aussi, tout au bout. Plume, elle, a grimpé la falaise toute seule. Elle n'a pas fait tomber un caillou."
};
