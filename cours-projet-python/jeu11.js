/* Leçon 11 — « Pas l'ombre d'un dragon », épisode 11 : user_passes_test renvoie à la porte, l'API répond 403, deux groupes à la fois, has_permission.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Hors service",
  decor: "cagnard-retard",
  decorFin: "cagnard-peuplier",
  avant: "Mme Persienne raccommode les vieilles ombres avec la sienne. Il n'en reste qu'un mouchoir. Et M. Cadran, l'horloge municipale, est en retard.",
  debut: "Il s'est endormi. Debout, au soleil, douze minutes. Toute la ville a déjeuné à midi douze. « Il me faudrait une heure d'ombre, dit-il, sans tourner la tête. — Une horloge solaire, à l'ombre ? dit la mairesse. Hors service, alors. » Ici, chacun a des droits. Encore faut-il savoir lesquels.",
  but: "Décider qui a le droit de quoi, du côté du serveur, là où personne ne triche.",
  etapes: [
    {
      type: "toucher",
      recit: "La mairesse veut mettre toutes les ombres à dix écus. Elle a un compte, elle s'est connectée, elle marche droit vers la page des vendeurs. « Je suis la mairesse ! » Mais son badge dit : Client.",
      demande: "Où l'envoie Django ?",
      montre: ["@user_passes_test(est_vendeur)", "def tarifs(request):", "    return render(request, \"tarifs.html\")"],
      choix: [
        { t: "Sur la page des tarifs, mais sans les boutons", non: "La vue n'a même pas commencé. Le décorateur répond avant elle." },
        { t: "Sur la page de connexion, encore une fois", oui: true },
        { t: "Nulle part : elle reçoit un code 404", non: "La page existe. On ne lui cache pas la porte, on ne la lui ouvre pas." }
      ],
      preuve: { lang: "django", dans: ["# boutique/roles.py", "from django.contrib.auth.models import Group", "ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN = \"Client\", \"Vendeur\", \"Administrateur\"", "def creer_roles():", "    for nom in (ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN): Group.objects.get_or_create(name=nom)", "def est_vendeur(user): return user.groups.filter(name__in=[ROLE_VENDEUR, ROLE_ADMIN]).exists()", "def est_admin(user): return user.groups.filter(name=ROLE_ADMIN).exists()", "# boutique/views.py", "from django.contrib.auth.decorators import user_passes_test", "from django.shortcuts import render", "from boutique.roles import est_vendeur", "@", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"tarifs/\", views.tarifs)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "c = Client(); c.force_login(User.objects.create_user(\"canicule\"))", "print(c.get(\"/tarifs/\").url)"], sortie: "/entrer/?next=/tarifs/" },
      indices: [
        "Il pose une seule question : passes-tu l'épreuve ?",
        "Si la réponse est non, il fait comme <code>login_required</code>.",
        "Il ne sait pas dire « interdit ». Il ne sait dire que « qui êtes-vous ? »."
      ],
      reussite: "« Mais je l'ai <em>déjà</em> dit, qui je suis ! » Elle se reconnecte. Trois fois. À la quatrième, elle regarde son badge. « Ah », dit-elle.",
      trouve: "<code>user_passes_test</code> : sans le bon badge, retour à la connexion, même si l'on est déjà connecté."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle a de la suite dans les idées. Par la porte des machines, peut-être ? Elle y envoie un nouveau tarif, de sa plus belle écriture. Là-bas, on est moins bavard, et plus précis.",
      demande: "Elle est connectée, avec un badge de client. Quel code reçoit-elle ?",
      montre: ["class TarifsViewSet(viewsets.ModelViewSet):", "    queryset = Ombre.objects.all()", "    serializer_class = OmbreSerializer", "    permission_classes = [EstVendeur]"],
      reponses: ["403"],
      faux: [
        { t: "302", non: "Une page renvoie vers la connexion. Une API ne promène pas une machine : elle répond." },
        { t: "401", non: "« Qui êtes-vous ? » On le sait très bien. C'est la suite, le problème." },
        { t: "405", non: "Ici, l'écriture existe. Pour d'autres." },
        { t: "200", non: "Alors tout serait à dix écus. Regarde la dernière ligne." }
      ],
      preuve: { lang: "django", dans: ["# boutique/roles.py", "from django.contrib.auth.models import Group", "ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN = \"Client\", \"Vendeur\", \"Administrateur\"", "def creer_roles():", "    for nom in (ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN): Group.objects.get_or_create(name=nom)", "def est_vendeur(user): return user.groups.filter(name__in=[ROLE_VENDEUR, ROLE_ADMIN]).exists()", "def est_admin(user): return user.groups.filter(name=ROLE_ADMIN).exists()", "# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# boutique/views.py", "from rest_framework import permissions, serializers, viewsets", "from boutique.models import Ombre", "from boutique.roles import est_vendeur", "class EstVendeur(permissions.BasePermission):", "    def has_permission(self, request, view): return request.user.is_authenticated and est_vendeur(request.user)", "class OmbreSerializer(serializers.ModelSerializer):", "    class Meta:", "        model = Ombre", "        fields = [\"nom\", \"prix_location\"]", "@", "# boutique/urls.py", "from django.urls import include, path", "from rest_framework.routers import DefaultRouter", "from boutique.views import TarifsViewSet", "router = DefaultRouter(); router.register(\"tarifs\", TarifsViewSet)", "urlpatterns = [path(\"api/\", include(router.urls))]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "c = Client(); c.force_login(User.objects.create_user(\"canicule\"))", "print(c.post(\"/api/tarifs/\", {\"nom\": \"Vache\", \"prix_location\": \"10\"}).status_code)"] },
      indices: [
        "On sait qui elle est. On sait aussi ce qu'elle veut.",
        "« Interdit » : je te connais, et c'est non.",
        "C'est un code en quatre cents, juste avant « introuvable »."
      ],
      reussite: "Elle le fait encadrer. « Au moins, dit-elle, c'est clair. » Et elle s'évente avec le cadre.",
      trouve: "Côté page, on renvoie vers la connexion. Côté API, on répond 403 : je te connais, et c'est non."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et moi ? » demande Tison, qui n'a plus aucun badge depuis l'affaire de la couronne. Mme Persienne en porte un d'administratrice. Prune, un de cliente, épinglé à son chapeau.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["def est_vendeur(user):", "    return user.groups.filter(", "        name__in=[\"Vendeur\", \"Administrateur\"]", "    ).exists()", "", "print(est_vendeur(persienne))", "print(est_vendeur(prune))", "print(est_vendeur(tison))"],
      reponses: ["True\nFalse\nFalse"],
      faux: [
        { t: "False\nFalse\nFalse", non: "Mme Persienne n'est pas dans le groupe Vendeur. Mais regarde bien ce que la question accepte." },
        { t: "True\nTrue\nFalse", non: "Prune a un badge, oui. Pas un de ceux-là." },
        { t: "True\nFalse\nNone", non: "<code>exists</code> répond toujours. Aucun badge : c'est non, tout simplement." }
      ],
      preuve: { lang: "django", dans: ["# boutique/roles.py", "from django.contrib.auth.models import Group", "ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN = \"Client\", \"Vendeur\", \"Administrateur\"", "def creer_roles():", "    for nom in (ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN): Group.objects.get_or_create(name=nom)", "def est_vendeur(user): return user.groups.filter(name__in=[ROLE_VENDEUR, ROLE_ADMIN]).exists()", "def est_admin(user): return user.groups.filter(name=ROLE_ADMIN).exists()", "# console", "from django.contrib.auth.models import Group, User", "from boutique.roles import creer_roles", "creer_roles()", "persienne, prune, tison = (User.objects.create_user(n) for n in (\"persienne\", \"prune\", \"tison\"))", "persienne.groups.add(Group.objects.get(name=\"Administrateur\")); prune.groups.add(Group.objects.get(name=\"Client\"))", "@"] },
      indices: [
        "La question : son groupe est-il l'un de ces deux-là ?",
        "Mme Persienne, Prune, Tison : prends-les un par un.",
        "<code>exists</code> répond par oui ou par non, même s'il n'y a rien du tout."
      ],
      reussite: "« C'est injuste, dit Tison. — C'est écrit », dit Mme Persienne. Il s'en va bouder dans une ombre de théière. Il en dépasse beaucoup.",
      trouve: "<code>name__in=[…]</code> : l'un de ces groupes suffit. Qui peut le plus peut le moins."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il te reste à écrire la permission elle-même, celle que l'API interroge à chaque demande. Elle reçoit la demande et la vue. Elle répond oui, ou non. Rien d'autre.",
      demande: "Écris has_permission : il faut être connecté, <em>et</em> passer est_vendeur.",
      montre: ["class EstVendeur(permissions.BasePermission):", "    @"],
      reponses: ["def has_permission(self, request, view):\n    return request.user.is_authenticated and est_vendeur(request.user)", "def has_permission(self, request, view):\n    return est_vendeur(request.user) and request.user.is_authenticated"],
      faux: [
        { t: "def has_permission(self, request, view):\n    return request.user.is_authenticated or est_vendeur(request.user)", non: "« Ou » : il suffit donc d'être connecté. La mairesse est déjà dans la place." },
        { t: "def has_permission(self, request):\n    return request.user.is_authenticated and est_vendeur(request.user)", non: "On lui donne aussi la vue, qu'elle en veuille ou non. Il faut lui faire une place." },
        { t: "def has_permission(self, request, view):\n    return request.user.is_authenticated", non: "Connecté, oui. Mais vendeur ? La seconde question a disparu." },
        { t: "def has_permission(self, request, view):\n    request.user.is_authenticated and est_vendeur(request.user)", non: "Elle réfléchit très bien, et elle ne dit rien. Sans réponse, DRF comprend non. Pour tout le monde." }
      ],
      preuve: { lang: "django", dans: ["# boutique/roles.py", "from django.contrib.auth.models import Group", "ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN = \"Client\", \"Vendeur\", \"Administrateur\"", "def creer_roles():", "    for nom in (ROLE_CLIENT, ROLE_VENDEUR, ROLE_ADMIN): Group.objects.get_or_create(name=nom)", "def est_vendeur(user): return user.groups.filter(name__in=[ROLE_VENDEUR, ROLE_ADMIN]).exists()", "def est_admin(user): return user.groups.filter(name=ROLE_ADMIN).exists()", "# boutique/views.py", "from rest_framework import permissions", "from rest_framework.response import Response", "from rest_framework.views import APIView", "from boutique.roles import est_vendeur", "@", "class Tarifs(APIView):", "    permission_classes = [EstVendeur]", "    def get(self, request): return Response(\"ok\")", "# boutique/urls.py", "from django.urls import path", "from boutique.views import Tarifs", "urlpatterns = [path(\"api/tarifs/\", Tarifs.as_view())]", "# console", "from django.contrib.auth.models import Group, User", "from django.test import Client", "from boutique.roles import creer_roles", "creer_roles()", "for nom, badge in ((\"persienne\", \"Administrateur\"), (\"canicule\", \"Client\"), (\"un inconnu\", None)):", "    c = Client()", "    if badge: u = User.objects.create_user(nom); u.groups.add(Group.objects.get(name=badge)); c.force_login(u)", "    print(nom, \":\", c.get(\"/api/tarifs/\").status_code)"], sortie: "persienne : 200\ncanicule : 403\nun inconnu : 403" },
      indices: [
        "Une méthode, qui rend une réponse en une ligne.",
        "Elle reçoit <code>self</code>, <code>request</code>, <code>view</code>.",
        "<code>request.user.is_authenticated</code>, puis <code>and</code>, puis l'épreuve."
      ],
      reussite: "« Vendeuse, dit Mme Persienne en posant le doigt sur son badge. C'est donc moi qui décide. » Elle descend M. Peuplier de son crochet : grand, mince, exactement ce qu'il faut pour une horloge."
    }
  ],
  fin: "M. Cadran s'y tient tout droit, les yeux fermés. Il ne s'assied pas : il ne sait pas faire. On accroche à son nez une petite pancarte : HORS SERVICE. Et pendant une heure, à Cuit-sur-Place, il n'est aucune heure du tout. On la trouve très longue.",
  acquis: "Tu sais dire oui, dire non, et le dire à la bonne personne.",
  suite: "Quand il revient au soleil, il regarde la vitrine, du coin de l'œil. « Combien en reste-t-il ? — Une », dit Mme Persienne. Dehors, deux personnes arrivent en même temps, chacune d'un bout de la rue. Elles regardent la même chose."
};
