/* Leçon 18 — « Dragons à louer », épisode 18 : needs, le déclenchement sur une étiquette, ${GITHUB_REF_NAME#v}, git tag.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Quarante tonnes",
  decor: "relais-balance",
  decorFin: "relais-affiche",
  avant: "Grandiose mesure soixante mètres et pèse trois kilos. Tison a compris : le docteur <em>flatte</em> les dragons. Il les gonfle, comme des ballons.",
  debut: "Dimanche. « Des mots ! Il leur dit des <em>mots</em> ! Sublime, incomparable, unique ! Les mêmes à tous les vingt ! » Tison traîne Maître Barème jusqu'à la bascule, et l'on y remonte Grandiose. L'aiguille s'envole. Quarante tonnes. « Vous voyez bien », dit le docteur, tout doucement.",
  but: "Un pipeline où rien ne sort tant que tout n'est pas vert.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On n'y comprend plus rien. Alors on fait ce qu'on sait faire : vérifier. Trois contrôles partent ensemble, <code>tests</code>, <code>qualite</code> et <code>securite</code>. L'emballage, lui, n'a pas attendu le dernier. « COUAC ! » Trop tard : c'était emballé.",
      demande: "Le travail <code>image</code> doit attendre les trois.",
      montre: ["image:", "  runs-on: ubuntu-latest", "  @", "  steps:", "    - run: echo \"on emballe\""],
      reponses: ["needs: [tests, qualite, securite]", "needs: [tests, securite, qualite]", "needs: [qualite, tests, securite]", "needs: [qualite, securite, tests]", "needs: [securite, tests, qualite]", "needs: [securite, qualite, tests]"],
      faux: [
        { t: "needs: tests", non: "Il n'attend que les tests. La sécurité crie dans le vide." },
        { t: "needs: tests, qualite, securite", non: "Trois noms, une liste : entre crochets. Sinon, on cherche <em>un</em> travail au nom très long." },
        { t: "depends_on: [tests, qualite, securite]", non: "C'est le mot de Docker Compose. Ici, un travail dit qu'il « a besoin » des autres." }
      ],
      preuve: { lang: "actions", dans: ["# .github/workflows/ci.yml", "name: CI", "on: push", "jobs:", "  tests: { runs-on: ubuntu-latest, steps: [ { run: \"true\" } ] }", "  qualite: { runs-on: ubuntu-latest, steps: [ { run: \"true\" } ] }", "  securite: { runs-on: ubuntu-latest, steps: [ { run: \"sleep 1; test -f propre\" } ] }", "  @", "# terminal", "export GIT_AUTHOR_NAME=R GIT_AUTHOR_EMAIL=r@relais.vb GIT_COMMITTER_NAME=R GIT_COMMITTER_EMAIL=r@relais.vb", "git init -q -b main; git add -A; git commit -qm un", "jouer() { act push > journal 2>&1 || true; grep -q \"| on emballe\" journal && echo \"$1 : on emballe\" || echo \"$1 : on n'emballe pas\"; }", "jouer \"un rouge\"; touch propre; git add -A; git commit -qm deux; jouer \"trois verts\""], sortie: "un rouge : on n'emballe pas\ntrois verts : on emballe" },
      indices: [
        "« A besoin de », en anglais, puis deux-points.",
        "Plusieurs noms : une liste, entre crochets, séparés par des virgules.",
        "<code>nee…: […, …, …]</code>"
      ],
      reussite: "Un seul rouge, et rien ne sort. Trois verts, et l'on emballe. C'est simple, une oie. On devrait en mettre partout.",
      trouve: "<code>needs</code> : ce travail attend que les autres soient verts."
    },
    {
      type: "toucher", code: true,
      recit: "Une version ne sort pas à chaque virgule. Elle sort quand on le décide, en collant une étiquette sur le code : <code>v1.0.0</code>.",
      demande: "Quand la livraison doit-elle partir ?",
      montre: ["# release.yml", "on:", "  push:", "    @"],
      choix: [
        { t: "branches: [main]", non: "À chaque changement ? On livrerait douze fois par jour. Dont une fois l'autoportrait de Tison." },
        { t: "tags: [\"*v\"]", non: "Celles qui <em>finissent</em> par un v. « 1.0.0v », ça n'existe pas." },
        { t: "tags: [\"v*\"]", oui: true }
      ],
      preuve: { lang: "bash", dans: ["# release.yml", "@", "# terminal", "python3 - <<'FIN'", "import fnmatch, re                                    # la règle de GitHub : un filtre « tags » seul ignore les branches, un filtre « branches » seul ignore les étiquettes", "sorte, motif = re.search(r'(tags|branches): \\[\"?([^\"\\]]+)\"?\\]', open(\"release.yml\").read()).groups()", "for quoi, nom in ((\"branches\", \"main\"), (\"tags\", \"v1.0.0\"), (\"tags\", \"essai\")):", "    print(nom, \":\", \"la livraison part\" if quoi == sorte and fnmatch.fnmatchcase(nom, motif) else \"rien\")", "FIN"], sortie: "main : rien\nv1.0.0 : la livraison part\nessai : rien" },
      indices: [
        "Une étiquette, en anglais, c'est un <em>tag</em>.",
        "L'étoile remplace la suite, quelle qu'elle soit.",
        "Elles commencent toutes par un v."
      ],
      reussite: "Une étiquette qui commence par <em>v</em>, et la livraison part. Tout le reste la laisse de marbre.",
      trouve: "On livre sur une étiquette <code>v*</code>. Pas à chaque changement."
    },
    {
      type: "toucher",
      recit: "L'étiquette dit <code>v1.0.0</code>. Sur la boîte, on veut la version toute nue. Dans le terminal, <code>#v</code> est un petit couteau : il coupe un « v », s'il est au début.",
      demande: "Qu'est-ce qui sera écrit sur la boîte ?",
      montre: ["GITHUB_REF_NAME=v1.0.0", "echo \"relais:${GITHUB_REF_NAME#v}\""],
      choix: [
        { t: "relais:v1.0.0", non: "Tu as oublié le couteau." },
        { t: "relais:1.0.0", oui: true },
        { t: "relais:v1.0.0#v", non: "Le couteau coupe. Il ne reste pas planté dans le gâteau." }
      ],
      preuve: { lang: "bash" },
      indices: [
        "Entre les accolades : un nom, puis un couteau.",
        "Le nom vaut <code>v1.0.0</code>. Coupe.",
        "Il ne reste que des chiffres et des points."
      ],
      reussite: "Le code dit <em>v1.0.0</em>, la boîte dit <em>1.0.0</em>, et les deux racontent la même histoire. Tison réclame le petit v. Il en fait la collection.",
      trouve: "Une étiquette sur le code, la même version sur la boîte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout est vert. L'oie se tait depuis une heure entière. « Version un, point zéro, point zéro, dicte Maître Barème, la voix nouée. Avec le petit <em>v</em> devant. »",
      demande: "Colle cette étiquette sur le code, puis on l'enverra.",
      montre: ["@", "git push -q origin --tags"],
      reponses: ["git tag v1.0.0", "git tag -a v1.0.0 -m \"v1.0.0\""],
      faux: [
        { t: "git tag 1.0.0", non: "Sans le <em>v</em>, la livraison ne la reconnaît pas. Elle attend toujours." },
        { t: "git branch v1.0.0", non: "Une branche avance à chaque commit. Une étiquette ne bouge plus jamais." },
        { t: "git commit -m \"v1.0.0\"", non: "C'est un message, et il n'y a rien à enregistrer. On veut une étiquette." }
      ],
      preuve: { lang: "bash", dans: ["git init -q --bare ../loin; carnet; page a.txt un; photo un; git remote add origin ../loin; git push -q origin HEAD", "@", "git ls-remote origin | grep -o \"refs/tags/v.*\" | grep -v \"{}\" || echo \"aucune étiquette de version\""], sortie: "refs/tags/v1.0.0" },
      indices: [
        "Le programme, puis le mot anglais pour « étiquette », puis la version.",
        "N'oublie pas la petite lettre, devant les chiffres.",
        "<code>git t… v…</code>"
      ],
      reussite: "La livraison part toute seule : construire, inspecter, déposer au registre. Huit minutes. Maître Barème essuie ses lunettes avec son mètre."
    }
  ],
  fin: "Au village, une affiche : LA GRANDE TOURNÉE. Mercredi, à midi, les vingt dragons du docteur quittent le Relais, pour faire le tour du monde ! « Une petite idée à moi », dit-il. Tout le monde applaudit. Grandiose traverse la cour. Et Tison dresse l'oreille. À chaque pas, Grandiose fait : <em>ding</em>.",
  acquis: "Tu sais enchaîner les contrôles, et livrer une version avec une seule étiquette.",
  suite: "« Un dragon ne fait pas <em>ding</em>, dit Tison. Je le saurais. » Il colle l'oreille contre un flanc énorme. On dirait une tirelire. Demain, répétition générale. Mercredi, le vrai départ. Entre les deux, il ne manque qu'une signature."
};
