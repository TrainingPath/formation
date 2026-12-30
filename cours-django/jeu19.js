/* Leçon 19 — « Un château avant ce soir », épisode 19 : l'admin, la pagination, le problème N+1.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Trois cent sept torches",
  decor: "bientot-siege",
  decorFin: "bientot-eteignoir",
  avant: "Les Souffleurs n'ont jamais vu Solfatare : ils ne connaissent que ses lettres. Mais ils sont là, avec leurs torches, au pied de la colline.",
  debut: "« Il y a une pièce que monsieur n'a jamais visitée. » M. Ménage écarte une tapisserie. Une salle ronde, un fauteuil, et sur les murs, tout le château, qui bouge. « La salle du trône. Compris dans le prix. On y voit tout, on y règle tout. À condition de le demander. »",
  but: "Fais durer la nuit jusqu'à l'aube.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Sur les murs, on voit les comptes, les groupes. Mais pas un seul visiteur. Trois cent sept hommes en gris montent la colline, et la salle du trône regarde ailleurs. Il faut lui présenter le modèle.",
      demande: "Quelle ligne de <code>admin.py</code> le fait apparaître ?",
      montre: ["from django.contrib import admin", "from .models import Visiteur", "", "@"],
      choix: [
        { t: "admin.site.register(Visiteur)", oui: true },
        { t: "admin.site.urls(Visiteur)", non: "Ça, c'est l'adresse de la salle, dans la liste de Loquet. Elle est déjà ouverte." },
        { t: "Visiteur.objects.all()", non: "Tantôt n'a même pas levé la tête. Et la salle ne sait toujours pas que ce modèle existe." }
      ],
      preuve: { lang: "django", sortie: "visible : True", dans: ["# visite/models.py", "from django.db import models", "class Visiteur(models.Model): nom = models.CharField(max_length=40)", "# visite/admin.py", "@", "# console", "import visite.admin", "from django.contrib import admin", "from visite.models import Visiteur", "print(\"visible :\", admin.site.is_registered(Visiteur))"] },
      indices: [
        "Il faut <em>inscrire</em> le modèle auprès du site d'administration.",
        "« Inscrire », en anglais : <em>register</em>.",
        "On lui donne la classe elle-même."
      ],
      reussite: "Un mur s'allume : trois cent sept lignes, avec des noms, des heures, des tours de joues. Tison s'assoit dans le fauteuil. Ses pattes ne touchent pas le sol. « On voit tout », souffle-t-il.",
      trouve: "<code>admin.site.register(Modele)</code> : une ligne, et l'on peut voir, chercher, modifier, sans écrire de page."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "S'ils entrent tous ensemble, le plancher en carton ne tiendra pas. « On les reçoit par <em>pages</em>, dit Loquet. Vingt à la fois. Chacun son tour, son nom, son formulaire. Ça prendra le temps que ça prendra. »",
      demande: "Combien de pages, et combien d'hommes sur la dernière ?",
      montre: ["visiteurs = Visiteur.objects.order_by(\"id\")      # 307", "paginator = Paginator(visiteurs, 20)", "print(paginator.num_pages)", "print(len(paginator.get_page(paginator.num_pages)))"],
      reponses: ["16\n7"],
      faux: [
        { t: "15\n7", non: "Quinze pages pleines, cela fait 300. Il en reste sept : il leur faut bien une page à eux." },
        { t: "16\n20", non: "La dernière n'est pas pleine : 307, moins quinze fois vingt." },
        { t: "15\n20", non: "Et les sept derniers ? Ils ne vont pas repartir d'eux-mêmes." }
      ],
      preuve: { lang: "django", dans: ["# visite/models.py", "from django.db import models", "class Visiteur(models.Model): nom = models.CharField(max_length=40)", "# console", "from django.core.paginator import Paginator", "from visite.models import Visiteur", "Visiteur.objects.bulk_create(Visiteur(nom=str(i)) for i in range(307))", "@"] },
      indices: [
        "307 divisé par 20 : quinze pages pleines, et un reste.",
        "Le reste a sa propre page.",
        "307 moins 300."
      ],
      reussite: "« Les vingt premiers, je vous prie. Essuyez vos pieds. Nom, prénom, tour de joues. » Loquet n'a jamais été aussi lent. C'est magnifique.",
      trouve: "<code>Paginator(liste, 20)</code> découpe en pages. <code>get_page(n)</code> en rend une, même si le numéro demandé est absurde."
    },
    {
      type: "toucher", code: true,
      recit: "Pour chaque homme, il faut le nom de son chef. Tantôt descend, remonte. Un nom. Redescend, remonte. Un nom. À la dixième fois, elle s'assoit dans l'escalier. « On se moque de moi. »",
      demande: "Quelle commande ramène tout en un seul voyage ?",
      montre: ["visiteurs = @", "for v in visiteurs:", "    print(v.nom, \"suit\", v.chef.nom)"],
      choix: [
        { t: "Visiteur.objects.all()", non: "Un voyage pour la liste, puis un par chef. C'est ce qu'elle fait depuis une heure." },
        { t: "Visiteur.objects.only(\"nom\")", non: "Moins de colonnes, et encore plus de voyages : le chef n'est même plus noté." },
        { t: "Visiteur.objects.select_related(\"chef\")", oui: true }
      ],
      preuve: { lang: "django", sortie: "Joufflu suit Éteignoir\nBouffi suit Éteignoir\nRond suit Bonnehaleine\nvoyages : 1", dans: ["# visite/models.py", "from django.db import models", "class Chef(models.Model): nom = models.CharField(max_length=40)", "class Visiteur(models.Model):", "    nom = models.CharField(max_length=40)", "    chef = models.ForeignKey(Chef, on_delete=models.CASCADE)", "# console", "from django.db import connection", "from visite.models import Chef, Visiteur", "e, b = [Chef.objects.create(nom=n) for n in (\"Éteignoir\", \"Bonnehaleine\")]", "for n, c in [(\"Joufflu\", e), (\"Bouffi\", e), (\"Rond\", b)]: Visiteur.objects.create(nom=n, chef=c)", "voyages = []", "def clochette(executer, *reste): voyages.append(1); return executer(*reste)", "connection.execute_wrappers.append(clochette)", "@", "print(\"voyages :\", len(voyages))"] },
      indices: [
        "Un voyage pour la liste, plus un par ligne : c'est le fameux N+1.",
        "Il faut demander la relation <em>en même temps</em> que la liste.",
        "En anglais : « sélectionner ce qui est relié »."
      ],
      reussite: "Un voyage. Tantôt pose la pile, avec les chefs, et reprend son souffle. Le grand chef s'appelle Éteignoir. Il est au dernier rang. Il ne s'impatiente pas.",
      trouve: "Boucler et lire une relation : N+1 requêtes. <code>select_related(\"chef\")</code> la charge en une seule fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quatre heures du matin. Page neuf. Certains s'énervent, et réclament la page 40, la page « moi d'abord », la page moins deux. Il faut une vue qui reste polie avec tout le monde.",
      demande: "En deux lignes : dans <code>paginator</code>, découpe <code>visiteurs</code> par 20. Puis, dans <code>page</code>, prends celle que demande l'adresse, <code>?page=</code>.",
      montre: ["def file_d_attente(request):", "    visiteurs = Visiteur.objects.order_by(\"id\")", "    @", "    return render(request, \"visite/file.html\", {\"page\": page})"],
      reponses: ["paginator = Paginator(visiteurs, 20)\npage = paginator.get_page(request.GET.get(\"page\"))", "paginator = Paginator(visiteurs, 20)\npage = paginator.get_page(request.GET.get(\"page\", 1))"],
      faux: [
        { t: "paginator = Paginator(visiteurs, 20)\npage = paginator.get_page(request.POST.get(\"page\"))", non: "Toujours la première page. Ce qui est écrit dans l'adresse arrive par <code>request.GET</code>." },
        { t: "paginator = Paginator(20, visiteurs)\npage = paginator.get_page(request.GET.get(\"page\"))", non: "Tu découpes « 20 » en trois cent sept visiteurs par page. La liste d'abord, la taille ensuite." },
        { t: "paginator = Paginator(visiteurs, 20)\npage = request.GET.get(\"page\")", non: "Tu as le numéro. Mais personne n'est allé chercher la page." },
        { t: "paginator = Paginator(visiteurs, 20)\npage = paginator.get_page(request.GET[\"page\"])", non: "Et celui qui ne demande aucune page ? Les crochets plantent. Reste poli : <code>.get</code>." }
      ],
      preuve: { lang: "django", sortie: "Page 1 sur 16\nPage 9 sur 16\nPage 16 sur 16\nPage 1 sur 16", dans: ["# visite/models.py", "from django.db import models", "class Visiteur(models.Model): nom = models.CharField(max_length=40)", "# visite/views.py", "from django.core.paginator import Paginator", "from django.shortcuts import render", "from .models import Visiteur", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"file/\", views.file_d_attente)]", "# visite/templates/visite/file.html", "<p>Page {{ page.number }} sur {{ page.paginator.num_pages }}</p>", "# console", "from visite.models import Visiteur", "Visiteur.objects.bulk_create(Visiteur(nom=str(i)) for i in range(307))", "lire(\"GET /file/\", \"GET /file/?page=9\", \"GET /file/?page=40\", \"GET /file/?page=moi\")"] },
      indices: [
        "La première ligne fabrique le découpage : la liste, puis la taille des pages.",
        "La seconde demande une page au découpage, avec <code>get_page</code>.",
        "Ce qu'il y a après le point d'interrogation d'une adresse se lit dans <code>request.GET</code>, prudemment."
      ],
      reussite: "Page 40 ? « Voici la dernière, monsieur. » Page « moi d'abord » ? « Voici la première. » Loquet s'incline chaque fois. Dehors, le ciel devient un peu moins noir."
    }
  ],
  fin: "Page seize. Sept hommes, dont un très maigre, avec un chapeau pointu en étain. Le capitaine Éteignoir. Il ne souffle pas, il ne crie pas. Il sort de sa manche un papier, bien plié. « Je suis attendu », dit-il.",
  acquis: "Tu sais ouvrir l'administration, découper une longue liste, et éviter les voyages inutiles.",
  suite: "C'est une invitation. L'écriture est grosse, penchée, il y a une tache d'encre au coin. « <em>Venez tous voir mon château ! Entrée libre ! Signé : Tison.</em> » Il l'avait distribuée à l'auberge. De-Quel-Droit baisse son sourcil. Il a le droit. On ne peut plus lui refuser la porte."
};
