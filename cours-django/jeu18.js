/* Leçon 18 — « Un château avant ce soir », épisode 18 : JSON, JsonResponse, values, safe=False, un serializer, REST.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Sans rideaux ni dorures",
  decor: "bientot-accolades",
  decorFin: "bientot-torches",
  avant: "Esbroufe n'est pas un ennemi : depuis le début, il cherche les failles du château pour qu'on les répare. Et il sait où les Souffleurs rangent leur carnet de commandes.",
  debut: "« Une API, dit Esbroufe. Des données toutes nues, pour leurs machines. Pas de velours, pas de dorures. » Il a l'air gêné. « Nous, on enrobe. On a toujours enrobé, dans la famille. » Devant toi, des accolades, des guillemets, et c'est tout.",
  but: "Lis leur carnet, et ne leur dis que ce que tu veux.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, apprendre à écrire comme eux. Le <em>JSON</em> ressemble à un dictionnaire Python, à quelques détails près. Des machines très tatillonnes ont décidé des détails.",
      demande: "Qu'est-ce que la machine reçoit ?",
      montre: ["def commande(request):", "    return JsonResponse({\"dragon\": \"Solfatare\", \"pas\": 90, \"livree\": False})"],
      reponses: ["{\"dragon\": \"Solfatare\", \"pas\": 90, \"livree\": false}"],
      faux: [
        { t: "{\"dragon\": \"Solfatare\", \"pas\": 90, \"livree\": False}", non: "Presque ! En JSON, les booléens n'ont pas de majuscule." },
        { t: "{'dragon': 'Solfatare', 'pas': 90, 'livree': false}", non: "En JSON, il n'y a que des guillemets doubles." },
        { t: "Solfatare, 90, false", non: "Les étiquettes voyagent avec les valeurs. La machine en a besoin, elle ne devine rien." }
      ],
      preuve: { lang: "django", dans: ["# visite/views.py", "from django.http import JsonResponse", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"commande/\", views.commande)]", "# console", "visiter(\"GET /commande/\")"] },
      indices: [
        "Les accolades, les guillemets, les deux-points : tout reste.",
        "Un seul mot change : le dernier.",
        "Vrai et faux s'écrivent en minuscules."
      ],
      reussite: "« Quatre-vingt-dix pas », relit Tison. Son œil s'arrête. « C'est ce qu'il y avait dans la lettre. Exactement. Quatre-vingt-dix. »",
      trouve: "<code>JsonResponse(dictionnaire)</code> envoie du JSON : guillemets doubles, <code>true</code>, <code>false</code>, <code>null</code>."
    },
    {
      type: "toucher",
      recit: "Leur carnet compte des centaines de commandes. Celle de Solfatare porte le numéro 7. Dans une API, une adresse désigne une chose, et le verbe devant dit ce qu'on lui fait. Ne te trompe pas de verbe.",
      demande: "Quelle demande te donne la commande 7, sans rien changer ?",
      choix: [
        { t: "<code>GET /api/commandes/</code>", non: "Toute la liste, des centaines de dragons. Tison devient gris. Vise plus juste." },
        { t: "<code>DELETE /api/commandes/7/</code>", non: "L'idée est belle. Mais ils s'en apercevraient, et ils en écriraient une autre." },
        { t: "<code>GET /api/commandes/7/</code>", oui: true }
      ],
      indices: [
        "On veut <em>lire</em>.",
        "Une adresse au pluriel, c'est toute la liste. Avec un numéro, c'est un seul élément.",
        "Lire, c'est <code>GET</code>."
      ],
      reussite: "<code>{\"id\": 7, \"dragon\": \"Solfatare\", \"pas\": 90, \"vue\": false, \"source\": \"entendu à l'auberge\"}</code>. Vous lisez en même temps, tous les trois. « <em>Vue : false</em>, dit Esbroufe. Ils ne l'ont jamais vue. »",
      trouve: "REST : <code>GET</code> lit, <code>POST</code> crée, <code>PUT</code> remplace, <code>DELETE</code> supprime ; <code>/choses/</code> la liste, <code>/choses/7/</code> une seule."
    },
    {
      type: "toucher", code: true,
      recit: "Une machine des Souffleurs t'interroge à son tour : <code>GET /api/chambres/</code>. Refuser serait suspect. « Un <em>serializer</em>, propose Esbroufe. Il traduit tes objets en JSON. Et il ne traduit que ce que tu lui dis. »",
      demande: "Que faut-il lui laisser traduire, pour ne trahir personne ?",
      montre: ["class ChambreSerializer(serializers.ModelSerializer):", "    class Meta:", "        model = Chambre          # numero, libre, occupant", "        @"],
      choix: [
        { t: "fields = \"__all__\"", non: "Tout, c'est tout : <code>occupant</code> aussi. « Solfatare », en clair, avec le numéro de la porte." },
        { t: "fields = [\"numero\", \"libre\"]", oui: true },
        { t: "fields = [\"numero\", \"occupant\"]", non: "Autant leur envoyer un plan, avec une croix." }
      ],
      preuve: { lang: "django", sortie: "{'numero': 12, 'libre': False}", dans: ["# visite/models.py", "from django.db import models", "class Chambre(models.Model):", "    numero = models.IntegerField()", "    libre = models.BooleanField()", "    occupant = models.CharField(max_length=40)", "# visite/serializers.py", "from rest_framework import serializers", "from .models import Chambre", "@", "# console", "from visite.models import Chambre", "from visite.serializers import ChambreSerializer", "print(dict(ChambreSerializer(Chambre.objects.create(numero=12, libre=False, occupant=\"Solfatare\")).data))"] },
      indices: [
        "Le modèle a trois champs. L'un d'eux est un nom.",
        "<code>fields</code> est la liste de ce qui sort.",
        "On peut dire qu'une chambre est occupée, sans dire par qui."
      ],
      reussite: "« Chambre 12, occupée. » C'est vrai. C'est même la première fois que ce château dit la vérité à quelqu'un, et il l'a dite à un Souffleur.",
      trouve: "Un serializer traduit un modèle en JSON. <code>fields</code> choisit ce qui sort : jamais plus que nécessaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La machine revient. Elle veut maintenant la liste des tours, et vite. Pas le temps d'installer quoi que ce soit : une vue ordinaire suffira. <code>.values(…)</code> sort des dictionnaires. Et pour une <em>liste</em>, Django exige qu'on le rassure.",
      demande: "En une ligne : rapporte en JSON la liste des <code>Tour</code>, avec <code>nom</code> et <code>hauteur</code> seulement.",
      montre: ["# visite/views.py", "def api_tours(request):", "    @"],
      reponses: ["return JsonResponse(list(Tour.objects.values(\"nom\", \"hauteur\")), safe=False)", "return JsonResponse(list(Tour.objects.all().values(\"nom\", \"hauteur\")), safe=False)"],
      faux: [
        { t: "return JsonResponse(list(Tour.objects.values(\"nom\", \"hauteur\")))", non: "Une liste ! Django s'arrête : il n'attendait qu'un dictionnaire. Rassure-le : <code>safe</code>, à faux." },
        { t: "return JsonResponse(Tour.objects.values(\"nom\", \"hauteur\"), safe=False)", non: "Un QuerySet n'est pas encore une liste. Tantôt n'est même pas descendue. Enveloppe-le." },
        { t: "return JsonResponse(list(Tour.objects.values()), safe=False)", non: "Tous les champs partent, même <code>cachette</code>. Dis lesquels." },
        { t: "return render(request, list(Tour.objects.values(\"nom\", \"hauteur\")))", non: "Une machine ne sait que faire d'un template. Elle veut du JSON." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "[{\"nom\": \"nord\", \"hauteur\": 40}, {\"nom\": \"sud\", \"hauteur\": 38}]", dans: ["# visite/models.py", "from django.db import models", "class Tour(models.Model):", "    nom = models.CharField(max_length=20)", "    hauteur = models.IntegerField()", "    cachette = models.CharField(max_length=20)", "# visite/views.py", "from django.http import JsonResponse", "from django.shortcuts import render", "from .models import Tour", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"api/tours/\", views.api_tours)]", "# console", "from visite.models import Tour", "Tour.objects.create(nom=\"nord\", hauteur=40, cachette=\"sous le lit\"); Tour.objects.create(nom=\"sud\", hauteur=38, cachette=\"la soupière\")", "visiter(\"GET /api/tours/\")"] },
      indices: [
        "De l'intérieur vers l'extérieur : les données, la liste, la réponse.",
        "<code>.values(…)</code> reçoit les noms des champs voulus, entre guillemets.",
        "La réponse JSON prend deux choses : la liste, puis <code>safe=False</code>."
      ],
      reussite: "Deux tours, quarante et trente-huit mètres. La machine remercie, à sa façon : elle se tait. Et pas un mot sur les cachettes."
    }
  ],
  fin: "« Ils ne l'ont jamais vue, répète Tison. Tout ce qu'ils savent, ce sont ses lettres. Lues par moi. » Il se tait. « Et si, dans ses lettres, elle avait un peu… » Il ne finit pas sa phrase. Esbroufe non plus. Vous levez les yeux vers le plafond. <em>Toc, toc, toc.</em>",
  acquis: "Tu sais répondre à une machine : du JSON, les bons verbes, et seulement les champs que tu choisis.",
  suite: "Loquet entre sans frapper, ce qu'il n'a jamais fait de sa vie. « Des torches. » On en compte dix. Puis cinquante. Puis on ne compte plus. Esbroufe pâlit. « Sept jours, j'avais dit sept jours ! » Ils ont marché la nuit."
};
