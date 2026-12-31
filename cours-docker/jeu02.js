/* Leçon 2 — « L'adresse est à l'intérieur », épisode 2 : docker run, le port de dehors et celui de dedans, --rm, un serveur en arrière-plan.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "L'adresse est à l'intérieur",
  titre: "La dame à la chaise",
  decor: "colis-halte",
  decorFin: "colis-chaise",
  avant: "Une petite caisse rouge, à livrer avant le 22. Il ne faut pas l'ouvrir avant d'être arrivé. Et l'adresse est à l'intérieur.",
  debut: "Mercredi, midi, première halte, au bord d'une route toute blanche. Tu as six caisses avec toi. Dans chacune, il y a quelqu'un, qui ne sait faire qu'une seule chose, et qui la fait très bien. Tison a faim. Il pose la caisse à soupe par terre, et il la regarde. Il ne se passe rien. Il attend encore un peu.",
  but: "Faire sortir quelqu'un d'une caisse, et frapper à la bonne porte.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une image, sur le sol, reste une image. Il faut lui donner un ordre : fais une caisse, lance-la, et dis-lui quoi faire. L'image s'appelle <code>soupe</code>.",
      demande: "Quel ordre fait crier « À table ! » ?",
      montre: ["@"],
      choix: [
        { t: "docker start soupe echo \"À table !\"", non: "<code>start</code> réveille une caisse qui existe déjà. Il n'y en a encore aucune." },
        { t: "docker run --rm soupe echo \"À table !\"", oui: true },
        { t: "docker soupe echo \"À table !\"", non: "Il manque le verbe. Docker regarde Tison, et attend." },
        { t: "docker run echo soupe \"À table !\"", non: "D'abord l'image, ensuite ce qu'elle doit faire. Il cherche une image qui s'appelle « echo »." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker build -q -t soupe - > /dev/null 2>&1 <<'FIN'", "FROM alpine", "RUN printf '#!/bin/sh\\nexit 0\\n' > /usr/bin/louche && chmod +x /usr/bin/louche", "FIN", "@"], sortie: "À table !" },
      indices: [
        "Un verbe, des options, une image, et enfin l'ordre à exécuter.",
        "Le verbe qui crée et qui lance, en trois lettres.",
        "L'image avant la commande."
      ],
      reussite: "Un petit bonhomme de carton déplie ses jambes, met ses mains en porte-voix, crie, et se replie. Il n'aura vécu qu'une seconde. Il avait l'air content.",
      trouve: "<code>docker run [options] IMAGE [commande]</code> : crée un conteneur, et le lance."
    },
    {
      type: "toucher", code: true,
      recit: "Pour servir, il faut un guichet. À l'intérieur, la soupe se donne au guichet 80. Mais dehors, Tison s'est installé devant le 8080, avec son bol, et il ne bougera plus.",
      demande: "Que mettre après <code>-p</code> ?",
      montre: ["docker run -d -p @ nginx:alpine", "curl http://localhost:8080"],
      choix: [
        { t: "80:8080", non: "À l'envers : tu ouvres le 80 dehors, vers un 8080 où personne ne sert." },
        { t: "80:80", non: "Dehors, c'est le 80 qui s'ouvre. Tison est devant le 8080." },
        { t: "8080", non: "Un seul numéro, c'est celui de dedans. Dehors, Docker en choisit un au hasard." },
        { t: "8080:80", oui: true }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker() { command docker \"$@\" > /dev/null; }", "curl() { sleep 1; command curl -s \"$@\" | grep -o '<title>.*</title>'; }", "@"], sortie: "<title>Welcome to nginx!</title>" },
      indices: [
        "Deux numéros : celui de la route, et celui de la caisse.",
        "On lit de l'extérieur vers l'intérieur.",
        "Tison est dehors. La soupe est dedans."
      ],
      reussite: "Une louche passe par le 80, et ressort au 8080, bien pleine. Tison ne demande pas comment. Il ne demande rien. Il a la bouche pleine.",
      trouve: "<code>-p dehors:dedans</code> relie un port de la machine à un port du conteneur."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Trois personnes ont mangé, à trois minutes d'intervalle. Tison a servi, un peu vite. Une caisse qui a fini ne disparaît pas toute seule : elle reste là, vide, sur le bas-côté. Sauf si on l'avait prévenue.",
      demande: "Combien de caisses vides laisse-t-on derrière nous ?",
      montre: ["docker run --rm soupe louche", "docker run soupe louche", "docker run --rm soupe louche"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Deux d'entre elles avaient reçu une consigne, au départ." },
        { t: "0", non: "Regarde la deuxième ligne. Il lui manque quelque chose." },
        { t: "2", non: "C'est l'inverse : deux ont disparu." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker build -q -t soupe - > /dev/null 2>&1 <<'FIN'", "FROM alpine", "RUN printf '#!/bin/sh\\nexit 0\\n' > /usr/bin/louche && chmod +x /usr/bin/louche", "FIN", "@", "docker ps -aq --filter ancestor=soupe | wc -l"] },
      indices: [
        "Cherche la différence entre les trois lignes.",
        "<code>--rm</code>, comme <em>remove</em> : efface-toi en partant.",
        "Laquelle n'a pas été prévenue ?"
      ],
      reussite: "Tison court la ramasser. « On ne laisse rien au bord des routes », dit Plume. Elle a dit cela très doucement. Et un peu trop sérieusement.",
      trouve: "<code>--rm</code> : le conteneur s'efface dès qu'il a fini."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On restera jusqu'à deux heures. Il faut une soupe qui serve toute seule, pendant que tu fais autre chose, et qu'on puisse appeler par son nom. L'image, c'est <code>nginx:alpine</code>.",
      demande: "En une ligne : en arrière-plan, sous le nom <code>soupe</code>, le 8080 de dehors relié au 80 de dedans.",
      reponses: ["docker run -d --name soupe -p 8080:80 nginx:alpine"],
      faux: [
        { t: "docker run --name soupe -p 8080:80 nginx:alpine", non: "Elle sert, mais elle te garde avec elle. Il manque l'option qui te rend la main." },
        { t: "docker run -d -p 8080:80 nginx:alpine", non: "Elle s'appellera comme Docker voudra. « Furieux Pingouin », par exemple." },
        { t: "docker run -d --name soupe -p 80:8080 nginx:alpine", non: "Dehors d'abord, dedans ensuite." },
        { t: "docker run nginx:alpine -d --name soupe -p 8080:80", non: "Après l'image, ce ne sont plus des options : c'est l'ordre donné à la caisse." }
      ],
      preuve: { lang: "atelier", options: { seul: true }, dans: ["# terminal", "docker() { timeout 4 docker \"$@\" > /dev/null; }", "@", "sleep 1", "unset -f docker", "docker ps --format '{{.Names}}'", "curl -s http://localhost:8080 | grep -o '<title>.*</title>'"], sortie: "soupe\n<title>Welcome to nginx!</title>" },
      indices: [
        "Trois options, puis l'image. Leur ordre à elles est libre.",
        "Détaché, un nom, un port : une lettre, un mot, une lettre.",
        "<code>-d</code>, <code>--name</code>, <code>-p</code>."
      ],
      reussite: "La soupe fume, et personne ne la surveille. Il y en aura pour tout le monde. « Tout le monde qui ? » dit Tison. Vous êtes trois."
    }
  ],
  fin: "Tison se retourne. Sur la route, cent pas en arrière, il y a une vieille dame, avec une chaise sur le dos. Elle s'est arrêtée quand vous vous êtes arrêtés. Elle pose la chaise, s'assied, croise les mains. Tu lui portes un bol. « C'est rare, dit-elle, la soupe, en voyage. »",
  acquis: "Tu sais lancer un conteneur, lui donner un nom, un port, et le faire disparaître quand il a fini.",
  suite: "« Vous allez où ? — Par là. — Par là, où ? — Comme vous. » Elle rend le bol, remet la chaise sur son dos, et attend. Plume n'a pas mangé. Elle regarde la vieille dame, de loin. « J'ai un caillou dans la patte », murmure-t-elle. Personne n'avait rien demandé."
};
