/* Leçon 12 — « La Langue fourchue », épisode 12 : range, in, istartswith, isnull. Ce que NULL veut dire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Le mot de quatre lettres",
  decor: "table-registre",
  decorFin: "table-case-vide",
  avant: "La petite sœur de la reine a disparu il y a cent ans, à six ans. Aujourd'hui, Madame Un a posé son pouce sur un papier, et le papier a brûlé. À la porte du royaume d'en bas, il y a un registre.",
  debut: "Il est plus haut que Tison. Tous ceux qui entrent chez les Alignés y sont, avec l'année d'entrée et l'année de sortie. Cent ans de passages : des mineurs, des marchands, un éléphant. « SI ELLE EST ENTRÉE, dit Monsieur Deux, C'EST LÀ. »",
  but: "Retrouve une enfant de six ans dans cent ans de passages.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La reine ne sait plus très bien : l'an un, l'an deux, l'an trois ? Elle avait huit ans, tout s'est mélangé. Prends donc les trois premières années, de la première à la dernière, bords compris.",
      demande: "Quelle condition garde les années 1, 2 et 3 ?",
      montre: ["for p in Passage.objects.filter(@).order_by(\"entree\"):", "    print(p.entree, p.nom)"],
      choix: [
        { t: "entree__range=(1, 3)", oui: true },
        { t: "entree__in=(1, 3)", non: "L'an un et l'an trois, et rien entre les deux : <code>in</code> veut la liste exacte." },
        { t: "entree__gt=1, entree__lt=3", non: "Strictement plus grand, strictement plus petit : il ne reste que l'an deux." }
      ],
      preuve: { lang: "django", sortie: "1 un mineur\n2 un marchand\n3 un éléphant", dans: ["# paix/models.py", "from django.db import models", "class Passage(models.Model):", "    nom = models.CharField(max_length=60)", "    entree = models.IntegerField()", "# console", "from paix.models import Passage", "for n, e in [(\"un mineur\", 1), (\"un marchand\", 2), (\"un éléphant\", 3), (\"un facteur\", 50)]: Passage.objects.create(nom=n, entree=e)", "@"] },
      indices: [
        "Entre deux bornes, comprises : en SQL, c'est <code>BETWEEN</code>.",
        "L'un des mots veut dire « intervalle ».",
        "Il reçoit deux nombres : le premier, le dernier."
      ],
      reussite: "Trois ans de passages. Encore des centaines de lignes. L'éléphant est ressorti le jour même, assez vexé. Il était trop large pour la deuxième galerie.",
      trouve: "<code>__range=(a, b)</code> : de a à b, bornes comprises. <code>__in=[…]</code> : exactement ces valeurs-là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le dragon de bois est resté sur le drap. Tison le retourne : sous le ventre, un trait qui descend, un trait qui remonte. « Une lettre ! » Un V. Dans le registre, on écrit comme on veut, en grand ou en petit.",
      demande: "Les passages dont l'<code>entree</code> vaut 1 et dont le <code>nom</code> commence par <code>v</code>, en majuscule ou en minuscule.",
      montre: ["for p in @:", "    print(p.nom)"],
      reponses: ["Passage.objects.filter(entree=1, nom__istartswith=\"v\")", "Passage.objects.filter(nom__istartswith=\"v\", entree=1)", "Passage.objects.filter(entree=1).filter(nom__istartswith=\"v\")"],
      faux: [
        { t: "Passage.objects.filter(entree=1, nom__icontains=\"v\")", non: "Un V n'importe où : voilà Sylvestre, et la veuve du boulanger. Il doit être au début." },
        { t: "Passage.objects.filter(entree=1, nom=\"v\")", non: "Quelqu'un qui s'appellerait V, tout court ? Personne." },
        { t: "Passage.objects.filter(nom__istartswith=\"v\")", non: "Cent ans de Victor et de Violette. On ne cherche que l'an un." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Violaine, lavandière\nvermeille", dans: ["# paix/models.py", "from django.db import models", "class Passage(models.Model):", "    nom = models.CharField(max_length=60)", "    entree = models.IntegerField()", "# console", "from paix.models import Passage", "for n, e in [(\"Sylvestre\", 1), (\"Violaine, lavandière\", 1), (\"vermeille\", 1), (\"la veuve du boulanger\", 1), (\"Victor\", 40)]: Passage.objects.create(nom=n, entree=e)", "@"] },
      indices: [
        "Deux conditions dans le même <code>filter</code>.",
        "« Commence par », en anglais, en un seul mot : <em>startswith</em>.",
        "Avec un <em>i</em> devant, pour se moquer des majuscules."
      ],
      reussite: "Deux noms. Violaine, lavandière, d'une belle écriture de grande personne. Et juste en dessous, tout petit, tout penché, sans majuscule, avec les L à l'envers : <em>vermeille</em>.",
      trouve: "<code>__istartswith</code> : commence par… Avec le <em>i</em>, les majuscules ne comptent pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Vermeille ! souffle Tison. Elle est entrée ! » Il court déjà. Monsieur Deux le retient par la queue. « ENTRER, C'EST UNE COLONNE. SORTIR, C'EST UNE AUTRE. » Et il pose l'ongle sur la dernière case.",
      demande: "Qui s'affiche ?",
      montre: ["Passage.objects.create(nom=\"l'éléphant\", entree=3, sortie=3)", "Passage.objects.create(nom=\"vermeille\", entree=1)          # sortie : null=True", "Passage.objects.create(nom=\"Violaine\", entree=1, sortie=9)", "for p in Passage.objects.filter(sortie__isnull=True):", "    print(p.nom, p.sortie)"],
      reponses: ["vermeille None"],
      faux: [
        { t: "vermeille 0", non: "Zéro serait une année. Ici, on n'a rien écrit : la case est vide, <code>None</code> en Python, <code>NULL</code> chez eux." },
        { t: "l'éléphant 3\nViolaine 9", non: "Ceux-là ont une date de sortie. <code>isnull=True</code> cherche ceux qui n'en ont pas." },
        { t: "vermeille NULL", non: "Presque : <code>NULL</code>, c'est leur mot. En Python, on lit <code>None</code>." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Passage(models.Model):", "    nom = models.CharField(max_length=60)", "    entree = models.IntegerField()", "    sortie = models.IntegerField(null=True)", "# console", "from paix.models import Passage", "@"] },
      indices: [
        "Pour l'une des trois, on n'a pas donné de <code>sortie</code>.",
        "<code>__isnull=True</code> garde les cases vides.",
        "En Python, une case vide se lit <code>None</code>."
      ],
      reussite: "Tu suis l'ongle de Monsieur Deux. Entrée : an 1. Sortie : <code>NULL</code>. « Voilà, dit Truchement, derrière toi. C'est ce qu'ils nous ont répondu. J'avais douze ans. C'était mon premier jour. »",
      trouve: "<code>__isnull=True</code> trouve les cases vides : <code>NULL</code> en SQL, <code>None</code> en Python."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il y a peut-être d'autres cases vides. Il faut en être sûr. Tu demandes à tout le registre, cent ans d'un coup, qui est entré et n'est jamais ressorti. Truchement traduit. Sa voix n'est plus qu'un fil.",
      demande: "En une ligne : le <em>nombre</em> de passages dont la <code>sortie</code> est vide.",
      montre: ["combien = @", "print(combien)"],
      reponses: ["Passage.objects.filter(sortie__isnull=True).count()", "Passage.objects.filter(sortie=None).count()"],
      faux: [
        { t: "Passage.objects.filter(sortie=0).count()", non: "Personne n'est sorti « en l'an zéro ». Vide n'est pas zéro." },
        { t: "Passage.objects.filter(sortie__isnull=False).count()", non: "Ceux qui sont ressortis ! C'est le contraire." },
        { t: "Passage.objects.filter(sortie__isnull=True)", non: "Tu as les lignes. On te demande combien : il manque un maillon au bout." },
        { t: "Passage.objects.filter(sortie__null=True).count()", non: "Le mot exact pose une question : <em>is null ?</em>" }
      ],
      preuve: { lang: "django", affiche: true, sortie: "1", dans: ["# paix/models.py", "from django.db import models", "class Passage(models.Model):", "    nom = models.CharField(max_length=60)", "    entree = models.IntegerField()", "    sortie = models.IntegerField(null=True)", "# console", "from paix.models import Passage", "for n, e, s in [(\"un mineur\", 1, 1), (\"vermeille\", 1, None), (\"Violaine\", 1, 9), (\"l'éléphant\", 3, 3), (\"un facteur\", 50, 50)]: Passage.objects.create(nom=n, entree=e, sortie=s)", "@"] },
      indices: [
        "Choisir les bonnes lignes, puis les compter.",
        "La condition, c'est celle que tu viens de lire.",
        "Compter, c'est la base qui le fait, avec un verbe de cinq lettres."
      ],
      reussite: "Un. En cent ans, une seule personne est entrée et n'est pas ressortie. « Donc… elle n'est plus <em>rien</em> », murmure Tison, qui n'y comprend plus grand-chose. Monsieur Deux se tourne vers lui."
    }
  ],
  fin: "« QUI VOUS A APPRIS CELA ? <code>NULL</code>, CE N'EST PAS RIEN. RIEN, C'EST ZÉRO. <code>NULL</code>, C'EST : <em>on ne sait pas encore</em>. » Pour la première fois, il n'a pas crié. « Elle n'est pas ressortie. C'est tout ce qu'on a dit, pendant cent ans. Elle est toujours ici. »",
  acquis: "Tu sais chercher dans un intervalle, un début de mot, une case vide, et ce que veut dire <code>NULL</code>.",
  suite: "La tasse de Truchement se brise. Il l'avait gardée, l'autre, celle du troisième jour. « Un mot, dit-il. Cent ans, pour un mot. » Tison, lui, tire sur ta manche. « Toujours ici. Mais ici <em>où</em> ? »"
};
