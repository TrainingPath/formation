/* Leçon 20 — « Un château avant ce soir », épisode 20 : la liste des tâches, du modèle au template, chacun la sienne.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "À faire avant l'aube",
  decor: "bientot-liste",
  decorFin: "bientot-manteaux",
  avant: "Le capitaine Éteignoir a une invitation, écrite par Tison lui-même. À l'aube, il entrera, et il visitera le château. Toutes les chambres.",
  debut: "« À l'aube, soit », a dit le capitaine, et il s'est assis sur une borne. Il reste deux heures. « Une liste, dit M. Ménage. Quand tout s'écroule, il faut une liste. Chacun la sienne, on coche, on avance. » Tu connais toutes les pièces. Il n'y a plus qu'à les assembler.",
  but: "Monte la liste des choses à faire, et que chacun fasse la sienne.",
  etapes: [
    {
      type: "ordonner",
      recit: "Dehors, trois cents hommes jouent aux cartes. Dedans, tout le monde parle en même temps. « Dans l'ordre ! » crie Tison, debout sur la soupière. Pour une fois, on l'écoute.",
      demande: "Dans quel ordre monte-t-on l'application ?",
      morceaux: ["décrire le modèle Tache", "makemigrations, puis migrate", "écrire les vues", "leur donner des adresses", "faire les templates", "lancer les tests"],
      indices: [
        "On commence par ce qu'on veut garder.",
        "La recette, puis la pioche : la base doit exister avant qu'on la lise.",
        "Ensuite, on suit le chemin : la logique, l'adresse, la page. Et l'on vérifie avant d'ouvrir."
      ],
      reussite: "Six étapes, vingt leçons. Tu n'as plus besoin de réfléchir à chacune : tes mains savent. M. Ménage te passe les outils avant que tu les demandes.",
      trouve: "Modèle, migrations, vues, adresses, templates, tests : c'est toujours le même assemblage."
    },
    {
      type: "toucher", code: true,
      recit: "Solfatare coche une ligne. La page se recharge : la case est vide. Elle recoche. Vide. « Votre liste est distraite », dit-elle. La vue avait pourtant l'air bien faite.",
      demande: "Touche la ligne à corriger.",
      montre: ["@login_required", "def basculer(request, id):", "    tache = get_object_or_404(Tache, id=id, utilisateur=request.user)", "    tache.faite = not tache.faite", "    tache.refresh_from_db()", "    return redirect(\"liste\")"],
      choix: [
        { t: "tache = get_object_or_404(Tache, id=id, utilisateur=request.user)", non: "Celle-là est très bien : la bonne tâche, la bonne personne, ou un 404." },
        { t: "tache.faite = not tache.faite", non: "<code>not</code> inverse : cochée devient décochée, et l'inverse. C'est bien ce qu'on veut." },
        { t: "tache.refresh_from_db()", oui: true },
        { t: "return redirect(\"liste\")", non: "Après une action, on redirige. Rien à redire." }
      ],
      preuve: { lang: "django", corrige: "tache.save()", sortie: "avant : False\naprès : True", dans: ["# visite/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Tache(models.Model):", "    texte = models.CharField(max_length=200)", "    faite = models.BooleanField(default=False)", "    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE)", "# visite/views.py", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse", "from django.shortcuts import get_object_or_404, redirect", "from .models import Tache", "def liste(request): return HttpResponse(\"\")", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"\", views.liste, name=\"liste\"), path(\"<int:id>/basculer/\", views.basculer)]", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from visite.models import Tache", "u = User.objects.create_user(\"solfatare\"); Tache.objects.create(texte=\"Fermer les volets\", utilisateur=u)", "c = Client(); c.force_login(u)", "print(\"avant :\", Tache.objects.get().faite); c.get(\"/1/basculer/\"); print(\"après :\", Tache.objects.get().faite)"] },
      indices: [
        "Le changement se fait. Puis il se perd. À quel moment ?",
        "Modifier l'objet ne suffit pas : il faut le confier à Tantôt.",
        "Une ligne va <em>relire</em> le registre, au lieu d'y <em>écrire</em>."
      ],
      reussite: "Tu remplaces par <code>save()</code>. Elle coche. La coche reste. « Fermer les volets : fait », lit-elle. Il y a une autre ligne, juste en dessous. Elle la cache avec sa manche.",
      trouve: "Changer un objet, puis <code>save()</code>. Tant qu'on n'a pas enregistré, la base n'en sait rien."
    },
    {
      type: "toucher", code: true,
      recit: "Une nouvelle tâche s'ajoute par le formulaire : <code>texte</code>, nettoyé, et pas de ligne vide. Mais à qui est-elle ? La vue l'écrit au moment de créer.",
      demande: "Quelle ligne range la tâche dans la bonne liste ?",
      montre: ["@login_required", "def creer(request):", "    if request.method == \"POST\":", "        texte = request.POST.get(\"texte\", \"\").strip()", "        if texte:", "            @", "        return redirect(\"liste\")", "    return render(request, \"visite/creer.html\")"],
      choix: [
        { t: "Tache.objects.create(texte=texte)", non: "À personne ? Le registre refuse : une tâche a toujours quelqu'un au bout du fil." },
        { t: "Tache.objects.create(texte=texte, utilisateur=request.POST[\"qui\"])", non: "Tu demandes au visiteur qui il est, et tu le crois ? C'est exactement ce qu'Esbroufe attendait." },
        { t: "Tache.objects.create(texte=texte, utilisateur=request.user)", oui: true }
      ],
      preuve: { lang: "django", sortie: "tison : Repeindre la façade", dans: ["# visite/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Tache(models.Model):", "    texte = models.CharField(max_length=200)", "    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE)", "# visite/views.py", "from django.contrib.auth.decorators import login_required", "from django.http import HttpResponse", "from django.shortcuts import redirect, render", "from .models import Tache", "def liste(request): return HttpResponse(\"\")", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"\", views.liste, name=\"liste\"), path(\"nouvelle/\", views.creer)]", "# visite/templates/visite/creer.html", "{% csrf_token %}", "# console", "from django.contrib.auth.models import User", "from django.test import Client", "from visite.models import Tache", "c = Client(); c.force_login(User.objects.create_user(\"tison\"))", "for t in [\"  Repeindre la façade \", \"   \"]: c.post(\"/nouvelle/\", {\"texte\": t})", "print(\"\\n\".join(f\"{t.utilisateur.username} : {t.texte}\" for t in Tache.objects.all()))"] },
      indices: [
        "Le modèle a un lien vers un utilisateur, et ce lien est obligatoire.",
        "Le château sait déjà qui est connecté. Inutile de le demander.",
        "C'est rangé dans la demande : <code>request.</code>, puis un mot de quatre lettres."
      ],
      reussite: "Tison écrit trois lignes. Repeindre la façade. Vider le vase. Il hésite, il se penche, il écrit la troisième en tout petit. Lui qui écrit toujours si gros.",
      trouve: "À la création, on relie l'objet à <code>request.user</code>. Jamais à un nom envoyé par le visiteur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la page elle-même. Et là, attention : ces listes sont privées. Chacun ne doit lire que la sienne. Cette nuit, plus que jamais.",
      demande: "En deux lignes : dans <code>taches</code>, celles de l'utilisateur connecté, les plus récentes (<code>date_creation</code>) d'abord. Puis rapporte <code>visite/liste.html</code>, avec <code>taches</code>.",
      montre: ["@login_required", "def liste(request):", "    @"],
      reponses: ["taches = Tache.objects.filter(utilisateur=request.user).order_by(\"-date_creation\")\nreturn render(request, \"visite/liste.html\", {\"taches\": taches})"],
      faux: [
        { t: "taches = Tache.objects.order_by(\"-date_creation\")\nreturn render(request, \"visite/liste.html\", {\"taches\": taches})", non: "Tout le monde lit tout ! Tu refermes la page d'un coup sec. Garde celles de <code>request.user</code>." },
        { t: "taches = Tache.objects.filter(utilisateur=request.user).order_by(\"date_creation\")\nreturn render(request, \"visite/liste.html\", {\"taches\": taches})", non: "Les plus vieilles en haut. Il manque un petit signe, dans le tri." },
        { t: "taches = Tache.objects.filter(utilisateur=request.user).order_by(\"-date_creation\")\nreturn render(request, \"visite/liste.html\")", non: "Tu as la liste en main, et le plateau est vide. Pose-la dessus." },
        { t: "taches = Tache.objects.get(utilisateur=request.user)\nreturn render(request, \"visite/liste.html\", {\"taches\": taches})", non: "<code>get</code> n'en veut qu'une, et il y en a plusieurs. Tantôt fait la tête." }
      ],
      preuve: { lang: "django", page: true, sortie: "<h1>À faire avant l'aube</h1>\n<ul>\n<li>[ ] Vider la soupière</li>\n<li>[x] Vérifier la grille</li>\n<li>[x] Fermer la porte de la cave</li>\n</ul>", dans: ["# visite/models.py", "from django.contrib.auth.models import User", "from django.db import models", "class Tache(models.Model):", "    texte = models.CharField(max_length=200)", "    faite = models.BooleanField(default=False)", "    date_creation = models.DateTimeField()", "    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE)", "# visite/views.py", "from django.contrib.auth.decorators import login_required", "from django.shortcuts import render", "from .models import Tache", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"\", views.liste)]", "# visite/templates/visite/liste.html", "<h1>À faire avant l'aube</h1>", "<ul>", "{% for t in taches %}<li>{% if t.faite %}[x]{% else %}[ ]{% endif %} {{ t.texte }}</li>", "{% endfor %}</ul>", "# console", "import datetime", "from django.contrib.auth.models import User", "from django.test import Client", "from visite.models import Tache", "toi, autre = [User.objects.create_user(n) for n in (\"toi\", \"autre\")]", "for i, (t, f, u) in enumerate([(\"Fermer la porte de la cave\", 1, toi), (\"(ne regarde pas)\", 0, autre), (\"Vérifier la grille\", 1, toi), (\"Vider la soupière\", 0, toi)]): Tache.objects.create(texte=t, faite=f, utilisateur=u, date_creation=datetime.datetime(2027, 1, 15, 4, i, tzinfo=datetime.UTC))", "c = Client(); c.force_login(toi)", "print(\"\\n\".join(l for l in c.get(\"/\").content.decode().split(\"\\n\") if l.strip()))"] },
      indices: [
        "Filtrer, trier, puis servir.",
        "Le filtre compare le champ <code>utilisateur</code> à celui qui demande. Le tri à l'envers prend un signe moins.",
        "La seconde ligne, tu l'as écrite dix fois : <code>render</code>, avec un plateau."
      ],
      reussite: "Chacun sa page, chacun sa plume. On coche, on court, on cloue. Pendant une heure, ce château est un vrai château."
    }
  ],
  fin: "De la salle du trône, toi, tu vois toutes les listes. Sur celle de Solfatare, il reste une ligne : « Dire la vérité à Tison. » Sur celle de Tison, une seule aussi : « Dire la vérité à Grand-mère. » Tu n'as le droit d'en parler ni à l'un, ni à l'autre.",
  acquis: "Tu sais monter une application entière, du modèle à la page, où chacun ne voit que ce qui est à lui.",
  suite: "La porte de la chambre douze s'ouvre. « Entrez », dit Solfatare. Elle déboutonne un manteau. Puis un autre. Cinq, six, sept manteaux sur le plancher, et le chapeau par-dessus. Et puis plus rien. Il n'y a personne dedans. Le tas éternue, tout petit."
};
