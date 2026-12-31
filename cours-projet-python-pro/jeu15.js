/* Leçon 15 — « Frapper avant d'entrer », épisode 15 : trier avant de découper, get_page tolérant, ruff format, assertNumQueries.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Deux cent dix portes",
  decor: "toc-trottoir",
  decorFin: "toc-crounch",
  avant: "Pour que la vieille porte s'ouvre, il suffit de lui… Le chien a mangé la suite.",
  debut: "Ce matin, la cour est vide. La porte du grenier n'y est plus. Les gens ont fait du rangement : une porte qui donne sur un mur, à quoi bon ? Ils les ont toutes sorties. Deux cent dix portes, couchées sur les trottoirs, sous la pluie. Celle de Clenche est quelque part dedans.",
  but: "Chercher vite, page après page, sans harceler la base.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Le registre dit où chacune a été posée. Dix par page. Tu notes, tu tournes. À la page 3, tu retombes sur une porte de la page 1. Et d'autres ne se montrent jamais.",
      demande: "Que faut-il ajouter, avant de découper ?",
      montre: ["portes = Porte.objects.filter(dehors=True)@", "page = Paginator(portes, 10).get_page(numero)"],
      choix: [
        { t: ".distinct()", non: "Il n'y a pas de doubles dans la base. C'est l'ordre qui change, d'une page à l'autre." },
        { t: ".select_related(\"lieu\")", non: "Cela épargne des voyages. Cela ne range rien." },
        { t: ".order_by(\"nom\")", oui: true },
        { t: ".count()", non: "Tu voulais des portes. Tu n'as plus qu'un nombre." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Lieu(models.Model): nom = models.CharField(max_length=50)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    dehors = models.BooleanField(default=True)", "    lieu = models.ForeignKey(Lieu, null=True, on_delete=models.PROTECT)", "# console", "import warnings", "from django.core.paginator import Paginator", "from portes.models import Porte", "for i in range(25): Porte.objects.create(nom=f\"porte {i:02}\")", "numero = 1", "with warnings.catch_warnings(record=True) as w:", "    warnings.simplefilter(\"always\")", "    exec('''", "@", "''')", "print(\"Django s'inquiète\" if w else \"chaque page est à sa place\")"], sortie: "chaque page est à sa place" },
      indices: [
        "Sans consigne, la base rend les lignes comme cela l'arrange.",
        "Et rien ne dit que cela l'arrangera pareil la fois d'après.",
        "On découpe une liste rangée."
      ],
      reussite: "Rangées par nom. La page 3 est toujours la page 3. Django te prévenait, d'ailleurs, en jaune. Personne ne lit le jaune.",
      trouve: "On trie, puis on pagine. Jamais l'inverse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Vingt-trois portes grises, déjà. Tison tape l'adresse lui-même, avec deux griffes, et beaucoup de confiance : <code>?page=abc</code>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# 23 portes, 10 par page", "p = Paginator(grises, 10).get_page(\"abc\")", "print(p.number, \"sur\", p.paginator.num_pages)"],
      reponses: ["1 sur 3"],
      faux: [
        { t: "abc sur 3", non: "<code>get_page</code> ne se fâche pas, mais il ne fait pas semblant non plus. Il choisit une vraie page." },
        { t: "3 sur 3", non: "La dernière, c'est pour les nombres trop grands. Ceci n'est pas un nombre." },
        { t: "1 sur 2", non: "Dix, dix, et trois qui restent. Elles ont aussi droit à leur page." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.core.paginator import Paginator", "grises = list(range(23))", "@"] },
      indices: [
        "Combien de pages, pour vingt-trois portes ? La dernière peut être presque vide.",
        "<code>get_page</code> pardonne tout.",
        "Quand on ne comprend pas le numéro, on ouvre le livre au début."
      ],
      reussite: "La première. <code>get_page</code> ne renvoie personne. « Il est poli, dit Tison. — Il est prudent », dit Maître Pêne.",
      trouve: "<code>get_page</code> : n'importe quoi mène à une vraie page."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Rouge. » Ton code marche, mais le Portier le trouve mal peigné : un espace ici, une virgule là. On n'en discute pas. C'est une machine qui décide du style, et c'est une machine qui le refait.",
      demande: "Fais remettre en forme tout le dossier.",
      montre: ["$ ruff format --check .", "1 file would be reformatted"],
      reponses: ["ruff format .", "ruff format"],
      faux: [
        { t: "ruff check .", non: "Lui, il cherche les fautes. Il n'y en a pas. C'est la coiffure, qui ne va pas." },
        { t: "ruff format --check .", non: "Il regarde encore, et il redit la même chose. Laisse-le faire." },
        { t: "ruff fix .", non: "Ce verbe n'existe pas chez lui." }
      ],
      preuve: { lang: "bash", ecran: ["echo '$ ruff format --check .'", "ruff format --check . 2>&1 | tail -1"], avant: ["export RUFF_NO_CACHE=true", "printf 'def prix(base,jours):\\n  return base+jours\\n' > services.py"], dans: ["@", "ruff format --check ."], sortie: "1 file reformatted\n1 file already formatted" },
      indices: [
        "C'est la même commande, sans la retenue.",
        "<code>--check</code> veut dire « regarde, et ne touche à rien ».",
        "Deux mots, et l'endroit."
      ],
      reussite: "« Vert. » Tout le monde écrit pareil, et plus personne n'en parle. Cela fait gagner, à peu près, une dispute par jour.",
      trouve: "<code>ruff format</code> refait. Avec <code>--check</code>, il regarde seulement."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La liste s'affiche vite, enfin : une question pour compter, une pour la page. Tu veux que cela dure, même le jour où quelqu'un viendra « simplifier ».",
      demande: "En deux lignes : dans un bloc qui n'admet que 2 requêtes, fais demander /catalogue/ par self.client.",
      montre: ["def test_deux_questions(self):", "    @"],
      reponses: ["with self.assertNumQueries(2):\n    self.client.get(\"/catalogue/\")"],
      faux: [
        { t: "self.client.get(\"/catalogue/\")\nself.assertNumQueries(2)", non: "Le compteur arrive après la bataille. Il doit entourer la visite." },
        { t: "with self.assertNumQueries(1):\n    self.client.get(\"/catalogue/\")", non: "Il faut bien compter les portes pour savoir combien de pages il y a. Cela fait une question de plus." },
        { t: "with self.assertNumQueries(2):\n    self.client.get(\"/catalogue\")", non: "Sans la barre du bout, Django répond « à côté », sans rien demander à la base. Zéro question." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# portes/urls.py", "from django.core.paginator import Paginator", "from django.http import HttpResponse", "from django.urls import path", "from portes.models import Porte", "def catalogue(request):", "    page = Paginator(Porte.objects.select_related(\"lieu\").order_by(\"nom\"), 10).get_page(1)", "    return HttpResponse(\" \".join(f\"{p.nom} ({p.lieu.nom})\" for p in page))", "urlpatterns = [path(\"catalogue/\", catalogue)]", "# portes/tests.py", "from django.test import TestCase", "from portes.models import *", "class CatalogueTests(TestCase):", "    def setUp(self):", "        for i in range(12): Porte.objects.create(nom=f\"porte {i:02}\", lieu=Lieu.objects.create(nom=f\"lieu {i}\"))", "    @", "# console", "from django.db.models import QuerySet", "essayer(\"aujourd'hui\")", "QuerySet.select_related = lambda self, *noms: self", "essayer(\"simplifié\")"], sortie: "aujourd'hui : vert\nsimplifié : rouge" },
      indices: [
        "Un essai de Django sait compter les questions posées à la base.",
        "Il le fait autour d'un bloc : <code>with</code>.",
        "<code>assertNumQueries</code>, puis, décalée, la visite."
      ],
      reussite: "Un commentaire dirait « attention ». Un essai, lui, dit non. « La voilà ! » crie Mme Chambranle, le doigt sur l'écran."
    }
  ],
  fin: "<em>Grenier, un jour de pluie. Grise. Une griffure, en bas à gauche.</em> La griffure, c'est Tison. Trottoir du bas, devant le 240. On descend en courant. Et l'on entend, tout en bas, près de la rivière, un bruit régulier. Crounch. Crounch.",
  acquis: "Tu sais chercher dans une foule, et empêcher la page de redevenir lente.",
  suite: "Un dragon gris, haut comme trois maisons, remonte la rue. Il prend une porte, délicatement, entre deux dents. Crounch. « Service des encombrants, dit-il, très poli. Je sais, je suis en avance. Il y en avait tellement. » Il en prend une autre. Elle est grise."
};
