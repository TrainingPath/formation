/* Leçon 7 — « Pas l'ombre d'un dragon », épisode 7 : le JSON d'un serializer, une porte qui ne fait que lire, "__all__", le ViewSet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Une poursuite, au pas",
  decor: "cagnard-machine",
  decorFin: "cagnard-brouette",
  avant: "Le 23 à midi, si l'ombre s'en va, la ville fermera. On écrit à Tombe-des-Cordes, où il pleut tous les matins : un nuage, contre une ombre ?",
  debut: "Leur machine ne veut ni décor, ni politesses : du JSON, sec. Tu ouvres une porte pour elle, <code>/api/ombres/</code>. Cette nuit, Tison en a ouvert une autre, à côté, pour rendre service. Il a l'air très content de lui. Tu devrais te méfier.",
  but: "Montrer le catalogue aux machines, et rien que le catalogue.",
  etapes: [
    {
      type: "toucher",
      recit: "Le serializer choisit ce qui sort, et sous quelle forme. Première demande de Tombe-des-Cordes : la vache. Quatre écus la semaine, au rayon des bêtes. Il en reste trois.",
      demande: "Que reçoit leur machine ?",
      montre: ["class OmbreSerializer(serializers.ModelSerializer):", "    rayon = serializers.CharField(source=\"rayon.nom\")", "", "    class Meta:", "        model = Ombre", "        fields = [\"nom\", \"prix_location\", \"rayon\"]"],
      choix: [
        { t: "{\"nom\":\"Vache\",\"prix_location\":\"4.00\",\"rayon\":2}", non: "Un numéro de rayon, que personne là-bas ne comprend. C'est justement ce que <code>source</code> évite." },
        { t: "{\"nom\":\"Vache\",\"prix_location\":\"4.00\",\"rayon\":\"Bêtes\"}", oui: true },
        { t: "{\"nom\":\"Vache\",\"rayon\":\"Bêtes\",\"stock_location\":3}", non: "Le stock n'est pas sur la liste. Donc, il ne sort pas." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# boutique/serializers.py", "from rest_framework import serializers", "from boutique.models import Ombre", "@", "# console", "from rest_framework.renderers import JSONRenderer", "from boutique.models import Ombre, Rayon", "from boutique.serializers import OmbreSerializer", "Rayon.objects.create(nom=\"Messieurs\"); b = Rayon.objects.create(nom=\"Bêtes\")", "o = Ombre.objects.create(nom=\"Vache\", rayon=b, stock_location=3)", "print(JSONRenderer().render(OmbreSerializer(Ombre.objects.get()).data).decode())"] },
      indices: [
        "Seuls les champs de la liste <code>fields</code> sortent, et dans cet ordre.",
        "<code>source=\"rayon.nom\"</code> : on suit le lien, et l'on prend le nom.",
        "Les prix partent en texte : ainsi, aucun centime ne se perd en route."
      ],
      reussite: "La réponse arrive une heure plus tard. « Reçu. C'est quoi, une vache ? » À Tombe-des-Cordes, on n'a que des grenouilles.",
      trouve: "Le serializer dit ce qui sort : <code>fields</code> pour la liste, <code>source</code> pour aller chercher à côté."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a aussi un farceur, à Tombe-des-Cordes. Il essaie d'ajouter au catalogue une ombre de parapluie, à mille écus. Mais cette porte-là ne s'ouvre que dans un sens.",
      demande: "Quel code reçoit-il ?",
      montre: ["class OmbreViewSet(viewsets.ReadOnlyModelViewSet):", "    queryset = Ombre.objects.order_by(\"nom\")", "    serializer_class = OmbreSerializer", "", "# il envoie : POST /api/ombres/"],
      reponses: ["405"],
      faux: [
        { t: "403", non: "Il n'est pas interdit de séjour. C'est le geste lui-même qui n'existe pas ici, pour personne." },
        { t: "404", non: "L'adresse existe : on vient d'y lire le catalogue." },
        { t: "400", non: "Sa demande est peut-être très bien écrite. On ne la lira pas." },
        { t: "201", non: "Un parapluie de plus, à mille écus ? <code>ReadOnly</code> veut bien dire quelque chose." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# boutique/views.py", "from rest_framework import serializers, viewsets", "from boutique.models import Ombre", "class OmbreSerializer(serializers.ModelSerializer):", "    class Meta:", "        model = Ombre", "        fields = [\"nom\"]", "@", "# boutique/urls.py", "from django.urls import include, path", "from rest_framework.routers import DefaultRouter", "from boutique.views import OmbreViewSet", "router = DefaultRouter(); router.register(\"ombres\", OmbreViewSet)", "urlpatterns = [path(\"api/\", include(router.urls))]", "# console", "from django.test import Client", "print(Client().post(\"/api/ombres/\", {\"nom\": \"parapluie\"}).status_code)"] },
      indices: [
        "Le nom de la classe le dit : lire, et rien d'autre.",
        "L'adresse est bonne. C'est la méthode, <code>POST</code>, que personne n'attend ici.",
        "« Méthode non autorisée » : juste après 404."
      ],
      reussite: "Le parapluie repart sous la pluie. « Poli, mais ferme », dit Mme Persienne. Quatre lames, d'un coup. Il fait bon, ce matin, sous la grande.",
      trouve: "<code>ReadOnlyModelViewSet</code> : la liste, le détail, et rien d'autre. Écrire répond 405."
    },
    {
      type: "toucher", code: true,
      recit: "Midi. Des cris. Quelqu'un lit tout haut, sur sa machine : « Œuf 12, dans la théière de Mme Olive. Œuf 13, sous le lit du boulanger… » Tison se ratatine. « C'était pour que sa maman les retrouve. »",
      demande: "Touche la ligne qui a tout raconté.",
      montre: ["class OeufSerializer(serializers.ModelSerializer):", "    famille = serializers.CharField(source=\"famille.nom\")", "", "    class Meta:", "        model = Oeuf", "        fields = \"__all__\""],
      choix: [
        { t: "    famille = serializers.CharField(source=\"famille.nom\")", non: "Tout le monde sait que Mme Olive a un œuf. C'est la théière qu'il fallait taire." },
        { t: "        model = Oeuf", non: "Elle dit d'où viennent les données. Pas lesquelles sortent." },
        { t: "        fields = \"__all__\"", oui: true }
      ],
      preuve: { lang: "django", corrige: "        fields = [\"id\", \"famille\"]", dans: ["# boutique/models.py", "from django.db import models", "class Famille(models.Model):", "    nom = models.CharField(max_length=100)", "class Oeuf(models.Model):", "    famille = models.ForeignKey(Famille, on_delete=models.PROTECT)", "    cachette = models.CharField(max_length=100)", "# boutique/serializers.py", "from rest_framework import serializers", "from boutique.models import Oeuf", "@", "# console", "from rest_framework.renderers import JSONRenderer", "from boutique.models import Famille, Oeuf", "from boutique.serializers import OeufSerializer", "o = Oeuf.objects.create(id=12, famille=Famille.objects.create(nom=\"Olive\"), cachette=\"la théière\")", "print(JSONRenderer().render(OeufSerializer(o).data).decode())"], sortie: "{\"id\":12,\"famille\":\"Olive\"}" },
      indices: [
        "Quelque chose est sorti, que personne n'avait décidé de montrer.",
        "Cherche la ligne qui décide de ce qui sort.",
        "« Tout », en anglais."
      ],
      reussite: "Tu fermes la porte. Trop tard. Deux cent six familles déplacent leur œuf en même temps, et se croisent dans la rue, l'air de rien, un vase sous le bras.",
      trouve: "Jamais <code>\"__all__\"</code> : on nomme ce qui sort, un par un. Le reste reste."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste ta porte à toi, la bonne. Quarante ombres, chacune avec son rayon : la base répond quarante et une fois. Une seule devrait suffire.",
      demande: "Donne-lui les Ombre, avec leur rayon chargé d'avance, triées par nom. Puis OmbreSerializer.",
      montre: ["class OmbreViewSet(viewsets.ReadOnlyModelViewSet):", "    @"],
      reponses: ["queryset = Ombre.objects.select_related(\"rayon\").order_by(\"nom\")\nserializer_class = OmbreSerializer", "queryset = Ombre.objects.order_by(\"nom\").select_related(\"rayon\")\nserializer_class = OmbreSerializer", "serializer_class = OmbreSerializer\nqueryset = Ombre.objects.select_related(\"rayon\").order_by(\"nom\")", "queryset = Ombre.objects.all().select_related(\"rayon\").order_by(\"nom\")\nserializer_class = OmbreSerializer"],
      faux: [
        { t: "queryset = Ombre.objects.order_by(\"nom\")\nserializer_class = OmbreSerializer", non: "Pour chaque ombre, il retourne demander son rayon. Charge-le d'avance." },
        { t: "queryset = Ombre.objects.select_related(\"rayon\")\nserializer_class = OmbreSerializer", non: "Un seul voyage, bravo. Mais dans quel ordre ? Celui où elles sont rentrées, un jour de cohue." },
        { t: "queryset = Ombre.objects.select_related(\"rayon\").order_by(\"nom\")\nserializer = OmbreSerializer", non: "DRF cherche un nom plus long que celui-là. Il ne devine pas." }
      ],
      preuve: { lang: "django", affiche: true, dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# boutique/views.py", "from rest_framework import serializers, viewsets", "from boutique.models import Ombre", "class OmbreSerializer(serializers.ModelSerializer):", "    rayon = serializers.CharField(source=\"rayon.nom\")", "    class Meta:", "        model = Ombre", "        fields = [\"nom\", \"rayon\"]", "@", "# boutique/urls.py", "from django.urls import include, path", "from rest_framework.routers import DefaultRouter", "from boutique.views import OmbreViewSet", "router = DefaultRouter(); router.register(\"ombres\", OmbreViewSet)", "urlpatterns = [path(\"api/\", include(router.urls))]", "# console", "from django.db import connection", "from django.test import Client", "from django.test.utils import CaptureQueriesContext", "from boutique.models import Ombre, Rayon", "for nom, r in ((\"Vache\", \"Bêtes\"), (\"Chêne\", \"Messieurs\"), (\"Clocher\", \"Monuments\")): Ombre.objects.create(nom=nom, rayon=Rayon.objects.create(nom=r))", "with CaptureQueriesContext(connection) as c: r = Client().get(\"/api/ombres/\").json()", "print(\", \".join(o[\"nom\"] for o in r)); print(\"questions à la base :\", len(c))"], sortie: "Chêne, Clocher, Vache\nquestions à la base : 1" },
      indices: [
        "Deux lignes : ce que l'on cherche, puis ce qui le met en forme.",
        "La première s'appelle <code>queryset</code>, et commence par <code>Ombre.objects</code>.",
        "<code>select_related</code> pour le lien, <code>order_by</code> pour l'ordre. La seconde : <code>serializer_class</code>."
      ],
      reussite: "Une question, une réponse, quarante ombres. Tombe-des-Cordes promet un nuage, « un petit, qui débute ». Il mettra une dizaine de jours."
    }
  ],
  fin: "Le capitaine saisit tous les œufs. « Par précaution. » Il passe avec sa brouette, de porte en porte. Prune enfonce son chapeau, et s'en va. Il la suit. Il fait quarante-trois degrés : personne ne court. C'est la poursuite la plus lente du monde. Elle dure deux heures.",
  acquis: "Tu sais ouvrir une API, en lecture seule, et choisir ce qu'elle dit.",
  suite: "Au bout de l'impasse, il la rattrape. Il regarde le chapeau, et sa bosse. Elle regarde ses chaussures. « Deux cent cinq œufs, dit-il enfin. Le compte y est. » Il soulève sa brouette. Une vieille fiche s'est collée à la roue. Elle porte le numéro 41."
};
