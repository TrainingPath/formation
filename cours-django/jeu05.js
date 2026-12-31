/* Leçon 5 — « Un château avant ce soir », épisode 5 : le contexte, {% url %}, le calcul dans la vue.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Ce qu'on met sur le plateau",
  decor: "bientot-salon",
  decorFin: "bientot-blanc",
  avant: "Solfatare a vu quarante ancêtres, tous turquoise. Ce soir, elle veut une présentation écrite de la maison. Et quelqu'un, qui signe E, sait que le château est faux.",
  debut: "M. Ménage a préparé une page splendide, pleine de trous. « La vue pose les choses sur un plateau, le <em>contexte</em>. Le template sert ce qu'il y trouve. Ce qui n'est pas sur le plateau, personne ne le voit. » Il hésite. « Cela peut d'ailleurs être pratique, monsieur. »",
  but: "Présente le château, sans tout avouer.",
  etapes: [
    {
      type: "toucher",
      recit: "Premier essai, sur le mur du salon. La page annonce : « Bientôt :  pièces. » Un blanc, pile à l'endroit du nombre. Personne ne s'est plaint, aucune erreur. Juste un blanc.",
      demande: "D'où vient ce blanc ?",
      montre: ["# visite/views.py", "def maison(request):", "    nom = \"Bientôt\"", "    pieces = 100", "    return render(request, \"visite/maison.html\", {\"nom\": nom})", "# visite/templates/visite/maison.html", "<p>{{ nom }} : {{ pieces }} pièces.</p>"],
      choix: [
        { t: "Un nombre ne s'affiche pas dans un template", non: "Tout s'affiche : un texte, un nombre, une liste. Encore faut-il qu'il arrive." },
        { t: "<code>pieces</code> n'est pas sur le plateau", oui: true },
        { t: "Il fallait écrire <code>pieces</code> avant <code>nom</code>", non: "L'ordre n'y change rien. Suis plutôt <code>pieces</code>, ligne après ligne, depuis la vue." }
      ],
      preuve: { lang: "django", sortie: "<p>Bientôt :  pièces.</p>", dans: ["# visite/views.py", "from django.shortcuts import render", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"maison/\", views.maison)]", "@", "# console", "visiter(\"GET /maison/\")"] },
      indices: [
        "La vue connaît bien le nombre. Mais le template n'est pas dans sa tête.",
        "Regarde ce qui voyage de l'un à l'autre : le dictionnaire, tout à la fin.",
        "Il ne contient qu'une seule clé."
      ],
      reussite: "Tu l'ajoutes, et le « 100 » apparaît. Tison, sous le coussin d'un fauteuil : « Donc, si on oublie de dire quelque chose, ça fait un blanc. — Voilà. — C'est bon à savoir », dit le coussin.",
      trouve: "Le contexte est le seul pont : chaque clé devient une variable du template. Une clé oubliée laisse un blanc."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Où mène chaque porte. » M. Ménage avait recopié l'adresse de la chambre à la main. Cette nuit, Loquet a tout renuméroté : le lien ouvre sur la falaise. Alors, on écrit le nom de la route.",
      demande: "Quelle adresse Django met-il dans ce lien ?",
      montre: ["# bientot/urls.py", "    path(\"visite/\", include(\"visite.urls\")),", "# visite/urls.py", "    path(\"aile-est/<int:numero>/\", views.chambre, name=\"chambre\"),", "# visite/templates/visite/maison.html", "<a href=\"{% url 'chambre' 12 %}\">Votre chambre</a>"],
      reponses: ["/visite/aile-est/12/"],
      faux: [
        { t: "/chambre/12/", non: "<code>chambre</code>, c'est le nom de la route, pas son adresse. Va lire la ligne qui porte ce nom." },
        { t: "/aile-est/12/", non: "Il manque le début : avant d'arriver à cette liste, on passe par la grille." },
        { t: "/visite/aile-est/numero/", non: "Le trou se remplit avec ce qui suit le nom, dans la balise." }
      ],
      preuve: { lang: "django", dans: ["# bientot/urls.py", "from django.urls import include, path", "urlpatterns = [", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [", "# visite/views.py", "from django.shortcuts import render", "def chambre(request, numero): pass", "def maison(request): return render(request, \"visite/maison.html\")", "@", "# bientot/urls.py", "]", "# visite/urls.py", "    path(\"maison/\", views.maison),", "]", "# console", "import re", "from django.test import Client", "print(re.search('href=\"(.*?)\"', Client().get(\"/visite/maison/\").content.decode())[1])"] },
      indices: [
        "Cherche la route qui s'appelle <code>chambre</code>.",
        "Son motif a un trou : il reçoit le douze.",
        "Devant, il y a encore le morceau reconnu à la grille."
      ],
      reussite: "Le lien mène à la bonne porte. Loquet pourra renuméroter tant qu'il voudra. « Je le ferai », dit-il, une lueur dans l'œil.",
      trouve: "<code>{% url 'nom' 12 %}</code> fabrique l'adresse d'après le nom de la route. On n'écrit jamais une adresse à la main."
    },
    {
      type: "toucher", code: true,
      recit: "« Combien de valets debout ? » Plusieurs sont encore en plâtre, à moitié finis, une main en l'air. Un template affiche, il ne calcule pas. C'est donc à la vue de compter.",
      demande: "Quelle ligne met le bon nombre sur le plateau ?",
      montre: ["def maison(request):", "    valets = [", "        {\"nom\": \"Aimé\", \"debout\": True},", "        {\"nom\": \"Basile\", \"debout\": False},", "        {\"nom\": \"Clovis\", \"debout\": True},", "    ]", "    return render(request, \"visite/maison.html\", {", "        @", "    })"],
      choix: [
        { t: "\"debout\": len(valets),", non: "Tout le monde est compté, plâtre compris." },
        { t: "\"debout\": len([v for v in valets if v[\"debout\"]]),", oui: true },
        { t: "\"debout\": [v for v in valets if v[\"debout\"]],", non: "La page affiche la liste entière, accolades comprises. On en veut le nombre." }
      ],
      preuve: { lang: "django", sortie: "<p>Valets debout : 2</p>", dans: ["# visite/views.py", "from django.shortcuts import render", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"maison/\", views.maison)]", "# visite/templates/visite/maison.html", "<p>Valets debout : {{ debout }}</p>", "# console", "visiter(\"GET /maison/\")"] },
      indices: [
        "Deux gestes : garder ceux qui sont debout, puis compter.",
        "Une compréhension de liste sait trier.",
        "Et <code>len</code> sait compter ce qu'elle a gardé."
      ],
      reussite: "Deux debout. Basile, la main en l'air, a l'air vexé. On met « douze » sur la façade, et « deux » pour nous.",
      trouve: "Le template affiche, la vue calcule : on compte et on trie avant de poser le résultat sur le plateau."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On sonne le souper. Reste la dernière ligne, celle qui réunit la demande, le template et le plateau. Attention : il y a, dans cette vue, quelque chose que Solfatare ne doit pas lire.",
      demande: "Rapporte <code>visite/maison.html</code>, avec <code>pieces</code> et <code>valets</code>, sous les mêmes noms. Rien d'autre.",
      montre: ["def maison(request):", "    pieces = 100", "    valets = 12", "    secret = \"il n'y a qu'une seule chambre\"", "    @"],
      reponses: ["return render(request, \"visite/maison.html\", {\"pieces\": pieces, \"valets\": valets})", "return render(request, \"visite/maison.html\", {\"valets\": valets, \"pieces\": pieces})"],
      faux: [
        { t: "return render(request, \"visite/maison.html\", {\"pieces\": pieces, \"valets\": valets, \"secret\": secret})", non: "Malheur ! C'était écrit sur le mur, en toutes lettres. Reprends ce plateau, vite." },
        { t: "return render(request, \"visite/maison.html\", {pieces, valets})", non: "Sur un plateau, chaque plat a une étiquette : le nom entre guillemets, deux-points, puis la valeur." },
        { t: "return render(\"visite/maison.html\", {\"pieces\": pieces, \"valets\": valets})", non: "Il manque quelqu'un au début : la demande, toujours elle." },
        { t: "render(request, \"visite/maison.html\", {\"pieces\": pieces, \"valets\": valets})", non: "Un valet muet, encore. Il lui manque le petit mot du début." }
      ],
      preuve: { lang: "django", page: true, sortie: "<h1>Bientôt</h1>\n<p>Pièces : 100</p>\n<p>Valets : 12</p>\n<p>Votre petit-fils : </p>", dans: ["# visite/views.py", "from django.shortcuts import render", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"maison/\", views.maison)]", "# visite/templates/visite/maison.html", "<h1>Bientôt</h1>", "<p>Pièces : {{ pieces }}</p>", "<p>Valets : {{ valets }}</p>", "{% if secret %}<p>{{ secret }}</p>{% endif %}", "<p>Votre petit-fils : {{ tison }}</p>", "# console", "visiter(\"GET /maison/\")"] },
      indices: [
        "La fonction qui remplit un template, avec le petit mot du début.",
        "Trois arguments : la demande, le chemin du template, le dictionnaire.",
        "Dans le dictionnaire, deux étiquettes entre guillemets, chacune avec sa valeur."
      ],
      reussite: "La page s'illumine au-dessus de la cheminée. Cent pièces, douze valets, en lettres dorées. Et pas un mot du reste."
    }
  ],
  fin: "Elle lit tout, jusqu'en bas. « Cent pièces. Douze valets. » Elle hoche la tête, et le lustre tinte. « Et mon petit-fils ? À sa ligne, il y a un blanc. » Vous regardez le blanc, tous les deux, longtemps. « Je vois », dit-elle. Et elle tapote le coussin du fauteuil.",
  acquis: "Tu sais choisir ce que la vue montre, fabriquer un lien d'après son nom, et compter au bon endroit.",
  suite: "« Je voudrais lui écrire un mot. Vous avez bien une boîte aux lettres ? » Évidemment, dis-tu, il y a une boîte aux lettres. En cuisine, au même moment, un billet tombe sur la table. Signé Solfatare. « Jetez la soupière par la fenêtre. »"
};
