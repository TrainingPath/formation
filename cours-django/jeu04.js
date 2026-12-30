/* Leçon 4 — « Un château avant ce soir », épisode 4 : le gabarit, ses trous, les filtres, la boucle, l'échappement.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Quarante portraits",
  decor: "bientot-galerie",
  decorFin: "bientot-ancetres",
  avant: "Solfatare a dormi dans la chambre douze, sur un plancher nu. Ce matin, elle veut voir les quarante portraits de famille que Tison lui a décrits. Il n'y en a pas un seul.",
  debut: "Six heures. M. Ménage apporte du papier peint, des ciseaux, et une idée. « Un <em>template</em>, monsieur. Une page de décor, avec des trous. On fabrique un seul cadre, et on y glisse quarante têtes. » Du fond d'un vase, Tison : « Je fais les têtes ! »",
  but: "Accroche une galerie avant le petit déjeuner.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Un essai, d'abord. » Il épingle un carton au-dessus de la porte. Entre doubles accolades, un trou. Après la barre verticale, un filtre. Tison a déjà peint trois têtes, et mis de la peinture partout.",
      demande: "Que lit-on sur le carton ?",
      montre: ["# visite/views.py", "def galerie(request):", "    return render(request, \"visite/galerie.html\", {", "        \"titre\": \"nos aïeux\",", "        \"portraits\": [\"Cratère\", \"Bitume\", \"Tante Scorie\"],", "    })", "# visite/templates/visite/galerie.html", "<p>{{ titre|upper }} : {{ portraits|length }}, dont {{ portraits.0 }}</p>"],
      reponses: ["NOS AÏEUX : 3, dont Cratère"],
      faux: [
        { t: "nos aïeux : 3, dont Cratère", non: "Le filtre <code>upper</code> passe juste avant l'affichage. Il parle fort." },
        { t: "NOS AÏEUX : 3, dont Bitume", non: "Une liste se compte à partir de zéro, ici aussi." },
        { t: "NOS AÏEUX : 13, dont Cratère", non: "<code>length</code> compte les éléments de la liste, pas les lettres." }
      ],
      preuve: { lang: "django", dans: ["# visite/views.py", "from django.shortcuts import render", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"galerie/\", views.galerie)]", "@", "# console", "lire(\"GET /galerie/\")"] },
      indices: [
        "Trois trous à remplir. Le reste de la phrase ne bouge pas.",
        "<code>upper</code> met en majuscules, <code>length</code> compte.",
        "<code>portraits.0</code>, c'est le premier de la liste."
      ],
      reussite: "Le carton est superbe. Il n'en reste que trente-sept à peindre. « Je peux en refaire un et changer le chapeau, propose Tison. — Fais ça. »",
      trouve: "<code>{{ x }}</code> affiche une valeur, <code>{{ x|filtre }}</code> la transforme juste avant. On entre dans une liste avec un point."
    },
    {
      type: "ordonner", code: true,
      recit: "Et s'il ne finit pas à temps ? « Alors la page dira qu'ils sont au nettoyage, propose M. Ménage. Une phrase qui ne sort que si la liste est vide. » Elle a sa place dans la boucle, et une seule.",
      demande: "Range la boucle : un cadre par portrait, ou bien l'excuse s'il n'y en a aucun.",
      montre: ["<ul>", "@", "</ul>"],
      morceaux: ["{% for nom in portraits %}", "<li>{{ nom }}</li>", "{% empty %}", "<li>Au nettoyage.</li>", "{% endfor %}"],
      preuve: { lang: "django-html", sortie: "Cratère Bitume\nAu nettoyage.", dans: ["# visite/views.py", "from django.shortcuts import render", "def galerie(request, combien): return render(request, \"visite/galerie.html\", {\"portraits\": [\"Cratère\", \"Bitume\"][:combien]})", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"galerie/<int:combien>/\", views.galerie)]", "# visite/templates/visite/galerie.html", "@", "# console", "lire(\"GET /galerie/2/\", \"GET /galerie/0/\")"] },
      indices: [
        "Un bloc s'ouvre, et doit se refermer.",
        "Le cadre d'abord, l'excuse ensuite.",
        "Entre les deux, le mot anglais pour « vide »."
      ],
      reussite: "« Au nettoyage », répète M. Ménage, ravi. Il va s'en servir pour tout : la bibliothèque, le lac, la salle de bal.",
      trouve: "<code>{% for … %}</code>, puis <code>{% empty %}</code> pour la liste vide, puis <code>{% endfor %}</code>. Ce qui s'ouvre se ferme."
    },
    {
      type: "toucher",
      recit: "Sept heures. M. Ménage revient, livide, avec le livre d'or. Quelqu'un est passé dans la nuit, et a signé d'une formule : <code>&lt;h1>Ce château est FAUX&lt;/h1></code>. La page est affichée sur le chemin de Solfatare.",
      demande: "Que va-t-elle voir ?",
      montre: ["<p>Cette nuit, on a écrit : {{ signature }}</p>"],
      choix: [
        { t: "Un titre énorme, en travers du hall : Ce château est FAUX", non: "C'est ce qu'espérait celui qui a signé. Mais Django se méfie de tout ce qu'on lui glisse dans un trou." },
        { t: "Rien du tout : Django efface les formules dangereuses", non: "Il n'efface rien. Il les désamorce, c'est plus élégant." },
        { t: "Les signes eux-mêmes, <code>&lt;h1></code> compris, en tout petit", oui: true }
      ],
      preuve: { lang: "django-html", sortie: "<p>Cette nuit, on a écrit : &lt;h1&gt;Ce château est FAUX&lt;/h1&gt;</p>", dans: ["# visite/views.py", "from django.shortcuts import render", "def livre(request): return render(request, \"visite/livre.html\", {\"signature\": \"<h1>Ce château est FAUX</h1>\"})", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"livre/\", views.livre)]", "# visite/templates/visite/livre.html", "@", "# console", "visiter(\"GET /livre/\")"] },
      indices: [
        "Ce qui entre dans un trou est du texte, jamais du HTML.",
        "Django <em>échappe</em> les chevrons : ils s'affichent, ils n'agissent plus.",
        "La formule est toujours là. Mais elle a l'air d'une faute de frappe."
      ],
      reussite: "« Chevron, h un, chevron », lit Solfatare en passant. « Un poète. » Et elle continue. C'est signé d'une seule lettre, tout en boucles : <em>E</em>.",
      trouve: "Django échappe tout ce qu'on met dans un trou : une formule glissée par un visiteur s'affiche, et n'agit pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Huit heures moins cinq. <em>Toc, toc, toc</em> dans l'escalier. Tison a fini, il en a jusqu'aux oreilles. Il ne reste qu'à tout accrocher. Chaque portrait a un <code>nom</code>.",
      demande: "En trois lignes : pour chaque <code>portrait</code> de <code>portraits</code>, un <code>&lt;li></code> avec son <code>nom</code>.",
      montre: ["<h1>Nos aïeux</h1>", "<ul>", "@", "</ul>"],
      reponses: ["{% for portrait in portraits %}\n<li>{{ portrait.nom }}</li>\n{% endfor %}"],
      faux: [
        { t: "{% for portrait in portraits %}\n<li>{{ portrait.nom }}</li>", non: "La boucle reste ouverte, et tout le mur suit. Un bloc, ça se referme." },
        { t: "{% for portrait in portraits %}\n<li>{{ portrait[\"nom\"] }}</li>\n{% endfor %}", non: "Pas de crochets dans un template : on entre partout avec un point." },
        { t: "{% for portrait in portraits %}\n<li>{{ portraits.nom }}</li>\n{% endfor %}", non: "Rien que des cadres vides ! Tu demandes son nom à la pile entière, pas au portrait." },
        { t: "{% for portrait in portraits %}\n<li>portrait.nom</li>\n{% endfor %}", non: "Sur chaque cadre, il est écrit « portrait.nom ». Il manque les doubles accolades." }
      ],
      preuve: { lang: "django-html", page: true, sortie: "<h1>Nos aïeux</h1>\n<ul>\n<li>Cratère le Tiède</li>\n<li>Bitume</li>\n<li>Tante Scorie</li>\n<li>L'oncle qui a mangé le lac</li>\n</ul>", dans: ["# visite/views.py", "from django.shortcuts import render", "from django.utils.safestring import mark_safe", "def galerie(request): return render(request, \"visite/galerie.html\", {\"portraits\": [{\"nom\": mark_safe(n)} for n in [\"Cratère le Tiède\", \"Bitume\", \"Tante Scorie\", \"L'oncle qui a mangé le lac\"]]})", "# visite/urls.py", "from django.urls import path", "from . import views", "urlpatterns = [path(\"galerie/\", views.galerie)]", "# visite/templates/visite/galerie.html", "@", "# console", "visiter(\"GET /galerie/\")"] },
      indices: [
        "La même boucle que tout à l'heure, sans l'excuse.",
        "La ligne du milieu : un <code>&lt;li></code>, et un trou dedans.",
        "Dans le trou : le portrait, un point, puis ce qu'on veut de lui."
      ],
      reussite: "Clac, clac, clac : quarante cadres, d'un seul coup. La porte s'ouvre. Tison plonge dans le vase, la couronne la première."
    }
  ],
  fin: "Quarante ancêtres. Tous turquoise. Tous avec une couronne, et la même tache d'encre sur le nez. « Quel air de famille », dit Solfatare. Elle longe le mur, lentement. Devant le vase, elle s'arrête. « Celui-ci est tombé de son cadre. »",
  acquis: "Tu sais écrire un template : des trous, des filtres, une boucle, et une phrase pour quand il n'y a rien.",
  suite: "Elle repart. Le vase respire. « Ce soir, dit la voix creuse au bout du couloir, vous me présenterez la maison. Par écrit. Combien de pièces, combien de valets, où mène chaque porte. J'adore les chiffres. » Puis, plus bas : « Et dites-moi. Qui est E ? »"
};
