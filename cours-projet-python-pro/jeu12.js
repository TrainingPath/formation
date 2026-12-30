/* Leçon 12 — « Frapper avant d'entrer », épisode 12 : le montant vient du serveur, un pourcentage de couverture, l'essai qui bouche le trou, coverage run et --fail-under.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Soixante d'un coup",
  decor: "toc-huit",
  decorFin: "toc-soixante",
  avant: "Trois nuits de silence. À la cave, la vieille porte prend la place de quatre lits.",
  debut: "« Il est parti, le cadenas est bon, on peut la remettre dehors », dit Mme Chambranle. Il a fallu quatre personnes pour la descendre. Il en faut huit pour la remonter. « Elle a grossi ? » demande Tison. On la repose sous la gouttière, avec sa chaîne. Paillasson remonte aussi. Il pleut.",
  but: "Vendre au juste prix. Et trouver ce que personne n'a essayé.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On n'achète presque jamais de porte. Mais ce matin, M. Vasistas en achète une. Elle vaut soixante écus. Il en a payé deux. Il est très content de lui.",
      demande: "Touche la ligne qui l'a laissé choisir.",
      choix: [
        { t: "def acheter_vue(request, porte_id):", non: "Il veut acheter, il dit laquelle. Jusqu'ici, tout va bien." },
        { t: "    porte = Porte.objects.get(pk=porte_id)", non: "On va chercher la porte. Son prix est écrit dessus." },
        { t: "    montant = request.POST[\"montant\"]", oui: true },
        { t: "    Achat.objects.create(client=request.user, porte=porte, montant=montant)", non: "Elle écrit le montant qu'on lui donne. Demande-toi qui l'a donné." },
        { t: "    return redirect(\"mes_achats\")", non: "Elle l'emmène voir sa bonne affaire." }
      ],
      preuve: { lang: "django", corrige: "    montant = porte.prix_achat", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# portes/urls.py", "from django.http import HttpResponse", "from django.shortcuts import redirect", "from django.urls import path", "from portes.models import Achat, Porte", "@", "urlpatterns = [path(\"acheter/<int:porte_id>/\", acheter_vue), path(\"mes-achats/\", lambda r: HttpResponse(\"\"), name=\"mes_achats\")]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from portes.models import *", "Porte.objects.create(nom=\"Grenier\", prix_achat=60)", "c = Client(); c.force_login(User.objects.create_user(\"vasistas\")); c.post(\"/acheter/1/\", {\"montant\": \"2\"})", "print(\"facture :\", Achat.objects.get().montant)"], sortie: "facture : 60.00" },
      indices: [
        "D'où vient le montant de la facture ?",
        "Deux fois, dans cette vue, on lit quelque chose : une fois dans la base, une fois chez l'acheteur.",
        "Le bon prix est écrit sur la porte."
      ],
      reussite: "Le prix est sur la porte, au serveur. On le recopie sur la facture ce jour-là, et il n'en bouge plus. Même si, demain, la porte en vaut cent.",
      trouve: "Le montant se lit chez le serveur, et se fige sur la facture."
    },
    {
      type: "ecrire",
      recit: "« Tout est essayé ? » demande Maître Pêne. Tu appelles coverage. Il suit tes essais, et coche chaque instruction par où ils passent. Ici, il en compte cinq. Tu n'as qu'un essai : on achète, il en reste.",
      demande: "Quel pourcentage affiche-t-il ?",
      montre: ["from portes.erreurs import StockInsuffisant", "", "def prix(porte):", "    if porte.stock_vente <= 0:", "        raise StockInsuffisant(\"Plus rien\")", "    return porte.prix_achat"],
      reponses: ["80%", "80 %", "80"],
      faux: [
        { t: "100%", non: "Y a-t-il une ligne où il n'est jamais passé ? Il en restait, ce jour-là." },
        { t: "60%", non: "Une seule instruction manque. Une sur cinq." },
        { t: "50%", non: "Il ne compte pas les chemins. Il compte les instructions : <code>import</code>, <code>def</code>, <code>if</code>, <code>raise</code>, <code>return</code>." },
        { t: "20%", non: "Vingt, c'est ce qui manque." }
      ],
      preuve: { lang: "bash", dans: ["# portes/__init__.py", "# portes/erreurs.py", "class StockInsuffisant(Exception): pass", "# portes/services.py", "@", "# portes/tests.py", "from types import SimpleNamespace", "from django.test import SimpleTestCase", "from portes import services", "class PrixTests(SimpleTestCase):", "    def test_il_en_reste(self): self.assertEqual(services.prix(SimpleNamespace(stock_vente=2, prix_achat=60)), 60)", "# terminal", "django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py", "coverage run --include portes/services.py manage.py test > /dev/null 2>&1", "coverage report | awk '/^TOTAL/ { print $NF }'"], sortie: "80%" },
      indices: [
        "Suis l'essai du doigt : il en reste, donc quelle ligne saute-t-il ?",
        "Quatre instructions vues, sur cinq.",
        "Quatre cinquièmes, en pourcentage."
      ],
      reussite: "Quatre-vingts. « C'est beaucoup, dit Tison. — C'est une ligne que personne n'a jamais vue », dit Maître Pêne. Il hoche la tête, longtemps. Il aime bien coverage.",
      trouve: "La couverture ne dit pas ce qui marche. Elle montre où personne n'est allé."
    },
    {
      type: "toucher", code: true,
      recit: "Cette ligne, c'est le refus. La plus importante, donc : celle qui empêche de vendre une porte qu'on n'a plus. Et personne n'a jamais vérifié qu'elle dit non.",
      demande: "Quel essai y passe ?",
      montre: ["def test_le_refus(self):", "    @"],
      choix: [
        { t: "self.assertEqual(prix(porte(stock=9)), 60)", non: "Il en reste neuf. Tu reprends le même chemin, avec plus de monde." },
        { t: "self.assertRaises(StockInsuffisant, prix, porte(stock=0))", oui: true },
        { t: "self.assertEqual(prix(porte(stock=1)), 60)", non: "La dernière. Elle se vend encore." }
      ],
      preuve: { lang: "bash", dans: ["# portes/__init__.py", "# portes/erreurs.py", "class StockInsuffisant(Exception): pass", "# portes/services.py", "from portes.erreurs import StockInsuffisant", "", "def prix(porte):", "    if porte.stock_vente <= 0:", "        raise StockInsuffisant(\"Plus rien\")", "    return porte.prix_achat", "# portes/tests.py", "from types import SimpleNamespace", "from django.test import SimpleTestCase", "from portes.erreurs import StockInsuffisant", "from portes.services import prix", "def porte(stock): return SimpleNamespace(stock_vente=stock, prix_achat=60)", "class PrixTests(SimpleTestCase):", "    def test_il_en_reste(self): self.assertEqual(prix(porte(stock=2)), 60)", "    @", "# terminal", "django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py", "coverage run --include portes/services.py manage.py test > sortie 2>&1 && tail -1 sortie | grep -v checked | grep -v issues || true", "coverage report | awk '/^TOTAL/ { print $NF }'"], sortie: "100%" },
      indices: [
        "Que faut-il pour arriver jusqu'au <code>raise</code> ?",
        "Un rayon vide. Pas presque vide.",
        "Et l'essai doit attendre une exception."
      ],
      reussite: "Cent pour cent, et surtout : le refus refuse. Un trou dans la couverture cache souvent une règle que tout le monde croyait gardée.",
      trouve: "Un trou de couverture : souvent un refus que personne n'a essayé."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu donnes l'ordre au Portier. Qu'il joue les essais sous l'œil de coverage. Et qu'il refuse tout ce qui descend sous quatre-vingts. Pas pour monter : pour ne jamais redescendre.",
      demande: "En deux commandes : lance les essais de manage.py avec coverage ; puis affiche le rapport, en échec sous 80.",
      reponses: ["coverage run manage.py test\ncoverage report --fail-under=80", "coverage run manage.py test\ncoverage report --fail-under 80"],
      faux: [
        { t: "coverage run manage.py test\ncoverage report", non: "Il affiche soixante, il soupire, et il laisse passer. Il manque la barre à ne pas franchir." },
        { t: "coverage manage.py test\ncoverage report --fail-under=80", non: "coverage attend un verbe, avant le programme à suivre." },
        { t: "python manage.py test\ncoverage report --fail-under=80", non: "Les essais sont passés sans lui. Il n'a rien vu, il n'a rien à dire." },
        { t: "coverage run manage.py test\ncoverage report --fail-under=100", non: "Cent ? La moindre virgule sera rouge, et bientôt plus personne ne l'écoutera." }
      ],
      preuve: { lang: "bash", dans: ["# demande.sh", "@", "# terminal", "mkdir neuf; cd neuf; django-admin startproject ville . ; sed -i \"s/INSTALLED_APPS = \\[/INSTALLED_APPS = ['portes',/\" ville/settings.py; mkdir portes; touch portes/__init__.py", "printf '[run]\\ninclude = portes/services.py\\n' > .coveragerc", "printf 'def a(x):\\n    if x: return 1\\n    return 2\\n' > portes/services.py; cd ..", "essai() { cp -r neuf \"$1\"; printf 'from django.test import SimpleTestCase\\nfrom portes.services import a\\nclass T(SimpleTestCase):\\n    def test_a(self): %s\\n' \"$2\" > \"$1/portes/tests.py\"; (cd \"$1\"; bash -e ../demande.sh > /dev/null 2>&1) && echo \"$1 : vert\" || echo \"$1 : rouge\"; }", "printf 'def a(x):\\n    y = 1\\n    z = 2\\n    if x:\\n        return y\\n    return z\\n' > neuf/portes/services.py", "essai presque-tout \"self.assertEqual(a(1), 1)\"; essai presque-rien \"pass\""], sortie: "presque-tout : vert\npresque-rien : rouge" },
      indices: [
        "D'abord, on fait courir le programme sous surveillance. Le verbe veut dire « courir ».",
        "Ensuite, on demande le rapport.",
        "Le réglage du rapport dit « échoue sous » : <code>--fail-under</code>."
      ],
      reussite: "Un cliquet : cela monte, cela ne redescend pas. Maître Pêne trouve l'idée très belle. « Comme une serrure », dit-il. Il est presque dix heures."
    }
  ],
  fin: "22 h 14. Toc. Toc. Toc. Et, après chaque coup, la chaîne : <em>cling</em>. Le cadenas n'a pas bougé. En bas de la rue, un bruit, comme un rideau qui tombe. Puis un autre. Puis tous ensemble. « Quinze ! crie M. Vasistas. Trente ! Quarante-cinq ! »",
  acquis: "Tu sais où tes essais ne sont jamais allés. Et comment ne pas reculer.",
  suite: "Soixante d'un coup. Comme si l'on avait gardé les nuits en réserve. Maître Pêne reprend son cadenas. Il a l'air presque soulagé : il n'aimait pas sourire. Tison, lui, regarde l'écran du Portier. Il disait 8, depuis trois jours. Il dit 9."
};
