/* Leçon 11 — « On livre demain », épisode 11 : une variable inutile, le cliquet, deux travaux en parallèle, les deux étapes de la qualité.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "On livre demain",
  titre: "Zéro pour cent",
  decor: "demain-machine",
  decorFin: "demain-feuille",
  avant: "Un jour vide passe tous les contrôles. Il a même un midi, que personne n'y a mis. « Ils viennent quand même », a dit M. Hier.",
  debut: "Vendredi. On apporte une machine à Mlle Virgule. Elle est petite, elle est grise, et elle lit tout, sans jamais rien lancer. Elle dit ce qui dépasse. Une étoile de travers, un nuage qui ne sert à rien, deux espaces de trop. Mlle Virgule pose la main dessus. « Elle est très bien », dit-elle, d'une drôle de voix.",
  but: "Laisser une machine tenir le ménage, et mesurer ce qu'aucun essai ne regarde.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On lui donne un bout de demain, écrit par M. Hier. La machine, qui s'appelle <code>ruff</code>, réfléchit deux millièmes de seconde. Il y a quelque chose qui traîne, et qui ne sert à personne.",
      demande: "Touche la ligne qu'elle va montrer du doigt.",
      montre: ["def matin(brume):", "    neige = 12", "    gouttes = 40", "    return brume + gouttes"],
      choix: [
        { t: "def matin(brume):", non: "Il en faut bien un, de matin. On y tient, ici." },
        { t: "    neige = 12", oui: true },
        { t: "    gouttes = 40", non: "Elles servent, juste en dessous. Et Rosée te regarde." },
        { t: "    return brume + gouttes", non: "C'est la seule ligne qui rende quelque chose à quelqu'un." }
      ],
      preuve: { lang: "bash", corrige: "    brume = brume * 2", dans: ["cat > demain.py <<'FIN'", "@", "FIN", "ruff check --quiet --output-format=concise demain.py > dit || true", "cat dit | cut -d' ' -f2; [ -s dit ] || echo \"propre\""], sortie: "propre" },
      indices: [
        "On a préparé deux choses. S'en sert-on ?",
        "L'une des deux n'est plus jamais nommée ensuite.",
        "Elle est blanche, et elle fond."
      ],
      reussite: "« <em>Assigned to but never used</em> », dit la machine. « C'était au cas où », dit M. Hier. Il garde beaucoup de choses au cas où.",
      trouve: "Un <em>linter</em> lit sans rien lancer, et montre ce qui ne sert à rien ou va casser."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On mesure, aussi : quelle part de demain est traversée par nos essais ? Vingt-neuf pour cent. Mlle Virgule voudrait exiger cent, dès ce soir. Mme Matin préfère un cliquet : on peut monter, on ne redescend plus.",
      demande: "À combien le régler, ce soir ?",
      montre: ["# coverage report", "# TOTAL    70    50    29%", "", "coverage report --fail-under=@"],
      reponses: ["29"],
      faux: [
        { t: "100", non: "Rouge demain, rouge après-demain, rouge jusqu'à l'été. Et un soir, quelqu'un débranchera tout." },
        { t: "0", non: "Celui-là dira toujours oui. On pourrait tout perdre sans qu'il bronche." },
        { t: "50", non: "Ce sera pour plus tard. Ce soir, il serait rouge avant même d'avoir servi." }
      ],
      preuve: { lang: "bash", dans: ["{ echo \"def nuit(n):\"; for i in $(seq 18); do echo \"    n = n + 1\"; done; echo \"def jour(n):\"; for i in $(seq 50); do echo \"    n = n + 1\"; done; } > demain.py", "printf 'import demain\\ndemain.nuit(0)\\n' > essai.py; printf 'import demain\\n' > essai_perdu.py", "regarde() { coverage erase; coverage run --include=demain.py \"$1\"; { ", "@", "} > /dev/null && echo \"$2 : vert\" || echo \"$2 : rouge\"; }", "coverage run --include=demain.py essai.py; coverage report | tail -n 1 | tr -s ' '", "regarde essai.py \"ce soir\"", "regarde essai_perdu.py \"si l'on perd un essai\""], sortie: "TOTAL 70 50 29%\nce soir : vert\nsi l'on perd un essai : rouge" },
      indices: [
        "Il doit être vert ce soir, et rouge si l'on recule.",
        "Où en est-on, exactement ?",
        "Le nombre est sur la feuille."
      ],
      reussite: "Clic. On remontera d'un cran, chaque fois qu'on aura mieux. Mlle Virgule note déjà : 30, 31, 32. Elle a de l'ambition.",
      trouve: "Le seuil se règle au niveau d'aujourd'hui. Il empêche de reculer : c'est un cliquet."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Les essais prennent trois minutes. La machine de Mlle Virgule, une seule. Ce sont deux travaux à part, et aucun n'attend l'autre. On pousse, et l'on regarde l'horloge.",
      demande: "Combien de minutes avant de tout savoir ?",
      montre: ["jobs:", "  essais:       # trois minutes", "    runs-on: ubuntu-latest", "    steps: [{ run: \"sleep 180\" }]", "  qualite:      # une minute", "    runs-on: ubuntu-latest", "    steps: [{ run: \"sleep 60\" }]"],
      reponses: ["3"],
      faux: [
        { t: "4", non: "Ce serait le cas s'ils faisaient la queue. Chacun a sa vallée : ils partent ensemble." },
        { t: "1", non: "À ce moment-là, on ne sait que la moitié. La plus lente décide." }
      ],
      preuve: { lang: "bash", dans: ["cat > ci.yml <<'FIN'", "@", "FIN", "python3 - <<'FIN'", "import yaml", "travaux = yaml.safe_load(open(\"ci.yml\"))[\"jobs\"]", "fini = {}", "def fin(nom):", "    if nom not in fini:", "        attend = travaux[nom].get(\"needs\", [])", "        fini[nom] = max([fin(x) for x in ([attend] if isinstance(attend, str) else attend)], default=0) + sum(int(e[\"run\"].split()[1]) for e in travaux[nom][\"steps\"])", "    return fini[nom]", "print(max(map(fin, travaux)) // 60)", "FIN"] },
      indices: [
        "Quelque chose dit-il que l'un attend l'autre ?",
        "Non. Ils partent au même moment, dans deux vallées.",
        "On sait tout quand le plus long a fini."
      ],
      reussite: "Mlle Virgule a fini depuis longtemps. Elle en profite pour redresser un cadre. Puis tous les cadres.",
      trouve: "Sans <code>needs:</code>, les travaux partent ensemble. La durée totale est celle du plus long."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La machine sait faire deux choses. <code>ruff check .</code> montre ce qui traîne. <code>ruff format</code> remet tout au carré ; mais dans la chaîne, on ne veut pas qu'elle touche à quoi que ce soit. Seulement qu'elle vérifie.",
      demande: "Ajoute les deux étapes : ce qui traîne, puis la mise en forme, sans rien modifier.",
      montre: ["qualite:", "  runs-on: ubuntu-latest", "  steps:", "    - uses: actions/checkout@v4", "    - run: pip install ruff", "    @"],
      reponses: ["- run: ruff check .\n- run: ruff format --check ."],
      faux: [
        { t: "- run: ruff check .\n- run: ruff format .", non: "Elle a tout remis au carré, dans une vallée qu'on jette. Et elle a dit que c'était parfait." },
        { t: "- run: ruff check .", non: "Rien ne traîne. Mais un ciel tout de travers passerait quand même." },
        { t: "- run: ruff check\n- run: ruff --check format .", non: "La machine penche la tête. On dit d'abord quoi faire, ensuite comment." }
      ],
      preuve: { lang: "bash", dans: ["cat > qualite.yml <<'FIN'", "@", "FIN", "controle() { python3 -c 'import sys, yaml", "for e in yaml.safe_load(open(\"qualite.yml\"))[\"qualite\"][\"steps\"][2:]: print(e[\"run\"])' > etapes; (cd ciel; while read -r e; do eval \"$e\" > /dev/null 2>&1 || exit 1; done < ../etapes) && echo \"$1 : vert\" || echo \"$1 : rouge\"; }", "mkdir ciel; printf 'etoiles = 12\\n' > ciel/a.py; controle \"un ciel net\"", "printf 'import neige\\n\\netoiles = 12\\n' > ciel/a.py; controle \"de la neige qui traîne\"", "printf 'etoiles   =    12\\n' > ciel/a.py; controle \"une étoile de travers\""], sortie: "un ciel net : vert\nde la neige qui traîne : rouge\nune étoile de travers : rouge" },
      indices: [
        "Deux étapes, deux tirets, deux <code>run</code>.",
        "La seconde a besoin d'une option, pour ne faire que regarder.",
        "<code>--check</code>, après <code>format</code>."
      ],
      reussite: "Verte. On ne parlera plus jamais des guillemets, le dimanche soir. Mlle Virgule range sa règle dans un tiroir. Puis elle la ressort : on ne sait jamais."
    }
  ],
  fin: "« Et nous ? » dit Rosée. Elle a dessiné vingt-quatre cases, une par heure. « Chacun coche ce qu'il a déjà vu. » On rit. On coche. De neuf heures du soir à six heures du matin : plein. De sept heures du matin à huit heures du soir, il n'y a aucune croix. Pas une.",
  acquis: "Tu sais mettre une machine au ménage, lancer deux contrôles à la fois, et empêcher un projet de reculer.",
  suite: "Un million de jours livrés, et personne, ici, n'en a jamais vu un seul. On dort. On a toujours dormi. « Je m'appelle Matin », dit Mme Matin, au bout d'un moment. Elle regarde au fond de sa tasse. « Et je ne sais pas du tout à quoi cela ressemble. »"
};
