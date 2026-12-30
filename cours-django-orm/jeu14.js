/* Leçon 14 — « La Langue fourchue », épisode 14 : F et Q.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Et, ou",
  decor: "table-clou",
  decorFin: "table-mur-4",
  avant: "Madame Un est arrivée chez les Alignés le jour où la petite Vermeille a disparu. Elle n'en sait rien. La reine non plus. Le dire trop tôt, ce serait la guerre. Il faut des preuves, et du temps.",
  debut: "Sur le papier cloué, trois lignes, sans signature. « <em>Rendez la lumière et le charbon, ou nous murons. Avant demain soir.</em> » Les deux camps ont reçu le même. Chacun est persuadé que c'est l'autre. « Et… ou… », murmure Truchement. « Les plus petits mots sont les pires. »",
  but: "Trouve qui écrit ces papiers, et empêche une bêtise.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La reine hurle : « Prévenez ceux du ciel <em>ou</em> ceux qui ont du charbon ! » L'un, ou l'autre, ou les deux. Si on se trompe de petit mot, la moitié du royaume ne sera pas prévenue.",
      demande: "Quelle condition dit ce « ou » ?",
      montre: ["for d in Delegue.objects.filter(@).order_by(\"id\"):", "    print(d.nom)"],
      choix: [
        { t: "camp=\"ciel\", sacs__gt=0", non: "La virgule dit « et » : seulement ceux du ciel <em>qui ont aussi</em> du charbon. Presque personne." },
        { t: "Q(camp=\"ciel\") & Q(sacs__gt=0)", non: "L'esperluette, c'est encore « et »." },
        { t: "Q(camp=\"ciel\") | Q(sacs__gt=0)", oui: true }
      ],
      preuve: { lang: "django", sortie: "Suie\nMonsieur Deux\nCinabre", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "    sacs = models.IntegerField()", "# console", "from django.db.models import Q", "from paix.models import Delegue", "for n, c, s in [(\"Suie\", \"ciel\", 0), (\"Monsieur Deux\", \"fond\", 8), (\"Cinabre\", \"ciel\", 3), (\"Monsieur Six\", \"fond\", 0)]: Delegue.objects.create(nom=n, camp=c, sacs=s)", "@"] },
      indices: [
        "Entre des arguments ordinaires, la virgule veut toujours dire « et ».",
        "Pour un « ou », il faut emballer chaque condition dans un <code>Q</code>.",
        "Et les relier par une barre droite."
      ],
      reussite: "Tout le monde est prévenu, d'un côté comme de l'autre. Monsieur Six, qui n'est ni du ciel ni charbonnier, continue sa sieste. Il a bien de la chance.",
      trouve: "<code>Q(…) | Q(…)</code> : ou. <code>&amp;</code> : et. <code>~Q(…)</code> : non. La simple virgule dit toujours « et »."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dans l'affolement, on distribue le charbon. Il y a 5 sacs. Suie et Monsieur Deux lisent tous les deux « 5 » au même instant, en prennent un chacun, et notent ce qui reste.",
      demande: "Combien de sacs le registre annonce-t-il ?",
      montre: ["suie = Reserve.objects.get(id=1)", "deux = Reserve.objects.get(id=1)", "suie.sacs = suie.sacs - 1", "suie.save()", "deux.sacs = deux.sacs - 1", "deux.save()", "print(Reserve.objects.get(id=1).sacs)"],
      reponses: ["4"],
      faux: [
        { t: "3", non: "C'est ce qu'il reste <em>pour de vrai</em>. Mais Monsieur Deux avait lu 5, lui aussi, et il écrit par-dessus." },
        { t: "5", non: "Chacun a bien enregistré. Suis les deux copies, l'une après l'autre." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Reserve(models.Model): sacs = models.IntegerField()", "# console", "from paix.models import Reserve", "Reserve.objects.create(sacs=5)", "@"] },
      indices: [
        "Les deux ont lu le même nombre, avant que l'autre n'écrive.",
        "Chacun calcule cinq moins un.",
        "Le second efface ce que le premier vient d'écrire."
      ],
      reussite: "Quatre au registre, trois dans la cave. Il manque un sac. « VOUS NOUS VOLEZ ! — C'EST VOUS ! » Le premier mot traduit sans aucun adoucissement depuis cent ans. Truchement s'assoit, livide.",
      trouve: "Lire, calculer en Python, réécrire : deux personnes à la fois, et l'un des deux gestes se perd."
    },
    {
      type: "toucher", code: true,
      recit: "« Personne n'a volé, dis-tu. Vous avez soustrait au même moment. » Il faudrait que ce soit le registre lui-même qui retire un sac, à partir de ce qu'il contient <em>vraiment</em>.",
      demande: "Quelle ligne chacun aurait-il dû écrire ?",
      montre: ["for qui in [\"Suie\", \"Monsieur Deux\"]:", "    @", "print(Reserve.objects.get(id=1).sacs)"],
      choix: [
        { t: "Reserve.objects.filter(id=1).update(sacs=copie.sacs - 1)", non: "Encore la vieille copie : le calcul se fait ici, avec un nombre périmé." },
        { t: "Reserve.objects.filter(id=1).update(sacs=F(\"sacs\") - 1)", oui: true },
        { t: "Reserve.objects.filter(id=1).update(sacs=\"sacs - 1\")", non: "Un texte, dans une case de nombres. La base relit deux fois, et refuse." }
      ],
      preuve: { lang: "django", sortie: "3", dans: ["# paix/models.py", "from django.db import models", "class Reserve(models.Model): sacs = models.IntegerField()", "# console", "from django.db.models import F", "from paix.models import Reserve", "copie = Reserve.objects.create(sacs=5)", "@"] },
      indices: [
        "Le calcul doit se faire dans la base, pas dans Python.",
        "Il existe un petit mot d'une lettre qui veut dire « la valeur de cette colonne, là-bas ».",
        "<code>F</code>, avec le nom de la colonne entre guillemets."
      ],
      reussite: "Trois. Les deux camps recomptent, chacun de son côté de la cave, et se retrouvent nez à nez devant le même sac. « … » dit Suie. « … », répond Monsieur Deux. Pas besoin d'interprète.",
      trouve: "<code>update(sacs=F(\"sacs\") - 1)</code> : la base lit et écrit d'un seul geste. Rien ne se perd."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le papier cloué. Depuis cent ans, combien en a-t-on reçu, sans signature, qui parlent de murs ou de briques ? Tous les ordres sont archivés. La lampe éteinte, le nom effacé, l'ultimatum. Cherche-les ensemble.",
      demande: "Les <code>Ordre</code> dont le <code>texte</code> contient <code>mur</code> ou <code>brique</code> (majuscules ou non), et dont l'<code>auteur</code> est vide.",
      montre: ["suspects = @", "for o in suspects.order_by(\"annee\"):", "    print(o.annee, o.texte)"],
      reponses: ["Ordre.objects.filter(Q(texte__icontains=\"mur\") | Q(texte__icontains=\"brique\"), auteur__isnull=True)", "Ordre.objects.filter(Q(texte__icontains=\"brique\") | Q(texte__icontains=\"mur\"), auteur__isnull=True)", "Ordre.objects.filter(auteur__isnull=True).filter(Q(texte__icontains=\"mur\") | Q(texte__icontains=\"brique\"))", "Ordre.objects.filter(Q(texte__icontains=\"mur\") | Q(texte__icontains=\"brique\")).filter(auteur__isnull=True)", "Ordre.objects.filter((Q(texte__icontains=\"mur\") | Q(texte__icontains=\"brique\")) & Q(auteur__isnull=True))"],
      faux: [
        { t: "Ordre.objects.filter(auteur__isnull=True, Q(texte__icontains=\"mur\") | Q(texte__icontains=\"brique\"))", non: "Python s'étrangle : les <code>Q</code> passent toujours <em>avant</em> les arguments qui portent un nom." },
        { t: "Ordre.objects.filter(texte__icontains=\"mur\", texte__icontains=\"brique\", auteur__isnull=True)", non: "Deux fois le même nom, et de toute façon la virgule dirait « et »." },
        { t: "Ordre.objects.filter(Q(texte__icontains=\"mur\") | Q(texte__icontains=\"brique\"))", non: "Il y a aussi les ordres signés, ceux des vrais maçons. On ne veut que les anonymes." },
        { t: "Ordre.objects.filter(Q(texte__icontains=\"mur\") & Q(texte__icontains=\"brique\"), auteur__isnull=True)", non: "Ceux qui contiennent les deux mots à la fois. Il se contente souvent d'un seul." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "1 Un mur vous protégerait.\n54 Commandez des briques.\n100 Ou nous murons.", dans: ["# paix/models.py", "from django.db import models", "class Ordre(models.Model):", "    annee = models.IntegerField()", "    texte = models.TextField()", "    auteur = models.CharField(max_length=60, null=True)", "# console", "from django.db.models import Q", "from paix.models import Ordre", "for a, t, x in [(54, \"Commandez des briques.\", None), (1, \"Un mur vous protégerait.\", None), (30, \"Réparer le mur du potager.\", \"Suie\"), (100, \"Ou nous murons.\", None), (70, \"Moins de sel.\", None)]: Ordre.objects.create(annee=a, texte=t, auteur=x)", "@"] },
      indices: [
        "Deux <code>Q</code> reliés par la barre du « ou », puis une condition ordinaire.",
        "« Contient, sans regarder les majuscules » : <code>__icontains</code>.",
        "Les <code>Q</code> d'abord, une virgule, puis <code>auteur__isnull=True</code>."
      ],
      reussite: "Cent ans de petits papiers. « Un mur vous protégerait. » « Commandez des briques. » « Ou nous murons. » Toujours la même encre, toujours le même mortier dans les coins."
    }
  ],
  fin: "Tu lèves les yeux. Pendant la dispute, le mur a gagné deux rangs. On ne voit plus la lampe bleue. Maître Grabuge essuie sa truelle. « Je vois que l'ambiance se dégrade, dit-il aimablement. Rassurez-vous. J'ai de quoi finir. »",
  acquis: "Tu sais écrire un vrai « ou », dire « non », et calculer directement dans la base.",
  suite: "« On ne peut pas l'accuser avec un peu de mortier, dit Suie. — Non, dis-tu. Mais un homme comme lui garde ses factures. » Monsieur Deux a un petit sourire. C'est la première fois que tu en vois un, de ce côté-là. « LES CHIFFRES, dit-il. ENFIN. »"
};
