/* Leçon 11 — « La Langue fourchue », épisode 11 : OneToOneField, l'objet au bout, et celui qui n'en a pas.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Un pouce sur le papier",
  decor: "table-sceaux",
  decorFin: "table-brulure",
  avant: "Maître Grabuge siège dans toutes les commissions, et son mur a déjà trois rangs. Pour signer le traité, chaque délégué doit apporter son sceau. Un seul.",
  debut: "De la cire rouge, côté soleil. De l'encre grise, côté noir. Un dragon souffle, et sa flamme laisse une marque que nul autre ne peut faire. Un Aligné appuie le pouce. « Une personne, un sceau, dit Suie. C'est ainsi qu'on se reconnaît, quand on n'y voit plus rien. »",
  but: "Donne un sceau à chacun, et jamais deux.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Quelqu'un, hier soir, s'est fait faire un second sceau au nom de Suie. Il a de quoi signer n'importe quoi. Il faut un lien qui refuse, tout seul, qu'une même personne en ait deux.",
      demande: "Quel lien ?",
      montre: ["class Sceau(models.Model):", "    marque = models.CharField(max_length=60)", "    @"],
      choix: [
        { t: "delegue = models.ForeignKey(Delegue, on_delete=models.CASCADE)", non: "« Plusieurs sceaux pour un délégué », cela ne le dérange pas du tout. Le faussaire non plus." },
        { t: "delegue = models.OneToOneField(Delegue, on_delete=models.CASCADE)", oui: true },
        { t: "delegue = models.ManyToManyField(Delegue)", non: "Plusieurs des deux côtés ! Un sceau pour douze, douze sceaux pour un. Un carnaval." }
      ],
      preuve: { lang: "django", sortie: "premier sceau : accepté\nsecond sceau : refusé", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "@", "# console", "from django.db import IntegrityError", "from paix.models import Delegue, Sceau", "suie = Delegue.objects.create(nom=\"Suie\")", "for n in (\"premier\", \"second\"):", "    try: Sceau.objects.create(marque=\"une fumée\", delegue=suie); print(n, \"sceau : accepté\")", "    except IntegrityError: print(n, \"sceau : refusé\")"] },
      indices: [
        "Un de chaque côté, au plus.",
        "En anglais, « un à un » se dit en trois mots, collés.",
        "C'est une clé étrangère, avec une règle de plus : unique."
      ],
      reussite: "Le second sceau de Suie se casse net. « <em>Duplicate entry</em> », dit la base. Dans le couloir, quelqu'un lâche un juron, et un marteau.",
      trouve: "<code>OneToOneField</code> : une clé étrangère <em>unique</em>. La base refuse le second."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Au retour, pas de liste, pas de <code>.all()</code> : au bout du fil, il n'y a qu'une chose. Ou bien… il n'y en a pas. La reine a soufflé sur la cire. Madame Un n'est pas encore passée.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["Sceau.objects.create(delegue=cinabre, marque=\"trois pointes\")", "print(cinabre.sceau.marque)", "for d in [cinabre, un]:", "    print(d.nom, hasattr(d, \"sceau\"))"],
      reponses: ["trois pointes\nCinabre True\nMadame Un False"],
      faux: [
        { t: "trois pointes\nCinabre True\nMadame Un None", non: "<code>hasattr</code> pose une question : « en a-t-elle un ? » Il répond vrai ou faux." },
        { t: "trois pointes\nCinabre True\nMadame Un True", non: "Elle n'a pas encore mis son pouce." },
        { t: "Sceau object (1)\nCinabre True\nMadame Un False", non: "On ne demande pas le sceau, mais sa <code>marque</code>." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Sceau(models.Model):", "    marque = models.CharField(max_length=60)", "    delegue = models.OneToOneField(Delegue, on_delete=models.CASCADE, related_name=\"sceau\")", "# console", "from paix.models import Delegue, Sceau", "cinabre, un = [Delegue.objects.create(nom=n) for n in (\"Cinabre\", \"Madame Un\")]", "@"] },
      indices: [
        "<code>cinabre.sceau</code> est directement l'objet.",
        "<code>hasattr(objet, \"nom\")</code> demande si l'objet a cette chose, sans rien casser.",
        "La première en a un. La seconde, pas encore."
      ],
      reussite: "Trois pointes, comme une petite couronne. « Ma mère avait la même, dit la reine. Dans la famille, on souffle comme ça. » Elle regarde la cire durcir. « On <em>soufflait</em> comme ça. »",
      trouve: "Au retour d'un 1-1 : l'objet lui-même, sans <code>.all()</code>. <code>hasattr(d, \"sceau\")</code> dit s'il existe."
    },
    {
      type: "toucher", code: true,
      recit: "« SUIVANTE », dit Monsieur Deux. C'est Madame Un. Elle a l'air d'hésiter. Est-ce qu'elle a déjà un sceau, quelque part, dans un vieux tiroir ? Personne ne s'en souvient. Il faut une ligne qui marche dans les deux cas.",
      demande: "Laquelle ?",
      montre: ["@", "print(sceau.delegue.nom, \"a un sceau.\")"],
      choix: [
        { t: "sceau = un.sceau", non: "S'il n'y en a pas : « <em>Delegue has no sceau</em> », et tout s'arrête." },
        { t: "sceau = Sceau.objects.create(delegue=un)", non: "S'il y en a déjà un, la base refuse le second. Et c'est nous qui l'avons voulu." },
        { t: "sceau, cree = Sceau.objects.get_or_create(delegue=un)", oui: true }
      ],
      preuve: { lang: "django", sortie: "Madame Un a un sceau.\nMadame Un a un sceau.\nsceaux en tout : 1", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Sceau(models.Model):", "    marque = models.CharField(max_length=60)", "    delegue = models.OneToOneField(Delegue, on_delete=models.CASCADE, related_name=\"sceau\")", "# console", "from paix.models import Delegue, Sceau", "Delegue.objects.create(nom=\"Madame Un\")", "for i in range(2):", "    un = Delegue.objects.get()", "    @", "print(\"sceaux en tout :\", Sceau.objects.count())"] },
      indices: [
        "« Prends-le, ou crée-le » : tu connais.",
        "Cette méthode rend toujours deux choses.",
        "On les reçoit donc dans deux variables."
      ],
      reussite: "Pas de vieux tiroir. Monsieur Deux lui tend une feuille neuve. Elle regarde l'encre grise, la table, ses mains. Puis elle ferme les yeux, et appuie.",
      trouve: "Pour un 1-1 dont on n'est pas sûr : <code>get_or_create(delegue=…)</code>, jamais d'erreur, jamais de double."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Pendant que ça sèche, Suie veut aussi un dossier par délégué. Un seul, lui aussi, avec des notes qu'on peut laisser vides. Si le délégué s'en va, son dossier s'en va avec lui.",
      demande: "Deux champs : <code>delegue</code>, un lien un à un vers <code>Delegue</code>, qui suit la suppression, retour <code>dossier</code>. Puis <code>notes</code>, un texte long, facultatif.",
      montre: ["class Dossier(models.Model):", "    @"],
      reponses: ["delegue = models.OneToOneField(Delegue, on_delete=models.CASCADE, related_name=\"dossier\")\nnotes = models.TextField(blank=True)", "delegue = models.OneToOneField(Delegue, related_name=\"dossier\", on_delete=models.CASCADE)\nnotes = models.TextField(blank=True)"],
      faux: [
        { t: "delegue = models.OneToOneField(Delegue, related_name=\"dossier\")\nnotes = models.TextField(blank=True)", non: "Et si le délégué s'en va ? Même un à un, le lien doit le dire." },
        { t: "delegue = models.ForeignKey(Delegue, on_delete=models.CASCADE, related_name=\"dossier\")\nnotes = models.TextField(blank=True)", non: "Avec celui-ci, on peut avoir douze dossiers. Suie n'a qu'une armoire." },
        { t: "delegue = models.OneToOneField(Delegue, on_delete=models.CASCADE, related_name=\"dossier\")\nnotes = models.TextField()", non: "Rien à noter ? Le formulaire refusera la fiche. Facultatif : c'est une option du champ." }
      ],
      preuve: { lang: "django", sortie: "Suie : « ronfle »\nsecond dossier : refusé\naprès son départ : 0 dossier\nnotes facultatives : True", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "@", "# console", "from django.db import IntegrityError, transaction", "from paix.models import Delegue, Dossier", "s = Delegue.objects.create(nom=\"Suie\"); Dossier.objects.create(delegue=s, notes=\"ronfle\")", "print(f\"{s.nom} : « {s.dossier.notes} »\")", "try:", "    with transaction.atomic(): Dossier.objects.create(delegue=s); print(\"second dossier : accepté\")", "except IntegrityError: print(\"second dossier : refusé\")", "s.delete(); print(\"après son départ :\", Dossier.objects.count(), \"dossier\")", "print(\"notes facultatives :\", Dossier._meta.get_field(\"notes\").blank)"] },
      indices: [
        "Première ligne : le genre de lien, le modèle visé, la suppression, le nom du retour.",
        "Les trois mots collés : <code>OneToOneField</code>.",
        "Seconde ligne : le texte long, avec l'option qui permet de laisser vide."
      ],
      reussite: "Une armoire, un dossier par tiroir. Suie est au comble du bonheur. Tison, lui, ne regarde pas l'armoire. Il regarde la feuille de Madame Un, qui sèche. Enfin… qui <em>fume</em>."
    }
  ],
  fin: "Là où elle a posé le pouce, le papier a bruni. Une petite brûlure, bien nette. Trois pointes. Madame Un souffle dessus, très vite, et retourne la feuille. « MAUVAISE ENCRE », dit-elle. Personne n'a rien vu. Sauf Tison, qui a encore la bouche ouverte.",
  acquis: "Tu sais relier deux modèles un à un, et te méfier de celui qui n'a rien au bout.",
  suite: "« Les Alignés ont des <em>flammes</em> ? » te souffle-t-il. « Non. » Vous vous regardez. Monsieur Deux range les sceaux, sans lever les yeux. « SI VOUS CHERCHEZ QUELQU'UN, dit-il, IL Y A UN REGISTRE. À LA PORTE. TOUT LE MONDE Y PASSE. »"
};
