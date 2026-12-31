/* Leçon 18 — « Un mont et une merveille », épisode 18 : chaque travail part d'une machine neuve, zéro essai et tout est vert, l'étiquette qui dit quel code est dedans, le dernier de la cordée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un mont et une merveille",
  titre: "Compris dans le prix",
  decor: "mont-prince",
  decorFin: "mont-formule",
  avant: "La montagne a accouché d'une souris. Mais la souris dit qu'il reste quelqu'un.",
  debut: "Jeudi, des trompettes. Le prince Pointu arrive avec cent chevaux, une cloche de verre grande comme un village, et un chapeau si haut qu'un valet marche derrière pour le tenir. « Où est ma montagne ? » Il montre un papier. Achetée, payée, signée. Tout le monde se tourne vers Mme Merveille. Elle regarde ses chaussures.",
  but: "Encorder les contrôles, pour que rien ne parte avant d'être prêt.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Demain, midi, dit le prince. C'est automatique, paraît-il. » Oui. Tu l'as écrit toi-même, bien comme il faut : des travaux encordés, chacun sur une machine neuve. Mais <em>test</em> tombe. Il ne trouve pas le dossier <code>build</code>.",
      demande: "Que manque-t-il au travail <em>test</em> ?",
      montre: ["test:", "  needs: build", "  runs-on: ubuntu-latest", "  steps:", "    - uses: actions/checkout@v4", "    - run: @", "    - run: ctest --test-dir build"],
      choix: [
        { t: "sleep 60", non: "Tu peux attendre longtemps. Le dossier était sur l'autre machine, et elle est déjà rendue." },
        { t: "git pull", non: "Le code est déjà là. C'est le programme qui manque, et Git ne le garde pas." },
        { t: "cmake -S . -B build && cmake --build build", oui: true },
        { t: "ls build", non: "Tu regardes s'il est là. Il n'est pas là. Tu le savais." }
      ],
      preuve: { lang: "actions", dans: ["# travail.yml", "@", "# CMakeLists.txt", "cmake_minimum_required(VERSION 3.16)", "project(Monts CXX)", "enable_testing()", "add_executable(tests tests.cpp)", "add_test(NAME unit COMMAND tests)", "# tests.cpp", "int main() { return 0; }", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n  build:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n      - run: cmake -S . -B build && cmake --build build\\n'; sed 's/^/  /' travail.yml; } > .github/workflows/ci.yml; rm travail.yml", "git init -q -b main .; git config user.name T; git config user.email t@monts.example; git add -A; git commit -qm un", "sed -i 's/sleep 60/sleep 1/' .github/workflows/ci.yml", "act push > journal 2>&1 || true", "grep -q '100% tests passed' journal && echo \"essayé\" || echo \"pas essayé\""], sortie: "essayé" },
      indices: [
        "Chaque travail commence sur une machine où il n'y a rien.",
        "Ce que <em>build</em> a fabriqué est resté chez <em>build</em>.",
        "Il faut donc refabriquer, ici, avant d'essayer."
      ],
      reussite: "Une machine neuve, c'est vraiment neuf. On recompile, et les essais trouvent quelque chose à essayer. « Quel dommage que cela marche », soupire Tison.",
      trouve: "Chaque travail part d'une machine vide. <code>needs</code> donne l'ordre, pas les fichiers."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison avait trouvé plus court : il fabriquait le dossier lui-même, à la main. Dedans, il n'y a rien. Zéro programme, zéro essai. <code>ctest</code> entre, regarde autour de lui, et ne trouve rien à redire.",
      demande: "Que dit-il ? Qu'affiche ce script ?",
      montre: ["mkdir build                    # vide : personne n'a compilé", "", "ctest --test-dir build > /dev/null 2>&1 && echo \"vert\" || echo \"rouge\""],
      reponses: ["vert"],
      faux: [
        { t: "rouge", non: "Rouge, ce serait un essai raté. Il n'y a pas d'essai raté : il n'y a pas d'essai du tout." }
      ],
      preuve: { lang: "bash" },
      indices: [
        "Rouge, c'est quand un essai échoue.",
        "Combien d'essais ont échoué ?",
        "Aucun. Et aucun n'a réussi non plus, mais cela, il ne le dit pas."
      ],
      reussite: "Vert ! Et l'on n'a rien essayé du tout. Un robot content n'est pas toujours un robot qui a travaillé. Tison se reconnaît un peu.",
      trouve: "Zéro essai, et c'est vert. Regarde aussi <em>combien</em> d'essais ont tourné."
    },
    {
      type: "toucher", code: true,
      recit: "Les images s'empilent au registre. Laquelle contient quoi ? Le prince veut « la dernière ». Mme Merveille dit « la bonne ». Toi, tu voudrais retrouver, d'après l'étiquette seule, le code exact qui est dedans.",
      demande: "Quelle étiquette choisis-tu ?",
      montre: ["docker build -q -t monts:@ ."],
      choix: [
        { t: "latest", non: "« La dernière. » La dernière de quand ? Demain, ce sera une autre, avec le même nom." },
        { t: "jeudi", non: "Il y en a un par semaine." },
        { t: "bonne", non: "Elles sont toutes bonnes, jusqu'au jour où elles coulent." },
        { t: "$GITHUB_SHA", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine:3.22", "# terminal", "git init -q -b main .; git config user.name T; git config user.email t@monts.example; git add -A; git commit -qm un", "export GITHUB_SHA=$(git rev-parse HEAD)", "{", "@", "} > /dev/null 2>&1", "docker images --format '{{.Tag}}' monts | grep -qx \"$(git rev-parse HEAD)\" && echo \"on sait quel code est dedans\" || echo \"on ne sait pas\"", "docker images -q monts | sort -u | xargs -r docker rmi -f > /dev/null 2>&1"], sortie: "on sait quel code est dedans" },
      indices: [
        "Il faut un nom qui ne serve qu'une fois.",
        "Chaque commit en a un, très long, que personne d'autre n'aura jamais.",
        "Le robot le range dans une variable."
      ],
      reussite: "Quarante signes, et pas un seul au hasard. Le prince essaie de le prononcer. Un valet lui apporte un verre d'eau.",
      trouve: "Une image porte l'empreinte de son commit : on sait toujours quel code est dedans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le dernier de la cordée : <em>scan</em>, qui cherche les failles connues. Il part après les essais, et après ceux qui relisent. Si l'un des deux glisse, la corde se tend, et il ne bouge pas.",
      demande: "En deux lignes : <em>scan</em> attend <code>test</code> et <code>quality</code>, et tourne sur <code>ubuntu-latest</code>.",
      montre: ["scan:", "  @", "  steps:", "    - run: echo \"on cherche les failles\""],
      reponses: ["needs: [test, quality]\nruns-on: ubuntu-latest", "needs: [quality, test]\nruns-on: ubuntu-latest", "runs-on: ubuntu-latest\nneeds: [test, quality]", "needs:\n  - test\n  - quality\nruns-on: ubuntu-latest"],
      faux: [
        { t: "needs: test\nruns-on: ubuntu-latest", non: "Et ceux qui relisent ? S'ils disent non, il part quand même." },
        { t: "after: [test, quality]\nruns-on: ubuntu-latest", non: "« Après », c'est joli. Mais le mot, ici, veut dire « a besoin de »." },
        { t: "needs: test, quality\nruns-on: ubuntu-latest", non: "Il cherche un seul travail, qui s'appellerait « test, quality ». Une liste a ses crochets." }
      ],
      preuve: { lang: "actions", dans: ["# travail.yml", "@", "# terminal", "mkdir -p .github/workflows; { printf 'name: CI\\non: push\\njobs:\\n  test:\\n    runs-on: ubuntu-latest\\n    steps: [ { run: \"true\" } ]\\n  quality:\\n    runs-on: ubuntu-latest\\n    steps: [ { run: \"sleep 1; true\" } ]\\n'; sed 's/^/  /' travail.yml; } > .github/workflows/ci.yml; rm travail.yml", "git init -q -b main .; git config user.name T; git config user.email t@monts.example; git add -A; git commit -qm un", "essai() { act push > journal 2>&1 || true; grep -q '| on cherche les failles' journal && echo \"$1 : scan part\" || echo \"$1 : scan attend\"; }", "essai \"tout va bien\"", "sed -i 's/sleep 1; true/false/' .github/workflows/ci.yml", "essai \"une relecture dit non\""], sortie: "tout va bien : scan part\nune relecture dit non : scan attend" },
      indices: [
        "« A besoin de », en anglais, et une liste entre crochets.",
        "Deux noms, séparés par une virgule.",
        "Puis la machine : <code>runs-on</code>."
      ],
      reussite: "La cordée est complète. Si l'un dit non, rien ne part. « Et si tout le monde dit oui ? » demande Colline. Alors, demain midi, la montagne s'en va."
    }
  ],
  fin: "« Et la merveille ? demande Mme Niveau. Elle est vendue aussi ? » Mme Merveille enlève son chapeau. Elle est encore plus petite, sans. « Il n'y en a pas, dit-elle. Il n'y en a jamais eu. Ma mère le disait, sa mère le disait. <em>Un mont et une merveille.</em> C'est une formule. C'est joli, sur l'affiche. »",
  acquis: "Tu sais encorder les travaux d'un robot, et te méfier d'un vert trop facile.",
  suite: "La nuit, la petite voix chuchote. « Toi a peur. » Colline est là, sur sa luge, une couverture sur les épaules. « De quoi ? — Dehors. » Elle réfléchit. « Dehors, c'est grand, dit-elle. Il y a de la place. Et il y a moi. » Un long silence. « …Et jour ? — Et jour », dit Colline."
};
