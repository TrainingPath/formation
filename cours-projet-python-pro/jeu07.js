/* Leçon 7 — « Frapper avant d'entrer », épisode 7 : source du serializer, l'essai qui traverse tout, la base de test, Content-Type.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Les absents",
  decor: "toc-liste",
  decorFin: "toc-calendrier",
  avant: "Le père de Loquet n'est pas rentré. Sa porte donne sur un autre quai.",
  debut: "Il n'est pas le seul. Une famille, à la plage. Deux étudiantes, <em>Bibliothèque, la nuit</em>. Un monsieur, <em>Fond du jardin</em>, qui cherchait son chat. Toutes ces portes donnent à côté, maintenant. Au village voisin, une machine peut les chercher, si on lui envoie la liste. Elle ne lit pas les pages. Elle lit du JSON.",
  but: "Donner la liste, rien que la liste. Et prouver qu'elle arrive.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Ta réponse part. La machine renvoie un point d'interrogation. Tu lui as dit que la plage était au lieu 4. « Quatre <em>quoi</em> ? » dit Clenche. Chaque porte a un <code>lieu</code>, et ce lieu a un <code>nom</code>.",
      demande: "Complète la source, pour qu'elle reçoive le nom, et non le numéro.",
      montre: ["class PorteSerializer(serializers.ModelSerializer):", "    lieu = serializers.CharField(source=@)", "", "    class Meta:", "        model = Porte", "        fields = [\"nom\", \"lieu\"]"],
      reponses: ["\"lieu.nom\""],
      faux: [
        { t: "\"nom\"", non: "Le nom de la porte, deux fois. Où est-elle ? On ne le sait toujours pas." },
        { t: "\"lieu__nom\"", non: "Deux soulignés, c'est pour les filtres. Ici, on suit les points, comme en Python." },
        { t: "\"lieu\"", non: "Tu répètes le nom de la case. DRF refuse net : il ne voit pas ce que cela change." },
        { t: "\"porte.lieu.nom\"", non: "On est déjà dans la porte. Pars de là." },
        { t: "lieu.nom", non: "Sans guillemets, Python cherche une variable nommée <code>lieu</code>. C'est un chemin, écrit en toutes lettres." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    lieu = models.ForeignKey(Lieu, on_delete=models.PROTECT)", "# portes/api.py", "from rest_framework import serializers", "from portes.models import Porte", "@", "# console", "import json", "from portes.api import PorteSerializer", "from portes.models import *", "p = Porte.objects.create(nom=\"Plage, marée basse\", lieu=Lieu.objects.create(id=4, nom=\"Bord de mer\"))", "print(json.dumps(PorteSerializer(p).data, ensure_ascii=False))"], sortie: "{\"nom\": \"Plage, marée basse\", \"lieu\": \"Bord de mer\"}" },
      indices: [
        "Pars de la porte, et avance jusqu'au nom du lieu.",
        "On passe d'un objet à l'autre avec un signe très petit.",
        "Deux mots, un point entre les deux. Et des guillemets autour."
      ],
      reussite: "« Bord de mer. » La machine remercie. On choisit ce qui sort, case par case : elle n'a pas besoin de connaître nos stocks.",
      trouve: "<code>source=\"lieu.nom\"</code> : ce qui sort, c'est toi qui le choisis."
    },
    {
      type: "toucher", code: true,
      recit: "Silence. Elle ne reçoit plus rien. Dans <code>urls.py</code>, quelqu'un a écrit <code>api/porte/</code>, sans le s. Le Portier l'a laissé passer : il lisait le code, il ne jouait pas encore les essais. Désormais, si.",
      demande: "Lequel de ces quatre devient rouge ?",
      montre: ["def test_les_portes(self):", "    @"],
      choix: [
        { t: "self.assertEqual(Porte.objects.louables().count(), 1)", non: "Il parle à la base, directement. Il n'est jamais passé par l'adresse." },
        { t: "self.assertEqual(self.client.get(\"/api/portes/\").status_code, 200)", oui: true },
        { t: "self.assertIn(\"nom\", PorteSerializer(self.plage).data)", non: "Le serializer va très bien. C'est la route, pour aller jusqu'à lui, qui est coupée." },
        { t: "self.assertTrue(self.plage.est_louable)", non: "La plage est louable, oui. Personne ne peut le lire, voilà tout." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# portes/api.py", "from rest_framework import serializers, viewsets", "from portes.models import Porte", "class PorteSerializer(serializers.ModelSerializer):", "    class Meta:", "        model = Porte", "        fields = [\"nom\"]", "class PorteViewSet(viewsets.ReadOnlyModelViewSet):", "    queryset = Porte.objects.order_by(\"nom\")", "    serializer_class = PorteSerializer", "# portes/urls.py", "from django.urls import path", "from portes.api import PorteViewSet", "urlpatterns = [path(\"api/porte/\", PorteViewSet.as_view({\"get\": \"list\"}))]", "# portes/tests.py", "from django.test import TestCase", "from portes.api import PorteSerializer", "from portes.models import Porte", "class ApiTests(TestCase):", "    def setUp(self):", "        self.plage = Porte.objects.create(nom=\"Plage\", stock_location=2)", "    @", "# console", "essayer(\"rejoué\")"], sortie: "rejoué : rouge" },
      indices: [
        "Trois de ces essais prennent un raccourci.",
        "Un seul fait tout le chemin : l'adresse, la vue, la base, le retour.",
        "<code>self.client</code> est un petit navigateur."
      ],
      reussite: "Un essai d'intégration ne regarde pas une pièce. Il fait le tour de la maison, et il revient dire s'il a pu passer.",
      trouve: "<code>self.client.get(…)</code> traverse tout : adresse, vue, base."
    },
    {
      type: "ecrire",
      recit: "« Vos essais effacent tout, sans arrêt ? » s'inquiète Mme Chambranle. L'un d'eux s'appelle <code>test_on_jette_tout</code>, et il fait exactement cela. Dans la vraie base, il y a trois cents portes.",
      demande: "Combien y en a-t-il après ces deux commandes ? En chiffres.",
      montre: ["python manage.py test > essais.txt 2>&1", "python manage.py shell -v 0 -c \"print(Porte.objects.count())\""],
      reponses: ["300"],
      faux: [
        { t: "0", non: "Ce serait une très mauvaise journée. Django n'a jamais laissé un essai s'approcher de la vraie base." },
        { t: "1", non: "D'où viendrait-elle ? Les essais ont travaillé ailleurs." }
      ],
      preuve: { lang: "bash", dans: ["# portes/__init__.py", "# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "# portes/tests.py", "from django.test import TestCase", "from portes.models import Porte", "class PorteTests(TestCase):", "    def test_on_jette_tout(self):", "        Porte.objects.create(nom=\"Plage\")", "        Porte.objects.all().delete()", "        self.assertEqual(Porte.objects.count(), 0)", "# terminal", "django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py", "python manage.py makemigrations portes > /dev/null; python manage.py migrate > /dev/null", "python manage.py shell -v 0 -c \"from portes.models import Porte; Porte.objects.bulk_create([Porte(nom=str(n)) for n in range(1, 301)])\"", "@"], sortie: "300" },
      indices: [
        "Où les essais travaillent-ils ?",
        "Django crée une base pour eux, et la détruit en sortant.",
        "La vraie n'a rien vu passer."
      ],
      reussite: "Elles y sont toutes. Dans la base, en tout cas. Dans la rue, c'est une autre histoire, et personne n'a pensé à en faire une copie.",
      trouve: "Les essais ont leur propre base. La vraie n'y passe jamais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La liste part : trente et un noms. Et pour qu'une lettre oubliée ne la coupe plus jamais, tu laisses un essai derrière toi. Il vérifiera que ce qui arrive est bien du JSON.",
      demande: "En deux lignes : range dans r un GET sur /api/absents/ ; exige que son Content-Type soit application/json.",
      reponses: ["r = self.client.get(\"/api/absents/\")\nself.assertEqual(r[\"Content-Type\"], \"application/json\")", "r = self.client.get(\"/api/absents/\")\nself.assertEqual(\"application/json\", r[\"Content-Type\"])", "r = self.client.get(\"/api/absents/\")\nself.assertEqual(r.headers[\"Content-Type\"], \"application/json\")"],
      faux: [
        { t: "r = self.client.get(\"/api/absents\")\nself.assertEqual(r[\"Content-Type\"], \"application/json\")", non: "Sans la barre du bout, Django te renvoie ailleurs. Tu lis l'étiquette d'une redirection." },
        { t: "r = self.client.get(\"/api/absents/\")\nself.assertEqual(r.content_type, \"application/json\")", non: "La réponse se lit comme un dictionnaire : l'en-tête, entre crochets." },
        { t: "r = self.client.get(\"/api/absents/\")\nself.assertEqual(r[\"Content-Type\"], \"json\")", non: "Son nom complet tient en deux mots, avec une barre." }
      ],
      preuve: { lang: "django", dans: ["# portes/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from rest_framework.decorators import api_view", "from rest_framework.response import Response", "@api_view([\"GET\"])", "def absents(request): return Response([{\"nom\": \"Père de Loquet\", \"porte\": \"Quai numéro 3\"}])", "urlpatterns = [path(\"api/absents/\", absents)]", "# portes/tests.py", "from django.test import TestCase", "class ApiTests(TestCase):", "    def test_les_absents(self):", "        @", "# console", "essayer(\"la liste\")", "from portes import urls", "from django.urls import path, clear_url_caches", "urls.urlpatterns[:] = [path(\"api/absents/\", lambda r: HttpResponse(\"<h1>Les absents</h1>\"))]; clear_url_caches()", "from django.http import HttpResponse", "essayer(\"une jolie page\")"], sortie: "la liste : vert\nune jolie page : rouge" },
      indices: [
        "La première ligne ressemble à ce que fait un navigateur.",
        "Un en-tête se lit dans la réponse, comme une case de dictionnaire.",
        "Puis <code>self.assertEqual</code>, avec les deux textes."
      ],
      reussite: "Vert. La machine a la liste. Elle répondra ce soir. Loquet a dessiné son père au dos d'un ticket, au cas où elle ne saurait pas lire les noms."
    }
  ],
  fin: "Elle répond avant la nuit. <em>Cherché. Aucun de ces lieux n'existe plus.</em> Mme Soupente lit, replie la feuille, et sert la soupe à tout le monde, sans un mot. M. Vasistas a compté autrement. Quinze par nuit, il en reste deux cent dix : quatorze nuits.",
  acquis: "Tu sais donner ce qu'il faut, rien de plus, et prouver que cela arrive.",
  suite: "Il pose le doigt sur le calendrier. « La nuit du 30, ce sera le numéro 1. » Tout le monde regarde le plancher de la boutique. 22 h 14. Toc, toc, toc. Alors Loquet frappe aussi, de son petit poing. Toc, toc, toc. Et l'on répond."
};
