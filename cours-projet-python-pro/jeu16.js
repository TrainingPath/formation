/* Leçon 16 — « Frapper avant d'entrer », épisode 16 : user_passes_test renvoie à la connexion, la serrure sur la vue, qui est en retard, promouvoir un vendeur.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Quelqu'un y tient ?",
  decor: "toc-titre",
  decorFin: "toc-rendue",
  avant: "La porte de Clenche est entre les dents de Ramasse-Miettes, du service des encombrants.",
  debut: "« Quelqu'un y tient ? » demande Ramasse-Miettes, la bouche pleine. Il ne mange que ce à quoi personne ne tient. C'est le règlement : il demande trois fois. « Une fois. Deux fois… » Tison lui saute au museau, et s'agrippe à la clenche. « Moi ! J'y tiens ! » Le dragon louche. « À quel titre ? »",
  but: "Donner à chacun son espace. Et à Tison, un titre.",
  etapes: [
    {
      type: "ecrire",
      recit: "Seul un vendeur peut retirer une porte de la pile. C'est écrit. Tison essaie, d'une patte, sans se connecter. Puis connecté : il est client. Mme Chambranle, vendeuse, essaie à son tour.",
      demande: "Quels codes, pour /vendeur/, dans cet ordre, sur une ligne ?",
      montre: ["def est_vendeur(u):", "    return u.groups.filter(name=\"Vendeur\").exists()", "", "@user_passes_test(est_vendeur)", "def espace_vendeur(request):", "    return HttpResponse(\"La pile\")"],
      reponses: ["302 302 200"],
      faux: [
        { t: "302 403 200", non: "On l'attendrait. Mais <code>user_passes_test</code> ne sait dire qu'une chose : va te connecter. Même à quelqu'un qui l'est déjà." },
        { t: "403 403 200", non: "Il n'interdit pas. Il renvoie à la page de connexion, à chaque fois." },
        { t: "302 200 200", non: "Client, ce n'est pas vendeur. Il est bien entré, mais pas par ici." }
      ],
      preuve: { lang: "django", dans: ["# portes/urls.py", "from django.contrib.auth.decorators import user_passes_test", "from django.http import HttpResponse", "from django.urls import path", "@", "urlpatterns = [path(\"vendeur/\", espace_vendeur)]", "# console", "from django.contrib.auth.models import Group, User", "from django.test import Client", "t, c = User.objects.create_user(\"tison\"), User.objects.create_user(\"chambranle\")", "c.groups.add(Group.objects.create(name=\"Vendeur\")); codes = []", "for u in (None, t, c):", "    n = Client()", "    if u: n.force_login(u)", "    codes.append(n.get(\"/vendeur/\").status_code)", "print(*codes)"], sortie: "302 302 200" },
      indices: [
        "Que fait ce décorateur quand la réponse est non ?",
        "Il ne regarde pas si l'on est déjà connecté.",
        "Une redirection, c'est 302."
      ],
      reussite: "Refusé deux fois, poliment. « On me dit d'aller me connecter, crie Tison. J'y suis ! — Alors ce n'est pas un titre », dit le dragon. Il serre un peu.",
      trouve: "<code>user_passes_test</code> : celui qui n'a pas le droit part à la connexion."
    },
    {
      type: "toucher", code: true,
      recit: "« Et si je passais par la cave ? » L'adresse pour retirer une porte n'est dans aucun menu. Elle est donc très bien cachée. Tison la devine en deux secondes.",
      demande: "Que poser au-dessus de cette vue ?",
      montre: ["@", "def retirer(request, porte_id):", "    services.retirer(porte_id)", "    return redirect(\"pile\")"],
      choix: [
        { t: "@login_required", non: "Tison est connecté. Tous les clients aussi. Ils viendraient se servir." },
        { t: "@user_passes_test(est_vendeur)", oui: true },
        { t: "@transaction.atomic", non: "Le retrait se fera d'un bloc, très proprement. Par n'importe qui." }
      ],
      preuve: { lang: "django", dans: ["# portes/urls.py", "from django.contrib.auth.decorators import login_required, user_passes_test", "from django.db import transaction", "from django.http import HttpResponse", "from django.shortcuts import redirect", "from django.urls import path", "def est_vendeur(u): return u.groups.filter(name=\"Vendeur\").exists()", "retirees = []", "class services:", "    @staticmethod", "    def retirer(porte_id): retirees.append(porte_id)", "@", "urlpatterns = [path(\"retirer/<int:porte_id>/\", retirer), path(\"pile/\", lambda r: HttpResponse(\"\"), name=\"pile\")]", "# console", "from django.contrib.auth.models import Group, User", "from django.test import Client", "from portes.urls import retirees", "t, c = User.objects.create_user(\"tison\"), User.objects.create_user(\"chambranle\"); c.groups.add(Group.objects.create(name=\"Vendeur\"))", "for u in (t, c):", "    n = Client(); n.force_login(u); n.post(\"/retirer/43/\"); print(u, \":\", \"retirée\" if retirees else \"rien\"); retirees.clear()"], sortie: "tison : rien\nchambranle : retirée" },
      indices: [
        "Une adresse absente du menu n'est pas une adresse fermée.",
        "Il faut poser la question sur la vue elle-même.",
        "Et la bonne question : quel est ton rôle ?"
      ],
      reussite: "Une porte qu'on ne montre pas reste une porte. On ne cache pas : on ferme. « Le menu, c'est pour les gens gentils », résume Mme Chambranle.",
      trouve: "Le menu guide. La serrure est sur la vue."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et qui manque, chez vous ? » demande le dragon, intéressé malgré lui. L'espace des vendeurs le sait. On est le 26 octobre.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# Location en cours : pere_de_loquet, partie le 9, 7 jours", "#                     clenche, partie le 23, 7 jours", "", "for loc in Location.objects.en_cours().order_by(\"date_debut\"):", "    fin = loc.date_debut + timedelta(days=loc.nb_jours)", "    print(loc.client, \"en retard\" if fin < aujourdhui else fin.day)"],
      reponses: ["pere_de_loquet en retard\nclenche 30"],
      faux: [
        { t: "pere_de_loquet en retard\nclenche en retard", non: "Partie le 23, pour sept jours. Le septième soir n'est pas encore là." },
        { t: "pere_de_loquet 16\nclenche 30", non: "Le 16 est passé depuis dix jours. Pour lui, on n'affiche plus la date." },
        { t: "pere_de_loquet en retard\nclenche 29", non: "Vingt-trois, plus sept." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "class Location(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)", "    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from datetime import datetime, timedelta, timezone as tz", "from django.contrib.auth.models import User", "from portes.models import *", "aujourdhui = datetime(2027, 10, 26, tzinfo=tz.utc)", "for nom, jour in ((\"clenche\", 23), (\"pere_de_loquet\", 9)): Location.objects.create(client=User.objects.create_user(nom), porte=Porte.objects.create(nom=\"x\"), date_debut=datetime(2027, 10, jour, tzinfo=tz.utc))", "@"] },
      indices: [
        "Pour chacun, calcule le dernier jour.",
        "Le premier est-il passé, au 26 ? Et le second ?",
        "D'abord celui qui est parti le plus tôt."
      ],
      reussite: "Le 30. La nuit où tout s'arrête. Le soir où, de son côté à elle, la clenche ne tournera plus. Mme Chambranle s'assied sur le trottoir.",
      trouve: "Le septième soir de Clenche, c'est le 30 octobre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« À quel titre ? » répète le dragon. La clenche glisse. Mme Chambranle court à l'écran. Elle est administratrice. Elle seule peut faire de Tison un vendeur.",
      demande: "u est le compte de Tison. Ajoute-lui le groupe dont le nom est Vendeur.",
      reponses: ["u.groups.add(Group.objects.get(name=\"Vendeur\"))"],
      faux: [
        { t: "u.groups.set([Group.objects.get(name=\"Vendeur\")])", non: "<code>set</code> remplace tout. Le voilà vendeur, et il n'est plus client. Il avait pourtant une location." },
        { t: "u.groups.add(\"Vendeur\")", non: "Tu lui donnes un mot. Il lui faut le groupe lui-même : va le chercher." },
        { t: "u.groups = Group.objects.get(name=\"Vendeur\")", non: "On ne remplace pas la liste de ses groupes d'un coup. On y ajoute." },
        { t: "Group.objects.create(name=\"Vendeur\")", non: "Il existe déjà, ce groupe. Et Tison n'est toujours pas dedans." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.contrib.auth.models import Group, User", "u = User.objects.create_user(\"tison\"); u.groups.add(Group.objects.create(name=\"Client\")); Group.objects.create(name=\"Vendeur\")", "@", "print(\"tison :\", *u.groups.order_by(\"name\").values_list(\"name\", flat=True))"], sortie: "tison : Client Vendeur" },
      indices: [
        "D'abord aller chercher le groupe, par son nom.",
        "Puis l'ajouter aux groupes de <code>u</code>.",
        "<code>u.groups</code>, et le verbe « ajouter »."
      ],
      reussite: "« Tison est maintenant vendeur. » Il le crie, la joue contre une dent. Le dragon lit l'écran, de très près. Il lit tout. Même les petites lignes."
    }
  ],
  fin: "« Alors, on y tient », dit Ramasse-Miettes. Il pose la porte par terre, tout doucement, et s'essuie la bouche. « Je repasse le 31. Ce soir-là, je prends ce qui est dehors. C'est le règlement. » Il lève les yeux vers le haut de la rue. « La vieille verte aussi. »",
  acquis: "Tu sais ouvrir à chacun son espace, et fermer les autres pour de bon.",
  suite: "On remonte la porte de Clenche à bout de bras. Toujours des briques. « Il faut en tailler une autre, dit Mme Chambranle. La même, qui mène au même endroit. — Vous savez faire ? — Moi, non. » Elle va chercher un carnet taché. « Le magicien, lui, savait. »"
};
