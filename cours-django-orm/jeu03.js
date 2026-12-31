/* Leçon 3 — « La Langue fourchue », épisode 3 : les champs, leurs options, id, __str__, Meta.ordering.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "La reine ne sera pas numéro deux",
  decor: "table-face",
  decorFin: "table-fiches",
  avant: "Truchement ne traduit pas ce qu'on dit : il l'adoucit, depuis cent ans, dans les deux sens. Il t'a demandé de te taire jusqu'à la fin des vingt et un jours.",
  debut: "Troisième matin. Avant de négocier, il faut savoir qui est là. Une fiche par délégué, la même pour tous. Les dragons donnent des noms, des titres, des exploits. Les Alignés donnent un nombre. « C'est tout ? demande Tison. — C'EST TOUT », dit Monsieur Deux.",
  but: "Dessine une fiche qui ne vexe personne.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Premier différend : chacun apporte un panier de charbon, et l'on pèse. Il faut noter le poids au centième près. « Au <em>centième</em>, insiste Monsieur Deux. L'an 1, on a perdu trois grammes. ON S'EN SOUVIENT. »",
      demande: "Quel champ garde un poids exact ?",
      montre: ["class Panier(models.Model):", "    @"],
      choix: [
        { t: "poids = models.IntegerField()", non: "Et les centièmes ? Monsieur Deux se lève déjà, très lentement." },
        { t: "poids = models.FloatField()", non: "Un <code>float</code> arrondit en cachette. Dix paniers à 0,10 n'y font pas tout à fait un." },
        { t: "poids = models.DecimalField(max_digits=6, decimal_places=2)", oui: true }
      ],
      preuve: { lang: "django", sortie: "dix paniers : 1.00", dans: ["# paix/models.py", "from django.db import models", "@", "# console", "from decimal import Decimal", "from paix.models import Panier", "for i in range(10): Panier.objects.create(poids=Decimal(\"0.10\"))", "print(\"dix paniers :\", sum(p.poids for p in Panier.objects.all()))"] },
      indices: [
        "Il existe un champ exprès pour les nombres exacts, à virgule.",
        "C'est le même que pour l'argent.",
        "Il demande deux choses : combien de chiffres en tout, et combien après la virgule."
      ],
      reussite: "Dix fois dix grammes, un kilo pile… enfin, cent grammes pile. « EXACT », dit Monsieur Deux. C'est le premier compliment en cent ans. Truchement n'a rien eu à y ajouter.",
      trouve: "Prix, poids : <code>DecimalField(max_digits=…, decimal_places=…)</code>, jamais <code>FloatField</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième différend. Django donne un numéro à chacun, tout seul, dans l'ordre d'arrivée. Madame Un était assise la première. La reine Cinabre est arrivée ensuite, en retard, exprès.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "", "    def __str__(self):", "        return self.nom", "# console", "un = Delegue.objects.create(nom=\"Madame Un\")", "reine = Delegue.objects.create(nom=\"Cinabre\")", "print(reine, reine.id)"],
      reponses: ["Cinabre 2"],
      faux: [
        { t: "Cinabre 1", non: "C'est ce qu'elle a hurlé, elle aussi. Mais quelqu'un était assis avant elle." },
        { t: "Delegue object (2) 2", non: "Ce serait le cas sans <code>__str__</code>. Ici, la fiche dit comment elle s'affiche." },
        { t: "Cinabre None", non: "<code>create</code> enregistre tout de suite : elle a déjà son numéro." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.apps import apps", "globals().update({m.__name__: m for m in apps.get_app_config(\"paix\").get_models()})", "# paix/models.py", "from django.db import models", "@"] },
      indices: [
        "Personne n'a déclaré de champ <code>id</code> : Django l'ajoute.",
        "Il compte à partir de un, dans l'ordre des créations.",
        "<code>__str__</code> décide de ce que montre <code>print</code>."
      ],
      reussite: "« DEUX ? » La table se fend d'un doigt. « Ce n'est pas un rang, Majesté, dis-tu très vite. C'est un numéro de vestiaire. » Elle y réfléchit. Au vestiaire, elle veut bien être deux.",
      trouve: "Django ajoute <code>id</code>, la clé primaire, tout seul. <code>__str__</code> dit comment l'objet s'affiche."
    },
    {
      type: "toucher", code: true,
      recit: "Troisième différend : la date de naissance. Les dragons s'en souviennent à l'heure près. Côté noir, on se tait. Puis Madame Un, tout bas : « ON NE SAIT PAS. » C'est la première fois qu'elle parle sans qu'on l'interroge.",
      demande: "Quelle ligne accepte qu'on ne sache pas ?",
      montre: ["class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    @"],
      choix: [
        { t: "ne_le = models.DateField()", non: "La case est obligatoire. Sans date, la fiche est refusée, et Madame Un avec." },
        { t: "ne_le = models.DateField(auto_now_add=True)", non: "La voilà née aujourd'hui, à neuf heures. Elle regarde ses mains." },
        { t: "ne_le = models.DateField(null=True, blank=True)", oui: true }
      ],
      preuve: { lang: "django", sortie: "Madame Un : None", dans: ["# paix/models.py", "from django.db import models", "@", "# console", "from paix.models import Delegue", "d = Delegue.objects.create(nom=\"Madame Un\")", "print(d.nom, \":\", d.ne_le)"] },
      indices: [
        "Deux options : une pour la base, une pour les formulaires.",
        "En SQL, l'absence de valeur porte un nom de quatre lettres.",
        "<code>null</code>, pour la base ; <code>blank</code>, pour le formulaire."
      ],
      reussite: "En face, sur leur tableau, ils inscrivent un mot de quatre lettres : <code>NULL</code>. Truchement le voit. Il lâche sa tasse. Elle roule jusqu'au milieu, à la limite du soleil, et personne ne la ramasse.",
      trouve: "<code>null=True</code> : la base accepte l'absence (<code>NULL</code>). <code>blank=True</code> : le formulaire aussi."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à écrire la fiche au propre. Et l'ordre, dit Suie, le conseiller, l'<em>ordre</em> ! Qui sera en haut de la liste ? « Alphabétique, dis-tu. C'est la seule chose dont personne ne soit responsable. »",
      demande: "Le modèle <code>Delegue</code> : <code>nom</code>, un texte de 60 signes au plus, unique. Puis, dans <code>Meta</code>, un tri par <code>nom</code>.",
      montre: ["from django.db import models", "", "@"],
      reponses: ["class Delegue(models.Model):\n    nom = models.CharField(max_length=60, unique=True)\n\n    class Meta:\n        ordering = [\"nom\"]", "class Delegue(models.Model):\n    nom = models.CharField(unique=True, max_length=60)\n\n    class Meta:\n        ordering = [\"nom\"]"],
      faux: [
        { t: "class Delegue(models.Model):\n    nom = models.CharField(max_length=60)\n\n    class Meta:\n        ordering = [\"nom\"]", non: "Deux « Suie » se présentent aussitôt, et aucun ne veut céder. Un nom, une seule fois." },
        { t: "class Delegue(models.Model):\n    nom = models.CharField(max_length=60, unique=True)\n\n    ordering = [\"nom\"]", non: "Django ne remarque rien : ce réglage se range dans la petite classe <code>Meta</code>." },
        { t: "class Delegue(models.Model):\n    nom = models.CharField(max_length=60, unique=True)\n\n    class Meta:\n        ordering = \"nom\"", non: "Django attend une <em>liste</em> de champs, même quand il n'y en a qu'un." },
        { t: "class Delegue:\n    nom = models.CharField(max_length=60, unique=True)\n\n    class Meta:\n        ordering = [\"nom\"]", non: "Une classe comme les autres : aucune table n'en sortira. Elle doit hériter de <code>models.Model</code>." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Cinabre, Madame Un, Suie\nun second Suie : refusé", dans: ["# paix/models.py", "@", "# console", "from django.db import IntegrityError", "from paix.models import Delegue", "for n in [\"Suie\", \"Madame Un\", \"Cinabre\"]: Delegue.objects.create(nom=n)", "print(\", \".join(d.nom for d in Delegue.objects.all()))", "try: Delegue.objects.create(nom=\"Suie\"); print(\"un second Suie : accepté\")", "except IntegrityError: print(\"un second Suie : refusé\")"] },
      indices: [
        "Quatre lignes : la classe, le champ, la petite classe, le tri.",
        "« Unique » est une option du champ : vrai ou faux.",
        "Dans <code>class Meta:</code>, une ligne décalée : <code>ordering = […]</code>."
      ],
      reussite: "Cinabre, Madame Un, Suie. La reine est en tête de liste, par la grâce de la lettre C. Elle fait semblant de ne pas l'avoir remarqué. Elle l'a remarqué."
    }
  ],
  fin: "Les fiches sont faites. Sur celle de Madame Un, il y a son nom, un numéro, le 1, et des cases vides. « Vous ne savez vraiment rien d'elle ? » demandes-tu à Monsieur Deux. Il consulte son voisin, qui consulte le sien. « ELLE ÉTAIT LÀ LA PREMIÈRE », répond enfin le rang entier.",
  acquis: "Tu sais décrire une table par une classe : ses champs, leurs options, son tri.",
  suite: "Dessiner la fiche ne suffit pas. Ici, tout ce qui compte se grave dans la table, au burin, et ne s'efface plus. Un homme très bien habillé s'approche, un marteau à la main. « Grabuge, maçon. Je grave, je mure, je scelle. Pour les deux camps. Où dois-je signer ? »"
};
