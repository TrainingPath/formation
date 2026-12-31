/* Leçon 15 — « La Langue fourchue », épisode 15 : aggregate, annotate, filtrer un compte, values + annotate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "À qui profite le mur",
  decor: "table-chiffres",
  decorFin: "table-facture",
  avant: "Depuis cent ans, des papiers anonymes conseillent aux deux camps de bâtir des murs. Maître Grabuge a toujours de quoi finir. Mais un homme comme lui garde ses factures.",
  debut: "Monsieur Deux a passé la nuit à copier. Cent ans de ventes de briques, des deux côtés, enfin réunies dans une seule table : qui a vendu, qui a acheté, combien. Il a de l'encre jusqu'aux coudes, et l'air parfaitement heureux. « DEMANDEZ-MOI QUELQUE CHOSE », dit-il.",
  but: "Fais parler les chiffres.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Pour commencer, un seul nombre, pour toute la table », propose Suie. Un essai sur trois ventes. <code>aggregate</code> ne rend pas une liste : il rend un dictionnaire, tout de suite, avec l'étiquette qu'on a choisie.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["for prix in [100, 250, 150]:", "    Vente.objects.create(prix=prix)", "print(Vente.objects.aggregate(total=Sum(\"prix\")))"],
      reponses: ["{'total': 500}"],
      faux: [
        { t: "500", non: "Le nombre est bon. Mais il arrive dans un dictionnaire, avec son étiquette." },
        { t: "{'prix__sum': 500}", non: "Ce serait l'étiquette automatique. Ici, on en a donné une." },
        { t: "[100, 250, 150]", non: "Ça, ce sont les ventes. On en a demandé la somme." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Vente(models.Model): prix = models.IntegerField()", "# console", "from django.db.models import Sum", "from paix.models import Vente", "@"] },
      indices: [
        "Cent, plus deux cent cinquante, plus cent cinquante.",
        "Le résultat est un dictionnaire Python, avec une seule clé.",
        "La clé, c'est le nom écrit devant <code>Sum</code>."
      ],
      reussite: "« EXACT. » Monsieur Deux enlève ses lunettes, les essuie, les remet. « On n'a jamais eu quelqu'un pour poser des questions, dit-il. Chez nous, on les range, c'est tout. »",
      trouve: "<code>aggregate(nom=Sum(…))</code> : un dictionnaire, tout de suite, pour toute la table."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Et par client ? » Avec <code>annotate</code>, chaque client reçoit son propre compte, collé sur lui comme une étiquette. Même celui qui n'a rien acheté. Tison a demandé qu'on y mette le chat.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# le ciel : 2 achats · le fond : 1 achat · le chat : aucun", "for c in Client.objects.annotate(nb=Count(\"achats\")).order_by(\"-nb\"):", "    print(c.nom, c.nb)"],
      reponses: ["le ciel 2\nle fond 1\nle chat 0"],
      faux: [
        { t: "le ciel 2\nle fond 1", non: "Le chat est client aussi. Personne ne disparaît parce qu'il n'a rien acheté." },
        { t: "le chat 0\nle fond 1\nle ciel 2", non: "Le signe moins, devant <code>nb</code> : du plus grand au plus petit." },
        { t: "3", non: "Ça, ce serait <code>aggregate</code>, un total pour tout le monde. Ici, chacun a le sien." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Client(models.Model): nom = models.CharField(max_length=60)", "class Vente(models.Model): client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name=\"achats\")", "# console", "from django.db.models import Count", "from paix.models import Client, Vente", "ciel, fond, chat = [Client.objects.create(nom=n) for n in (\"le ciel\", \"le fond\", \"le chat\")]", "for c in (ciel, fond, ciel): Vente.objects.create(client=c)", "@"] },
      indices: [
        "Une ligne par client, chacun avec son compte.",
        "Ceux qui n'ont rien ont quand même un compte.",
        "Zéro achat, cela s'écrit 0."
      ],
      reussite: "Le chat, zéro brique. « C'est le seul innocent », dit Suie. Puis on lance la vraie table. Les deux camps ont acheté, chaque année, depuis cent ans. La même quantité, au sac près.",
      trouve: "<code>annotate(nb=Count(…))</code> : un compte <em>par objet</em>, même à zéro. C'est un <code>GROUP BY</code>."
    },
    {
      type: "ordonner", code: true,
      recit: "« Combien de clients ont acheté au moins deux fois ? » demande la reine, qui s'est approchée sans bruit. Il faut étiqueter, puis garder, puis compter ceux qui restent. Dans cet ordre-là.",
      demande: "Range les maillons.",
      montre: ["reguliers = (Client.objects", "    @", ")", "print(reguliers)"],
      morceaux: [".annotate(nb=Count(\"achats\"))", ".filter(nb__gte=2)", ".count()"],
      preuve: { lang: "django", sortie: "2", dans: ["# paix/models.py", "from django.db import models", "class Client(models.Model): nom = models.CharField(max_length=60)", "class Vente(models.Model): client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name=\"achats\")", "# console", "from django.db.models import Count", "from paix.models import Client, Vente", "ciel, fond, chat, potier = [Client.objects.create(nom=n) for n in (\"le ciel\", \"le fond\", \"le chat\", \"le potier\")]", "for c in (ciel, fond, ciel, fond, potier): Vente.objects.create(client=c)", "@"] },
      indices: [
        "On ne peut trier sur une étiquette qu'une fois qu'elle est collée.",
        "Et compter vient en dernier : après, il ne reste qu'un nombre.",
        "Coller, garder, compter."
      ],
      reussite: "Deux. Le ciel, et le fond. « Lui, dit la reine, il m'a dit que <em>vous</em> commandiez des murs. » Derrière les briques, la voix de Madame Un : « IL NOUS A DIT QUE C'ÉTAIT VOUS. »",
      trouve: "<code>annotate(…).filter(nb__gte=2)</code> : filtrer sur un compte. En SQL, c'est <code>HAVING</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la vraie question. Pas qui achète : qui <em>vend</em>. On regroupe toutes les ventes par vendeur, on additionne, et on met le plus riche en haut. Dans la salle, quelqu'un range sa truelle, très doucement.",
      demande: "Les <code>Vente</code> regroupées par <code>vendeur</code>, avec <code>total</code>, la somme des <code>prix</code>, du plus grand au plus petit.",
      montre: ["lignes = @", "for l in lignes:", "    print(l[\"vendeur\"], l[\"total\"])"],
      reponses: ["Vente.objects.values(\"vendeur\").annotate(total=Sum(\"prix\")).order_by(\"-total\")"],
      faux: [
        { t: "Vente.objects.annotate(total=Sum(\"prix\")).order_by(\"-total\")", non: "Une étiquette par <em>vente</em>, et chacune toute seule. Dis d'abord par quoi tu regroupes." },
        { t: "Vente.objects.values(\"vendeur\").aggregate(total=Sum(\"prix\")).order_by(\"-total\")", non: "<code>aggregate</code> réduit tout à un seul nombre. Il n'y a plus rien à trier." },
        { t: "Vente.objects.values(\"vendeur\").annotate(total=Sum(\"prix\")).order_by(\"total\")", non: "Le plus pauvre en haut : un potier, quarante sous. Retourne le tri." },
        { t: "Vente.objects.values(\"vendeur\").annotate(total=Count(\"prix\")).order_by(\"-total\")", non: "Tu comptes les factures. On veut l'argent." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Grabuge et Fils 98000\nun potier 40", dans: ["# paix/models.py", "from django.db import models", "class Vente(models.Model):", "    vendeur = models.CharField(max_length=60)", "    prix = models.IntegerField()", "# console", "from django.db.models import Count, Sum", "from paix.models import Vente", "for v, p in [(\"un potier\", 40), (\"Grabuge et Fils\", 48000), (\"Grabuge et Fils\", 50000)]: Vente.objects.create(vendeur=v, prix=p)", "@"] },
      indices: [
        "Trois maillons : par quoi l'on regroupe, ce que l'on calcule, comment l'on trie.",
        "Regrouper par une colonne : <code>values(…)</code>, avant <code>annotate</code>.",
        "Additionner : <code>Sum</code>. Trier à l'envers : un signe moins, dans les guillemets."
      ],
      reussite: "Un potier, quarante sous, une année. Et tout le reste. « Grabuge et Fils », lit la reine, à voix haute. « GRABUGE ET FILS », lit Madame Un. En même temps. Elles se taisent, surprises."
    }
  ],
  fin: "« Simple coïncidence », dit Maître Grabuge, déjà près de la porte. Monsieur Deux tourne une page. « LA PREMIÈRE VENTE, dit-il. AU VIEUX ROI. CENT MILLE BRIQUES. » Il pose l'ongle sur la date. « Le quatre mars de l'an un. » Le lendemain.",
  acquis: "Tu sais faire calculer la base : un total, un compte par objet, un total par groupe.",
  suite: "Le lendemain de la disparition, quelqu'un avait déjà pris la commande. « Il était là, dit Suie. Le grand-père. <em>Dans la salle.</em> » Il existe un procès-verbal de ce jour-là. Mot pour mot. Quatre cent sept répliques. Personne ne l'a jamais relu."
};
