/* Leçon 19 — « Le client d'en bas », épisode 19 : la mise en service dans l'ordre, trois échecs de suite, le numéro de version, la ligne test du healthcheck.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le client d'en bas",
  titre: "Ping",
  decor: "bas-cuillere",
  decorFin: "bas-couvercle",
  avant: "L'adresse, sur la lettre, c'était la nôtre. Et là-haut, des bateaux flottent, la coque vers nous.",
  debut: "1 900 brasses. On s'arrête juste sous la lumière. « On n'ouvre pas comme ça, dit le capitaine. On essaie d'abord. » Il donne un coup de cuillère sur la coque. <em>Ping.</em> On écoute. Rien. <em>Ping.</em> Rien. Et puis, tout près, de l'autre côté, quelqu'un tape à son tour. <em>Ping.</em>",
  but: "Répéter, prendre le pouls, et seulement ensuite ouvrir.",
  etapes: [
    {
      type: "ordonner",
      recit: "On pourrait ouvrir d'un coup. On pourrait aussi essayer d'abord là où cela ne noie personne. Cet endroit-là s'appelle <em>staging</em> : la répétition. Même décor, mêmes lumières, pas de public.",
      demande: "Range la mise en service, de la répétition au grand jour.",
      morceaux: ["Déployer en répétition", "Vérifier qu'elle est en bonne santé", "L'essayer comme le ferait un client", "Poser l'étiquette de version", "Déployer pour de vrai", "Prendre le pouls, une dernière fois"],
      indices: [
        "On ne pose une étiquette que sur ce qu'on a essayé.",
        "Avant d'essayer, on vérifie que cela respire.",
        "Et une fois en place, on ne s'en va pas sans avoir regardé."
      ],
      reussite: "Répéter, regarder, essayer, étiqueter, ouvrir, regarder encore. « Et si ça tourne mal ? demande Tison. — On remet la version d'avant », dit le capitaine. Il l'a gardée.",
      trouve: "La répétition d'abord. Une étiquette de version ouvre la vraie porte."
    },
    {
      type: "ecrire",
      recit: "Le pouls, Docker le prend tout seul. Il pose la même question, à intervalles réguliers. Un raté, ce n'est rien. Plusieurs de suite, et il déclare le patient malade. Ici, la réponse est toujours non.",
      demande: "Au bout de combien de secondes, à peu près ? En chiffres.",
      montre: ["services:", "  cale:", "    image: alpine:3.22", "    command: sleep 60", "    healthcheck:", "      test: [\"CMD\", \"false\"]", "      interval: 2s", "      retries: 3"],
      reponses: ["6"],
      faux: [
        { t: "2", non: "C'est le temps entre deux questions. Au premier raté, il attend encore." },
        { t: "3", non: "C'est le nombre de ratés qu'il lui faut. Et entre deux, il patiente." },
        { t: "60", non: "Il dort soixante secondes. Il sera déclaré malade bien avant d'avoir fini sa nuit." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# terminal", "docker compose up -d > /dev/null 2>&1", "debut=$(date +%s); while [ \"$(docker inspect -f '{{.State.Health.Status}}' \"$(docker compose ps -aq cale)\")\" != unhealthy ]; do sleep 0.2; done", "duree=$(( $(date +%s) - debut )); [ $duree -ge 5 ] && [ $duree -le 9 ] && echo 6 || echo \"$duree secondes\""], sortie: "6" },
      indices: [
        "Une question toutes les deux secondes.",
        "Trois ratés d'affilée.",
        "Trois fois deux."
      ],
      reussite: "Six secondes. Pas au premier faux pas : tout le monde a le droit de bafouiller. Mais trois fois de suite, on n'ouvre pas. Le capitaine compte entre ses coups de cuillère.",
      trouve: "<code>interval</code> et <code>retries</code> : on ne déclare malade qu'après plusieurs échecs de suite."
    },
    {
      type: "ecrire",
      recit: "Il faut une étiquette. La boutique tourne en <code>v1.4.2</code>. On répare un hublot, et l'on publie. Puis Cresson ajoute la location d'arrosoirs : tout ce qui marchait avant marche encore. On publie de nouveau.",
      demande: "Quelle étiquette pose-t-on cette fois ?",
      reponses: ["v1.5.0", "1.5.0"],
      faux: [
        { t: "v1.4.4", non: "Le hublot, oui, c'était une réparation. Mais les arrosoirs, c'est une nouveauté." },
        { t: "v1.5.3", non: "Quand le nombre du milieu avance, celui de droite repart de zéro." },
        { t: "v2.0.0", non: "Ce serait pour un changement qui casse quelque chose. Ici, tout marche encore." },
        { t: "v1.4.3", non: "C'était l'étiquette du hublot. Il s'est passé autre chose depuis." }
      ],
      indices: [
        "Majeur, mineur, correctif. Trois nombres, trois sortes de changements.",
        "La réparation : <code>v1.4.3</code>. Et ensuite, une nouveauté.",
        "Celui du milieu avance, et le dernier retombe à zéro."
      ],
      reussite: "Un coup d'œil au numéro, et l'on sait à quoi s'attendre : du neuf, rien de cassé. Cresson dessine un arrosoir sur l'étiquette. Ce n'est pas prévu par la norme.",
      trouve: "MAJEUR casse, MINEUR ajoute, CORRECTIF répare. Et ce qui est à droite repart de zéro."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et la cale, elle répond ? <code>mysqladmin ping</code> le lui demande. Docker veut la commande en liste, un mot par case, avec <code>CMD</code> dans la première.",
      demande: "Écris la ligne <code>test</code> : un ping de mysqladmin, à l'adresse 127.0.0.1, donnée par l'option <code>-h</code>.",
      montre: ["services:", "  cale:", "    image: mysql:8.4", "    environment: { MYSQL_ROOT_PASSWORD: cale }", "    healthcheck:", "      @", "      interval: 2s", "      retries: 40"],
      reponses: ["test: [\"CMD\", \"mysqladmin\", \"ping\", \"-h\", \"127.0.0.1\"]", "test: [\"CMD\", \"mysqladmin\", \"ping\", \"-h127.0.0.1\"]", "test: [\"CMD\", \"mysqladmin\", \"-h\", \"127.0.0.1\", \"ping\"]"],
      faux: [
        { t: "test: [\"mysqladmin\", \"ping\", \"-h\", \"127.0.0.1\"]", non: "La première case dit comment lire le reste. Docker attend un mot de trois lettres." },
        { t: "test: [\"CMD\", \"mysqladmin ping -h 127.0.0.1\"]", non: "Tout dans la même case ? Il cherche un programme qui porterait ce nom-là, espaces comprises." },
        { t: "test: \"CMD\", \"mysqladmin\", \"ping\", \"-h\", \"127.0.0.1\"", non: "Une liste a ses crochets." }
      ],
      preuve: { lang: "compose", dans: ["# compose.yaml", "@", "# terminal", "docker compose up -d --wait --wait-timeout 120 > /dev/null 2>&1 && echo \"en bonne santé\" || echo \"on n'ouvre pas\""], sortie: "en bonne santé" },
      indices: [
        "Entre crochets, chaque mot a ses guillemets.",
        "D'abord <code>\"CMD\"</code>, puis le programme, puis ce qu'on lui demande.",
        "L'option et l'adresse, à la fin : deux cases de plus."
      ],
      reussite: "<em>healthy.</em> La cale répond. Les contrôles sont verts, la répétition est finie, l'étiquette est posée. Dehors, quelqu'un tape encore, plus fort. Mme Embellie prend le volant du couvercle à deux mains."
    }
  ],
  fin: "Un quart de tour. Encore un. <em>Pschit.</em> Pas d'eau. De l'air. Un rond de lumière grise. Tison passe le museau, les yeux fermés. Et, sur son nez, une goutte. Puis deux. Puis cent. « Ce n'est pas la mer », dit Cresson. Il a déjà la tête dehors, et la langue tirée. « Il pleut. »",
  acquis: "Tu sais répéter avant d'ouvrir, prendre le pouls d'un service, et numéroter une version.",
  suite: "Un ciel. Un port. Des toits, des gouttières, un chat trempé. Sur le quai, un petit monsieur, mouillé comme une soupe, tape sur la coque avec ses clés. Il n'a qu'une chaussette. À rayures. « Vous voilà ! dit-il. Entrez, entrez, ne restez pas dehors ! Vous venez de si <em>bas</em> ! »"
};
