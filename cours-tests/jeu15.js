/* Leçon 15 — « Les Presque », épisode 15 : la vraie base, la base de test jetable, le retour en arrière, une contrainte.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le registre de quarante kilos",
  decor: "registre-ferme",
  decorFin: "registre-p",
  avant: "Au 12 de la rue du Miroir, chez Preuve, personne n'a dormi depuis douze ans. Elle a trouvé cela curieux. Derrière elle, ses pas étaient mouillés, et dehors il faisait sec.",
  debut: "La capitainerie sent l'encre et la corde. Sur un lutrin, un registre grand comme une porte. Il faut être deux pour tourner une page : toi, et les deux Tison, qui comptent pour un. Preuve est restée dehors. « Je préfère, a-t-elle dit. Je ne sais pas pourquoi. »",
  but: "Assure-toi que le registre dit vrai, puis ouvre-le à la lettre P.",
  etapes: [
    {
      type: "toucher",
      recit: "Le registre de poche croyait tout. Deux Rame en même temps ? Il notait, sans lever les yeux. Dans le vrai, une règle est gravée : un même nom, une seule fois parmi ceux qui sont là.",
      demande: "Que fait-il à la seconde ligne ?",
      montre: ["Habitant.objects.create(nom=\"Rame\")", "Habitant.objects.create(nom=\"Rame\")"],
      choix: [
        { t: "Il note Rame une seconde fois, sans rien dire", non: "Cela, c'est le registre de poche. Le vrai applique la règle gravée dans la base." },
        { t: "Il efface le premier, et garde le second", non: "Une base n'efface jamais quelqu'un pour faire de la place." },
        { t: "Il refuse, et lève une <code>IntegrityError</code>", oui: true }
      ],
      preuve: { lang: "django", sortie: "", exception: "IntegrityError", dans: ["# port/models.py", "from django.db import models", "class Habitant(models.Model):", "    nom = models.CharField(max_length=40)", "    parti = models.DateField(null=True)", "    class Meta: constraints = [models.UniqueConstraint(fields=[\"nom\"], condition=models.Q(parti__isnull=True), name=\"une_seule_fois\")]", "# console", "from port.models import Habitant", "@"] },
      indices: [
        "Une règle gravée dans la base, on ne peut pas la contourner.",
        "La base tient à l'<em>intégrité</em> de ce qu'elle garde.",
        "Elle lève une erreur."
      ],
      reussite: "Le registre se referme d'un coup sec, sur la plume. Tison sursaute. « Le petit n'aurait rien vu », souffle l'autre Tison, en lissant la page.",
      trouve: "Une doublure ne sait que ce qu'on lui a dit. La vraie base, elle, applique ses contraintes."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Alors, on interroge un vrai registre. Pas celui-là ! Une copie vierge, que Django fabrique exprès, et brûlera tout à l'heure. Et après chaque fiche, tout ce qu'elle a écrit est annulé.",
      demande: "Combien d'habitants la seconde fiche trouve-t-elle ?",
      montre: ["class TestRegistre(TestCase):", "    def test_berthe_arrive(self):", "        Habitant.objects.create(nom=\"Berthe\")", "        self.assertEqual(Habitant.objects.count(), 1)", "", "    def test_et_ensuite(self):", "        print(Habitant.objects.count())"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Berthe a bien été écrite. Puis la première fiche s'est terminée, et tout a été annulé." },
        { t: "2", non: "La première en écrit une seule. Et ce n'est même plus vrai quand la seconde arrive." }
      ],
      preuve: { lang: "django", dans: ["# port/models.py", "from django.db import models", "class Habitant(models.Model):", "    nom = models.CharField(max_length=40)", "# port/tests.py", "from django.test import TestCase", "from port.models import Habitant", "@", "# console", "essayer(\"\")"] },
      indices: [
        "La première fiche écrit une ligne.",
        "À la fin, un retour en arrière : <em>rollback</em>.",
        "La seconde trouve un registre comme neuf."
      ],
      reussite: "Zéro. Berthe est arrivée, on l'a comptée, et la page s'est effacée toute seule. Personne n'a passé l'éponge. Rien à voir avec la chaise de Tic.",
      trouve: "<code>TestCase</code> de Django : une base de test jetable, et tout est annulé après chaque test."
    },
    {
      type: "toucher",
      recit: "On entrouvre le vrai, à la page F. Un premier Fanal, avec une date de départ, il y a quarante ans. Et dès le lendemain, un second Fanal. Le registre l'a laissé entrer.",
      demande: "Pourquoi la règle n'a-t-elle rien dit ?",
      montre: ["models.UniqueConstraint(", "    fields=[\"nom\"],", "    condition=models.Q(parti__isnull=True),", "    name=\"une_seule_fois\",", ")"],
      choix: [
        { t: "Le premier est parti : elle ne compte que ceux qui n'ont pas de date de départ", oui: true },
        { t: "C'est trop vieux : une règle ne vaut que pour les lignes récentes", non: "Elle vaut pour toutes les lignes, vieilles ou neuves. Relis la condition." },
        { t: "Un phare a droit à deux gardiens", non: "Elle ne connaît ni phare ni boulangerie. Seulement un nom, et une date." }
      ],
      preuve: { lang: "django", sortie: "2 Fanal, dont 1 présent", dans: ["# port/models.py", "from django.db import models", "class Habitant(models.Model):", "    nom = models.CharField(max_length=40)", "    parti = models.DateField(null=True)", "    class Meta:", "        constraints = [", "@", "        ]", "# console", "from port.models import Habitant", "Habitant.objects.create(nom=\"Fanal\", parti=\"1986-02-03\")", "Habitant.objects.create(nom=\"Fanal\")", "print(Habitant.objects.filter(nom=\"Fanal\").count(), \"Fanal, dont\", Habitant.objects.filter(nom=\"Fanal\", parti__isnull=True).count(), \"présent\")"] },
      indices: [
        "La règle porte sur le nom, mais pas toujours.",
        "Regarde la ligne <code>condition</code>.",
        "<code>parti__isnull=True</code> : pas de date de départ."
      ],
      reussite: "Quelqu'un part. Le lendemain, quelqu'un arrive sous le même nom, et le registre n'y trouve rien à redire. Tu regardes l'autre Tison. L'autre Tison regarde ses pattes.",
      trouve: "Une contrainte peut avoir une condition. Seule une vraie base peut prouver qu'elle tient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La lettre P. Avant de tourner la page, une dernière fiche, sur la copie vierge. Preuve y est inscrite, une fois. Il faut être sûr qu'on ne peut pas y être deux fois en même temps.",
      demande: "En deux lignes : exige une <code>IntegrityError</code> quand on inscrit une seconde <code>\"Preuve\"</code>.",
      montre: ["class TestPageP(TestCase):", "    @classmethod", "    def setUpTestData(cls):", "        Habitant.objects.create(nom=\"Preuve\")", "", "    def test_pas_deux_en_meme_temps(self):", "        @"],
      reponses: ["with self.assertRaises(IntegrityError):\n    Habitant.objects.create(nom=\"Preuve\")", "with self.assertRaises(IntegrityError):\n    Habitant(nom=\"Preuve\").save()", "with pytest.raises(IntegrityError):\n    Habitant.objects.create(nom=\"Preuve\")"],
      faux: [
        { t: "Habitant.objects.create(nom=\"Preuve\")", non: "Le registre refuse, et ta fiche tombe avec lui. Ce refus, il faut l'attendre dans un bloc." },
        { t: "with self.assertRaises(IntegrityError):\n    Habitant.objects.create(nom=\"Rame\")", non: "Rame n'est pas encore dans la copie : il entre sans problème, et la lampe est rouge." },
        { t: "with self.assertRaises(ValueError):\n    Habitant.objects.create(nom=\"Preuve\")", non: "Il refuse, mais pas pour cette raison-là. Son erreur, tu l'as vue au début." },
        { t: "with self.assertRaises(IntegrityError):\nHabitant.objects.create(nom=\"Preuve\")", non: "Ce qu'on surveille se met <em>dans</em> le bloc : une ligne décalée vers la droite." }
      ],
      preuve: { lang: "django", sortie: "le vrai registre : vert\nun registre sans règle : rouge", dans: ["# port/models.py", "from django.db import models", "class Habitant(models.Model):", "    nom = models.CharField(max_length=40)", "    parti = models.DateField(null=True)", "    class Meta: constraints = [models.UniqueConstraint(fields=[\"nom\"], condition=models.Q(parti__isnull=True), name=\"une_seule_fois\")]", "# port/tests.py", "import pytest", "from django.db import IntegrityError", "from django.test import TestCase", "from port.models import Habitant", "@", "# console", "from django.db import connection", "from port.models import Habitant", "essayer(\"le vrai registre\")", "with connection.schema_editor() as s: s.remove_constraint(Habitant, Habitant._meta.constraints[0])", "essayer(\"un registre sans règle\")"] },
      indices: [
        "Un bloc qui attend une erreur, comme pour les jours négatifs.",
        "Dans un <code>TestCase</code>, il commence par <code>with self.assertRaises(…)</code>.",
        "À l'intérieur, la même ligne que dans <code>setUpTestData</code>, sans <code>cls</code>."
      ],
      reussite: "Verte. Une seule à la fois, donc. Tu prends un coin de la grande page, les deux Tison prennent l'autre, et vous tournez."
    }
  ],
  fin: "À la lettre P, deux lignes. « <em>Preuve, inspectrice. Partie le 14 octobre.</em> » Il y a douze ans. Et juste dessous, de la même écriture, mais l'encre a bavé, comme si la main était mouillée : « <em>Preuve, inspectrice. Arrivée le 15.</em> » La porte grince. « Alors ? demande-t-elle. Vous avez trouvé ? »",
  acquis: "Tu sais tester avec une vraie base jetable, et vérifier qu'une contrainte tient.",
  suite: "Tu refermes le registre. « Pas encore, dis-tu. Il faudra vérifier. » Elle hoche la tête, contente : elle adore qu'on vérifie. Dehors, la cloche du bac tinte. Quelqu'un arrive. Non. Quelqu'un <em>revient</em>, avec une valise, et demande où est le guichet."
};
