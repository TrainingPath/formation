/* Leçon 19 — « L'adresse est à l'intérieur », épisode 19 : la mémoire tue, le processeur ralentit, une boucle de crash, les limites et le redémarrage.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "On n'a pas voulu vous réveiller",
  decor: "colis-champ",
  decorFin: "colis-panneau",
  avant: "Ce n'était pas un caillou. C'était le coq d'un clocher. Plume le porte dans sa patte depuis le premier novembre. « Ne leur dis pas. »",
  debut: "Samedi. Plume s'est arrêtée au milieu d'un champ. Elle ne repart plus. Ce ne sont pas les caisses : elle en a porté dix fois plus. « Il y a une limite, dis-tu à Tison. Pour tout le monde. Quand on ne la fixe pas, on la découvre. » Toi aussi, tu portes quelque chose, depuis hier.",
  but: "Dire à chaque caisse jusqu'où elle peut aller, et ce qui se passe après.",
  etapes: [
    {
      type: "toucher",
      recit: "Le four neuf avait droit à soixante-quatre mégas de mémoire. Tu l'as retrouvé éteint. Il n'a pas dit un mot. Pas une plainte dans ses journaux. Tu lis sa fiche.",
      demande: "Que lui est-il arrivé ?",
      montre: ["docker run --name four -m 64m four:2.0", "docker inspect four --format '{{.State.ExitCode}} {{.State.OOMKilled}}'", "# 137 true"],
      choix: [
        { t: "Il a fini de cuire, et il s'est arrêté", non: "On finit avec un zéro. Pas avec un 137." },
        { t: "Il allait trop vite, on l'a ralenti", non: "Ralentir, c'est pour le processeur. On n'en meurt pas." },
        { t: "Il a voulu plus que sa part de mémoire : on l'a coupé net", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM python:3.14-slim\\nCMD [\"python\", \"-c\", \"x = bytearray(300_000_000)\"]\\n' | docker build -q -t four:2.0 - > /dev/null 2>&1", "docker() { command docker \"$@\" || true; [ \"$1\" = run ] || return 0; for i in 1 2 3 4 5; do sleep 1; command docker inspect four | grep -q '\"OOMKilled\": true' && break; command docker start -a four || true; done; }", "@"], sortie: "137 true" },
      indices: [
        "Le second mot de la réponse est <code>true</code>. De quoi parle-t-il ?",
        "<em>Out of memory</em> : plus de mémoire.",
        "Il n'a pas eu le temps de se plaindre."
      ],
      reussite: "D'un coup, sans un mot. « Il aurait pu le dire, qu'il était à bout », murmure Tison. Au milieu du champ, Plume regarde l'herbe.",
      trouve: "Dépasser sa mémoire : arrêt net, code 137, <code>OOMKilled: true</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le moulin, lui, voudrait tout le processeur. On lui en donne un cinquième. Il grogne, il tourne, il tourne encore. Tu attends qu'il s'arrête, et tu poses la même question.",
      demande: "Que dit sa fiche ?",
      montre: ["docker run --name moulin --cpus 0.2 moulin:1.0", "docker inspect moulin --format '{{.State.ExitCode}} {{.State.OOMKilled}}'"],
      reponses: ["0 false"],
      faux: [
        { t: "137 true", non: "Ça, c'était la mémoire : on ne peut pas la partager, elle est prise ou elle ne l'est pas. Le processeur, on attend son tour." },
        { t: "1 false", non: "Il n'a rien raté. Il a seulement pris son temps." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"sh\", \"-c\", \"i=0; while [ $i -lt 150000 ]; do i=$((i+1)); done\"]\\n' | docker build -q -t moulin:1.0 - > /dev/null 2>&1", "@"] },
      indices: [
        "Un cinquième du processeur, c'est cinq fois plus long. Est-ce que c'est grave ?",
        "Il est allé au bout de son travail. Avec quel chiffre finit-on, quand tout va bien ?",
        "Deux mots : ce chiffre, puis <code>true</code> ou <code>false</code>."
      ],
      reussite: "Cinq fois plus long, et toute la farine est là. On peut aller lentement. Il fallait seulement que quelqu'un le lui permette.",
      trouve: "Dépasser son processeur : on est ralenti, pas arrêté."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le réveil a la consigne de repartir s'il tombe, trois fois au plus. Or il tombe à chaque fois : il lui manque un ressort. Tu comptes les cocoricos. Plume sursaute à chacun.",
      demande: "Combien en entend-on, en tout ?",
      montre: ["docker run -d --name reveil --restart on-failure:3 alpine sh -c \"echo cocorico; exit 1\"", "sleep 5", "docker logs reveil | grep -c cocorico"],
      reponses: ["4"],
      faux: [
        { t: "3", non: "Trois fois où il <em>repart</em>. Et la première fois, il ne repartait pas : il partait." },
        { t: "1", non: "Il a une consigne. Il se relève." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker() { if [ $1 = run ]; then command docker \"$@\" > /dev/null; else command docker \"$@\"; fi; }", "@"] },
      indices: [
        "Il chante, il tombe. Cela fait déjà combien ?",
        "Ensuite, il a droit à trois nouveaux essais.",
        "Un, et puis trois."
      ],
      reussite: "Le relancer ne répare rien. On pourrait continuer comme cela toute la vie. « Il faut lui remettre son ressort », dit Tison. Et toi : « Il faut lui demander ce qui manque. »",
      trouve: "Relancer n'est pas réparer. Si la cause reste, on tombe en boucle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu fixes les limites du village : 512 mégas de mémoire, un processeur, et qu'il se relève toujours, sauf si c'est toi qui l'arrêtes. Une limite, ce n'est pas une punition. C'est une permission de s'arrêter.",
      demande: "Écris ces trois lignes, dans cet ordre.",
      montre: ["# compose.yaml", "services:", "  village:", "    image: village:1.1.0", "    @"],
      reponses: ["mem_limit: 512m\ncpus: \"1.0\"\nrestart: unless-stopped", "mem_limit: 512m\ncpus: 1.0\nrestart: unless-stopped", "mem_limit: 512m\ncpus: 1\nrestart: unless-stopped"],
      faux: [
        { t: "mem_limit: 512\ncpus: \"1.0\"\nrestart: unless-stopped", non: "Cinq cent douze quoi ? Sans unité, ce sont des octets. On n'y logerait pas une fourmi." },
        { t: "memory: 512m\ncpus: \"1.0\"\nrestart: unless-stopped", non: "Compose ne connaît pas ce mot-là, ici. Cherche une limite de mémoire." },
        { t: "mem_limit: 512m\ncpus: \"1.0\"\nrestart: on-failure", non: "Celle-là ne le relève que s'il échoue. Et s'il s'en va avec un zéro ?" }
      ],
      preuve: { lang: "compose", options: { seul: true }, dans: ["@", "# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t village:1.1.0 - > /dev/null 2>&1", "docker compose up -d > /dev/null 2>&1", "docker inspect $(docker compose ps -q village) --format '{{.HostConfig.Memory}} {{.HostConfig.NanoCpus}} {{.HostConfig.RestartPolicy.Name}}' 2> /dev/null"], sortie: "536870912 1000000000 unless-stopped" },
      indices: [
        "Le premier mot dit « limite de mémoire », dans l'autre sens, et en abrégé.",
        "<code>mem_limit:</code>, puis <code>cpus:</code>, puis <code>restart:</code>.",
        "Pour la dernière, c'est la consigne du gardien du pont."
      ],
      reussite: "Tu l'as dit assez fort. Plume a levé la tête. Elle a regardé le plan, elle t'a regardé. Et puis, tout doucement, elle s'est retournée."
    }
  ],
  fin: "Elle ouvre la patte. Le coq tombe dans l'herbe, devant deux cents personnes. « C'est moi, dit Plume. Votre village. C'est moi qui me suis couchée dessus. » Le silence dure longtemps. « On sait, dit Mme Perron. — Depuis quand ? — Depuis le premier matin. Vous dormiez encore. »",
  acquis: "Tu sais donner des limites à un conteneur, et lire sur sa fiche s'il les a dépassées.",
  suite: "« Et vous n'avez rien dit ? — On n'a pas voulu vous réveiller. » Plume les regarde, l'un après l'autre. « Il y avait un panneau, dit-elle, toute petite. C'était écrit : Bon-Repos. — C'est le nom du village », dit le facteur. Et deux cents personnes se mettent à rire."
};
