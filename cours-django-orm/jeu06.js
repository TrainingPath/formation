/* Leçon 6 — « La Langue fourchue », épisode 6 : update, delete, save(update_fields), get_or_create.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Toutes les lampes",
  decor: "table-eteinte",
  decorFin: "table-mur-2",
  avant: "Madame Un a offert un petit dragon de bois, tout usé, « à rendre ». La reine Cinabre l'a vu, et elle est partie sans un mot. Le soir, quelqu'un a fait éteindre une lampe.",
  debut: "Une lampe ? Les trois cents lampes du royaume, d'un coup. En bas, chez les Alignés, personne n'a rien remarqué : ils ont l'habitude. En haut, on se cogne, on crie, on tombe dans les fontaines. « C'est la guerre ! » hurle quelqu'un. C'était un chat.",
  but: "Rallume le royaume, et rien d'autre.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "À la lueur de Tison, tu relis l'ordre d'hier soir. Quelqu'un voulait éteindre la lampe numéro 3. L'intention était bonne. L'interprète, lui, ne traduit pas les intentions.",
      demande: "Touche la ligne qui a éteint le royaume.",
      montre: ["lampe = Lampe.objects.get(id=3)", "print(\"J'éteins la lampe\", lampe.id)", "Lampe.objects.update(allumee=False)"],
      choix: [
        { t: "lampe = Lampe.objects.get(id=3)", non: "Celle-là a bien trouvé la bonne lampe, et n'a rien touché." },
        { t: "print(\"J'éteins la lampe\", lampe.id)", non: "Elle annonce ce qu'on va faire. Elle ne le fait pas." },
        { t: "Lampe.objects.update(allumee=False)", oui: true }
      ],
      preuve: { lang: "django", corrige: "Lampe.objects.filter(id=3).update(allumee=False)", sortie: "J'éteins la lampe 3\nencore allumées : 4 sur 5", dans: ["# paix/models.py", "from django.db import models", "class Lampe(models.Model): allumee = models.BooleanField(default=True)", "# console", "from paix.models import Lampe", "for i in range(5): Lampe.objects.create()", "@", "print(\"encore allumées :\", Lampe.objects.filter(allumee=True).count(), \"sur\", Lampe.objects.count())"] },
      indices: [
        "Laquelle de ces lignes écrit dans la base ?",
        "À qui s'adresse-t-elle ? À une lampe, ou à toutes ?",
        "<code>update()</code> sans <code>filter()</code> ne connaît pas les détails."
      ],
      reussite: "Sans <code>filter</code>, il n'y a pas de <code>WHERE</code>. « On m'a dit d'éteindre, j'ai fait éteindre », bredouille Truchement. Sur le papier, il y a une trace blanche. Tison la goûte. « Du mortier. »",
      trouve: "<code>filter(…).update(…)</code> change ce qu'on a choisi. Sans <code>filter</code>, c'est toute la table."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On rallume, à tâtons, chacun de son côté. Au même moment, Suie et une servante s'occupent de la même lampe. La servante la repeint, pour la paix. Suie, lui, remet de l'huile.",
      demande: "De quelle couleur est la lampe, à la fin ?",
      montre: ["Lampe.objects.create(couleur=\"rouge\")", "servante = Lampe.objects.get(id=1)", "suie = Lampe.objects.get(id=1)", "servante.couleur = \"bleue\"", "servante.save()", "suie.huile = 10", "suie.save()", "print(Lampe.objects.get(id=1).couleur)"],
      reponses: ["rouge"],
      faux: [
        { t: "bleue", non: "Elle l'a été, une seconde. Mais Suie tient une copie d'avant la peinture, et <code>save()</code> réécrit <em>toutes</em> les colonnes." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Lampe(models.Model):", "    couleur = models.CharField(max_length=20)", "    huile = models.IntegerField(default=0)", "# console", "from paix.models import Lampe", "@"] },
      indices: [
        "Il y a deux objets Python, pour une seule ligne.",
        "Que contient l'objet de Suie, dans sa case <code>couleur</code> ?",
        "<code>save()</code> ne sait pas ce que tu as changé : il renvoie tout."
      ],
      reussite: "Rouge. La servante croit devenir folle. Il aurait fallu dire à Suie de n'écrire que ce qu'il avait touché : <code>save(update_fields=[\"huile\"])</code>. « Je n'ai <em>rien</em> repeint ! » jure-t-il. C'est bien le problème.",
      trouve: "<code>save()</code> réécrit toutes les colonnes. <code>save(update_fields=[…])</code> n'écrit que celles qu'on nomme."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Pour que personne n'ait plus peur, on installe une veilleuse au milieu de la table. Tout le monde a la même idée en même temps. Deux personnes la demandent, l'une après l'autre.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["for qui in [\"Suie\", \"Monsieur Deux\"]:", "    lampe, creee = Lampe.objects.get_or_create(nom=\"veilleuse\", defaults={\"huile\": 5})", "    print(creee)", "print(Lampe.objects.count())"],
      reponses: ["True\nFalse\n1"],
      faux: [
        { t: "True\nTrue\n2", non: "Au second passage, elle existe déjà : on la retrouve, on n'en fabrique pas une autre." },
        { t: "False\nFalse\n1", non: "Il a bien fallu que quelqu'un l'installe, la première fois." },
        { t: "True\nFalse\n2", non: "Le second <code>False</code> dit justement : rien n'a été créé." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Lampe(models.Model):", "    nom = models.CharField(max_length=20)", "    huile = models.IntegerField(default=0)", "# console", "from paix.models import Lampe", "@"] },
      indices: [
        "Le nom le dit : « prends-la, ou crée-la ».",
        "La méthode rend deux choses : l'objet, puis la réponse à « vient-il d'être créé ? »",
        "Première fois, oui. Seconde fois, non."
      ],
      reussite: "Une seule veilleuse, à cheval sur la ligne. Suie et Monsieur Deux se sont trouvés en même temps devant elle, la main tendue. Ils se sont excusés. Dans deux langues. Personne n'a traduit.",
      trouve: "<code>objet, cree = objects.get_or_create(…)</code> : il rend toujours <em>deux</em> choses. <code>defaults</code> ne sert qu'à la création."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et maintenant, le royaume. Tu respires. Une seule phrase, mais la bonne : seulement les lampes du <code>ciel</code>, et seulement celles qui ont de l'<code>huile</code>. Les autres exploseraient. Truchement attend, la langue déjà dehors.",
      demande: "En une ligne : mets <code>allumee</code> à vrai pour les lampes du camp <code>ciel</code> dont l'<code>huile</code> est plus grande que 0.",
      reponses: ["Lampe.objects.filter(camp=\"ciel\", huile__gt=0).update(allumee=True)", "Lampe.objects.filter(huile__gt=0, camp=\"ciel\").update(allumee=True)", "Lampe.objects.filter(camp=\"ciel\").filter(huile__gt=0).update(allumee=True)"],
      faux: [
        { t: "Lampe.objects.update(allumee=True)", non: "Non ! Chez les Alignés, trois cents personnes viennent de se cacher les yeux." },
        { t: "Lampe.objects.filter(camp=\"ciel\").update(allumee=True)", non: "Celles qui n'ont plus d'huile font « pouf ». Ajoute la seconde condition." },
        { t: "Lampe.objects.filter(camp=\"ciel\", huile__gte=0).update(allumee=True)", non: "Zéro est plus grand <em>ou égal</em> à zéro. Pouf." },
        { t: "Lampe.objects.filter(camp=\"ciel\", huile__gt=0).save(allumee=True)", non: "<code>save</code> est l'affaire d'un objet seul. Pour tout un groupe, c'est l'autre verbe." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "ciel : 2 allumées sur 3\nfond : 0 allumée sur 2", dans: ["# paix/models.py", "from django.db import models", "class Lampe(models.Model):", "    camp = models.CharField(max_length=10)", "    huile = models.IntegerField()", "    allumee = models.BooleanField(default=False)", "# console", "from paix.models import Lampe", "for c, h in [(\"ciel\", 5), (\"ciel\", 0), (\"fond\", 9), (\"ciel\", 2), (\"fond\", 1)]: Lampe.objects.create(camp=c, huile=h)", "@", "for c in (\"ciel\", \"fond\"):", "    n = Lampe.objects.filter(camp=c, allumee=True).count()", "    print(f\"{c} : {n} allumée{'s' if n > 1 else ''} sur {Lampe.objects.filter(camp=c).count()}\")"] },
      indices: [
        "Choisir d'abord, changer ensuite, reliés par un point.",
        "Choisir : deux conditions. « Plus grand que », c'est deux lettres après le double tiret bas.",
        "Changer : <code>update</code>, avec le champ et sa nouvelle valeur."
      ],
      reussite: "Une à une, puis par dizaines, les lampes se rallument. On dirait le ciel à l'envers. En bas, il fait toujours noir, et tout le monde est content."
    }
  ],
  fin: "Au matin, Maître Grabuge passe avec des échantillons. « Affreux, cette nuit, affreux. J'ai justement un article contre les gens qui éteignent les lampes des autres. » Il pose sur la table un rang de briques entier. Il a les mains blanches. « Je vous fais un prix. »",
  acquis: "Tu sais modifier un objet ou mille lignes, et ne toucher que ce que tu as choisi.",
  suite: "Depuis cette nuit, les deux camps ne se parlent plus qu'à travers Truchement. Toutes les questions, tous les soupçons, tous les bonjours. À midi, il s'endort au milieu d'un verbe. La langue dehors. Et dans son sommeil, il continue à parler."
};
