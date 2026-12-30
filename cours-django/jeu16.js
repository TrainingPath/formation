/* Leçon 16 — « Un château avant ce soir », épisode 16 : create_user, authenticate, login, login_required, request.user.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Qui-Va-Là",
  decor: "bientot-armures",
  decorFin: "bientot-garde",
  avant: "Dans ce château, n'importe qui entre n'importe où : personne ne demande de nom. Sous un drap, une vieille armure vient d'ouvrir les yeux.",
  debut: "« Qui va là ? » répète-t-elle. Elle ne sait dire que cela, et c'est aussi son nom. « Un nom, un mot de passe, explique M. Ménage. Elle est livrée avec le château, montée, graissée. N'essayez surtout pas d'en bricoler une vous-même, monsieur. Tous ceux qui ont essayé l'ont regretté. »",
  but: "Que plus personne n'entre sans dire qui il est.",
  etapes: [
    {
      type: "toucher",
      recit: "Chacun crée son compte. Solfatare tape le sien toute seule, une patte devant : cinq lettres. Tison meurt d'envie de savoir lesquelles. Il descend voir Tantôt, et demande à lire le registre.",
      demande: "Que trouve-t-il en face de son mot de passe ?",
      montre: ["User.objects.create_user(\"solfatare\", password=\"•••••\")", "print(User.objects.get(username=\"solfatare\").password)"],
      choix: [
        { t: "Les cinq lettres", non: "Si le registre les gardait, il suffirait de voler le registre. Django n'écrit jamais un mot de passe en clair." },
        { t: "Une longue empreinte, illisible", oui: true },
        { t: "Rien, la case est vide", non: "Il faut bien garder de quoi vérifier, la prochaine fois. Mais pas de quoi lire." }
      ],
      preuve: { lang: "django", sortie: "lisible : False, vérifiable : True", dans: ["# console", "from django.contrib.auth import authenticate", "from django.contrib.auth.models import User", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()) as vu:", "    @", "print(f\"lisible : {'•••••' in vu.getvalue()}, vérifiable : {authenticate(username='solfatare', password='•••••') is not None}\")"] },
      indices: [
        "<code>create_user</code> ne range pas le mot de passe tel qu'il est.",
        "Il le <em>hache</em> : on peut vérifier, on ne peut pas revenir en arrière.",
        "Même la tortue, même toi, même Django ne peut plus le relire."
      ],
      reussite: "« Du charabia, dit Tison, déçu. Quatre-vingts signes de charabia. — C'est très exactement ce qu'il faut », répond Tantôt. Elle referme le tiroir sur sa patte.",
      trouve: "<code>create_user</code> hache le mot de passe : on peut le vérifier, jamais le relire. On n'écrit pas ça soi-même."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux heures du matin. À la grille, une petite voix soufflée : « Solfatare, c'est moi. — Mot de passe ? — Euh… bougie. » Qui-Va-Là réfléchit. Elle connaît bien une Solfatare.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# le vrai mot de passe a cinq lettres, et ce n'est pas celui-là", "user = authenticate(username=\"solfatare\", password=\"bougie\")", "print(user)", "print(user is not None)"],
      reponses: ["None\nFalse"],
      faux: [
        { t: "solfatare\nTrue", non: "Le nom existe. Mais il faut que les <em>deux</em> soient bons." },
        { t: "False\nFalse", non: "<code>authenticate</code> ne répond pas par vrai ou faux : il rend l'utilisateur, ou personne. En Python, « personne », c'est <code>None</code>." },
        { t: "None\nTrue", non: "La seconde ligne demande : « est-ce que ce n'est pas None ? » Et c'est None." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.contrib.auth import authenticate", "from django.contrib.auth.models import User", "User.objects.create_user(\"solfatare\", password=\"•••••\")", "@"] },
      indices: [
        "<code>authenticate</code> vérifie le nom et le mot de passe ensemble.",
        "S'ils vont bien ensemble, il rend l'utilisateur. Sinon, il ne rend personne.",
        "Puis la seconde ligne demande si c'est <em>autre chose</em> que personne."
      ],
      reussite: "« Connais pas », dit Qui-Va-Là. Un juron, sur le gravier. Puis d'autres essais : « flamme », « dragon », « 1234 ». Elle répond <code>None</code>, douze fois, avec la même politesse.",
      trouve: "<code>authenticate(…)</code> rend l'utilisateur si nom et mot de passe vont ensemble, et <code>None</code> sinon."
    },
    {
      type: "toucher", code: true,
      recit: "Au matin, un drôle de problème. Loquet donne son nom, son mot de passe. « Passez. » Il fait trois pas, ouvre une porte. « Qui va là ? » Il redonne tout. Trois pas. « Qui va là ? » Il commence à pleurer.",
      demande: "Quelle ligne manque dans la vue, pour qu'on se souvienne de lui ?",
      montre: ["user = authenticate(username=request.POST[\"nom\"], password=request.POST[\"mot\"])", "if user is not None:", "    @", "    return redirect(\"hall\")"],
      choix: [
        { t: "login(request, user)", oui: true },
        { t: "request.user = user", non: "Vrai pendant une seconde, pour cette demande-là. À la suivante, tout est oublié." },
        { t: "authenticate(request, username=user.username)", non: "Tu vérifies encore. Vérifier n'est pas ouvrir : il faut lui donner un casier à son nom." }
      ],
      preuve: { lang: "django", sortie: "→ /hall/\nBonjour, loquet.", dans: ["# visite/views.py", "from django.contrib.auth import authenticate, login", "from django.http import HttpResponse", "from django.shortcuts import redirect, render", "def hall(request): return HttpResponse(f\"Bonjour, {request.user.username or 'inconnu'}.\")", "def entrer(request):", "    if request.method == \"POST\":", "        @", "    return render(request, \"visite/entrer.html\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"hall/\", views.hall, name=\"hall\"), path(\"entrer/\", views.entrer)]", "# visite/templates/visite/entrer.html", "{% csrf_token %}", "# console", "from django.contrib.auth.models import User", "User.objects.create_user(\"loquet\", password=\"clefs\")", "visiter(\"POST /entrer/ nom=loquet&mot=clefs\", \"GET /hall/\")"] },
      indices: [
        "Vérifier quelqu'un et <em>ouvrir sa session</em>, ce sont deux gestes.",
        "Le château oublie d'une porte à l'autre, sauf ce qui est dans la session.",
        "Le verbe anglais pour « se connecter »."
      ],
      reussite: "« Passez. » Trois pas, une porte. Silence. Encore une porte. Silence ! Loquet se retourne, et serre Qui-Va-Là dans ses bras. Ça fait un bruit de casseroles.",
      trouve: "<code>authenticate</code> vérifie, <code>login(request, user)</code> ouvre la session. Ensuite, <code>request.user</code> dit qui est là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à poser la garde devant la porte douze. Une seule ligne, au-dessus de la vue, et Qui-Va-Là s'y installe : les inconnus sont reconduits à l'entrée, poliment, avec l'adresse où ils voulaient aller.",
      demande: "La vue <code>chambre</code>, qui reçoit <code>numero</code>, réservée aux gens connectés : elle rapporte <code>visite/chambre.html</code>, avec <code>numero</code> sous le même nom.",
      montre: ["from django.contrib.auth.decorators import login_required", "from django.shortcuts import render", "", "@"],
      reponses: ["@login_required\ndef chambre(request, numero):\n    return render(request, \"visite/chambre.html\", {\"numero\": numero})"],
      faux: [
        { t: "def chambre(request, numero):\n    return render(request, \"visite/chambre.html\", {\"numero\": numero})", non: "La porte est là, mais personne devant. Un inconnu entre, et s'assoit sur le lit." },
        { t: "def chambre(request, numero):\n    @login_required\n    return render(request, \"visite/chambre.html\", {\"numero\": numero})", non: "Tu fais entrer la garde <em>dans</em> la chambre. Elle se tient au-dessus de la vue, dehors." },
        { t: "@login_required\ndef chambre(numero):\n    return render(request, \"visite/chambre.html\", {\"numero\": numero})", non: "La garde est parfaite. Mais il manque la demande, en premier paramètre." },
        { t: "@login\ndef chambre(request, numero):\n    return render(request, \"visite/chambre.html\", {\"numero\": numero})", non: "<code>login</code> ouvre une session. Ici, on <em>exige</em> que ce soit déjà fait : le mot est plus long." }
      ],
      preuve: { lang: "django", sortie: "→ /entrer/?next=/chambres/12/\nChambre 12", dans: ["# visite/views.py", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"chambres/<int:numero>/\", views.chambre)]", "# visite/templates/visite/chambre.html", "Chambre {{ numero }}", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "visiter(\"GET /chambres/12/\")", "c = Client(); c.force_login(User.objects.create_user(\"solfatare\"))", "print(c.get(\"/chambres/12/\").content.decode().strip())"] },
      indices: [
        "Trois lignes : la garde, la vue, la réponse.",
        "La garde commence par une arobase, et porte le nom importé au-dessus.",
        "Ensuite, une vue tout à fait ordinaire : la demande, le numéro, et <code>render</code>."
      ],
      reussite: "Qui-Va-Là se poste devant la chambre douze, et abaisse sa visière. « Qui va là ? » demande-t-elle au couloir vide. Le couloir ne répond pas. Elle a l'air satisfaite."
    }
  ],
  fin: "Tout le monde a un nom. Même Tison, qui a dû s'inscrire comme les autres : « Tison. — Connais pas. — Mais c'est <em>mon</em> château ! — Connais pas. » Le soir, Solfatare s'arrête devant l'armure, tape ses cinq lettres, et entre se coucher.",
  acquis: "Tu sais créer un compte, vérifier quelqu'un, ouvrir sa session, et garder une porte.",
  suite: "Trois heures du matin. « Qui va là ? — Esbroufe. » Le nom est juste, le mot de passe aussi. « Passez. » Il descend le couloir. Il passe devant sa chambre, la treize. Il pose la patte sur la poignée d'en face. La douze. Elle s'ouvre."
};
