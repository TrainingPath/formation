/* Leçon 17 — « Un château avant ce soir », épisode 17 : autorisation, HttpResponseForbidden, user_passes_test.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "De-Quel-Droit",
  decor: "bientot-porte",
  decorFin: "bientot-liste",
  avant: "Qui-Va-Là demande un nom et un mot de passe à tout le monde. Esbroufe a donné les siens, les vrais. Et il vient d'ouvrir la porte de Solfatare, à trois heures du matin.",
  debut: "« Il s'est présenté ! proteste Qui-Va-Là. Je l'ai <em>reconnu</em> ! » Et c'est vrai. M. Ménage soulève l'autre drap. La seconde armure a un sourcil levé, peint sur le casque. « <em>De quel droit ?</em> dit-elle. — Voilà, soupire M. Ménage. C'était l'autre question. »",
  but: "Que chacun n'ouvre que sa propre porte.",
  etapes: [
    {
      type: "toucher",
      recit: "Esbroufe est dans le couloir, une patte en l'air. On sait très bien qui il est. Il est connecté, inscrit, vérifié. Mais cette chambre n'est pas la sienne.",
      demande: "Que faut-il lui répondre ?",
      choix: [
        { t: "Le renvoyer à l'entrée, pour qu'il se connecte", non: "Il l'est déjà. Il redonnerait son nom, le même, et reviendrait ici." },
        { t: "404 : cette chambre n'existe pas", non: "On le fait parfois, pour cacher. Mais il a déjà la patte sur la poignée. Il existe une réponse plus franche." },
        { t: "403 : on sait qui tu es, et c'est non", oui: true }
      ],
      indices: [
        "« Qui es-tu ? » a déjà sa réponse. C'est « as-tu le droit ? » qu'on demande.",
        "Trois nombres voisins : connecte-toi, interdit, introuvable.",
        "C'est le nombre qu'a reçu le faux billet, le jour de la soupière."
      ],
      reussite: "« 403 », articule De-Quel-Droit, avec une évidente gourmandise. Elle attendait cela depuis la fabrique. Esbroufe retire sa patte. Il n'a pas du tout l'air de quelqu'un qu'on dérange.",
      trouve: "Authentification : <em>qui es-tu ?</em> Autorisation : <em>as-tu le droit ?</em> Connecté, mais pas autorisé : 403."
    },
    {
      type: "toucher", code: true,
      recit: "Comment a-t-il fait ? Il n'a rien forcé. Il était sur sa page, <code>/chambres/13/</code>. Dans l'adresse, il a effacé le 3 et tapé un 2. C'est tout. Et la vue, bien obéissante, a ouvert.",
      demande: "Quelle condition faut-il mettre dans le trou ?",
      montre: ["@login_required", "def ouvrir(request, numero):", "    chambre = get_object_or_404(Chambre, numero=numero)", "    @", "        return HttpResponseForbidden(\"De quel droit ?\")", "    return HttpResponse(f\"La chambre {numero} s'ouvre.\")"],
      choix: [
        { t: "if not request.user.is_authenticated:", non: "Il <em>est</em> connecté. Qui-Va-Là s'en est occupée, deux lignes plus haut." },
        { t: "if chambre.occupant != request.user:", oui: true },
        { t: "if numero == 12:", non: "Même Solfatare ne peut plus rentrer chez elle. Et la chambre de Basile, alors ?" }
      ],
      preuve: { lang: "django", sortie: "Esbroufe, 12 : 403\nEsbroufe, 13 : 200\nSolfatare, 12 : 200\nSolfatare, 13 : 403", dans: ["# visite/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Chambre(models.Model):", "    numero = models.IntegerField()", "    occupant = models.ForeignKey(User, on_delete=models.CASCADE)", "# visite/views.py", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse, HttpResponseForbidden", "from django.shortcuts import get_object_or_404", "from .models import Chambre", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"chambres/<int:numero>/\", views.ouvrir)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from visite.models import Chambre", "gens = {nom: User.objects.create_user(nom) for nom in (\"Esbroufe\", \"Solfatare\")}", "Chambre.objects.create(numero=12, occupant=gens[\"Solfatare\"]); Chambre.objects.create(numero=13, occupant=gens[\"Esbroufe\"])", "for nom, u in gens.items():", "    c = Client(); c.force_login(u)", "    for n in (12, 13): print(f\"{nom}, {n} : {c.get(f'/chambres/{n}/').status_code}\")"] },
      indices: [
        "Le numéro vient du visiteur : il peut y écrire ce qu'il veut.",
        "Il faut comparer deux personnes : celle à qui est la chambre, et celle qui demande.",
        "<code>request.user</code>, c'est celle qui demande."
      ],
      reussite: "« De quel droit ? » répond maintenant la porte, à tous ceux qui changent un chiffre. Une condition, une seule. Tu te demandes combien d'autres portes n'en ont pas.",
      trouve: "Ne jamais croire l'identifiant reçu : on compare le propriétaire et <code>request.user</code>, dans la vue, avant d'agir."
    },
    {
      type: "toucher", code: true,
      recit: "La porte secrète de la cave, maintenant. Elle est inscrite dans les adresses, au vu de tous. Seul le personnel, <code>is_staff</code>, devrait pouvoir la manœuvrer. Esbroufe regarde ses griffes. « À propos de cette porte… », commence-t-il.",
      demande: "Quelle ligne placer au-dessus de la vue ?",
      montre: ["@", "def porte_secrete(request):", "    return HttpResponse(\"La porte glisse sans un bruit.\")"],
      choix: [
        { t: "@user_passes_test(lambda u: u.is_staff)", oui: true },
        { t: "@login_required", non: "N'importe qui avec un compte passerait. Un invité a un compte." },
        { t: "# réservé au personnel", non: "Un petit mot sur la porte. Un Souffleur sait lire, et cela ne l'arrêtera pas." }
      ],
      preuve: { lang: "django", sortie: "invité : 302\npersonnel : 200", dans: ["# visite/views.py", "from django.contrib.auth.decorators import login_required, user_passes_test", "from django.http import HttpResponse", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"porte/\", views.porte_secrete)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "for nom, staff in [(\"invité\", False), (\"personnel\", True)]:", "    c = Client(); c.force_login(User.objects.create_user(nom, is_staff=staff))", "    print(nom, \":\", c.get(\"/porte/\").status_code)"] },
      indices: [
        "Il faut plus qu'un compte : il faut appartenir au personnel.",
        "Un décorateur peut recevoir une petite question, à laquelle l'utilisateur répond vrai ou faux.",
        "La question est écrite en une ligne, avec <code>lambda</code>."
      ],
      reussite: "« C'est moi qui l'avais percée, dit Esbroufe, très vite. Pour qu'elle ait une sortie. Et c'est par là qu'il est entré, avec ses joues. » Il avale sa salive. « Je n'en dors plus. »",
      trouve: "Un décorateur peut exiger plus qu'un compte : <code>@user_passes_test(…)</code>, <code>@permission_required(…)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tison sort du seau à parapluies, furieux, et ne sait plus contre qui. Reste une porte ouverte : les malles. N'importe qui, avec un compte, peut vider celle d'un autre. Il suffit de deviner son numéro.",
      demande: "En trois lignes : prends dans <code>malle</code> la <code>Malle</code> d'<code>id</code> demandé, ou 404. Si son <code>proprietaire</code> n'est pas l'utilisateur, rapporte un refus <code>\"De quel droit ?\"</code>.",
      montre: ["@login_required", "def vider(request, id):", "    @", "    malle.delete()", "    return redirect(\"cave\")"],
      reponses: ["malle = get_object_or_404(Malle, id=id)\nif malle.proprietaire != request.user:\n    return HttpResponseForbidden(\"De quel droit ?\")", "malle = get_object_or_404(Malle, id=id)\nif request.user != malle.proprietaire:\n    return HttpResponseForbidden(\"De quel droit ?\")", "malle = get_object_or_404(Malle, id=id)\nif not malle.proprietaire == request.user:\n    return HttpResponseForbidden(\"De quel droit ?\")", "malle = get_object_or_404(Malle, pk=id)\nif malle.proprietaire != request.user:\n    return HttpResponseForbidden(\"De quel droit ?\")"],
      faux: [
        { t: "malle = get_object_or_404(Malle, id=id)", non: "Elle existe, donc on la vide. La malle aux lettres vient de tomber dans le puits." },
        { t: "malle = get_object_or_404(Malle, id=id)\nif malle.proprietaire == request.user:\n    return HttpResponseForbidden(\"De quel droit ?\")", non: "Tu refuses la propriétaire, et tu laisses faire tous les autres. Regarde le signe." },
        { t: "malle = get_object_or_404(Malle, id=id)\nif malle.proprietaire != request.user:\n    HttpResponseForbidden(\"De quel droit ?\")", non: "De-Quel-Droit ouvre la bouche, et rien ne sort. Elle n'a pas <em>rapporté</em> son refus, et la malle est vidée." },
        { t: "malle = Malle.objects.get(id=id)\nif malle.proprietaire != request.user:\n    return HttpResponseForbidden(\"De quel droit ?\")", non: "Avec une malle qui n'existe pas, Tantôt se fâche, et la page tombe. Prends celle qui répond 404." }
      ],
      preuve: { lang: "django", sortie: "Esbroufe, malle 1 : 403\nEsbroufe, malle 40 : 404\nSolfatare, malle 1 : 302\nmalles : 0", dans: ["# visite/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Malle(models.Model): proprietaire = models.ForeignKey(User, on_delete=models.CASCADE)", "# visite/views.py", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse, HttpResponseForbidden", "from django.shortcuts import get_object_or_404, redirect", "from .models import Malle", "def cave(request): return HttpResponse(\"\")", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"malles/<int:id>/vider/\", views.vider), path(\"cave/\", views.cave, name=\"cave\")]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from visite.models import Malle", "gens = {nom: User.objects.create_user(nom) for nom in (\"Esbroufe\", \"Solfatare\")}", "Malle.objects.create(proprietaire=gens[\"Solfatare\"])", "for nom, n in [(\"Esbroufe\", 1), (\"Esbroufe\", 40), (\"Solfatare\", 1)]:", "    c = Client(); c.force_login(gens[nom])", "    print(f\"{nom}, malle {n} : {c.get(f'/malles/{n}/vider/').status_code}\")", "print(\"malles :\", Malle.objects.count())"] },
      indices: [
        "La même garde que pour la chambre, plus la première ligne : trouver, ou 404.",
        "Un raccourci fait les deux d'un coup : <code>get_object_or_404(…)</code>, avec le modèle et l'<code>id</code>.",
        "Puis un <code>if</code> qui compare deux personnes, et un <code>return</code> avec la réponse interdite."
      ],
      reussite: "Esbroufe essaie aussitôt. 403. Il essaie la malle 40, celle qui n'existe pas. 404. Il hoche la tête, ouvre son carnet, et raye une ligne."
    }
  ],
  fin: "« Dix-sept sur dix-sept. » Son carnet est une liste : le livre d'or, le faux billet, la porte, le bouton rouge… Toutes les failles, une par une. « Si moi, j'entrais, eux aussi. Je ne pouvais pas la cacher chez moi. J'habite une cheminée. Et je la loue. »",
  acquis: "Tu sais distinguer reconnaître quelqu'un et lui donner un droit, et le vérifier avant d'agir.",
  suite: "Trois montres, qui ne marchent pas. Un carrosse, à rendre mardi. Tison ne sait plus où ranger sa colère. « Et <em>eux</em> ? demandes-tu. — Ils ont un carnet de commandes, dit Esbroufe. Ouvert à tous. Mais il faut parler leur langue. Elle n'est pas jolie. »"
};
