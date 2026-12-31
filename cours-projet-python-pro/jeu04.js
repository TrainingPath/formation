/* Leçon 4 — « Frapper avant d'entrer », épisode 4 : sqlmigrate ne change rien, SET_NULL veut null=True, une migration qui passe par hasard, class Meta et son index.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Quinze par nuit",
  decor: "toc-registre",
  decorFin: "toc-croix",
  avant: "Chaque nuit, après les trois coups, des portes de la rue oublient où elles mènent.",
  debut: "Qui a taillé ces portes ? Mme Chambranle descend un vieux registre. « Un magicien. Il est arrivé sur une colline vide, il a planté une porte dans le vent, et la ville est venue après. » Trois cents lignes. Au bout de chacune, la même note : <em>d'après la première</em>. « La première ? — Le numéro 1. C'est nous. »",
  but: "Faire entrer les portes dans la base, sans rien laisser au hasard.",
  etapes: [
    {
      type: "ecrire",
      recit: "Tu as dessiné le plan : un lieu, une porte, une location. Django en a tiré une migration. Avant de l'appliquer, tu demandes à voir le SQL. Il est très beau. Trois tables, au cordeau.",
      demande: "Combien de ces tables y a-t-il, maintenant, dans la base ? En chiffres.",
      montre: ["python manage.py makemigrations portes", "python manage.py sqlmigrate portes 0001"],
      reponses: ["0"],
      faux: [
        { t: "3", non: "C'est ce que le plan promet. Personne ne l'a encore construit." },
        { t: "1", non: "Ni une, ni trois. Aucune de ces deux commandes ne parle à la base." }
      ],
      preuve: { lang: "bash", dans: ["# portes/__init__.py", "# portes/models.py", "from django.conf import settings", "from django.db import models", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    lieu = models.ForeignKey(Lieu, on_delete=models.PROTECT)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "# terminal", "django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py", "{", "@", "} > plan.txt", "grep -c \"CREATE TABLE\" plan.txt | sed 's/^3$/le plan en dessine trois/' >&2", "python3 -c 'import sqlite3; print(sqlite3.connect(\"db.sqlite3\").execute(\"SELECT count(*) FROM sqlite_master WHERE name LIKE \\\"portes%\\\"\").fetchone()[0])'"], sortie: "0" },
      indices: [
        "La première commande écrit un fichier.",
        "La seconde montre ce que ce fichier ferait.",
        "Et celle qui le fait s'appelle <code>migrate</code>. L'as-tu lancée ?"
      ],
      reussite: "Zéro. <code>sqlmigrate</code> montre, <code>migrate</code> fait. On regarde toujours avant de creuser : c'est vrai aussi pour les murs.",
      trouve: "<code>sqlmigrate</code> montre le SQL. Seul <code>migrate</code> touche à la base."
    },
    {
      type: "toucher", code: true,
      recit: "Chaque porte louée a son menuisier. S'il s'en va, la porte reste, et la case se vide : <code>SET_NULL</code>. C'est une décision, pas un détail. Django refuse le plan tout entier.",
      demande: "Que manque-t-il ?",
      montre: ["menuisier = models.ForeignKey(Menuisier,", "    @, on_delete=models.SET_NULL)"],
      choix: [
        { t: "blank=True", non: "<code>blank</code> parle du formulaire. Ici, c'est la base qui ne supporte pas le vide." },
        { t: "default=None", non: "Tu proposes le vide. La colonne, elle, le refuse toujours." },
        { t: "null=True", oui: true },
        { t: "unique=True", non: "Une seule porte par menuisier. Il ne va pas aimer. Et le vide n'a toujours pas de place." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Menuisier(models.Model):", "    nom = models.CharField(max_length=50)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    @", "# console", "from portes.models import *", "m = Menuisier.objects.create(nom=\"Tenon\"); Porte.objects.create(nom=\"Grenier\", menuisier=m); m.delete()", "p = Porte.objects.get(); print(\"la porte est là, sans menuisier\" if p.menuisier is None else \"?\")"], sortie: "la porte est là, sans menuisier" },
      indices: [
        "La case doit pouvoir être vide.",
        "Dans la base, le vide a un nom, et ce n'est pas zéro.",
        "Il est déjà dans <code>SET_NULL</code>."
      ],
      reussite: "Accepté. Supprimer, vider, ou refuser : ce n'est pas à Django d'en décider. C'est à la boutique.",
      trouve: "<code>on_delete</code> : une décision. <code>SET_NULL</code> demande <code>null=True</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Chez toi, tout passe. Sur la machine du Portier, tout tombe : <code>Lieu matching query does not exist.</code> Il part d'une base neuve, lui. Dans ta migration, une ligne a eu de la chance.",
      demande: "Touche-la.",
      choix: [
        { t: "Lieu = apps.get_model(\"portes\", \"Lieu\")", non: "Elle ne cherche personne. Elle va chercher le modèle, et il est là." },
        { t: "Porte = apps.get_model(\"portes\", \"Porte\")", non: "Même chose : un modèle, tel qu'il est à cette étape. Il existe." },
        { t: "rue = Lieu.objects.get(nom=\"Rue des Battants\")", oui: true },
        { t: "Porte.objects.create(nom=\"Numéro 1\", lieu=rue)", non: "Elle crée, elle ne suppose rien. Mais on n'arrive même pas jusqu'à elle." }
      ],
      preuve: { lang: "bash", corrige: "rue, neuve = Lieu.objects.get_or_create(nom=\"Rue des Battants\")", dans: ["# portes/__init__.py", "# portes/models.py", "from django.db import models", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    lieu = models.ForeignKey(Lieu, on_delete=models.PROTECT)", "# lignes.py", "@", "# terminal", "django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py", "python manage.py makemigrations portes > /dev/null", "{ printf 'from django.db import migrations\\n\\ndef poser(apps, schema_editor):\\n'; sed 's/^/    /' lignes.py; printf '\\nclass Migration(migrations.Migration):\\n    dependencies = [(\"portes\", \"0001_initial\")]\\n    operations = [migrations.RunPython(poser)]\\n'; } > portes/migrations/0002_numero_un.py", "python manage.py migrate > sortie 2>&1 || { tail -1 sortie | grep -o \"Lieu matching.*\"; exit 0; }", "python manage.py shell -v 0 -c \"from portes.models import Porte; print(Porte.objects.get().nom, 'est posé')\""], sortie: "Numéro 1 est posé" },
      indices: [
        "Chez toi, la rue était déjà dans la base. Tu l'avais tapée à la main, un jour.",
        "Chez lui, la base est vide. Quelle ligne compte sur quelqu'un ?",
        "<code>get</code> veut trouver. Il ne fabrique pas."
      ],
      reussite: "La rue existait chez toi, par hasard. Avec <code>get_or_create</code>, elle existera partout. Une base neuve, chaque matin : le Portier oublie tout, et c'est son métier.",
      trouve: "La CI part d'une base neuve. Ce qui passe par hasard y tombe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On cherche une porte par son nom mille fois par jour. Sans répertoire, la base les relit toutes, depuis la première. Tu en poses un maintenant, tant que c'est vide : sur une table pleine, ce sera long.",
      demande: "Écris la classe Meta de Porte : un seul index, sur le champ nom.",
      reponses: ["class Meta:\n    indexes = [models.Index(fields=[\"nom\"])]"],
      faux: [
        { t: "class Meta:\n    index = [models.Index(fields=[\"nom\"])]", non: "Django ne connaît pas <code>index</code>, tout court. Il en attend une liste, au pluriel." },
        { t: "class Meta:\n    indexes = models.Index(fields=[\"nom\"])", non: "Un seul index, d'accord. Mais dans une liste." },
        { t: "class Meta:\n    indexes = [models.Index(\"nom\")]", non: "Il faut lui dire de quels champs : <code>fields=</code>, et encore une liste." },
        { t: "class Meta:\n    indexes = [models.Index(fields=[\"lieu\"])]", non: "Un répertoire par lieu. On cherche par nom : il faudra encore tout relire." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    lieu = models.CharField(max_length=50, default=\"\")", "    @", "# console", "from portes.models import Porte", "print(\"trouvée sans rien relire\" if \"SEARCH\" in Porte.objects.filter(nom=\"Grenier\").explain() else \"tout relu\")"], sortie: "trouvée sans rien relire" },
      indices: [
        "Une classe dans la classe, avec une seule ligne dedans.",
        "Le mot est au pluriel, et il attend une liste de <code>models.Index</code>.",
        "Chaque index reçoit <code>fields</code>, qui est une liste de noms."
      ],
      reussite: "La base ouvre à la bonne page, sans feuilleter. « Et pour savoir où elles mènent ? demande Clenche. — Il n'y a pas d'index pour cela », dis-tu."
    }
  ],
  fin: "Le soir, Clenche glisse un mot sous la vieille porte : QUI ÊTES-VOUS ? 22 h 14. Toc, toc, toc. Elle attend un peu, puis elle ouvre. Le mot est par terre, trempé. Personne n'y a touché. « Il ne sait peut-être pas lire », dit-elle.",
  acquis: "Tu sais décider de la base avant qu'elle soit pleine. Après, elle décide pour toi.",
  suite: "M. Vasistas a fini son plan : la rue, de bas en haut. Quinze croix par nuit. Jamais quatorze. Et toujours les suivantes : 300, 285, 270, 255. Il trace une flèche, et regarde où elle va. « Ce n'est pas un hasard, dit-il, très bas. Ça monte. »"
};
