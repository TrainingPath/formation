/* Leçon 15 — « Pas l'ombre d'un dragon », épisode 15 : None dans l'adresse, get_page trop loin, LIMIT et OFFSET, deux filtres facultatifs.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Monsieur None",
  decor: "cagnard-registre",
  decorFin: "cagnard-ligne",
  avant: "La ville part jeudi. Mais sur tous les murs, il est écrit : ON RESTE. Il ne manque que l'ombre. Quelqu'un a forcément vu passer un dragon.",
  debut: "Trois cents ans de registre, tapés à la machine en une nuit par une équipe qui ne sentait plus ses doigts. Vingt mille lignes : des clients, des livraisons, des remarques dans la marge. « Je commence à la première », dit Tison. Il a mis des lunettes. Elles n'ont pas de verres.",
  but: "Chercher, trier, et tourner les pages sans se perdre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La première page s'affiche très bien. Tison touche « Suivant ». Tout tombe. Dans l'adresse, on lit : <code>?q=&amp;rayon=None&amp;page=2</code>. « Qui est ce monsieur None ? » demande-t-il.",
      demande: "Touche la ligne qui l'a invité.",
      montre: ["q = request.GET.get(\"q\", \"\")", "rayon = request.GET.get(\"rayon\")", "lignes = filtrer(Ligne.objects.order_by(\"-annee\"), q, rayon)", "page = Paginator(lignes, 10).get_page(request.GET.get(\"page\"))", "return render(request, \"registre.html\",", "              {\"page\": page, \"q\": q, \"rayon\": rayon})"],
      choix: [
        { t: "q = request.GET.get(\"q\", \"\")", non: "Elle a prévu le cas : si l'on n'a rien demandé, c'est un texte vide. La bonne façon." },
        { t: "rayon = request.GET.get(\"rayon\")", oui: true },
        { t: "page = Paginator(lignes, 10).get_page(request.GET.get(\"page\"))", non: "Ici aussi, c'est <code>None</code>, la première fois. Mais <code>get_page</code> est indulgent : il comprend « la première »." },
        { t: "              {\"page\": page, \"q\": q, \"rayon\": rayon})", non: "Il donne à la page ce qu'on lui a confié. Monsieur None était déjà là." }
      ],
      preuve: { lang: "django", corrige: "rayon = request.GET.get(\"rayon\", \"\")", dans: ["# boutique/models.py", "from django.db import models", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100)", "class Ligne(models.Model):", "    annee = models.IntegerField()", "    texte = models.CharField(max_length=200)", "    rayon = models.ForeignKey(Rayon, on_delete=models.PROTECT)", "# boutique/views.py", "from django.core.paginator import Paginator", "from django.shortcuts import render", "from boutique.models import Ligne", "def filtrer(lignes, q, rayon):", "    if q: lignes = lignes.filter(texte__icontains=q)", "    if rayon: lignes = lignes.filter(rayon_id=rayon)", "    return lignes", "def registre(request):", "    @", "# boutique/urls.py", "from django.urls import path", "from boutique import views", "urlpatterns = [path(\"\", views.registre)]", "# templates/registre.html", "page {{ page.number }}{% if page.has_next %} <a href=\"?q={{ q }}&rayon={{ rayon }}&page={{ page.next_page_number }}\">Suivant</a>{% endif %}", "# console", "import re", "from django.test import Client", "from boutique.models import Ligne, Rayon", "r = Rayon.objects.create(nom=\"Marge\")", "for i in range(15): Ligne.objects.create(annee=1727 + i, texte=\"rien\", rayon=r)", "c = Client(); un = c.get(\"/\").content.decode()", "print(c.get(\"/\" + re.search(r'href=\"([^\"]+)\"', un)[1]).content.decode().strip())"], sortie: "page 2" },
      indices: [
        "<code>None</code>, c'est ce que répond Python quand il n'a rien trouvé.",
        "Écrit dans une page, <code>None</code> devient un mot de quatre lettres. Et au voyage suivant, on le cherche.",
        "Compare les deux premières lignes. L'une a prévu une réponse de secours."
      ],
      reussite: "Un texte vide, comme pour la recherche, et la page 2 s'ouvre. Tison salue monsieur None, qui n'a rien fait de mal.",
      trouve: "<code>request.GET.get(\"x\", \"\")</code> : toujours une réponse de secours, sinon « None » finit dans l'adresse."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il cherche « feu ». Deux cent six lignes, les plus récentes d'abord : défense, amende, interdit, interdit. Et comment tout cela a-t-il commencé ? Il s'impatiente. Dans l'adresse, il tape une page au hasard, très grande.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["p = Paginator(lignes, 10)      # 206 lignes", "page = p.get_page(\"9999\")", "", "print(page.number, \"sur\", p.num_pages)"],
      reponses: ["21 sur 21"],
      faux: [
        { t: "9999 sur 21", non: "Cette page-là n'existe pas. <code>get_page</code> ne s'étrangle pas : il donne la plus proche." },
        { t: "1 sur 21", non: "C'est ce qu'il fait quand on lui dit n'importe quoi, comme « abc ». Ici, c'est un nombre. Trop grand, voilà tout." },
        { t: "20 sur 20", non: "Vingt pages pleines, et six lignes qui restent. Il leur faut bien une page à elles." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.core.paginator import Paginator", "lignes = list(range(206))", "@"] },
      indices: [
        "Combien de pages, pour deux cent six lignes ? La dernière n'est pas pleine.",
        "<code>get_page</code> ne se fâche jamais.",
        "Trop loin ? Il s'arrête à la dernière."
      ],
      reussite: "Vingt et un. <em>An 1727, arrêté n° 1. Quelqu'un a éternué sur le chapeau du maire. Il n'en reste rien. Désormais, FEU INTERDIT.</em> « Un cousin », dit Tison, très gêné.",
      trouve: "<code>get_page</code> encaisse tout : trop loin, la dernière ; n'importe quoi, la première."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Mme Persienne s'inquiète pour la machine : vingt mille lignes, à chaque page ? Tu lui montres la question que Django pose vraiment. Elle est très courte, et elle finit par deux nombres.",
      demande: "Pour la page 3, quel nombre va au bout, à la place des points ?",
      montre: ["p = Paginator(Ligne.objects.order_by(\"-annee\"), 10)", "print(p.page(3).object_list.query)", "", "# SELECT … ORDER BY annee DESC LIMIT 10 OFFSET …"],
      reponses: ["20"],
      faux: [
        { t: "30", non: "C'est là que la page 3 finit. On cherche combien de lignes il faut sauter avant qu'elle commence." },
        { t: "3", non: "La base ne connaît pas les pages. Elle ne sait que sauter des lignes, et en compter." },
        { t: "21", non: "La page 3 commence bien à la vingt et unième. Donc on en saute une de moins." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Ligne(models.Model):", "    annee = models.IntegerField()", "# console", "import builtins, re", "from django.core.paginator import Paginator", "from boutique.models import Ligne", "for i in range(40): Ligne.objects.create(annee=1727 + i)", "def print(x): builtins.print(re.search(r\"OFFSET (\\d+)\", str(x))[1])", "@"] },
      indices: [
        "<code>LIMIT</code> : combien on en prend. <code>OFFSET</code> : combien on en saute.",
        "Avant la page 3, il y a deux pages.",
        "Deux pages de dix."
      ],
      reussite: "On saute, on en prend dix, on s'arrête. La base ne sort que ce qu'on regarde. « C'est économe, dit Mme Persienne. Ça me plaît. »",
      trouve: "La page 3 : <code>LIMIT 10 OFFSET 20</code>. La base ne lit que la page demandée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Prune veut taper elle-même. Avec un seul doigt, mais sans erreur. Il lui faut deux cases : un mot à chercher, un rayon à choisir. Et l'on peut laisser l'une, ou l'autre, ou les deux.",
      demande: "Si q est rempli, garde les lignes dont texte le contient, majuscules ou non. Si rayon est rempli, garde celles de ce rayon_id.",
      montre: ["def filtrer(lignes, q, rayon):", "    @", "    return lignes"],
      reponses: ["if q:\n    lignes = lignes.filter(texte__icontains=q)\nif rayon:\n    lignes = lignes.filter(rayon_id=rayon)", "if rayon:\n    lignes = lignes.filter(rayon_id=rayon)\nif q:\n    lignes = lignes.filter(texte__icontains=q)"],
      faux: [
        { t: "if q:\n    lignes.filter(texte__icontains=q)\nif rayon:\n    lignes.filter(rayon_id=rayon)", non: "<code>filter</code> ne change pas <code>lignes</code> : il rend une nouvelle question. Il faut la garder." },
        { t: "if q:\n    lignes = lignes.filter(texte__icontains=q)\nelif rayon:\n    lignes = lignes.filter(rayon_id=rayon)", non: "Et si l'on remplit les deux cases ? La seconde ne sert plus à rien." },
        { t: "lignes = lignes.filter(texte__icontains=q)\nlignes = lignes.filter(rayon_id=rayon)", non: "Une case laissée vide, et l'on cherche le rayon « rien ». Il faut demander d'abord." },
        { t: "if q:\n    lignes = lignes.filter(texte=q)\nif rayon:\n    lignes = lignes.filter(rayon_id=rayon)", non: "Seulement les lignes qui disent ce mot-là, et rien d'autre. On cherche celles qui le <em>contiennent</em>." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100)", "class Ligne(models.Model):", "    texte = models.CharField(max_length=200)", "    rayon = models.ForeignKey(Rayon, on_delete=models.PROTECT)", "# console", "from boutique.models import Ligne, Rayon", "a, b = Rayon.objects.create(nom=\"Marge\"), Rayon.objects.create(nom=\"Livraisons\")", "for t, r in ((\"Un Panier livré\", a), (\"rien\", a), (\"deux paniers\", b), (\"rien\", b)): Ligne.objects.create(texte=t, rayon=r)", "@", "for q, r in ((\"\", \"\"), (\"panier\", \"\"), (\"\", str(b.id)), (\"panier\", str(b.id))): print(q or \"tout\", \"/\", \"un rayon\" if r else \"partout\", \":\", filtrer(Ligne.objects.all(), q, r).count())"], sortie: "tout / partout : 4\npanier / partout : 2\ntout / un rayon : 2\npanier / un rayon : 1" },
      indices: [
        "Deux questions séparées, qui peuvent s'ajouter l'une à l'autre.",
        "Un <code>if</code> pour chaque case. Et l'on garde le résultat dans <code>lignes</code>.",
        "« Contient, sans regarder les majuscules » : deux tirets bas, puis <code>icontains</code>."
      ],
      reussite: "Prune tape, une lettre à la fois. <em>d, r, a, g, o, n.</em> Tout le monde s'est penché au-dessus de son chapeau. Elle appuie."
    }
  ],
  fin: "« dragon » : zéro résultat. En trois cents ans, personne ici n'en a vu un seul. « Essaie <em>œuf</em> », souffle quelqu'un. Une ligne. <em>An 1727. Livré par un monsieur immense : un panier d'œufs, un par famille. Il a dit : au feu. On n'a pas osé.</em>",
  acquis: "Tu sais chercher dans vingt mille lignes, et n'en lire que dix.",
  suite: "« Personne ne mettra rien au feu », dit le capitaine. Tison se redresse. « Un œuf de dragon, ça se chauffe. Je l'ai toujours dit. — Tu ne l'as jamais dit. — Je l'ai <em>pensé</em>. » Il part bouder devant sa page à lui. Et l'on entend un cri."
};
