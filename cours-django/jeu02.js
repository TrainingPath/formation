/* Leçon 2 — « Un château avant ce soir », épisode 2 : urls.py, include, les convertisseurs, l'ordre des routes, name=.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "La première ligne qui va",
  decor: "bientot-vide",
  decorFin: "bientot-chambre",
  avant: "Tison a écrit à sa grand-mère qu'il avait un château. Il en a un depuis cet après-midi. Elle est à la porte, elle est immense, et derrière les autres portes, il n'y a rien.",
  debut: "Tu refermes sur le vide. « Courant d'air », dis-tu. Il te faut quelqu'un qui sache quelle porte mène où. Dans le placard de l'entrée, il y a un petit homme maigre, avec un trousseau et une liste. « Loquet, portier. On me dit une adresse, je lis ma liste. »",
  but: "Conduis Solfatare jusqu'à une vraie chambre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Loquet a deux listes. À la grille, celle du château. Quand une ligne renvoie à une autre liste, il coupe le morceau d'adresse qu'il vient de reconnaître, et continue avec ce qui reste.",
      demande: "On demande <code>/visite/</code>. Quelle vue est appelée ? Écris son nom, sans <code>views.</code>",
      montre: ["# bientot/urls.py", "urlpatterns = [", "    path(\"admin/\", admin.site.urls),", "    path(\"visite/\", include(\"visite.urls\")),", "]", "# visite/urls.py", "urlpatterns = [", "    path(\"\", views.entree),", "    path(\"visite/\", views.registre),", "    path(\"salon/\", views.salon),", "]"],
      reponses: ["entree"],
      faux: [
        { t: "registre", non: "Celle-là répond à <code>/visite/visite/</code>. Le premier morceau a déjà été coupé à la grille." },
        { t: "salon", non: "Personne n'a parlé de salon. Regarde ce qui reste de l'adresse, une fois la grille passée." }
      ],
      preuve: { lang: "django", dans: ["# bientot/urls.py", "from django.contrib import admin", "from django.urls import include, path", "# visite/urls.py", "from django.urls import path", "from . import views", "# visite/views.py", "def entree(request): pass", "def registre(request): pass", "def salon(request): pass", "@", "# console", "from django.urls import resolve", "print(resolve(\"/visite/\").func.__name__)"] },
      indices: [
        "La première liste reconnaît <code>visite/</code>, et le coupe.",
        "Il reste donc un tout petit bout d'adresse.",
        "Il ne reste rien du tout : un texte vide."
      ],
      reussite: "L'entrée. « Exact », dit Loquet, déçu de ne pas avoir pu te corriger. L'ombre patiente. Elle doit se baisser pour passer sous le lustre, et le lustre est à six mètres.",
      trouve: "<code>include</code> passe à la liste de l'application, avec ce qui reste de l'adresse. Le texte vide, c'est l'entrée."
    },
    {
      type: "toucher",
      recit: "« Mon petit-fils m'a écrit : chambre douze. » Loquet tourne ses pages. Une ligne peut garder un trou, entre chevrons, et dire ce qu'elle accepte d'y voir tomber.",
      demande: "Laquelle de ces adresses Loquet refuse-t-il ?",
      montre: ["path(\"chambres/<int:numero>/\", views.chambre),"],
      choix: [
        { t: "<code>/visite/chambres/12/</code>", non: "Un entier, tout simple. Il ouvre." },
        { t: "<code>/visite/chambres/douze/</code>", oui: true },
        { t: "<code>/visite/chambres/90000/</code>", non: "Il n'y a pas tant de chambres. Mais ça, Loquet l'ignore : c'est un entier, il ouvre." }
      ],
      preuve: { lang: "django", sortie: "/visite/chambres/12/ : numero = 12\n/visite/chambres/douze/ : 404\n/visite/chambres/90000/ : numero = 90000", dans: ["# bientot/urls.py", "from django.urls import include, path", "urlpatterns = [path(\"visite/\", include(\"visite.urls\"))]", "# visite/views.py", "from django.http import HttpResponse", "def chambre(request, numero): return HttpResponse(f\"numero = {numero}\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [", "@", "]", "# console", "for adresse in [\"/visite/chambres/12/\", \"/visite/chambres/douze/\", \"/visite/chambres/90000/\"]:", "    print(adresse, end=\" : \")", "    visiter(\"GET \" + adresse)"] },
      indices: [
        "Le trou s'appelle <code>numero</code>. Ce qui compte, c'est le mot juste devant.",
        "<code>int</code>, comme en Python.",
        "Loquet ne compte pas les chambres. Il regarde seulement si c'est un nombre."
      ],
      reussite: "« Douze, oui. Douze en toutes lettres, non. » Il referme la grille au nez de l'adresse : 404. Quand rien ne convient, c'est ce qu'il répond, toujours, et sans se fâcher.",
      trouve: "<code>&lt;int:numero></code> attrape un entier, et le donne à la vue. Si aucune ligne ne convient : 404."
    },
    {
      type: "ordonner", code: true,
      recit: "« Certaines chambres ont un nom, dit Loquet. Et puis il y a les gens qui racontent leur vie. » Un <code>slug</code> : des lettres, des chiffres, des tirets. Un <code>str</code> : n'importe quoi. Et lui s'arrête à la première ligne qui va.",
      demande: "Range sa liste : <code>libre/</code>, <code>tour-nord/</code> et <code>là-haut, à gauche/</code> doivent mener chacune au bon endroit.",
      montre: ["urlpatterns = [", "@", "]"],
      morceaux: ["    path(\"libre/\", views.chambre_libre),", "    path(\"<slug:nom>/\", views.chambre_nommee),", "    path(\"<str:bavardage>/\", views.visiteur_perdu),"],
      preuve: { lang: "django", sortie: "/libre/ : chambre_libre\n/tour-nord/ : chambre_nommee\n/là-haut, à gauche/ : visiteur_perdu", dans: ["# visite/views.py", "def chambre_libre(request): pass", "def chambre_nommee(request, nom): pass", "def visiteur_perdu(request, bavardage): pass", "# visite/urls.py", "from django.urls import path", "from . import views", "@", "# console", "from django.urls import resolve", "for a in [\"/libre/\", \"/tour-nord/\", \"/là-haut, à gauche/\"]: print(a, \":\", resolve(a).func.__name__)"] },
      indices: [
        "« Libre » est aussi un <code>slug</code>, et un <code>slug</code> est aussi un <code>str</code>.",
        "Une ligne trop accueillante, placée en haut, avale tout ce qui suit.",
        "Du plus précis au plus large."
      ],
      reussite: "Loquet hoche la tête. « La plus difficile d'abord. Celle qui dit oui à tout le monde, en dernier. » Il relève le menton vers l'ombre. « Madame, nous y sommes presque. »",
      trouve: "On lit de haut en bas, on s'arrête à la première ligne qui va : les précises avant les larges."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la chambre elle-même. Loquet tient à une chose : chaque route a un <em>nom</em>. « Les adresses changent, on renumérote, on déménage. Les noms restent. » Derrière lui, l'ombre enlève un manteau. Il y en a un autre dessous.",
      demande: "Écris la route : <code>chambres/</code>, puis un entier <code>numero</code>, vers la vue <code>chambre</code>. Nomme-la <code>chambre</code>.",
      montre: ["# visite/urls.py", "urlpatterns = [", "    @", "]"],
      reponses: ["path(\"chambres/<int:numero>/\", views.chambre, name=\"chambre\"),", "path(\"chambres/<int:numero>/\", views.chambre, name=\"chambre\")"],
      faux: [
        { t: "path(\"chambres/<numero>/\", views.chambre, name=\"chambre\"),", non: "Sans rien devant <code>numero</code>, le trou accepte n'importe quoi, et la vue reçoit un texte. Précise que c'est un entier." },
        { t: "path(\"/chambres/<int:numero>/\", views.chambre, name=\"chambre\"),", non: "Pas de barre au début : elle est restée dans le morceau que Loquet a déjà coupé." },
        { t: "path(\"chambres/<int:numero>\", views.chambre, name=\"chambre\"),", non: "Il manque la barre de la fin, dans l'adresse. Loquet y tient." },
        { t: "path(\"chambres/<int:numero>/\", views.chambre),", non: "La porte s'ouvre. Mais elle n'a pas de nom, et Loquet boude." },
        { t: "path(\"chambres/<int:numero>/\", views.chambre(), name=\"chambre\"),", non: "Avec des parenthèses, tu appelles la vue tout de suite, avant même que quelqu'un sonne. Donne-la, c'est tout." }
      ],
      preuve: { lang: "django", sortie: "/visite/chambres/12/ : Chambre 12, 12 marches", dans: ["# bientot/urls.py", "from django.urls import include, path", "urlpatterns = [path(\"visite/\", include(\"visite.urls\"))]", "# visite/views.py", "from django.http import HttpResponse", "def chambre(request, numero): return HttpResponse(f\"Chambre {numero}, {numero * 1} marches\")", "# visite/urls.py", "from django.urls import path", "from . import views", "@", "# console", "from django.urls import reverse", "print(reverse(\"chambre\", args=[12]), end=\" : \")", "assert type(__import__(\"django.urls\").urls.resolve(\"/visite/chambres/12/\").kwargs[\"numero\"]) is int, \"un texte, pas un entier\"", "visiter(\"GET /visite/chambres/12/\")"] },
      indices: [
        "Trois choses entre les parenthèses : le motif d'adresse, la vue, le nom.",
        "Dans le motif, le trou s'écrit entre chevrons : son type, deux-points, son nom.",
        "Le nom de la route, c'est l'argument <code>name=</code>, entre guillemets."
      ],
      reussite: "« Chambre douze, madame. » La clé tourne. Cette fois, derrière la porte, il y a un plancher."
    }
  ],
  fin: "Un plancher, et quatre murs, et même une fenêtre. L'ombre entre, et la pièce devient sombre. Au milieu, un valet s'incline. Il ouvre la bouche. Il la regarde. Il ne dit rien. Il ne dit toujours rien.",
  acquis: "Tu sais associer une adresse à une vue, y attraper un numéro, ranger les routes, et leur donner un nom.",
  suite: "« Il est muet ? » demande l'ombre. Dans l'entrée, la soupière étouffe un gémissement. « Et votre soupière a froid », ajoute-t-elle. Un long craquement lui répond. Une fissure descend le mur, tout doucement. Le château n'aime pas du tout les silences."
};
