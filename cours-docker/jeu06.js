/* Leçon 6 — « L'adresse est à l'intérieur », épisode 6 : .dockerignore, le cache des couches, un secret effacé qui reste, docker build.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Ça meugle",
  decor: "colis-vache",
  decorFin: "colis-curieux",
  avant: "Dans la caisse rouge, il y avait une recette, d'une écriture d'enfant. Cinq personnes vous suivent, et l'une d'elles a reconnu la feuille.",
  debut: "Dimanche. Plume avance à petits pas. « C'est lourd », dit-elle. Hier, l'abri pesait trois plumes. Ce matin, trois mille. Tison l'a refait dans la nuit, « en mieux ». Il a écrit <code>COPY . .</code>, et il s'est mis au milieu du pré, pour avoir de la place. Tout y est passé. « Tout quoi ? » dis-tu. La caisse meugle.",
  but: "Fabriquer une image avec ce qu'il faut dedans, et rien d'autre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "<code>COPY . .</code> prend tout ce qui traîne. Pour laisser quelque chose dehors, on l'écrit dans une liste, <code>.dockerignore</code>, posée à côté de la recette. Un nom par ligne.",
      demande: "Quelle ligne laisse la vache dans son pré ?",
      montre: ["# .dockerignore", ".git/", "@"],
      choix: [
        { t: "# vache/", non: "Un dièse devant, et ce n'est plus qu'une remarque. Elle reste dans la caisse, et elle te regarde." },
        { t: "vache/", oui: true },
        { t: "!vache/", non: "Le point d'exclamation fait le contraire : « surtout, garde-la »." },
        { t: "/app/vache/", non: "<code>/app</code>, c'est à l'intérieur de l'image. La liste parle de ton dossier à toi, avant la copie." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# vache/cloche.txt", "meuh", "# abri.txt", "abri", "# Dockerfile", "FROM alpine", "WORKDIR /app", "COPY . .", "# terminal", "docker build -q -t abri . > /dev/null 2>&1", "docker run --rm abri sh -c 'if [ -d vache ]; then echo meuh; else echo \"plus un bruit\"; fi'"], sortie: "plus un bruit" },
      indices: [
        "La liste dit ce qu'on ne prend pas.",
        "On écrit le nom, tel qu'il est dans le dossier où l'on se trouve.",
        "Sans rien devant."
      ],
      reussite: "La vache sort, un peu froissée, et retourne à son herbe. Elle garde de l'aventure un air important.",
      trouve: "<code>.dockerignore</code> : un nom par ligne, et <code>COPY . .</code> ne le prend pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison veut l'abri en rouge. Il ne change qu'un fichier, et relance la fabrication. Tant que rien n'a bougé, Docker ressort la couche d'hier. Mais dès qu'une couche change, tout ce qui est au-dessus est à refaire.",
      demande: "On a changé <code>couleur.txt</code>. Combien de lignes Docker refait-il ?",
      montre: ["# Dockerfile", "FROM alpine", "COPY toile.txt .", "RUN cat toile.txt", "COPY couleur.txt .", "RUN cat couleur.txt"],
      reponses: ["2"],
      faux: [
        { t: "1", non: "La copie, oui. Mais la ligne d'après repose dessus." },
        { t: "5", non: "Il n'a pas tout oublié. La toile n'a pas bougé." },
        { t: "4", non: "Les deux lignes de la toile viennent avant : elles ressortent du placard." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# toile.txt", "lin", "# couleur.txt", "bleu", "# terminal", "docker build -q . > /dev/null 2>&1", "echo rouge > couleur.txt", "docker build --progress=plain . 2>&1 | python3 -c '", "import re, sys", "t = sys.stdin.read()", "lignes = set(re.findall(r\"^#(\\d+) \\[\\d/\\d\\] (?:FROM|COPY|RUN)\", t, re.M))", "gardees = set(re.findall(r\"^#(\\d+) CACHED\", t, re.M)) | set(re.findall(r\"^#(\\d+) \\[\\d/\\d\\] FROM\", t, re.M))", "print(len(lignes - gardees))'"] },
      indices: [
        "Trouve la première ligne qui regarde <code>couleur.txt</code>.",
        "Tout ce qui est avant est gardé.",
        "Elle, et tout ce qui vient après."
      ],
      reussite: "Une seconde, au lieu de dix minutes. « Et si j'avais mis la couleur tout en haut ? » demande Tison. Tout aurait été à refaire, toile comprise.",
      trouve: "Le cache s'arrête à la première couche qui change. On met en haut ce qui ne change jamais."
    },
    {
      type: "toucher",
      recit: "Tison se frappe le front. Dans le pré, il y avait aussi son fichier <code>.env</code>, avec le mot de passe du convoi. « Pas grave, dit-il. J'ai ajouté une ligne, pour l'effacer. »",
      demande: "Le mot de passe est-il encore dans l'image ?",
      montre: ["# Dockerfile", "FROM alpine", "COPY .env /app/.env", "RUN rm /app/.env"],
      choix: [
        { t: "Non : la dernière ligne l'a effacé", non: "Elle l'a recouvert. Une couche terminée ne se modifie plus." },
        { t: "Oui : dans la couche d'en dessous", oui: true },
        { t: "Oui, mais seulement quand un conteneur tourne", non: "Dans un conteneur, justement, on ne le voit plus. C'est l'image qu'il faut creuser." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# .env", "MOT=petit-suisse", "# terminal", "docker build -q -t abri . > /dev/null 2>&1", "docker run --rm abri ls -A /app", "docker save abri -o abri.tar", "python3 -c '", "import io, tarfile", "for m in (t := tarfile.open(\"abri.tar\")).getmembers():", "    try: couche = tarfile.open(fileobj=io.BytesIO(t.extractfile(m).read()))", "    except Exception: continue", "    for x in couche.getmembers():", "        if x.name == \"app/.env\": print(\"dans une couche :\", couche.extractfile(x).read().decode().strip())'"], sortie: "dans une couche : MOT=petit-suisse" },
      indices: [
        "Une image, c'est un mille-feuille. Chaque ligne en ajoute une feuille.",
        "Peut-on enlever quelque chose d'une feuille déjà cuite ?",
        "<code>rm</code> a posé une feuille de plus par-dessus."
      ],
      reussite: "« Alors, ce qu'on enlève est toujours là, dit Tison, tout bas. En dessous. » Plume s'est arrêtée de marcher. Elle repart sans rien dire.",
      trouve: "Ce qui est entré dans une couche y reste. Un secret n'entre pas ; s'il est entré, on le change."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On refabrique, dans un dossier propre : ni vache, ni secret. L'image s'appellera <code>abri</code>, version <code>0.2</code>. La recette est là, sous tes yeux, dans le dossier où tu es.",
      demande: "Écris la commande.",
      reponses: ["docker build -t abri:0.2 ."],
      faux: [
        { t: "docker build -t abri:0.2", non: "Et où est le dossier ? Il manque le plus petit mot de la commande, tout au bout." },
        { t: "docker build abri:0.2 .", non: "Ce nom, sans rien devant, il le prend pour un dossier." },
        { t: "docker build -t abri .", non: "Quelle version ? Sans rien dire, ce sera <code>latest</code>." },
        { t: "docker run -t abri:0.2 .", non: "<code>run</code> se sert d'une image. Il faut d'abord la fabriquer." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine", "COPY abri.txt .", "CMD [\"cat\", \"abri.txt\"]", "# abri.txt", "léger", "# terminal", "@ > /dev/null 2>&1", "docker run --rm abri:0.2"], sortie: "léger" },
      indices: [
        "« Construire », en anglais.",
        "<code>-t</code>, comme <em>tag</em> : le nom, deux-points, la version.",
        "Et le dossier où tu es : un point."
      ],
      reussite: "Trois plumes, à nouveau. Plume souffle, et redresse la tête. Alors elle les voit, la première : trois paires d'yeux, juste au-dessus du talus."
    }
  ],
  fin: "« Juste un coup d'œil ! » crie une voix. Ils sont trois, à plat ventre, avec des longues-vues. C'est le capitaine Coup-d'Œil, et sa bande, les Curieux. Ils ne volent rien. Ils ne cassent rien. Ils veulent seulement savoir ce qu'il y a dans la caisse rouge.",
  acquis: "Tu sais fabriquer une image légère, la refaire vite, et n'y laisser aucun secret.",
  suite: "Le capitaine colle un œil au trou de la serrure. Longtemps. « Alors ? dit Tison, qui voudrait bien savoir aussi. — C'est noir. — C'est fermé. — Justement ! dit le capitaine, vexé. Qu'est-ce que vous cachez ? » Tu ouvres la bouche. Tu la refermes. Tu n'en sais rien."
};
