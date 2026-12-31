/* Leçon 7 — « La Langue fourchue », épisode 7 : le QuerySet paresseux, son cache, chaque méthode en rend un nouveau.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Il parle en dormant",
  decor: "table-sommeil",
  decorFin: "table-nuit",
  avant: "Quelqu'un a éteint toutes les lampes du royaume avec un seul ordre, et il y avait du mortier sur le papier. Les deux camps ne se parlent plus qu'à travers Truchement. Il est épuisé.",
  debut: "Il dort debout, entre deux phrases. « Ne le réveillez que s'il le faut, dit le vieux Suie. C'est comme cela qu'il a tenu cent ans : tant qu'on n'a pas besoin de la réponse, il ne dit rien. » Tison s'assoit à côté de lui, avec une ardoise, et compte.",
  but: "Obtiens ce qu'il te faut en le réveillant le moins possible.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il te faut deux choses sur les gens du fond : leurs noms, puis leurs rangs. D'abord avec une seule liste, que tu gardes. Ensuite, comme les gens pressés, en reposant toute la question à chaque fois.",
      demande: "Que marque l'ardoise de Tison, les deux fois ?",
      montre: ["fond = Delegue.objects.filter(camp=\"fond\")", "noms = [d.nom for d in fond]", "rangs = [d.rang for d in fond]", "print(len(connection.queries))", "noms = [d.nom for d in Delegue.objects.filter(camp=\"fond\")]", "rangs = [d.rang for d in Delegue.objects.filter(camp=\"fond\")]", "print(len(connection.queries))"],
      reponses: ["1\n3"],
      faux: [
        { t: "2\n4", non: "À la deuxième boucle, <code>fond</code> se souvient déjà de ses lignes. Il n'a pas besoin de redemander." },
        { t: "1\n2", non: "La fin fabrique <em>deux</em> QuerySets tout neufs. Chacun a sa mémoire, vide au départ." },
        { t: "0\n0", non: "Une boucle a besoin des vraies lignes. Il faut bien le réveiller." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "    rang = models.IntegerField()", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue", "Delegue.objects.create(nom=\"Madame Un\", camp=\"fond\", rang=1); reset_queries()", "@"] },
      indices: [
        "Un QuerySet déjà parcouru garde ses lignes en mémoire.",
        "Mais seulement <em>lui</em> : un autre, même identique, recommence à zéro.",
        "Une phrase pour les deux premières boucles, puis une par nouveau QuerySet."
      ],
      reussite: "Une phrase, puis deux de plus pour rien. Tison efface l'ardoise avec sa queue. « Tu aurais dû garder ta liste. » Il a l'air fier de savoir quelque chose avant toi.",
      trouve: "Un QuerySet parcouru garde ses lignes : le relire est gratuit. Un second, même identique, repose la question."
    },
    {
      type: "toucher", code: true,
      recit: "Tison veut comprendre ce qui le fait sursauter. Il essaie des petits mots, tout près de son oreille. Pour la plupart, rien : un ronflement. Puis soudain, un œil s'ouvre.",
      demande: "Lequel de ces mots le réveille ?",
      montre: ["ciel = Delegue.objects.filter(camp=\"ciel\")", "@", "print(\"phrases dites :\", len(connection.queries))"],
      choix: [
        { t: "ciel = ciel.exclude(rang=0)", non: "Il marmonne « noté », et se retourne. Affiner la question ne la pose pas." },
        { t: "ciel = ciel.order_by(\"nom\")", non: "Un ordre de tri ? Il le fera quand on aura besoin des lignes. Il ronfle." },
        { t: "if ciel: print(\"Il y a quelqu'un.\")", oui: true }
      ],
      preuve: { lang: "django", sortie: "Il y a quelqu'un.\nphrases dites : 1", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "    rang = models.IntegerField()", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue", "Delegue.objects.create(nom=\"Suie\", camp=\"ciel\", rang=4); reset_queries()", "@"] },
      indices: [
        "Deux de ces lignes ne font que préciser la question.",
        "La troisième veut une réponse, tout de suite : oui, ou non ?",
        "Pour savoir s'il y a quelqu'un, il faut aller voir."
      ],
      reussite: "« Il y a quelqu'un », articule Truchement, et il se rendort. Tison dresse la liste, très sérieux : une boucle, <code>list()</code>, <code>len()</code>, un <code>if</code>. Tout ce qui réclame une réponse.",
      trouve: "Réveillent : une boucle, <code>list</code>, <code>len</code>, un <code>if</code>. Ne réveillent pas : <code>filter</code>, <code>exclude</code>, <code>order_by</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Ce soir, les dragons se réunissent en secret. Tout le monde, sauf Tison, qui répète tout. On l'a retiré de la liste. Et pourtant, il est là, au premier rang, avec des biscuits.",
      demande: "Touche la ligne qui a échoué.",
      montre: ["reunion = Delegue.objects.filter(camp=\"ciel\")", "reunion.exclude(nom=\"Tison\")", "for d in reunion:", "    print(\"Convoquer\", d.nom)"],
      choix: [
        { t: "reunion = Delegue.objects.filter(camp=\"ciel\")", non: "Elle prend tous les dragons, comme prévu. C'est après que ça se gâte." },
        { t: "reunion.exclude(nom=\"Tison\")", oui: true },
        { t: "for d in reunion:", non: "La boucle parcourt fidèlement <code>reunion</code>. Mais <code>reunion</code> contient quoi, à ce moment-là ?" }
      ],
      preuve: { lang: "django", corrige: "reunion = reunion.exclude(nom=\"Tison\")", sortie: "Convoquer Cinabre\nConvoquer Suie", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "# console", "from paix.models import Delegue", "for n in [\"Cinabre\", \"Suie\", \"Tison\"]: Delegue.objects.create(nom=n, camp=\"ciel\")", "@"] },
      indices: [
        "<code>exclude</code> ne change pas le QuerySet : il en rend un <em>nouveau</em>.",
        "Qu'a-t-on fait de ce nouveau ?",
        "Il manque un signe égal, et un nom devant."
      ],
      reussite: "La nouvelle liste était parfaite, et on l'a jetée par terre. Tison, lui, trouve que l'ancienne était très bien. Il propose un biscuit à la reine. Elle en prend un, sans le regarder.",
      trouve: "Chaque méthode rend un <em>nouveau</em> QuerySet : il faut le garder, <code>qs = qs.exclude(…)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu prépares la convocation de demain. Parfois la réunion est discrète, parfois non. On compose la question petit à petit, et Truchement n'en saura rien avant la dernière minute. Il l'a bien mérité.",
      demande: "Dans <code>qs</code>, les délégués du <code>ciel</code>. Si <code>discret</code> est vrai, enlève celui dont le <code>nom</code> est <code>\"Tison\"</code>.",
      montre: ["def convoquer(discret):", "    @", "    return qs"],
      reponses: ["qs = Delegue.objects.filter(camp=\"ciel\")\nif discret:\n    qs = qs.exclude(nom=\"Tison\")"],
      faux: [
        { t: "qs = Delegue.objects.filter(camp=\"ciel\")\nif discret:\n    qs.exclude(nom=\"Tison\")", non: "Tu fabriques la bonne liste, et tu la laisses tomber. Encore." },
        { t: "qs = Delegue.objects.filter(camp=\"ciel\").exclude(nom=\"Tison\")", non: "Il n'est plus jamais invité, même quand on n'a rien à cacher. Il pleurerait." },
        { t: "qs = Delegue.objects.filter(camp=\"ciel\")\nif discret:\n    qs = qs.filter(nom=\"Tison\")", non: "Une réunion secrète… avec Tison, et personne d'autre." }
      ],
      preuve: { lang: "django", sortie: "discrète : Cinabre, Suie\nordinaire : Cinabre, Suie, Tison\nphrases avant de lire : 0", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue", "for n, c in [(\"Cinabre\", \"ciel\"), (\"Suie\", \"ciel\"), (\"Tison\", \"ciel\"), (\"Madame Un\", \"fond\")]: Delegue.objects.create(nom=n, camp=c)", "@", "reset_queries(); a, b = convoquer(True), convoquer(False); n = len(connection.queries)", "print(\"discrète :\", \", \".join(d.nom for d in a)); print(\"ordinaire :\", \", \".join(d.nom for d in b))", "print(\"phrases avant de lire :\", n)"] },
      indices: [
        "Trois lignes : la base, la condition, l'ajout.",
        "<code>discret</code> est déjà vrai ou faux : pas besoin de le comparer.",
        "Dans le <code>if</code>, on remplace <code>qs</code> par une version affinée de lui-même."
      ],
      reussite: "Zéro phrase. Truchement n'a pas bougé une paupière. Tu ranges l'ardoise, tu souffles la veilleuse, tu t'en vas sur la pointe des pieds. Et là, tu l'entends."
    }
  ],
  fin: "Il parle en dormant. Les deux pointes de sa langue bougent, chacune dans la sienne. « <em>Rien</em> », dit la rouge. « <code>NULL</code> », dit la bleue. « Rien. NULL. Rien. NULL. » Toujours le même mot. Et sur la pierre, sous sa joue, il y a une petite flaque.",
  acquis: "Tu sais quand une requête part, garder un résultat, et composer une question sans la poser.",
  suite: "« C'est la même chose, non ? chuchote Tison. Rien, et NULL ? » Tu allais répondre oui. Tu ne réponds pas. Sous le coussin de Truchement, il y a une clé. Et sous la table, un coffre."
};
