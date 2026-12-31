/* Leçon 1 — « Un château avant ce soir », épisode 1 : le framework, startproject, runserver, startapp, INSTALLED_APPS.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Une lettre dans la cheminée",
  decor: "bientot-colline",
  decorFin: "bientot-ombre",
  debut: "Une lettre tombe dans la cheminée. Elle fume encore. « Mon grand Tison, j'arrive ce soir, voir enfin ton château. Ta grand-mère, Solfatare. » Tison la lit deux fois. Il devient turquoise pâle. « Quel château ? demandes-tu. — Il se peut, dit-il, que j'en aie parlé. Dans mes lettres. Un peu. »",
  but: "Aie un château debout avant ce soir.",
  etapes: [
    {
      type: "toucher",
      recit: "« Cent chambres. Douze valets. Une cave. » Il a tout écrit. Et dehors, il y a une colline, des chardons, du vent. Au marché, il reste trois vendeurs. Il est midi.",
      demande: "Lequel vend un <em>framework</em> ?",
      choix: [
        { t: "« Des briques, des clous, une échelle. Vous vous servez quand vous en avez besoin. »", non: "Ça, c'est une bibliothèque d'outils : bâtir reste ton travail. Il faudrait dix ans, et il est midi." },
        { t: "« Un château debout : murs, portes, gardes. Il ne vous demandera que les pièces. »", oui: true },
        { t: "« Un très beau tableau de château. »", non: "De loin, peut-être. Mais elle voudra s'asseoir. Une image ne répond à personne." }
      ],
      indices: [
        "Le mot veut dire « ossature », ou « cadre de travail ».",
        "La structure est toute prête. On n'y ajoute que ce qui est à soi.",
        "Comme une maison préfabriquée, dont on ne décore que l'intérieur."
      ],
      reussite: "Il s'appelle Django. « Murs, gardes, portes, registres : tout est compris, même les piles. » Le vendeur te tend une clé, et un papier avec une formule. « Vous n'aurez qu'à faire les pièces. »",
      trouve: "Un <em>framework</em> : la structure est déjà debout. On n'écrit que ses pièces, et c'est lui qui les appelle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au sommet de la colline, tu déplies le papier : <code>django-admin</code> fait apparaître un <em>projet</em>, si on lui donne un nom. « Quand est-ce que ce sera prêt ? demande Tison. — Bientôt. — C'est joli, Bientôt. »",
      demande: "Fais apparaître le projet <code>bientot</code>, sans accent.",
      reponses: ["django-admin startproject bientot"],
      faux: [
        { t: "django-admin startapp bientot", non: "Ça, c'est une pièce toute seule, dans les chardons. Il faut d'abord les murs : un <em>projet</em>." },
        { t: "python manage.py startproject bientot", non: "<code>manage.py</code> arrive <em>avec</em> le château. Pour l'instant, il n'y a que des chardons." },
        { t: "django-admin startproject", non: "Il lui faut un nom. Celui que Tison trouve joli." },
        { t: "django-admin bientot", non: "La formule sait faire beaucoup de choses. Dis-lui laquelle, avant le nom." }
      ],
      preuve: { lang: "bash", dans: ["@", "ls bientot"], sortie: "bientot\nmanage.py" },
      indices: [
        "Trois mots : la formule, ce qu'on veut, le nom.",
        "Ce qu'on veut se dit en anglais, en un seul mot : « commence le projet ».",
        "<code>django-admin start…</code>, puis le nom du château."
      ],
      reussite: "Un craquement. Les chardons s'écartent. Des murs montent, tout neufs, avec des fenêtres et du ciel derrière. Devant la porte, un majordome couvert de plâtre s'incline. « Monsieur Ménage. Pour tout, c'est moi. »",
      trouve: "<code>django-admin startproject nom</code> crée le projet : <code>manage.py</code>, et un dossier de réglages."
    },
    {
      type: "toucher", code: true,
      recit: "« Ouvrez ! » dit Tison. M. Ménage ne bouge pas. Un château n'obéit qu'à une seule voix, la sienne, et seulement quand on est entré dans le dossier. Il est dix-huit heures.",
      demande: "Quelle commande ouvre les portes aux visiteurs ?",
      montre: ["cd bientot", "@"],
      choix: [
        { t: "django-admin runserver", non: "<code>django-admin</code> fait naître les châteaux. Il ne sait pas duquel tu parles." },
        { t: "python settings.py runserver", non: "<code>settings.py</code>, ce sont les réglages : une feuille accrochée au mur. Elle n'ouvre rien." },
        { t: "python manage.py runserver", oui: true }
      ],
      preuve: { lang: "bash", dans: ["django-admin startproject bientot", "@"], sortie: "The install worked successfully! Congratulations!" },
      indices: [
        "Pour tout, c'est lui.",
        "Son nom de fichier ressemble à son nom.",
        "« Ménage », sans accent, à l'anglaise."
      ],
      reussite: "Les portes s'ouvrent en grand. Dans l'entrée, une pancarte : « <em>The install worked successfully!</em> » Tison applaudit. Puis il regarde à gauche, à droite. « Et les pièces ? »",
      trouve: "<code>python manage.py runserver</code> ouvre le château. Une fois né, tout passe par <code>manage.py</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Des murs, monsieur en a, dit M. Ménage. Des pièces, non. » Dans un projet, ce qu'on invente se range dans des <em>applications</em>. Une seule suffira pour ce soir : tout ce qui se visite.",
      demande: "Demande à M. Ménage l'application <code>visite</code>.",
      reponses: ["python manage.py startapp visite", "django-admin startapp visite"],
      faux: [
        { t: "python manage.py startproject visite", non: "Un deuxième château, au milieu du salon ? Il ne faut qu'une <em>application</em>." },
        { t: "python startapp visite", non: "Tu parles au vide. C'est M. Ménage qui fait tout, et son nom vient juste après <code>python</code>." },
        { t: "python manage.py visite", non: "« Visite ? répète M. Ménage. C'est un ordre ? » Dis-lui d'abord ce qu'il doit faire." }
      ],
      preuve: { lang: "bash", dans: ["django-admin startproject bientot", "cd bientot", "@", "ls visite"], sortie: "__init__.py\nadmin.py\napps.py\nmigrations\nmodels.py\ntests.py\nviews.py" },
      indices: [
        "On s'adresse à M. Ménage, comme pour ouvrir les portes.",
        "Le même genre de mot que tout à l'heure : « commence », et l'abréviation anglaise d'application.",
        "<code>python manage.py start…</code>, puis le nom."
      ],
      reussite: "Une porte s'est dessinée dans le mur. Dessus, un écriteau : <code>visite</code>. Derrière, des tiroirs étiquetés : des vues, des modèles, des tests. Tous vides, mais très bien rangés.",
      trouve: "<code>python manage.py startapp nom</code> crée une application : un dossier de plus, avec ses propres fichiers."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La porte est là, tu la vois. M. Ménage, lui, passe devant sans tourner la tête. « Elle n'est pas sur ma liste. » Sa liste est dans <code>settings.py</code>. Dehors, le soleil touche la colline.",
      demande: "Ajoute à sa liste la ligne qui manque.",
      montre: ["INSTALLED_APPS = [", "    \"django.contrib.admin\",", "    \"django.contrib.auth\",", "    # … et le reste du personnel, déjà inscrit …", "    @", "]"],
      reponses: ["\"visite\",", "\"visite\""],
      faux: [
        { t: "visite,", non: "Sans guillemets, Python cherche une variable qui s'appellerait ainsi. Ici, on écrit un nom." },
        { t: "\"bientot\",", non: "Ça, c'est le château entier. Il se connaît déjà. Ce qui manque, c'est ta pièce." },
        { t: "\"visite.py\",", non: "Ce n'est pas un fichier, c'est un dossier entier. Son nom suffit." },
        { t: "startapp visite,", non: "Elle est déjà née. Il ne reste qu'à l'inscrire, par son nom." }
      ],
      preuve: { lang: "django", dans: ["# visite/apps.py", "# bientot/settings.py", "@", "INSTALLED_APPS += [\"django.contrib.contenttypes\", \"django.contrib.sessions\", \"django.contrib.messages\", \"django.contrib.staticfiles\"]", "# console", "from django.apps import apps", "print(\", \".join(a.name for a in apps.get_app_configs() if not a.name.startswith(\"django.\")))"], sortie: "visite" },
      indices: [
        "C'est une liste de noms, un par ligne.",
        "Regarde comment les autres sont écrits.",
        "Le nom de ton application, entre guillemets, et une virgule."
      ],
      reussite: "M. Ménage s'arrête net. « Ah. Monsieur a une visite. » Au même instant, la lumière change. Quelque chose de très grand vient de se poser entre le château et le soleil."
    }
  ],
  fin: "Trois coups. Du plâtre tombe. Une voix immense, un peu creuse, roule dans la cour. « C'est ici, chez mon petit-fils ? » Tison plonge dans la soupière et rabat le couvercle. « Dis-lui que je suis en voyage ! Je lui ai aussi écrit que j'étais <em>grand</em>. »",
  acquis: "Tu sais faire naître un projet Django, y ajouter une application, et la déclarer.",
  suite: "Tu entrouvres. Une ombre, un manteau, encore un manteau. « Je voudrais ma chambre », dit l'ombre. Tu ouvres la première porte venue. Derrière, il n'y a pas de chambre. Il n'y a pas de plancher non plus. Il y a la falaise, et le vent."
};
