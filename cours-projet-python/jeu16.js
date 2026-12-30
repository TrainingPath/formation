/* Leçon 16 — « Pas l'ombre d'un dragon », épisode 16 : les retards, « à soi » dans get_object_or_404, la règle qui refuse, l'espace client.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Moi, louer ?",
  decor: "cagnard-cri",
  decorFin: "cagnard-valise",
  avant: "Les œufs vont au feu : c'est écrit depuis trois cents ans. Et Tison vient de pousser un cri, devant sa propre page.",
  debut: "<em>Espace de Tison. Une location en cours : l'ombre n° 41, depuis le 23/09/27.</em> « Je n'ai rien loué ! » Il relit. Il réfléchit. Son visage s'éclaire. « Alors c'est la mienne ! Je l'avais <em>dit</em> ! » On ne lui pose même plus le linge. On est le 18. Le 23, c'est jeudi.",
  but: "À chacun son espace, et rien que le sien.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Au septième soir, une ombre rentre toute seule. Sauf si quelqu'un est assis dessus. L'espace des vendeurs donne la liste de celles qui tardent. On est le 18.",
      demande: "Qui s'affiche ?",
      montre: ["# sorties, et pas rentrées :", "#   Vache   le 02/09/27", "#   Nuage   le 14/09/27", "#   n° 41   le 23/09/27", "limite = date(2027, 9, 18) - timedelta(days=7)", "", "for l in Location.objects.en_cours().filter(", "        date_debut__lt=limite):", "    print(l.ombre)"],
      reponses: ["Vache"],
      faux: [
        { t: "Vache\nNuage", non: "Le nuage n'est dehors que depuis quatre jours. Il a droit à sept." },
        { t: "Vache\nNuage\nn° 41", non: "Tu les affiches toutes. On ne veut que celles sorties avant la limite." },
        { t: "n° 41", non: "Elle est partie <em>après</em> la limite. Très après, même : elle n'est pas encore partie." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    ombre = models.CharField(max_length=50)", "    date_debut = models.DateField()", "    date_retour = models.DateField(null=True)", "    objects = LocationQuerySet.as_manager()", "# console", "from datetime import date, timedelta", "from boutique.models import Location", "for o, d, r in ((\"Vache\", 2, None), (\"Nuage\", 14, None), (\"Clocher\", 1, date(2027, 9, 8)), (\"n° 41\", 23, None)): Location.objects.create(ombre=o, date_debut=date(2027 + 300 * (d == 23), 9, d), date_retour=r)", "@"] },
      indices: [
        "Calcule la limite : le 18, moins sept jours.",
        "Le 11. On garde les sorties d'avant le 11.",
        "Il n'y en a qu'une."
      ],
      reussite: "La vache. Le boulanger dort dessus depuis seize jours. Quant à la 41 : elle n'est pas en retard, elle n'est pas à l'heure, et elle est pourtant « en cours ». M. Cadran toussote.",
      trouve: "En retard : pas rendue, et sortie depuis plus de sept jours."
    },
    {
      type: "toucher", code: true,
      recit: "Sous chaque location, un bouton « Rendre ». Tison change un chiffre dans l'adresse, pour voir. Au bout de la rue, l'ombre de Mme Olive lui glisse des mains, et rentre à la boutique, sous le nez du chien.",
      demande: "Où faut-il chercher la location, pour que ce soit forcément la sienne ?",
      montre: ["def rendre_vue(request, location_id):", "    location = get_object_or_404(", "        @, pk=location_id)", "    services.rendre(location)", "    return redirect(\"espace\")"],
      choix: [
        { t: "Location", non: "Parmi toutes celles de la ville. Il suffit de deviner un numéro." },
        { t: "Location.objects.en_cours()", non: "Parmi celles qui sont dehors. Celle de Mme Olive l'était." },
        { t: "Location.objects.de_client(request.user)", oui: true }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/services.py", "from django.utils import timezone", "def rendre(location): location.date_retour = timezone.now(); location.save()", "# boutique/views.py", "from django.http import HttpResponse", "from django.shortcuts import get_object_or_404, redirect", "from boutique import services", "from boutique.models import Location", "def espace(request): return HttpResponse(\"\")", "@", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"espace/\", views.espace, name=\"espace\"), path(\"rendre/<int:location_id>/\", views.rendre_vue)]", "# console", "from django.test import Client", "from boutique.models import Location, Ombre, User", "tison, olive = User.objects.create_user(\"tison\"), User.objects.create_user(\"olive\"); o = Ombre.objects.create(nom=\"M. Tilleul\")", "la_sienne, celle_d_olive = (Location.objects.create(client=u, ombre=o) for u in (tison, olive))", "c = Client(); c.force_login(tison)", "for nom, l in ((\"la sienne\", la_sienne), (\"celle d'Olive\", celle_d_olive)): print(nom, \":\", c.post(f\"/rendre/{l.id}/\").status_code)"], sortie: "la sienne : 302\ncelle d'Olive : 404" },
      indices: [
        "Le numéro vient de l'adresse. N'importe qui peut l'écrire.",
        "On ne cherche pas dans toute la table. On cherche dans ce qui est à lui.",
        "<code>request.user</code> dit qui il est, et cela, il ne peut pas l'inventer."
      ],
      reussite: "404. Pour lui, l'ombre de Mme Olive n'existe pas. Il va s'excuser. Elle lui tend un éventail : « Tenez. Vous fumez. »",
      trouve: "On cherche <em>dans ce qui est à lui</em>, avec <code>request.user</code>. Le reste n'existe pas : 404."
    },
    {
      type: "toucher",
      recit: "Il revient à la 41. « Je ne l'ai pas louée, je n'en veux pas, qu'elle rentre chez elle ! » Il appuie sur « Rendre ». Refusé. Il appuie plus fort. Refusé.",
      demande: "Il est bien connecté, et c'est bien la sienne. Quelle ligne de l'application lui dit non ?",
      choix: [
        { t: "<code>@login_required</code>", non: "Il est connecté. C'est même écrit en haut : <em>Espace de Tison.</em>" },
        { t: "<code>if request.method != \"POST\":</code>", non: "Il a appuyé sur le bouton, et fort. C'est bien un <code>POST</code>." },
        { t: "<code>get_object_or_404(Location.objects.de_client(request.user), pk=41)</code>", non: "Elle est à lui. Le registre y tient beaucoup." },
        { t: "<code>if d[\"rendue\"] &lt; d[\"louee\"]:</code>", oui: true }
      ],
      indices: [
        "Élimine : il est connecté, il a appuyé, et elle est à lui.",
        "On est le 18. Depuis quand l'a-t-il, d'après le registre ?",
        "Il la rendrait donc avant de l'avoir louée. Quelqu'un a écrit une règle, là-dessus."
      ],
      reussite: "<em>On ne rend pas avant d'avoir loué.</em> C'est la tienne, celle du 10. Elle fait très bien son travail. Tison la regarde de travers.",
      trouve: "Une règle bien placée s'applique à tout le monde, même quand on l'a oubliée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à faire la vraie page, celle de tout le monde : ce que l'on a loué, et que l'on n'a pas encore rendu. Avec le nom des ombres, et sans déranger la base à chaque ligne.",
      demande: "Donne les Location de la personne connectée, en cours, avec leur ombre chargée d'avance.",
      montre: ["# LocationQuerySet : de_client(user), en_cours()", "", "@login_required", "def espace(request):", "    return render(request, \"client/espace.html\", {", "        \"locations\": @,", "    })"],
      reponses: ["Location.objects.de_client(request.user).en_cours().select_related(\"ombre\")", "Location.objects.en_cours().de_client(request.user).select_related(\"ombre\")", "Location.objects.select_related(\"ombre\").de_client(request.user).en_cours()", "Location.objects.select_related(\"ombre\").en_cours().de_client(request.user)", "Location.objects.de_client(request.user).select_related(\"ombre\").en_cours()", "Location.objects.en_cours().select_related(\"ombre\").de_client(request.user)"],
      faux: [
        { t: "Location.objects.en_cours().select_related(\"ombre\")", non: "Celles de toute la ville. Mme Olive a déjà eu assez d'émotions." },
        { t: "Location.objects.de_client(request.user).select_related(\"ombre\")", non: "Toutes celles de sa vie. Même celles qu'on a rendues depuis longtemps." },
        { t: "Location.objects.de_client(request.user).en_cours()", non: "Les bonnes. Mais pour chaque nom d'ombre, la page retourne voir la base." }
      ],
      preuve: { lang: "django", affiche: true, dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/views.py", "from django.contrib.auth.decorators import login_required", "from django.shortcuts import render", "from boutique.models import Location", "@", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"espace/\", views.espace)]", "# templates/client/espace.html", "{% for l in locations %}{{ l.ombre.nom }} {% endfor %}", "# console", "from django.db import connection", "from django.test import Client", "from django.test.utils import CaptureQueriesContext", "from django.utils import timezone", "from boutique.models import Location, Ombre, User", "tison, olive = User.objects.create_user(\"tison\"), User.objects.create_user(\"olive\")", "for nom, u, r in ((\"Théière\", tison, None), (\"La grande\", tison, None), (\"Vache\", tison, timezone.now()), (\"M. Tilleul\", olive, None)): Location.objects.create(client=u, ombre=Ombre.objects.create(nom=nom), date_retour=r)", "c = Client(); c.force_login(tison)", "with CaptureQueriesContext(connection) as q: print(c.get(\"/espace/\").content.decode().strip())", "print(\"questions sur les locations :\", len(q) - 2)"], sortie: "Théière La grande\nquestions sur les locations : 1" },
      indices: [
        "Trois maillons, qui s'enchaînent après <code>Location.objects</code>.",
        "Qui ? <code>request.user</code>. Lesquelles ? Celles qui sont en cours.",
        "Et le dernier fait venir l'ombre dans le même voyage : <code>select_related</code>."
      ],
      reussite: "Chacun ouvre sa page, et ne voit que la sienne. Tison laisse la sienne ouverte, sur le comptoir, bien en vue. <em>Une location : la grande.</em>"
    }
  ],
  fin: "« Le 23, c'est jeudi, dit la mairesse, lentement. Donc, jeudi, Tison ira la louer. Donc, jeudi, elle sera là ! — Moi, louer ? dit Tison. Avec quel argent ? » Personne ne l'écoute. On s'embrasse. On ouvre une valise, puis dix.",
  acquis: "Tu sais donner à chacun son espace, sans qu'il puisse entrer dans celui des autres.",
  suite: "« Et la maman ? » dit Prune. Le silence revient. Si l'ombre vient, la mère vient avec. Et elle voudra ses œufs. Le capitaine regarde sa brouette. « On les lui rendra, dit la mairesse. Poliment. » Tison ouvre des yeux immenses. « <em>Froids ?</em> »"
};
