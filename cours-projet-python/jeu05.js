/* Leçon 5 — « Pas l'ombre d'un dragon », épisode 5 : un QuerySet ne regarde qu'au dernier moment, get() et ses erreurs, update_fields, une méthode de QuerySet.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Au suivant",
  decor: "cagnard-route",
  decorFin: "cagnard-rire",
  avant: "Les fournisseurs ne répondent plus depuis cent ans. La grande ombre n'en a aucun. Et ses ailes bougent, sans vent.",
  debut: "Le professeur Lointain est toujours au bout de la route. Une valise, un chapeau, et tout cela tremble. « Il arrive demain », dit la mairesse. Elle le disait hier. En attendant, il te reste le registre. Tu ouvres la console, et tu commences à poser des questions. Il est onze heures, la ville fait la sieste.",
  but: "Interroger le registre, et donner un nom à tes questions.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Au rayon, il reste M. Chêne et la vache. Tu prépares ta question. À ce moment, un nuage rentre de sept jours chez la boulangère. Il se secoue, et se range.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# au rayon : Chêne, Vache", "libres = Ombre.objects.filter(stock_location__gt=0)", "", "Ombre.objects.create(nom=\"Nuage\", stock_location=1)", "", "print(libres.count())"],
      reponses: ["3"],
      faux: [
        { t: "2", non: "C'est ce qu'il y avait quand tu as <em>écrit</em> la question. Mais à ce moment-là, elle n'est pas encore partie." },
        { t: "1", non: "Le nuage, oui. Et les deux autres ? Elles sont toujours au rayon." },
        { t: "0", non: "Personne n'est sorti. Au contraire." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from boutique.models import Ombre", "Ombre.objects.create(nom=\"Chêne\", stock_location=3); Ombre.objects.create(nom=\"Vache\", stock_location=1)", "@"] },
      indices: [
        "La première ligne prépare une question. Elle ne la pose pas.",
        "Quand la base répond-elle vraiment ? Au moment où l'on a besoin du résultat.",
        "Compte ce qu'il y a au rayon à la dernière ligne."
      ],
      reussite: "Tu as posé la question avant que le nuage soit là, et la réponse l'a trouvé quand même. Il y a des choses qu'il suffit d'attendre.",
      trouve: "Un <code>QuerySet</code> est paresseux : il ne va voir dans la base qu'au dernier moment."
    },
    {
      type: "toucher",
      recit: "« Je voudrais l'ombre de M. Chêne, dit une cliente. — Laquelle ? — Il y en a plusieurs ? » Il en a livré deux : la lourde, le matin, et la longue, le soir.",
      demande: "Que se passe-t-il ?",
      montre: ["ombre = Ombre.objects.get(fournisseur__nom=\"M. Chêne\")"],
      choix: [
        { t: "Django rend la première des deux", non: "Laquelle est la première ? Il n'a pas l'intention de choisir à ta place." },
        { t: "Django rend les deux, dans une liste", non: "C'est <code>filter</code> qui rend tout ce qu'il trouve. <code>get</code> en veut une, et une seule." },
        { t: "Une erreur : il en a trouvé plusieurs", oui: true },
        { t: "Il rend None", non: "Il ne se tait jamais. Zéro, ou plusieurs : il le dit, et il s'arrête." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from boutique.models import Fournisseur, Ombre", "c = Fournisseur.objects.create(nom=\"M. Chêne\")", "for nom in (\"La lourde\", \"La longue\"): Ombre.objects.create(nom=nom, fournisseur=c)", "try:", "    @", "except Exception as e: print(type(e).__name__)"], sortie: "MultipleObjectsReturned" },
      indices: [
        "<code>get</code> veut dire « donne-moi celle-là ».",
        "Zéro réponse, ou deux : il ne peut pas obéir.",
        "Quand Django ne peut pas obéir, il ne fait pas semblant."
      ],
      reussite: "« Alors la lourde, dit la cliente. J'ai un canapé. » Il faut être quatre pour la porter. M. Chêne ne livrait pas des ombres de rien.",
      trouve: "<code>get()</code> : une réponse exactement, sinon une erreur. Pour le reste, <code>filter()</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La mairesse passe derrière le comptoir. Elle trouve la lourde beaucoup trop bon marché. Pendant que tu notes la sortie, elle change le prix, l'air de rien.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# dans la base : 3 en stock, à 4.00", "lourde.stock_location -= 1", "lourde.prix_location = 100        # la mairesse", "lourde.save(update_fields=[\"stock_location\"])", "", "lourde = Ombre.objects.get(nom=\"La lourde\")", "print(lourde.stock_location, lourde.prix_location)"],
      reponses: ["2 4.00"],
      faux: [
        { t: "2 100.00", non: "Elle l'a changé dans la mémoire. Mais regarde ce que tu as demandé d'enregistrer." },
        { t: "3 4.00", non: "Le stock, si : il est sur la liste de ce qu'on enregistre." },
        { t: "2 100", non: "Cent, c'est resté dans la mémoire. La base, elle, n'en a jamais entendu parler." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from boutique.models import Ombre", "Ombre.objects.create(nom=\"La lourde\", stock_location=3, prix_location=4)", "lourde = Ombre.objects.get(nom=\"La lourde\")", "@"] },
      indices: [
        "<code>save</code> n'enregistre ici que ce qu'on lui nomme.",
        "Une seule case est sur la liste.",
        "Ensuite, on relit la fiche dans la base. Le prix y est-il jamais arrivé ?"
      ],
      reussite: "Quatre écus. Son prix est tombé à côté. « C'était pour aider », dit la mairesse, en s'éventant plus vite.",
      trouve: "<code>save(update_fields=[…])</code> n'écrit que ces cases-là. Le reste ne bouge pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Prune vient dire bonjour à ses orphelines. Elle veut celles que l'on peut louer, et seulement celles-là. Autant que la question porte un nom, et qu'elle s'enchaîne aux autres.",
      demande: "Écris la méthode orphelines : celles dont le fournisseur est vide.",
      montre: ["class OmbreQuerySet(models.QuerySet):", "    def louables(self):", "        return self.filter(stock_location__gt=0)", "", "    @", "", "# Ombre.objects.louables().orphelines()"],
      reponses: ["def orphelines(self):\n    return self.filter(fournisseur__isnull=True)", "def orphelines(self):\n    return self.filter(fournisseur=None)"],
      faux: [
        { t: "def orphelines(self):\n    return Ombre.objects.filter(fournisseur__isnull=True)", non: "Tu repars de toutes les ombres, et tu oublies ce qui était déjà trié. Repars de <code>self</code>." },
        { t: "def orphelines(self):\n    return self.filter(fournisseur__isnull=False)", non: "Celles-là ont quelqu'un. C'est l'autre moitié." },
        { t: "def orphelines(self):\n    self.filter(fournisseur__isnull=True)", non: "La question est posée, et personne n'entend la réponse. Il manque un mot devant." },
        { t: "def orphelines(self):\n    return self.get(fournisseur__isnull=True)", non: "Il peut y en avoir plusieurs, ou aucune. <code>get</code> s'en étranglerait." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "@", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    stock_location = models.PositiveIntegerField(default=0)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "# console", "from boutique.models import Fournisseur, Ombre", "c = Fournisseur.objects.create(nom=\"M. Chêne\")", "for nom, n, f in ((\"La lourde\", 2, c), (\"La large\", 3, None), (\"La grande\", 0, None), (\"La triste\", 1, None)): Ombre.objects.create(nom=nom, stock_location=n, fournisseur=f)", "print(*[o.nom for o in Ombre.objects.louables().orphelines().order_by(\"nom\")], sep=\", \")"], sortie: "La large, La triste" },
      indices: [
        "Regarde <code>louables</code> : la tienne a la même forme.",
        "Il faut une condition qui veut dire « est vide ».",
        "Le nom du champ, deux tirets bas, puis <code>isnull</code>."
      ],
      reussite: "Elles sont deux : la large, et la triste, une ombre de M. Saule tombée d'une fiche déchirée. Prune leur dit bonjour, à chacune, par son nom."
    }
  ],
  fin: "Quatre heures. L'heure la plus blanche. Et dans la grande ombre, quelque part vers l'épaule, un enfant rit. Puis dix. On entend courir. Une grosse voix dit : « Au suivant ! » Toute la place s'est levée. Sur les pavés, il n'y a personne.",
  acquis: "Tu sais interroger la base, et nommer tes questions pour les enchaîner.",
  suite: "« Au suivant », répète Tison, tout blanc. « Elle les <em>mange</em>. » On ne voit pas ce que cela pourrait vouloir dire d'autre. Personne ne dort, cette nuit-là. Et vers cinq heures, sur la place, un bruit que plus personne ici ne connaît. Toi, si. Il pleut."
};
