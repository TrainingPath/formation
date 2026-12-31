/* Leçon 21 — « Un château avant ce soir », épisode 21, le dernier : tout le cours, pour dire une seule chose vraie.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Telle qu'elle est",
  decor: "bientot-petite",
  decorFin: "bientot-voila",
  avant: "Solfatare a enlevé ses sept manteaux. Dessous, il y avait deux échasses, un entonnoir pour grossir la voix. Et une dragonne pas plus haute qu'une théière.",
  debut: "« Dans mes lettres, dit-elle, j'ai peut-être un peu enrobé. Je voulais qu'il soit fier. » Tison sort de la soupière. Ils se regardent. Ils ont exactement la même taille. « Bonsoir, soupière », dit Solfatare. En bas, le capitaine se lève. Il fait jour.",
  but: "Montre au capitaine ce qu'il est venu voir.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Ils cherchent la plus grande dragonne du Nord, dit Esbroufe. Sur la porte, c'est encore écrit. » La page de la chambre douze annonce : quatre-vingt-dix pas. Dans le registre de Tantôt, pourtant, la vraie taille est déjà inscrite.",
      demande: "Touche la ligne qui ment.",
      montre: ["# visite/models.py", "    taille = models.CharField(max_length=40)", "# visite/views.py", "    dame = get_object_or_404(Dame, chambre=12)", "    return render(request, \"visite/porte.html\", {\"dame\": dame, \"taille\": \"90 pas\"})", "# visite/templates/visite/porte.html", "<p>{{ dame.nom }}, {{ taille }}</p>"],
      choix: [
        { t: "taille = models.CharField(max_length=40)", non: "Le modèle garde ce qu'on lui a confié, et il ne ment jamais. C'est entre lui et la page que ça se gâte." },
        { t: "dame = get_object_or_404(Dame, chambre=12)", non: "C'est bien elle, avec sa vraie taille dans la poche. Regarde ce qu'on met sur le plateau." },
        { t: "return render(request, \"visite/porte.html\", {\"dame\": dame, \"taille\": \"90 pas\"})", oui: true },
        { t: "<p>{{ dame.nom }}, {{ taille }}</p>", non: "Le template répète ce qu'on lui donne, comme toujours. Remonte d'un cran." }
      ],
      preuve: { lang: "django", corrige: "return render(request, \"visite/porte.html\", {\"dame\": dame, \"taille\": dame.taille})", sortie: "<p>Solfatare, 31 centimètres</p>", dans: ["# visite/models.py", "from django.db import models", "class Dame(models.Model):", "    nom = models.CharField(max_length=40)", "    chambre = models.IntegerField()", "# visite/views.py", "from django.shortcuts import get_object_or_404, render", "from .models import Dame", "def porte(request):", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"porte/\", views.porte)]", "# console", "from visite.models import Dame", "Dame.objects.create(nom=\"Solfatare\", chambre=12, taille=\"31 centimètres\")", "visiter(\"GET /porte/\")"] },
      indices: [
        "Modèle, vue, template : suis la taille, de la base jusqu'à la page.",
        "Quelque part, une valeur est écrite en toutes lettres, au lieu d'être lue.",
        "Entre guillemets, dans un dictionnaire."
      ],
      reussite: "Quatre-vingt-dix pas, écrits à la main, par-dessus la vérité. « C'est mon écriture, dit Solfatare. — Tu écris gros quand tu enrobes », dit Tison. Elle rit. « Toi aussi. Depuis la première lettre. »",
      trouve: "Le modèle garde la vérité, la vue choisit ce qu'elle en montre. Une valeur écrite en dur finit par mentir."
    },
    {
      type: "toucher",
      recit: "Le capitaine traverse le hall. Ses hommes, derrière, bousculent tout, essaient tout. L'un tape un faux mot de passe. Un autre change un chiffre dans l'adresse. Un troisième demande la salle de bal.",
      demande: "Dans l'ordre, que répond le château à chacun ?",
      choix: [
        { t: "403, 302, 500", non: "Le château n'est pas en panne, et le premier n'est même pas encore reconnu." },
        { t: "retour à l'entrée, 403, 404", oui: true },
        { t: "404, 404, 404", non: "Tentant. Mais ce ne sont pas trois fois la même faute." },
        { t: "200, 200, 200", non: "Voilà un château très accueillant. C'était celui du premier jour." }
      ],
      indices: [
        "Pour le premier, on ne sait pas qui il est. Pour le deuxième, on le sait, et c'est non.",
        "La salle de bal est encore au nettoyage. Elle n'est sur aucune liste.",
        "Qui-Va-Là, De-Quel-Droit, Loquet : chacun a sa réponse."
      ],
      reussite: "« Qui va là ? — De quel droit ? — Introuvable, monsieur. » Pas une fissure. Tu poses la main sur le mur : il est froid, et dur. Depuis quand est-ce de la pierre ?",
      trouve: "Inconnu : va te connecter. Connu, sans droit : 403. Rien à cette adresse : 404. Et jamais de silence."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Le capitaine a son propre registre. Il t'en montre une page, avec un soupir de professionnel. « On ne se déplace pas pour rien. Voici comment nous choisissons. » Tu lis la requête, et tu comprends que tout est là.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["for nom, cm in [(\"Vésuve\", 4200), (\"Solfatare\", 31), (\"Fournaise\", 9000), (\"Tison\", 30)]:", "    Dragon.objects.create(nom=nom, cm=cm)", "", "for d in Dragon.objects.filter(cm__gte=1000).order_by(\"-cm\"):", "    print(d.nom)"],
      reponses: ["Fournaise\nVésuve"],
      faux: [
        { t: "Vésuve\nFournaise", non: "Le signe moins, devant <code>cm</code> : du plus grand au plus petit." },
        { t: "Fournaise\nVésuve\nSolfatare\nTison", non: "Le filtre passe avant : mille centimètres au moins. En dessous, on ne les intéresse pas." },
        { t: "Solfatare\nTison", non: "Ce sont ceux qui restent dehors. <code>gte</code> : plus grand ou égal." }
      ],
      preuve: { lang: "django", dans: ["# visite/models.py", "from django.db import models", "class Dragon(models.Model):", "    nom = models.CharField(max_length=40)", "    cm = models.IntegerField()", "# console", "from visite.models import Dragon", "@"] },
      indices: [
        "Deux maillons : d'abord on garde, ensuite on trie.",
        "<code>cm__gte=1000</code> : mille ou plus.",
        "Puis le plus grand en premier."
      ],
      reussite: "Pas de Solfatare. Pas de Tison, qui en est presque vexé. « Trente ? dit-il. Trente et <em>demi</em>. » Sa grand-mère lui donne un coup de coude. « Laisse, mon petit. Pour une fois. »",
      trouve: "Les Souffleurs ne prennent que les géants. Il suffit donc de dire la vérité."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le capitaine est devant la chambre douze. Il attend qu'on lui ouvre. Solfatare monte sur la soupière, Tison à côté d'elle. Elle te fait un signe de tête. Pas de manteau. Pas d'entonnoir. Rien d'écrit en dur.",
      demande: "La vue <code>chambre</code>, qui reçoit <code>numero</code>, pour gens connectés. Prends dans <code>dame</code> la <code>Dame</code> de cette <code>chambre</code>, ou 404. Rapporte <code>visite/chambre.html</code>, avec <code>dame</code>.",
      montre: ["# tout est importé : login_required, get_object_or_404, render, Dame", "", "@"],
      reponses: ["@login_required\ndef chambre(request, numero):\n    dame = get_object_or_404(Dame, chambre=numero)\n    return render(request, \"visite/chambre.html\", {\"dame\": dame})"],
      faux: [
        { t: "def chambre(request, numero):\n    dame = get_object_or_404(Dame, chambre=numero)\n    return render(request, \"visite/chambre.html\", {\"dame\": dame})", non: "On entre comme dans un moulin. Remets Qui-Va-Là à son poste, au-dessus de la vue." },
        { t: "@login_required\ndef chambre(request, numero):\n    dame = Dame.objects.get(chambre=numero)\n    return render(request, \"visite/chambre.html\", {\"dame\": dame})", non: "Et s'il demande la chambre 900 ? Tantôt se fâche, et tout tombe. Prends celle qui répond 404." },
        { t: "@login_required\ndef chambre(request, numero):\n    dame = get_object_or_404(Dame, chambre=numero)\n    render(request, \"visite/chambre.html\", {\"dame\": dame})", non: "Un silence. Le mur craque. Pas maintenant ! Le petit mot, devant <code>render</code> !" },
        { t: "@login_required\ndef chambre(numero):\n    dame = get_object_or_404(Dame, chambre=numero)\n    return render(request, \"visite/chambre.html\", {\"dame\": dame})", non: "Il manque la demande, en premier. Comme au premier jour." }
      ],
      preuve: { lang: "django", page: true, sortie: "<h1>Chambre 12</h1>\n<p>Solfatare, grand-mère.</p>\n<p>Taille : 31 centimètres.</p>\n<p>Flamme : de quoi allumer une bougie.</p>", dans: ["# visite/models.py", "from django.db import models", "class Dame(models.Model):", "    nom = models.CharField(max_length=40)", "    chambre = models.IntegerField()", "    taille = models.CharField(max_length=40)", "# visite/views.py", "from django.contrib.auth.decorators import login_required", "from django.shortcuts import get_object_or_404, render", "from .models import Dame", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"chambres/<int:numero>/\", views.chambre)]", "# visite/templates/visite/chambre.html", "<h1>Chambre {{ dame.chambre }}</h1>", "<p>{{ dame.nom }}, grand-mère.</p>", "<p>Taille : {{ dame.taille }}.</p>", "<p>Flamme : de quoi allumer une bougie.</p>", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from visite.models import Dame", "Dame.objects.create(nom=\"Solfatare\", chambre=12, taille=\"31 centimètres\")", "assert Client().get(\"/chambres/12/\").status_code == 302, \"sans garde\"", "c = Client(); c.force_login(User.objects.create_user(\"eteignoir\"))", "assert c.get(\"/chambres/900/\").status_code == 404", "print(c.get(\"/chambres/12/\").content.decode().strip())"] },
      indices: [
        "Quatre lignes : la garde, la vue, la recherche, la réponse.",
        "La recherche : <code>get_object_or_404(…)</code>, le modèle, puis <code>chambre=</code> le numéro reçu.",
        "La réponse : le petit mot du début, <code>render</code>, et un plateau où il n'y a qu'elle."
      ],
      reussite: "La porte s'ouvre en grand. Le capitaine lit. Il regarde la page, puis la soupière, puis la page. Trois cents paires de joues se dégonflent, avec un long bruit de ballon."
    }
  ],
  fin: "« On cherchait une grande », dit le capitaine Éteignoir. « Vous l'avez manquée de peu », répond Esbroufe. Ils s'en vont, en file, par pages de vingt. « Tu savais, pour la soupière ? demande Tison. — Mon petit. Elle éternuait. » Et sur la grille, Loquet a changé l'écriteau. Le château ne s'appelle plus <em>Bientôt</em>. Il s'appelle <em>Voilà</em>.",
  acquis: "Tu sais bâtir un site entier avec Django : ses données, ses pages, ses gardes, et ce qu'il dit de vrai.",
  suite: "Le lendemain, une charrette entre dans la cour. Trente-neuf malles. Tison les ouvre toutes : elles sont vides. « Évidemment, dit Solfatare en accrochant son chapeau, au clou de la chambre douze. C'est pour les prochaines lettres. Tu as encore beaucoup de choses à me raconter. »"
};
