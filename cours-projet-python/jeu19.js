/* Leçon 19 — « Pas l'ombre d'un dragon », épisode 19 : assertNumQueries, la cause et la conséquence dans un journal, une date en entier, logger.warning et %s.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "La faute à qui",
  decor: "cagnard-journal",
  decorFin: "cagnard-compte",
  avant: "La grande ombre s'est éteinte le 10, à 17 h 42. M. Cadran voudrait bien savoir ce qui s'est passé, à cette minute-là.",
  debut: "Une application ne dort pas. Elle parle toute seule, et elle note tout : c'est le journal. Douze jours de lignes. Tison s'installe devant, une loupe à l'œil, une serviette autour du cou. « On va trouver le coupable, dit-il, ravi. Et on va lui poser <em>quelques questions</em>. »",
  but: "Lire un journal, en tenir un bon, et ne pas épuiser la base.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "D'abord, la page met une minute à s'ouvrir. Quarante locations, chacune avec son client, chacune avec son ombre : elle posait quatre-vingt-une questions à la base. Tu la corriges, et tu poses un garde.",
      demande: "Combien de questions le garde doit-il compter, désormais ?",
      montre: ["with self.assertNumQueries(@):", "    for l in Location.objects.select_related(", "            \"client\", \"ombre\"):", "        print(l.client, l.ombre)"],
      reponses: ["1"],
      faux: [
        { t: "81", non: "C'était hier. Aujourd'hui, client et ombre arrivent dans le même voyage." },
        { t: "3", non: "Une par table ? Non : la base sait réunir les trois d'un coup." },
        { t: "41", non: "Il reste un voyage par ligne, dans ton compte. Il n'y en a plus." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/tests.py", "import io", "from contextlib import redirect_stdout", "from django.test import TestCase", "from boutique.models import Location, Ombre, User", "class T(TestCase):", "    def test_a(self):", "        o, u = Ombre.objects.create(nom=\"Vache\"), User.objects.create_user(\"olive\")", "        for i in range(40): Location.objects.create(client=u, ombre=o)", "        with redirect_stdout(io.StringIO()):", "            @", "# console", "essayer(\"le garde\")"], sortie: "le garde : vert" },
      indices: [
        "<code>select_related</code> fait venir ce qui est lié en même temps que le reste.",
        "Il ne retourne pas à la base pendant la boucle.",
        "Un voyage, pour tout le monde."
      ],
      reussite: "La page s'ouvre avant qu'on ait levé le doigt. Et si, un jour, elle recommence à bavarder, l'essai deviendra rouge. « Au 10 », dit Tison, en faisant claquer sa loupe.",
      trouve: "<code>select_related</code> : un seul voyage. <code>assertNumQueries(1)</code> : et jamais un de plus."
    },
    {
      type: "toucher",
      recit: "Le 10, donc. Quatre lignes, autour de la minute. Dans un journal, il y a des causes, et il y a des conséquences. Elles se suivent de si près qu'on les confond.",
      demande: "Touche la cause.",
      choix: [
        { t: "<code>17:39 INFO location ombre=12 client=olive</code>", non: "Mme Olive, un clocher, son chien. Trois minutes avant. Rien à voir." },
        { t: "<code>17:42 INFO nouvelle règle : RetourForm.clean</code>", oui: true },
        { t: "<code>17:42 ERROR ombre=41 : retour refusé</code>", non: "Voilà ce qui est arrivé. Mais qu'est-ce qui l'a <em>fait</em> arriver ?" },
        { t: "<code>17:43 WARNING température=45</code>", non: "Ensuite, il a fait chaud. C'est la suite, pas le début." }
      ],
      indices: [
        "Une cause vient avant. Juste avant.",
        "Le retour de la 41 a été refusé. Par quoi ?",
        "À la même minute, quelque chose est entré en service."
      ],
      reussite: "<em>Nouvelle règle.</em> Tison braque sa loupe sur Mme Persienne. Sur le capitaine. Sur Prune. Puis il la tourne vers toi, très lentement. « C'est <em>toi</em>. »",
      trouve: "L'erreur dit ce qui est arrivé. La ligne d'avant dit souvent pourquoi."
    },
    {
      type: "toucher",
      recit: "Tu as refusé qu'on rende avant d'avoir loué. La 41 n'était donc plus <em>rendue</em>. Elle n'était donc plus là. La règle était juste. « Mais alors, dit Prune, la date aussi était juste ? »",
      demande: "Que dit vraiment le journal ?",
      montre: ["# sur la page, depuis le début :", "#   date:\"d/m/y\"  →  23/09/27", "", "logger.error(\"ombre=%s louée=%s\", 41, fiche.louee)", "# ERROR ombre=41 louée=2327-09-23"],
      choix: [
        { t: "Qu'elle a été louée jeudi prochain", non: "Relis l'année. Pas les deux derniers chiffres : les quatre." },
        { t: "Qu'elle a été louée il y a trois cents ans", non: "1727, c'étaient les œufs. Regarde bien le deuxième chiffre." },
        { t: "Qu'elle a été louée dans trois cents ans", oui: true }
      ],
      preuve: { lang: "django", dans: ["# console", "import logging", "from datetime import date", "from types import SimpleNamespace", "class Lecteur(logging.Handler):", "    def emit(self, r): print(r.levelname, r.getMessage())", "logging.disable(logging.NOTSET); logger = logging.getLogger(\"boutique\"); logger.addHandler(Lecteur()); logger.propagate = False", "fiche = SimpleNamespace(louee=date(2327, 9, 23))", "@"], sortie: "ERROR ombre=41 louée=2327-09-23" },
      indices: [
        "Un petit <code>y</code> n'écrit que deux chiffres de l'année. Depuis le début, la page cachait les deux autres.",
        "Un grand <code>Y</code> les écrit tous.",
        "Lis-les un par un. Le deuxième n'est pas celui qu'on attend."
      ],
      reussite: "Personne ne parle. La mairesse prend un linge, le mouille, et se le pose elle-même sur le front. « Elle avance, dit M. Cadran. Je l'avais dit. »",
      trouve: "<code>date:\"d/m/y\"</code> cache le siècle. Un journal écrit les dates en entier."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Avant de réparer quoi que ce soit, il faut l'écrire : ce qui est arrivé, et par qui. Sans chercher d'excuse. Pour ceux qui liront ce journal plus tard. Même beaucoup plus tard.",
      demande: "Note-le au journal, comme un avertissement : « Ombre %s refusée par %s ». Les valeurs, à part : ombre_id, puis auteur.",
      montre: ["import logging", "logger = logging.getLogger(__name__)", "", "def avouer(ombre_id, auteur):", "    @"],
      reponses: ["logger.warning(\"Ombre %s refusée par %s\", ombre_id, auteur)"],
      faux: [
        { t: "logger.warning(f\"Ombre {ombre_id} refusée par {auteur}\")", non: "Le texte est bon. Mais les valeurs y sont fondues : le journal ne saura plus regrouper ces lignes-là." },
        { t: "logger.info(\"Ombre %s refusée par %s\", ombre_id, auteur)", non: "Une simple nouvelle, parmi mille ? On veut la retrouver. Un ton plus haut." },
        { t: "logger.warning(\"Ombre %s refusée par %s\", auteur, ombre_id)", non: "« Ombre toi refusée par 41 ». Les valeurs vont dans l'ordre des trous." },
        { t: "print(\"Ombre\", ombre_id, \"refusée par\", auteur)", non: "À l'écran, et perdu aussitôt. C'est au journal qu'il faut le dire." }
      ],
      preuve: { lang: "django", dans: ["# console", "import logging", "class Lecteur(logging.Handler):", "    def emit(self, r): print(r.levelname, r.getMessage(), \"| valeurs à part :\", len(r.args))", "logging.disable(logging.NOTSET); logging.root.addHandler(Lecteur()); logging.root.setLevel(logging.INFO)", "@", "avouer(41, \"toi\")"], sortie: "WARNING Ombre 41 refusée par toi | valeurs à part : 2" },
      indices: [
        "On s'adresse à <code>logger</code>. Le ton est dans le nom de la méthode.",
        "« Avertissement », en anglais : <code>warning</code>.",
        "D'abord le texte, avec ses deux trous. Ensuite les valeurs, séparées par des virgules."
      ],
      reussite: "<em>Ombre 41 refusée par toi.</em> C'est écrit, avec l'heure. Tison te tapote le bras. « Ça arrive, dit-il, tout bas. Moi, c'était un chapeau. »"
    }
  ],
  fin: "« Dans trois cents ans », répète-t-il. Il compte sur ses griffes. « J'aurai loué cette ombre. Et je l'aurai rendue ici, beaucoup trop tôt. — Mais pourquoi ? demande la mairesse. — Comment voulez-vous que je le sache ? dit Tison. Je ne l'ai pas encore fait. »",
  acquis: "Tu sais tenir un journal, y trouver une cause, et compter les voyages jusqu'à la base.",
  suite: "« Alors la maman n'est pas en retard, dit Prune, lentement. Elle n'est pas <em>née</em>. » Un silence. Un dragon immense, dans trois cents ans : aujourd'hui, qu'est-ce que c'est ? C'est un œuf. Toute la ville regarde son chapeau."
};
