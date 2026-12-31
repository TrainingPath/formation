/* Leçon 10 — « L'adresse est à l'intérieur », épisode 10 : une valeur par défaut et -e, un secret dans la recette, ce que montre docker inspect, --env-file.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "À l'oreille, au départ",
  decor: "colis-peage",
  decorFin: "colis-maire",
  avant: "Ils sont quarante à marcher derrière vous. Ils se connaissent tous. Et Plume cache ses pattes : elle dit qu'ils les regardent.",
  debut: "Jeudi, le péage du Pont-qui-Compte. La barrière est une caisse, elle aussi. La même, exactement, à tous les péages du royaume. Et pourtant, chacun a son tarif, sa langue, et son mot de passe. « Comment ils font, si c'est la même ? » demande Tison. On ne change pas la caisse. On lui parle à l'oreille, au départ.",
  but: "Se servir partout de la même image, en ne changeant que ce qu'on lui dit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans la recette, on a prévu un tarif, au cas où personne ne dirait rien. Ce matin, on ouvre deux barrières, tirées du même moule.",
      demande: "Qu'annoncent-elles, l'une puis l'autre ?",
      montre: ["# dans la recette :", "#   ENV TARIF=2", "#   CMD [\"sh\", \"-c\", \"echo $TARIF écus\"]", "", "docker run --rm peage", "docker run --rm -e TARIF=5 peage"],
      reponses: ["2 écus\n5 écus"],
      faux: [
        { t: "2 écus\n2 écus", non: "À la seconde, on a soufflé quelque chose." },
        { t: "5 écus\n5 écus", non: "On n'a parlé qu'à la seconde. La première ne sait que ce que dit la recette." },
        { t: "2 écus\n7 écus", non: "Elle n'additionne pas. Ce qu'on dit au départ remplace." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nENV TARIF=2\\nCMD [\"sh\", \"-c\", \"echo $TARIF écus\"]\\n' | docker build -q -t peage - > /dev/null 2>&1", "@"] },
      indices: [
        "Que sait la première barrière, si personne ne lui dit rien ?",
        "<code>ENV</code> dans la recette : une valeur par défaut.",
        "<code>-e</code>, au départ, passe avant."
      ],
      reussite: "Même caisse, deux tarifs. Tison trouve cela injuste, et propose de passer sous la première.",
      trouve: "<code>ENV</code> donne une valeur par défaut. <code>-e</code>, au lancement, la remplace."
    },
    {
      type: "toucher", code: true,
      recit: "Le péagiste est fier : « Moi, j'ai tout mis dans la recette. » Le moule de sa barrière est au Marché, chez la marchande. Des milliers de gens l'ont emporté. On regarde son histoire, couche par couche.",
      demande: "Touche la ligne qui donne son mot de passe à tout le monde.",
      montre: ["# Dockerfile", "FROM alpine", "ENV LANGUE=dragon", "ENV MOT=sesame", "CMD [\"sh\", \"-c\", \"echo on attend\"]"],
      choix: [
        { t: "FROM alpine", non: "Le socle est public. Il n'y a rien à cacher dedans." },
        { t: "ENV LANGUE=dragon", non: "La langue, tout le monde peut la connaître. Il suffit d'écouter." },
        { t: "ENV MOT=sesame", oui: true },
        { t: "CMD [\"sh\", \"-c\", \"echo on attend\"]", non: "Celle-là attend. Elle ne dit rien d'indiscret." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, corrige: "# le mot de passe : au départ", dans: ["@", "# terminal", "docker build -q -t peage . > /dev/null 2>&1", "docker history --no-trunc peage | grep -q sesame && echo \"tout le monde le lit\" || echo \"rien à lire\""], sortie: "rien à lire" },
      indices: [
        "Laquelle de ces lignes ne devrait être connue que du péagiste ?",
        "Tout ce qui est dans la recette se lit avec <code>docker history</code>.",
        "Un secret, dans une image, n'en est plus un."
      ],
      reussite: "« Sésame ! » lisent en chœur trois Curieux, la loupe sur le moule. Le péagiste devient gris. Il va falloir changer le mot de passe. Partout.",
      trouve: "Aucun secret dans l'image : <code>docker history</code> montre tout."
    },
    {
      type: "toucher",
      recit: "« Très bien, dit-il. Je le dirai au départ. Là, au moins, plus personne ne le verra. » Il ouvre sa barrière, et retourne à son café. À côté, un employé demande à Docker tout ce qu'il sait sur elle.",
      demande: "Qui peut lire le mot de passe, maintenant ?",
      montre: ["docker run -d --name barriere -e MOT=tartine peage", "docker inspect barriere --format '{{json .Config.Env}}'"],
      choix: [
        { t: "Personne : il n'est pas dans l'image", non: "Il n'est plus dans l'image, c'est mieux. Mais Docker, lui, se souvient de ce qu'on a soufflé." },
        { t: "Seulement la barrière", non: "Elle l'a entendu. Mais elle n'était pas seule : c'est Docker qui a fait passer le message." },
        { t: "Tous ceux qui ont le droit d'interroger Docker", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t peage - > /dev/null 2>&1", "docker() { if [ $1 = run ]; then command docker \"$@\" > /dev/null; else command docker \"$@\" | grep -o 'MOT=[a-z]*'; fi; }", "@"], sortie: "MOT=tartine" },
      indices: [
        "Que demande la seconde commande ?",
        "<code>inspect</code> : la vérité, telle que Docker la connaît.",
        "Il faut donc bien choisir à qui l'on donne le droit de lui parler."
      ],
      reussite: "« Tartine », lit l'employé. Il a la délicatesse de regarder ailleurs. On note : ne donner la clé de Docker qu'à des gens délicats.",
      trouve: "<code>docker inspect</code> montre les variables en clair, à qui peut parler à Docker."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une langue, un tarif, un mot de passe, une heure de fermeture… Les dire un par un serait long, et ta ligne resterait dans l'historique. On les écrit dans un fichier, <code>.env.pont</code>, que ni Git ni l'image ne verront.",
      demande: "Lance l'image <code>peage</code>, avec tout ce fichier d'un coup, dans une caisse qui s'efface en partant.",
      reponses: ["docker run --rm --env-file .env.pont peage"],
      faux: [
        { t: "docker run --rm -e .env.pont peage", non: "<code>-e</code> attend une seule variable. Là, il croit que ta variable s'appelle « .env.pont »." },
        { t: "docker run --rm peage --env-file .env.pont", non: "Après l'image, c'est à la barrière que tu parles. Elle ne comprend pas." },
        { t: "docker run --env-file .env.pont peage", non: "Et la caisse vide, au bord de la route ?" }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# .env.pont", "LANGUE=dragon", "TARIF=3", "MOT=crapaudine", "# terminal", "printf 'FROM alpine\\nCMD [\"sh\", \"-c\", \"echo on parle $LANGUE, $TARIF écus, mot de ${#MOT} lettres\"]\\n' | docker build -q -t peage - > /dev/null 2>&1", "@", "docker ps -aq --filter ancestor=peage | wc -l"], sortie: "on parle dragon, 3 écus, mot de 10 lettres\n0" },
      indices: [
        "Deux options, puis l'image.",
        "La première, tu la connais depuis la soupe : elle efface en partant.",
        "La seconde dit ce que c'est, en toutes lettres : un fichier d'environnement."
      ],
      reussite: "La barrière se lève, dans un dragon impeccable. On passe : Plume, les caisses, les quarante marcheurs. Elle retombe juste derrière le dernier. Non. Il reste quelqu'un."
    }
  ],
  fin: "Une dame est assise sur le muret, avec une écharpe de maire, toute froissée. « Le mot de passe ? demande la barrière. — Je suis la maire. — De quoi ? » Elle ouvre la bouche. Elle la referme. « De rien, dit-elle. Pour l'instant. » Tison retourne en arrière, et paie pour elle.",
  acquis: "Tu sais garder une seule image, et lui donner sa configuration au départ, sans y laisser de secret.",
  suite: "Elle s'appelle Mme Mandarine. Elle serre la main de Mme Perron, du boulanger, du facteur. « Vous vous connaissez ? » demandes-tu. Cinquante personnes regardent ailleurs, toutes ensemble. « Un petit peu », dit le facteur. Noisette, elle, te regarde bien en face. « Moi, je connais tout le monde. »"
};
