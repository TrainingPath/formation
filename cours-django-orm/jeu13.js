/* Leçon 13 — « La Langue fourchue », épisode 13 : order_by, le découpage, count, first, exists.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Le premier jour du rang",
  decor: "table-galerie",
  decorFin: "table-seule",
  avant: "<code>NULL</code> ne voulait pas dire « rien ». Il voulait dire : « on ne sait pas encore ». La petite Vermeille est entrée chez les Alignés il y a cent ans, et n'en est jamais ressortie.",
  debut: "Des kilomètres de galeries. Neuf cents Alignés, tous gris, tous pareils, qui te regardent passer. Tison a peur et le cache en saluant tout le monde. Monsieur Deux te tend un registre très mince. « CELUI-CI DIT QUAND CHACUN EST ARRIVÉ DANS LE RANG. »",
  but: "Cherche qui est arrivé cette année-là.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Combien êtes-vous, au juste ? » demande Tison. Truchement ferme les yeux. Selon la façon dont tu poses la question, il rapportera un nombre, ou neuf cents fiches sur ses genoux de vieille salamandre.",
      demande: "Quelle ligne ne ramène que le nombre ?",
      montre: ["combien = @", "print(combien, \"·\", \"compté sur place\" if \"COUNT\" in connection.queries[-1][\"sql\"] else \"tout le monde est remonté\")"],
      choix: [
        { t: "len(Aligne.objects.all())", non: "Le bon nombre, et neuf cents fiches par terre. Python les a comptées une à une." },
        { t: "Aligne.objects.count()", oui: true },
        { t: "sum(1 for a in Aligne.objects.all())", non: "Une boucle : tout le monde remonte, et on compte sur les doigts." }
      ],
      preuve: { lang: "django", sortie: "3 · compté sur place", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Aligne(models.Model): nom = models.CharField(max_length=60)", "# console", "from django.db import connection", "from paix.models import Aligne", "for n in \"abc\": Aligne.objects.create(nom=n)", "@"] },
      indices: [
        "Qui doit compter : la base, ou Python ?",
        "Une seule de ces lignes devient <code>SELECT COUNT(*)</code>.",
        "C'est l'interprète qui a la méthode, pas une fonction de Python."
      ],
      reussite: "« Neuf cents », dit Truchement, sans une fiche. Neuf cents, moins une qui n'est pas née ici. Tison dévisage tout le monde sous le menton. On le laisse faire. On est très poli, en bas.",
      trouve: "<code>.count()</code> fait compter la base. <code>len(…)</code> ramène toutes les lignes pour les compter ici."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Un essai, sur quatre fiches prises au hasard. On trie sur deux colonnes : la seconde départage les ex æquo. Puis on coupe, comme dans une liste Python.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# (nom, arrivee) : (Neuf, 40), (Deux, 12), (Six, 12), (Onze, 77)", "for a in Aligne.objects.order_by(\"-arrivee\", \"nom\")[1:3]:", "    print(a.nom)"],
      reponses: ["Neuf\nDeux"],
      faux: [
        { t: "Onze\nNeuf", non: "Le découpage <code>[1:3]</code> saute le premier. On commence à compter à zéro." },
        { t: "Deux\nNeuf", non: "Le signe moins devant <code>arrivee</code> : de la plus grande à la plus petite." },
        { t: "Neuf\nSix", non: "Deux et Six sont arrivés la même année : c'est l'alphabet qui départage." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Aligne(models.Model):", "    nom = models.CharField(max_length=60)", "    arrivee = models.IntegerField()", "# console", "from paix.models import Aligne", "for n, a in [(\"Neuf\", 40), (\"Deux\", 12), (\"Six\", 12), (\"Onze\", 77)]: Aligne.objects.create(nom=n, arrivee=a)", "@"] },
      indices: [
        "Range d'abord les quatre, de la plus récente à la plus ancienne.",
        "Onze, Neuf, puis les deux ex æquo, par ordre alphabétique.",
        "<code>[1:3]</code> : le deuxième et le troisième."
      ],
      reussite: "Monsieur Deux, arrivé l'an 12. « J'ÉTAIS DÉJÀ LÀ, proteste-t-il. MAIS ON NE COMPTE QU'À PARTIR DU RANG. » Et avant lui ? Il y a un silence. « AVANT, IL N'Y AVAIT PAS DE RANG. »",
      trouve: "<code>order_by(\"-a\", \"b\")</code> trie sur a, à l'envers, puis b. <code>[1:3]</code> devient <code>LIMIT 2 OFFSET 1</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut donc trouver le tout premier. Mais ce registre est si vieux qu'il pourrait bien être vide à cet endroit-là. Et ce n'est pas le moment que Truchement tombe dans les pommes.",
      demande: "Quelle fin de phrase supporte qu'il n'y ait personne ?",
      montre: ["premier = Aligne.objects.filter(arrivee__lt=1).order_by(\"arrivee\")@", "print(premier)"],
      choix: [
        { t: "[0]", non: "« <em>Index out of range</em>. » On tend la main dans le noir, et il n'y a pas de marche." },
        { t: ".first()", oui: true },
        { t: ".get()", non: "<code>get</code> exige une réponse, une seule. Avec personne, il se fâche." }
      ],
      preuve: { lang: "django", sortie: "None", dans: ["# paix/models.py", "from django.db import models", "class Aligne(models.Model):", "    nom = models.CharField(max_length=60)", "    arrivee = models.IntegerField()", "# console", "from paix.models import Aligne", "Aligne.objects.create(nom=\"Deux\", arrivee=12)", "@"] },
      indices: [
        "Deux de ces fins exigent que quelqu'un soit là.",
        "La troisième répond <code>None</code>, tranquillement.",
        "En anglais : « premier »."
      ],
      reussite: "<code>None</code>. Avant l'an un, personne. Truchement est toujours debout. « Alors, dit-il, c'est qu'il y a eu quelqu'un <em>en</em> l'an un. »",
      trouve: "<code>.first()</code> rend le premier, ou <code>None</code>. <code>[0]</code> et <code>.get()</code> lèvent une erreur s'il n'y a personne."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le registre mince tremble un peu. C'est peut-être toi. Neuf cents Alignés se sont tus, et ça ne fait aucune différence. Tu poses la question, la plus simple de toutes.",
      demande: "En une ligne : l'<code>Aligne</code> dont l'<code>arrivee</code> est la plus ancienne.",
      montre: ["a = @", "print(a.nom, \"· an\", a.arrivee, \"·\", a.jour)"],
      reponses: ["Aligne.objects.order_by(\"arrivee\").first()", "Aligne.objects.all().order_by(\"arrivee\").first()", "Aligne.objects.order_by(\"arrivee\")[0]", "Aligne.objects.earliest(\"arrivee\")", "Aligne.objects.order_by(\"-arrivee\").last()"],
      faux: [
        { t: "Aligne.objects.order_by(\"-arrivee\").first()", non: "Le plus récent : un bébé de trois semaines, au bout de la galerie. Il te sourit. Retourne le tri." },
        { t: "Aligne.objects.first()", non: "Le premier de quel tri ? Sans <code>order_by</code>, c'est l'ordre des numéros, pas celui des arrivées." },
        { t: "Aligne.objects.order_by(\"arrivee\")", non: "Tout le rang, bien trié. Tu n'en veux qu'un." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Madame Un · an 1 · 3 mars", dans: ["# paix/models.py", "from django.db import models", "class Aligne(models.Model):", "    nom = models.CharField(max_length=60)", "    arrivee = models.IntegerField()", "    jour = models.CharField(max_length=20)", "# console", "from paix.models import Aligne", "for n, a, j in [(\"Monsieur Neuf\", 40, \"2 mai\"), (\"Monsieur Deux\", 12, \"9 juin\"), (\"Madame Un\", 1, \"3 mars\"), (\"le petit Neuf Cent\", 100, \"8 janvier\")]: Aligne.objects.create(nom=n, arrivee=a, jour=j)", "@"] },
      indices: [
        "Trier, puis prendre le premier.",
        "La plus ancienne, c'est la plus petite année : le tri normal, sans signe.",
        "La fin de phrase, c'est celle qui supporte tout."
      ],
      reussite: "Tu lis. Tison lit par-dessus ton bras. Monsieur Deux, qui connaît pourtant ce registre par cœur, lit aussi. Le trois mars. L'an un."
    }
  ],
  fin: "« On l'a trouvée devant la porte, dit Monsieur Deux, tout bas. Elle ne parlait pas notre langue. Alors on lui a donné un numéro, le premier. Et on s'est mis en rang derrière elle, pour qu'elle n'ait pas peur. » Il referme le registre. « Elle ne s'en souvient pas. »",
  acquis: "Tu sais trier, couper, compter sans tout ramener, et prendre le premier sans tomber.",
  suite: "« Il faut le leur dire ! » Truchement t'attrape le bras. « Aujourd'hui ? La reine croira qu'on lui a volé sa sœur. Madame Un croira qu'on l'a oubliée. Et ce soir, c'est la guerre. » Un bruit de marteau. Quelqu'un vient de clouer un papier sur la table."
};
