/* Leçon 18 — « Pas l'ombre d'un dragon », épisode 18 : quel essai devient rouge, status_code et Location, un vert qui ne prouve rien, connecter-poster-compter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Pour de vrai, ou presque",
  decor: "cagnard-repetition",
  decorFin: "cagnard-chaud",
  avant: "On a répété le feu, pour de faux. Le capitaine a retenu son seau, une fois sur quinze. Jeudi, c'est dans trois jours.",
  debut: "Répétition générale. Cinquante degrés. Le petit nuage promis est arrivé ce matin. Il a tenu quatre minutes. Chacun prend sa place. Tison joue la mère, sous un drap, avec beaucoup de sentiment. « Et les clients, dit Mme Persienne, ils entrent par la <em>porte</em>, comme jeudi. Pas par la cave. »",
  but: "Essayer l'application entière, de la porte jusqu'à la base.",
  etapes: [
    {
      type: "toucher",
      recit: "Cette nuit, quelqu'un a « simplifié » la vue <code>louer</code>. Il y manque une ligne, tout en haut : <code>@login_required</code>. Tu lances les essais. Un seul est rouge.",
      demande: "Lequel ?",
      choix: [
        { t: "<code>test_la_vitrine_est_publique</code>", non: "La vitrine n'a jamais demandé son nom à personne. Rien n'a changé pour elle." },
        { t: "<code>test_louer_exige_connexion</code>", oui: true },
        { t: "<code>test_louer_enleve_une_ombre</code>", non: "Celui-là se connecte d'abord. Il ne remarque pas qu'on ne le lui demande plus." },
        { t: "<code>test_ombre_inconnue_404</code>", non: "Elle est introuvable, que l'on soit connecté ou pas." }
      ],
      indices: [
        "Que faisait la ligne disparue ? Elle arrêtait quelqu'un.",
        "Cherche l'essai qui se présente <em>sans</em> se connecter.",
        "Et qui s'attend à être renvoyé."
      ],
      reussite: "Tu remets la ligne. Tout est vert. « Je trouvais que ça allait plus vite, sans », dit Tison, sous son drap.",
      trouve: "Un essai qui vérifie un refus garde la porte. Si l'on enlève le verrou, il crie."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le visiteur de papier s'appelle <code>self.client</code>. Il frappe à la vraie porte, traverse les vrais couloirs. Ici, il veut louer, et il ne s'est pas connecté.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# LOGIN_URL = \"/entrer/\", et louer est protégée", "", "reponse = self.client.post(\"/louer/1/\")", "print(reponse.status_code)", "print(reponse[\"Location\"])"],
      reponses: ["302\n/entrer/?next=/louer/1/"],
      faux: [
        { t: "302\n/entrer/", non: "La bonne porte. Mais Django note aussi où l'on voulait aller : souviens-toi du point d'interrogation." },
        { t: "403\n/entrer/?next=/louer/1/", non: "Une page ne dit pas « interdit » à un inconnu. Elle l'envoie dire son nom." },
        { t: "200\n/louer/1/", non: "Il n'est pas entré du tout. On lui a donné une autre adresse." }
      ],
      preuve: { lang: "django", dans: ["# boutique/views.py", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse", "@login_required", "def louer(request, n): return HttpResponse(\"\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"louer/<int:n>/\", views.louer)]", "# boutique/tests.py", "from django.test import TestCase", "class T(TestCase):", "    def test_a(self):", "        @", "# console", "essayer(\"\")"] },
      indices: [
        "Quand on est renvoyé ailleurs, le code commence par 3, et finit par 02.",
        "L'adresse : celle de la connexion, puis de quoi revenir.",
        "Un point d'interrogation, <code>next</code>, le signe égal, et l'adresse de départ."
      ],
      reussite: "Le visiteur de papier fait demi-tour, et va dire son nom. « Il est mieux élevé que certains », dit Mme Persienne. Tison ne se sent pas visé.",
      trouve: "<code>reponse.status_code</code> : 302. <code>reponse[\"Location\"]</code> : où l'on est envoyé."
    },
    {
      type: "toucher",
      recit: "Autre essai, écrit par Tison. Prune, simple cliente, ne doit pas entrer dans la gestion. Il est vert. Mais Prune, qui lit par-dessus ton épaule, dit : « Ce n'est pas mon mot de passe. »",
      demande: "Le sien est « couve ». Que prouve cet essai vert ?",
      montre: ["def test_prune_n_entre_pas(self):", "    self.client.login(username=\"prune\", password=\"cuve\")", "    reponse = self.client.get(\"/gestion/\")", "    self.assertEqual(reponse.status_code, 302)"],
      choix: [
        { t: "Que Prune n'entre pas dans la gestion", non: "Prune n'est jamais arrivée jusque-là. À la porte, il n'y avait personne." },
        { t: "Rien : personne n'était connecté", oui: true },
        { t: "Que la gestion est réservée à l'administratrice", non: "Ouvre-la à tous les clients : il reste vert. C'est ennuyeux, pour un gardien." }
      ],
      preuve: { lang: "django", dans: ["# boutique/views.py", "from django.contrib.auth.decorators import login_required, user_passes_test", "from django.http import HttpResponse", "@user_passes_test(lambda u: u.groups.filter(name=\"Administrateur\").exists())", "def fermee(request): return HttpResponse(\"\")", "@login_required", "def ouverte(request): return HttpResponse(\"\")", "VUE = fermee", "def gestion(request): return VUE(request)", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"gestion/\", views.gestion)]", "# boutique/tests.py", "from django.contrib.auth.models import User", "from django.test import TestCase", "class T(TestCase):", "    def setUp(self): User.objects.create_user(\"prune\", password=\"couve\")", "    @", "# console", "from boutique import views", "for nom, views.VUE in ((\"réservée à l'administratrice\", views.fermee), (\"ouverte à tous les clients\", views.ouverte)): essayer(nom)"], sortie: "réservée à l'administratrice : vert\nouverte à tous les clients : vert" },
      indices: [
        "<code>login</code>, avec un mauvais mot, ne lève pas d'erreur. Il rend <code>False</code>, tout bas.",
        "Qui frappe à la porte de la gestion, alors ?",
        "Un inconnu. Et un inconnu est toujours renvoyé, que Prune ait le droit ou non."
      ],
      reussite: "Tu corriges, et tu exiges que la connexion réussisse. Toujours vert, mais cette fois, il a regardé. « <em>Couve</em>, avec un o, dit Prune. Comme ce que je fais. »",
      trouve: "Un essai vert pour une mauvaise raison est pire que pas d'essai. On vérifie aussi que <code>login</code> a réussi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le grand essai. Prune entre par la porte, loue une ombre, et l'on va voir dans la base si quelque chose est vraiment arrivé. Pas une promesse : une ligne.",
      demande: "En trois lignes : connecte prune, mot de passe couve ; envoie un POST à /louer/1/ ; vérifie qu'il y a une Location.",
      montre: ["def test_prune_loue(self):", "    @"],
      reponses: ["self.client.login(username=\"prune\", password=\"couve\")\nself.client.post(\"/louer/1/\")\nself.assertEqual(Location.objects.count(), 1)", "self.assertTrue(self.client.login(username=\"prune\", password=\"couve\"))\nself.client.post(\"/louer/1/\")\nself.assertEqual(Location.objects.count(), 1)", "self.client.login(username=\"prune\", password=\"couve\")\nreponse = self.client.post(\"/louer/1/\")\nself.assertEqual(Location.objects.count(), 1)", "self.client.login(username=\"prune\", password=\"couve\")\nself.client.post(\"/louer/1/\")\nself.assertEqual(1, Location.objects.count())"],
      faux: [
        { t: "self.client.login(username=\"prune\", password=\"couve\")\nself.client.get(\"/louer/1/\")\nself.assertEqual(Location.objects.count(), 1)", non: "Elle regarde le bouton. Elle n'appuie pas." },
        { t: "self.client.post(\"/louer/1/\")\nself.assertEqual(Location.objects.count(), 1)", non: "Qui loue ? Elle a oublié de dire son nom, et on l'a renvoyée à l'entrée." },
        { t: "self.client.login(username=\"prune\", password=\"couve\")\nreponse = self.client.post(\"/louer/1/\")\nself.assertEqual(reponse.status_code, 302)", non: "La vue renvoie toujours ailleurs, qu'elle ait loué ou qu'elle s'excuse. Va voir dans la base." },
        { t: "self.client.login(username=\"prune\", password=\"couve\")\nself.client.post(\"/louer/1/\")\nself.assertTrue(Location.objects.exists())", non: "Deux locations d'un coup passeraient aussi. Compte." }
      ],
      preuve: { lang: "django", affiche: true, dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/views.py", "from django.contrib.auth.decorators import login_required", "from django.shortcuts import redirect", "from boutique.models import Location", "FOIS = 1", "@login_required", "def louer(request, n):", "    if request.method == \"POST\":", "        for i in range(FOIS): Location.objects.create(client=request.user, ombre_id=n)", "    return redirect(\"/\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"louer/<int:n>/\", views.louer)]", "# boutique/tests.py", "from django.test import TestCase", "from boutique.models import Location, Ombre, User", "class T(TestCase):", "    def setUp(self): User.objects.create_user(\"prune\", password=\"couve\"); Ombre.objects.create(id=1, nom=\"Vache\")", "    @", "# console", "from boutique import views", "for nom, views.FOIS in ((\"la boutique\", 1), (\"celle qui oublie\", 0), (\"celle qui bégaie\", 2)): essayer(nom)"], sortie: "la boutique : vert\ncelle qui oublie : rouge\ncelle qui bégaie : rouge" },
      indices: [
        "Entrer, agir, vérifier.",
        "<code>login</code> et <code>post</code> sont deux gestes du visiteur de papier, <code>self.client</code>.",
        "Et dans la base : le nombre de <code>Location</code>, égal à 1."
      ],
      reussite: "Vert, de la rue jusqu'à la base. On répète l'arrivée, le salut, les œufs. Le capitaine passe les paniers. Tison pleure sous son drap. « Mes <em>petits</em> ! »"
    }
  ],
  fin: "À la fin, la mairesse monte sur l'estrade, pour remercier. Elle ouvre la bouche. Elle la referme. Elle retire son écharpe, lentement. « J'ai chaud », dit-elle. On n'entend plus rien, sur la place. Elle n'avait jamais dit cela. Jamais.",
  acquis: "Tu sais essayer toute l'application, comme un vrai visiteur, et te méfier d'un vert trop facile.",
  suite: "Personne ne répond. Alors M. Cadran parle, sans tourner la tête. « Le 10, à dix-sept heures quarante et une, il faisait frais. À dix-sept heures quarante-deux, non. Que s'est-il passé, à cette minute-là ? » On ne sait pas. Mais quelque part, une machine l'a sûrement écrit."
};
