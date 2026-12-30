/* Leçon 17 — « Pas l'ombre d'un dragon », épisode 17 : assertRaises s'arrête à l'exception, @patch, assert_not_called, assert_called_once.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Sans une étincelle",
  decor: "cagnard-manuel",
  decorFin: "cagnard-seau",
  avant: "Jeudi, l'ombre revient, et la mère avec. On lui rendra ses œufs. Mais on ne rend pas des œufs froids à une mère.",
  debut: "« Un tout petit feu, dit Tison. Tiède. — FEU. INTERDIT », dit le capitaine Arrosoir. Il a apporté son manuel. <em>En cas de feu : 1. Courir. 2. Revenir.</em> Et, page suivante : <em>Combustibles : bois.</em> « Je suppose que c'est un conseil, dit-il. Alors, je bois. » Tu lèves la main. « Et si l'on répétait <em>sans</em> feu ? »",
  but: "Essayer les règles une par une, sans rien brûler pour de vrai.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu commences par une règle que tout le monde connaît : quand le rayon est vide, on refuse. L'essai attend donc une exception. S'il ne l'a pas, c'est lui qui se plaint.",
      demande: "L'essai est vert. Qu'est-ce qui s'est affiché ?",
      montre: ["def test_rayon_vide(self):", "    with self.assertRaises(PlusDOmbre):", "        services.louer(self.prune, self.vache.id)", "        print(\"louée\")", "", "    print(\"refusée\")"],
      reponses: ["refusée"],
      faux: [
        { t: "louée\nrefusée", non: "L'exception saute par-dessus la fin du bloc. « Louée » n'a jamais été dit." },
        { t: "louée", non: "Si l'on était arrivé là, l'essai serait rouge : il attendait un refus." },
        { t: "PlusDOmbre\nrefusée", non: "<code>assertRaises</code> attrape l'exception, et la garde pour lui. C'est justement ce qu'il voulait." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "class LocationQuerySet(models.QuerySet):", "    def en_cours(self): return self.filter(date_retour__isnull=True)", "    def de_client(self, user): return self.filter(client=user)", "class Location(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_debut = models.DateTimeField(default=timezone.now)", "    nb_jours = models.PositiveIntegerField(default=7)", "    date_retour = models.DateTimeField(null=True, blank=True)", "    objects = LocationQuerySet.as_manager()", "class Achat(models.Model):", "    client = models.ForeignKey(User, on_delete=models.PROTECT)", "    ombre = models.ForeignKey(Ombre, on_delete=models.PROTECT)", "    date_achat = models.DateTimeField(default=timezone.now)", "    montant = models.DecimalField(max_digits=6, decimal_places=2)", "# boutique/services.py", "from boutique.models import *", "class PlusDOmbre(Exception): pass", "def louer(client, ombre_id, nb_jours=7):", "    with transaction.atomic():", "        ombre = Ombre.objects.select_for_update().get(pk=ombre_id)", "        if ombre.stock_location <= 0:", "            raise PlusDOmbre(f\"Plus d'ombre de {ombre.nom}\")", "        location = Location.objects.create(client=client, ombre=ombre, date_debut=timezone.now(), nb_jours=nb_jours)", "        ombre.stock_location -= 1", "        ombre.save(update_fields=[\"stock_location\"])", "        return location", "# boutique/tests.py", "from django.contrib.auth.models import User", "from django.test import TestCase", "from boutique import services", "from boutique.models import Ombre", "from boutique.services import PlusDOmbre", "class T(TestCase):", "    def setUp(self):", "        self.prune = User.objects.create_user(\"prune\"); self.vache = Ombre.objects.create(nom=\"Vache\")", "    @", "# console", "import unittest", "from boutique import tests", "r = unittest.TestResult(); unittest.TestLoader().loadTestsFromModule(tests).run(r); assert r.wasSuccessful()"] },
      indices: [
        "Le bloc attend une exception. Quelle ligne la lève ?",
        "Dès qu'elle est levée, on quitte le bloc.",
        "Et l'on reprend juste après."
      ],
      reussite: "Vert. Un refus attendu, c'est une réussite. « Donc, si je refuse tout, dit le capitaine, je réussis tout ? » Il prend des notes.",
      trouve: "<code>with self.assertRaises(X):</code> — la ligne qui lève l'exception termine le bloc."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le vrai souffle de Tison écrit <em>FFFOU</em> dans la console, et fait fondre le clavier. Pendant l'essai, tu mets un figurant à sa place. Il ne souffle pas. Mais il compte.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# services.rechauffer(oeuf) appelle souffler()", "", "@patch(\"boutique.services.souffler\")", "def test_on_rechauffe(self, faux):", "    services.rechauffer(self.oeuf)", "    print(faux.call_count)"],
      reponses: ["1"],
      faux: [
        { t: "FFFOU\n1", non: "Le vrai est resté dans la coulisse. Aucun clavier n'a fondu." },
        { t: "0", non: "Il n'a pas soufflé, c'est vrai. Mais on l'a <em>appelé</em>, et cela, il le note." },
        { t: "FFFOU", non: "C'est ce que ferait le vrai. <code>patch</code> l'a remplacé, le temps de l'essai." }
      ],
      preuve: { lang: "django", dans: ["# boutique/services.py", "def souffler(): print(\"FFFOU\")", "def rechauffer(oeuf): souffler()", "# boutique/tests.py", "from unittest.mock import patch", "from django.test import TestCase", "from boutique import services", "class T(TestCase):", "    oeuf = None", "    @", "# console", "essayer(\"\")"] },
      indices: [
        "<code>patch</code> remplace une fonction, et une seule, le temps d'un essai.",
        "Le remplaçant ne fait rien, sauf se souvenir.",
        "Combien de fois l'a-t-on appelé ?"
      ],
      reussite: "Pas une étincelle. Le capitaine renifle quand même le clavier. « Un feu qui ne brûle pas, dit-il, tout bas. Toute ma vie, j'ai rêvé d'éteindre ça. »",
      trouve: "<code>@patch(\"module.fonction\")</code> met un figurant à la place. Il ne fait rien, mais il compte."
    },
    {
      type: "toucher", code: true,
      recit: "Et si l'œuf est déjà tiède ? Alors surtout, surtout, on ne souffle pas. C'est la règle préférée du capitaine. Il veut la voir écrite.",
      demande: "Quelle vérification le prouve ?",
      montre: ["@patch(\"boutique.services.souffler\")", "def test_deja_tiede(self, faux):", "    self.oeuf.tiede = True", "    services.rechauffer(self.oeuf)", "    @"],
      choix: [
        { t: "faux.assert_not_called()", oui: true },
        { t: "faux.assert_called_once()", non: "Une fois, c'est une fois de trop. L'œuf était déjà tiède." },
        { t: "self.assertFalse(faux)", non: "Un figurant est quelqu'un : il est toujours vrai. Cet essai serait rouge, quoi qu'il arrive." },
        { t: "self.assertTrue(self.oeuf.tiede)", non: "Toujours vert : tu viens de l'écrire toi-même. Et si l'on a soufflé deux fois, il ne dira rien." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Oeuf(models.Model): tiede = models.BooleanField(default=False)", "# boutique/services.py", "def souffler(): print(\"FFFOU\")", "def sage(oeuf):", "    if not oeuf.tiede: souffler()", "def nerveux(oeuf): souffler()", "rechauffer = sage", "# boutique/tests.py", "from unittest.mock import patch", "from django.test import TestCase", "from boutique import services", "from boutique.models import Oeuf", "class T(TestCase):", "    def setUp(self): self.oeuf = Oeuf.objects.create()", "    @", "# console", "from boutique import services", "for nom, services.rechauffer in ((\"le service\", services.sage), (\"celui qui souffle toujours\", services.nerveux)): essayer(nom)"], sortie: "le service : vert\ncelui qui souffle toujours : rouge" },
      indices: [
        "On veut un essai qui devienne rouge si quelqu'un souffle quand même.",
        "C'est au figurant qu'il faut poser la question.",
        "« N'a pas été appelé », en anglais."
      ],
      reussite: "« N'a pas été appelé », traduit le capitaine. Il le recopie sur son casque, à l'intérieur. « C'est toute ma carrière, en trois mots. »",
      trouve: "<code>assert_not_called()</code> : la preuve que quelque chose n'a <em>pas</em> eu lieu."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste l'essai principal. Un œuf froid, un souffle. Pas deux : au deuxième, ce serait un œuf dur. Tout le monde se tait. Même le seau.",
      demande: "En deux lignes : réchauffe self.oeuf avec le service, puis exige que le figurant ait été appelé une seule fois.",
      montre: ["@patch(\"boutique.services.souffler\")", "def test_un_seul_souffle(self, faux):", "    @"],
      reponses: ["services.rechauffer(self.oeuf)\nfaux.assert_called_once()", "services.rechauffer(self.oeuf)\nself.assertEqual(faux.call_count, 1)", "services.rechauffer(self.oeuf)\nself.assertEqual(1, faux.call_count)", "services.rechauffer(self.oeuf)\nfaux.assert_called_once_with()"],
      faux: [
        { t: "faux()\nfaux.assert_called_once()", non: "Tu appelles le figurant toi-même, puis tu constates qu'on l'a appelé. Le service, lui, dort encore." },
        { t: "faux.assert_called_once()", non: "Personne n'a rien demandé au service. Il faut d'abord qu'il travaille." },
        { t: "services.rechauffer(self.oeuf)\nfaux.assert_called()", non: "« Au moins une fois. » Deux souffles passeraient. Et l'œuf serait dur." },
        { t: "services.rechauffer(self.oeuf)\nself.assertTrue(faux)", non: "Un figurant est toujours vrai. Même celui qu'on a oublié d'appeler." }
      ],
      preuve: { lang: "django", dans: ["# boutique/services.py", "def souffler(): print(\"FFFOU\")", "def rechauffer(oeuf): [souffler() for i in range(FOIS)]", "# boutique/tests.py", "from unittest.mock import patch", "from django.test import TestCase", "from boutique import services", "class T(TestCase):", "    oeuf = None", "    @", "# console", "from boutique import services", "for nom, services.FOIS in ((\"un souffle\", 1), (\"aucun\", 0), (\"deux : œuf dur\", 2)): essayer(nom)"], sortie: "un souffle : vert\naucun : rouge\ndeux : œuf dur : rouge" },
      indices: [
        "D'abord agir : le service, avec l'œuf.",
        "Ensuite demander au figurant ce qu'il a vu.",
        "« A été appelé une fois » : trois mots anglais, avec <code>assert_</code> devant."
      ],
      reussite: "Vert. On passe à la répétition, dans la cour, avec les vrais gens. Prune fait le compte à rebours. Tison ouvre la bouche, et ne souffle pas."
    }
  ],
  fin: "« Trois… deux… un… Feu ! » Plouf. « Réflexe », dit le capitaine. On recommence. Quatorze fois. À la quinzième, le seau monte, tremble… et redescend. Personne n'est mouillé. Toute la cour applaudit. Il s'assied, les jambes molles. « C'était pour de faux, dit-il. Pour de vrai, je ne sais pas. »",
  acquis: "Tu sais isoler une règle, remplacer ce qui brûle, et prouver que rien n'a eu lieu.",
  suite: "« Quarante ans de service, ajoute-t-il, plus tard, tout seul avec toi. Un seau par jour. Quatorze mille six cent dix. Et pas un seul feu. » Il regarde ses mains. « Vous croyez que ça a servi à quelque chose ? » Demain, on répète tout, depuis la porte."
};
