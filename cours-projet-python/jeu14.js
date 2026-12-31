/* Leçon 14 — « Pas l'ombre d'un dragon », épisode 14 : hors d'un block, rien ne s'affiche ; la propriété du modèle ; message.tags ; extends et block.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "On ferme",
  decor: "cagnard-affiches",
  decorFin: "cagnard-reste",
  avant: "Jeudi prochain, à midi, la ville partira. La mairesse a collé une feuille sur la porte de la mairie.",
  debut: "ON FERME. C'est écrit de travers. Au coin de la rue, une autre feuille dit <em>mercredi</em>. Une troisième, <em>midi et demi</em>. Les gens vont d'un mur à l'autre, une valise à la main. « Une seule affiche, dit la mairesse. La même partout, et je ne change qu'un endroit. Vous savez faire ça ? »",
  but: "Un seul décor pour toutes les pages, et des trous où l'on écrit.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le décor est dans <code>base.html</code>. L'avis en hérite. En passant, quelqu'un a ajouté un mot au feutre, tout en haut de l'avis. Une écriture ronde, appliquée. Sept ans, peut-être.",
      demande: "Quel texte lit-on sur l'affiche, d'un bout à l'autre ?",
      montre: ["{# templates/base.html #}", "<h1>Avis</h1>", "{% block contenu %}{% endblock %}", "", "{# templates/avis.html #}", "{% extends \"base.html\" %}", "<p>Non !</p>", "{% block contenu %}<p>On ferme jeudi.</p>{% endblock %}"],
      reponses: ["Avis On ferme jeudi.", "Avis\nOn ferme jeudi."],
      faux: [
        { t: "Avis Non ! On ferme jeudi.", non: "Le « Non ! » n'est dans aucun bloc. Django ne sait pas où le mettre, alors il ne le met nulle part." },
        { t: "On ferme jeudi.", non: "Le décor vient avec : tout ce que <code>base.html</code> écrit autour du trou." },
        { t: "Avis", non: "Le trou a été rempli. Regarde ce que l'avis met dans <code>contenu</code>." }
      ],
      preuve: { lang: "django-html", dans: ["# boutique/views.py", "from django.shortcuts import render", "def avis(request): return render(request, \"avis.html\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", views.avis)]", "@", "# console", "lire(\"GET /\")"] },
      indices: [
        "C'est <code>base.html</code> que l'on affiche. L'avis ne fait que remplir ses trous.",
        "Combien de trous ? Un seul. Que met-on dedans ?",
        "Et ce qui n'est dans aucun trou ? Personne ne l'a demandé."
      ],
      reussite: "« Personne n'a vu mon mot », dit Prune. Elle n'est pas fâchée. Elle regarde le mur, avec attention, comme on mesure.",
      trouve: "Dans une page qui <code>extends</code>, tout ce qui est hors d'un <code>block</code> disparaît."
    },
    {
      type: "toucher", code: true,
      recit: "Un bouton « Louer » clignote à côté de chaque ombre : même parties, même à la couture. On appuie, on espère, on s'excuse. Le modèle, lui, sait déjà lesquelles se louent. Il a une propriété pour cela.",
      demande: "Comment n'afficher le bouton que lorsqu'il sert ?",
      montre: ["{% for ombre in ombres %}", "  {{ ombre.nom }}", "  @<button>Louer</button>{% endif %}", "{% endfor %}"],
      choix: [
        { t: "{% if ombre.est_louable() %}", non: "Pas de parenthèses dans un template : Django refuse la page entière. Une propriété se lit comme une case." },
        { t: "{% if ombre.est_louable %}", oui: true },
        { t: "{% if ombre.stock_location > 0 %}", non: "M. Frêne est en stock, mais il est à la couture. Le modèle le sait. Ta page, non : tu lui as recopié la moitié de la règle." },
        { t: "{% if est_louable %}", non: "Louable, oui, mais qui ? Tout seul, ce nom ne dit rien au template. Et il se tait, au lieu de se plaindre." }
      ],
      preuve: { lang: "django-html", dans: ["# boutique/models.py", "from django.db import models", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    stock_location = models.PositiveIntegerField(default=0)", "    a_la_couture = models.BooleanField(default=False)", "    @property", "    def est_louable(self): return self.stock_location > 0 and not self.a_la_couture", "# boutique/views.py", "from django.shortcuts import render", "from boutique.models import Ombre", "def vitrine(request): return render(request, \"vitrine.html\", {\"ombres\": Ombre.objects.order_by(\"nom\")})", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", views.vitrine)]", "# templates/vitrine.html", "@", "# console", "from boutique.models import Ombre", "for nom, n, c in ((\"Vache\", 0, False), (\"Nuage\", 2, False), (\"M. Frêne\", 1, True)): Ombre.objects.create(nom=nom, stock_location=n, a_la_couture=c)", "lire(\"GET /\")"], sortie: "M. Frêne Nuage Louer Vache" },
      indices: [
        "La règle existe déjà, dans le modèle. On ne la récrit pas.",
        "Une propriété se lit comme une simple case.",
        "Et il faut dire de quelle ombre on parle."
      ],
      reussite: "Plus un seul bouton. La page est très calme, et un peu triste. Mais elle ne ment plus à personne.",
      trouve: "Le template lit la propriété du modèle, sans parenthèses. La règle reste écrite une fois."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Quand une vue refuse, elle laisse un mot, et la page suivante l'affiche. Il faudrait que les refus soient en rouge. Le message sait déjà de quelle sorte il est.",
      demande: "Quelle classe reçoit ce paragraphe ?",
      montre: ["{# la vue a dit : messages.error(request, \"Rayon vide\") #}", "", "{% for message in messages %}", "  <p class=\"{{ message.tags }}\">{{ message }}</p>", "{% endfor %}"],
      reponses: ["error"],
      faux: [
        { t: "Rayon vide", non: "C'est le texte du message, entre les deux balises. On cherche ce qu'il y a entre les guillemets." },
        { t: "danger", non: "Un mot de décorateur. Django, lui, garde le nom de la méthode qui a servi." },
        { t: "tags", non: "C'est la case que l'on lit. Qu'y a-t-il dedans ?" },
        { t: "erreur", non: "Django ne traduit pas. Regarde ce que la vue a écrit." }
      ],
      preuve: { lang: "django-html", dans: ["# boutique/views.py", "from django.contrib import messages", "from django.shortcuts import render", "def avis(request):", "    messages.error(request, \"Rayon vide\")", "    return render(request, \"avis.html\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", views.avis)]", "# templates/avis.html", "@", "# console", "import re", "from django.test import Client", "print(re.search(r'class=\"(\\w+)\"', Client().get(\"/\").content.decode())[1])"] },
      indices: [
        "Un message a un texte, et une sorte.",
        "La sorte, c'est celle que la vue a choisie en l'envoyant.",
        "<code>messages.success</code> donne success. Et celui-ci ?"
      ],
      reussite: "Une ligne de style, et les refus sont rouges, les bonnes nouvelles vertes. Il n'y a que du rouge, cette semaine. Tu gardes le vert pour plus tard.",
      trouve: "<code>message.tags</code> donne la sorte du message : <code>success</code>, <code>error</code>. C'est parfait pour une classe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le soir, on te tire par la manche. « Moi aussi, je veux une affiche, dit Prune. La même que la dame. Avec le même décor. Mais avec autre chose dedans. » Elle te dit quoi, à l'oreille.",
      demande: "Écris sa page : elle hérite de base.html, et met &lt;h1>On reste&lt;/h1> dans le bloc contenu.",
      reponses: ["{% extends \"base.html\" %}\n{% block contenu %}\n<h1>On reste</h1>\n{% endblock %}", "{% extends \"base.html\" %}\n{% block contenu %}\n<h1>On reste</h1>\n{% endblock contenu %}"],
      faux: [
        { t: "{% extends \"base.html\" %}\n<h1>On reste</h1>", non: "Hors du bloc ! On ne verrait rien. Prune l'a appris ce matin." },
        { t: "{% block contenu %}\n<h1>On reste</h1>\n{% endblock %}", non: "Le texte est là, tout nu. Il manque la ligne qui va chercher le décor." },
        { t: "{% extends \"base.html\" %}\n{% block contenu %}\n<h1>On reste</h1>", non: "Un bloc ouvert, que personne ne referme. Django refuse la page." },
        { t: "{% include \"base.html\" %}\n{% block contenu %}\n<h1>On reste</h1>\n{% endblock %}", non: "Tu colles le décor <em>à côté</em>, avec son trou vide. Il faut en hériter." }
      ],
      preuve: { lang: "django-html", page: true, dans: ["# boutique/views.py", "from django.shortcuts import render", "def avis(request): return render(request, \"avis.html\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", views.avis)]", "# templates/base.html", "<p>Cuit-sur-Place, avis à la population</p>", "{% block contenu %}{% endblock %}", "<p>On ne court pas sur la place.</p>", "# templates/avis.html", "@", "# console", "visiter(\"GET /\")"], sortie: "<p>Cuit-sur-Place, avis à la population</p>\n<h1>On reste</h1>\n<p>On ne court pas sur la place.</p>" },
      indices: [
        "D'abord dire de qui l'on hérite. C'est la toute première ligne.",
        "Ensuite, ouvrir le bloc, par son nom, écrire dedans, et le refermer.",
        "<code>extends</code>, <code>block</code>, <code>endblock</code> : chacun entre une accolade et un pour cent."
      ],
      reussite: "Elle en veut deux cent six. « Une par maison. — Et la colle ? — J'ai de la confiture. » Vous partez à la nuit, à trois, avec un seau vide et un escabeau."
    }
  ],
  fin: "Au matin, la ville ouvre ses volets. Sur chaque mur, sur la fontaine, sur le dos de M. Cadran : ON RESTE. Les gens s'arrêtent. Personne ne dit rien. Une dame pose sa valise. Elle ne la défait pas. Mais elle la pose.",
  acquis: "Tu sais écrire un décor une seule fois, et le remplir autrement à chaque page.",
  suite: "« C'est très joli, dit la mairesse, doucement. Mais avec quelle ombre ? » Prune réfléchit. « Il suffit de la retrouver. Quelqu'un a forcément vu passer un dragon. — Le professeur Lointain ? — Il arrive demain. » Alors Mme Persienne désigne le vieux registre. Trois cents ans. Vingt mille lignes."
};
