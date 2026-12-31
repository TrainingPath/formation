/* Leçon 21 — « L'adresse est à l'intérieur », épisode 21 : une limite trop basse, ce qui reste et ce qui part, le voyage d'une image, tout ouvrir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Ne pas ouvrir avant d'être arrivé",
  decor: "colis-aube",
  decorFin: "colis-village",
  avant: "L'adresse, c'était « Ici ». N'importe où, pourvu qu'ils y soient tous. Et ce matin, ils y sont tous.",
  debut: "Lundi, l'aube. Deux cent douze habitants, en rond, sur une colline toute nue. Les murs, c'est dans la boîte. Le reste, ils l'ont porté eux-mêmes : la chaise, la clé, le levain, les lettres. Il n'y a plus qu'à ouvrir. « On vérifie tout, dit Tison. Une dernière fois. » Il a mis sa casquette à l'endroit.",
  but: "Relire, du premier au dernier geste, tout ce que tu sais faire.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tison a relu le plan toute la nuit. Il a même ajouté une chose, « pour être prudent ». Hier, avec <code>docker stats</code>, tu avais mesuré le village : cent vingt mégas.",
      demande: "Touche la ligne qui l'éteindrait avant le petit déjeuner.",
      montre: ["# compose.yaml", "services:", "  village:", "    image: village:1.1.0", "    mem_limit: 12m", "    restart: \"no\"", "    volumes:", "      - registre:/registre", "volumes:", "  registre:"],
      choix: [
        { t: "image: village:1.1.0", non: "Un nom, une version. On sait exactement ce qu'on ouvre." },
        { t: "mem_limit: 12m", oui: true },
        { t: "restart: \"no\"", non: "S'il tombait, il ne se relèverait pas. Mais ce n'est pas elle qui le fait tomber." },
        { t: "- registre:/registre", non: "Le registre, à côté de la caisse. C'est là qu'il doit être." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, corrige: "mem_limit: 512m", dans: ["@", "# terminal", "printf 'FROM python:3.14-slim\\nCMD [\"python\", \"-c\", \"x = bytearray(100_000_000); print(\\\\\"debout\\\\\", flush=True); import time; time.sleep(600)\"]\\n' | docker build -q -t village:1.1.0 - > /dev/null 2>&1", "docker compose up -d > /dev/null 2>&1", "sleep 2", "docker compose logs --no-log-prefix village"], sortie: "debout" },
      indices: [
        "Compare ce qu'on a mesuré, et ce qu'on lui permet.",
        "Il lui faut cent vingt mégas. Il y en a douze.",
        "Au-delà de sa limite de mémoire, on est coupé net."
      ],
      reussite: "« J'avais peur qu'il se fatigue », dit Tison. On lui met cinq cent douze. De la place pour respirer. Plume hoche la tête, de tout là-haut.",
      trouve: "On mesure d'abord, puis on donne de la marge."
    },
    {
      type: "ecrire",
      recit: "Mme Perron veut savoir, avant qu'on ouvre. « Si un jour on doit replier, et rouvrir, qu'est-ce qu'on retrouve ? » Tu fais l'essai sur une petite caisse : <code>/registre</code> est un volume, <code>/cahier</code> est un dossier à toi.",
      demande: "Pour chacun des trois mots, dans l'ordre : R s'il reste, P s'il part.",
      montre: ["docker compose exec village sh -c \"echo bonjour > /mur\"", "docker compose exec village sh -c \"echo bonjour > /registre/mot\"", "docker compose exec village sh -c \"echo bonjour > /cahier/mot\"", "", "docker compose down", "docker compose up -d"],
      reponses: ["PRR"],
      faux: [
        { t: "RRR", non: "Le premier est écrit sur un mur. Tu te souviens du col, et des noms ?" },
        { t: "PPP", non: "Ce qui est rangé à côté de la caisse ne part pas avec elle." },
        { t: "PRP", non: "Le cahier est à toi. Il est dehors, il n'a même pas remarqué qu'on repliait." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  village:", "    image: alpine", "    init: true", "    command: sleep 600", "    volumes: [\"registre:/registre\", \"./cahier:/cahier\"]", "volumes:", "  registre:", "# terminal", "docker compose up -d > /dev/null 2>&1", "docker() { command docker \"$@\" 2> /dev/null; }", "@", "docker compose exec -T village sh -c 'for f in /mur /registre/mot /cahier/mot; do if [ -f $f ]; then printf R; else printf P; fi; done'"], sortie: "PRR" },
      indices: [
        "Un par un : lequel est écrit dans la caisse elle-même ?",
        "<code>down</code>, sans <code>-v</code> : les volumes restent.",
        "Trois lettres. Une seule est un P."
      ],
      reussite: "« Les murs, ça se refait, dit-elle. Ce qu'on garde, on le met à côté. » Elle tapote sa chaise. « Je le savais. Je voulais vous l'entendre dire. »",
      trouve: "La caisse est jetable. Ce qui compte vit à côté : un volume, ou un dossier à toi."
    },
    {
      type: "ordonner",
      recit: "Les vingt et un enfants veulent savoir comment leur devoir est arrivé jusqu'ici. Tu leur racontes tout le voyage, depuis la recette. Tison mime la dragonne.",
      demande: "Range le voyage, de l'atelier à la colline.",
      morceaux: ["docker build -t village:1.1.0 .", "docker tag village:1.1.0 localhost:5000/village:1.1.0", "docker push localhost:5000/village:1.1.0", "docker compose pull", "docker compose up -d"],
      intrus: [
        { t: "docker compose build", non: "Fondre un moule sur la colline ? Il est déjà fait. On l'a porté depuis le Dépôt." }
      ],
      indices: [
        "On fabrique, on nomme, on envoie. Puis, ailleurs, on reprend, et l'on ouvre.",
        "<code>tag</code> vient avant <code>push</code> : l'image doit dire où elle va.",
        "Les deux dernières se font sur la colline. Et l'on n'y fabrique rien."
      ],
      reussite: "« Et la caisse, alors, elle est vide ? demande un petit. — C'est un moule, dit M. Cartable. On peut en refaire autant qu'on veut. » Il réfléchit. « Mais des comme nous, non. »",
      trouve: "Construire, nommer, envoyer ; ailleurs, tirer, ouvrir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Voilà. Plus personne ne parle. Tison te tend son sifflet, et tu fais non de la tête. Il suffit de l'écrire. Tout ouvrir, en arrière-plan. Et puis regarder si tout le monde va bien.",
      demande: "En deux commandes Compose : ouvre tout ; puis montre l'état de chaque service.",
      reponses: ["docker compose up -d\ndocker compose ps"],
      faux: [
        { t: "docker compose ps\ndocker compose up -d", non: "Tu regardes une colline vide. Ouvre d'abord." },
        { t: "docker compose up -d", non: "C'est ouvert. Et l'on ne demande même pas comment ils vont ?" },
        { t: "docker compose down\ndocker compose ps", non: "Celle-là replie. On a marché vingt jours pour l'inverse." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# compose.yaml", "services:", "  fontaine: { image: alpine, init: true, command: sleep 600 }", "  place: { image: alpine, init: true, command: sleep 600 }", "  clocher: { image: alpine, init: true, command: sleep 600 }", "# terminal", "{", "@", "} > etat 2> /dev/null", "for s in clocher fontaine place; do if grep -q \"$s.* Up \" etat; then echo \"$s : debout\"; fi; done"], sortie: "clocher : debout\nfontaine : debout\nplace : debout" },
      indices: [
        "La première, tu l'as donnée un soir, dans la neige.",
        "<code>docker compose up</code>, en arrière-plan.",
        "Et pour voir qui est debout, c'est la même question que dans la forêt : <code>ps</code>."
      ],
      reussite: "D'abord, un pavé. Tout seul, dans l'herbe. Puis un autre, à côté. Puis un bruit d'eau."
    }
  ],
  fin: "Et cela se déplie. La fontaine, la place, la rue de la Balançoire. Ce n'est pas tout à fait comme avant : il y a trois marchands de bonbons, et un toboggan part du clocher. « Où est l'école ? » demande M. Cartable. Vingt et un enfants regardent ailleurs, tous ensemble. « On a oublié », dit Noisette.",
  acquis: "Tu sais emballer un programme, l'envoyer, l'ouvrir n'importe où, et ne rien perdre de ce qui compte.",
  suite: "Derrière, un pré immense, avec une couverture au milieu : c'était sa ligne. Plume remet le coq en place, du bout des griffes, et va s'y coucher. À l'entrée, on replante le panneau : BON-REPOS. Et dessous, à la craie, avec un petit rond sur le i : « C'est un village. »"
};
