/* Leçon 3 — « Un château avant ce soir », épisode 3 : la vue, request, return, GET et POST, redirect.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Le valet muet",
  decor: "bientot-fissure",
  decorFin: "bientot-valise",
  avant: "Loquet lit sa liste, et mène chaque adresse à une vue : un valet. Celui de la chambre douze ne dit pas un mot. Et le mur se fend.",
  debut: "« Ils arrivent tout neufs, souffle M. Ménage. On leur tend la demande, ils doivent rapporter une réponse. C'est leur seul métier. S'ils ne rapportent rien, le château s'inquiète. Et un château qui s'inquiète, monsieur, ça s'écroule. »",
  but: "Apprends aux valets à répondre, avant que le mur ne cède.",
  etapes: [
    {
      type: "toucher",
      recit: "Le valet te tend sa consigne, les larmes aux yeux. Il a tout fait comme c'est écrit. La fissure est à hauteur d'épaule.",
      demande: "Qu'est-ce qui ne va pas ?",
      montre: ["def chambre(request, numero):", "    HttpResponse(f\"Chambre {numero}, madame.\")"],
      choix: [
        { t: "Il ne sait pas quel numéro on a demandé", non: "Il le sait : le numéro attrapé dans l'adresse arrive en paramètre, juste après <code>request</code>." },
        { t: "Il prépare une réponse, et oublie de la rapporter", oui: true },
        { t: "Il lui faudrait une vraie page, pas une simple phrase", non: "Une phrase est une réponse. Courte, mais le château s'en contente." }
      ],
      preuve: { lang: "django", sortie: "", exception: "didn't return an HttpResponse object. It returned None instead", dans: ["# visite/views.py", "from django.http import HttpResponse", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"chambres/<int:numero>/\", views.chambre)]", "# console", "visiter(\"GET /chambres/12/\")"] },
      indices: [
        "La phrase est bonne. Elle existe. Mais où va-t-elle ?",
        "En Python, une fonction ne rend rien toute seule.",
        "Il manque un petit mot, en tête de la seconde ligne."
      ],
      reussite: "Tu lui souffles un mot, <code>return</code>. Il se redresse : « Chambre douze, madame ! » La fissure s'arrête net. L'ombre a eu l'air de sourire. Avec tous ces manteaux, c'est difficile à dire.",
      trouve: "Une vue doit <em>toujours</em> rapporter une réponse, avec <code>return</code>. Sinon, Django reçoit <code>None</code>, et se fâche."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le suivant tient l'escalier. Il a le vertige, il compte tout. « Je préfère prévenir les gens », dit-il. On lui demande <code>/etages/3/</code>, et Loquet a attrapé un entier.",
      demande: "Que répond-il ?",
      montre: ["def etage(request, numero):", "    if numero > 9:", "        return HttpResponse(\"Bientôt.\")", "    return HttpResponse(f\"Étage {numero}, {numero * 11} marches.\")"],
      reponses: ["Étage 3, 33 marches."],
      faux: [
        { t: "Bientôt.", non: "Ça, c'est pour les étages qui n'existent pas encore : au-dessus du neuvième." },
        { t: "Étage 3, 33333333333 marches.", non: "Ce serait vrai avec un texte, répété onze fois. Loquet a donné un entier : c'est une multiplication." },
        { t: "Étage {numero}, {numero * 11} marches.", non: "Le petit <code>f</code> devant les guillemets change tout : les accolades se remplissent." }
      ],
      preuve: { lang: "django", dans: ["# visite/views.py", "from django.http import HttpResponse", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"etages/<int:numero>/\", views.etage)]", "# console", "visiter(\"GET /etages/3/\")"] },
      indices: [
        "Trois n'est pas plus grand que neuf : on passe à la dernière ligne.",
        "Dans une phrase qui commence par <code>f</code>, on remplace ce qui est entre accolades.",
        "<code>numero</code> est un entier : trois fois onze."
      ],
      reussite: "Trente-trois. L'ombre monte. Ses pas font un drôle de bruit, sec et léger, <em>toc, toc, toc</em>, pas du tout le bruit de quelque chose d'énorme. Elle s'arrête au premier palier, essoufflée.",
      trouve: "Ce que la route attrape arrive en paramètre, après <code>request</code>. Et <code>&lt;int:…></code> donne un vrai entier."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans le couloir, un cordon de sonnette. Regarder le cordon, c'est un <code>GET</code>. Le tirer, c'est un <code>POST</code>. Elle le tire. Très fort : il lui reste dans la patte.",
      demande: "À quelle adresse se retrouve-t-elle ?",
      montre: ["# visite/urls.py", "    path(\"sonnette/\", views.sonnette, name=\"sonnette\"),", "    path(\"petit-salon-bleu/\", views.salon, name=\"salon\"),", "# visite/views.py", "def sonnette(request):", "    if request.method == \"POST\":", "        return redirect(\"salon\")", "    return HttpResponse(\"Tirez le cordon.\")"],
      reponses: ["/petit-salon-bleu/"],
      faux: [
        { t: "/salon/", non: "<code>salon</code>, c'est le <em>nom</em> de la route. Va voir quelle adresse porte ce nom." },
        { t: "/sonnette/", non: "Elle y resterait si elle avait seulement regardé. Elle a tiré : c'est un <code>POST</code>." },
        { t: "Tirez le cordon.", non: "Ça, c'est la réponse à qui regarde sans toucher. Et on te demande une adresse." }
      ],
      preuve: { lang: "django", dans: ["# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [", "# visite/views.py", "from django.http import HttpResponse", "from django.shortcuts import redirect", "def salon(request): return HttpResponse(\"Le petit salon bleu.\")", "@", "# visite/urls.py", "]", "# console", "from django.test import Client", "print(Client().post(\"/sonnette/\").url)"] },
      indices: [
        "Un <code>POST</code> : on entre dans le <code>if</code>.",
        "<code>redirect</code> envoie le visiteur ailleurs, et il reçoit le <em>nom</em> d'une route.",
        "Cherche ce nom dans la liste de Loquet. L'adresse est au début de la ligne."
      ],
      reussite: "Un petit salon, bleu, minuscule. Elle ne pourra jamais y entrer, penses-tu. Elle y entre. Il y a eu un froissement de tissu, et la porte s'est refermée. Bizarre.",
      trouve: "<code>request.method</code> dit <code>GET</code> (on regarde) ou <code>POST</code> (on envoie). <code>redirect(\"nom\")</code> envoie vers une route."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dernier valet n'a pas de consigne du tout. Il garde les tours. Il est minuit moins cinq, l'ombre veut savoir dans quelle tour elle se trouve, et la fissure recommence à craquer.",
      demande: "En deux lignes : la vue <code>tour</code>, qui reçoit <code>nom</code>, et répond « Tour nord » si l'on demande <code>nord</code>.",
      montre: ["# visite/urls.py", "path(\"tours/<slug:nom>/\", views.tour, name=\"tour\"),", "# visite/views.py", "@"],
      reponses: ["def tour(request, nom):\n    return HttpResponse(f\"Tour {nom}\")", "def tour(request, nom):\n    return HttpResponse(\"Tour \" + nom)"],
      faux: [
        { t: "def tour(nom):\n    return HttpResponse(f\"Tour {nom}\")", non: "La demande arrive toujours en premier, même quand on ne s'en sert pas." },
        { t: "def tour(request, nom):\n    HttpResponse(f\"Tour {nom}\")", non: "Encore un valet muet ! Il lui manque le mot que tu as soufflé tout à l'heure." },
        { t: "def tour(request, nom):\n    return HttpResponse(\"Tour {nom}\")", non: "Il annonce « Tour {nom} », accolades comprises. Il manque une petite lettre devant le guillemet." },
        { t: "def tour(request):\n    return HttpResponse(\"Tour nord\")", non: "Loquet lui tend un nom, et il n'a pas de main pour le prendre. Et la tour sud, alors ?" }
      ],
      preuve: { lang: "django", sortie: "Tour nord\nTour du-dragon", dans: ["# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [", "# visite/views.py", "from django.http import HttpResponse", "@", "# visite/urls.py", "]", "# console", "visiter(\"GET /tours/nord/\", \"GET /tours/du-dragon/\")"] },
      indices: [
        "Une fonction qui porte le nom que la route attend, avec deux paramètres.",
        "Le premier, c'est toujours la demande. Le second porte le nom du trou.",
        "La seconde ligne rapporte un <code>HttpResponse(…)</code>, avec un texte où <code>nom</code> se glisse."
      ],
      reussite: "« Tour nord ! » crie le valet, si fort que la poussière tombe. La fissure se referme, comme une paupière. Quelque part au-dessus, une voix creuse dit : « Merci, mon garçon. »"
    }
  ],
  fin: "Elle est arrivée dans sa chambre. Quatre murs nus, un plancher, une voix qui dit « Chambre 12 ». Pas un lit. Pas une chaise. « C'est… sobre », dit-elle. Elle pose sa valise. Tu t'attendais à une malle. C'est une valise de poupée.",
  acquis: "Tu sais écrire une vue : elle reçoit la demande, et rapporte toujours une réponse.",
  suite: "« Demain matin, annonce l'ombre, je verrai les portraits de famille. Il m'en a décrit quarante. » La porte se referme. Tu soulèves le couvercle de la soupière. « Quarante ? — J'étais inspiré », dit Tison."
};
