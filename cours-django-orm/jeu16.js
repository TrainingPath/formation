/* Leçon 16 — « La Langue fourchue », épisode 16 : Paginator, page, get_page, l'ordre d'abord.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Le premier jour de Truchement",
  decor: "table-proces",
  decorFin: "table-enfant",
  avant: "Cent ans de briques, un seul vendeur : Grabuge et Fils, qui fournit les deux camps. Sa première vente date du lendemain de la disparition. Il existe un procès-verbal de ce jour-là.",
  debut: "Quatre cent sept répliques, d'une écriture de fourmi. Tout ce qui s'est dit à cette table, le trois mars de l'an un. « ON LIT PAR PAGES DE VINGT, dit Monsieur Deux. SINON, ON DEVIENT FOU. J'AI ESSAYÉ. » Truchement s'est assis à l'écart. Il connaît déjà la fin.",
  but: "Trouve la réplique qui a commencé la guerre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Les feuilles se sont mélangées, il y a longtemps. Chaque réplique porte un <code>numero</code>. Si l'on découpe sans rien demander, la même phrase peut revenir sur deux pages, et une autre n'être nulle part.",
      demande: "Que faut-il donner à découper ?",
      montre: ["p = Paginator(@, 20)", "print(p.num_pages, \"pages, dans l'ordre :\", p.object_list.ordered)"],
      choix: [
        { t: "Replique.objects.all()", non: "Dans quel ordre ? La base n'en promet aucun. Demain, la page trois ne sera plus la page trois." },
        { t: "Replique.objects.order_by(\"numero\")[:20]", non: "Tu as déjà coupé : il ne reste que les vingt premières. C'est au découpeur de découper." },
        { t: "Replique.objects.order_by(\"numero\")", oui: true }
      ],
      preuve: { lang: "django", sortie: "21 pages, dans l'ordre : True", dans: ["# paix/models.py", "from django.db import models", "class Replique(models.Model): numero = models.IntegerField()", "# console", "import warnings; warnings.simplefilter(\"ignore\")", "from django.core.paginator import Paginator", "from paix.models import Replique", "Replique.objects.bulk_create(Replique(numero=407 - i) for i in range(407))", "@"] },
      indices: [
        "On ne découpe que ce qui est rangé.",
        "Le rangement se demande au QuerySet, avant.",
        "Et l'on donne <em>tout</em> au découpeur."
      ],
      reussite: "Vingt et une pages, dans l'ordre. Suie allume une lampe, puis une deuxième. La reine s'est assise du mauvais côté de la table, celui du noir, sans s'en apercevoir.",
      trouve: "On pagine toujours un QuerySet <em>trié</em> : <code>Paginator(qs.order_by(…), 20)</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tison veut aller tout de suite à la fin. « Page 999 ! Page <em>fin</em> ! » Le découpeur ne se fâche pas. Il fait ce qu'il peut avec ce qu'on lui demande.",
      demande: "Il y a 407 répliques, 20 par page. Qu'est-ce qui s'affiche ?",
      montre: ["print(p.get_page(999).number)", "print(p.get_page(\"fin\").number)", "derniere = p.get_page(999)", "print(derniere.has_next(), len(derniere))"],
      reponses: ["21\n1\nFalse 7"],
      faux: [
        { t: "999\n1\nFalse 7", non: "Il n'y a pas de page 999. Il propose la plus proche : la dernière." },
        { t: "21\n21\nFalse 7", non: "« fin » n'est pas un nombre. Dans le doute, il repart du début." },
        { t: "21\n1\nFalse 20", non: "La dernière page n'est pas pleine : 407, moins vingt fois vingt." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Replique(models.Model): numero = models.IntegerField()", "# console", "from django.core.paginator import Paginator", "from paix.models import Replique", "Replique.objects.bulk_create(Replique(numero=i) for i in range(407))", "p = Paginator(Replique.objects.order_by(\"numero\"), 20)", "@"] },
      indices: [
        "Trop loin : il rend la dernière page. Pas un nombre : la première.",
        "Vingt pages pleines font 400. Il en reste.",
        "Après la dernière, il n'y a pas de suivante."
      ],
      reussite: "La dernière page : sept répliques. La toute dernière dit : « <em>Murez tout.</em> » Signé, le roi. La reine Cinabre reconnaît l'écriture de son père. Elle pose sa patte dessus.",
      trouve: "<code>get_page(n)</code> rend toujours une page valable. <code>page(n)</code>, lui, lève une erreur si elle n'existe pas."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il faut remonter. Truchement lit avec toi, maintenant. À chaque page qu'on ouvre, sa langue remue. « Deux phrases par page, dit-il. L'une pour savoir combien il y en a. L'autre pour les lire. »",
      demande: "Où commence la lecture de la page 11 ? Écris ce qui s'affiche.",
      montre: ["# numero va de 1 à 407, sans trou", "page = p.page(11)", "print(page[0].numero, page.previous_page_number(), page.next_page_number())"],
      reponses: ["201 10 12"],
      faux: [
        { t: "220 10 12", non: "Deux cent vingt, c'est la <em>fin</em> de la page 11. Combien y en a-t-il eu avant elle ?" },
        { t: "200 10 12", non: "La réplique 200 est la dernière de la page 10." },
        { t: "221 10 12", non: "Dix pages pleines avant celle-ci, pas onze." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Replique(models.Model): numero = models.IntegerField()", "# console", "from django.core.paginator import Paginator", "from paix.models import Replique", "Replique.objects.bulk_create(Replique(numero=i + 1) for i in range(407))", "p = Paginator(Replique.objects.order_by(\"numero\"), 20)", "@"] },
      indices: [
        "Avant la page 11, il y a dix pages.",
        "Dix fois vingt répliques déjà lues.",
        "La suivante est la première de la page."
      ],
      reussite: "Réplique 201. Il est midi, dans le procès-verbal. Le vieux roi vient d'entrer. Tu sens Truchement s'appuyer contre toi. Il ne pèse presque rien.",
      trouve: "La page n commence après (n − 1) × taille. En SQL : <code>LIMIT 20 OFFSET 200</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Monsieur Deux a recopié ce moment-là en grand, quatre répliques par page, pour que tout le monde puisse lire. La salle entière s'est rapprochée. C'est la page deux.",
      demande: "En trois lignes : prends la page 2 de <code>p</code> dans <code>page</code>, puis, pour chaque <code>r</code> de cette page, affiche <code>r</code>.",
      reponses: ["page = p.page(2)\nfor r in page:\n    print(r)", "page = p.get_page(2)\nfor r in page:\n    print(r)", "page = p.page(2)\nfor r in page.object_list:\n    print(r)"],
      faux: [
        { t: "page = p[2]\nfor r in page:\n    print(r)", non: "Le découpeur n'est pas une liste : on lui <em>demande</em> une page." },
        { t: "page = p.page(2)\nprint(page)", non: "« Page 2 of 3. » C'est vrai. Mais on voulait la lire." },
        { t: "page = p.page(1)\nfor r in page:\n    print(r)", non: "La page d'avant : on parle du temps qu'il fait. Tourne." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Le roi : Où est ma fille ?\nLe registre : SORTIE : NULL.\nL'interprète : Rien, Majesté.\nLe roi : Rien ? Ma fille n'est… rien ?", dans: ["# paix/models.py", "from django.db import models", "class Replique(models.Model):", "    numero = models.IntegerField()", "    qui = models.CharField(max_length=40)", "    texte = models.TextField()", "    def __str__(self): return f\"{self.qui} : {self.texte}\"", "# console", "from django.core.paginator import Paginator", "from paix.models import Replique", "T = [(\"Le roi\", \"Il fait froid.\"), (\"Le registre\", \"BONJOUR.\"), (\"L'interprète\", \"Bonjour, Majesté.\"), (\"Un maçon\", \"Je ne fais que passer.\"), (\"Le roi\", \"Où est ma fille ?\"), (\"Le registre\", \"SORTIE : NULL.\"), (\"L'interprète\", \"Rien, Majesté.\"), (\"Le roi\", \"Rien ? Ma fille n'est… rien ?\"), (\"Un maçon\", \"Si je puis me permettre…\")]", "for i, (q, t) in enumerate(T): Replique.objects.create(numero=i, qui=q, texte=t)", "p = Paginator(Replique.objects.order_by(\"numero\"), 4)", "@"] },
      indices: [
        "D'abord demander la page, puis la parcourir.",
        "La méthode s'appelle… page, et reçoit le numéro.",
        "Une page se parcourt directement, comme une liste."
      ],
      reussite: "Quatre lignes. Personne ne parle. « <em>L'interprète</em>, dit Truchement. Douze ans. On m'avait donné une cravate. Je ne connaissais pas ce mot-là. J'en ai pris un qui lui ressemblait. »"
    }
  ],
  fin: "La réplique suivante est d'un maçon qui passait par là : « <em>Si je puis me permettre, Majesté, j'ai des briques.</em> » La reine relit la troisième ligne. Longtemps. Puis elle regarde ce vieil homme-salamandre, qui avait douze ans, et une cravate. Elle ne dit rien. Il ne traduit pas.",
  acquis: "Tu sais découper une longue liste, aller à la bonne page, et ne jamais oublier de trier avant.",
  suite: "Il aurait mieux valu qu'elle crie. « Demain, dit-elle enfin, nous ferons un échange. Une lampe contre du charbon. Pour voir si l'on peut encore se faire confiance. » Derrière les briques, on répond : « EN MÊME TEMPS. » Et ça, c'est la chose la plus difficile du monde."
};
