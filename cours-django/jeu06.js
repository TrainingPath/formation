/* Leçon 6 — « Un château avant ce soir », épisode 6 : le formulaire, le jeton CSRF, request.POST.get, Post-Redirect-Get.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Une lettre qu'elle n'a pas écrite",
  decor: "bientot-cuisine",
  decorFin: "bientot-carrosse",
  avant: "Un billet vient d'arriver en cuisine, signé Solfatare : « Jetez la soupière par la fenêtre. » Dans la soupière, il y a Tison.",
  debut: "Le cuisinier a déjà ouvert la fenêtre. « Un ordre est un ordre. » Tu attrapes une anse, lui l'autre. « Mais elle n'a rien écrit ! Elle est dans l'escalier, je l'entends ! » <em>Toc, toc, toc.</em> Il relit le billet. « Pourtant, c'est son nom. »",
  but: "Fais en sorte que personne n'écrive plus à la place d'un autre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Montrez-moi comment vous lisez les ordres. » Un formulaire, deux cases. Tu écris « la soupe » dans la première et « au salon » dans la seconde. Le cuisinier plisse les yeux.",
      demande: "Que lit-il ?",
      montre: ["# visite/templates/visite/ordres.html", "<form method=\"post\">", "  {% csrf_token %}", "  <input name=\"quoi\">", "  <input name=\"ou\">", "</form>", "# visite/views.py", "def ordres(request):", "    if request.method == \"POST\":", "        quoi = request.POST.get(\"quoi\", \"rien\")", "        lieu = request.POST.get(\"lieu\", \"par la fenêtre\")", "        return HttpResponse(f\"{quoi}, {lieu}\")"],
      reponses: ["la soupe, par la fenêtre"],
      faux: [
        { t: "la soupe, au salon", non: "Ce serait logique. Mais compare le <code>name</code> de la seconde case avec le mot que la vue réclame." },
        { t: "rien, par la fenêtre", non: "La première case s'appelle bien <code>quoi</code>, des deux côtés. Celle-là arrive." },
        { t: "quoi, lieu", non: "Ce sont les noms des tiroirs. On te demande ce qu'il y a dedans." }
      ],
      preuve: { lang: "django", dans: ["# visite/views.py", "from django.http import HttpResponse", "from django.shortcuts import render", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"ordres/\", views.ordres)]", "@", "    return render(request, \"visite/ordres.html\")", "# console", "lire(\"POST /ordres/ quoi=la soupe&ou=au salon\")"] },
      indices: [
        "Le <code>name</code> d'une case est la clé sous laquelle elle arrive.",
        "<code>.get(clé, défaut)</code> : si la clé manque, c'est le défaut qui sort.",
        "La vue cherche <code>lieu</code>. Dans le formulaire, personne ne s'appelle comme ça."
      ],
      reussite: "« La soupe, par la fenêtre. C'est toujours par la fenêtre, avec elle. » Voilà pourquoi il fait si froid dans cette cuisine. Tu renommes la case. Il referme les volets.",
      trouve: "Le <code>name</code> d'un champ est sa clé dans <code>request.POST</code>. <code>.get(clé, défaut)</code> ne plante jamais."
    },
    {
      type: "toucher", code: true,
      recit: "Le faux billet, lui, vient de dehors : quelqu'un a copié le formulaire, chez lui, et l'a envoyé au nom de Solfatare. Django connaît la parade : un jeton secret, comme un ticket de vestiaire, glissé dans chaque vrai formulaire.",
      demande: "Quelle ligne met le ticket dans le formulaire ?",
      montre: ["<form method=\"post\">", "  @", "  <input name=\"quoi\">", "</form>"],
      choix: [
        { t: "{% csrf_token %}", oui: true },
        { t: "{{ csrf_token }}", non: "Le ticket s'affiche en toutes lettres au milieu de la page, et n'est pas renvoyé avec le reste. 403." },
        { t: "<input type=\"hidden\" name=\"ticket\" value=\"secret\">", non: "Un ticket que tu as inventé, Django ne le reconnaît pas. 403." }
      ],
      preuve: { lang: "django-html", sortie: "Bien, madame.", dans: ["# visite/views.py", "from django.http import HttpResponse", "from django.shortcuts import render", "def ordres(request): return HttpResponse(\"Bien, madame.\") if request.method == \"POST\" else render(request, \"visite/ordres.html\")", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"ordres/\", views.ordres)]", "# visite/templates/visite/ordres.html", "@", "# console", "visiter(\"POST /ordres/ quoi=soupe\")"] },
      indices: [
        "C'est une balise de Django, pas une valeur à afficher.",
        "Une balise s'écrit avec des accolades et des pourcents.",
        "Falsification de requête entre sites, en anglais, cela fait quatre initiales."
      ],
      reussite: "Un nouveau billet arrive aussitôt : « Et les rideaux aussi. » Pas de ticket. 403, interdit. Le papier retombe tout seul dans la cheminée. Le cuisinier lâche l'anse.",
      trouve: "<code>{% csrf_token %}</code> dans <em>tout</em> formulaire <code>post</code>. Sans son jeton, l'envoi est refusé : 403."
    },
    {
      type: "toucher", code: true,
      recit: "La vraie Solfatare commande sa soupe, une toute petite, dit-elle. Puis elle s'impatiente et appuie sur « actualiser ». Le navigateur refait sa dernière demande, telle quelle. Une deuxième soupe arrive. Puis une troisième.",
      demande: "Quelle ligne empêche la soupe de se multiplier ?",
      montre: ["def cuisine(request):", "    if request.method == \"POST\":", "        SOUPES.append(request.POST.get(\"quoi\", \"\"))", "        @", "    return render(request, \"visite/cuisine.html\", {\"soupes\": SOUPES})"],
      choix: [
        { t: "return HttpResponse(\"C'est parti !\")", non: "La dernière demande reste l'envoi du formulaire. « Actualiser » le renvoie, et voilà la suivante." },
        { t: "SOUPES.clear()", non: "Plus aucune soupe. Elle regarde son assiette vide, et elle soupire : la flamme de la bougie se couche." },
        { t: "return redirect(\"cuisine\")", oui: true }
      ],
      preuve: { lang: "django", sortie: "Soupes servies : 1", dans: ["# visite/views.py", "from django.http import HttpResponse", "from django.shortcuts import redirect, render", "SOUPES = []", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"cuisine/\", views.cuisine, name=\"cuisine\")]", "# visite/templates/visite/cuisine.html", "<form method=\"post\">{% csrf_token %}<input name=\"quoi\"></form>", "# console", "import contextlib, io", "from visite import views", "with contextlib.redirect_stdout(io.StringIO()): visiter(\"POST /cuisine/ quoi=soupe\", \"ACTUALISER\", \"ACTUALISER\")", "print(\"Soupes servies :\", len(views.SOUPES))"] },
      indices: [
        "Il faut que la <em>dernière</em> demande du navigateur soit une simple visite.",
        "Après l'envoi, on ne répond pas : on envoie ailleurs.",
        "Tu l'as déjà fait avec le cordon de la sonnette."
      ],
      reussite: "Elle actualise, elle actualise. Une seule soupe. « Parfaite », dit-elle, et elle en laisse les neuf dixièmes. Pour quelqu'un de cette taille, c'est étrange.",
      trouve: "Après un envoi réussi, <code>redirect</code> : envoyer, rediriger, afficher. Recharger ne refait que la visite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et maintenant, la boîte aux lettres que tu lui as promise. Elle attend devant, une enveloppe à la patte. L'enveloppe est toute petite, et écrite en minuscules, elle qui parle si fort.",
      demande: "Si c'est un <code>POST</code> : ajoute à <code>LETTRES</code> le champ <code>texte</code>, ou un texte vide s'il manque, puis renvoie vers <code>boite</code>.",
      montre: ["def boite(request):", "    @", "    return render(request, \"visite/boite.html\")"],
      reponses: ["if request.method == \"POST\":\n    LETTRES.append(request.POST.get(\"texte\", \"\"))\n    return redirect(\"boite\")", "if request.method == \"POST\":\n    texte = request.POST.get(\"texte\", \"\")\n    LETTRES.append(texte)\n    return redirect(\"boite\")"],
      faux: [
        { t: "if request.method == \"POST\":\n    LETTRES.append(request.POST[\"texte\"])\n    return redirect(\"boite\")", non: "Avec les crochets, si le champ manque, tout s'arrête. Demande-le avec un défaut." },
        { t: "if request.method == \"POST\":\n    LETTRES.append(request.POST.get(\"texte\", \"\"))", non: "La lettre tombe. Mais si elle actualise, il en tombe une autre. Il manque le renvoi." },
        { t: "if request.method == \"POST\":\n    LETTRES.append(request.GET.get(\"texte\", \"\"))\n    return redirect(\"boite\")", non: "Une boîte pleine de lettres blanches. <code>request.GET</code>, c'est ce qui est écrit dans l'adresse." },
        { t: "LETTRES.append(request.POST.get(\"texte\", \"\"))\nreturn redirect(\"boite\")", non: "Rien qu'en passant devant, on poste une lettre blanche, et l'on tourne en rond. Commence par regarder la méthode." }
      ],
      preuve: { lang: "django", sortie: "<p>Glissez votre lettre.</p>\n→ /boite/\n→ /boite/\n['Mon petit,', '']", dans: ["# visite/views.py", "from django.shortcuts import redirect, render", "LETTRES = []", "@", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"boite/\", views.boite, name=\"boite\")]", "# visite/templates/visite/boite.html", "<p>Glissez votre lettre.</p>", "{% if 0 %}{% endif %}{% csrf_token %}", "# console", "from visite import views", "visiter(\"GET /boite/\", \"POST /boite/ texte=Mon petit,\", \"POST /boite/ autre=1\")", "print(views.LETTRES)"] },
      indices: [
        "D'abord un <code>if</code> sur <code>request.method</code>, puis deux lignes décalées.",
        "La première ajoute à la liste ce que rend <code>request.POST.get(…)</code>, avec sa valeur de secours.",
        "La seconde envoie vers la route <code>boite</code>."
      ],
      reussite: "L'enveloppe tombe, avec un petit bruit de papier. « Il la lira ? — Il la lira », dis-tu à voix haute, tourné vers la soupière."
    }
  ],
  fin: "Tison lit la lettre au fond de sa soupière, avec une bougie. « <em>Mon petit. Ta maison est charmante. J'ai un peu froid. Viens quand tu pourras.</em> » Il la plie en quatre, puis en huit. Il ne dit rien pendant un long moment. Ce n'est pas son genre.",
  acquis: "Tu sais recevoir un formulaire : le jeton, la lecture prudente, et le renvoi après l'envoi.",
  suite: "Au dos du faux billet, un cachet de cire, une lettre en boucles : <em>E</em>. Et dans la cour, des roues. Un carrosse, trois montres en or, un rire de théâtre. « Grand-mère ! Cousin Tison ! C'est Esbroufe ! Faites-moi <em>tout</em> visiter ! »"
};
