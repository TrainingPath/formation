/* Leçon 6 — « Frapper avant d'entrer », épisode 6 : SimpleTestCase sans base, Decimal, la garde d'une durée, exiger une exception précise.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Avant le septième soir",
  decor: "toc-quai",
  decorFin: "toc-horloge",
  avant: "Une porte se loue sept jours. Au septième soir, la clenche ne tourne plus.",
  debut: "Le petit Loquet a cinq ans, et un imperméable trop grand. Il s'assied par terre devant une porte grise : <em>Quai numéro 3</em>. « Papa est derrière. Il rentre ce soir. » Louée samedi dernier, pour sept jours. À minuit, la clenche ne tournera plus. « Il est toujours à l'heure », dit Loquet.",
  but: "Ranger les règles au même endroit. Et les essayer en un clin d'œil.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "En attendant, tu essaies les règles de prix. Pour aller vite, sans aucune base : <code>SimpleTestCase</code>. Django refuse. Quelqu'un, là-dedans, est allé frapper à la base quand même.",
      demande: "Touche la ligne qui y va.",
      choix: [
        { t: "porte = Porte.objects.create(prix=Decimal(\"5.00\"))", oui: true },
        { t: "prix = services.prix_location(porte, 10)", non: "Un calcul, sur une porte qu'on lui tend. Il n'a besoin de personne." },
        { t: "self.assertEqual(prix, Decimal(\"6.50\"))", non: "Elle compare deux nombres. La base n'y est pour rien." }
      ],
      preuve: { lang: "django", corrige: "porte = Porte(prix=Decimal(\"5.00\"))", dans: ["# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    prix = models.DecimalField(max_digits=6, decimal_places=2)", "# portes/services.py", "from decimal import Decimal", "def prix_location(porte, nb_jours):", "    return porte.prix if nb_jours <= 7 else porte.prix + (nb_jours - 7) * Decimal(\"0.50\")", "# portes/tests.py", "from decimal import Decimal", "from django.test import SimpleTestCase", "from portes import services", "from portes.models import Porte", "class PrixTests(SimpleTestCase):", "    def test_dix_jours(self):", "        @", "# console", "essayer(\"dix jours\")"], sortie: "dix jours : vert" },
      indices: [
        "Laquelle de ces lignes enregistre quelque chose ?",
        "On peut avoir une porte en main sans l'avoir rangée dans la base.",
        "<code>create</code>, c'est fabriquer <em>et</em> enregistrer."
      ],
      reussite: "<code>Porte(…)</code>, tout court : une porte en l'air, le temps d'un calcul. L'essai dure un millième de seconde. On peut donc en faire mille.",
      trouve: "<code>SimpleTestCase</code> : pas de base. Une règle pure n'en a pas besoin."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Des centimes, c'est tout petit, dit Clenche. On peut bien les compter comme on veut ? » Tu lui montres. Elle recule d'un pas.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["from decimal import Decimal", "print(0.1 + 0.2 == 0.3)", "print(Decimal(\"0.1\") + Decimal(\"0.2\") == Decimal(\"0.3\"))"],
      reponses: ["False\nTrue"],
      faux: [
        { t: "True\nTrue", non: "On le croirait. Mais les nombres à virgule de l'ordinateur sont écrits en deux, pas en dix : il manque toujours un petit rien." },
        { t: "False\nFalse", non: "<code>Decimal</code>, lui, compte comme toi, avec des dixièmes. Il tombe juste." },
        { t: "True\nFalse", non: "C'est l'inverse. Lequel des deux est fait pour l'argent ?" }
      ],
      preuve: { lang: "python" },
      indices: [
        "Un dixième, pour la machine, n'est pas un nombre rond.",
        "La première ligne additionne deux à-peu-près.",
        "La seconde additionne deux textes devenus nombres exacts."
      ],
      reussite: "Un dixième et deux dixièmes ne font pas trois dixièmes. Clenche regarde ses doigts. « Alors, pour les sous, on écrit toujours entre guillemets. »",
      trouve: "L'argent : <code>Decimal(\"0.50\")</code>, avec les guillemets."
    },
    {
      type: "toucher", code: true,
      recit: "M. Vasistas voudrait la plage pour zéro jour. « Juste regarder. » Le devis lui répond cinq écus. Il aurait dû lui répondre non.",
      demande: "Quelle garde poser, en haut du devis ?",
      montre: ["def devis(porte, nb_jours):", "    @", "        raise ValueError(\"Un jour, au moins\")", "    return prix_location(porte, nb_jours)"],
      choix: [
        { t: "if nb_jours < 0:", non: "Moins trois jours, non. Zéro, toujours oui. M. Vasistas entre, et regarde." },
        { t: "if nb_jours <= 1:", non: "Ceux qui partent un seul jour sont refusés aussi. Ils avaient pourtant payé." },
        { t: "if nb_jours < 1:", oui: true },
        { t: "if not nb_jours:", non: "Zéro est refusé. Moins trois, non : ce n'est pas rien, moins trois." }
      ],
      preuve: { lang: "python", dans: ["def prix_location(porte, nb_jours): return \"5 écus\"", "@", "for n in (0, -3, 1):", "    try: print(n, \"jour :\", devis(None, n))", "    except ValueError: print(n, \"jour : refusé\")"], sortie: "0 jour : refusé\n-3 jour : refusé\n1 jour : 5 écus" },
      indices: [
        "Trois cas à regarder : un jour, zéro, et moins que zéro.",
        "Un jour doit passer. Les deux autres, non.",
        "Plus petit que un. Strictement."
      ],
      reussite: "« Pas même un petit coup d'œil ? — Un jour, au moins », répond le service. Il répondra la même chose à la page, à l'API, et à toi.",
      trouve: "La règle est dans le service. Tous ceux qui demandent reçoivent la même réponse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La règle la plus grave : on ne part pas par une porte épuisée. <code>services.verifier_stock(porte)</code> doit alors lever <code>StockInsuffisant</code>. Pas une autre erreur. Celle-là.",
      demande: "En deux lignes : attends cette exception ; dedans, appelle le service sur porte.",
      montre: ["def test_porte_epuisee(self):", "    porte = Porte(nom=\"Quai numéro 3\", stock_location=0)", "    @"],
      reponses: ["with self.assertRaises(StockInsuffisant):\n    services.verifier_stock(porte)", "self.assertRaises(StockInsuffisant, services.verifier_stock, porte)"],
      faux: [
        { t: "with self.assertRaises(Exception):\n    services.verifier_stock(porte)", non: "N'importe quelle erreur ferait l'affaire. Même une faute de frappe dans le service." },
        { t: "services.verifier_stock(porte)\nself.assertRaises(StockInsuffisant)", non: "L'exception éclate à la première ligne, et personne ne l'attendait encore." },
        { t: "with assertRaises(StockInsuffisant):\n    services.verifier_stock(porte)", non: "<code>assertRaises</code> est à l'essai lui-même : <code>self.</code>" }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    stock_location = models.PositiveIntegerField(default=0)", "# portes/services.py", "class StockInsuffisant(Exception): pass", "def verifier_stock(porte):", "    if porte.stock_location <= 0: raise StockInsuffisant(f\"Plus de {porte.nom}\")", "# portes/tests.py", "from django.test import SimpleTestCase", "from portes import services", "from portes.models import Porte", "from portes.services import StockInsuffisant", "class StockTests(SimpleTestCase):", "    @", "# console", "from portes import services", "essayer(\"le service\")", "def rien(porte): pass", "def faute(porte): porte.stock_locasion", "services.verifier_stock = rien; essayer(\"celui qui laisse passer\")", "services.verifier_stock = faute; essayer(\"celui qui a une faute de frappe\")"], sortie: "le service : vert\ncelui qui laisse passer : rouge\ncelui qui a une faute de frappe : rouge" },
      indices: [
        "On ouvre un bloc qui attend, et l'on fait la bêtise dedans.",
        "<code>with</code>, puis <code>self.assertRaises</code>, avec le nom exact de l'exception.",
        "La seconde ligne, décalée, est un simple appel."
      ],
      reussite: "Vert : il refuse, et pour la bonne raison. Tu relis le nom de la porte, dans l'essai. Tu regardes l'horloge."
    }
  ],
  fin: "Minuit moins cinq. Toute la boutique est assise derrière Loquet. Minuit moins une. La clenche bouge. Elle tourne ! La porte s'ouvre. Un quai, une horloge, une valise posée par terre. Personne. Sur le mur, un chiffre. Ce n'est pas un 3.",
  acquis: "Tu sais mettre une règle à l'abri, dans un service, et l'essayer sans rien démarrer.",
  suite: "La clenche se bloque. Loquet ne pleure pas. Il prend son imperméable, sort sous la pluie, et va s'asseoir devant la vieille porte verte, à côté de Mme Soupente. « Celui qui frappe, dit-il, c'est peut-être lui. Il est toujours à l'heure. »"
};
