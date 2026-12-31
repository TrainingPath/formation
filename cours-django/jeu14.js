/* Leçon 14 — « Un château avant ce soir », épisode 14 : DEBUG, ALLOWED_HOSTS, SECRET_KEY, les variables d'environnement.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Le bouton rouge",
  decor: "bientot-transparent",
  decorFin: "bientot-ferme",
  avant: "Trois cents Souffleurs cherchent Solfatare, « la plus grande dragonne du Nord ». Tison les a mis sur sa piste, sans le vouloir. Et il vient de s'appuyer sur un bouton : <code>DEBUG</code>.",
  debut: "Les murs deviennent transparents. Tous. On voit les planches, les cales, la cave, et une tortue très gênée. « C'est le mode des artisans ! gémit M. Ménage. Pour réparer, on montre tout. À <em>n'importe qui</em> ! » À la grille, un homme en gris lève la tête.",
  but: "Rhabille le château, avant qu'on n'ait tout lu.",
  etapes: [
    {
      type: "toucher",
      recit: "Le Souffleur est malin. Il demande une page qui n'existe pas, exprès, pour faire trébucher le château. Et le château, au lieu de dire simplement non, se met à parler.",
      demande: "Avec <code>DEBUG = True</code>, que trouve-t-il dans la page d'erreur ?",
      montre: ["DEBUG = True"],
      choix: [
        { t: "« Page introuvable », et rien de plus", non: "Ça, c'est ce qu'il lirait avec <code>DEBUG = False</code>." },
        { t: "La liste de toutes les portes du château", oui: true },
        { t: "Rien : le château s'éteint pour se protéger", non: "Au contraire. En développement, il explique tout, pour qu'on puisse réparer." }
      ],
      preuve: { lang: "django", sortie: "404, et la page raconte : chambres/&lt;int:numero&gt;/, cave/tresor/", dans: ["# visite/views.py", "def v(request, **k): pass", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"chambres/<int:numero>/\", views.v), path(\"cave/tresor/\", views.v)]", "# bientot/settings.py", "@", "# console", "from django.test import Client", "r = Client().get(\"/nimporte-quoi/\")", "print(f\"{r.status_code}, et la page raconte :\", \", \".join(a for a in [\"chambres/&lt;int:numero&gt;/\", \"cave/tresor/\"] if a in r.content.decode()))"] },
      indices: [
        "Ce réglage est fait pour celui qui construit.",
        "Pour réparer une adresse, qu'aimerait-on voir ?",
        "Tout ce que Loquet a dans sa liste."
      ],
      reussite: "Il lit : <code>chambres/</code>, <code>cave/</code>, <code>porte-secrete/</code>. Il sort un crayon. En développement, c'est une bénédiction. Ici, c'est une catastrophe, en noir sur blanc, avec les numéros de ligne.",
      trouve: "<code>DEBUG = True</code> montre tout : code, valeurs, adresses. Précieux chez soi, interdit en ligne."
    },
    {
      type: "toucher", code: true,
      recit: "« Le réglage ne doit pas être écrit dans le château, dit M. Ménage, mais <em>dehors</em>, sur la boîte aux lettres. On change la boîte, pas les murs. » Sur la boîte, tu écris : <code>DEBUG=False</code>. Les murs restent transparents.",
      demande: "Quelle ligne de <code>settings.py</code> lit correctement la boîte ?",
      montre: ["import os", "@"],
      choix: [
        { t: "DEBUG = os.environ.get(\"DEBUG\", \"False\")", non: "Tu récupères le <em>texte</em> « False ». Un texte qui n'est pas vide compte pour vrai." },
        { t: "DEBUG = os.environ.get(\"DEBUG\", \"False\") == \"True\"", oui: true },
        { t: "DEBUG = bool(os.environ.get(\"DEBUG\", \"False\"))", non: "<code>bool(\"False\")</code> vaut vrai : il y a bien quelque chose d'écrit. Python ne lit pas l'anglais." }
      ],
      preuve: { lang: "django", sortie: "Transparent : non", dans: ["# bientot/settings.py", "import os", "os.environ[\"DEBUG\"] = \"False\"", "@", "# console", "from django.conf import settings", "print(\"Transparent :\", \"oui\" if settings.DEBUG else \"non\")"] },
      indices: [
        "Tout ce qui vient de l'environnement est du texte.",
        "« False », en toutes lettres, n'est pas la même chose que <code>False</code>.",
        "Il faut <em>comparer</em> le texte, et c'est la comparaison qui donne un vrai booléen."
      ],
      reussite: "Les murs se troublent, blanchissent, redeviennent des murs. On ne voit plus la soupière. La tortue pousse un soupir. L'homme en gris, lui, écrit encore.",
      trouve: "Une variable d'environnement est toujours un texte : on compare, <code>== \"True\"</code>, pour avoir un booléen."
    },
    {
      type: "toucher", code: true,
      recit: "Nouveau problème. Sans <code>DEBUG</code>, le château ne répond plus à personne : 400, pour tout le monde. Solfatare, qui rentre de sa promenade, reste dehors, sous la pluie. Il ne sait plus de quel château il est.",
      demande: "Quelle ligne lui rend son nom ?",
      montre: ["DEBUG = False", "@"],
      choix: [
        { t: "ALLOWED_HOSTS = [\"bientot.example\"]", oui: true },
        { t: "ALLOWED_HOSTS = []", non: "Une liste vide : aucun nom n'est accepté. C'est justement la panne." },
        { t: "INSTALLED_APPS = [\"bientot.example\"]", non: "Ça, c'est la liste du personnel. Il cherche une adresse de site, pas un valet." }
      ],
      preuve: { lang: "django", sortie: "200 Bonsoir, madame.", dans: ["# visite/views.py", "from django.http import HttpResponse", "def hall(request): return HttpResponse(\"Bonsoir, madame.\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"\", views.hall)]", "# bientot/settings.py", "ALLOWED_HOSTS = []", "@", "# console", "from django.test import Client", "r = Client(headers={\"host\": \"bientot.example\"}).get(\"/\")", "print(r.status_code, r.content.decode() if r.status_code == 200 else \"\")"] },
      indices: [
        "En ligne, un site doit dire sous quels noms on a le droit de l'appeler.",
        "« Hôtes autorisés », en anglais.",
        "La liste doit contenir le vrai nom du domaine."
      ],
      reussite: "« Bonsoir, madame. » Elle s'ébroue. Les manteaux font un bruit de rideaux mouillés. « C'est joli, ces murs, dit-elle. On les voyait moins, tout à l'heure. »",
      trouve: "Quand <code>DEBUG</code> est faux, <code>ALLOWED_HOSTS</code> doit nommer les domaines du site. Sinon : 400 pour tout le monde."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le pire. Au milieu du mur, en grand, il y avait la clé secrète du château : celle qui signe les cartons et les jetons. Il faut en changer. Et surtout, ne plus jamais l'écrire ici.",
      demande: "Fais lire <code>SECRET_KEY</code> dans l'environnement, sous le même nom, avec <code>\"cle-de-dev\"</code> comme valeur de secours.",
      montre: ["import os", "@"],
      reponses: ["SECRET_KEY = os.environ.get(\"SECRET_KEY\", \"cle-de-dev\")", "SECRET_KEY = os.getenv(\"SECRET_KEY\", \"cle-de-dev\")"],
      faux: [
        { t: "SECRET_KEY = \"cle-de-dev\"", non: "Écrite en toutes lettres, pour tous ceux qui liront le code. Elle doit venir de l'extérieur." },
        { t: "SECRET_KEY = os.environ[\"SECRET_KEY\"]", non: "Prudent. Mais chez toi, où rien n'est réglé, le château refuserait de s'ouvrir. Il manque la valeur de secours." },
        { t: "SECRET_KEY = os.environ.get(\"cle-de-dev\", \"SECRET_KEY\")", non: "À l'envers : tu cherches une variable nommée « cle-de-dev », et tu te rabats sur le mot « SECRET_KEY »." },
        { t: "SECRET_KEY = os.environ.get(\"SECRET_KEY\") == \"cle-de-dev\"", non: "Ça, c'est une question : vrai ou faux. On veut la clé elle-même." }
      ],
      preuve: { lang: "django", sortie: "chez toi : cle-de-dev\nen ligne : h8!x…", dans: ["# bientot/settings.py", "import os", "@", "# console", "import importlib, os", "from bientot import settings as reglages", "os.environ.pop(\"SECRET_KEY\", None)", "print(\"chez toi :\", importlib.reload(reglages).SECRET_KEY)", "os.environ[\"SECRET_KEY\"] = \"h8!x…\"", "print(\"en ligne :\", importlib.reload(reglages).SECRET_KEY)"] },
      indices: [
        "La même façon de lire la boîte que pour <code>DEBUG</code>, sans la comparaison.",
        "<code>os.environ.get</code> reçoit deux textes : le nom cherché, puis la valeur de secours.",
        "Et le résultat se range dans <code>SECRET_KEY</code>."
      ],
      reussite: "La nouvelle clé est dans un petit fichier <code>.env</code>, et ce fichier n'ira jamais avec le reste. Tison l'avale, pour plus de sûreté. Il la recrache : elle avait un goût."
    }
  ],
  fin: "L'homme en gris est reparti, sans courir. Il a eu le temps de noter deux mots : « chambre douze ». Esbroufe aussi a tout vu, à travers les murs. Il referme son carnet. « Vous avez sept jours, dit-il. Ils sont nombreux, mais ils marchent lentement. »",
  acquis: "Tu sais séparer les réglages de chez toi et ceux du site en ligne, et garder un secret hors du code.",
  suite: "« Comment le savez-vous ? » Il est déjà au bout du couloir, il secoue une poignée, il note quelque chose. Sept jours. M. Ménage pousse devant toi une caisse de mannequins en paille. « Avant un siège, monsieur, on répète. »"
};
