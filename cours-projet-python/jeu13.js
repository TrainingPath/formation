/* Leçon 13 — « Pas l'ombre d'un dragon », épisode 13 : le montant figé, Sum("montant"), la somme de rien, l'achat.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Une minute sans ombre",
  decor: "cagnard-armoire",
  decorFin: "cagnard-trappe",
  avant: "La vitrine est vide. Et la mairesse ne veut plus louer : elle achète.",
  debut: "« Pour la route », dit Mme Canicule. Elle a une carte, une liste, et l'air d'avoir vieilli. « Jeudi en huit, à midi, nous partons. Il nous faut de l'ombre pour le voyage, et elle ne rentrera pas. » Mme Persienne ouvre l'armoire du fond. Celles-là, on ne les loue jamais. On les vend.",
  but: "Vendre : une trace pour toujours, au prix du jour.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier parasol part le soir même, à quarante écus. Au matin, la nouvelle a fait le tour de la ville, et Mme Persienne a changé toutes les étiquettes. Tu relis l'achat.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# le soir : un parasol, montant=ombre.prix_achat", "# le matin :", "Ombre.objects.update(prix_achat=90)", "", "achat = Achat.objects.get(pk=1)", "print(achat.montant, achat.ombre.prix_achat)"],
      reponses: ["40.00 90.00"],
      faux: [
        { t: "90.00 90.00", non: "Le montant a été recopié le jour de l'achat. Depuis, plus personne n'y touche." },
        { t: "40.00 40.00", non: "Pour l'achat, oui. Mais l'ombre, elle, a une étiquette toute neuve." },
        { t: "90.00 40.00", non: "Dans l'autre sens. D'abord ce qui a été payé, ensuite le prix d'aujourd'hui." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from boutique.models import Achat, Ombre, User", "o = Ombre.objects.create(nom=\"Parasol\", prix_achat=40)", "Achat.objects.create(client=User.objects.create_user(\"canicule\"), ombre=o, montant=o.prix_achat)", "@"] },
      indices: [
        "Deux cases, dans deux tables. L'une des deux a changé ce matin.",
        "Le montant est une copie, faite le jour de l'achat.",
        "Le prix de l'ombre, lui, est relu dans sa table. Deux chiffres après le point."
      ],
      reussite: "« Quarante, c'était quarante », dit Mme Persienne. Une facture ne change pas d'avis pendant la nuit. C'est même à cela qu'on la reconnaît.",
      trouve: "On recopie le prix dans l'achat, le jour même. Ensuite, il ne bouge plus."
    },
    {
      type: "toucher", code: true,
      recit: "À midi, la mairesse reçoit sa note. Elle a plus que doublé. « Mais je n'ai rien acheté de plus ! » Tison, qui tient désormais les comptes, regarde ailleurs.",
      demande: "Quel total dit ce qu'elle a vraiment dépensé ?",
      montre: ["Achat.objects.filter(client=canicule).aggregate(", "    total=@)"],
      choix: [
        { t: "Sum(\"ombre__prix_achat\")", non: "Le prix d'aujourd'hui, pour des achats d'avant-hier. Voilà comment une note gonfle en dormant." },
        { t: "Count(\"montant\")", non: "Tu comptes les tickets, pas les écus." },
        { t: "Sum(\"montant\")", oui: true }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from django.db.models import Count, Sum", "from boutique.models import Achat, Ombre, User", "canicule = User.objects.create_user(\"canicule\")", "for nom, p in ((\"Parasol\", 40), (\"Clocher\", 55)): o = Ombre.objects.create(nom=nom, prix_achat=p); Achat.objects.create(client=canicule, ombre=o, montant=p)", "Ombre.objects.update(prix_achat=90)", "reponse = (", "    @", ")", "print(reponse[\"total\"], \"écus\")"], sortie: "95 écus" },
      indices: [
        "Une note additionne ce qui a été payé.",
        "Laquelle de ces cases n'a pas bougé depuis l'achat ?",
        "Une somme, donc. Et sur la case figée."
      ],
      reussite: "Quatre-vingt-quinze, et pas un de plus. « J'avais trouvé une façon plus moderne », dit Tison. On lui reprend les comptes.",
      trouve: "Le total additionne les montants figés, jamais les prix d'aujourd'hui."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Prune est montée sur un tabouret. « Je voudrais ma note. — Tu n'as rien acheté. — Je sais. Je voudrais voir combien ça fait. » C'est une excellente question.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["r = Achat.objects.filter(client=prune).aggregate(", "    total=Sum(\"montant\"))", "", "print(r[\"total\"])", "print(r[\"total\"] or 0)"],
      reponses: ["None\n0"],
      faux: [
        { t: "0\n0", non: "On le croirait. Mais la base ne dit pas zéro : elle dit qu'il n'y avait rien à additionner." },
        { t: "0.00\n0.00", non: "Il n'y a pas un seul montant. D'où viendraient ces centimes ?" },
        { t: "None\nNone", non: "<code>or</code> prend la seconde valeur, quand la première ne vaut rien." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from django.db.models import Sum", "from boutique.models import Achat, User", "prune = User.objects.create_user(\"prune\")", "@"] },
      indices: [
        "Que vaut une somme, quand il n'y a rien à additionner ?",
        "Pour la base, ce n'est pas zéro. C'est l'absence de réponse.",
        "En Python, le rien a un nom. Et <code>or</code> sait le remplacer."
      ],
      reussite: "« Rien, donc, dit Prune. Et rien, ça fait zéro. » Elle paie. Elle repart avec un reçu, qu'elle range sous son chapeau, à côté de l'œuf.",
      trouve: "La somme de rien vaut <code>None</code>. On écrit <code>or 0</code>, et la page reste propre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vingt parasols, deux clochers, un éléphant de passage. La mairesse prend tout, sans regarder. Au moins, que ce soit noté comme il faut, et une seule fois.",
      demande: "Crée l'Achat : client, ombre, et montant, son prix d'achat. Puis enlève une ombre du stock de vente.",
      montre: ["with transaction.atomic():", "    ombre = Ombre.objects.select_for_update().get(pk=ombre_id)", "    if ombre.stock_vente <= 0:", "        raise PlusDOmbre(f\"{ombre.nom} : déjà vendue\")", "    @", "    ombre.save(update_fields=[\"stock_vente\"])"],
      reponses: ["Achat.objects.create(client=client, ombre=ombre, montant=ombre.prix_achat)\nombre.stock_vente -= 1", "ombre.stock_vente -= 1\nAchat.objects.create(client=client, ombre=ombre, montant=ombre.prix_achat)", "Achat.objects.create(client=client, ombre=ombre, montant=ombre.prix_achat)\nombre.stock_vente = ombre.stock_vente - 1"],
      faux: [
        { t: "Achat.objects.create(client=client, ombre=ombre, montant=ombre.prix_achat)\nombre.stock_location -= 1", non: "Mauvais rayon : celui de celles qui rentrent. Et le stock de vente, lui, n'a pas bougé." },
        { t: "Achat.objects.create(client=client, ombre=ombre)\nombre.stock_vente -= 1", non: "Un achat sans montant ? La base le refuse, et Mme Persienne aussi." },
        { t: "Achat.objects.create(client=client, ombre=ombre, montant=ombre.prix_location)\nombre.stock_vente -= 1", non: "Quatre écus, pour toujours ? C'est le prix de la semaine." },
        { t: "ombre.stock_vente -= 1", non: "Elle est partie, et personne n'a rien noté. C'est ce qu'on appelle un vol." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# console", "from boutique.models import *", "class PlusDOmbre(Exception): pass", "client = User.objects.create_user(\"canicule\"); ombre_id = Ombre.objects.create(nom=\"Clocher\", prix_achat=55, prix_location=4, stock_vente=2, stock_location=5).id", "@", "o, a = Ombre.objects.get(), Achat.objects.get()", "print(a.client.username, \"a payé\", a.montant, \"; à vendre :\", o.stock_vente, \"; à louer :\", o.stock_location)"], sortie: "canicule a payé 55.00 ; à vendre : 1 ; à louer : 5" },
      indices: [
        "Deux écritures : la trace, puis le stock.",
        "La trace : <code>Achat.objects.create</code>, avec trois valeurs nommées.",
        "Le stock : celui de la vente. L'autre ne bouge pas."
      ],
      reussite: "Vingt-trois achats. L'armoire est vide, elle aussi. « Et pourquoi jeudi ? demandes-tu. Pourquoi midi, juste ? » Personne ne répond. Tout le monde regarde M. Cadran."
    }
  ],
  fin: "« L'équinoxe, dit-il, sans bouger la tête. À midi pile, il n'y a plus d'ombre. Nulle part. Une minute. Celles qui tiennent à quelque chose reviennent. Les autres, non. » Mme Persienne montre une trappe. « Les miennes passent cette minute-là à la cave. Dans le noir, elles ne risquent rien. »",
  acquis: "Tu sais vendre, garder une trace juste, et compter même quand il n'y a rien.",
  suite: "« Et la grande ? demande Tison. Elle serait entrée, dans la cave ? » Personne ne répond. De toute façon, elle est partie. Le capitaine vide son seau, écoute, et s'en va. Sur la porte de la mairie, quelqu'un colle une feuille."
};
