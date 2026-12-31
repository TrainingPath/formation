/* Leçon 12 — « On livre demain », épisode 12 : construit mais ne démarre pas, la ligne qui oublie un fichier, ce que devient l'image de la chaîne, construire puis essayer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Une seconde de demain",
  decor: "demain-tube",
  decorFin: "demain-seconde",
  avant: "Vingt-quatre cases, une par heure. De sept heures du matin à huit heures du soir, personne n'a rien coché : l'Atelier n'a jamais vu un seul des jours qu'il livre.",
  debut: "Samedi. Un jour, cela se roule. On le serre dans un tube, avec tout ce qu'il lui faut : son vent, ses odeurs, son pain. Et l'on ne sait qu'à minuit si le tube s'ouvre bien. « Il vaudrait mieux le savoir avant », dis-tu. Alors, ce soir, les Secondes vont l'emballer. Et en dérouler un tout petit bout.",
  but: "Emballer demain dans la chaîne, et vérifier qu'il s'ouvre.",
  etapes: [
    {
      type: "ecrire",
      recit: "Dimanche, vers dix heures, il y a de la rosée. Les essais sont verts, la machine est contente, le tube se ferme sans un bruit. On l'ouvre. Il tousse.",
      demande: "Une lettre pour chacune des deux commandes, dans l'ordre : V si elle est verte, R si elle est rouge.",
      montre: ["# le dossier : demain.py, rosee.txt", "# demain.py lit rosee.txt en s'ouvrant", "", "# Dockerfile", "FROM python:3.14-slim", "WORKDIR /app", "COPY demain.py .", "CMD [\"python\", \"demain.py\"]", "", "# terminal", "docker build -t demain .", "docker run --rm demain"],
      reponses: ["VR"],
      faux: [
        { t: "VV", non: "Tout ce qu'on a demandé d'emballer l'a été. Mais a-t-on tout demandé ?" },
        { t: "RR", non: "La recette ne mentionne pas <code>rosee.txt</code> : elle ne peut pas s'en plaindre. Elle emballe, et elle est très contente." },
        { t: "RV", non: "S'il ne s'emballait pas, il n'y aurait rien à ouvrir." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# demain.py", "print(\"de la rosée :\", open(\"rosee.txt\").read().strip())", "# rosee.txt", "douze gouttes", "@ > /dev/null 2>&1 && echo VV || echo VR"], sortie: "VR" },
      indices: [
        "La première commande suit la recette. Y a-t-il une erreur dans la recette ?",
        "La seconde lance <code>demain.py</code>, dans la caisse. De quoi a-t-il besoin ?",
        "Un fichier est resté sur la table."
      ],
      reussite: "« Rosée ! crie Tison. Ta rosée est restée là ! » Elle est encore sur la table, dans sa soucoupe. Douze gouttes, bien alignées.",
      trouve: "Une image peut se construire, et ne pas démarrer. Seul un essai d'ouverture le dit."
    },
    {
      type: "toucher", code: true,
      recit: "« Mais les essais étaient verts ! » dit Mlle Virgule. Ils tournaient dans la vallée, où il y avait tout le dossier. Le tube, lui, ne contient que ce qu'on y a mis.",
      demande: "Touche la ligne à changer.",
      montre: ["FROM python:3.14-slim", "WORKDIR /app", "COPY demain.py .", "CMD [\"python\", \"demain.py\"]"],
      choix: [
        { t: "FROM python:3.14-slim", non: "Il faut du Python pour ouvrir demain. Et il y en a." },
        { t: "WORKDIR /app", non: "C'est là qu'on s'installe. L'endroit est bon ; c'est ce qu'on y apporte." },
        { t: "COPY demain.py .", oui: true },
        { t: "CMD [\"python\", \"demain.py\"]", non: "Elle ouvre demain. Elle fait ce qu'elle peut, avec ce qu'elle a." }
      ],
      preuve: { lang: "dockerfile", options: { seul: true }, corrige: "COPY . .", dans: ["# Dockerfile", "@", "# demain.py", "print(\"de la rosée :\", open(\"rosee.txt\").read().strip())", "# rosee.txt", "douze gouttes", "# terminal", "docker build -q -t demain . > /dev/null 2>&1", "docker run --rm demain"], sortie: "de la rosée : douze gouttes" },
      indices: [
        "Laquelle choisit ce qui entre dans le tube ?",
        "Elle n'a pris qu'un fichier.",
        "Il faudrait prendre tout le dossier."
      ],
      reussite: "Tout le dossier, cette fois. Rosée compte les gouttes, avant qu'on referme. Douze. Elle fait oui de la tête.",
      trouve: "Les essais tournent dans le dossier. L'image ne contient que ce que la recette copie."
    },
    {
      type: "toucher",
      recit: "On emballe à chaque changement, maintenant. Vingt fois par soir. M. Hier s'inquiète pour ses étagères : « Vingt demains par soir, vous vous rendez compte ? Où voulez-vous que je les mette ? »",
      demande: "Que devient celui qu'on vient d'essayer ?",
      choix: [
        { t: "On le jette : il a prouvé que cela s'emballe, c'est tout ce qu'on lui demandait", oui: true },
        { t: "On le range à la Réserve, avec les autres", non: "Au bout d'un mois, il y en aurait six cents, et plus personne ne saurait lequel est le bon." },
        { t: "On le livre tout de suite", non: "Vingt demains la même nuit ? Le monde a déjà eu deux midis. Il est fatigué." }
      ],
      indices: [
        "Ce qu'on voulait savoir, on le sait.",
        "Combien de fois par soir cela arrive-t-il ?",
        "On ne garde que les versions qu'on a choisies."
      ],
      reussite: "M. Hier respire. Il regarde quand même dans la poubelle, au cas où. Il en sort un petit nuage, qu'il glisse dans sa poche.",
      trouve: "La chaîne prouve que l'image s'emballe, puis la jette. On ne publie que les versions choisies."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à le dire aux Secondes, une fois pour toutes. Deux étapes. L'image s'appelle <code>demain</code>, et l'étiquette est le numéro du commit : <code>${{ github.sha }}</code>. Pour l'ouvrir un instant, on lui fait faire <code>python manage.py check</code>.",
      demande: "Écris les deux étapes : construire ; puis lancer <code>check</code> dans un conteneur qui s'efface.",
      montre: ["image:", "  runs-on: ubuntu-latest", "  steps:", "    - uses: actions/checkout@v4", "    @"],
      reponses: ["- run: docker build -t demain:${{ github.sha }} .\n- run: docker run --rm demain:${{ github.sha }} python manage.py check"],
      faux: [
        { t: "- run: docker build -t demain:${{ github.sha }} .\n- run: python manage.py check", non: "Tu as ouvert le dossier. C'est le tube qu'il fallait ouvrir." },
        { t: "- run: docker run --rm demain:${{ github.sha }} python manage.py check\n- run: docker build -t demain:${{ github.sha }} .", non: "Il n'y a encore rien à ouvrir." },
        { t: "- run: docker build -t demain:${{ github.sha }} .\n- run: docker run --rm demain python manage.py check", non: "« demain », tout court, c'est <code>demain:latest</code>. Celui-là, personne ne l'a construit." }
      ],
      preuve: { lang: "actions", options: { seul: true }, dans: ["# image.yml", "@", "# manage.py", "import os, sys", "print(\"ouvert, dans\", \"le tube\" if os.path.exists(\"/.dockerenv\") else \"le dossier\") if sys.argv[1:] == [\"check\"] else sys.exit(1)", "# Dockerfile", "FROM python:3.14-slim", "WORKDIR /app", "COPY . .", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n'; sed 's/^/  /' image.yml; } > .github/workflows/ci.yml; rm image.yml", "git init -q -b main . && git config user.name T && git config user.email t@atelier.example && git add -A && git commit -qm un", "chaine() { [ $# -gt 0 ] || set -- push; act \"$@\" > journal 2>&1 || true; sed -n 's/^\\[[^]]*\\] *| //p' journal; }", "chaine | grep \"^ouvert\" || echo \"il ne s'ouvre pas\"", "grep -q \"Job succeeded\" journal && echo vert || echo rouge"], sortie: "ouvert, dans le tube\nvert" },
      indices: [
        "Deux tirets, deux <code>run</code>. La même étiquette dans les deux.",
        "<code>docker build -t</code>, le nom complet, et le point.",
        "<code>docker run --rm</code>, le nom complet, puis ce qu'on lui fait faire."
      ],
      reussite: "Les Secondes emballent. Elles posent le tube au milieu de l'atelier. Tout le monde s'approche. La première desserre le couvercle. Une seconde. Pas une de plus."
    }
  ],
  fin: "Cela sort tout droit, et cela traverse la pièce. C'est doré. C'est chaud sur les mains. Cela sent l'herbe. Sur la table, dans la soucoupe, les gouttes de Rosée s'allument, toutes les douze. Et puis le couvercle retombe, et il fait noir.",
  acquis: "Tu sais emballer une version dans la chaîne, et vérifier qu'elle s'ouvre avant que le monde ne l'ouvre.",
  suite: "Personne ne parle. « C'était quoi ? finit par dire Tison. — Demain, dit une Seconde. Vers dix heures et quart. » Rosée n'a pas bougé. Elle pose des gouttes sur le monde depuis qu'elle sait marcher. « Elles brillent, dit-elle. Vous ne m'aviez pas dit qu'elles brillaient. »"
};
