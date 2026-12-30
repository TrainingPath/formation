/* Leçon 10 — « Pas l'ombre d'un dragon », épisode 10 : jamais un mot de passe en GET, login_required et ?next=, logout, authenticate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Des ciseaux, la nuit",
  decor: "cagnard-serrure",
  decorFin: "cagnard-couture",
  avant: "Cette nuit, quelqu'un est entré dans la réserve, sans forcer la serrure. On entendait des ciseaux.",
  debut: "Au matin, les ombres sont toutes là. Et elles sont <em>mieux</em>. M. Frêne avait un trou au coude : il ne l'a plus. « Un voleur qui répare ? » dit Tison. Le capitaine Arrosoir examine la serrure, longuement, le nez dessus. « Pas une trace. Quelqu'un a la clé. Ou quelqu'un a le mot de passe. »",
  but: "Demander à chacun qui il est, et s'en souvenir d'une page à l'autre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu ouvres le journal du serveur. À la première ligne, on lit : <code>/entrer/?nom=persienne&amp;mot=resine</code>. En toutes lettres. Tout le monde pouvait donc le lire. Même Tison, qui jure que non.",
      demande: "Touche la ligne du formulaire qui crie le mot de passe dans la rue.",
      montre: ["<form method=\"get\" action=\"/entrer/\">", "  {% csrf_token %}", "  <input name=\"nom\">", "  <input name=\"mot\" type=\"password\">", "  <button>Entrer</button>", "</form>"],
      choix: [
        { t: "<form method=\"get\" action=\"/entrer/\">", oui: true },
        { t: "  {% csrf_token %}", non: "Lui, il protège. Il prouve que le formulaire vient bien de chez nous." },
        { t: "  <input name=\"mot\" type=\"password\">", non: "Elle met des petits ronds à l'écran. C'est après que les choses se gâtent." },
        { t: "  <button>Entrer</button>", non: "Il ne fait qu'obéir. La façon d'envoyer est écrite plus haut." }
      ],
      preuve: { lang: "django-html", corrige: "<form method=\"post\" action=\"/entrer/\">", dans: ["# boutique/views.py", "from django.http import HttpResponse", "from django.shortcuts import render", "def entrer(request): return HttpResponse(\"dans la rue : \" + (request.GET.urlencode() or \"rien\")) if request.method == \"POST\" or request.GET else render(request, \"entrer.html\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"entrer/\", views.entrer)]", "# templates/entrer.html", "@", "# console", "import re", "from django.test import Client", "c = Client()", "page = c.get(\"/entrer/\").content.decode()", "comment = re.search(r'method=\"(\\w+)\"', page)[1]", "print(getattr(c, comment)(\"/entrer/\", {\"nom\": \"persienne\", \"mot\": \"resine\"}).content.decode())"], sortie: "dans la rue : rien" },
      indices: [
        "Tout ce qui est dans une adresse se voit : dans l'historique, dans le journal, par-dessus l'épaule.",
        "Il y a deux façons d'envoyer un formulaire. L'une met tout dans l'adresse.",
        "Cherche le mot <code>method</code>."
      ],
      reussite: "En <code>post</code>, le mot de passe voyage à l'intérieur de la lettre, et plus sur l'enveloppe. Mme Persienne en choisit un autre. Elle ne dit pas lequel. On progresse.",
      trouve: "Un mot de passe part en <code>POST</code>, jamais en <code>GET</code> : une adresse, tout le monde la lit."
    },
    {
      type: "toucher",
      recit: "Désormais, on n'entre plus dans la réserve sans dire son nom. Tu poses un videur au-dessus de la vue. Tison essaie tout de suite, sans se connecter : il demande <code>/reserve/</code>.",
      demande: "Où se retrouve-t-il ?",
      montre: ["# settings.py : LOGIN_URL = \"entrer\"", "", "@login_required", "def reserve(request):", "    return render(request, \"reserve.html\")"],
      choix: [
        { t: "/reserve/", non: "Il y est justement refusé. Le videur l'a vu avant la vue." },
        { t: "/entrer/", non: "Presque. Mais Django est attentionné : il note aussi où l'on voulait aller." },
        { t: "/entrer/?next=/reserve/", oui: true },
        { t: "/", non: "On ne le jette pas dehors. On lui demande seulement qui il est." }
      ],
      preuve: { lang: "django", dans: ["# boutique/views.py", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse", "from django.shortcuts import render", "def entrer(request): return HttpResponse(\"Qui êtes-vous ?\")", "@", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"entrer/\", views.entrer, name=\"entrer\"), path(\"reserve/\", views.reserve)]", "# boutique/settings.py", "LOGIN_URL = \"entrer\"", "# console", "from django.test import Client", "print(Client().get(\"/reserve/\").url)"] },
      indices: [
        "Le videur ne ferme pas la porte. Il envoie ailleurs.",
        "Où ? Le réglage <code>LOGIN_URL</code> le dit.",
        "Et pour qu'on puisse revenir ensuite, il ajoute quelque chose après un point d'interrogation."
      ],
      reussite: "« Il sait où je voulais aller, dit Tison. C'est vexant. — C'est pour t'y ramener ensuite. — Ah. C'est gentil, alors. »",
      trouve: "<code>@login_required</code> renvoie vers la connexion, avec <code>?next=</code> pour se rappeler où l'on allait."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison se connecte, voit que la réserve est pleine de draps et que c'est ennuyeux, et ressort. La session se souvenait de lui, d'une page à l'autre. Elle vient de se vider.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["login(request, tison)", "print(request.user.username)", "", "logout(request)", "print(request.user.is_authenticated)"],
      reponses: ["tison\nFalse"],
      faux: [
        { t: "tison\nTrue", non: "Il vient de sortir. La session ne connaît plus personne." },
        { t: "tison\nNone", non: "Il y a toujours quelqu'un dans <code>request.user</code> : un inconnu, à qui l'on peut poser la question." },
        { t: "True\nFalse", non: "La première ligne ne demande pas <em>s'il</em> est connecté. Elle demande son nom." }
      ],
      preuve: { lang: "django", dans: ["# boutique/views.py", "from django.contrib.auth import login, logout", "from django.contrib.auth.models import User", "from django.http import HttpResponse", "def essai(request):", "    tison = User.objects.create_user(\"tison\", password=\"moi\")", "    @", "    return HttpResponse(\"\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"essai/\", views.essai)]", "# console", "from django.test import Client", "Client().get(\"/essai/\")"] },
      indices: [
        "<code>login</code> range l'utilisateur dans la session, et dans <code>request.user</code>.",
        "<code>logout</code> vide la session.",
        "Après, <code>request.user</code> est un inconnu. Est-il connecté ? Réponds comme Python."
      ],
      reussite: "« Et ils ne me reconnaissent plus ? Déjà ? » Il se connecte encore une fois, juste pour vérifier. On ne l'a pas oublié. Il est rassuré.",
      trouve: "<code>login</code> ouvre la session, <code>logout</code> la vide. Entre les deux, <code>request.user</code> sait qui est là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la porte. On donne un nom, un mot ; Django compare l'empreinte. S'il ne trouve personne, on recommence, et l'on ne dit pas ce qui clochait : cela rendrait service aux mauvaises gens.",
      demande: "En trois lignes : range dans user ce que répond authenticate, pour nom et mot. Si c'est None, renvoie vers entrer.",
      montre: ["def verifier(request, nom, mot):", "    @", "    login(request, user)", "    return redirect(\"reserve\")"],
      reponses: ["user = authenticate(request, username=nom, password=mot)\nif user is None:\n    return redirect(\"entrer\")", "user = authenticate(request, username=nom, password=mot)\nif not user:\n    return redirect(\"entrer\")", "user = authenticate(username=nom, password=mot)\nif user is None:\n    return redirect(\"entrer\")", "user = authenticate(request, username=nom, password=mot)\nif user == None:\n    return redirect(\"entrer\")"],
      faux: [
        { t: "user = authenticate(request, username=nom, password=mot)", non: "Et si ce n'est personne ? On ouvrirait une session à <code>None</code>. Django le prend très mal." },
        { t: "user = User.objects.get(username=nom, password=mot)\nif user is None:\n    return redirect(\"entrer\")", non: "Dans la base, il y a une empreinte, pas le mot. Il ne trouvera jamais personne, et <code>get</code> le dira en criant." },
        { t: "user = authenticate(request, username=nom, password=mot)\nif user is not None:\n    return redirect(\"entrer\")", non: "Ceux qui ont le bon mot de passe restent dehors. Les autres font tomber la porte." }
      ],
      preuve: { lang: "django", dans: ["# boutique/views.py", "from django.contrib.auth import authenticate, login", "from django.contrib.auth.models import User", "from django.http import HttpResponse", "from django.shortcuts import redirect", "@", "def reserve(request): return HttpResponse(\"la réserve, pour \" + request.user.username)", "def entrer(request): return verifier(request, request.POST[\"nom\"], request.POST[\"mot\"]) if request.method == \"POST\" else HttpResponse(\"Qui êtes-vous ?\")", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"entrer/\", views.entrer, name=\"entrer\"), path(\"reserve/\", views.reserve, name=\"reserve\")]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "User.objects.create_user(\"prune\", password=\"couve\")", "for mot in (\"melon\", \"couve\"):", "    r = Client().post(\"/entrer/\", {\"nom\": \"prune\", \"mot\": mot}, follow=True)", "    print(mot, \":\", r.content.decode())"], sortie: "melon : Qui êtes-vous ?\ncouve : la réserve, pour prune" },
      indices: [
        "Une ligne pour demander, deux pour le cas où il n'y a personne.",
        "<code>authenticate</code> veut la demande, puis <code>username=</code> et <code>password=</code>.",
        "Il rend l'utilisateur, ou <code>None</code>. On teste, puis on renvoie avec <code>redirect</code>."
      ],
      reussite: "La porte est neuve. Le soir, Tison et toi, vous vous cachez derrière M. Peuplier, qui est très mince. On attend. À minuit, quelqu'un tape un mot de passe. Le bon."
    }
  ],
  fin: "C'est elle. Assise par terre, une petite lampe, des ciseaux. Elle tient son ombre à elle, ou ce qu'il en reste : un mouchoir. Elle y taille une pièce, et la coud au coude de M. Bouleau. « Ils s'usent, dit Mme Persienne. Et ils ne livrent plus. »",
  acquis: "Tu sais vérifier qui est là, t'en souvenir, et garder la porte.",
  suite: "« Depuis quand ? — Trente ans. » Toutes les ombres de la boutique ont un petit morceau d'elle. Elle ouvre une lame, une seule, et l'on voit ses yeux. « N'en parlez pas. » À ce moment, on frappe au volet. C'est M. Cadran, qui ne bouge jamais. Il dit : « Je suis en retard. »"
};
