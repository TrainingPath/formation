/* Leçon 3 — « L'adresse est à l'intérieur », épisode 3 : retrouver un conteneur arrêté, lire ses logs, arrêté n'est pas supprimé, le relancer.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Où est passée la lampe ?",
  decor: "colis-foret",
  decorFin: "colis-cle",
  avant: "Une caisse rouge, dont l'adresse est à l'intérieur. Et, cent pas derrière, une vieille dame, avec une chaise sur le dos.",
  debut: "Jeudi, forêt de Bois-Sans-Fin, sept heures du soir. Il fait noir comme dans une caisse. Ce matin, Tison avait allumé la lampe, et l'avait appelée <code>lampe</code>. Il demande à Docker ce qui tourne en ce moment. Rien. « On me l'a volée ! » dit-il. Et il souffle dans son sifflet, très fort, au cas où.",
  but: "Retrouver ce qui ne tourne plus, savoir pourquoi, et le rallumer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une caisse arrêtée n'est pas une caisse disparue. Elle est là, dans le noir, quelque part sous une aile de Plume. Encore faut-il demander la bonne liste.",
      demande: "Quelle commande la montre ?",
      montre: ["@ | grep lampe"],
      choix: [
        { t: "docker ps", non: "Celle-là ne montre que ce qui tourne. C'est ce que Tison a fait." },
        { t: "docker images", non: "Ça, ce sont les moules. On cherche une caisse." },
        { t: "docker ps -a", oui: true },
        { t: "docker logs", non: "Les logs de qui ? Il faut d'abord savoir qui est là." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker build -q -t cuivre - > /dev/null 2>&1 <<'FIN'", "FROM alpine", "RUN printf '#!/bin/sh\\necho \"allumée\"\\necho \"huile : 2 doigts\"\\necho \"huile : 1 doigt\"\\necho \"panne sèche\"\\nexit 1\\n' > /usr/bin/bruler && chmod +x /usr/bin/bruler", "CMD [\"bruler\"]", "FIN", "docker run -d --name lampe cuivre > /dev/null", "sleep 1", "@ > trouve", "echo \"retrouvée\""], sortie: "retrouvée" },
      indices: [
        "Il faut la liste de tout le monde, pas seulement de ceux qui sont debout.",
        "Une lettre de plus, derrière <code>ps</code>.",
        "« Tous », en anglais : <em>all</em>."
      ],
      reussite: "« Exited (1), il y a trois heures. » Elle n'a pas été volée. Elle s'est éteinte toute seule, au milieu de l'après-midi, sans déranger personne.",
      trouve: "<code>docker ps</code> : ce qui tourne. <code>docker ps -a</code> : tout, même ce qui est arrêté."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pourquoi ? Elle seule le sait. Tout ce qu'une caisse dit à voix haute, Docker le note. Depuis ce matin, la lampe a dit quatre choses, dans cet ordre.",
      demande: "Que montre cette commande ?",
      montre: ["# allumée", "# huile : 2 doigts", "# huile : 1 doigt", "# panne sèche", "", "docker logs --tail 2 lampe"],
      reponses: ["huile : 1 doigt\npanne sèche"],
      faux: [
        { t: "allumée\nhuile : 2 doigts", non: "Ça, c'est le début. <code>--tail</code>, c'est la queue." },
        { t: "panne sèche", non: "C'est bien la fin. Mais on en a demandé deux." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker build -q -t cuivre - > /dev/null 2>&1 <<'FIN'", "FROM alpine", "RUN printf '#!/bin/sh\\necho \"allumée\"\\necho \"huile : 2 doigts\"\\necho \"huile : 1 doigt\"\\necho \"panne sèche\"\\nexit 1\\n' > /usr/bin/bruler && chmod +x /usr/bin/bruler", "CMD [\"bruler\"]", "FIN", "docker run -d --name lampe cuivre > /dev/null", "sleep 1", "@"] },
      indices: [
        "<em>Tail</em> : la queue, en anglais.",
        "On ne garde que les dernières lignes. Combien ?",
        "L'avant-dernière, puis la dernière."
      ],
      reussite: "Panne sèche. C'est tout bête. Tison rougit un peu : hier soir, pour les frites, il lui avait emprunté un peu d'huile.",
      trouve: "<code>docker logs --tail 5 nom</code> : ce que le conteneur a dit en dernier."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant qu'on la range, la vieille dame avait laissé un mot à l'intérieur de la lampe. Depuis, on l'a arrêtée. Puis rallumée. « Il n'y est sûrement plus », dit Tison.",
      demande: "Qu'affiche la dernière ligne ?",
      montre: ["docker exec lampe sh -c 'echo \"merci\" > /mot'", "docker stop lampe", "docker start lampe", "docker exec lampe cat /mot"],
      reponses: ["merci"],
      faux: [
        { t: "rien", non: "On l'a arrêtée, on ne l'a pas effacée. Ce qu'on y a posé y est encore." },
        { t: "lampe", non: "<code>cat</code> montre ce qu'il y a dans le fichier, pas le nom de la caisse." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker run -d --name lampe alpine sleep 600 > /dev/null", "docker() { case $1 in stop) command docker stop -t 0 $2 > /dev/null;; start) command docker start $2 > /dev/null;; *) command docker \"$@\";; esac; }", "@"] },
      indices: [
        "<code>stop</code> et <code>rm</code> ne sont pas la même chose.",
        "S'arrêter, c'est dormir. On se réveille avec ses poches pleines.",
        "Le mot est toujours dans <code>/mot</code>."
      ],
      reussite: "« Merci. » Une écriture penchée, soignée. En dessous, plus petit : « Dites à la grande qu'elle peut manger, elle aussi. » Tison lit tout haut. Plume fait semblant de regarder un arbre.",
      trouve: "Arrêté n'est pas supprimé : <code>start</code> relance le même conteneur, avec tout ce qu'il contenait."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison a rendu l'huile. La caisse est toujours là, éteinte, avec son nom : <code>lampe</code>. On ne veut pas d'une lampe neuve. On veut celle-là.",
      demande: "En deux commandes : rallume-la ; puis lis ses trois dernières lignes.",
      reponses: ["docker start lampe\ndocker logs --tail 3 lampe", "docker restart lampe\ndocker logs --tail 3 lampe"],
      faux: [
        { t: "docker run lampe\ndocker logs --tail 3 lampe", non: "<code>run</code> fabrique une caisse neuve, à partir d'une image. Et aucune image ne s'appelle « lampe »." },
        { t: "docker exec lampe\ndocker logs --tail 3 lampe", non: "<code>exec</code> entre dans une caisse qui tourne. Celle-ci dort." },
        { t: "docker start lampe\ndocker logs lampe", non: "Là, elle te raconte toute sa vie. On n'a demandé que la fin." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker build -q -t cuivre - > /dev/null 2>&1 <<'FIN'", "FROM alpine", "CMD [\"sh\", \"-c\", \"for i in 1 2 3 4; do echo \\\"flamme $i\\\"; done; sleep 600\"]", "FIN", "docker run -d --name lampe cuivre > /dev/null", "sleep 1", "docker stop -t 0 lampe > /dev/null", "docker() { command docker \"$@\"; sleep 1; }", "@", "unset -f docker", "docker inspect lampe --format 'allumée : {{.State.Running}}'"], sortie: "lampe\nflamme 2\nflamme 3\nflamme 4\nallumée : true" },
      indices: [
        "Elle existe déjà. Il ne faut ni la créer, ni entrer dedans : seulement la réveiller.",
        "<code>start</code>, et son nom. Ensuite, on écoute ce qu'elle dit.",
        "La seconde commande est celle de tout à l'heure, avec un autre nombre."
      ],
      reussite: "Une flamme, deux flammes, et les arbres reculent de trois pas. Il y a une souche, au bord du chemin. Et quelqu'un, assis dessus, qui n'y était pas."
    }
  ],
  fin: "C'est un monsieur maigre. Il porte une clé autour du cou, longue comme le bras. « Elle ouvre quoi ? demande Tison. — Ma porte. — Elle est loin, votre porte ? » Le monsieur, qui s'appelle M. Targette, regarde la clé, puis le noir, tout autour. « Je ne sais pas très bien », dit-il.",
  acquis: "Tu sais retrouver un conteneur arrêté, l'écouter, et le relancer sans rien perdre.",
  suite: "Il marche avec la vieille dame, maintenant, cent pas derrière. Cette nuit, tu te réveilles. Plume est debout au milieu du chemin, une patte en l'air : elle attend qu'une musaraigne ait fini de traverser. Vingt minutes. Et puis, quand elle croit que tout le monde dort, elle pleure."
};
