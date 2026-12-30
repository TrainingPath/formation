/* Leçon 7 — « Un château avant ce soir », épisode 7 : modèle, vue, template, et le voyage d'une demande.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Le cousin Esbroufe",
  decor: "bientot-carrosse",
  decorFin: "bientot-envers",
  avant: "Le cousin Esbroufe est arrivé, avec trois montres en or. C'est lui qui a signé le livre d'or, et envoyé le faux billet. Il veut tout visiter.",
  debut: "Des écailles cirées, une canne, un sourire de quarante dents. Il tapote les murs. « Du plâtre ! Amusant. Chez moi, c'est du marbre. » Il sort un carnet. « Je voudrais suivre une demande, une seule, de la grille jusqu'à l'assiette. J'adore savoir comment c'est fait. »",
  but: "Fais-lui faire tout le tour, sans qu'il trouve la faille.",
  etapes: [
    {
      type: "ordonner",
      recit: "« J'ai faim, dit-il. Je demande le menu. Que se passe-t-il ? » Il compte déjà sur ses griffes. Tout le personnel retient son souffle, chacun à son poste.",
      demande: "Range le voyage de sa demande, de la grille à l'assiette.",
      morceaux: ["Loquet lit urls.py", "la vue reçoit la demande", "le modèle sort les données", "le template remplit ses trous", "la page part chez le visiteur"],
      indices: [
        "On commence par trouver quelle porte ouvrir.",
        "La vue est au milieu de tout : elle va chercher les données, puis les fait habiller.",
        "Adresse, vue, modèle, template, réponse."
      ],
      reussite: "Cinq griffes, cinq étapes. « Pas mal », lâche-t-il. Il s'appuie sur le comptoir pour noter, de tout son poids. On entend un petit déclic. « Oups. »",
      trouve: "Adresse → vue → modèle → template → réponse. Quand rien ne marche, on suit ce chemin, et l'on trouve où il casse."
    },
    {
      type: "toucher", code: true,
      recit: "Le menu revient. Tout blanc. Pas une erreur, pas un mot. « Oh, dit Esbroufe, la patte sur le cœur. J'ai dû bousculer quelque chose. » Les plats existent, tu les sens d'ici.",
      demande: "Touche la ligne qu'il a déréglée.",
      montre: ["# visite/urls.py", "    path(\"menu/\", views.menu, name=\"menu\"),", "# visite/views.py", "def menu(request):", "    plats = Plat.objects.all()", "    return render(request, \"visite/menu.html\", {\"plat\": plats})", "# visite/templates/visite/menu.html", "{% for p in plats %}<p>{{ p.nom }}</p>{% endfor %}"],
      choix: [
        { t: "path(\"menu/\", views.menu, name=\"menu\"),", non: "S'il y avait une panne ici, on aurait eu un 404. La porte s'est bien ouverte." },
        { t: "plats = Plat.objects.all()", non: "Les plats sont bien sortis du placard. Suis-les plus loin." },
        { t: "return render(request, \"visite/menu.html\", {\"plat\": plats})", oui: true },
        { t: "{% for p in plats %}<p>{{ p.nom }}</p>{% endfor %}", non: "Le template attend <code>plats</code>, et il a raison. Regarde ce qu'on lui a apporté." }
      ],
      preuve: { lang: "django", corrige: "return render(request, \"visite/menu.html\", {\"plats\": plats})", sortie: "<p>Consommé</p><p>Tarte au charbon</p>", dans: ["# visite/models.py", "from django.db import models", "class Plat(models.Model): nom = models.CharField(max_length=40)", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [", "# visite/views.py", "from django.shortcuts import render", "from .models import Plat", "@", "# visite/urls.py", "]", "# console", "from visite.models import Plat", "for n in [\"Consommé\", \"Tarte au charbon\"]: Plat.objects.create(nom=n)", "visiter(\"GET /menu/\")"] },
      indices: [
        "La page arrive, donc l'adresse est bonne. Elle est vide, donc une valeur s'est perdue en route.",
        "Un blanc, sans la moindre erreur : tu as déjà vu cela, sur le mur du salon.",
        "Compare l'étiquette sur le plateau, et le mot que réclame la boucle."
      ],
      reussite: "Un <em>s</em>. Il avait fait tomber un <em>s</em>. Tu le ramasses, tu le remets, et le menu s'écrit. Esbroufe le regarde se remplir. Un instant, il a presque l'air soulagé. Drôle de type.",
      trouve: "404 : va voir l'adresse. Page vide : va voir le plateau. Aucune réponse : va voir le <code>return</code>."
    },
    {
      type: "toucher",
      recit: "« Chez moi, nous avons un <em>contrôleur</em>, reprend Esbroufe. En queue-de-pie. Il reçoit les demandes, il décide, il fait servir. Je n'en vois aucun, ici. » M. Ménage toussote. « Monsieur en a croisé douze. »",
      demande: "Dans Django, qui fait le travail d'un contrôleur ?",
      choix: [
        { t: "Le template", non: "Lui, c'est la présentation. Ailleurs, on l'appellerait la vue, et c'est bien ce qui embrouille tout le monde." },
        { t: "La vue", oui: true },
        { t: "Le modèle", non: "Le modèle garde les données. Il porte le même nom partout." }
      ],
      indices: [
        "On cherche la logique : qui traite la demande et prépare la réponse ?",
        "Ailleurs, on dit MVC. Ici, MVT. Le M ne change pas.",
        "Ce que les autres appellent la vue, Django l'appelle template. Il reste donc un mot."
      ],
      reussite: "« Les valets, donc. » Il en dévisage un, puis l'autre. Basile est encore en plâtre, la main en l'air. Esbroufe lui serre la main. Il ne fait aucune remarque. Il note.",
      trouve: "MVT : le modèle garde, la <em>vue</em> décide (ailleurs, le contrôleur), le template présente (ailleurs, la vue)."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et le dessert ? Je le veux sous mes yeux. Du placard à l'assiette, d'un seul geste. » Il tire une chaise, croise les pattes, et arrête ses trois montres. Même les valets en plâtre te regardent.",
      demande: "En une ligne : rapporte <code>visite/desserts.html</code>, avec, sous l'étiquette <code>desserts</code>, tous les objets du modèle <code>Dessert</code>.",
      montre: ["def desserts(request):", "    @"],
      reponses: ["return render(request, \"visite/desserts.html\", {\"desserts\": Dessert.objects.all()})"],
      faux: [
        { t: "return render(request, \"visite/desserts.html\", {\"desserts\": Dessert})", non: "Tu lui sers la recette, pas les desserts. Il faut aller les chercher : <code>.objects.all()</code>." },
        { t: "return render(request, \"visite/desserts.html\", Dessert.objects.all())", non: "Des desserts jetés en vrac. Sur un plateau, chacun a son étiquette." },
        { t: "return render(request, \"visite/desserts.html\")", non: "Un plateau vide. Il lève un sourcil, et il attend." },
        { t: "render(request, \"visite/desserts.html\", {\"desserts\": Dessert.objects.all()})", non: "Tout est prêt, et personne ne l'apporte. Le petit mot, au début !" }
      ],
      preuve: { lang: "django", page: true, sortie: "<h1>Desserts</h1>\n<ul>\n<li>Tarte au charbon</li>\n<li>Île brûlante</li>\n<li>Braises au sucre</li>\n</ul>", dans: ["# visite/models.py", "from django.db import models", "class Dessert(models.Model): nom = models.CharField(max_length=40)", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"desserts/\", views.desserts)]", "# visite/views.py", "from django.shortcuts import render", "from .models import Dessert", "@", "# visite/templates/visite/desserts.html", "<h1>Desserts</h1>", "<ul>", "{% for d in desserts %}<li>{{ d.nom }}</li>", "{% endfor %}</ul>", "# console", "from visite.models import Dessert", "for n in [\"Tarte au charbon\", \"Île brûlante\", \"Braises au sucre\"]: Dessert.objects.create(nom=n)", "visiter(\"GET /desserts/\")"] },
      indices: [
        "Le petit mot du début, puis la fonction qui remplit un template.",
        "Trois arguments : la demande, le chemin, le dictionnaire.",
        "Dans le dictionnaire, une étiquette, et en face, tout ce que garde le modèle : <code>….objects.all()</code>."
      ],
      reussite: "Le modèle, la vue, le template, en une seule ligne. Les braises au sucre arrivent, encore rouges. Esbroufe en mange trois, et relance ses montres."
    }
  ],
  fin: "Il referme son carnet. Il sourit de ses quarante dents, se penche vers l'horloge, où Tison ne respire plus, et souffle tout bas : « Très réussi, cousin. Dommage que vu de derrière, ce soit du carton. »",
  acquis: "Tu sais suivre une demande d'un bout à l'autre, et dire à quel endroit elle casse.",
  suite: "Il sait. Et il n'en dit rien à Grand-mère. Pourquoi ? Elle, au dessert, a une bonne nouvelle : « Mes quarante malles arrivent demain. Vous avez bien une cave ? » Dans sa lettre, Tison en avait mis trois étages."
};
