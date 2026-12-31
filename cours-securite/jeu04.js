/* Leçon 4 — « Dragon méchant », épisode 4 : le cookie qui part tout seul, une image qui donne un ordre, SameSite, un formulaire en POST et son jeton.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Le bouton rouge et la gazette",
  decor: "frousse-bouton",
  decorFin: "frousse-gazette",
  avant: "Un admirateur en gants blancs a fait lever le rideau de la tour. On ne sait toujours pas qui a pris le feuillet.",
  debut: "Samedi. Sur le bureau de la régente, il y a un bouton rouge : LÂCHER LE DRAGON. Il ouvre les grandes portes. On n'y touche jamais : on verrait que la tour est vide. Ce matin, elle lisait la gazette en beurrant son pain. Les portes ont commencé à s'ouvrir. Elle n'avait touché à rien.",
  but: "Savoir si un ordre vient vraiment de chez nous.",
  projet: ["# config/settings.py", "SESSION_COOKIE_SAMESITE = \"None\"", "SESSION_COOKIE_SECURE = True", "CSRF_COOKIE_SECURE = True"],
  etapes: [
    {
      type: "toucher",
      recit: "On a refermé les portes à quatre. La régente jure qu'elle ne tenait que le beurre. Depuis ce matin, pourtant, son navigateur garde un cookie. Il le montre à la tour, et la tour répond : « C'est elle. »",
      demande: "Qui a donné l'ordre ?",
      choix: [
        { t: "Un voleur : il a pris son cookie", non: "Le cookie n'a pas bougé de chez elle. C'est bien ça, l'ennui." },
        { t: "Son propre navigateur : la page de la gazette le lui a fait faire, et il a montré le cookie", oui: true },
        { t: "Elle : elle a cliqué sans le savoir", non: "On ne clique pas avec un couteau à beurre." },
        { t: "La tour : elle s'ouvre toute seule quand il fait beau", non: "Il pleut." }
      ],
      indices: [
        "Personne n'a rien volé, et personne n'a cliqué.",
        "Qui envoie le cookie, à chaque demande ? Et lui demande-t-on son avis ?",
        "La gazette était ouverte, à côté du pain."
      ],
      reussite: "Le navigateur est serviable. Une page lui dit d'aller quelque part, il y va, et il présente ses papiers tout seul. Même si la page vient d'ailleurs.",
      trouve: "CSRF : une autre page fait agir ton navigateur, et ton cookie part avec."
    },
    {
      type: "toucher", code: true,
      recit: "On ouvre la gazette, avec des pincettes. C'est une page toute simple, sur un autre site. Il y a la météo, une image, un lien. Et le bouton rouge, chez nous, n'était qu'une adresse : <code>/lacher/</code>.",
      demande: "Touche la ligne qui a donné l'ordre, sans que personne ne clique.",
      montre: ["<h1>La Gazette du matin</h1>", "<p>Demain, du vent.</p>", "<img src=\"https://haute-frousse.example/lacher/\">", "<a href=\"https://haute-frousse.example/\">La tour</a>"],
      choix: [
        { t: "<h1>La Gazette du matin</h1>", non: "C'est un titre. Il est très gros, mais il ne fait rien." },
        { t: "<p>Demain, du vent.</p>", non: "Note-le quand même. On ne sait jamais." },
        { t: "<img src=\"https://haute-frousse.example/lacher/\">", oui: true },
        { t: "<a href=\"https://haute-frousse.example/\">La tour</a>", non: "Il faudrait cliquer dessus. Et il ne mène qu'à l'accueil." }
      ],
      preuve: { lang: "django-html", corrige: "<img src=\"https://gazette.example/vent.png\">", dans: ["{# templates/gazette.html #}", "@", "# config/urls.py", "from django.http import HttpResponse", "from django.shortcuts import render", "from django.urls import path", "portes = []", "def entrer(request): request.session[\"nom\"] = \"Bravache\"; return HttpResponse(\"bonjour\")", "def lacher(request):", "    if request.session.get(\"nom\"): portes.append(\"ouvertes\")", "    return HttpResponse(\"\")", "urlpatterns = [path(\"entrer/\", entrer), path(\"lacher/\", lacher), path(\"\", lambda r: render(r, \"gazette.html\") if r.get_host() == \"gazette.example\" else HttpResponse(\"portes \" + (portes or [\"fermées\"])[0]))]", "# console", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()): chrome(\"https://haute-frousse.example/entrer/\", \"https://gazette.example/\")", "chrome(\"https://haute-frousse.example/\")"], sortie: "portes fermées" },
      indices: [
        "Que va chercher un navigateur, tout seul, dès qu'il ouvre une page ?",
        "Un titre, un paragraphe : ils sont déjà là. Il manque quelque chose.",
        "Une image. Et elle n'est pas à la gazette."
      ],
      reussite: "Une image. On ne clique pas sur une image, on la reçoit. Le navigateur est allé la chercher à l'adresse indiquée. Et l'adresse, c'était le bouton.",
      trouve: "Un <code>GET</code> ne change jamais rien : une simple image peut l'envoyer."
    },
    {
      type: "toucher",
      recit: "On donne une consigne au cookie : <code>SESSION_COOKIE_SAMESITE = \"Lax\"</code>. La gazette a beau insister, les portes ne bougent plus. Tison réfléchit. « Et si je suis chez elle, et que je veux venir chez nous ? »",
      demande: "Avec <code>Lax</code>, dans quel cas le cookie part-il encore, depuis un autre site ?",
      choix: [
        { t: "Quand une image nous appelle", non: "C'est exactement ce qu'on vient d'interdire." },
        { t: "Quand un formulaire nous est envoyé en POST", non: "Pas depuis un autre site. Sinon, la gazette n'aurait qu'à changer de méthode." },
        { t: "Quand on clique sur un lien qui mène chez nous", oui: true },
        { t: "Jamais", non: "Ça, c'est <code>Strict</code>. Plus sûr, mais en suivant un lien, on arriverait chez soi comme un inconnu." }
      ],
      preuve: { lang: "django", dans: ["'''", "@", "'''", "# config/settings.py", "SESSION_COOKIE_SAMESITE = \"Lax\"", "SESSION_COOKIE_SECURE = True", "# config/urls.py", "from django.http import HttpResponse", "from django.urls import path", "from django.views.decorators.csrf import csrf_exempt", "vus = {}", "def entrer(request): request.session[\"nom\"] = \"Bravache\"; return HttpResponse(\"bonjour\")", "@csrf_exempt", "def tour(request, par): vus.setdefault(par, \"oui\" if request.session.get(\"nom\") else \"non\"); return HttpResponse(\"\")", "def gazette(request, par):", "    ou = f\"https://haute-frousse.example/tour/{par}/\"", "    return HttpResponse({\"image\": f'<img src=\"{ou}\">', \"formulaire\": f'<form method=\"post\" action=\"{ou}\"></form><script>document.forms[0].submit()</script>', \"lien\": f'<a href=\"{ou}\">x</a><script>document.links[0].click()</script>'}[par])", "urlpatterns = [path(\"entrer/\", entrer), path(\"tour/<par>/\", tour), path(\"gazette/<par>/\", gazette), path(\"vus/\", lambda r: HttpResponse(\", \".join(f\"{k} : {v}\" for k, v in sorted(vus.items()))))]", "# console", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()): chrome(\"https://haute-frousse.example/entrer/\", *(f\"https://gazette.example/gazette/{par}/\" for par in (\"image\", \"formulaire\", \"lien\")))", "chrome(\"https://haute-frousse.example/vus/\")"], sortie: "formulaire : non, image : non, lien : oui" },
      indices: [
        "<em>Lax</em> veut dire souple. Il laisse passer quelque chose.",
        "Dans quel cas est-ce vraiment la personne qui a voulu venir ?",
        "Et ce cas-là ne fait que lire : il n'envoie rien."
      ],
      reussite: "Un vrai clic, un vrai voyage. Celui-là a le droit. « Alors je peux continuer à lire la gazette ? » dit la régente. Oui. En beurrant ce qu'elle veut.",
      trouve: "<code>SameSite=Lax</code> : le cookie ne suit ni une image, ni un POST venus d'ailleurs. Un lien, si."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le bouton lui-même. Ce sera un vrai formulaire, qui part en POST. Et il emportera un jeton, une longue valeur au hasard, que nos pages connaissent, et que la gazette ne peut pas lire.",
      demande: "Écris les deux lignes qui manquent : le formulaire, vers <code>/lacher/</code>, puis le jeton.",
      montre: ["@", "  <button>Lâcher le dragon</button>", "</form>"],
      reponses: ['<form method="post" action="/lacher/">\n  {% csrf_token %}', '<form action="/lacher/" method="post">\n  {% csrf_token %}'],
      faux: [
        { t: '<form action="/lacher/">\n  {% csrf_token %}', non: "Sans <code>method</code>, un formulaire part en GET. Comme l'image de la gazette." },
        { t: "<form method=\"post\" action=\"/lacher/\">", non: "En POST, c'est mieux. Mais rien ne prouve encore qu'il vient de chez nous." }
      ],
      preuve: { lang: "django-html", dans: ["{# templates/bureau.html #}", "@", "# config/urls.py", "from django.http import HttpResponse, HttpResponseNotAllowed", "from django.shortcuts import render", "from django.urls import path", "portes = []", "def entrer(request): request.session[\"nom\"] = \"Bravache\"; return HttpResponse(\"bonjour\")", "def lacher(request):", "    if request.method != \"POST\": return HttpResponseNotAllowed([\"POST\"])", "    portes.append(\"ouvertes\"); return HttpResponse(\"\")", "def bureau(request):", "    r = render(request, \"bureau.html\"); r.write(\"<script>document.querySelector('button').click()</script>\"); return r", "def gazette(request): return HttpResponse('<form method=\"post\" action=\"https://haute-frousse.example/lacher/\"></form><script>document.forms[0].submit()</script>')", "urlpatterns = [path(\"entrer/\", entrer), path(\"lacher/\", lacher), path(\"bureau/\", bureau), path(\"gazette/\", gazette), path(\"\", lambda r: HttpResponse(\"portes \" + (portes or [\"fermées\"])[0]))]", "# console", "import contextlib, io", "with contextlib.redirect_stdout(io.StringIO()): chrome(\"https://haute-frousse.example/entrer/\", \"https://gazette.example/gazette/\")", "print(\"la gazette essaie :\", end=\" \"); chrome(\"https://haute-frousse.example/\")", "with contextlib.redirect_stdout(io.StringIO()): chrome(\"https://haute-frousse.example/bureau/\")", "print(\"la régente appuie :\", end=\" \"); chrome(\"https://haute-frousse.example/\")"], sortie: "la gazette essaie : portes fermées\nla régente appuie : portes ouvertes" },
      indices: [
        "Une balise <code>form</code>, avec deux attributs : comment, et vers où.",
        "<code>method=\"post\"</code>, puis <code>action=\"/lacher/\"</code>.",
        "Sur la ligne d'après, entre <code>{%</code> et <code>%}</code> : <code>csrf_token</code>."
      ],
      reussite: "Elle appuie, pour voir. Rien que pour voir. Les portes s'ouvrent d'un doigt. « Refermez ! Refermez ! » Ça marche, donc. Et la gazette, elle, peut toujours courir."
    }
  ],
  fin: "On retourne la gazette, pour savoir qui l'imprime. Au dos, en tout petit : <em>Imprimerie royale d'À-Côté.</em> « Hubert ? dit la régente. Mais c'est un voisin ! Un roi très poli. Il m'écrit à chaque anniversaire. Il collectionne quelque chose. Je ne sais plus quoi. »",
  acquis: "Tu sais empêcher une autre page de donner des ordres à ta place.",
  suite: "La marchande de journaux s'excuse beaucoup. Elle n'avait rien vu. Elle relit l'image, le lien, et note deux mots dans un petit carnet. Le soir, à la grille, quelqu'un essaie des mots de passe. Un par minute. Sans jamais s'énerver."
};
