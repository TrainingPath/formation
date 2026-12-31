/* Leçon 15 — « Un château avant ce soir », épisode 15 : TestCase, test_, self.client, status_code, assertContains.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Le siège pour rire",
  decor: "bientot-paille",
  decorFin: "bientot-armures",
  avant: "Trois cents Souffleurs montent du nord. Ils savent que Solfatare dort chambre douze. D'après Esbroufe, il reste sept jours.",
  debut: "M. Ménage aligne les mannequins de paille dans la cour. « Celui-ci joue le visiteur. Celui-là, Madame. On essaie tout, et on efface tout. Rien de ce qui se passe ici n'est vrai. » Il redresse un chapeau. « Et demain, on recommence. Tous les matins, monsieur. »",
  but: "Répète le siège, tant qu'il est encore pour rire.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison a écrit trois répétitions, dont une avec un ouragan. M. Ménage donne le signal : <code>python manage.py test</code>. Tu attends. C'est terminé bien vite.",
      demande: "Combien de répétitions ont vraiment eu lieu ?",
      montre: ["class SiegeTest(TestCase):", "    def test_la_grille_repond(self):", "        self.assertEqual(self.client.get(\"/grille/\").status_code, 200)", "", "    def verifier_la_cave(self):", "        self.assertEqual(self.client.get(\"/cave/\").status_code, 200)", "", "    def ouragan_test(self):", "        self.assertEqual(self.client.get(\"/toit/\").status_code, 200)"],
      reponses: ["1"],
      faux: [
        { t: "3", non: "Django ne lit pas dans les pensées. Il ne joue que les méthodes dont le nom commence d'une certaine façon." },
        { t: "2", non: "« test » à la fin du nom ne suffit pas. Il le veut <em>au début</em>." },
        { t: "0", non: "Il y en a au moins une bien nommée. Relis les trois <code>def</code>." }
      ],
      preuve: { lang: "django", dans: ["# visite/tests.py", "from django.test import TestCase", "@", "# console", "import unittest", "from visite import tests", "print(unittest.TestLoader().loadTestsFromModule(tests).countTestCases())"] },
      indices: [
        "Le nom de la méthode décide de tout.",
        "Compare le début des trois noms.",
        "Il faut <code>test_</code>, tout devant."
      ],
      reussite: "Une. Les deux autres sont restées dans la caisse, et personne n'a rien dit. C'est cela, le plus dangereux : tout avait l'air d'aller. Tison renomme son ouragan.",
      trouve: "Une fiche : une classe <code>TestCase</code>, et des méthodes dont le nom <em>commence</em> par <code>test_</code>. Les autres ne sont pas jouées."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le premier mannequin s'appelle <code>self.client</code>. Il se conduit comme un vrai visiteur, avec la patience d'un sac de paille. Le hall existe. Les oubliettes, non. Et la boîte aux lettres redirige après chaque envoi.",
      demande: "Trois demandes. Quels sont les trois nombres ?",
      montre: ["print(self.client.get(\"/hall/\").status_code)", "print(self.client.get(\"/oubliettes/\").status_code)", "print(self.client.post(\"/boite/\", {\"texte\": \"Au secours\"}).status_code)"],
      reponses: ["200\n404\n302"],
      faux: [
        { t: "200\n404\n200", non: "Après un envoi réussi, on ne répond pas : on envoie ailleurs. Ce nombre-là commence par 3." },
        { t: "200\n500\n302", non: "500, ce serait un château en panne. Il va bien : c'est la page qui n'existe pas." },
        { t: "200\n403\n302", non: "403, c'est « interdit ». Ici, il n'y a simplement rien." }
      ],
      preuve: { lang: "django", dans: ["# visite/views.py", "from django.http import HttpResponse", "from django.shortcuts import redirect", "def hall(request): return HttpResponse(\"Bienvenue.\")", "def boite(request): return redirect(\"hall\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"hall/\", views.hall, name=\"hall\"), path(\"boite/\", views.boite)]", "# visite/tests.py", "from django.test import TestCase", "class T(TestCase):", "    def test_a(self):", "        @", "# console", "essayer(\"\")"] },
      indices: [
        "Tout va bien, introuvable, va voir ailleurs.",
        "Introuvable : Loquet l'a dit à la première adresse qu'il a refusée.",
        "Une redirection commence par 3, et finit par 02."
      ],
      reussite: "Le mannequin s'incline trois fois. Il n'a pas eu besoin d'ouvrir le château aux visiteurs : la répétition se joue portes fermées.",
      trouve: "<code>self.client</code> joue le visiteur. <code>status_code</code> : 200 tout va bien, 302 redirection, 404 introuvable."
    },
    {
      type: "toucher", code: true,
      recit: "« Que doit-on lire dans le hall ? — <em>Bienvenue</em> », dit Tison. Tu fais répéter deux fois : avec le vrai hall, puis avec un hall où quelqu'un a effacé le mot. La lampe doit être verte, puis rouge.",
      demande: "Quelle vérification fait la différence ?",
      montre: ["def test_on_accueille(self):", "    reponse = self.client.get(\"/hall/\")", "    @"],
      choix: [
        { t: "self.assertTrue(\"Bienvenue\")", non: "Toujours vert. Tu vérifies qu'un mot est un mot : le hall, tu ne l'as pas regardé." },
        { t: "self.assertContains(reponse, \"Bienvenue\")", oui: true },
        { t: "self.assertEqual(reponse, \"Bienvenue\")", non: "Toujours rouge : une réponse entière n'est pas un simple mot. Cherche-le <em>dedans</em>." }
      ],
      preuve: { lang: "django", sortie: "le vrai hall : vert\nle hall effacé : rouge", dans: ["# visite/views.py", "from django.http import HttpResponse", "MOT = \"Bienvenue\"", "def hall(request): return HttpResponse(f\"<h1>{MOT}</h1><p>Essuyez vos griffes.</p>\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"hall/\", views.hall)]", "# visite/tests.py", "from django.test import TestCase", "class T(TestCase):", "    @", "# console", "from visite import views", "essayer(\"le vrai hall\")", "views.MOT = \"\"", "essayer(\"le hall effacé\")"] },
      indices: [
        "Une bonne vérification regarde la réponse, et peut échouer.",
        "Le mot est quelque part dans la page, entouré d'autres choses.",
        "« Contient », en anglais."
      ],
      reussite: "Verte. Puis rouge. « C'est quand elle devient rouge qu'on sait qu'elle regardait », dit M. Ménage, qui a l'air d'en savoir long sur les lampes.",
      trouve: "<code>assertContains(reponse, \"texte\")</code> cherche dans la page. Une vérification qui ne peut pas échouer ne sert à rien."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière répétition : l'alarme. On envoie une tour, et le château crée une <code>Alarme</code> dans son registre. Un registre de paille, vide au départ, brûlé à la fin. S'il faut réveiller Solfatare, une seule fois suffira.",
      demande: "En deux lignes : envoie <code>{\"tour\": \"nord\"}</code> à <code>/alarme/</code>, puis vérifie qu'il y a exactement une <code>Alarme</code>.",
      montre: ["def test_l_alarme_sonne_une_fois(self):", "    @"],
      reponses: ["self.client.post(\"/alarme/\", {\"tour\": \"nord\"})\nself.assertEqual(Alarme.objects.count(), 1)", "reponse = self.client.post(\"/alarme/\", {\"tour\": \"nord\"})\nself.assertEqual(Alarme.objects.count(), 1)", "self.client.post(\"/alarme/\", {\"tour\": \"nord\"})\nself.assertEqual(1, Alarme.objects.count())"],
      faux: [
        { t: "self.client.get(\"/alarme/\", {\"tour\": \"nord\"})\nself.assertEqual(Alarme.objects.count(), 1)", non: "Le mannequin a regardé l'alarme, bien poliment. Il ne l'a pas déclenchée." },
        { t: "self.assertEqual(Alarme.objects.count(), 1)", non: "Le registre de paille est vide au départ. Il faut d'abord que quelqu'un sonne." },
        { t: "self.client.post(\"/alarme/\", {\"tour\": \"nord\"})\nself.assertTrue(Alarme.objects.exists())", non: "Une alarme qui sonne deux fois passerait aussi. Compte." },
        { t: "self.client.post(\"/alarme/\", {\"tour\": \"nord\"})\nself.assertEqual(Alarme.objects.count, 1)", non: "Sans ses parenthèses, <code>count</code> n'est pas un nombre : c'est l'outil pour compter, encore dans sa boîte." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "l'alarme : vert\nl'alarme muette : rouge\nl'alarme qui bégaie : rouge", dans: ["# visite/models.py", "from django.db import models", "class Alarme(models.Model): tour = models.CharField(max_length=20)", "# visite/views.py", "from django.http import HttpResponse", "from .models import Alarme", "FOIS = 1", "def alarme(request):", "    if request.method == \"POST\":", "        for i in range(FOIS): Alarme.objects.create(tour=request.POST[\"tour\"])", "    return HttpResponse(\"\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"alarme/\", views.alarme)]", "# visite/tests.py", "from django.test import TestCase", "from .models import Alarme", "class T(TestCase):", "    @", "# console", "from visite import views", "for nom, views.FOIS in [(\"l'alarme\", 1), (\"l'alarme muette\", 0), (\"l'alarme qui bégaie\", 2)]: essayer(nom)"] },
      indices: [
        "D'abord agir, avec le mannequin visiteur, puis vérifier.",
        "Un envoi se fait avec <code>.post</code> : l'adresse, puis le dictionnaire.",
        "Vérifier une égalité entre le nombre d'objets en base et 1."
      ],
      reussite: "Tout est vert. On brûle le registre de paille, on range les chapeaux. Tison fait la révérence au public, qui est en paille."
    }
  ],
  fin: "« Un sans-faute », dit M. Ménage. À ce moment, le mannequin qui joue Solfatare sort de la chambre douze. Un autre entre à sa place, s'assoit sur le lit, et met les pieds sur la couverture. Personne ne lui a demandé son nom. « Ah », dit M. Ménage.",
  acquis: "Tu sais faire répéter ton application, avec un faux visiteur et une base qu'on jette ensuite.",
  suite: "« Il nous faudrait un garde, dit Tison. — Mais monsieur en a un. Compris dans le prix. » Au fond de l'armurerie, sous un drap, il y a deux armures. Tu tires un peu sur le tissu. La première ouvre les yeux. « <em>Qui va là ?</em> »"
};
