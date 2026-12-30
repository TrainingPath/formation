/* Leçon 8 — « Frapper avant d'entrer », épisode 8 : liste d'autorisation d'un formulaire, 400, 404 et 409, la base ne sait pas ce que sait le formulaire, un entier borné.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Rien dans les poches",
  decor: "toc-mouette",
  decorFin: "toc-cadenas",
  avant: "La nuit du 30 octobre, ce qui monte la rue sera au numéro 1.",
  debut: "Les portes de la boutique se trompent aussi, mais elles s'ouvrent. Et il en sort des choses. Du sable. Trois crabes. Une mouette, qui entre comme chez elle. « La porte ! » crie Mme Chambranle. « Nom ? » dit le Portier. La mouette le regarde. « Toute entrée est hostile, récite-t-il, jusqu'à preuve du contraire. »",
  but: "Dire ce qui a le droit d'entrer. Refuser le reste, sans bavarder.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Un client remplit la fiche d'une porte. Il y ajoute une case de son invention : <code>stock_vente</code>, 999. On ne la lui avait pas demandée.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class PorteForm(forms.ModelForm):", "    class Meta:", "        model = Porte", "        fields = [\"nom\", \"prix_location\"]", "", "form = PorteForm({\"nom\": \"Grenier\", \"prix_location\": \"5\",", "                  \"stock_vente\": \"999\"})", "print(form.is_valid())", "print(list(form.cleaned_data))"],
      reponses: ["True\n['nom', 'prix_location']"],
      faux: [
        { t: "True\n['nom', 'prix_location', 'stock_vente']", non: "Il l'a envoyée. Mais elle n'est pas sur ta liste." },
        { t: "False\n['nom', 'prix_location']", non: "On ne lui en veut même pas. Sa case, personne ne l'a regardée." },
        { t: "False\n[]", non: "Les deux cases de ta liste sont bien remplies. Il n'y a rien à refuser." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from django import forms", "from portes.models import Porte", "@"] },
      indices: [
        "Le formulaire ne connaît que les cases de <code>fields</code>.",
        "Ce qu'il ne connaît pas, le refuse-t-il, ou ne le voit-il même pas ?",
        "Il répond d'abord oui, ou non. Puis il donne les cases qu'il a gardées."
      ],
      reussite: "Une liste de ce qui peut entrer. Tout le reste tombe par terre. Une liste de ce qui est interdit oublie toujours quelqu'un : la mouette, par exemple.",
      trouve: "<code>fields</code> : on nomme ce qui entre. Le reste n'existe pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au guichet des devis, trois demandes. La porte 1, pour zéro jour. La porte 999, pour sept. La porte 2, pour sept aussi : il n'en reste plus.",
      demande: "Quels codes reçoivent-elles, dans cet ordre, sur une ligne ?",
      montre: ["try:", "    porte = Porte.objects.get(pk=porte_id)", "    return JsonResponse(services.devis(porte, jours))", "except Porte.DoesNotExist:", "    return JsonResponse({\"erreur\": \"Introuvable\"}, status=404)", "except StockInsuffisant as e:", "    return JsonResponse({\"erreur\": str(e)}, status=409)", "except ValueError:", "    return JsonResponse({\"erreur\": \"Requête invalide\"}, status=400)"],
      reponses: ["400 404 409"],
      faux: [
        { t: "404 404 409", non: "La porte 1 existe. C'est la durée qui n'a pas de sens." },
        { t: "400 404 404", non: "La porte 2 existe bel et bien. Seulement, elles sont toutes sorties : c'est un conflit, pas une absence." },
        { t: "409 404 400", non: "Le premier demande une chose impossible. Le dernier demande une chose sensée, au mauvais moment." },
        { t: "200 404 409", non: "Zéro jour, c'est une <code>ValueError</code>. Tu l'as décidé avant-hier." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# portes/services.py", "class StockInsuffisant(Exception): pass", "def devis(porte, jours):", "    if jours < 1: raise ValueError(\"Un jour, au moins\")", "    if porte.stock_location <= 0: raise StockInsuffisant(f\"Plus de {porte.nom}\")", "    return {\"nom\": porte.nom, \"prix\": str(porte.prix_location)}", "# portes/urls.py", "from django.http import JsonResponse", "from django.urls import path", "from portes import services", "from portes.models import Porte", "from portes.services import StockInsuffisant", "def api_devis(request, porte_id):", "    jours = int(request.GET[\"jours\"])", "    @", "urlpatterns = [path(\"api/devis/<int:porte_id>/\", api_devis)]", "# console", "from django.test import Client", "from portes.models import Porte", "Porte.objects.create(nom=\"Plage\", stock_location=3); Porte.objects.create(nom=\"Quai numéro 3\")", "print(*[Client().get(f\"/api/devis/{p}/?jours={j}\").status_code for p, j in ((1, 0), (999, 7), (2, 7))])"] },
      indices: [
        "Pour chacune, demande-toi quelle exception part.",
        "Une demande absurde, une porte qui n'existe pas, une porte épuisée.",
        "Puis lis le code, à la ligne de chaque <code>except</code>."
      ],
      reussite: "Trois refus, trois raisons, et pas un mot de trop. Celui qui demande sait quoi corriger. Celui qui fouine n'apprend rien.",
      trouve: "400 : mal demandé. 404 : pas là. 409 : pas possible maintenant."
    },
    {
      type: "toucher",
      recit: "La mouette, elle, n'a pas rempli de fiche. Elle est passée par la cave : une ligne de Python, et tout droit dans la base. Une porte à <em>moins</em> cinq écus.",
      demande: "Que répond la base ?",
      montre: ["Porte.objects.create(nom=\"Mouette\", prix_location=-5)"],
      choix: [
        { t: "Elle refuse : un prix est positif", non: "C'est le formulaire qui le sait. Elle ne l'a pas rencontré." },
        { t: "Rien. Elle l'enregistre", oui: true },
        { t: "Elle met zéro à la place", non: "Une base n'arrange rien. Elle refuse, ou elle écrit ce qu'on lui donne." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Lieu(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=60)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=5)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    lieu = models.ForeignKey(Lieu, null=True, blank=True, on_delete=models.PROTECT)", "    objects = PorteQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from portes.models import Porte", "@", "print(\"en base :\", Porte.objects.get().prix_location)"], sortie: "en base : -5.00" },
      indices: [
        "Qui a écrit la règle « un prix est positif » ? Et où ?",
        "Par où la mouette est-elle passée ?",
        "La colonne sait qu'elle reçoit un nombre. C'est tout ce qu'elle sait."
      ],
      reussite: "Moins cinq écus : on la paierait pour partir. Le formulaire garde la grande porte. Il faut aussi quelqu'un au service, et quelqu'un à la base.",
      trouve: "Chaque barrière doit tenir seule, sans compter sur la précédente."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu reprends la fiche de départ. Combien de jours ? Un, au moins. Soixante, au plus. Le reste ne mérite même pas qu'on en parle.",
      demande: "Écris le champ nb_jours : un nombre entier, de 1 à 60.",
      montre: ["class LocationForm(forms.Form):", "    @"],
      reponses: ["nb_jours = forms.IntegerField(min_value=1, max_value=60)", "nb_jours = forms.IntegerField(max_value=60, min_value=1)"],
      faux: [
        { t: "nb_jours = forms.IntegerField(min=1, max=60)", non: "Bonne idée, mauvais mots. Django veut savoir le minimum de <em>quoi</em> : la valeur." },
        { t: "nb_jours = forms.IntegerField(min_value=0, max_value=60)", non: "Zéro jour ? M. Vasistas est déjà devant le guichet." },
        { t: "nb_jours = forms.CharField(max_length=60)", non: "Soixante lettres. On pourrait y écrire un poème. Tu veux un nombre." },
        { t: "nb_jours = forms.IntegerField(min_value=1)", non: "Mille jours ? La clenche se bloquera bien avant. Il manque l'autre borne." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django import forms", "@", "for v in (\"0\", \"1\", \"60\", \"61\", \"deux\"): print(v, \": oui\" if LocationForm({\"nb_jours\": v}).is_valid() else \": non\")"], sortie: "0 : non\n1 : oui\n60 : oui\n61 : non\ndeux : non" },
      indices: [
        "Un champ de formulaire, fait pour les entiers.",
        "Il accepte deux réglages : le plus petit, le plus grand.",
        "<code>min_value</code>, <code>max_value</code>."
      ],
      reussite: "« Vert », dit le Portier à la fiche. « Rouge », dit-il à la mouette. Elle hausse les ailes, et ressort par où elle est venue. Avec un crabe."
    }
  ],
  fin: "Le soir, ils sont quarante devant la vieille porte. On a décidé de se taire, et de bien écouter. 22 h 14. Toc, toc, toc. Quarante personnes retiennent leur souffle. « Elle n'était pas plus à gauche, hier ? » chuchote Clenche. « Le vent », dit Mme Chambranle.",
  acquis: "Tu sais dire non, vite, avec le bon code. Et ne jamais compter sur une seule porte.",
  suite: "« Assez », dit une voix très triste, au fond. C'est Maître Pêne, le serrurier. Deux cent quatre-vingt-dix-neuf clés à la ceinture, et l'air d'avoir perdu la suivante. « On veut entrer ? Eh bien, on va fermer. » Il sort un cadenas gros comme un melon."
};
