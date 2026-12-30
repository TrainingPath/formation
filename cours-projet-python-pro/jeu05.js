/* Leçon 5 — « Frapper avant d'entrer », épisode 5 : setUp et base remise à neuf, le cas qui attrape la faute, l'ordre des classes, exiger un compte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Marée basse",
  decor: "toc-maree",
  decorFin: "toc-soupe",
  avant: "Quinze portes par nuit, de bas en haut. Quelque chose monte la rue.",
  debut: "Cinq clients, des seaux, des pelles, un parasol. Ils ont loué <em>Plage, marée basse</em>. Mme Chambranle appuie la porte bleue contre le mur, et tourne la clenche. C'était marée haute. Il faut deux heures pour éponger. « On l'avait essayée ? » demandes-tu. Tout le monde regarde ses chaussures. Elles flottent.",
  but: "Écrire la règle et son essai ensemble. Et essayer avant d'ouvrir.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Désormais, on essaie. Django joue <code>test_a</code>, puis <code>test_b</code>, dans une base de papier. Avant chacun, il passe par <code>setUp</code>.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class PorteTests(TestCase):", "    def setUp(self):", "        Porte.objects.create(nom=\"Plage\")", "", "    def test_a(self):", "        Porte.objects.create(nom=\"Grenier\")", "        print(Porte.objects.count())", "", "    def test_b(self):", "        print(Porte.objects.count())"],
      reponses: ["2\n1"],
      faux: [
        { t: "2\n3", non: "Tu crois que la base se souvient. Entre deux essais, Django efface tout." },
        { t: "2\n2", non: "<code>setUp</code> remet une plage. Le grenier de <code>test_a</code>, lui, a disparu avec lui." },
        { t: "1\n1", non: "<code>test_a</code> a sa plage, et il ajoute un grenier." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "# portes/tests.py", "from django.test import TestCase", "from portes.models import Porte", "@", "# console", "import contextlib, io", "t = io.StringIO()", "with contextlib.redirect_stdout(t): essayer(\"x\")", "print(\"\\n\".join(l for l in t.getvalue().split(\"\\n\") if l.isdigit()))"] },
      indices: [
        "Combien de portes, au moment où <code>test_a</code> compte ?",
        "Après chaque essai, la transaction est annulée.",
        "<code>test_b</code> repart de zéro. Puis <code>setUp</code> passe."
      ],
      reussite: "Chaque essai a sa base, propre et vide. Ils ne se voient pas. On peut en inonder un sans mouiller les autres.",
      trouve: "Chaque essai repart d'une base neuve, puis de <code>setUp</code>."
    },
    {
      type: "toucher", code: true,
      recit: "La règle de Clenche : une porte est en retard quand ses sept jours sont passés. Elle est très fière. Il lui manque la moitié. Un seul de ces essais va s'en apercevoir.",
      demande: "Lequel devient rouge ?",
      montre: ["@property", "def en_retard(self):", "    fin = self.debut + timedelta(days=7)", "    return timezone.now() > fin", "", "# l'essai :", "@"],
      choix: [
        { t: "self.assertTrue(louee(jours=10).en_retard)", non: "Dix jours, jamais rendue : en retard. Sa règle le dit aussi. Vert." },
        { t: "self.assertFalse(louee(jours=2).en_retard)", non: "Deux jours : rien à dire. Sa règle non plus. Vert." },
        { t: "self.assertFalse(louee(jours=10, rendue=True).en_retard)", oui: true }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from datetime import timedelta", "from django.db import models", "from django.utils import timezone", "class Location(models.Model):", "    debut = models.DateTimeField()", "    retour = models.DateTimeField(null=True)", "    @property", "    def en_retard(self):", "        fin = self.debut + timedelta(days=7)", "        return timezone.now() > fin", "# portes/tests.py", "from datetime import timedelta", "from django.test import TestCase", "from django.utils import timezone", "from portes.models import Location", "def louee(jours, rendue=False):", "    return Location.objects.create(debut=timezone.now() - timedelta(days=jours), retour=timezone.now() if rendue else None)", "class RetardTests(TestCase):", "    def test_retard(self):", "        @", "# console", "essayer(\"sa règle\")"], sortie: "sa règle : rouge" },
      indices: [
        "Quand une porte est-elle vraiment en retard ? Il y a deux conditions.",
        "Laquelle a-t-elle oubliée ? La règle ne regarde qu'une date.",
        "Et si la porte est revenue depuis longtemps ?"
      ],
      reussite: "Rouge. Une porte rentrée depuis trois jours, et on lui court encore après. Deux conditions, donc trois cas : le dernier est toujours le plus bête, et le plus utile.",
      trouve: "Une règle à deux conditions s'essaie avec un cas pour chacune."
    },
    {
      type: "ordonner", code: true,
      recit: "Tu assembles le fichier. Python le lit de haut en bas, une fois, comme une notice de montage. Ce qui n'est pas encore écrit n'existe pas.",
      demande: "Range les trois classes.",
      morceaux: [
        "class PorteQuerySet(models.QuerySet):\n    def louables(self):\n        return self.filter(stock_location__gt=0)",
        "class Porte(models.Model):\n    nom = models.CharField(max_length=200)\n    stock_location = models.PositiveIntegerField(default=0)\n    objects = PorteQuerySet.as_manager()",
        "class Location(models.Model):\n    porte = models.ForeignKey(Porte, on_delete=models.PROTECT)"
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "@", "# console", "from portes.models import *", "Porte.objects.create(nom=\"Plage\", stock_location=3); Porte.objects.create(nom=\"Grenier\")", "print(\"louables :\", *Porte.objects.louables().values_list(\"nom\", flat=True))"], sortie: "louables : Plage" },
      indices: [
        "Qui se sert de qui ?",
        "La porte emploie le vocabulaire. Il doit donc être écrit avant elle.",
        "Et la location a besoin d'une porte."
      ],
      reussite: "Le vocabulaire, la porte, la location. <code>louables()</code> : un mot de la boutique, que tout le monde pourra dire, et que personne n'aura à réécrire.",
      trouve: "Python lit de haut en bas : ce dont on se sert s'écrit d'abord."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le plus important : l'essai de <code>louables()</code>, dans le même commit que la règle. Une porte qui se loue, une porte épuisée. On ne doit en trouver qu'une.",
      demande: "Exige que le nombre de portes louables soit égal à 1.",
      montre: ["def test_louables(self):", "    Porte.objects.create(nom=\"Plage\", stock_location=3)", "    Porte.objects.create(nom=\"Grenier\", stock_location=0)", "    @"],
      reponses: ["self.assertEqual(Porte.objects.louables().count(), 1)", "self.assertEqual(1, Porte.objects.louables().count())", "self.assertEqual(len(Porte.objects.louables()), 1)"],
      faux: [
        { t: "self.assertEqual(Porte.objects.count(), 1)", non: "Tu comptes toutes les portes. Il y en a deux, et c'est normal." },
        { t: "Porte.objects.louables().count() == 1", non: "Tu compares, et personne ne regarde le résultat. Vrai ou faux, l'essai reste vert." },
        { t: "self.assertTrue(Porte.objects.louables().count(), 1)", non: "<code>assertTrue</code> n'écoute que le premier. Deux aussi, c'est « vrai »." },
        { t: "self.assertEqual(Porte.objects.louables(), 1)", non: "Tu compares une liste de portes au chiffre 1. Il faut d'abord les compter." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class PorteQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    stock_location = models.PositiveIntegerField(default=0)", "    objects = PorteQuerySet.as_manager()", "# portes/tests.py", "from django.test import TestCase", "from portes.models import *", "class PorteTests(TestCase):", "    @", "# console", "import portes.models as m", "essayer(\"la règle\")", "type(m.Porte.objects).louables = lambda self: self.all()", "essayer(\"la règle qui oublie de regarder le stock\")"], sortie: "la règle : vert\nla règle qui oublie de regarder le stock : rouge" },
      indices: [
        "Un essai exige : <code>self.assert…</code>, avec les deux choses à comparer.",
        "Le vocabulaire est prêt : pars de <code>Porte.objects</code>, et emploie le mot de la boutique.",
        "Et pour savoir combien : <code>count()</code>."
      ],
      reussite: "Vert. Et si quelqu'un, un soir, oublie de regarder le stock, ce sera rouge avant même qu'il ait posé son crayon."
    }
  ],
  fin: "Tison essaie la plage, avec un seau. Marée basse, sable tiède. Il en revient avec un crabe sur la queue. « La porte ! » crie Mme Chambranle. Le soir, une dame s'installe devant la vieille porte, sur une chaise pliante, une soupière sur les genoux. « J'attends quelqu'un, dit Mme Soupente. C'est peut-être pour moi. »",
  acquis: "Tu sais écrire une règle, et l'essai qui la surveille, dans le même geste.",
  suite: "22 h 14. Toc, toc, toc. Elle ouvre, et pose un bol devant le mur. « C'est du potiron. » On attend. La vapeur monte, la pluie tombe dedans. Le grand chien de la boutique, Paillasson, est couché à côté. Il ne regarde pas le bol. Il regarde la porte."
};
