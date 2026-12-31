/* Leçon 18 — « L'adresse est à l'intérieur », épisode 18 : du plus doux au plus indiscret, la sortie standard, le bon champ d'inspect, logs et exec.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Le caillou",
  decor: "colis-patte",
  decorFin: "colis-coq",
  avant: "Deux cents personnes ont passé le Gouffre sur un fil. Plume avait mis ses mains dessous. Depuis, elle boite de plus en plus.",
  debut: "Vendredi. « Ce n'est rien, dit Plume. Un caillou. » Elle ne veut pas qu'on regarde. Ce matin, le four aussi fait un drôle de bruit. « On ne va pas l'ouvrir, dis-tu. On va l'observer. De loin, d'abord. Et puis on s'approche, une question à la fois, sans rien casser. » Tu ne parles pas seulement du four.",
  but: "Comprendre ce qui ne va pas, sans rien casser.",
  etapes: [
    {
      type: "ordonner",
      recit: "« On demande d'abord si elle est debout, dis-tu. Ensuite, on l'écoute. Ensuite, on lit sa fiche. Ensuite, on la pèse. Et seulement à la fin, on entre. »",
      demande: "Range les commandes, de la plus douce à la plus indiscrète.",
      morceaux: ["docker ps", "docker logs four", "docker inspect four", "docker stats --no-stream four", "docker exec four env"],
      intrus: [
        { t: "docker rm -f four", non: "Celle-là ne pose pas de question. Elle jette le four, et la réponse avec." }
      ],
      indices: [
        "<code>ps</code> montre qui est debout. <code>exec</code> entre dans la caisse.",
        "Écouter, c'est <code>logs</code>. La fiche, c'est <code>inspect</code>.",
        "Une de ces commandes n'observe rien du tout. Laisse-la dehors."
      ],
      reussite: "Tison voulait commencer par un grand coup de pied. « Cela marche, parfois. — Et après, dis-tu, on ne sait plus rien. »",
      trouve: "<code>ps</code>, <code>logs</code>, <code>inspect</code>, <code>stats</code>, <code>exec</code> : du plus doux au plus indiscret."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On écoute. Le four a deux façons de parler : il dit certaines choses tout haut, et il en note d'autres, dans un carnet, au fond.",
      demande: "Qu'entend-on ?",
      montre: ["# four.sh", "echo \"il fait chaud\"", "echo \"la voûte craque\" > /carnet", "sleep 600", "", "# terminal", "docker run -d --name four four:1.4", "docker logs four"],
      reponses: ["il fait chaud"],
      faux: [
        { t: "la voûte craque", non: "C'est le plus important, et il ne l'a pas dit. Il l'a noté, au fond du four, là où personne ne va." },
        { t: "il fait chaud\nla voûte craque", non: "Docker n'entend que ce qui est dit tout haut. Le chevron, lui, envoie tout dans un carnet." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# Dockerfile", "FROM alpine", "COPY four.sh /four.sh", "CMD [\"sh\", \"/four.sh\"]", "# terminal", "docker build -q -t four:1.4 . > /dev/null 2>&1", "docker() { if [ $1 = run ]; then command docker \"$@\" > /dev/null; sleep 1; else command docker \"$@\"; fi; }", "@"] },
      indices: [
        "Une de ces deux lignes a un chevron.",
        "Ce qui part dans un fichier ne s'entend pas.",
        "Il ne dit qu'une chose, et elle n'est pas inquiétante."
      ],
      reussite: "« Tout va bien », traduit Tison. Mais tu regardes Plume. Elle aussi, elle dit tout haut des choses qui ne sont pas inquiétantes.",
      trouve: "Docker ne recueille que la sortie standard. Ce qui part dans un fichier, il ne l'entend pas."
    },
    {
      type: "toucher", code: true,
      recit: "Pendant que vous discutiez, la caisse à lessive s'est arrêtée. Un accident, ou la fin du travail ? Le chiffre qu'elle a laissé le dira. Il est sur sa fiche.",
      demande: "Que demander à la fiche ?",
      montre: ["docker inspect lessive --format '{{.State.@}}'"],
      choix: [
        { t: "Status", non: "« exited ». Elle s'est arrêtée, on le voit bien. Mais pas comment." },
        { t: "ExitCode", oui: true },
        { t: "Health.Status", non: "Personne ne lui a mis de sonde. Elle n'a pas de santé, officiellement." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker run --name lessive alpine sh -c \"exit 3\" || true", "@ 2> /dev/null"], sortie: "3" },
      indices: [
        "On cherche un chiffre.",
        "Zéro, tout va bien. Autre chose, il s'est passé quelque chose.",
        "« Le code de sortie », en anglais."
      ],
      reussite: "Trois. « C'est grave, trois ? » Il y avait une chaussette dans le tambour. Une seule. On connaît la chaussette.",
      trouve: "<code>docker inspect … --format</code> sort une seule ligne de la fiche : <code>.State.ExitCode</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Retour au four. Tu veux relire ce qu'il a dit en dernier, mais pas toute sa vie. Et puis, maintenant qu'on est tout près, entrer, une seconde, pour lister ses réglages, tels qu'il les voit.",
      demande: "En deux commandes, sur <code>four</code> : ses dix dernières lignes ; puis <code>env</code>, de l'intérieur.",
      reponses: ["docker logs --tail 10 four\ndocker exec four env", "docker logs -n 10 four\ndocker exec four env"],
      faux: [
        { t: "docker logs four\ndocker exec four env", non: "Il t'a raconté toute sa vie. Il est très bavard." },
        { t: "docker logs --tail 10 four\ndocker run four env", non: "Ça, c'est un autre four, tout neuf. On interroge celui qui fait un drôle de bruit." },
        { t: "docker logs --tail 10 four\nenv", non: "Tu as lu tes propres réglages. Il fallait entrer dans la caisse." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker run -d --name four -e FEU=vif alpine sh -c 'for i in $(seq 40); do echo \"bûche $i\"; done; sleep 600' > /dev/null", "sleep 1", "{", "@", "} > tout 2> /dev/null", "echo \"$(grep -c bûche tout) bûches, $(grep FEU tout)\""], sortie: "10 bûches, FEU=vif" },
      indices: [
        "Tu as déjà lu les dernières lignes d'une lampe, dans la forêt.",
        "<code>--tail</code>, puis combien, puis qui.",
        "Pour faire quelque chose à l'intérieur d'une caisse ouverte : <code>docker exec</code>."
      ],
      reussite: "Un feu trop vif, c'était tout. Le four soupire. Quand tu te retournes, Plume te regarde. Elle a tout écouté, depuis le début, la méthode, les questions, dans l'ordre."
    }
  ],
  fin: "Elle lève la patte. Un tout petit peu. Entre deux griffes, quelque chose brille. Ce n'est pas un caillou. C'est un coq. Un coq doré, tout tordu, comme ceux qu'on met en haut des clochers. « Depuis quand ? » demandes-tu. « Depuis le premier novembre », dit Plume.",
  acquis: "Tu sais observer un conteneur sans le casser, dans l'ordre, une question à la fois.",
  suite: "« Il y avait du brouillard. Je volais depuis trois jours. Je voulais seulement dormir un peu. Je me suis posée. Au matin… » Elle ne finit pas. Elle referme les griffes sur le coq. « Ne leur dis pas. S'il te plaît. Ils m'ont mis une couverture. »"
};
