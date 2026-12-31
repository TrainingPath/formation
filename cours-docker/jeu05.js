/* Leçon 5 — « L'adresse est à l'intérieur », épisode 5 : RUN et CMD, écouter sur 0.0.0.0, la forme entre crochets, un Dockerfile entier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "Des petits ronds sur les i",
  decor: "colis-pluie",
  decorFin: "colis-page",
  avant: "La caisse rouge n'est pas un objet : c'est un moule. De quelque chose de très grand, avec des arbres. Et trois personnes vous suivent.",
  debut: "Samedi, il pleut. Il faudrait un abri, et personne n'a pensé à en emballer un. « On n'a qu'à le faire, dit Tison. C'est facile. On écrit une recette. De la recette, on tire un moule. Et du moule, un abri. » La recette s'appelle <code>Dockerfile</code>. Rien derrière, un grand D devant. Il pleut dessus.",
  but: "Écrire la recette d'une image, ligne après ligne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a écrit la sienne. Une ligne dit ce qu'on fait en fabriquant le moule. L'autre, ce que fera chaque abri, en s'ouvrant. Le moule est prêt, maintenant. On ouvre deux abris, l'un après l'autre.",
      demande: "Qu'entend-on, en tout ?",
      montre: ["# Dockerfile", "FROM alpine", "RUN echo \"je couds la toile\"", "CMD [\"echo\", \"je me déplie\"]"],
      reponses: ["je me déplie\nje me déplie"],
      faux: [
        { t: "je couds la toile\nje me déplie", non: "La toile est cousue depuis ce matin. On n'a fait qu'ouvrir, et deux fois." },
        { t: "je couds la toile\nje me déplie\nje couds la toile\nje me déplie", non: "On ne recoud pas la toile à chaque averse. Laquelle de ces lignes sert à fabriquer ?" },
        { t: "je me déplie", non: "Un seul abri ? On en a ouvert deux." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# terminal", "docker build -q -t abri . > /dev/null 2>&1", "docker run --rm abri", "docker run --rm abri"] },
      indices: [
        "Il y a le jour où l'on fabrique, et les jours où l'on s'en sert.",
        "<code>RUN</code> : pendant la fabrication. Une fois pour toutes.",
        "<code>CMD</code> : à chaque départ."
      ],
      reussite: "Deux abris, qui se déplient au même endroit. Il y a un moment de confusion, et des coudes.",
      trouve: "<code>RUN</code> : quand on fabrique l'image. <code>CMD</code> : quand un conteneur démarre."
    },
    {
      type: "toucher", code: true,
      recit: "Le nouvel abri a une fenêtre, au 8000, pour qu'on puisse demander s'il reste de la place. De l'intérieur, elle marche très bien. De dehors, on frappe, on frappe, et personne n'ouvre.",
      demande: "Quelle dernière ligne laisse répondre aux gens de dehors ?",
      montre: ["# Dockerfile", "FROM python:3.14-slim", "WORKDIR /app", "@"],
      choix: [
        { t: "CMD [\"python\", \"-m\", \"http.server\", \"8000\", \"--bind\", \"127.0.0.1\"]", non: "127.0.0.1, pour un abri, c'est lui-même. Il n'écoute que sa propre voix." },
        { t: "CMD [\"python\", \"-m\", \"http.server\", \"8000\", \"--bind\", \"0.0.0.0\"]", oui: true },
        { t: "CMD [\"python\", \"-m\", \"http.server\", \"8000\", \"--bind\", \"localhost\"]", non: "<code>localhost</code>, dans une caisse, c'est la caisse. Ceux de dehors restent dehors." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# terminal", "docker build -q -t abri . > /dev/null 2>&1", "docker run -d --name abri -p 8080:8000 abri > /dev/null", "sleep 2", "curl -s -o /dev/null -w 'on répond : %{http_code}' http://localhost:8080"], sortie: "on répond : 200" },
      indices: [
        "L'abri est dans sa caisse. Pour lui, « ici », ce n'est pas la route.",
        "Il faut écouter partout, pas seulement chez soi.",
        "« Toutes les portes à la fois », cela s'écrit avec quatre fois le même chiffre."
      ],
      reussite: "« Il reste de la place ? — Il en reste », dit l'abri, par la fenêtre. Trois personnes trempées attendaient poliment derrière. Elles n'avaient pas osé demander.",
      trouve: "Dans un conteneur, on écoute sur <code>0.0.0.0</code>. <code>localhost</code>, c'est lui-même."
    },
    {
      type: "toucher", code: true,
      recit: "Quatre brouillons de la dernière ligne, sous la pluie. L'encre coule. L'un d'eux seulement fera, à chaque ouverture, ce qu'on attend : lancer <code>abri.py</code>.",
      demande: "Lequel ?",
      montre: ["# Dockerfile", "FROM python:3.14-slim", "WORKDIR /app", "COPY . .", "@"],
      choix: [
        { t: "CMD ['python', 'abri.py']", non: "Avec des apostrophes, il ne reconnaît pas la liste. Il cherche un programme qui s'appelle « [python, »." },
        { t: "RUN [\"python\", \"abri.py\"]", non: "Celle-là le lance une fois, dans l'atelier, sans témoins. Plus jamais ensuite." },
        { t: "CMD [\"python abri.py\"]", non: "Tout dans un seul morceau : il cherche un programme dont le nom contient une espace." },
        { t: "CMD [\"python\", \"abri.py\"]", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["@", "# abri.py", "print(\"ouvert\")", "# terminal", "docker build -q -t abri . > /dev/null 2>&1", "docker run --rm abri"], sortie: "ouvert" },
      indices: [
        "À chaque ouverture : cela élimine un des quatre.",
        "Entre crochets, chaque mot est un morceau à part.",
        "Et de vrais guillemets, bien droits."
      ],
      reussite: "Le programme démarre tout seul, sans intermédiaire. Quand on lui dit de s'arrêter, c'est lui qui entend, et pas quelqu'un d'autre à sa place.",
      trouve: "<code>CMD [\"python\", \"abri.py\"]</code> : un mot par morceau, avec des guillemets."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence au propre, sous une aile de Plume, où il ne pleut pas. Dans ton dossier, il y a <code>abri.py</code>, et tout ce dont il a besoin.",
      demande: "En quatre lignes : pars de <code>python:3.14-slim</code> ; installe-toi dans <code>/app</code> ; copie tout le dossier ; au départ, lance <code>abri.py</code>.",
      reponses: ["FROM python:3.14-slim\nWORKDIR /app\nCOPY . .\nCMD [\"python\", \"abri.py\"]", "FROM python:3.14-slim\nWORKDIR /app\nCOPY . /app\nCMD [\"python\", \"abri.py\"]", "FROM python:3.14-slim\nWORKDIR /app\nCOPY . .\nCMD [\"python3\", \"abri.py\"]", "FROM python:3.14-slim\nWORKDIR /app\nCOPY ./ ./\nCMD [\"python\", \"abri.py\"]"],
      faux: [
        { t: "FROM python:3.14-slim\nWORKDIR /app\nCMD [\"python\", \"abri.py\"]", non: "Personne n'a mis <code>abri.py</code> dans l'image. Au départ, il le cherchera partout." },
        { t: "FROM python:3.14-slim\nCOPY . .\nWORKDIR /app\nCMD [\"python\", \"abri.py\"]", non: "Tu as copié avant de t'installer. Tout est resté sur le palier, à la racine." },
        { t: "WORKDIR /app\nFROM python:3.14-slim\nCOPY . .\nCMD [\"python\", \"abri.py\"]", non: "On commence toujours par le socle. Sans lui, il n'y a rien sur quoi poser quoi que ce soit." },
        { t: "FROM python:3.14-slim\nWORKDIR /app\nCOPY . .\nRUN python abri.py", non: "Il tournera pendant la fabrication, et jamais au départ." }
      ],
      preuve: { lang: "dockerfile", options: { seul: true }, dans: ["# Dockerfile", "@", "# abri.py", "import os", "print(\"ouvert, dans\", os.getcwd())", "# terminal", "docker build -q -t abri . > /dev/null 2>&1", "docker run --rm abri"], sortie: "ouvert, dans /app" },
      indices: [
        "Quatre mots, en majuscules : le socle, le dossier de travail, la copie, le départ.",
        "<code>FROM</code>, <code>WORKDIR</code>, <code>COPY</code>, <code>CMD</code>. « Ici », c'est un point.",
        "Copier d'ici vers ici : deux points, avec une espace entre les deux."
      ],
      reussite: "L'abri se déplie d'un coup, sec, tiède, avec un petit porte-parapluies. Tout le monde entre. Il en vient même deux de plus : un monsieur, et une petite fille qui lui tient la main."
    }
  ],
  fin: "En secouant la caisse rouge pour l'égoutter, Tison fait tomber une feuille, pliée dans la doublure. C'est une recette. Une écriture toute ronde, avec des petits ronds sur les i. « FROM colline », lit-il. « COPY fontène /place ». Et puis plus rien : le reste est déchiré.",
  acquis: "Tu sais écrire un Dockerfile : le socle, le dossier, la copie, et l'ordre du départ.",
  suite: "Le monsieur porte un tableau noir sur le dos. Il s'appelle M. Cartable. Il voit la feuille, et il devient tout pâle. Il la lit, jusqu'au dernier mot. « Il y a une faute à fontaine », dit-il enfin. Sa voix tremble. C'est tout ce qu'il dira de la soirée."
};
