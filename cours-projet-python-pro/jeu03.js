/* Leçon 3 — « Frapper avant d'entrer », épisode 3 : env d'une étape, ruff et l'import inutile, switch puis pull, l'étape ruff check.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Vert",
  decor: "toc-portier",
  decorFin: "toc-vert",
  avant: "Trente portes de la rue ouvrent n'importe où. Et l'on frappe, chaque soir, à la vieille porte verte.",
  debut: "Le Portier prend son service. Rien n'entre plus dans <code>main</code> sans lui, ni ton code, ni la patronne. « Nom ? — Je suis chez moi ! — Nom ? » Il est neuf chaque matin, et ne se souvient de personne. Clenche, l'apprentie, neuf ans, le regarde par-derrière. Elle ne frappe jamais, elle. Elle ouvre.",
  but: "Poser le contrôle avant tout le reste. Et le voir passer au vert.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Rouge », dit le Portier. Il a deux avis, pas un de plus. Il a fait l'examen sur une machine neuve, où rien n'est réglé : <code>KeyError: 'DJANGO_SECRET_KEY'</code>. Il lui faut une clé. N'importe laquelle : ce soir, tout sera jeté.",
      demande: "Quelle ligne ajouter à cette étape ?",
      montre: ["- run: python manage.py check", "  @"],
      choix: [
        { t: "with: { DJANGO_SECRET_KEY: cle-de-ci }", non: "<code>with</code> parle aux briques toutes faites, celles de <code>uses</code>. Une commande, elle, ne l'écoute pas." },
        { t: "env: { DJANGO_SECRET_KEY: cle-de-ci }", oui: true },
        { t: "name: DJANGO_SECRET_KEY=cle-de-ci", non: "Un très joli nom, pour une étape. Rien de plus." }
      ],
      preuve: { lang: "actions", dans: ["# etape.yml", "@", "# terminal", "django-admin startproject ville . ; sed -i 's/^SECRET_KEY = .*/import os; SECRET_KEY = os.environ[\"DJANGO_SECRET_KEY\"]/' ville/settings.py", "mkdir -p .github/workflows outils; ln -s \"$(command -v python3)\" outils/python; git init -q", "{ printf 'name: CI\\non: push\\njobs:\\n  verifier:\\n    runs-on: ubuntu-latest\\n    steps:\\n      - uses: actions/checkout@v4\\n'; sed 's/^/      /' etape.yml; } > .github/workflows/ci.yml", "git config user.name P; git config user.email p@portes.example; git add -A; git commit -qm un", "PATH=$PWD/outils:$PATH act push > sortie 2>&1 && echo \"vert\" || echo \"rouge\""], sortie: "vert" },
      indices: [
        "C'est une variable d'environnement qui manque.",
        "GitHub a un mot pour les poser, sous une étape.",
        "Trois lettres : le début du mot « environnement »."
      ],
      reussite: "La clé est écrite en clair, au vu de tous. Elle n'ouvre rien, et ne vivra que trois minutes. Celle des clients n'est pas ici, et n'y sera jamais.",
      trouve: "<code>env:</code> sous une étape : ses réglages à elle, et à elle seule."
    },
    {
      type: "toucher", code: true,
      recit: "« Rouge. » Cette fois, c'est ruff, le correcteur. Il lit tout, et il déteste ce qui ne sert à rien.",
      demande: "Touche la ligne dont il ne veut pas.",
      choix: [
        { t: "import os", oui: true },
        { t: "from decimal import Decimal", non: "Il sert, trois lignes plus bas. ruff a vérifié." },
        { t: "def prix(base, jours):", non: "Rien à redire : deux points au bout, et rien qui dépasse." },
        { t: "    return base + jours * Decimal(\"0.50\")", non: "Cinquante centimes par jour. C'est peut-être cher. Ce n'est pas une faute." }
      ],
      preuve: { lang: "bash", corrige: "# (rien)", dans: ["# services.py", "@", "# terminal", "ruff check -q --no-cache --ignore I001 services.py > /dev/null && echo \"ruff est content\""], sortie: "ruff est content" },
      indices: [
        "Un mot est invité, et personne ne lui parle.",
        "Cherche, pour chaque import, où il sert.",
        "<code>Decimal</code> sert dans le calcul. Et l'autre ?"
      ],
      reussite: "Importé, jamais employé. C'est peu de chose. Mais une ligne qui ne sert à rien, un jour, quelqu'un la croit utile, et n'ose plus y toucher.",
      trouve: "ruff voit ce qui ne sert plus. Et il ne se lasse pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Clenche a fusionné sa première branche : elle a graissé un gond. C'est dans <code>main</code>, sur le serveur. Pas encore chez toi. Avant de commencer autre chose, tu te remets à jour.",
      demande: "En deux commandes : reviens sur main, puis rapporte ce qu'il y a de neuf.",
      reponses: ["git switch main\ngit pull", "git checkout main\ngit pull", "git switch main\ngit pull origin main", "git checkout main\ngit pull origin main"],
      faux: [
        { t: "git pull\ngit switch main", non: "Dans cet ordre, tu rapportes tout… sur la branche où tu étais." },
        { t: "git switch -c main\ngit pull", non: "<code>-c</code> crée. <code>main</code> existe déjà." },
        { t: "git switch main\ngit fetch", non: "<code>fetch</code> va voir, et note ce qu'il a vu. Dans ton dossier, rien ne bouge." }
      ],
      preuve: { lang: "bash", dans: ["carnet; git switch -q -c main; page boutique.txt \"ouverte\"; photo \"chore: la boutique\"; cd ..; git clone -q --bare ici serveur; git clone -q serveur clenche", "cd clenche; git switch -q -c fix/gond; page gond.txt \"graissé\"; photo \"fix: un gond\"; git switch -q main; git merge -q fix/gond; git push -q; cd ..; rm -rf ici/.git ici/*; git clone -q serveur toi; cd toi; git reset -q --hard HEAD~1; git switch -q -c feature/comptoir", "{", "@", "} > /dev/null 2>&1", "git branch --show-current; ls"], sortie: "main\nboutique.txt\ngond.txt" },
      indices: [
        "D'abord changer de branche. Ensuite seulement, télécharger.",
        "Le premier verbe veut dire « basculer », le second « tirer ».",
        "<code>git switch</code>, puis <code>git pull</code>."
      ],
      reussite: "Un gond graissé, chez toi aussi. On part toujours de la dernière <code>main</code>. Sinon, on répare une porte qui a déjà été changée.",
      trouve: "<code>git switch main</code>, <code>git pull</code> : la routine du matin."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voici sa feuille de route. Il prend le code, il installe, il examine. Il manque la dernière étape.",
      demande: "Fais-lui contrôler tout le dossier avec ruff.",
      montre: ["steps:", "  - uses: actions/checkout@v4", "  - run: pip install -r requirements.txt ruff", "  - run: python manage.py check", "  - run: @"],
      reponses: ["ruff check .", "ruff check"],
      faux: [
        { t: "ruff format .", non: "Celui-là remet en forme, et repart content. Tu voulais qu'il dise ce qui ne va pas." },
        { t: "ruff .", non: "Un point, c'est l'endroit. Il manque le verbe : pour quoi faire ?" },
        { t: "python manage.py ruff", non: "ruff n'est pas à Django. Il est venu avec <code>pip</code>, et il a son propre nom." }
      ],
      preuve: { lang: "bash", dans: ["# ci.yml", "@", "# terminal", "python3 -c 'import yaml; print(yaml.safe_load(open(\"ci.yml\"))[\"steps\"][-1][\"run\"])' > derniere.sh", "export RUFF_NO_CACHE=true; mkdir propre sale; echo 'print(\"ouvert\")' > propre/a.py; printf 'import os\\n\\nprint(\"ouvert\")\\n' > sale/a.py", "for d in propre sale; do (cd $d; bash -e ../derniere.sh > /dev/null 2>&1) && echo \"$d : vert\" || echo \"$d : rouge\"; done"], sortie: "propre : vert\nsale : rouge" },
      indices: [
        "Trois mots, dont un point.",
        "Le nom de l'outil, le verbe, l'endroit.",
        "Le verbe est le même que pour <code>manage.py</code>, juste au-dessus."
      ],
      reussite: "« Vert. » C'est son autre avis. Il l'a dit doucement, comme s'il l'essayait. Tout le monde applaudit, sauf lui : il a déjà oublié pourquoi."
    }
  ],
  fin: "Le soir, Tison attend dehors, la patte sur la clenche. 22 h 14. Au premier <em>toc</em>, il ouvre. Le mur. Il ouvre encore. Le mur. « Vert », dit le Portier, derrière eux. « On <em>sait</em> qu'elle est verte », dit Mme Chambranle.",
  acquis: "Tu sais poser un contrôle avant la première ligne de code. Et l'écouter.",
  suite: "« Il voit les couleurs ? » demande Clenche. Personne ne le lui a appris. Sur son écran : <em>En attente : 3</em>. Dans la rue, quinze portes de plus ouvrent n'importe où. 270, 269, 268. M. Vasistas achète un crayon, et commence un plan."
};
