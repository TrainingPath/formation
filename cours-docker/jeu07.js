/* Leçon 7 — « L'adresse est à l'intérieur », épisode 7 : localhost, c'est soi-même ; ce qu'on écrit dans un conteneur part avec lui ; exec et run ; lancer avec des variables.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Des noms sur les murs",
  decor: "colis-tempete",
  decorFin: "colis-mur",
  avant: "Le capitaine Coup-d'Œil veut savoir ce qu'il y a dans la caisse rouge. Vous aussi. Et une recette d'enfant parle d'une colline, et d'une fontaine.",
  debut: "Lundi, le col du Grand-Courant. La tempête. On déplie l'abri, et l'on s'y serre : Tison, toi, les cinq marcheurs, et trois Curieux, « juste cinq minutes ». Pour passer le temps, chacun écrit son nom sur le mur. La petite fille aussi. Elle s'appelle Noisette. Elle met un petit rond sur le i.",
  but: "Vivre dans une caisse, et découvrir ses deux défauts.",
  etapes: [
    {
      type: "toucher",
      recit: "Il fait faim. La caisse à soupe est ouverte, juste à côté : elle sert au guichet 80. Depuis l'abri, on lui crie : « <code>localhost</code> ! », ce qui veut dire « ici ». Personne ne répond.",
      demande: "À qui parle l'abri ?",
      montre: ["docker exec abri wget -qO- http://localhost:80"],
      choix: [
        { t: "À la soupe : c'est elle qui sert au 80", non: "Elle sert au 80, mais dans sa caisse à elle. Pas dans la tienne." },
        { t: "À la route : <code>localhost</code>, c'est la machine", non: "Ce serait vrai dehors. Mais la question est posée depuis l'intérieur de l'abri." },
        { t: "À lui-même : et chez lui, personne ne sert", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker run -d --name soupe nginx:alpine > /dev/null", "docker run -d --name abri alpine sleep 600 > /dev/null", "sleep 1", "@"], sortie: "", exception: "Connection refused" },
      indices: [
        "Qui prononce le mot « ici » ? Où se trouve-t-il ?",
        "Chaque caisse croit être seule au monde.",
        "Pour une caisse, « ici », c'est sa caisse."
      ],
      reussite: "Il crie dans sa propre soupière, en somme. On ira chercher la soupe à pied. « Un jour, dis-tu, il faudra qu'ils apprennent à s'appeler par leur nom. »",
      trouve: "Dans un conteneur, <code>localhost</code> est le conteneur lui-même. Pas la machine, pas le voisin."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au matin, la tempête est passée. Sept noms sur le mur, dont ceux-ci. On jette la vieille caisse, toute cabossée. Du même moule, on en tire une neuve, pour la prochaine nuit.",
      demande: "Combien de noms reste-t-il sur le mur ?",
      montre: ["docker exec abri sh -c 'echo Noisette >> /mur'", "docker exec abri sh -c 'echo Perron >> /mur'", "docker rm -f abri", "docker run -d --name abri abri:0.2", "docker exec abri sh -c 'wc -l < /mur'"],
      reponses: ["0"],
      faux: [
        { t: "2", non: "Ils étaient écrits dans l'ancienne caisse. Où est-elle, maintenant ?" },
        { t: "1", non: "Tout, ou rien. Une caisse neuve ne sait rien de celle d'avant." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nRUN touch /mur\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t abri:0.2 - > /dev/null 2>&1", "docker run -d --name abri abri:0.2 > /dev/null", "docker() { case $1 in exec) command docker \"$@\";; *) command docker \"$@\" > /dev/null;; esac; }", "@"] },
      indices: [
        "Jeudi, la lampe avait gardé le mot : on l'avait seulement arrêtée.",
        "Cette fois, c'est <code>rm</code>.",
        "La caisse neuve sort du moule. Qu'y a-t-il sur le mur du moule ?"
      ],
      reussite: "Un mur tout blanc. Tison passe la patte dessus. « Il y avait nos noms, dit-il. Il y avait mon dessin. » Il est vraiment désolé.",
      trouve: "Ce qu'on écrit dans un conteneur disparaît avec lui. <code>rm</code>, puis <code>run</code> : on repart du moule."
    },
    {
      type: "toucher", code: true,
      recit: "Les Curieux ont écrit quelque chose, eux aussi, sur le mur du nouvel abri, celui où l'on est. Tison voudrait le lire. Il hésite entre trois façons de faire.",
      demande: "Laquelle montre ce mur-ci ?",
      montre: ["@"],
      choix: [
        { t: "docker run --rm abri:0.2 cat /mur", non: "Celle-là ouvre un autre abri, tout neuf, pour te montrer son mur à lui. Il est blanc." },
        { t: "docker exec abri cat /mur", oui: true },
        { t: "docker logs abri", non: "Les logs, c'est ce qu'il a dit à voix haute. Un mur, cela ne parle pas." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nRUN touch /mur\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t abri:0.2 - > /dev/null 2>&1", "docker run -d --name abri abri:0.2 > /dev/null", "docker exec abri sh -c 'echo \"Juste un coup\" > /mur'", "@"], sortie: "Juste un coup" },
      indices: [
        "On ne veut pas d'un nouvel abri. On veut entrer dans celui-là.",
        "<code>run</code> crée. L'autre rejoint.",
        "« Exécuter », en anglais, coupé en quatre lettres."
      ],
      reussite: "« On était là, et on n'a rien vu. » C'est signé Coup-d'Œil. Il a dessiné un œil, avec des cils.",
      trouve: "<code>docker exec</code> entre dans un conteneur qui tourne. <code>docker run</code> en crée un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Ce soir, l'abri s'ouvrira tout seul. Il a besoin de deux choses, qu'on lui dit au départ : le nom du chef, et la force du vent. L'image ne change pas. Ce qu'on lui souffle à l'oreille, si.",
      demande: "En arrière-plan, nommé <code>abri</code>, 8000 dehors vers 8000 dedans, avec <code>CHEF=Tison</code> et <code>VENT=fort</code>. L'image : <code>abri:0.2</code>.",
      reponses: ["docker run -d --name abri -p 8000:8000 -e CHEF=Tison -e VENT=fort abri:0.2", "docker run -d --name abri -p 8000:8000 -e VENT=fort -e CHEF=Tison abri:0.2"],
      faux: [
        { t: "docker run -d --name abri -p 8000:8000 -e CHEF=Tison VENT=fort abri:0.2", non: "Chaque variable veut son <code>-e</code>. Sans lui, il prend « VENT=fort » pour le nom de l'image." },
        { t: "docker run -d --name abri -p 8000:8000 abri:0.2 -e CHEF=Tison -e VENT=fort", non: "Après l'image, ce n'est plus à Docker que tu parles." },
        { t: "docker run -d --name abri -p 8000:8000 -e CHEF=Tison abri:0.2", non: "Et le vent ?" }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t abri:0.2 - > /dev/null 2>&1", "@ > /dev/null", "docker exec abri sh -c 'echo \"$CHEF, vent $VENT\"'", "docker port abri 8000 | head -1"], sortie: "Tison, vent fort\n0.0.0.0:8000" },
      indices: [
        "Cinq options, dans l'ordre que tu veux, puis l'image.",
        "Une variable, c'est <code>-e</code>, son nom, un égal, sa valeur.",
        "Il y a deux variables : donc deux fois <code>-e</code>."
      ],
      reussite: "L'abri connaît le chef, et le temps qu'il fait. Il s'incline légèrement devant Tison. Tison lui rend son salut, casquette à la patte."
    }
  ],
  fin: "« Je suis désolé, pour les noms, dit Tison. Ce qu'on écrit dans la caisse part avec la caisse. » La vieille dame, Mme Perron, passe la main sur le mur blanc. « Ce n'est rien, dit-elle. On a l'habitude. — L'habitude de quoi ? » Elle regarde M. Targette, qui regarde ses pieds.",
  acquis: "Tu sais lancer ton application dans un conteneur, et tu connais ses deux murs : il est seul, et il oublie tout.",
  suite: "« De ne plus avoir de murs », dit Noisette. On lui fait : chut. Le boulanger tousse. M. Cartable lui prend la main. Loin devant, sur la route, Plume s'est arrêtée net, comme si on l'avait appelée. Les dragonnes ont de très bonnes oreilles. Elle ne se retourne pas."
};
