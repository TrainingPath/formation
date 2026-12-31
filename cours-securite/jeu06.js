/* Leçon 6 — « Dragon méchant », épisode 6 : ce que lit un script, quatre attributs pour quatre dangers, un numéro offert d'avance, les réglages.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Un bracelet tout neuf",
  decor: "frousse-bracelet",
  decorFin: "frousse-chaises",
  avant: "Deux cents messieurs en gants blancs ont fait la queue pour deviner un mot de passe. Leur roi, Hubert, sera le témoin du traité.",
  debut: "Lundi. Cette nuit, la régente est entrée deux fois dans la tour. Une fois en marchant. L'autre fois, elle dormait. Une fois passé Cerbère, on n'a plus rien à prouver : on reçoit un bracelet, et on le montre. C'est un cookie. Et quelqu'un porte le même que le sien.",
  but: "Protéger ce qui prouve qu'on est déjà entré.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Souviens-toi du livre d'or. Une formule, dans une page, peut lire les cookies, et les envoyer au bout du monde. Tous ? Pas tous. La tour en a posé deux. L'un des deux porte un mot de plus.",
      demande: "Qu'écrit la formule dans la page ?",
      montre: ["Set-Cookie: bracelet=7k2m; HttpOnly", "Set-Cookie: theme=nuit", "", "<script>", "  document.write(document.cookie)", "</script>"],
      reponses: ["theme=nuit"],
      faux: [
        { t: "bracelet=7k2m; theme=nuit", non: "Celui qui porte <code>HttpOnly</code> ne répond pas aux formules. Il ne parle qu'à la tour." },
        { t: "bracelet=7k2m", non: "C'est justement celui qu'elle cherche. Et justement celui qu'elle ne voit pas." }
      ],
      preuve: { lang: "django", dans: ["# config/urls.py", "from django.http import HttpResponse", "from django.urls import path", "page = \"\"\"", "@", "\"\"\".strip()", "entetes, corps = page.split(\"\\n\\n\", 1)", "def accueil(request):", "    r = HttpResponse(corps)", "    for l in entetes.split(\"\\n\"):", "        nom, _, reste = l.removeprefix(\"Set-Cookie: \").partition(\"=\"); valeur, *mots = reste.split(\"; \"); r.set_cookie(nom, valeur, httponly=\"HttpOnly\" in mots)", "    return r", "urlpatterns = [path(\"\", accueil)]", "# console", "chrome(\"https://haute-frousse.example/\")"] },
      indices: [
        "<em>HTTP only</em> : seulement pour les échanges avec le serveur.",
        "Un script qui le demande fait comme s'il n'existait pas.",
        "Il reste donc l'autre."
      ],
      reussite: "La formule rapporte, toute fière, que la régente aime le thème de nuit. Bonne nouvelle. Le voleur l'apprendra avec plaisir.",
      trouve: "<code>HttpOnly</code> : le cookie devient invisible aux scripts de la page."
    },
    {
      type: "ordonner",
      recit: "Un bracelet, cela se perd, cela s'emprunte, cela se recopie. Quatre dangers : une formule qui le lit, une route où l'on écoute, une autre page qui s'en sert, et quelqu'un qui le retrouve dans un an.",
      demande: "Range les quatre parades, dans le même ordre que les dangers.",
      morceaux: ["<code>HttpOnly</code>", "<code>Secure</code>", "<code>SameSite</code>", "Une date d'expiration"],
      indices: [
        "La première, tu viens de la voir.",
        "Sur une route où l'on écoute, il ne faut sortir que bien couvert : en HTTPS.",
        "La gazette de samedi, c'était une autre page. Et la dernière parade, c'est le temps."
      ],
      reussite: "Quatre mots, quatre portes. « C'est tout ? » dit la régente. C'est tout. Une bijoutière, venue pour le fermoir, recopie les quatre dans un petit carnet.",
      trouve: "<code>HttpOnly</code> contre les scripts, <code>Secure</code> contre l'écoute, <code>SameSite</code> contre les autres pages, l'expiration contre l'oubli."
    },
    {
      type: "toucher",
      recit: "Et voici comment on a copié le sien. Dimanche, un monsieur charmant lui a offert un bracelet tout neuf, déjà numéroté : <em>7k2m</em>. Elle l'a mis, et elle est entrée avec. Il en avait gardé un. <em>7k2m</em>, lui aussi.",
      demande: "Qu'aurait-il fallu faire, à la grille ?",
      choix: [
        { t: "Refuser les cadeaux", non: "Elle ? Jamais. Il faut que ça marche même quand elle accepte." },
        { t: "Vérifier que le numéro était bien 7k2m", non: "Il l'était. C'est bien le problème." },
        { t: "Lui donner un numéro tout neuf, au moment où elle entre", oui: true },
        { t: "Changer son mot de passe", non: "Il ne l'a jamais su. Il n'en a pas eu besoin." }
      ],
      preuve: { lang: "django", dans: ["'''", "@", "'''", "from django.contrib.auth import login", "from django.contrib.auth.models import User", "from django.contrib.sessions.backends.db import SessionStore", "from django.http import HttpRequest", "bravache = User.objects.create_user(\"bravache\")", "r = HttpRequest(); r.session = SessionStore(); r.session[\"theme\"] = \"nuit\"; r.session.save(); offert = r.session.session_key", "login(r, bravache)", "print(\"même numéro après l'entrée :\", offert == r.session.session_key)", "print(\"l'ancien ouvre encore :\", SessionStore().exists(offert))"], sortie: "même numéro après l'entrée : False\nl'ancien ouvre encore : False" },
      indices: [
        "Le bracelet offert ne valait rien, avant qu'elle entre. Qu'est-ce qui lui a donné de la valeur ?",
        "Il faut que l'ancien numéro ne vaille plus rien, juste à cet instant.",
        "Régénérer : en fabriquer un autre."
      ],
      reussite: "On entre avec un numéro, on ressort de la grille avec un autre. Le monsieur charmant garde le sien au poignet. Il est très joli. Il n'ouvre rien.",
      trouve: "Fixation de session : à la connexion, on régénère l'identifiant. Django le fait dans <code>login()</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est tard. On règle les bracelets de la tour, une fois pour toutes. Les formules ne les liront plus. Ils ne sortiront qu'en HTTPS. Et au bout de huit heures, ils tomberont en poussière.",
      demande: "Écris ces trois réglages de <code>settings.py</code>, dans cet ordre. La durée se compte en secondes.",
      montre: ["# les bracelets de la tour", "@"],
      reponses: [
        "SESSION_COOKIE_HTTPONLY = True\nSESSION_COOKIE_SECURE = True\nSESSION_COOKIE_AGE = 60 * 60 * 8",
        "SESSION_COOKIE_HTTPONLY = True\nSESSION_COOKIE_SECURE = True\nSESSION_COOKIE_AGE = 8 * 60 * 60",
        "SESSION_COOKIE_HTTPONLY = True\nSESSION_COOKIE_SECURE = True\nSESSION_COOKIE_AGE = 28800"
      ],
      faux: [
        { t: "SESSION_COOKIE_HTTPONLY = True\nSESSION_COOKIE_SECURE = True\nSESSION_COOKIE_AGE = 8", non: "Huit secondes. Elle n'aura pas fini de dire bonjour." },
        { t: "SESSION_COOKIE_HTTPONLY = True\nSESSION_COOKIE_SECURE = False\nSESSION_COOKIE_AGE = 60 * 60 * 8", non: "<code>False</code> : il sortira en plein vent, sur n'importe quelle route." },
        { t: "SESSION_COOKIE_SECURE = True\nSESSION_COOKIE_AGE = 60 * 60 * 8", non: "Il en manque un : celui qui rend le bracelet invisible aux formules." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "SESSION_COOKIE_HTTPONLY = False", "@", "# config/urls.py", "from django.http import HttpResponse", "from django.urls import path", "def entrer(request): request.session[\"nom\"] = \"Bravache\"; return HttpResponse(\"\")", "urlpatterns = [path(\"entrer/\", entrer)]", "# console", "from django.test import Client", "c = Client().get(\"/entrer/\").cookies[\"sessionid\"]", "print(\"invisible aux formules :\", bool(c[\"httponly\"]), \"| en HTTPS seulement :\", bool(c[\"secure\"]), \"| heures :\", c[\"max-age\"] / 3600)"], sortie: "invisible aux formules : True | en HTTPS seulement : True | heures : 8.0" },
      indices: [
        "Les trois commencent par <code>SESSION_COOKIE_</code>.",
        "<code>HTTPONLY</code>, <code>SECURE</code>, <code>AGE</code>.",
        "Huit heures : soixante secondes, soixante minutes, huit fois."
      ],
      reussite: "À minuit, le bracelet du monsieur charmant devient tiède, puis gris, puis plus rien. Il secoue le poignet. Une petite poussière tombe sur ses gants blancs."
    }
  ],
  fin: "Une très vieille dame du village apporte une photo, toute jaune. Le soir du traité, en 1928. On y voit la tour, le portillon, et, juste devant, des rangées et des rangées de chaises. « Pour quoi faire ? demande Tison. — Ma grand-mère ne se souvenait plus », dit-elle.",
  acquis: "Tu sais poser un cookie de session qu'on ne peut ni lire, ni écouter, ni emprunter.",
  suite: "La régente retourne la photo. Au dos, quelqu'un a écrit : <em>Complet.</em> « C'est vrai qu'il était complet, dit-elle. Quarante mètres. » Au sous-sol, pendant ce temps, un monsieur ouvre le casier 41. Puis il regarde le 42. Il sait très bien compter."
};
