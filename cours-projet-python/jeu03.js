/* Leçon 3 — « Pas l'ombre d'un dragon », épisode 3 : du (0,n)-(1,1) à la ForeignKey, PROTECT, max_digits, le modèle Ombre.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Ça prend du temps",
  decor: "cagnard-prune",
  decorFin: "cagnard-plouf",
  avant: "L'ombre immense couvre la place. Elle a deux ailes, et un long cou. « C'est sa maman », a dit une petite fille.",
  debut: "« La maman de qui ? » Prune, sept ans, soulève son chapeau. Dessous, il y a un œuf : brun, dur comme un caillou, tout en écailles. « De lui. Je le couve depuis deux ans. — Et alors ? — Ça prend du temps. » Ici, chaque famille a son œuf de dragon, sur une étagère. Depuis toujours.",
  but: "Passer du plan à la base : une chose, une table ; un lien, une clé.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La mairesse veut la liste des œufs, et vite. Tu dessines d'abord le plan. Une famille garde plusieurs œufs, ou aucun. Un œuf, lui, n'a qu'une famille.",
      demande: "Que faut-il écrire dans l'œuf ?",
      montre: ["# FAMILLE (0,n) — garde — (1,1) OEUF", "", "class Famille(models.Model):", "    nom = models.CharField(max_length=100)", "", "class Oeuf(models.Model):", "    @"],
      choix: [
        { t: "famille = models.CharField(max_length=100)", non: "Un nom recopié sur chaque œuf. À la première faute d'orthographe, une famille en devient deux." },
        { t: "famille = models.ForeignKey(Famille, on_delete=models.PROTECT)", oui: true },
        { t: "famille = models.ManyToManyField(Famille)", non: "Un œuf dans dix familles à la fois ? Le (1,1) dit : une, et une seule." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "@", "# console", "from boutique.models import Famille, Oeuf", "f = Famille.objects.create(nom=\"Prune\")", "for i in range(2): Oeuf.objects.create(famille=f)", "print(\"la famille Prune en garde\", f.oeuf_set.count())"], sortie: "la famille Prune en garde 2" },
      indices: [
        "Regarde du côté de l'œuf : (1,1). Une famille, exactement.",
        "Il lui faut un renvoi vers la fiche de sa famille. Un seul.",
        "Un renvoi vers une autre table, c'est une clé étrangère."
      ],
      reussite: "Chaque œuf sait à qui il est. « Prune, c'est joli, dis-tu. Qu'est-ce que cela veut dire ? — Rien », répond-elle. Elle ne se penche pas pour voir : quand on couve, on se tient droit.",
      trouve: "(1,1) d'un côté : c'est là que va la <code>ForeignKey</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et si une famille déménage ? » demande le capitaine. Il arrive qu'on en ait assez du soleil. Tu rayes la famille Olive, pour voir. Son œuf est toujours sur l'étagère.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# famille : on_delete=models.PROTECT", "try:", "    olive.delete()", "    print(\"partis\")", "except ProtectedError:", "    print(\"et l'œuf ?\")", "", "print(Oeuf.objects.count())"],
      reponses: ["et l'œuf ?\n1"],
      faux: [
        { t: "partis\n0", non: "Tu décris <code>CASCADE</code> : la famille s'en va, et l'œuf avec elle, sans prévenir." },
        { t: "partis\n1", non: "Un œuf qui renvoie vers une famille disparue ? La base ne l'accepterait jamais." },
        { t: "et l'œuf ?\n0", non: "Le refus est arrivé avant tout le reste. Rien n'a bougé : compte encore." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Famille(models.Model):", "    nom = models.CharField(max_length=100)", "class Oeuf(models.Model):", "    famille = models.ForeignKey(Famille, on_delete=models.PROTECT)", "# console", "from django.db.models import ProtectedError", "from boutique.models import Famille, Oeuf", "olive = Famille.objects.create(nom=\"Olive\"); Oeuf.objects.create(famille=olive)", "@"] },
      indices: [
        "Le mot est clair : il protège.",
        "On ne supprime pas une famille dont un œuf dépend encore. Django lève une erreur.",
        "Puis on compte les œufs. A-t-on supprimé quoi que ce soit ?"
      ],
      reussite: "On ne raye personne tant qu'il reste un œuf derrière. « Très bien, dit le capitaine. Un œuf sans surveillance, c'est un début d'incendie. »",
      trouve: "<code>PROTECT</code> refuse. <code>CASCADE</code> emporte tout. C'est un choix, pas un détail."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au tour des ombres. Un prix, c'est une case. Six chiffres en tout, dont deux après la virgule. « Et si la grande coûtait très, très cher ? » demande la mairesse, qui a des projets.",
      demande: "Quel est le plus grand prix que cette case accepte ? Écris-le comme en Python.",
      montre: ["prix = models.DecimalField(max_digits=6,", "                           decimal_places=2)"],
      reponses: ["9999.99"],
      faux: [
        { t: "999999.99", non: "Cela fait huit chiffres. <code>max_digits</code> les compte tous, ceux d'après la virgule aussi." },
        { t: "999999", non: "Six chiffres, mais aucun après la virgule. Deux places leur sont réservées, toujours." },
        { t: "10000.00", non: "Compte-les : sept. Un de trop." },
        { t: "9999,99", non: "Le compte est bon. Mais Python met un point, là où nous mettons une virgule." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Ombre(models.Model):", "    @", "# console", "from decimal import Decimal", "from django.core.exceptions import ValidationError", "from boutique.models import Ombre", "def passe(p):", "    try: Ombre(prix=Decimal(p)).full_clean()", "    except ValidationError: return False", "    return True", "print(max((p for p in (\"99.99\", \"9999.99\", \"10000.00\", \"999999.00\", \"999999.99\") if passe(p)), key=Decimal))"] },
      indices: [
        "Deux chiffres sont déjà pris, après la virgule.",
        "Combien en reste-t-il, devant ?",
        "Mets le plus grand chiffre partout."
      ],
      reussite: "« Dix mille, ça ne rentre pas ? — Pas dans la case. — Dommage », dit la mairesse. Elle note quelque chose sur son éventail.",
      trouve: "<code>max_digits=6, decimal_places=2</code> : jusqu'à 9999.99, et pas un centime de plus."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une ombre a un nom. On en a plusieurs exemplaires : M. Tilleul en livrait une par jour, tout l'été. Et chacune est rangée dans un rayon, que l'on ne jette pas tant qu'il est plein.",
      demande: "Dans Ombre : nom, 200 signes au plus ; stock_location, un entier jamais négatif, 0 au départ ; rayon, un lien vers Rayon, protégé.",
      montre: ["class Ombre(models.Model):", "    @"],
      reponses: ["nom = models.CharField(max_length=200)\nstock_location = models.PositiveIntegerField(default=0)\nrayon = models.ForeignKey(Rayon, on_delete=models.PROTECT)"],
      faux: [
        { t: "nom = models.CharField(max_length=200)\nstock_location = models.IntegerField(default=0)\nrayon = models.ForeignKey(Rayon, on_delete=models.PROTECT)", non: "Moins trois ombres au rayon ? Il l'accepterait. Choisis l'entier qui refuse." },
        { t: "nom = models.CharField(max_length=200)\nstock_location = models.PositiveIntegerField(default=0)\nrayon = models.ForeignKey(Rayon, on_delete=models.CASCADE)", non: "On jette un rayon, et ses ombres partent avec. Sans un bruit." },
        { t: "nom = models.CharField(max_length=200)\nstock_location = models.PositiveIntegerField()\nrayon = models.ForeignKey(Rayon, on_delete=models.PROTECT)", non: "Sans valeur de départ, la base refuse la première ombre que l'on pose sans compter." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "@", "# console", "from django.db import IntegrityError, transaction", "from django.db.models import ProtectedError", "from boutique.models import Ombre, Rayon", "r = Rayon.objects.create(nom=\"Messieurs\"); o = Ombre.objects.create(nom=\"M. Tilleul\", rayon=r)", "print(o.nom, \":\", o.stock_location, \"au rayon\", r.nom)", "try:", "    with transaction.atomic(): o.stock_location -= 1; o.save()", "    print(\"moins une : accepté\")", "except IntegrityError: print(\"moins une : refusé\")", "try: r.delete(); print(\"rayon jeté\")", "except ProtectedError: print(\"rayon gardé\")"], sortie: "M. Tilleul : 0 au rayon Messieurs\nmoins une : refusé\nrayon gardé" },
      indices: [
        "Trois lignes : un nom, le signe égal, un champ de <code>models</code>.",
        "Du texte court, un entier positif, puis un lien.",
        "<code>CharField</code>, <code>PositiveIntegerField</code>, <code>ForeignKey</code> : à chacun ses réglages, entre parenthèses."
      ],
      reussite: "Tu écris la migration, tu l'appliques, tu l'enregistres dans Git. Une page déjà jouée ne se récrit pas : la prochaine fois, on en ajoutera une."
    }
  ],
  fin: "Deux cent six familles, deux cent six œufs. Et leur mère, sur la place. Toute la ville regarde en l'air. « Pas l'ombre d'un dragon », dit le capitaine Arrosoir. « Si, dit Tison. L'ombre, on l'a. » Le capitaine remplit un deuxième seau.",
  acquis: "Tu sais lire un plan, et en faire des modèles.",
  suite: "Au coucher du soleil, il vide le seau du jour, comme chaque soir, dans un coin de la place. « Il faut bien le vider quelque part. » Plouf. Le chat, qui dort toujours là, ne bouge pas. Et puis, dans la grande ombre, au même endroit : <em>plouf</em>. Il n'y a personne."
};
