/* Leçon 2 — « La Langue fourchue », épisode 2 : settings, le mot de passe hors du code, print(qs.query), connection.queries.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Ce qu'il a vraiment dit",
  decor: "table-truchement",
  decorFin: "table-mots",
  avant: "La reine Cinabre a insulté Madame Un. Truchement, l'interprète à la langue fendue, a traduit. Et Madame Un a eu l'air touchée. Quelque chose ne va pas.",
  debut: "Sous la table, du côté bleu, un tuyau de cuivre descend chez les Alignés. C'est par là que passent les phrases. « Si l'on savait <em>écouter</em> le tuyau », murmure Tison. Pour cela, il faut d'abord qu'il soit bien branché. Et que personne d'autre n'écoute.",
  but: "Entends ce que Truchement dit pour de vrai.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le branchement est écrit sur une plaque : quelle langue, quelle maison, quelle porte, quel mot de passe. La plaque est vissée au mur, et le couloir est plein de monde. Une ligne te fait froid dans le dos.",
      demande: "Touche la ligne qu'il ne faut pas laisser ainsi.",
      montre: ["DATABASES = {", "    'default': {", "        'ENGINE': 'django.db.backends.mysql',", "        'NAME': 'paix',", "        'USER': 'truchement',", "        'PASSWORD': 'soufre1234',", "        'HOST': '127.0.0.1',", "        'PORT': '3306',", "    }", "}"],
      choix: [
        { t: "'ENGINE': 'django.db.backends.mysql',", non: "Il dit seulement dans quel accent parler. Ce n'est pas un secret." },
        { t: "'PASSWORD': 'soufre1234',", oui: true },
        { t: "'HOST': '127.0.0.1',", non: "Leur porte est sur cette même machine. Tout le monde le sait." },
        { t: "'PORT': '3306',", non: "C'est la porte habituelle, celle de tous les MySQL." }
      ],
      preuve: { lang: "django", corrige: "'PASSWORD': os.environ.get('CLE_DU_TUYAU'),", sortie: "mot de passe lisible dans le fichier : non", dans: ["# plaque/reglages.py", "import os", "@", "# console", "print(\"mot de passe lisible dans le fichier :\", \"oui\" if \"soufre\" in open(\"plaque/reglages.py\").read() else \"non\")"] },
      indices: [
        "Tout ce qui est dans ce fichier sera copié, partagé, relu par d'autres.",
        "Une seule de ces lignes permet d'entrer.",
        "Elle devrait venir de l'environnement, avec <code>os.environ.get(…)</code>."
      ],
      reussite: "Tu dévisses, tu grattes, tu revisses. Le mot de passe est maintenant dehors, là où seul le serveur sait le lire. Dans le couloir, un homme très bien habillé range son calepin, déçu.",
      trouve: "<code>DATABASES</code> dit à Django où parler et dans quel accent. Le mot de passe vient de l'environnement, jamais du code."
    },
    {
      type: "toucher", code: true,
      recit: "Il y a un geste, un seul, qui montre la phrase <em>avant</em> qu'elle parte. Truchement n'ouvre même pas la bouche : ce qu'il dirait s'écrit sur le mur. On abrège la liste des colonnes par trois points.",
      demande: "Que lit-on sur le mur ?",
      montre: ["qs = Delegue.objects.filter(camp=\"fond\", rang__lte=3)", "print(qs.query)"],
      choix: [
        { t: "SELECT … FROM paix_delegue WHERE (camp = fond AND rang <= 3)", oui: true },
        { t: "SELECT … FROM Delegue WHERE (camp = fond AND rang <= 3)", non: "En face, personne ne s'appelle <code>Delegue</code>. La table porte le nom de l'application, puis celui du modèle, en minuscules." },
        { t: "SELECT … FROM paix_delegue WHERE (camp = fond OR rang <= 3)", non: "Dans un même <code>filter</code>, la virgule veut dire « et »." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    camp = models.CharField(max_length=10)", "    rang = models.IntegerField()", "# console", "from paix.models import Delegue", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()):", "    @", "dire(qs)"] },
      indices: [
        "Deux conditions, et une virgule entre elles.",
        "Le modèle <code>Delegue</code> vit dans l'application <code>paix</code>.",
        "Application, tiret bas, modèle : tout en minuscules."
      ],
      reussite: "Les lettres bleues montent sur la pierre. Mot pour mot, ce que tu avais demandé. Pour <em>cette</em> phrase-là, Truchement n'a rien changé. Il te regarde faire. Il a compris ce que tu cherches.",
      trouve: "<code>print(qs.query)</code> montre le SQL prévu, sans l'envoyer. La table s'appelle <code>application_modele</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et pour celles qui sont déjà parties ? Elles sont dans le tuyau : <code>connection.queries</code>, le journal de tout ce qui a vraiment été dit. Tu le vides, puis tu fais un essai, pour bien comprendre quand il parle.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["reset_queries()", "qs = Delegue.objects.filter(camp=\"fond\")", "print(qs.query is not None, len(connection.queries))", "delegues = list(qs)", "print(len(connection.queries))"],
      reponses: ["True 0\n1"],
      faux: [
        { t: "True 1\n2", non: "Préparer une phrase, la relire sur le mur : rien n'est encore passé dans le tuyau." },
        { t: "True 1\n1", non: "Regarder le SQL prévu ne l'envoie pas. La première phrase part plus tard." },
        { t: "True 0\n0", non: "<code>list(qs)</code> a besoin des vraies lignes. Là, il faut bien qu'il parle." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model): camp = models.CharField(max_length=10)", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue", "@"] },
      indices: [
        "<code>connection.queries</code> ne compte que les phrases réellement envoyées.",
        "Construire un QuerySet n'envoie rien.",
        "En faire une liste, si."
      ],
      reussite: "Zéro, puis une. Il ne parle que lorsqu'on a besoin d'une réponse. « C'est un métier où l'on économise sa salive », dit Truchement, sans sourire.",
      trouve: "<code>connection.queries</code> : le journal des requêtes <em>réellement</em> parties. Construire n'envoie rien, lire envoie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir, la table est vide. Le journal est là, ouvert au discours de la reine. Avant de lire, tu refais le geste une fois, lentement : il faut que tes outils, eux, ne mentent pas.",
      demande: "En deux lignes : dans <code>qs</code>, les délégués dont le <code>camp</code> est <code>\"ciel\"</code>. Puis affiche le SQL prévu.",
      reponses: ["qs = Delegue.objects.filter(camp=\"ciel\")\nprint(qs.query)", "qs = Delegue.objects.filter(camp=\"ciel\")\nprint(str(qs.query))"],
      faux: [
        { t: "qs = Delegue.objects.filter(camp=\"ciel\")\nprint(qs)", non: "Pour afficher les délégués eux-mêmes, il a dû poser la question. Tu voulais la phrase, pas la réponse." },
        { t: "qs = Delegue.objects.filter(camp=\"ciel\")\nprint(qs.sql)", non: "Ce tiroir-là n'existe pas. En anglais, une requête, c'est une <em>query</em>." },
        { t: "qs = Delegue.objects.filter(camp=\"ciel\")\nprint(connection.queries)", non: "Le journal est vide : rien n'est encore parti. On veut ce qu'il <em>dirait</em>." }
      ],
      preuve: { lang: "django", sortie: "SELECT … FROM paix_delegue WHERE camp = ciel\nphrases envoyées : 0", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=40)", "    camp = models.CharField(max_length=10)", "# console", "import contextlib, io, re", "from django.db import connection, reset_queries", "from paix.models import Delegue", "Delegue.objects.create(nom=\"Suie\", camp=\"ciel\"); reset_queries()", "with contextlib.redirect_stdout(io.StringIO()) as vu:", "    @", "print(re.sub(r'(\"[^\"]*\"\\.\"[^\"]*\"(, )?)+ FROM', '… FROM', vu.getvalue(), count=1).replace('\"paix_delegue\".', '').replace('\"', '').strip())", "print(\"phrases envoyées :\", len(connection.queries))"] },
      indices: [
        "La première ligne, tu l'as écrite hier : la classe, <code>objects</code>, <code>filter</code>.",
        "La seconde affiche un tiroir du QuerySet.",
        "Ce tiroir porte le mot anglais pour « requête »."
      ],
      reussite: "La phrase s'écrit sur le mur, et le tuyau reste silencieux. Tes outils marchent. Alors tu ouvres le journal, à la page d'hier."
    }
  ],
  fin: "La reine avait dit : « ver de terre », « froide », « la cave ». Et Truchement avait dit : « <em>SA MAJESTÉ SALUE LA PROFONDEUR DE VOS GALERIES. ELLE ADMIRE CETTE TABLE. ELLE REGRETTE CE SILENCE.</em> » Tu relis. Derrière toi, un coussin glisse sur la pierre. Il est là. Il a tout vu.",
  acquis: "Tu sais lire le SQL que l'ORM prépare, et le journal de ce qu'il a vraiment envoyé.",
  suite: "« Cent ans que je fais cela, dit Truchement. Dans les deux sens. Si vous parlez, la guerre reprend demain. » Il replie sa langue. « Laissez-moi les vingt jours qui restent. Après, vous leur direz tout. Même le pire. » Le pire ? Il est déjà parti."
};
