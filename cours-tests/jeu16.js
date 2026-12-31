/* Leçon 16 — « Les Presque », épisode 16 : le client de test, les codes, assertContains, un POST qui écrit vraiment.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Les Presque",
  titre: "Le guichet du dimanche",
  decor: "port-18",
  decorFin: "deux-passeurs",
  avant: "Au registre du port, deux lignes à la lettre P : Preuve est partie il y a douze ans, et Preuve est arrivée le lendemain. Elle ne le sait pas. Tu ne lui as encore rien dit. Et quelqu'un vient de descendre du bac.",
  debut: "Il a la même casquette, et dix ans de plus. « Rame, dit-il. J'ai lu dans le journal que le bac marchait toujours. J'ai voulu voir. » Le guichet est fermé depuis longtemps. Tison s'installe derrière la vitre, met des lunettes, et tamponne la patte de l'autre Tison, pour s'exercer.",
  but: "Rouvre le guichet, et vérifie qu'il fait vraiment ce qu'il dit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On ne va pas faire la queue cinquante fois. Django prête un faux visiteur, <code>self.client</code> : il demande une page et rapporte la réponse, sans navigateur, sans serveur.",
      demande: "Si tout va bien au guichet, quel code rapporte-t-il ?",
      montre: ["def test_le_guichet_repond(self):", "    reponse = self.client.get(\"/quai/\")", "    self.assertEqual(reponse.status_code, @)"],
      choix: [
        { t: "404", non: "Introuvable : il serait tombé sur un mur." },
        { t: "200", oui: true },
        { t: "302", non: "Redirigé : on l'aurait envoyé à une autre fenêtre." }
      ],
      preuve: { lang: "django", sortie: "le guichet : vert", dans: ["# port/urls.py", "from django.http import HttpResponse", "from django.urls import path", "urlpatterns = [path(\"quai/\", lambda request: HttpResponse(\"Bonjour\"))]", "# port/tests.py", "from django.test import TestCase", "class TestGuichet(TestCase):", "    def test_rien(self): pass", "@", "TestGuichet.test_le_guichet_repond = test_le_guichet_repond", "# console", "essayer(\"le guichet\")"] },
      indices: [
        "Un code qui commence par 4, c'est une erreur.",
        "Un code qui commence par 3, c'est « allez voir ailleurs ».",
        "Celui qui veut dire « tout va bien » commence par 2."
      ],
      reussite: "Deux cents. Le faux visiteur revient, salue, et repart demander autre chose. Il ne se fatigue jamais. C'est son grand avantage sur Tison.",
      trouve: "<code>self.client.get(…)</code>, puis <code>status_code</code> : 200 bien, 302 redirigé, 404 introuvable."
    },
    {
      type: "toucher", code: true,
      recit: "Derrière la vitre, une page : « Reste-Là, visiteurs du jour ». Rame vient de s'inscrire. La fiche doit vérifier qu'on l'y voit, et passer au rouge le jour où la liste sera vide.",
      demande: "Quel texte chercher dans la page ?",
      montre: ["reponse = self.client.get(\"/quai/\")", "self.assertContains(reponse, @)"],
      choix: [
        { t: "\"Reste-Là\"", non: "C'est écrit en haut, quoi qu'il arrive. Cette fiche-là ne pourrait jamais rater." },
        { t: "\"Rame\"", oui: true },
        { t: "\"visiteurs\"", non: "Le titre reste, même quand il n'y a personne en dessous." }
      ],
      preuve: { lang: "django", sortie: "Rame est inscrit : vert\nla liste est vide : rouge", dans: ["# port/liste.py", "noms = [\"Rame\"]", "# port/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from port.liste import noms", "urlpatterns = [path(\"quai/\", lambda request: HttpResponse(\"<h1>Reste-Là, visiteurs du jour</h1>\" + \"\".join(noms)))]", "# port/tests.py", "from django.test import TestCase", "class TestQuai(TestCase):", "    def test_la_liste(self):", "        exec('''", "@", "''')", "# console", "from port.liste import noms", "essayer(\"Rame est inscrit\")", "noms.clear()", "essayer(\"la liste est vide\")"] },
      indices: [
        "Imagine la page sans aucun visiteur : que reste-t-il ?",
        "Le titre. Donc, pas un mot du titre.",
        "Un mot qui n'apparaît que si tout a marché."
      ],
      reussite: "Un mot précis, qui manquerait si la page était cassée. « Une fiche qui ne peut pas rater ne protège rien », dit Preuve. Elle a l'air fière de toi. Tu regardes tes chaussures.",
      trouve: "<code>assertContains</code> : viser un texte précis, jamais un mot qui est là de toute façon."
    },
    {
      type: "toucher",
      recit: "Derrière le guichet, il y a les coulisses : la clé du phare, le grand registre, la réserve de biscuits. Un inconnu demande à les voir, sans dire son nom.",
      demande: "Que lui répond-on ?",
      montre: ["@login_required", "def coulisses(request):", "    return HttpResponse(\"la clé, le registre, les biscuits\")", "", "reponse = self.client.get(\"/coulisses/\")"],
      choix: [
        { t: "302 : on l'envoie d'abord dire qui il est", oui: true },
        { t: "200 : qu'il entre, il a l'air gentil", non: "Sans nom ? Il ne resterait pas un biscuit. Regarde ce qu'il y a au-dessus de la fonction." },
        { t: "404 : il n'y a pas de coulisses", non: "Ce serait mentir. Elles existent ; il faut seulement se présenter." }
      ],
      preuve: { lang: "django", sortie: "302 /entrer/?next=/coulisses/", dans: ["# console", "from types import SimpleNamespace, ModuleType", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse", "from django.test import Client, override_settings", "from django.urls import path", "import sys", "adresses = sys.modules[\"adresses\"] = ModuleType(\"adresses\")", "adresses.urlpatterns = [path(\"coulisses/\", lambda request: coulisses(request))]", "override_settings(ROOT_URLCONF=\"adresses\").enable()", "self = SimpleNamespace(client=Client())", "@", "print(reponse.status_code, reponse.url)"] },
      indices: [
        "<em>Login required</em> : il faut être connecté.",
        "Il ne l'est pas. On ne le chasse pas, on l'envoie ailleurs.",
        "Vers la page où l'on dit son nom."
      ],
      reussite: "« Dites d'abord qui vous êtes. » C'est une bonne question, à Reste-Là. Autour du guichet, tout à coup, personne n'ose plus regarder personne.",
      trouve: "Page protégée : l'anonyme est redirigé, 302. <code>force_login</code> connecte quelqu'un sans passer par le formulaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le vrai travail, à présent. On signe, Tison tamponne, sourit, et renvoie au quai. Parfait. Sauf qu'hier, une dame a été tamponnée, saluée, renvoyée… et son nom n'a jamais été écrit nulle part.",
      demande: "Ajoute la ligne qui vérifie que <code>\"Rame\"</code> est vraiment dans la table <code>Visite</code>.",
      montre: ["def test_le_guichet_inscrit(self):", "    reponse = self.client.post(\"/visite/\", {\"nom\": \"Rame\"})", "    self.assertRedirects(reponse, \"/quai/\")", "    @"],
      reponses: ["self.assertTrue(Visite.objects.filter(nom=\"Rame\").exists())", "self.assertEqual(Visite.objects.filter(nom=\"Rame\").count(), 1)", "self.assertEqual(Visite.objects.count(), 1)", "self.assertTrue(Visite.objects.filter(nom=\"Rame\"))", "self.assertEqual(Visite.objects.get().nom, \"Rame\")", "assert Visite.objects.filter(nom=\"Rame\").exists()", "Visite.objects.get(nom=\"Rame\")"],
      faux: [
        { t: "self.assertEqual(reponse.status_code, 302)", non: "Cela, c'est le tampon et le sourire. Hier aussi, ils étaient parfaits." },
        { t: "self.assertContains(reponse, \"Rame\")", non: "La réponse est un simple renvoi vers le quai. C'est dans la table qu'il faut regarder." },
        { t: "Visite.objects.filter(nom=\"Rame\").exists()", non: "Tu as la réponse, et tu n'en fais rien. Il faut l'exiger." }
      ],
      preuve: { lang: "django", sortie: "le guichet d'aujourd'hui : vert\nle guichet d'hier : rouge", dans: ["# port/models.py", "from django.db import models", "class Visite(models.Model): nom = models.CharField(max_length=40)", "# port/urls.py", "from django.http import HttpResponse", "from django.shortcuts import redirect", "from django.urls import path", "from port.models import Visite", "crayon = [\"une mine\"]", "def visite(request):", "    if crayon: Visite.objects.create(nom=request.POST[\"nom\"])", "    return redirect(\"/quai/\")", "urlpatterns = [path(\"quai/\", lambda request: HttpResponse(\"Bonjour\")), path(\"visite/\", visite)]", "# port/tests.py", "from django.test import TestCase", "from port.models import Visite", "class TestVisite(TestCase): pass", "@", "TestVisite.test_le_guichet_inscrit = test_le_guichet_inscrit", "# console", "from port.urls import crayon", "essayer(\"le guichet d'aujourd'hui\")", "crayon.clear()", "essayer(\"le guichet d'hier\")"] },
      indices: [
        "On cherche dans la table, avec <code>filter</code> et le nom.",
        "<code>exists()</code> dit vrai s'il y a au moins une ligne.",
        "Et l'on exige que ce soit vrai : <code>self.assertTrue(…)</code>."
      ],
      reussite: "Rouge, pour le guichet d'hier. Tison enlève ses lunettes. « J'écrivais avec un crayon sans mine », avoue-t-il. Il en prend un vrai, tire la langue, et recommence. Cette fois, le nom reste."
    }
  ],
  fin: "Rame pousse la porte du quai. L'autre est là, casquette de travers, en train de compter sur ses doigts. Ils se regardent. « Vous refusez du monde ? demande le vrai. — Au-delà de huit. — Moi, je n'ai jamais osé. » Silence. « Je pourrais prendre les dimanches », dit le vrai.",
  acquis: "Tu sais interroger une page sans navigateur : son code, son texte, et ce qu'elle a vraiment écrit.",
  suite: "Ce soir, il y a deux passeurs, et une seule barque. Preuve les regarde longtemps, un peu à l'écart. « Et vous, dit-elle tout à coup, vous croyez que… » Elle s'arrête, et ramasse un papier par terre. « Quel désordre. On devrait commencer par ranger. »"
};
