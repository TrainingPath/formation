/* Leçon 1 — « Pas l'ombre d'un dragon », épisode 1 : la règle dans services.py, le voyage d'une demande, un service sans page, la vue qui délègue.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Quarante et une",
  decor: "cagnard-porte",
  decorFin: "cagnard-plafond",
  debut: "Cuit-sur-Place, quarante et un degrés. Pas un nuage. À l'entrée, un panneau : FEU INTERDIT. Un pompier regarde Tison, puis son seau, puis Tison. Plouf. « Réflexe, dit le capitaine Arrosoir. Pardon. » Tu es là pour la boutique, <em>Aux Ombres portées</em>. On y loue des ombres. Ce matin, il y en a une que personne ne connaît.",
  but: "Savoir qui fait quoi, dans l'application que tu vas construire.",
  etapes: [
    {
      type: "toucher",
      recit: "Une ombre, c'est quatre écus les sept jours. Ensuite, elle rentre toute seule, sous la porte. Mais deux dames ont pris la même, hier. L'une a payé quatre écus sur le site, l'autre cinq au guichet.",
      demande: "Où écrire la règle du prix, pour qu'elle n'existe qu'une fois ?",
      choix: [
        { t: "<code>views.py</code>", non: "Le site a sa vue, le guichet a la sienne. Voilà comment on se retrouve avec deux prix." },
        { t: "<code>urls.py</code>", non: "Il lit les adresses, et montre le chemin. Il ne sait pas compter." },
        { t: "<code>services.py</code>", oui: true },
        { t: "<code>templates/</code>", non: "C'est ce que l'on voit. On y affiche un prix, on ne l'y décide pas." }
      ],
      indices: [
        "Deux vues ont recopié la même règle. Puis l'une des deux a changé.",
        "Une vue reçoit, et répond. Elle ne décide de rien.",
        "Il y a un fichier pour les règles de la maison. Il ne connaît ni page, ni guichet."
      ],
      reussite: "« Quatre », tranche Mme Persienne, la patronne. Son chapeau est fait de lames, comme un volet. Elle en ouvre une, te regarde, la referme. C'est bonjour.",
      trouve: "Les règles de la maison vivent dans <code>services.py</code>, une seule fois."
    },
    {
      type: "ordonner",
      recit: "« Et une demande, elle passe par où ? » Par la porte, puis de main en main. Une seule personne décide. Une seule touche au coffre.",
      demande: "Range le voyage d'une demande de location. Une phrase n'a rien à faire là.",
      morceaux: ["<code>urls.py</code> lit l'adresse, et montre le chemin", "La vue reçoit la demande, et la transmet", "Le service dit si c'est permis", "Le modèle l'écrit dans la base"],
      intrus: [{ t: "La vue calcule le prix", non: "Elle reçoit, elle répond. Si elle se met à compter, il y aura bientôt deux prix." }],
      indices: [
        "Commence par ce que l'on tape : une adresse.",
        "Celle qui reçoit n'est pas celle qui décide.",
        "On n'écrit dans la base que lorsque quelqu'un a dit oui."
      ],
      reussite: "« Quatre personnes, pour une ombre, dit Tison. — Et chacune fait son métier », dit Mme Persienne. Une deuxième lame s'ouvre.",
      trouve: "L'adresse, la vue, le service, le modèle, la base. Chacun son métier."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Hier soir, quarante ombres devaient rentrer. Ce matin, il y en a quarante et une. Un service n'a besoin ni de page, ni de navigateur : tu essaies le tien tout de suite, sur trois.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["def en_trop(louees, rentrees):", "    return [o for o in rentrees if o not in louees]", "", "louees = [\"vache\", \"clocher\"]", "rentrees = [\"clocher\", \"sans nom\", \"vache\"]", "print(en_trop(louees, rentrees))"],
      reponses: ["['sans nom']"],
      faux: [
        { t: "sans nom", non: "C'est bien elle. Mais Python affiche une liste : avec ses crochets, et ses apostrophes." },
        { t: "['vache', 'clocher']", non: "Celles-là, on les attendait. Il garde celles qu'on n'attendait pas." },
        { t: "[]", non: "Compte les deux listes : deux ombres louées, trois rentrées." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Il garde ce qui est rentré, et qu'on n'avait pas loué.",
        "Prends la seconde liste, et barre tout ce qui est dans la première.",
        "Il en reste une. Et c'est une liste qu'il affiche : crochets, apostrophes."
      ],
      reussite: "Elle est au plafond. Elle couvre tout, elle descend les murs. Deux ailes, un long cou. Dessous, il fait bon. Et ça sent quelque chose. Toi, tu connais cette odeur. Eux, non.",
      trouve: "Un service est du Python tout simple : on l'essaie sans page, ni navigateur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« On nous a rendu une ombre qu'on n'a jamais prêtée, dit Mme Persienne. — Pas encore », dit Tison. Il fait chaud pour tout le monde : on lui pose un linge mouillé sur le front. Et la vitrine ?",
      demande: "Rends la page <code>vitrine.html</code>, avec, sous le nom ombres, ce que répond la fonction louables du service.",
      montre: ["from django.shortcuts import render", "from boutique import services", "", "def vitrine(request):", "    @"],
      reponses: ["return render(request, \"vitrine.html\", {\"ombres\": services.louables()})"],
      faux: [
        { t: "return render(request, \"vitrine.html\", {\"ombres\": Ombre.objects.all()})", non: "La vue ne connaît pas <code>Ombre</code>, et c'est très bien ainsi. Demande au service." },
        { t: "return services.louables()", non: "Tu rends une liste. Un navigateur attend une page." },
        { t: "return render(request, \"vitrine.html\", services.louables())", non: "Il manque l'étiquette. La page ne saurait pas comment appeler ce qu'on lui donne." },
        { t: "render(request, \"vitrine.html\", {\"ombres\": services.louables()})", non: "La page est prête, et personne ne la donne. Il manque un mot, tout devant." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# boutique/services.py", "from boutique.models import Ombre", "def louables(): return Ombre.objects.louables().order_by(\"nom\")", "# boutique/views.py", "@", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", views.vitrine)]", "# templates/vitrine.html", "<ul>{% for o in ombres %}<li>{{ o.nom }}</li>{% endfor %}</ul>", "# console", "from boutique.models import Ombre", "for nom, n in ((\"vache\", 2), (\"clocher\", 0), (\"parasol\", 1)): Ombre.objects.create(nom=nom, stock_location=n)", "lire(\"GET /\")"], sortie: "parasol vache" },
      indices: [
        "La vue ne cherche pas les ombres elle-même : elle les demande.",
        "<code>render</code> reçoit la demande, le nom de la page, puis un dictionnaire.",
        "Dans le dictionnaire : le nom ombres, puis l'appel à la fonction du service."
      ],
      reussite: "Quarante noms en vitrine. Et, au-dessus, une ombre qui n'en a pas."
    }
  ],
  fin: "« C'est la mienne ! » dit Tison. Tout le monde regarde Tison. Puis le plafond. Puis Tison. Personne ne rit : il fait trop chaud. Le capitaine sort, la main en visière, et fouille le ciel. « Un dragon de cette taille, par ce temps… » Il remplit son seau.",
  acquis: "Tu sais qui fait quoi : la vue reçoit, le service décide, le modèle range.",
  suite: "Le soir, Mme Persienne ferme toutes ses lames, et la porte à double tour. Mais une ombre, ça glisse. Vers trois heures, tu entends comme un drap que l'on tire sur les pavés. Au matin, la porte est toujours fermée. Le plafond est vide."
};
