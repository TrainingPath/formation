/* Leçon 9 — « L'adresse est à l'intérieur », épisode 9 : sans réseau à soi, pas de noms ; rejoindre un réseau ; ce qui donne sur l'extérieur ; créer le réseau et s'y brancher.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Dans le blanc",
  decor: "colis-brouillard",
  decorFin: "colis-appels",
  avant: "Une chaise, une clé, un levain, un tableau noir, des lettres pour des maisons qui n'y sont plus. Et Mme Perron a mis une couverture à Plume.",
  debut: "Mercredi, le marais de Perd-Pied. Un brouillard à couper en tranches. On ne voit plus le bout de son nez, et celui de Tison est long. « Lampe ! » crie la caisse à soupe. Rien. Elles sont à trois pas l'une de l'autre. Mais chacune est dans sa caisse, et personne ne leur a dit comment s'appeler.",
  but: "Faire en sorte qu'on se trouve par son nom, sans se voir.",
  etapes: [
    {
      type: "toucher",
      recit: "Personne n'a rien prévu. Docker les a mises, sans le dire, sur le chemin de tout le monde. On s'y croise. On n'y est pas présenté.",
      demande: "Que répond-on à celle qui cherche la lampe ?",
      montre: ["docker run -d --name lampe alpine sleep 600", "docker run --rm alpine ping -c 1 lampe"],
      choix: [
        { t: "« Bad address » : ce nom-là, personne ne le connaît", oui: true },
        { t: "La lampe répond : elles sont sur la même machine", non: "Elles sont voisines, oui. Mais il faudrait un annuaire, et ce chemin-là n'en a pas." },
        { t: "Docker ouvre une seconde lampe", non: "Il n'ouvre rien qu'on ne lui ait demandé." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker() { if [ \"$2\" = -d ]; then command docker \"$@\" > /dev/null; else command docker \"$@\"; fi; }", "@"], sortie: "", exception: "bad address" },
      indices: [
        "Être voisins, est-ce connaître le nom du voisin ?",
        "Aucune des deux commandes ne parle de réseau.",
        "Sans réseau à elles, pas d'annuaire."
      ],
      reussite: "« Lampe ? Connais pas », dit le brouillard. Tison marche dans quelque chose de mou. Il préfère ne pas savoir.",
      trouve: "Sur le réseau par défaut, les conteneurs ne se trouvent pas par leur nom."
    },
    {
      type: "toucher", code: true,
      recit: "On tend une corde d'une caisse à l'autre, et on lui donne un nom : <code>marais</code>. La lampe s'y est accrochée. Sur cette corde-là, Docker tient un annuaire.",
      demande: "Que doit dire la soupe, pour s'y accrocher aussi ?",
      montre: ["docker network create marais", "docker run -d --name lampe --network marais alpine sleep 600", "docker run --rm @ alpine ping -c 1 lampe"],
      choix: [
        { t: "--name marais", non: "Elle s'appellerait « marais ». Cela ne la rapproche de personne." },
        { t: "--network lampe", non: "Lampe, c'est une caisse. La corde porte un autre nom." },
        { t: "--network marais", oui: true },
        { t: "-p marais", non: "<code>-p</code> ouvre une porte vers la route. Ici, on reste entre nous." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker() { case \"$1 $2\" in \"network create\"|\"run -d\") command docker \"$@\" > /dev/null;; *) command docker \"$@\" | grep -o ' 0% packet loss';; esac; }", "@"], sortie: " 0% packet loss" },
      indices: [
        "La lampe a déjà fait ce qu'il faut. Regarde sa ligne.",
        "Il faut nommer la corde, pas la lampe.",
        "La même option, le même nom."
      ],
      reussite: "« Lampe ? — Présente ! » Une lueur, trois pas plus loin. Elles étaient là depuis le début. Il ne leur manquait que d'être présentées.",
      trouve: "Sur un réseau créé exprès, on s'appelle par son nom de conteneur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le brouillard rôdent aussi des longues-vues. « Juste une petite fente ! » Tu fais le tour. Entre elles, les trois caisses se parlent librement. Pour ceux de dehors, il faut une porte.",
      demande: "Combien de ces caisses ont une porte sur la route ?",
      montre: ["docker run -d --name soupe  --network marais -p 8080:80 nginx:alpine", "docker run -d --name lampe  --network marais alpine sleep 600", "docker run -d --name greffe --network marais alpine sleep 600"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Elles sont toutes sur la corde. Mais la corde n'est pas la route." },
        { t: "0", non: "Il y en a une qui sert les passants. Regarde la première ligne." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker() { command docker \"$@\" > /dev/null; }", "docker network create marais", "@", "unset -f docker", "docker ps --format '{{.Ports}}' | grep -c '0.0.0.0'"] },
      indices: [
        "Quelle option ouvre sur l'extérieur ?",
        "<code>--network</code>, c'est entre elles. <code>-p</code>, c'est pour les autres.",
        "Compte les <code>-p</code>."
      ],
      reussite: "Une seule porte, et elle sent la soupe. Les Curieux s'y collent quand même. Ils voient de la soupe. Ils en reprennent.",
      trouve: "On ne publie que ce que le dehors doit atteindre. Le reste se parle en privé, sur le réseau."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La nuit tombe, le brouillard aussi. On replie, on recommence, un peu plus loin, avec une corde neuve : <code>digue</code>. Puis une caisse, <code>cloche</code>, de l'image <code>cloche:1.0</code>, qu'on puisse appeler de partout.",
      demande: "En deux commandes : crée le réseau ; puis lance la cloche dessus, en arrière-plan, sous son nom.",
      reponses: ["docker network create digue\ndocker run -d --name cloche --network digue cloche:1.0"],
      faux: [
        { t: "docker run -d --name cloche --network digue cloche:1.0", non: "S'accrocher à quoi ? Personne n'a encore tendu la corde." },
        { t: "docker network create digue\ndocker run -d --name cloche cloche:1.0", non: "La corde est tendue, et la cloche est restée à côté." },
        { t: "docker network create digue\ndocker run -d --network digue cloche:1.0", non: "Elle est sur la corde, mais personne ne sait comment l'appeler." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "printf 'FROM alpine\\nCMD [\"sleep\", \"600\"]\\n' | docker build -q -t cloche:1.0 - > /dev/null 2>&1", "{", "@", "} > /dev/null", "docker run --rm --network digue alpine ping -c 1 cloche | grep -o ' 0% packet loss'"], sortie: " 0% packet loss" },
      indices: [
        "D'abord la corde : <code>docker network</code>, un verbe, un nom.",
        "Le verbe, c'est « créer », en anglais.",
        "Ensuite un <code>run</code>, avec trois options : le détachement, le nom, le réseau."
      ],
      reussite: "Dong. La cloche ouvre la marche. Chaque caisse, l'une après l'autre, répond : « Ici ! » On avance dans le blanc, comme un collier."
    }
  ],
  fin: "Derrière, les marcheurs ont compris, eux aussi. Ils s'appellent, dans le brouillard. « Perron ! — Ici ! » « Targette ! — Ici ! » « Baluchon ! — Ici ! » Cela dure, et cela dure. Il y a des voix que tu n'as jamais entendues. Ils ne sont plus six. Ils sont bien quarante.",
  acquis: "Tu sais donner un réseau à tes conteneurs, pour qu'ils s'appellent par leur nom, et ne montrer que ce qu'il faut.",
  suite: "Et Plume ? Tu la trouves au bord du marais, tournée vers les roseaux, toute pâle. « Il y en a de plus en plus, dit-elle. — De plus en plus de quoi ? — D'eux. » Elle ramène ses pattes sous son ventre, l'une après l'autre. « Ils me regardent les pieds. »"
};
