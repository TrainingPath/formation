/* Leçon 13 — « Un château avant ce soir », épisode 13 : la session, les messages flash.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Dix-neuf fois à la fenêtre",
  decor: "bientot-fenetre",
  decorFin: "bientot-rideau",
  avant: "M. Bonnehaleine, un Souffleur, a été refusé à la grille. Il reviendra, avec trois cents amis. Et Solfatare ne dort plus.",
  debut: "« Le château ne reconnaît personne, dit M. Ménage. À chaque porte, il oublie. Sauf si l'on glisse au visiteur un petit carton, avec un numéro. Nous, derrière, nous gardons un casier à ce numéro. » Au-dessus de vous, <em>toc, toc, toc</em>.",
  but: "Comprends ce que Solfatare guette, sans l'inquiéter.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Devant la fenêtre est, tu poses un valet qui compte. Chaque visiteur a son casier, la <em>session</em>. Solfatare y va trois fois. Puis Esbroufe, une fois, en sifflotant.",
      demande: "Que lit Esbroufe ?",
      montre: ["def fenetre(request):", "    fois = request.session.get(\"fois\", 0) + 1", "    request.session[\"fois\"] = fois", "    return HttpResponse(f\"Fenêtre est. Visite numéro {fois}.\")"],
      reponses: ["Fenêtre est. Visite numéro 1."],
      faux: [
        { t: "Fenêtre est. Visite numéro 4.", non: "Les trois premières sont dans le casier de Solfatare. Lui a le sien, tout neuf." },
        { t: "Fenêtre est. Visite numéro 0.", non: "Zéro, c'est la valeur de départ. La ligne ajoute un aussitôt." },
        { t: "Fenêtre est. Visite numéro 3.", non: "Ça, c'est le compte de Solfatare. Chacun son casier." }
      ],
      preuve: { lang: "django", dans: ["# visite/views.py", "from django.http import HttpResponse", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"fenetre/\", views.fenetre)]", "# console", "from django.test import Client", "madame, cousin = Client(), Client()", "for i in range(3): madame.get(\"/fenetre/\")", "print(cousin.get(\"/fenetre/\").content.decode())"] },
      indices: [
        "Une session appartient à <em>un</em> visiteur.",
        "Pour Esbroufe, la clé <code>fois</code> n'existe pas encore.",
        "Zéro par défaut, plus un."
      ],
      reussite: "Il est reparti, sans se retourner. Le compteur de Solfatare, lui, tourne toute la nuit. À l'aube, il marque dix-neuf. Dix-neuf fois à la même fenêtre. Celle qui donne sur la route.",
      trouve: "<code>request.session</code> est un dictionnaire, un par visiteur, gardé d'une page à l'autre."
    },
    {
      type: "toucher",
      recit: "Elle a laissé tomber un gant. Il est minuscule. Tu veux lui rendre, sans avoir l'air d'avoir remarqué. Un message flash : il attend la page suivante, il s'affiche. Puis elle recharge la page.",
      demande: "Que devient le message, au second affichage ?",
      montre: ["# visite/views.py", "def gant(request):", "    messages.success(request, \"Madame a laissé tomber ceci.\")", "    return redirect(\"chambre\")", "# visite/templates/visite/chambre.html", "<h1>Chambre 12</h1>", "{% for message in messages %}<p>{{ message }}</p>{% endfor %}"],
      choix: [
        { t: "Il est toujours là", non: "Il resterait collé sur tous les murs jusqu'à la fin des temps. On l'appelle <em>flash</em> pour une raison." },
        { t: "Il a disparu", oui: true },
        { t: "Il y en a deux", non: "On n'est passé qu'une fois par <code>gant</code>. Recharger la chambre n'en fabrique pas un autre." }
      ],
      preuve: { lang: "django", sortie: "→ /chambre/\nChambre 12 Madame a laissé tomber ceci.\nChambre 12", dans: ["# visite/views.py", "from django.contrib import messages", "from django.shortcuts import redirect, render", "def chambre(request): return render(request, \"visite/chambre.html\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"gant/\", views.gant), path(\"chambre/\", views.chambre, name=\"chambre\")]", "@", "# console", "lire(\"GET /gant/\", \"GET /chambre/\", \"ACTUALISER\")"] },
      indices: [
        "Le message survit à la redirection. Mais pas à grand-chose d'autre.",
        "Il est rangé dans le casier du visiteur, et sorti quand on l'affiche.",
        "Une seule fois."
      ],
      reussite: "Elle lit, elle rougit sous sa voilette, elle ramasse. Un gant de poupée. « Il a rétréci au lavage », dit-elle. La page suivante n'en parle plus. Toi non plus.",
      trouve: "<code>messages.success(request, …)</code>, puis <code>redirect</code> : le message s'affiche à la page d'après, une seule fois."
    },
    {
      type: "toucher", code: true,
      recit: "Dans son casier, Loquet avait noté, trop zélé : <code>fois</code>, 19 ; <code>chambre</code>, 12 ; <code>guette</code>, « la route du nord ». Si elle tombe dessus, elle saura qu'on l'observe.",
      demande: "Efface cette note-là, et rien d'autre.",
      montre: ["def ranger(request):", "    @", "    return HttpResponse(\", \".join(sorted(request.session.keys())))"],
      choix: [
        { t: "request.session.flush()", non: "Tout le casier, vidé par terre. Le château ne sait même plus quelle est sa chambre." },
        { t: "request.session.get(\"guette\", \"\")", non: "Tu relis la note. Elle est toujours là." },
        { t: "del request.session[\"guette\"]", oui: true }
      ],
      preuve: { lang: "django", sortie: "chambre, fois", dans: ["# visite/views.py", "from django.http import HttpResponse", "def noter(request):", "    request.session.update({\"fois\": 19, \"chambre\": 12, \"guette\": \"la route du nord\"})", "    return HttpResponse(\"\")", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"noter/\", views.noter), path(\"ranger/\", views.ranger)]", "# console", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()): visiter(\"GET /noter/\")", "visiter(\"GET /ranger/\")"] },
      indices: [
        "La session s'utilise comme un dictionnaire.",
        "En Python, on retire une clé avec un petit mot de trois lettres.",
        "L'autre, celui qui vide tout, sert quand quelqu'un s'en va pour de bon."
      ],
      reussite: "La note s'efface. Trop tard : Solfatare est derrière toi. Avec sa taille, tu aurais dû l'entendre. « La route du nord, dit-elle tout bas. Oui. C'est par là qu'ils viendront. »",
      trouve: "<code>del request.session[\"clé\"]</code> retire une seule clé. <code>flush()</code> vide tout, à la déconnexion."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Je peux avoir des volets ? » demande la voix, un peu moins creuse que d'habitude. Tu les fermes toi-même, un par un. Et tu voudrais qu'elle le lise, noir sur blanc, en rentrant dans sa chambre.",
      demande: "En deux lignes : prépare un message de succès <code>\"Volets fermés.\"</code>, puis renvoie vers la route <code>chambre</code>.",
      montre: ["def fermer(request):", "    @"],
      reponses: ["messages.success(request, \"Volets fermés.\")\nreturn redirect(\"chambre\")"],
      faux: [
        { t: "messages.success(\"Volets fermés.\")\nreturn redirect(\"chambre\")", non: "Un message pour qui ? Il faut la demande : c'est elle qui sait quel visiteur attend." },
        { t: "return redirect(\"chambre\")\nmessages.success(request, \"Volets fermés.\")", non: "Après un <code>return</code>, la suite n'est jamais lue. Elle rentre, et rien n'est écrit." },
        { t: "return HttpResponse(\"Volets fermés.\")", non: "Elle le lit, debout dans le couloir, sur une page blanche. On voulait qu'elle soit chez elle." },
        { t: "request.messages(\"Volets fermés.\")\nreturn redirect(\"chambre\")", non: "Les messages ne se rangent pas dans la demande. C'est un outil à part : <code>messages</code>." }
      ],
      preuve: { lang: "django", sortie: "→ /chambre/\nChambre 12 Volets fermés. (success)", dans: ["# visite/views.py", "from django.contrib import messages", "from django.http import HttpResponse", "from django.shortcuts import redirect, render", "def chambre(request): return render(request, \"visite/chambre.html\")", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"fermer/\", views.fermer), path(\"chambre/\", views.chambre, name=\"chambre\")]", "# visite/templates/visite/chambre.html", "<h1>Chambre 12</h1>{% for m in messages %}<p>{{ m }} ({{ m.tags }})</p>{% endfor %}", "# console", "lire(\"GET /fermer/\", \"GET /chambre/\")"] },
      indices: [
        "Le message d'abord, le voyage ensuite.",
        "L'outil <code>messages</code> a un verbe par humeur : ici, celui du succès.",
        "Il reçoit deux choses : la demande, puis le texte."
      ],
      reussite: "« Volets fermés. » Elle lit la phrase deux fois. Elle pose sa patte dessus, sur le mur, un petit moment."
    }
  ],
  fin: "« Ils me cherchent depuis l'automne, dit-elle. \"La plus grande dragonne du Nord.\" Vous n'imaginez pas ce que vaut une flamme pareille. » Le chapeau tremble. « Il ne faut pas que mon petit le sache. » Derrière le rideau, quelque chose a cessé de respirer.",
  acquis: "Tu sais te souvenir d'un visiteur d'une page à l'autre, et lui dire quelque chose une seule fois.",
  suite: "Tison sort du rideau quand elle est partie. Il est blanc. « C'est moi. Ses lettres, je les lisais à voix haute, à l'auberge. À tout le monde. J'étais fier. » Il cherche où mettre ses pattes. Il s'appuie sur un bouton rouge. <code>DEBUG</code>."
};
