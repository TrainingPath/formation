/* Leçon 8 — « Un château avant ce soir », épisode 8 : le modèle, ses champs, makemigrations, migrate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Creuser une cave dans une colline",
  decor: "bientot-terre",
  decorFin: "bientot-cave",
  avant: "Le cousin Esbroufe sait que le château est en carton, et il n'en dit rien. Solfatare attend quarante malles, et demande où est la cave. Il n'y a pas de cave.",
  debut: "« Une cave, monsieur, c'est une mémoire, dit M. Ménage. Jusqu'ici, ce château oublie tout dès qu'on tourne la tête. » Il allume une lanterne et te tend un plan vierge. « Dessinez-nous une malle. Une seule. Django creusera en conséquence. »",
  but: "Creuse une cave avant l'arrivée des malles.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une classe, c'est une table. Un champ, c'est une colonne, et l'on dit de quel genre. « Sur chaque malle, une étiquette, dit M. Ménage. Un mot ou deux. Pas un roman. »",
      demande: "Quelle ligne décrit l'étiquette, un texte de 200 signes au plus ?",
      montre: ["class Malle(models.Model):", "    @", "    fragile = models.BooleanField(default=False)"],
      choix: [
        { t: "etiquette = models.TextField()", non: "Ça, c'est pour le roman : aucune limite. On veut une étiquette." },
        { t: "etiquette = models.CharField(max_length=200)", oui: true },
        { t: "etiquette = models.CharField()", non: "Une étiquette, oui, mais longue comment ? Django refuse de creuser sans le savoir." }
      ],
      preuve: { lang: "django", sortie: "200 signes au plus", dans: ["# visite/models.py", "from django.db import models", "@", "# console", "from visite.models import Malle", "print(Malle._meta.get_field(\"etiquette\").max_length, \"signes au plus\")"] },
      indices: [
        "Deux genres de texte existent : le court et le long.",
        "Le court demande toujours une longueur maximale.",
        "En anglais, « longueur maximale » tient en deux mots, reliés par un tiret bas."
      ],
      reussite: "Tison ajoute au plan un cadenas, une serrure, et un petit dragon qui dort dessus. « C'est décoratif », précise-t-il. Tu descends l'escalier, la lanterne à la main.",
      trouve: "Un modèle hérite de <code>models.Model</code> : une classe, une table ; un champ, une colonne. Texte court : <code>CharField(max_length=…)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "En bas de l'escalier : un mur de terre. « <em>no such table: visite_malle.</em> » M. Ménage attend, appuyé sur sa pioche. « On m'a montré un dessin, monsieur. On ne m'a rien <em>demandé</em>. »",
      demande: "Écris les deux commandes, dans l'ordre : celle qui rédige la recette, puis celle qui creuse.",
      reponses: ["python manage.py makemigrations\npython manage.py migrate", "python manage.py makemigrations visite\npython manage.py migrate"],
      faux: [
        { t: "python manage.py migrate", non: "Il cherche ta recette, et ne la trouve pas : elle n'a jamais été écrite. Il manque la première commande." },
        { t: "python manage.py makemigrations", non: "La recette est écrite, bien rangée, et la terre n'a pas bougé. Il faut encore la suivre." },
        { t: "python manage.py migrate\npython manage.py makemigrations", non: "Il creuse, puis il lit le plan. Dans l'autre sens, ce serait mieux." }
      ],
      preuve: { lang: "bash", sortie: "Malles en cave : 0", dans: ["(", "django-admin startproject bientot; cd bientot; python manage.py startapp visite", "sed -i 's/^INSTALLED_APPS = \\[/&\"visite\",/' bientot/settings.py", "page visite/models.py 'from django.db import models' 'class Malle(models.Model):' '    etiquette = models.CharField(max_length=200)'", ") ; cd bientot; (", "@", ") > /dev/null", "python manage.py shell -v 0 -c 'from visite.models import Malle; print(\"Malles en cave :\", Malle.objects.count())'"] },
      indices: [
        "C'est toujours à M. Ménage qu'on parle.",
        "La première « fabrique les migrations », en un seul mot anglais, au pluriel.",
        "La seconde les applique : c'est le verbe tout court."
      ],
      reussite: "La pioche se lève. La terre s'ouvre, proprement, colonne après colonne : une pour le numéro, que Django ajoute sans qu'on le demande, une pour l'étiquette. Ça sent la pierre fraîche.",
      trouve: "Modèle modifié : <code>makemigrations</code> écrit la recette, <code>migrate</code> l'applique. Toujours les deux."
    },
    {
      type: "toucher", code: true,
      recit: "« Un château se souvient de tout ce qu'il a été, dit M. Ménage. Recette par recette. » Toi, tu as dessiné la malle, puis tu y as ajouté la case <code>fragile</code>. Il compte les fichiers. Il recompte.",
      demande: "Touche la recette que tu n'as pas écrite.",
      montre: ["ls visite/migrations"],
      choix: [
        { t: "0001_initial.py", non: "C'est la première, ta malle. Elle s'appelle toujours ainsi." },
        { t: "0002_malle_fragile.py", non: "Le modèle, puis le champ ajouté : c'est ta case." },
        { t: "0003_porte.py", oui: true }
      ],
      preuve: { lang: "bash", sortie: "0001_initial.py\n0002_malle_fragile.py\n0003_porte.py\n__init__.py", dans: ["export PYTHONDONTWRITEBYTECODE=1", "(", "django-admin startproject bientot; cd bientot; python manage.py startapp visite", "sed -i 's/^INSTALLED_APPS = \\[/&\"visite\",/' bientot/settings.py", "page visite/models.py 'from django.db import models' 'class Malle(models.Model):' '    etiquette = models.CharField(max_length=200)'", "python manage.py makemigrations", "echo '    fragile = models.BooleanField(default=False)' >> visite/models.py", "python manage.py makemigrations", "printf 'class Porte(models.Model):\\n    secrete = models.BooleanField(default=True)\\n' >> visite/models.py", "python manage.py makemigrations", ") > /dev/null; cd bientot", "@"] },
      indices: [
        "Django numérote ses recettes, et leur donne un nom qui dit ce qu'elles font.",
        "Tu n'as dessiné qu'une seule sorte de chose.",
        "Il y a, dans cette liste, un objet dont personne n'a parlé."
      ],
      reussite: "Une porte. Tu ouvres le fichier : <code>secrete = models.BooleanField(default=True)</code>. Elle date de cette nuit. Au fond de la cave, entre deux pierres, un rai de lumière.",
      trouve: "<code>migrations/</code> garde chaque changement, numéroté, dans l'ordre. C'est l'histoire de la base, lisible par tous."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quelqu'un a donc ajouté une porte dans ton château. Fermée, pour l'instant. Dehors, des roues. « Les malles ! » crie Loquet. Il faut un registre des arrivées, tout de suite.",
      demande: "Écris le modèle <code>Arrivee</code> : <code>contenu</code>, un texte de 200 signes au plus, puis <code>rangee</code>, un booléen, faux au départ.",
      montre: ["# visite/models.py", "from django.db import models", "", "@"],
      reponses: ["class Arrivee(models.Model):\n    contenu = models.CharField(max_length=200)\n    rangee = models.BooleanField(default=False)"],
      faux: [
        { t: "class Arrivee:\n    contenu = models.CharField(max_length=200)\n    rangee = models.BooleanField(default=False)", non: "Une classe toute seule n'a jamais creusé un trou. Elle doit hériter de <code>models.Model</code>." },
        { t: "class Arrivee(models.Model):\n    contenu = models.CharField(max_length=200)\n    rangee = models.BooleanField(default=false)", non: "« false » ? Python ne connaît personne de ce nom. Chez lui, il y a une majuscule." },
        { t: "class Arrivee(models.Model):\n    contenu = models.CharField(200)\n    rangee = models.BooleanField(default=False)", non: "200 quoi ? Il faut le nom de la limite : <code>max_length=</code>." },
        { t: "class Arrivee(models.Model):\n    contenu = models.CharField(max_length=200)\n    rangee = False", non: "Cette ligne-là ne crée aucune colonne : le registre ne saura jamais ce qui est rangé." }
      ],
      preuve: { lang: "django", sortie: "Arrivee : contenu (200), rangee (False)", dans: ["@", "# console", "from visite.models import Arrivee", "c, r = [Arrivee._meta.get_field(n) for n in (\"contenu\", \"rangee\")]", "print(f\"{Arrivee.__name__} : contenu ({c.max_length}), rangee ({Arrivee.objects.create(contenu='x').rangee})\")"] },
      indices: [
        "Trois lignes : la classe et ce dont elle hérite, puis deux champs décalés.",
        "Le premier champ est comme l'étiquette de la malle.",
        "Le second est comme la case <code>fragile</code> : vrai ou faux, avec une valeur de départ."
      ],
      reussite: "Recette, pioche, terminé. Le registre s'ouvre à la première page, tout blanc. « Quarante lignes, monsieur ? » demande M. Ménage, la plume en l'air."
    }
  ],
  fin: "Le cocher descend une malle. Une seule, petite, ronde, tenue par une ficelle. Il referme la portière. « Et les trente-neuf autres ? » demandes-tu. L'ombre rajuste son chapeau. « Elles arrivent, dit la voix creuse. Bientôt. » C'est exactement ta façon de le dire.",
  acquis: "Tu sais décrire une table par une classe, puis la faire creuser avec deux commandes.",
  suite: "Tu portes la malle en bas. Elle ne pèse presque rien. Dans le noir, quelque chose de très lourd remue. Une lampe s'allume, sur une carapace pleine de tiroirs. « Tantôt, dit une vieille voix. Je tiens le registre. Ne me bousculez pas. »"
};
