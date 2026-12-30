/* Leçon 17 — « Frapper avant d'entrer », épisode 17 : une couche ne s'efface pas, gunicorn et les fichiers statiques, l'image de départ, un utilisateur sans pouvoir.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "D'après elle",
  decor: "toc-recette",
  decorFin: "toc-cordes",
  avant: "Pour retrouver Clenche, il faut tailler une porte neuve. Le magicien a laissé sa recette.",
  debut: "Elle tient sur une page. Deux ateliers. Dans le premier, on scie, on rabote, on met des copeaux partout. Dans le second, tout propre, on ne garde que la porte. « C'est un Dockerfile », dis-tu. « C'est un carnet de cuisine », dit Mme Chambranle. « C'est pareil », dit Tison, qui a faim.",
  but: "Tailler une porte propre, légère, et qui ne sait faire que son métier.",
  etapes: [
    {
      type: "ecrire",
      recit: "Première tentative, dans un seul atelier. Tu scies : cinquante mégaoctets de copeaux. À la ligne suivante, tu balaies. Il ne reste rien par terre.",
      demande: "Combien de ces mégaoctets la boîte porte-t-elle encore ? En chiffres.",
      montre: ["FROM alpine", "RUN head -c 50000000 /dev/zero > /copeaux", "RUN rm /copeaux"],
      reponses: ["50"],
      faux: [
        { t: "0", non: "On ne les voit plus, c'est vrai. Mais <code>rm</code> n'a pas repris la ligne d'avant. Il a posé un drap dessus." },
        { t: "25", non: "Pas de moitié. Une ligne a posé une couche, et cette couche est toujours là, entière ou pas." },
        { t: "100", non: "Balayer ne pèse rien. Il n'y a qu'un tas." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1", "docker run --rm $COMPOSE_PROJECT_NAME ls / | grep -c copeaux > /dev/null && echo \"encore visibles\"", "docker history --format '{{.Size}}' $COMPOSE_PROJECT_NAME | sed -n 2p | tr -d 'MB'", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "50" },
      indices: [
        "Chaque ligne pose une couche. Les couches s'empilent.",
        "La dernière efface-t-elle celle d'en dessous, ou la cache-t-elle ?",
        "Une boîte pèse toutes ses couches."
      ],
      reussite: "Tous. On les a cachés sous un drap, et l'on porte le tas quand même. Voilà pourquoi il y a deux ateliers : de l'un à l'autre, on n'emporte que la porte.",
      trouve: "Une couche ne s'efface pas. On n'emporte que ce qu'il faut, dans un second étage."
    },
    {
      type: "ecrire",
      recit: "Dans l'atelier, <code>runserver</code> peignait tout, sans qu'on le lui demande. Chez les clients, c'est gunicorn. La page arrive. Toute nue.",
      demande: "Quel code reçoit-on, pour sa feuille de style ?",
      montre: ["gunicorn ville.wsgi:application --bind 127.0.0.1:8000 &", "curl -w \"%{http_code}\" http://127.0.0.1:8000/static/porte.css"],
      reponses: ["404"],
      faux: [
        { t: "200", non: "Avec <code>runserver</code>, oui : il va chercher les fichiers lui-même. gunicorn, lui, ne connaît que ton application." },
        { t: "500", non: "Rien n'est cassé. Il ne sait simplement pas de quoi tu parles." },
        { t: "503", non: "Il est bien là, et il répond à tout le reste." }
      ],
      preuve: { lang: "bash", options: { seul: true }, dans: ["# portes/__init__.py", "# portes/urls.py", "from django.http import HttpResponse", "from django.urls import path", "urlpatterns = [path(\"\", lambda r: HttpResponse(\"ouvert\"))]", "# static/porte.css", "body { color: green }", "# terminal", "django-admin startproject ville . ; sed -i \"s/DEBUG = True/DEBUG = False/; s/ALLOWED_HOSTS = \\[\\]/ALLOWED_HOSTS = ['*']/; s#^ROOT_URLCONF.*#ROOT_URLCONF = 'portes.urls'#\" ville/settings.py", "gunicorn() { exec gunicorn \"$@\" --graceful-timeout 1 --log-level critical > /dev/null 2>&1; }", "curl() { for i in 1 2 3 4 5 6 7 8 9; do command curl -s -o /dev/null http://127.0.0.1:8000/ && break; sleep .5; done; command curl -s -o /dev/null \"$@\"; }", "@", "kill $! && wait || true"], sortie: "404" },
      indices: [
        "gunicorn fait tourner ton code Python. Une feuille de style, ce n'est pas du code Python.",
        "Django cherche une vue à cette adresse. Il n'y en a pas.",
        "Le code de ce qu'on ne trouve pas."
      ],
      reussite: "404. En production, on rassemble la peinture avec <code>collectstatic</code>, et quelqu'un d'autre la sert : nginx, ou WhiteNoise. gunicorn, lui, ouvre et ferme.",
      trouve: "gunicorn ne sert pas les fichiers statiques."
    },
    {
      type: "toucher", code: true,
      recit: "Deux ateliers, alors, comme dans le carnet. Tu lances. Docker s'arrête presque aussitôt : <em>repository does not exist</em>. La recette réclame quelque chose qu'on a sorti de la maison.",
      demande: "Touche la ligne qui casse.",
      choix: [
        { t: "FROM verte AS atelier", oui: true },
        { t: "RUN echo \"Grenier, un jour de pluie\" > /porte", non: "Elle écrit l'étiquette. On n'est même pas arrivé jusque-là." },
        { t: "FROM alpine", non: "Celle-là, tout le monde l'a. Le magasin la livre dans la seconde." },
        { t: "COPY --from=atelier /porte /porte", non: "Elle attend le premier atelier. C'est lui qui n'a pas ouvert." }
      ],
      preuve: { lang: "dockerfile", corrige: "FROM alpine AS atelier", dans: ["# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"pas de porte\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME cat /porte", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "Grenier, un jour de pluie" },
      indices: [
        "Docker commence par aller chercher ce dont il part.",
        "Il y a deux points de départ, dans cette recette.",
        "L'un des deux noms, tu l'as vu écrit nulle part ailleurs. Sauf dehors, sous la gouttière."
      ],
      reussite: "<code>FROM verte</code>. Mme Chambranle relit, tout bas. <em>D'après la première.</em> La première, c'était <em>elle</em>. Toutes les portes de la ville sont parties d'elle. Et on l'a mise dehors.",
      trouve: "<code>FROM</code> : ce dont tout part. Toutes les portes : <code>FROM verte</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle est déjà dans la rue, sous la pluie. Toi, tu finis la page. En marge, une note : <em>Qu'une porte n'ait jamais plus de pouvoir qu'une porte.</em> La tienne tourne encore avec les droits de root.",
      demande: "En deux lignes : crée l'utilisateur portier avec useradd, sans réglage ; puis passe sous son nom.",
      montre: ["FROM python:3.14-slim", "WORKDIR /app", "@", "CMD [\"whoami\"]"],
      reponses: ["RUN useradd portier\nUSER portier"],
      faux: [
        { t: "USER portier\nRUN useradd portier", non: "Tu prends le nom de quelqu'un qui n'existe pas encore. Docker s'arrête." },
        { t: "RUN useradd portier", non: "Tu l'as créé. Personne ne lui a passé la main : c'est toujours root qui tourne." },
        { t: "RUN useradd portier\nRUN su portier", non: "<code>su</code> change de nom… le temps d'une ligne. La suivante est de nouveau à root." }
      ],
      preuve: { lang: "dockerfile", dans: ["# Dockerfile", "@", "# terminal", "docker build -q -t $COMPOSE_PROJECT_NAME . > /dev/null 2>&1 || { echo \"pas de boîte\"; exit 0; }", "docker run --rm $COMPOSE_PROJECT_NAME", "docker rmi -f $COMPOSE_PROJECT_NAME > /dev/null 2>&1"], sortie: "portier" },
      indices: [
        "Créer quelqu'un, c'est lancer une commande pendant la construction.",
        "Changer de nom, pour tout ce qui suit, c'est une instruction à elle toute seule.",
        "<code>RUN</code>, puis <code>USER</code>."
      ],
      reussite: "Si quelqu'un force la porte, il aura les pouvoirs d'un portier. C'est-à-dire aucun. Tu fermes le carnet, et tu cours."
    }
  ],
  fin: "« On la rentre ! » Vingt personnes, des cordes, des leviers. Elle ne bouge pas. « Tout ce que les autres ont oublié, dit Maître Pêne, c'est elle qui le porte. » Deux cent quarante portes, sur les épaules. 22 h 14. Toc, toc, toc. Moins fort qu'hier.",
  acquis: "Tu sais faire une image propre, légère, et sans pouvoir. Et lire la première ligne.",
  suite: "« Il s'épuise, dit Loquet. — Qui ? — Celui qui frappe. » Mme Chambranle essuie ses moulures. « On ne peut pas la rentrer ? Alors on en taille une autre. Une verte, toute neuve, d'après elle. On la mettra à l'entrée. Et tout reviendra. »"
};
