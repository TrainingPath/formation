/* Leçon 11 — « Frapper avant d'entrer », épisode 11 : tout ou rien, update_fields, la mémoire et la base, refresh_from_db puis exiger.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Un dimanche",
  decor: "toc-dimanche",
  decorFin: "toc-sifflet",
  avant: "Deux nuits sans trois coups. La ville respire. Loquet, lui, attend toujours.",
  debut: "Il reste une porte que tout le monde veut : <em>Un dimanche</em>. Derrière, c'est dimanche. Rien d'autre. Des tartines, une fenêtre ouverte, personne n'est pressé. « Il y a un dimanche où papa est encore là », dit Loquet. Il a trois boutons et un caillou. Il voudrait savoir si cela suffit.",
  but: "Louer d'un seul geste : tout, ou rien. Et le prouver.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Louer, c'est écrire deux fois : la location, puis le stock. Or, ce matin, un coup de vent a coupé le courant. Pile entre les deux.",
      demande: "Il y avait trois portes en rayon. Qu'est-ce qui s'affiche ?",
      montre: ["def louer(client, porte):", "    with transaction.atomic():", "        Location.objects.create(client=client, porte=porte)", "        raise CoupDeVent", "        porte.stock_location -= 1", "        porte.save()", "", "# après le coup de vent, on regarde dans la base", "print(\"locations :\", Location.objects.count())", "print(\"en rayon :\", Porte.objects.get().stock_location)"],
      reponses: ["locations : 0\nen rayon : 3"],
      faux: [
        { t: "locations : 1\nen rayon : 3", non: "Quelqu'un aurait une location, et la porte serait toujours là. C'est justement ce que <code>atomic</code> empêche." },
        { t: "locations : 1\nen rayon : 2", non: "On n'est jamais arrivé jusqu'au stock." },
        { t: "locations : 0\nen rayon : 2", non: "Le stock n'a pas eu le temps de bouger." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "import re", "from django.contrib.auth.models import User", "from django.db import transaction", "from portes.models import *", "class CoupDeVent(Exception): pass", "code = '''", "@", "'''", "avant, apres = code.split(\"# après\")", "exec(avant)", "p = Porte.objects.create(nom=\"Un dimanche\", stock_location=3)", "try: louer(User.objects.create_user(\"loquet\"), p)", "except CoupDeVent: pass", "exec(\"# après\" + apres)"] },
      indices: [
        "Que s'est-il passé avant la coupure ? Une écriture sur deux.",
        "<code>atomic</code> : toutes, ou aucune.",
        "La première est donc reprise."
      ],
      reussite: "Zéro et trois : comme si l'on n'avait rien fait. Une demi-location, c'est quelqu'un qui part par une porte que personne n'a notée.",
      trouve: "<code>transaction.atomic()</code> : tout, ou rien."
    },
    {
      type: "toucher", code: true,
      recit: "Tu lis une fiche. Pendant ce temps, Mme Chambranle y change le prix. Puis toi, tu enregistres un départ. Et son prix redevient celui d'avant. Elle te regarde.",
      demande: "Comment n'écrire que ta case ?",
      montre: ["toi  = Porte.objects.get(pk=1)", "elle = Porte.objects.get(pk=1)", "elle.prix_location = 9", "elle.save()", "", "toi.stock_location -= 1", "@"],
      choix: [
        { t: "toi.save()", non: "Toute la fiche, telle que tu l'avais lue. Avec l'ancien prix dessus : cinq écus, de nouveau." },
        { t: "toi.save(update_fields=[\"stock_location\"])", oui: true },
        { t: "toi.save(update_fields=[\"prix_location\"])", non: "Tu n'écris qu'une case, en effet. La sienne. Et ton départ n'est noté nulle part." },
        { t: "toi.refresh_from_db()", non: "Tu relis la fiche, neuve et exacte. Et tu viens d'oublier ton propre départ." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from portes.models import Porte", "Porte.objects.create(nom=\"Un dimanche\", prix_location=5, stock_location=3)", "@", "p = Porte.objects.get(); print(\"prix\", p.prix_location, \"| en rayon\", p.stock_location)"], sortie: "prix 9.00 | en rayon 2" },
      indices: [
        "Tu as en main une copie de la fiche, déjà un peu vieille.",
        "<code>save()</code> tout seul recopie toutes les cases.",
        "On peut lui donner la liste de celles qu'on a changées."
      ],
      reussite: "Neuf écus, deux en rayon. Chacun écrit sa case, et personne n'efface l'autre. Mme Chambranle ne te regarde plus.",
      trouve: "<code>update_fields</code> : on n'écrit que ce qu'on a changé."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Et l'essai ? Il loue par la vraie page, puis il regarde le stock. Dans la base, il en reste deux. L'essai, lui, a toujours la même porte en main, depuis le début.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["self.porte = Porte.objects.create(nom=\"Un dimanche\",", "                                  stock_location=3)", "self.client.post(f\"/louer/{self.porte.id}/\")", "print(self.porte.stock_location)"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "La base dit deux. Mais tu n'as pas regardé la base : tu as regardé ce que tu tenais en main." },
        { t: "1", non: "Une seule location, une seule porte de moins. Et encore : où ?" }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# portes/services.py", "from decimal import Decimal", "from portes.models import *", "class StockInsuffisant(Exception): pass", "def louer(client, porte_id, nb_jours=7):", "    with transaction.atomic():", "        porte = Porte.objects.select_for_update().get(pk=porte_id)", "        if porte.stock_location <= 0:", "            raise StockInsuffisant(f\"Plus de {porte.nom}\")", "        loc = Location.objects.create(client=client, porte=porte, date_debut=timezone.now(), nb_jours=nb_jours)", "        porte.stock_location -= 1", "        porte.save(update_fields=[\"stock_location\"])", "        return loc", "# portes/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from portes import services", "def louer_vue(request, porte_id):", "    services.louer(request.user, porte_id); return HttpResponse(\"\")", "urlpatterns = [path(\"louer/<int:porte_id>/\", louer_vue)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from portes.models import *", "class Essai: pass", "self = Essai(); self.client = Client(); self.client.force_login(User.objects.create_user(\"loquet\"))", "@", "if Porte.objects.get().stock_location != 2: print(\"la base n'a pas bougé\")"] },
      indices: [
        "Qui a changé le stock ? La vue, avec sa propre porte.",
        "<code>self.porte</code> est un objet Python, en mémoire.",
        "Personne ne l'a prévenu."
      ],
      reussite: "Trois. L'essai regarde un vieux portrait. S'il s'en contentait, il serait rouge à tort. Ou vert à tort, ce qui est pire.",
      trouve: "Un objet en mémoire ne sait pas que la base a changé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il faut lui rouvrir les yeux. Et c'est seulement après qu'on exige.",
      demande: "En deux lignes : fais relire self.porte dans la base ; puis exige que son stock_location vaille 2.",
      reponses: ["self.porte.refresh_from_db()\nself.assertEqual(self.porte.stock_location, 2)", "self.porte.refresh_from_db()\nself.assertEqual(2, self.porte.stock_location)", "self.porte = Porte.objects.get(pk=self.porte.pk)\nself.assertEqual(self.porte.stock_location, 2)"],
      faux: [
        { t: "self.assertEqual(self.porte.stock_location, 2)\nself.porte.refresh_from_db()", non: "Tu exiges, puis tu ouvres les yeux." },
        { t: "self.porte.save()\nself.assertEqual(self.porte.stock_location, 2)", non: "<code>save</code> écrit ta vieille fiche par-dessus la neuve. Tu voulais lire." },
        { t: "self.porte.refresh_from_db()\nself.assertEqual(self.porte.stock_location, 3)", non: "Trois, c'était avant. Quelqu'un vient de partir." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# portes/services.py", "from decimal import Decimal", "from portes.models import *", "class StockInsuffisant(Exception): pass", "def louer(client, porte_id, nb_jours=7):", "    with transaction.atomic():", "        porte = Porte.objects.select_for_update().get(pk=porte_id)", "        if porte.stock_location <= 0:", "            raise StockInsuffisant(f\"Plus de {porte.nom}\")", "        loc = Location.objects.create(client=client, porte=porte, date_debut=timezone.now(), nb_jours=nb_jours)", "        porte.stock_location -= 1", "        porte.save(update_fields=[\"stock_location\"])", "        return loc", "# portes/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from portes import services", "def louer_vue(request, porte_id):", "    services.louer(request.user, porte_id); return HttpResponse(\"\")", "urlpatterns = [path(\"louer/<int:porte_id>/\", louer_vue)]", "# portes/tests.py", "from django.contrib.auth.models import User", "from django.test import TestCase", "from portes.models import *", "class LouerTests(TestCase):", "    def test_louer(self):", "        self.client.force_login(User.objects.create_user(\"loquet\"))", "        self.porte = Porte.objects.create(nom=\"Un dimanche\", stock_location=3)", "        self.client.post(f\"/louer/{self.porte.id}/\")", "        @", "# console", "from portes import services", "from portes.models import Location", "essayer(\"le service\")", "services.louer = lambda client, porte_id: Location.objects.create(client=client, porte_id=porte_id); essayer(\"celui qui oublie le stock\")"], sortie: "le service : vert\ncelui qui oublie le stock : rouge" },
      indices: [
        "Un objet de Django sait se relire tout seul.",
        "Le verbe : rafraîchir, depuis la base. En anglais, avec des soulignés.",
        "Puis une égalité, comme d'habitude."
      ],
      reussite: "Vert, et pour une bonne raison. « Trois boutons et un caillou, dit Mme Chambranle. C'est exactement le prix. »"
    }
  ],
  fin: "Loquet entre dans son dimanche. On entend une radio, une cuillère dans un bol. Et, dans la cuisine, quelqu'un qui siffle. Il ne va pas voir. Il s'assied dans le couloir, contre le mur, et il écoute. Une heure. Puis il se lève, et il rentre.",
  acquis: "Tu sais écrire deux fois comme si c'était une. Et vérifier dans la base, pas dans ta main.",
  suite: "« Tu l'as vu ? — Non. J'ai pas frappé. C'était trop bien. » 22 h 14. Rien, pour la troisième nuit. À la cave, on a mis quarante lits, pour ceux du bas de la rue, qui n'ont plus de porte. Et la vieille verte prend la place de quatre."
};
