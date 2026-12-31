/* Leçon 11 — « Un château avant ce soir », épisode 11 : ForeignKey, on_delete, related_name, traverser une relation.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Ce qui tient à un fil",
  decor: "bientot-levier",
  decorFin: "bientot-fils",
  avant: "Un inconnu, M. Bonnehaleine, souffle les bougies devant la porte de Solfatare. Et ce matin, un ordre est affiché : « Supprimez la chambre douze. »",
  debut: "« Une chambre, une ligne », répète M. Ménage, la main sur le levier. Mais tu te baisses, et tu les vois : des fils, presque invisibles, partent de la chambre douze. À l'autre bout, il y a une malle. Sept manteaux. Une grand-mère.",
  but: "Attache Solfatare au château, solidement.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Montrez-moi le nœud », dis-tu. Un lien d'un modèle vers un autre s'appelle une clé étrangère. Et sur chaque lien, il est écrit ce qui arrive si l'autre bout disparaît.",
      demande: "On abaisse le levier. Combien d'invitées reste-t-il ?",
      montre: ["class Invitee(models.Model):", "    nom = models.CharField(max_length=40)", "    chambre = models.ForeignKey(Chambre, on_delete=models.CASCADE)", "# console", "douze = Chambre.objects.create(numero=12)", "Invitee.objects.create(nom=\"Solfatare\", chambre=douze)", "douze.delete()", "print(Invitee.objects.count())"],
      reponses: ["0"],
      faux: [
        { t: "1", non: "Relis le nœud : <code>CASCADE</code>. Quand la chambre s'en va, tout ce qui pointe vers elle s'en va aussi." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.apps import apps", "globals().update({m.__name__: m for m in apps.get_app_config(\"visite\").get_models()})", "# visite/models.py", "from django.db import models", "class Chambre(models.Model): numero = models.IntegerField()", "@"] },
      indices: [
        "On ne supprime que la chambre. Mais regarde qui est attaché à elle.",
        "Le mot est écrit sur le lien, après <code>on_delete</code>.",
        "Une cascade, ça emporte tout."
      ],
      reussite: "Zéro. M. Ménage regarde sa main, sur le levier. Il la retire, très lentement, et la met dans sa poche.",
      trouve: "<code>on_delete=models.CASCADE</code> : si le parent disparaît, tous ses enfants disparaissent avec lui."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut un autre nœud. Dehors, il fait nuit, il pleut, et l'on ne sait pas encore qui est ce M. Bonnehaleine. Tison, dans la poche d'un manteau : « Dépêche-toi. »",
      demande: "Lequel empêche qu'on supprime une chambre occupée ?",
      montre: ["chambre = models.ForeignKey(Chambre, @)"],
      choix: [
        { t: "on_delete=models.SET_NULL, null=True", non: "La chambre s'en va, et Solfatare reste, sans chambre. Sous la pluie, avec ses manteaux." },
        { t: "on_delete=models.CASCADE", non: "C'est le nœud qu'il y avait. Tu sais ce qu'il fait." },
        { t: "on_delete=models.PROTECT", oui: true }
      ],
      preuve: { lang: "django", sortie: "Refusé. Solfatare dort toujours chambre 12.", dans: ["# visite/models.py", "from django.db import models", "class Chambre(models.Model): numero = models.IntegerField()", "class Invitee(models.Model):", "    nom = models.CharField(max_length=40)", "    @", "# console", "from django.db.models import ProtectedError", "from visite.models import Chambre, Invitee", "douze = Chambre.objects.create(numero=12)", "Invitee.objects.create(nom=\"Solfatare\", chambre=douze)", "try: douze.delete()", "except ProtectedError: print(\"Refusé.\", end=\" \")", "print(\"Solfatare dort toujours chambre\", Invitee.objects.get().chambre.numero, end=\".\")"] },
      indices: [
        "Trois nœuds : tout emporter, laisser un vide, ou refuser.",
        "Celui-ci se place devant, les bras écartés.",
        "« Protéger », en anglais, en majuscules."
      ],
      reussite: "Tu serres. Le fil vibre, puis se tend. Désormais, tant qu'il y a quelqu'un dedans, la chambre douze ne bouge plus. « Et si le toit s'envole ? » demande Tison. « Un nœud à la fois. »",
      trouve: "<code>PROTECT</code> refuse de supprimer un parent qui a encore des enfants. <code>SET_NULL</code> les laisse, sans parent."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Chaque fil a deux bouts. Depuis un objet, on remonte à sa chambre. Depuis une chambre, on redescend à ses objets, par le nom qu'on a donné au retour. Voyons ce qui est attaché à la douze.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class Objet(models.Model):", "    nom = models.CharField(max_length=40)", "    chambre = models.ForeignKey(Chambre, on_delete=models.PROTECT, related_name=\"affaires\")", "# console", "douze, treize = [Chambre.objects.create(numero=n) for n in (12, 13)]", "Objet.objects.create(nom=\"un entonnoir\", chambre=douze)", "Objet.objects.create(nom=\"trois montres\", chambre=treize)", "Objet.objects.create(nom=\"deux longs bâtons à sangles\", chambre=douze)", "for o in douze.affaires.all():", "    print(o.nom)"],
      reponses: ["un entonnoir\ndeux longs bâtons à sangles"],
      faux: [
        { t: "un entonnoir\ntrois montres\ndeux longs bâtons à sangles", non: "Les montres sont à Esbroufe, chambre treize. On part de la douze." },
        { t: "trois montres", non: "Ça, c'est la chambre d'en face. Relis de quelle chambre on part." },
        { t: "affaires", non: "C'est le nom du retour. On te demande ce qu'on trouve au bout." }
      ],
      preuve: { lang: "django", dans: ["# console", "from django.apps import apps", "globals().update({m.__name__: m for m in apps.get_app_config(\"visite\").get_models()})", "# visite/models.py", "from django.db import models", "class Chambre(models.Model): numero = models.IntegerField()", "@"] },
      indices: [
        "<code>related_name</code> donne un nom au chemin du retour : de la chambre vers ses objets.",
        "<code>douze.affaires.all()</code>, ce sont tous les objets attachés à la douze.",
        "Il y en a deux, dans l'ordre où on les a créés."
      ],
      reussite: "Un entonnoir. Deux longs bâtons, avec des sangles. « Pour la randonnée », suppose M. Ménage. Tison ne dit rien. Il regarde l'entonnoir, et on dirait qu'il réfléchit.",
      trouve: "<code>related_name</code> nomme le retour : <code>objet.chambre</code> dans un sens, <code>chambre.affaires.all()</code> dans l'autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu refais tous les nœuds du château, un par un. Il est tard. Le dernier, c'est le sien. En bas, quelqu'un marche sur le gravier, sans lanterne.",
      demande: "Ajoute le champ <code>chambre</code> : un lien vers <code>Chambre</code>, qui interdit de la supprimer, et dont le retour s'appelle <code>invitees</code>.",
      montre: ["class Invitee(models.Model):", "    nom = models.CharField(max_length=40)", "    @"],
      reponses: ["chambre = models.ForeignKey(Chambre, on_delete=models.PROTECT, related_name=\"invitees\")", "chambre = models.ForeignKey(Chambre, related_name=\"invitees\", on_delete=models.PROTECT)", "chambre = models.ForeignKey(\"Chambre\", on_delete=models.PROTECT, related_name=\"invitees\")"],
      faux: [
        { t: "chambre = models.ForeignKey(Chambre, related_name=\"invitees\")", non: "Un nœud qui ne dit pas ce qu'il fait si l'on tire dessus ? Django refuse : <code>on_delete</code> est obligatoire." },
        { t: "chambre = models.ForeignKey(Chambre, on_delete=models.CASCADE, related_name=\"invitees\")", non: "Pas celui-là ! Pas ce soir !" },
        { t: "chambre = models.ForeignKey(Chambre, on_delete=models.PROTECT)", non: "Il tient bon. Mais le chemin du retour n'a pas le nom demandé." },
        { t: "chambre = models.IntegerField()", non: "Un simple nombre. Rien ne l'attache à rien : on pourrait y écrire la chambre 900." }
      ],
      preuve: { lang: "django", sortie: "Chambre 12 : Solfatare\nLe levier ne descend pas.", dans: ["# visite/models.py", "from django.db import models", "class Chambre(models.Model): numero = models.IntegerField()", "@", "# console", "from django.db.models import ProtectedError", "from visite.models import Chambre, Invitee", "douze = Chambre.objects.create(numero=12)", "Invitee.objects.create(nom=\"Solfatare\", chambre=douze)", "print(\"Chambre 12 :\", \", \".join(i.nom for i in douze.invitees.all()))", "try: douze.delete(); print(\"Le levier descend.\")", "except ProtectedError: print(\"Le levier ne descend pas.\")"] },
      indices: [
        "Le genre de champ : une clé étrangère, en anglais, deux mots collés.",
        "Entre les parenthèses : le modèle visé, ce qui se passe à la suppression, le nom du retour.",
        "<code>on_delete=</code>, avec le bon nœud ; puis <code>related_name=</code>, entre guillemets."
      ],
      reussite: "À l'instant où tu serres, le levier s'abaisse tout seul. Le château gronde, la chambre douze tremble. Le nœud tient."
    }
  ],
  fin: "« <em>Impossible de supprimer</em> », répond le mur, en lettres rouges. Le levier remonte. Sur le gravier, des pas s'éloignent, sans se presser. Là-haut, derrière la porte, la voix creuse chantonne. Elle n'a rien entendu. Ou elle fait très bien semblant.",
  acquis: "Tu sais relier deux modèles, décider ce qu'une suppression emporte, et suivre un lien dans les deux sens.",
  suite: "Loquet t'attend dans l'entrée, un paquet de lettres à la main. « J'ai voulu faire suivre son courrier. Palais du Nord, trois cents tours. Tout est revenu. » Il baisse la voix. « L'adresse n'existe pas. Elle n'a jamais existé. »"
};
