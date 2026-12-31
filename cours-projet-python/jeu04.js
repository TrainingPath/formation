/* Leçon 4 — « Pas l'ombre d'un dragon », épisode 4 : sans __str__, null et blank, SET_NULL, une @property.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Ces messieurs",
  decor: "cagnard-messieurs",
  decorFin: "cagnard-toit",
  avant: "Chaque famille garde un œuf de dragon. L'ombre de la mère est sur la place. La mère, elle, ne se montre pas.",
  debut: "Mme Persienne ouvre le vieux registre. « Nos fournisseurs. Des messieurs très bien. M. Chêne. M. Tilleul. M. Bouleau, à rayures. M. Saule, qui pleurait beaucoup. M. Noyer : on dort mal chez lui, on n'a jamais su pourquoi. » Elle referme une lame. « Voilà cent ans qu'ils ne répondent plus à nos lettres. »",
  but: "Relier une ombre à celui qui l'a livrée, même quand personne ne sait plus qui c'est.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Tu lis les étiquettes. Tu regardes la plaine, nue jusqu'à l'horizon. « Ce ne sont pas des messieurs », dis-tu. Tu expliques. On t'écoute très poliment, puis on te pose un linge mouillé sur le front. Tu retournes à ta machine.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# boutique/models.py", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "", "# console", "print(Ombre.objects.get(pk=41))"],
      reponses: ["Ombre object (41)"],
      faux: [
        { t: "41", non: "C'est son numéro. Django l'écrit bien, mais avec quelque chose autour." },
        { t: "La grande", non: "Il ne peut pas deviner que c'est le nom qui t'intéresse. Personne ne le lui a dit." },
        { t: "Ombre", non: "Le nom de la classe y est. Il manque de quoi savoir laquelle." }
      ],
      preuve: { lang: "django", dans: ["# console", "from boutique.models import Ombre", "Ombre.objects.create(pk=41, nom=\"La grande\")", "# boutique/models.py", "from django.db import models", "@"] },
      indices: [
        "Aucune méthode ne dit comment une ombre s'écrit. Django se débrouille.",
        "Il donne le nom de la classe, un mot anglais, puis le numéro entre parenthèses.",
        "Le mot anglais, c'est celui qui veut dire « objet »."
      ],
      reussite: "Pas très élégant. Tu ajoutes <code>__str__</code>, qui rend <code>self.nom</code>. Désormais, elle s'appelle « La grande ». C'est mieux que rien.",
      trouve: "Sans <code>__str__</code>, Django dit « Ombre object (41) ». Avec, il dit son nom."
    },
    {
      type: "toucher", code: true,
      recit: "Personne ne sait qui a livré la grande. La base accepte une case vide, tu l'as prévu. Mais quand Mme Persienne remplit la fiche, le formulaire refuse : <em>Ce champ est obligatoire.</em>",
      demande: "Que faut-il ajouter ?",
      montre: ["fournisseur = models.ForeignKey(", "    Fournisseur,", "    null=True,", "    @", "    on_delete=models.SET_NULL)"],
      choix: [
        { t: "required=False,", non: "Ce mot-là existe, mais dans un formulaire. Un modèle ne le connaît pas." },
        { t: "default=None,", non: "C'est encore à la base que tu parles. Elle était déjà d'accord." },
        { t: "blank=True,", oui: true },
        { t: "unique=True,", non: "Une seule ombre par fournisseur ? M. Chêne en serait très vexé." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    @", "# console", "from django import forms", "from boutique.models import Ombre", "Fiche = forms.modelform_factory(Ombre, fields=[\"nom\", \"fournisseur\"])", "print(\"fiche acceptée\" if Fiche({\"nom\": \"La grande\", \"fournisseur\": \"\"}).is_valid() else \"fiche refusée\")"], sortie: "fiche acceptée" },
      indices: [
        "Il y a deux portiers : celui de la base, et celui du formulaire.",
        "<code>null</code> parle au premier. Il faut un mot pour le second.",
        "En anglais, « laissé en blanc »."
      ],
      reussite: "La fiche passe. <em>Ombre n° 41, la grande. Fournisseur :</em> rien. Mme Persienne regarde cette case vide comme on regarde une chaise vide.",
      trouve: "<code>null=True</code> : la base accepte le vide. <code>blank=True</code> : le formulaire aussi. Il faut les deux."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Cent ans de lettres à M. Tilleul, et pas un mot. Elle en a assez. Elle le raye du registre, d'un trait. « On va perdre ses ombres ! » crie Tison.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# fournisseur : on_delete=models.SET_NULL", "tilleul.delete()", "", "large = Ombre.objects.get(nom=\"La large\")", "print(large.nom, large.fournisseur)"],
      reponses: ["La large None"],
      faux: [
        { t: "La large", non: "Il reste quelque chose, à la place du fournisseur. En Python, même le rien a un nom." },
        { t: "La large M. Tilleul", non: "Il est rayé. La fiche ne peut plus renvoyer vers quelqu'un qui n'est nulle part." },
        { t: "DoesNotExist", non: "Ce serait <code>CASCADE</code> : l'ombre partie avec lui. Ici, elle reste." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from datetime import timedelta", "from django.conf import settings", "from django.contrib.auth.models import User, Group", "from django.db import models, transaction", "from django.utils import timezone", "class Rayon(models.Model):", "    nom = models.CharField(max_length=100, unique=True)", "    def __str__(self): return self.nom", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "    def __str__(self): return self.nom", "class OmbreQuerySet(models.QuerySet):", "    def louables(self): return self.filter(stock_location__gt=0)", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    prix_achat = models.DecimalField(max_digits=6, decimal_places=2, default=40)", "    prix_location = models.DecimalField(max_digits=6, decimal_places=2, default=4)", "    stock_vente = models.PositiveIntegerField(default=0)", "    stock_location = models.PositiveIntegerField(default=0)", "    rayon = models.ForeignKey(Rayon, null=True, blank=True, on_delete=models.PROTECT)", "    fournisseur = models.ForeignKey(Fournisseur, null=True, blank=True, on_delete=models.SET_NULL)", "    objects = OmbreQuerySet.as_manager()", "    def __str__(self): return self.nom", "    @property", "    def est_louable(self): return self.stock_location > 0", "# console", "from boutique.models import Fournisseur, Ombre", "tilleul = Fournisseur.objects.create(nom=\"M. Tilleul\"); Ombre.objects.create(nom=\"La large\", fournisseur=tilleul)", "@"] },
      indices: [
        "Le réglage dit ce qui arrive à la case, quand celui qu'elle désigne disparaît.",
        "Elle est mise à vide. L'ombre, elle, ne bouge pas.",
        "Le vide de la base devient, en Python, un mot de quatre lettres."
      ],
      reussite: "Elle est toujours là, large et fraîche. À la ligne du fournisseur, plus rien. Mme Persienne ouvre une lame, la referme. Elle regrette déjà.",
      trouve: "<code>SET_NULL</code> : le fournisseur s'en va, ses ombres restent, et leur case devient <code>None</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Une ombre à personne, dit Prune, ça s'appelle une orpheline. Il faut qu'on puisse le lui demander gentiment. » Sans parenthèses, donc : comme une simple case.",
      demande: "Ajoute à Ombre une propriété orpheline : vraie quand elle n'a pas de fournisseur.",
      montre: ["class Ombre(models.Model):", "    nom = models.CharField(max_length=200)", "    fournisseur = models.ForeignKey(", "        Fournisseur, null=True, blank=True,", "        on_delete=models.SET_NULL)", "", "    @"],
      reponses: ["@property\ndef orpheline(self):\n    return self.fournisseur is None", "@property\ndef orpheline(self):\n    return self.fournisseur_id is None", "@property\ndef orpheline(self):\n    return self.fournisseur == None", "@property\ndef orpheline(self):\n    return not self.fournisseur"],
      faux: [
        { t: "def orpheline(self):\n    return self.fournisseur is None", non: "Il manque l'étiquette, au-dessus. Sans parenthèses, on lirait la méthode elle-même. Et une méthode, c'est toujours vrai." },
        { t: "@property\ndef orpheline():\n    return self.fournisseur is None", non: "Quelle ombre ? La méthode doit recevoir celle dont on parle." },
        { t: "@property\ndef orpheline(self):\n    return self.fournisseur == \"\"", non: "Un texte vide, c'est encore un texte. Ici, il n'y a rien du tout." },
        { t: "@property\ndef orpheline(self):\n    return self.fournisseur is not None", non: "Celles-là ont quelqu'un. Tu as mis la question à l'envers." }
      ],
      preuve: { lang: "django", dans: ["# boutique/models.py", "from django.db import models", "class Fournisseur(models.Model):", "    nom = models.CharField(max_length=150)", "@", "# console", "from boutique.models import Fournisseur, Ombre", "chene = Fournisseur.objects.create(nom=\"M. Chêne\")", "for nom, f in ((\"La lourde\", chene), (\"La large\", None), (\"La grande\", None)): Ombre.objects.create(nom=nom, fournisseur=f)", "print(\"orphelines :\", \", \".join(o.nom for o in Ombre.objects.order_by(\"id\") if o.orpheline))"], sortie: "orphelines : La large, La grande" },
      indices: [
        "C'est une méthode, avec une étiquette au-dessus.",
        "L'étiquette commence par une arobase, et veut dire « propriété ».",
        "Elle rend une comparaison : le fournisseur, <code>is</code>, puis le mot de quatre lettres."
      ],
      reussite: "Deux orphelines. « Je les prends », dit Prune. On lui explique que non. « Alors je leur dirai bonjour. » Elle le fait. Avec le plat de la main."
    }
  ],
  fin: "Du toit de la mairie, on entend Tison crier au ciel vide. « Madame ! Vous avez une très belle ombre ! » Il attend. Sur la place, les grandes ailes frissonnent, toutes ensemble. Il rougit. Personne d'autre n'a remarqué : il n'y a pas un souffle de vent.",
  acquis: "Tu sais lier deux modèles, accepter le vide, et donner à un objet des réponses toutes prêtes.",
  suite: "La mairesse, elle, a écrit à un spécialiste : le professeur Lointain, qui sait tout des dragons. Il arrive ! On le voit déjà, au bout de la route, minuscule, avec sa valise, qui tremble dans la chaleur. « Il sera là demain », dit-elle. Le soir, il n'a pas grandi."
};
