/* Leçon 16 — « L'adresse est à l'intérieur », épisode 16 : root par défaut, USER trop tôt, un mur qu'on ne peut plus écrire, --chown et USER.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Le capitaine a vu",
  decor: "colis-minuit",
  decorFin: "colis-capitaine",
  avant: "Vingt et un enfants ont écrit une ligne chacun. On n'en enlève pas une. Alors, tout le monde a tiré sur la corde, même les Curieux.",
  debut: "Mercredi, minuit. Le capitaine Coup-d'Œil n'en peut plus. Dix jours qu'il regarde cette caisse. « Juste un coup d'œil », supplie-t-il, dans le noir, tout seul. Et il entre. C'est facile : dans ce campement, toutes les caisses ont le passe-partout du directeur. Personne ne l'avait demandé. C'était comme ça.",
  but: "Ne donner à une caisse que les droits dont elle a besoin.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Au matin, on cherche comment il a fait. Rien n'est forcé. Tu demandes à l'abri sous quel nom il travaille. La recette n'en parle pas. Personne n'a jamais choisi.",
      demande: "Que répond-il ?",
      montre: ["docker run -d --name abri abri:0.2", "docker exec abri whoami"],
      reponses: ["root"],
      faux: [
        { t: "abri", non: "C'est le nom de la caisse. On demande qui travaille dedans." },
        { t: "user", non: "Un simple visiteur ? Ce serait trop beau. Quand personne ne choisit, c'est l'autre." },
        { t: "personne", non: "Il y a toujours quelqu'un. Et quand on ne dit pas qui, c'est le plus puissant de tous." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t abri:0.2 - > /dev/null 2>&1", "docker() { if [ $1 = run ]; then command docker \"$@\" > /dev/null; else command docker \"$@\"; fi; }", "@"] },
      indices: [
        "Sous Linux, un seul compte a tous les droits.",
        "Si la recette ne dit rien, c'est lui.",
        "Quatre lettres. En français : la racine."
      ],
      reussite: "Le directeur en personne, pour garder un abri de jardin. Avec toutes les clés du royaume à la ceinture. Et il ronfle.",
      trouve: "Si la recette ne dit rien, le programme d'un conteneur tourne en <code>root</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut arranger cela tout de suite. « Un simple campeur, voilà ce qu'il faut ! » Il l'écrit dans la recette. Docker s'arrête au milieu : <em>Permission denied</em>.",
      demande: "Quelle ligne vient trop tôt ?",
      montre: ["# Dockerfile", "FROM python:3.14-slim", "RUN useradd campeur", "USER campeur", "RUN mkdir /abri", "CMD [\"ls\", \"-d\", \"/abri\"]"],
      choix: [
        { t: "FROM python:3.14-slim", non: "Il faut bien commencer par quelque chose." },
        { t: "RUN useradd campeur", non: "Il faut qu'il existe avant qu'on l'appelle. Elle est à sa place." },
        { t: "USER campeur", oui: true },
        { t: "CMD [\"ls\", \"-d\", \"/abri\"]", non: "La dernière ligne est la dernière. Docker n'y est même pas arrivé." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, corrige: "# USER campeur : tout en bas", dans: ["@", "# terminal", "docker build -q -t abri:0.3 . > /dev/null 2>&1", "docker run --rm abri:0.3"], sortie: "/abri" },
      indices: [
        "Qui a le droit de creuser un dossier à la racine ?",
        "Qui est en train de travailler, à ce moment-là ?",
        "Une fois la main passée, tout ce qui suit se fait sans les clés."
      ],
      reussite: "Il a donné la pelle au campeur avant d'avoir creusé. On fait les gros travaux d'abord. On passe la main à la fin.",
      trouve: "Après <code>USER</code>, tout se fait avec les petits droits. On le met une fois les travaux finis."
    },
    {
      type: "toucher", code: true,
      recit: "« Et s'il écrit sur les murs ? » dit la maire. On peut les rendre inscriptibles par personne : <code>read_only</code>. Mais l'abri a besoin d'un brouillon, dans <code>/tmp</code>. Un seul.",
      demande: "Quelle ligne lui rend son brouillon, et rien d'autre ?",
      montre: ["# compose.yaml", "services:", "  abri:", "    image: abri:0.4", "    read_only: true", "    @"],
      choix: [
        { t: "cap_drop: [ALL]", non: "Celle-là retire encore des droits. C'est une bonne idée, mais ce n'est pas un brouillon." },
        { t: "privileged: true", non: "Toutes les clés du royaume, pour une feuille de papier. Et le mur reste fermé." },
        { t: "tmpfs: [/tmp]", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# terminal", "printf 'FROM alpine\\nCMD [\"sh\", \"-c\", \"echo vu > /tmp/mot && echo le brouillon marche; echo vu > /mur || echo le mur résiste\"]\\n' | docker build -q -t abri:0.4 - > /dev/null 2>&1", "docker compose up > /dev/null 2>&1", "docker compose logs --no-log-prefix abri 2>&1 | grep -v \"Read-only\""], sortie: "le brouillon marche\nle mur résiste" },
      indices: [
        "Deux de ces lignes parlent de pouvoirs. Une seule parle d'un endroit.",
        "Le brouillon est temporaire. Cela se lit dans son nom.",
        "<code>/tmp</code> est écrit quelque part."
      ],
      reussite: "Un brouillon, en mémoire, qui s'efface tout seul. Et des murs où même un capitaine ne peut pas écrire « j'étais là ».",
      trouve: "<code>read_only: true</code> ferme tout. <code>tmpfs</code> rouvre un coin, en mémoire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La vraie recette, maintenant. Le campeur existe. Il tiendra un cahier de garde, <code>garde.txt</code>, qui est dans ton dossier : il faut donc que tout soit à lui. Attention, <code>COPY</code> donne tout au directeur, si l'on ne précise rien.",
      demande: "En deux lignes : copie le dossier ici, au nom de <code>campeur</code>, utilisateur et groupe ; puis passe-lui la main.",
      montre: ["# Dockerfile", "FROM python:3.14-slim", "WORKDIR /abri", "RUN useradd campeur", "@", "CMD [\"python\", \"garde.py\"]"],
      reponses: ["COPY --chown=campeur:campeur . .\nUSER campeur", "USER campeur\nCOPY --chown=campeur:campeur . ."],
      faux: [
        { t: "COPY . .\nUSER campeur", non: "Il prend la garde, il ouvre le cahier : <em>Permission denied</em>. Le cahier est au directeur." },
        { t: "COPY --chown=campeur:campeur . .", non: "Tout est à lui. Mais c'est encore le directeur qui monte la garde." },
        { t: "USER campeur\nCOPY . .", non: "<code>COPY</code> se moque bien de savoir qui travaille : sans précision, tout est au directeur." }
      ],
      preuve: { lang: "dockerfile", options: { seul: true }, dans: ["@", "# garde.txt", "mardi : rien", "# garde.py", "import getpass", "with open(\"garde.txt\", \"a\") as cahier:", "    cahier.write(\"mercredi : un capitaine\\n\")", "print(\"de garde :\", getpass.getuser())", "# terminal", "docker build -q -t abri:0.5 . > /dev/null 2>&1", "docker run --rm abri:0.5 2>&1 | tail -n 1"], sortie: "de garde : campeur" },
      indices: [
        "Une option de <code>COPY</code> change le propriétaire, en anglais <em>change owner</em>.",
        "<code>--chown=</code>, puis l'utilisateur, deux-points, le groupe.",
        "Et la seconde ligne, c'est celle que Tison avait mise trop tôt."
      ],
      reussite: "Le directeur rend ses clés, et s'en va, soulagé. À sa place, un campeur, avec un cahier. Il écrit : « Mercredi : un capitaine. » Et puis il lève les yeux."
    }
  ],
  fin: "Le capitaine est assis devant la caisse rouge. Elle est refermée. Il est blanc comme un drap. « Vous avez vu ? » dit Tison. Il fait oui de la tête. Il cherche ses mots, longtemps. « Il y a une place. Une fontaine. Des lampes aux fenêtres. Et il n'y a personne. »",
  acquis: "Tu sais retirer à une caisse les droits dont elle n'a pas besoin, et lui laisser juste de quoi travailler.",
  suite: "Il tend sa longue-vue à Tison. « Je ne veux plus regarder. Je veux que ça s'ouvre. — Et l'adresse ? dis-tu. Elle était à l'intérieur ! » Le capitaine se fige. Il se frappe le front, très fort. Il avait tout regardé. Les lampes, la fontaine, les pavés. Tout, sauf ça."
};
