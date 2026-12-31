/* Leçon 5 — « La Langue fourchue », épisode 5 : l'objet, save, create, pk, all, get et DoesNotExist.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Les présents",
  decor: "table-drap",
  decorFin: "table-jouet",
  avant: "Les délégués ont leur fiche, gravée dans la pierre. Maître Grabuge, le maçon, a posé une première brique au milieu de la table. Aujourd'hui, chaque camp apporte un présent.",
  debut: "Un drap blanc, à cheval sur le soleil et le noir. D'un côté, une lampe qui ne s'éteint jamais. De l'autre, un panier de charbon, pesé trois fois. Au milieu, la tarte de Tison, qui n'était pas prévue. « ON INSCRIT TOUT », dit Monsieur Deux, la plume levée.",
  but: "Inscris chaque présent, une fois, et une seule.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La lampe d'abord. On la montre, on la nomme. Monsieur Deux ne bouge pas : montrer n'est pas inscrire. Alors on inscrit. Puis Suie, qui a peur d'oublier, inscrit la même encore une fois.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["lampe = Present(nom=\"une lampe\")", "print(lampe.pk)", "lampe.save()", "print(lampe.pk)", "lampe.save()", "print(Present.objects.count())"],
      reponses: ["None\n1\n1"],
      faux: [
        { t: "None\n1\n2", non: "La seconde fois, elle a déjà son numéro. Alors <code>save()</code> met la ligne à jour, il n'en ajoute pas." },
        { t: "1\n1\n1", non: "Avant <code>save()</code>, elle n'existe qu'en mémoire : elle n'a pas encore de numéro." },
        { t: "0\n1\n1", non: "Pas de numéro, ce n'est pas zéro. En Python, « pas encore », c'est <code>None</code>." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Present(models.Model): nom = models.CharField(max_length=60)", "# console", "from paix.models import Present", "@"] },
      indices: [
        "<code>pk</code>, c'est la clé primaire : le numéro que donne la base.",
        "Sans numéro, <code>save()</code> ajoute. Avec un numéro, <code>save()</code> remplace.",
        "Il n'y a qu'une lampe."
      ],
      reussite: "Une lampe. Suie s'éponge le front. « INSCRITE UNE FOIS », confirme Monsieur Deux. Et tu vois passer sur son visage quelque chose qui ressemble à du soulagement.",
      trouve: "<code>save()</code> : <code>INSERT</code> si l'objet n'a pas de <code>pk</code>, <code>UPDATE</code> s'il en a un."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le charbon, d'un seul geste. Quatre kilos et demi. Et garde l'objet dans une variable : tout à l'heure, il faudra dire son numéro à voix haute, et Monsieur Deux ne le répète jamais.",
      demande: "En une ligne : crée et enregistre un <code>Present</code>, <code>nom</code> <code>\"du charbon\"</code>, <code>poids</code> 4.5, et garde-le dans <code>charbon</code>.",
      montre: ["@", "print(charbon.nom, \"porte le numéro\", charbon.pk)"],
      reponses: ["charbon = Present.objects.create(nom=\"du charbon\", poids=4.5)", "charbon = Present.objects.create(poids=4.5, nom=\"du charbon\")"],
      faux: [
        { t: "charbon = Present(nom=\"du charbon\", poids=4.5)", non: "Il est posé sur le drap, sans numéro. Il manque l'inscription." },
        { t: "Present.objects.create(nom=\"du charbon\", poids=4.5)", non: "Inscrit, oui. Mais tu ne l'as gardé nulle part, et <code>charbon</code> ne désigne personne." },
        { t: "charbon = Present(nom=\"du charbon\", poids=4.5).save()", non: "<code>save()</code> ne rend rien du tout. Tu gardes précieusement… <code>None</code>." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "du charbon porte le numéro 2", dans: ["# paix/models.py", "from django.db import models", "class Present(models.Model):", "    nom = models.CharField(max_length=60)", "    poids = models.FloatField(null=True)", "# console", "from paix.models import Present", "Present.objects.create(nom=\"une lampe\")", "@"] },
      indices: [
        "Il existe une méthode qui prépare et enregistre à la fois.",
        "Elle est chez l'interprète, <code>objects</code>, et porte le nom anglais de « créer ».",
        "Elle rend l'objet : range-le, avec un signe égal."
      ],
      reussite: "« Du charbon, numéro deux », annonces-tu. La reine sourit : cette fois, c'est eux, le deux. Côté noir, on ne voit pas où est le problème.",
      trouve: "<code>objects.create(…)</code> crée, enregistre, et <em>rend</em> l'objet : on le garde dans une variable."
    },
    {
      type: "toucher", code: true,
      recit: "« Et la tarte ? demande Tison. Elle y est, ma tarte ? » On cherche. Si elle n'est pas inscrite, il ne faut pas que toute la cérémonie s'écroule : une petite phrase polie suffira.",
      demande: "Quelle ligne attrape la bonne erreur ?",
      montre: ["try:", "    tarte = Present.objects.get(nom=\"une tarte\")", "@", "    print(\"Pas encore inscrite.\")"],
      choix: [
        { t: "except None:", non: "<code>get</code> ne rend jamais <code>None</code>. Quand il ne trouve pas, il lève une erreur, avec un nom." },
        { t: "except Present.DoesNotExist:", oui: true },
        { t: "except Present.objects.DoesNotExist:", non: "L'erreur appartient au modèle, pas à l'interprète." }
      ],
      preuve: { lang: "django", sortie: "Pas encore inscrite.", dans: ["# paix/models.py", "from django.db import models", "class Present(models.Model): nom = models.CharField(max_length=60)", "# console", "from paix.models import Present", "@"] },
      indices: [
        "<code>get</code> veut exactement une réponse.",
        "Son erreur dit, en anglais : « n'existe pas ».",
        "Chaque modèle a la sienne : on l'écrit derrière son nom."
      ],
      reussite: "« Pas encore inscrite. » Tison respire très fort. On l'inscrit, numéro trois, entre le charbon et une tache de confiture. Monsieur Deux en reprend. « EXACT », dit-il, la bouche pleine.",
      trouve: "<code>get()</code> lève <code>Modele.DoesNotExist</code> s'il ne trouve rien : on l'attrape avec <code>try</code> / <code>except</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors Madame Un se lève. De sa manche, elle sort un petit dragon de bois, usé, une aile recollée, et le pose sur le drap. « À RENDRE », dit-elle. À qui ? Elle ne sait plus. Est-il déjà inscrit ?",
      demande: "Essaie de prendre dans <code>jouet</code> le <code>Present</code> de <code>nom</code> <code>\"un dragon de bois\"</code>. S'il n'existe pas, crée-le.",
      reponses: ["try:\n    jouet = Present.objects.get(nom=\"un dragon de bois\")\nexcept Present.DoesNotExist:\n    jouet = Present.objects.create(nom=\"un dragon de bois\")"],
      faux: [
        { t: "jouet = Present.objects.create(nom=\"un dragon de bois\")", non: "Et s'il était déjà sur la liste ? Le voilà inscrit deux fois. On cherche, d'abord." },
        { t: "jouet = Present.objects.get(nom=\"un dragon de bois\")\nif jouet is None:\n    jouet = Present.objects.create(nom=\"un dragon de bois\")", non: "Tu n'arriveras jamais au <code>if</code> : <code>get</code> se fâche avant." },
        { t: "try:\n    jouet = Present.objects.get(nom=\"un dragon de bois\")\nexcept Present.DoesNotExist:\n    jouet = Present(nom=\"un dragon de bois\")", non: "Tu l'as posé sur le drap, sans l'inscrire. Il n'a pas de numéro." }
      ],
      preuve: { lang: "django", sortie: "absent : créé, 1 en tout\ndéjà là : retrouvé, 1 en tout", dans: ["# paix/models.py", "from django.db import models", "class Present(models.Model): nom = models.CharField(max_length=60)", "# console", "from paix.models import Present", "def inscrire():", "    @", "    return jouet", "a = inscrire(); print(f\"absent : {'créé' if a.pk else 'oublié'}, {Present.objects.count()} en tout\")", "b = inscrire(); print(f\"déjà là : {'retrouvé' if b.pk == a.pk else 'en double'}, {Present.objects.count()} en tout\")"] },
      indices: [
        "Quatre lignes : essayer, chercher, attraper, créer.",
        "La même forme que pour la tarte.",
        "Dans les deux cas, le résultat va dans la même variable, <code>jouet</code>."
      ],
      reussite: "Numéro quatre. Il tient debout, un peu de travers. Quelqu'un a gravé une lettre sous son ventre, il y a longtemps. Un trait qui descend, un trait qui remonte."
    }
  ],
  fin: "La reine Cinabre regarde le jouet. Elle le regarde longtemps. Puis elle se lève, renverse sa chaise, et quitte la table sans un mot. Elle a oublié sa couronne. Truchement ouvre la bouche pour traduire ce silence. Il la referme.",
  acquis: "Tu sais créer, enregistrer et retrouver un objet, et prévoir le cas où il n'existe pas.",
  suite: "Le soir, un ordre part de la table. Quelques mots, sans signature : « Éteignez la lampe trois. » Rien de grave. Tu t'endors. Au milieu de la nuit, Tison te secoue. Il fait noir. Il fait noir <em>partout</em>."
};
