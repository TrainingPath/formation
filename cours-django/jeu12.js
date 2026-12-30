/* Leçon 12 — « Un château avant ce soir », épisode 12 : forms.Form, ModelForm, is_valid, cleaned_data, clean_<champ>.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "L'homme aux grandes joues",
  decor: "bientot-grille",
  decorFin: "bientot-souffle",
  avant: "On a voulu supprimer la chambre de Solfatare. On a soufflé ses bougies. Et le palais du Nord, d'où elle dit venir, n'a jamais existé.",
  debut: "À la grille, un homme en gris, très poli, avec des joues énormes. « Bonnehaleine, marchand de bougies. Je cherche une dame. Assez grande. » Dans le porte-parapluies, Tison s'étrangle : « Un <em>Souffleur</em> ! Ils éteignent les dragons, et vendent la flamme en bouteille ! »",
  but: "Ne laisse entrer aucun Souffleur.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Rester poli, et vérifier. Loquet tend à l'homme un formulaire, un vrai : Django le dessine et le contrôle tout seul. L'homme écrit son nom, douze lettres. En face de « joues », il écrit « raisonnables ».",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class VisiteurForm(forms.Form):", "    nom = forms.CharField(max_length=12)", "    joues = forms.IntegerField()", "    parapluie = forms.BooleanField(required=False)", "# console", "form = VisiteurForm({\"nom\": \"Bonnehaleine\", \"joues\": \"raisonnables\"})", "print(form.is_valid())", "for champ in form.errors:", "    print(champ)"],
      reponses: ["False\njoues"],
      faux: [
        { t: "True", non: "« Raisonnables », ce n'est pas un nombre. Le champ <code>joues</code> n'en démord pas." },
        { t: "False\njoues\nparapluie", non: "Il n'a rien dit du parapluie, et c'est son droit : <code>required=False</code>." },
        { t: "False\nnom\njoues", non: "Douze lettres, douze au plus : son nom passe tout juste." }
      ],
      preuve: { lang: "django", dans: ["# console", "from visite.forms import VisiteurForm", "# visite/forms.py", "from django import forms", "@"] },
      indices: [
        "Chaque champ vérifie ce qui le regarde. Prends-les un par un.",
        "<code>IntegerField</code> veut un nombre entier.",
        "Une seule erreur : la première ligne dit donc non, la seconde dit où."
      ],
      reussite: "« <em>Saisissez un nombre entier</em> », répond le formulaire, en rouge, juste à côté de la case. L'homme sourit. Ses joues, elles, ne sourient pas : elles <em>gonflent</em>.",
      trouve: "Un <code>Form</code> vérifie chaque champ selon ses règles. <code>is_valid()</code> dit oui ou non, <code>errors</code> dit où."
    },
    {
      type: "ordonner", code: true,
      recit: "Il va recommencer. La consigne du valet est tombée par terre, en quatre morceaux. Si tout est bon, on inscrit, et l'on renvoie au hall. Sinon, la page revient, avec ses erreurs.",
      demande: "Range la consigne.",
      montre: ["def grille(request):", "    form = VisiteurForm()", "    if request.method == \"POST\":", "        @", "    return render(request, \"visite/grille.html\", {\"form\": form})"],
      morceaux: ["        form = VisiteurForm(request.POST)", "        if form.is_valid():", "            form.save()", "            return redirect(\"hall\")"],
      preuve: { lang: "django", sortie: "Tour de joues : Saisissez un nombre entier.\n→ /hall/\ninscrits : Loquet", dans: ["# visite/models.py", "from django.db import models", "class Visiteur(models.Model):", "    nom = models.CharField(max_length=40)", "    joues = models.IntegerField()", "# visite/forms.py", "from django import forms", "from .models import Visiteur", "class VisiteurForm(forms.ModelForm):", "    joues = forms.IntegerField(error_messages={\"invalid\": \"Saisissez un nombre entier.\"})", "    class Meta: model = Visiteur; fields = [\"nom\", \"joues\"]", "# visite/views.py", "from django.http import HttpResponse", "from django.shortcuts import redirect, render", "from .forms import VisiteurForm", "def hall(request): return HttpResponse(\"Le hall.\")", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"grille/\", views.grille), path(\"hall/\", views.hall, name=\"hall\")]", "# visite/templates/visite/grille.html", "{% csrf_token %}{% for e in form.joues.errors %}Tour de joues : {{ e }}{% endfor %}", "# console", "from visite.models import Visiteur", "visiter(\"POST /grille/ nom=Bonnehaleine&joues=raisonnables\", \"POST /grille/ nom=Loquet&joues=9\")", "print(\"inscrits :\", \", \".join(v.nom for v in Visiteur.objects.all()))"] },
      indices: [
        "On remplit d'abord le formulaire avec ce qui a été envoyé.",
        "On n'inscrit personne avant d'avoir vérifié.",
        "Une fois inscrit, on redirige : ce sont les deux lignes les plus décalées."
      ],
      reussite: "La consigne tient debout. « Recommençons », dit l'homme, toujours souriant. Derrière lui, sur la route, il y a d'autres hommes en gris. Ils font semblant de regarder le paysage.",
      trouve: "Remplir avec <code>request.POST</code>, vérifier, <code>save()</code>, rediriger. Sinon, on réaffiche : les erreurs sont déjà dedans."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Cette fois, il écrit un nombre. « Vingt-six, dit-il. — Vingt-six de chaque côté ? — De chaque côté. » Loquet veut le tour complet. Ce qu'un visiteur envoie est toujours du texte. Ce que le formulaire a nettoyé, non.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["envoi = {\"joue\": \"26\"}", "form = JoueForm(envoi)          # joue = forms.IntegerField()", "form.is_valid()", "print(envoi[\"joue\"] * 2)", "print(form.cleaned_data[\"joue\"] * 2)"],
      reponses: ["2626\n52"],
      faux: [
        { t: "52\n52", non: "Dans <code>envoi</code>, « 26 » est entre guillemets. Un texte fois deux, c'est ce texte deux fois." },
        { t: "2626\n2626", non: "<code>cleaned_data</code> contient des valeurs vérifiées <em>et converties</em>. Le champ est un <code>IntegerField</code>." },
        { t: "52\n2626", non: "C'est l'inverse : le texte brut d'abord, la valeur nettoyée ensuite." }
      ],
      preuve: { lang: "django", dans: ["# visite/forms.py", "from django import forms", "class JoueForm(forms.Form): joue = forms.IntegerField()", "# console", "from visite.forms import JoueForm", "@"] },
      indices: [
        "En Python, multiplier un texte le répète.",
        "<code>cleaned_data</code> a transformé « 26 » en entier.",
        "Un entier fois deux, c'est un double."
      ],
      reussite: "Cinquante-deux centimètres. Loquet mesure les siennes, pour comparer : dix-neuf, et il en est fier. « Vous jouez de la trompette ? — De temps en temps », dit l'homme.",
      trouve: "Après <code>is_valid()</code>, on lit <code>form.cleaned_data</code> : vérifié, et converti au bon type. Jamais <code>request.POST</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il attend, la plume levée. Il ne te reste qu'une minute pour apprendre au formulaire ce qu'aucun champ ne sait : reconnaître un Souffleur. Une méthode <code>clean_</code>, suivie du nom du champ, ajoute ta propre règle.",
      demande: "Lis <code>joues</code> dans les données nettoyées. Au-dessus de 40, lève une <code>ValidationError</code> <code>\"Trop de souffle\"</code>. Sinon, rends la valeur.",
      montre: ["class VisiteurForm(forms.Form):", "    nom = forms.CharField(max_length=40)", "    joues = forms.IntegerField()", "", "    def clean_joues(self):", "        @"],
      reponses: ["joues = self.cleaned_data[\"joues\"]\nif joues > 40:\n    raise forms.ValidationError(\"Trop de souffle\")\nreturn joues", "if self.cleaned_data[\"joues\"] > 40:\n    raise forms.ValidationError(\"Trop de souffle\")\nreturn self.cleaned_data[\"joues\"]"],
      faux: [
        { t: "joues = self.cleaned_data[\"joues\"]\nif joues > 40:\n    raise forms.ValidationError(\"Trop de souffle\")", non: "Le Souffleur reste dehors. Mais les honnêtes gens perdent leurs joues : la méthode doit rendre la valeur." },
        { t: "joues = self.cleaned_data[\"joues\"]\nif joues > 40:\n    return \"Trop de souffle\"\nreturn joues", non: "Tu écris « Trop de souffle » à la place de ses joues, et tu le laisses entrer. Une erreur, ça se <em>lève</em>." },
        { t: "joues = request.POST[\"joues\"]\nif joues > 40:\n    raise forms.ValidationError(\"Trop de souffle\")\nreturn joues", non: "Ici, personne ne connaît <code>request</code>. Le formulaire a déjà nettoyé la valeur : elle est chez lui, dans <code>self</code>." },
        { t: "joues = self.cleaned_data[\"joues\"]\nif joues < 40:\n    raise forms.ValidationError(\"Trop de souffle\")\nreturn joues", non: "Tu refuses Loquet, et tu ouvres au Souffleur. Regarde bien le signe." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Loquet, 19 cm : entrez.\nBonnehaleine, 52 cm : Trop de souffle.", dans: ["# visite/forms.py", "from django import forms", "@", "# console", "from visite.forms import VisiteurForm", "for nom, joues in [(\"Loquet\", \"19\"), (\"Bonnehaleine\", \"52\")]:", "    form = VisiteurForm({\"nom\": nom, \"joues\": joues})", "    print(f\"{nom}, {joues} cm : \" + (f\"entrez.\" if form.is_valid() and form.cleaned_data[\"joues\"] == int(joues) else \", \".join(form.errors.get(\"joues\", [\"?\"])) + \".\"))"] },
      indices: [
        "Quatre lignes : lire, comparer, refuser, rendre.",
        "Lire : <code>self.cleaned_data[…]</code>. Refuser : <code>raise forms.ValidationError(…)</code>.",
        "La dernière ligne, pas décalée, rend la valeur avec <code>return</code>."
      ],
      reussite: "Il appuie sur « envoyer ». Tout le monde regarde la page. Elle réfléchit. Elle rougit."
    }
  ],
  fin: "« <em>Trop de souffle</em> », lit l'homme en gris. Il rit doucement. Puis il se penche, et souffle, à peine, sur la lanterne de Loquet. Elle s'éteint. « Belle grille, dit-il. Je reviendrai. Avec des amis. » Il réfléchit. « Trois cents. »",
  acquis: "Tu sais décrire un formulaire, laisser Django le vérifier, et y ajouter ta propre règle.",
  suite: "Solfatare a tout vu, de sa fenêtre. Cette nuit, le plafond n'arrête pas. <em>Toc, toc, toc</em> : elle va à la fenêtre. <em>Toc, toc, toc</em> : elle en revient. Et le matin, elle dit : « J'ai dormi comme une souche. » Le château, lui, ne se souvient de rien."
};
