/* Leçon 12 — « Pas l'ombre d'un dragon », épisode 12 : un GET qui loue, la garde POST, l'ordre verrou-stock-écriture, atomic et select_for_update (vrai MySQL).
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "La dernière",
  decor: "cagnard-vitrine",
  decorFin: "cagnard-quatorze",
  avant: "Il ne reste qu'une ombre à louer. Et deux personnes viennent de la voir, en même temps.",
  debut: "À gauche, l'institutrice, et douze enfants rouges comme des tomates. À droite, Mme Olive, quatre-vingts ans, son éventail et son chien. Dans la vitrine, M. Tilleul, le dernier. Large, épais, un peu recousu. Elles posent la main sur la poignée à la même seconde. Il fait quarante-sept. « Mais secs », dit la mairesse.",
  but: "Louer pour de bon : tout ou rien, et à une seule personne.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Et s'il était déjà trop tard ? La semaine dernière, la boutique a loué des vaches à personne. Le navigateur de Mme Olive est prévoyant : il visite d'avance tous les liens de la page, au cas où. Même ceux qui louent.",
      demande: "Combien de vaches reste-t-il au rayon ?",
      montre: ["# boutique/views.py", "def louer_vue(request, ombre_id):", "    services.louer(request.user, ombre_id)", "    return redirect(\"mes_ombres\")", "", "# console", "# 3 vaches ; le navigateur visite /louer/1/, deux fois", "visiter(\"GET /louer/1/\", \"GET /louer/1/\")", "print(Ombre.objects.get(pk=1).stock_location)"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Il n'a fait que <em>visiter</em>, d'accord. Mais regarde la vue : elle loue à chaque passage." },
        { t: "2", non: "Il est passé deux fois. La vue ne s'en est pas étonnée." },
        { t: "0", non: "Il en restait trois. Encore un passage, et l'on y est." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/services.py", "from boutique.models import *", "class PlusDOmbre(Exception): pass", "def louer(client, ombre_id, nb_jours=7):", "    with transaction.atomic():", "        ombre = Ombre.objects.select_for_update().get(pk=ombre_id)", "        if ombre.stock_location <= 0:", "            raise PlusDOmbre(f\"Plus d'ombre de {ombre.nom}\")", "        location = Location.objects.create(client=client, ombre=ombre, date_debut=timezone.now(), nb_jours=nb_jours)", "        ombre.stock_location -= 1", "        ombre.save(update_fields=[\"stock_location\"])", "        return location", "# boutique/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"louer/<int:ombre_id>/\", views.louer_vue), path(\"mes-ombres/\", lambda r: HttpResponse(\"\"), name=\"mes_ombres\")]", "# console", "import contextlib, io", "from django.contrib.auth.models import User", "from django.test import Client", "from boutique.models import Ombre", "Ombre.objects.create(nom=\"Vache\", stock_location=3)", "c = Client(); c.force_login(User.objects.create_user(\"olive\"))", "def visiter(*demandes):", "    for d in demandes: c.get(d.split(\" \")[1])", "# boutique/views.py", "from django.shortcuts import redirect", "from boutique import services", "@"] },
      indices: [
        "Visiter un lien, c'est envoyer un <code>GET</code>.",
        "La vue regarde-t-elle comment on l'appelle ? Non. Elle loue.",
        "Trois, moins une par passage."
      ],
      reussite: "Deux vaches louées à Mme Olive, qui n'a rien demandé, et qui n'aime pas le lait. Un simple lien ne doit jamais rien changer.",
      trouve: "Un <code>GET</code> se déclenche tout seul. Il lit. Il ne loue pas."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut un vrai geste : un formulaire, un bouton, quelqu'un qui appuie. Tout le reste retourne à la vitrine, gentiment, et sans rien emporter.",
      demande: "Que mettre tout en haut de la vue ?",
      montre: ["def louer_vue(request, ombre_id):", "    @", "        return redirect(\"vitrine\")", "    services.louer(request.user, ombre_id)", "    return redirect(\"mes_ombres\")"],
      choix: [
        { t: "if request.method != \"POST\":", oui: true },
        { t: "if request.method == \"POST\":", non: "Ceux qui appuient sur le bouton n'obtiennent rien. Les curieux, eux, repartent avec une vache." },
        { t: "if not request.user.is_authenticated:", non: "Mme Olive est connectée, et son navigateur avec elle. Ce n'est pas la personne qui ne va pas, c'est le geste." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/services.py", "from boutique.models import *", "class PlusDOmbre(Exception): pass", "def louer(client, ombre_id, nb_jours=7):", "    with transaction.atomic():", "        ombre = Ombre.objects.select_for_update().get(pk=ombre_id)", "        if ombre.stock_location <= 0:", "            raise PlusDOmbre(f\"Plus d'ombre de {ombre.nom}\")", "        location = Location.objects.create(client=client, ombre=ombre, date_debut=timezone.now(), nb_jours=nb_jours)", "        ombre.stock_location -= 1", "        ombre.save(update_fields=[\"stock_location\"])", "        return location", "# boutique/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", lambda r: HttpResponse(\"\"), name=\"vitrine\"), path(\"louer/<int:ombre_id>/\", views.louer_vue), path(\"mes-ombres/\", lambda r: HttpResponse(\"\"), name=\"mes_ombres\")]", "# boutique/views.py", "from django.shortcuts import redirect", "from boutique import services", "@", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from boutique.models import Ombre", "Ombre.objects.create(nom=\"Vache\", stock_location=3)", "c = Client(); c.force_login(User.objects.create_user(\"olive\"))", "for geste in (\"get\", \"post\"): getattr(c, geste)(\"/louer/1/\"); print(geste, \":\", Ombre.objects.get().stock_location, \"au rayon\")"], sortie: "get : 3 au rayon\npost : 2 au rayon" },
      indices: [
        "On veut écarter tout ce qui n'est pas un envoi de formulaire.",
        "La demande sait comment elle est venue : <code>request.method</code>.",
        "Différent de <code>\"POST\"</code> : dehors."
      ],
      reussite: "Le navigateur visite tout ce qu'il veut. Les vaches ne bougent plus. Dehors, personne n'a lâché la poignée.",
      trouve: "Une vue qui écrit commence par : si ce n'est pas un <code>POST</code>, on s'en va."
    },
    {
      type: "ordonner",
      recit: "Deux mains, une poignée, une ombre. Si chacune regarde la vitrine avant de la prendre, chacune en voit une. Il faut donc faire les choses dans l'ordre.",
      demande: "Range les gestes du service. Un de trop.",
      morceaux: ["Ouvrir la transaction", "Prendre l'ombre, et la tenir : personne d'autre n'y touche", "Regarder s'il en reste", "Noter la location, et en enlever une du rayon", "Valider, et lâcher l'ombre"],
      intrus: [{ t: "Regarder d'avance, de loin, pour gagner du temps", non: "Entre l'instant où tu regardes et celui où tu tiens, quelqu'un d'autre est passé." }],
      indices: [
        "La transaction enveloppe tout, du premier geste au dernier.",
        "On ne regarde le rayon qu'une fois l'ombre bien en main.",
        "On écrit si c'est permis. Et l'on ne lâche qu'à la toute fin."
      ],
      reussite: "La seconde n'est pas refusée : elle attend. Une demi-seconde, le temps que la première ait fini. Et quand elle regarde à son tour, le rayon dit la vérité.",
      trouve: "D'abord tenir, ensuite regarder. Celui qui regarde avant de tenir a déjà tort."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elles poussent la porte ensemble. Pas une ne lâche. Tison se cache les yeux, puis il écarte deux griffes. Cette fois, c'est la vraie base, et ce sont deux vraies mains.",
      demande: "En deux lignes : ouvre un bloc tout ou rien ; dedans, prends dans ombre celle dont la clé vaut ombre_id, en la verrouillant.",
      montre: ["def louer(client, ombre_id):", "    @", "        if ombre.stock_location <= 0:", "            raise PlusDOmbre(f\"Plus d'ombre de {ombre.nom}\")", "        Location.objects.create(client=client, ombre=ombre)", "        ombre.stock_location -= 1", "        ombre.save(update_fields=[\"stock_location\"])"],
      reponses: ["with transaction.atomic():\n    ombre = Ombre.objects.select_for_update().get(pk=ombre_id)", "with transaction.atomic():\n    ombre = Ombre.objects.select_for_update().get(id=ombre_id)"],
      faux: [
        { t: "with transaction.atomic():\n    ombre = Ombre.objects.get(pk=ombre_id)", non: "Elles regardent ensemble, elles en voient une chacune, et tout s'emmêle. Il manque la main qui tient." },
        { t: "with transaction.atomic():\n    ombre = Ombre.objects.select_for_update().filter(pk=ombre_id)", non: "<code>filter</code> rend un ensemble, même s'il n'y en a qu'une dedans. Et un ensemble n'a pas de stock." },
        { t: "if True:\n    ombre = Ombre.objects.select_for_update().get(pk=ombre_id)", non: "Un verrou sans transaction, Django n'en veut pas : il ne saurait pas quand le lâcher." }
      ],
      preuve: { lang: "django", affiche: true, dans: ["# mysql", "# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/services.py", "from boutique.models import *", "class PlusDOmbre(Exception): pass", "@", "# console", "from django.contrib.auth.models import User", "from boutique.models import Location, Ombre", "from boutique.services import PlusDOmbre, louer", "t = Ombre.objects.create(nom=\"M. Tilleul\", stock_location=1)", "def essaie(nom):", "    u = User.objects.create_user(nom)", "    def f():", "        try: louer(u, t.id)", "        except PlusDOmbre as e: print(e)", "    return f", "ensemble(essaie(\"institutrice\"), essaie(\"olive\"))", "print(\"locations :\", Location.objects.count()); print(\"au rayon :\", Ombre.objects.get().stock_location)"], sortie: "Plus d'ombre de M. Tilleul\nlocations : 1\nau rayon : 0" },
      indices: [
        "La première ligne ouvre un bloc : elle finit par deux points.",
        "<code>transaction.atomic()</code>, avec le mot qui ouvre un fichier, d'habitude.",
        "La seconde : on choisit pour modifier, <code>select_for_update()</code>, puis <code>get</code>."
      ],
      reussite: "Un clic. Mme Olive l'a eue, d'un cheveu blanc. L'institutrice lit : <em>Plus d'ombre de M. Tilleul.</em> Elle ne dit rien. Les douze enfants non plus."
    }
  ],
  fin: "Mme Olive déroule M. Tilleul sur le trottoir. Elle s'assied au milieu. Elle regarde à gauche, à droite. Il est vraiment large. « Eh bien ? dit-elle. Vous attendez quoi ? On se serre. » À quatorze, et un chien, on tient très bien.",
  acquis: "Tu sais louer la dernière ombre à une seule personne, même quand elles sont deux.",
  suite: "Ce soir-là, pour la première fois en trois cents ans, la vitrine est vide. La mairesse entre, sans s'éventer. Elle ferme la porte derrière elle. « Je ne veux plus louer, dit-elle. J'achète. Tout. »"
};
