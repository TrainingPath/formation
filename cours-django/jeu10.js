/* Leçon 10 — « Un château avant ce soir », épisode 10 : le QuerySet paresseux, les lookups, exclude, order_by, [:n].
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Sept bougies sur dix",
  decor: "bientot-couloir-7",
  decorFin: "bientot-couloir-4",
  avant: "Cette nuit, quelqu'un est entré par la porte secrète de la cave. Dans le couloir de Solfatare, trois bougies sur dix ont été soufflées.",
  debut: "Tison est vert, ce qui, pour lui, est très pâle. « On souffle les bougies, d'abord. Et après, on souffle quoi ? » Tantôt garde la trace de tous les passages : quatre mille lignes, au fond, tout en bas. « Je veux bien y aller, dit-elle. Une fois. »",
  but: "Trouve qui marche la nuit, en un seul voyage à la cave.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Vous m'avez déjà vue courir ? Je note la commande. Je note la suite. Et je ne descends que quand quelqu'un a vraiment besoin des lignes. » On lui a mis une clochette : à chaque voyage, elle écrit « Tantôt descend. »",
      demande: "Qu'est-ce qui s'affiche, clochette comprise ? Au troisième, il n'est passé que Basile, puis Aimé.",
      montre: ["passages = Passage.objects.filter(etage=3)", "passages = passages.order_by(\"heure\")", "print(\"Elle dort encore.\")", "for p in passages:", "    print(p.qui)"],
      reponses: ["Elle dort encore.\nTantôt descend.\nBasile\nAimé"],
      faux: [
        { t: "Tantôt descend.\nElle dort encore.\nBasile\nAimé", non: "<code>filter</code> et <code>order_by</code> ne font que décrire. Personne n'a encore eu besoin d'une ligne." },
        { t: "Tantôt descend.\nTantôt descend.\nElle dort encore.\nBasile\nAimé", non: "Deux voyages, avant même qu'on lui réclame quelque chose ? Tu ne la connais pas." },
        { t: "Elle dort encore.\nTantôt descend.\nBasile\nTantôt descend.\nAimé", non: "Un seul voyage suffit : elle remonte avec toutes les lignes d'un coup." }
      ],
      preuve: { lang: "django", dans: ["# visite/models.py", "from django.db import models", "class Passage(models.Model):", "    qui = models.CharField(max_length=40)", "    etage = models.IntegerField()", "    heure = models.IntegerField()", "# console", "from django.db import connection", "from visite.models import Passage", "for q, e, h in [(\"Aimé\", 3, 7), (\"Basile\", 3, 1), (\"Loquet\", 0, 2)]: Passage.objects.create(qui=q, etage=e, heure=h)", "def clochette(executer, sql, *reste):", "    print(\"Tantôt descend.\")", "    return executer(sql, *reste)", "connection.execute_wrappers.append(clochette)", "@"] },
      indices: [
        "Un QuerySet est une commande notée, pas un voyage.",
        "Le voyage part au moment où l'on se sert des lignes.",
        "Dans ce programme, on ne s'en sert qu'à partir de la boucle."
      ],
      reussite: "Un seul voyage, au tout dernier moment. « Ajoutez ce que vous voulez à la commande, dit-elle. Tant que je suis assise, c'est gratuit. »",
      trouve: "Un QuerySet est paresseux : on peut l'affiner autant qu'on veut, la requête ne part qu'à la première utilisation."
    },
    {
      type: "toucher", code: true,
      recit: "Les bougies ont été soufflées entre minuit et cinq heures. À cinq heures pile, il y a aussi le boulanger, qui entre avec son panier. Il est innocent, et il a des croissants.",
      demande: "Quelle commande trouve les passages d'avant cinq heures, sans le boulanger ?",
      montre: ["suspects = @", "print(\", \".join(s.qui for s in suspects))"],
      choix: [
        { t: "Passage.objects.filter(heure < 5)", non: "Python calcule <code>heure &lt; 5</code> lui-même, avant de l'envoyer. Et il ne connaît aucune <code>heure</code>." },
        { t: "Passage.objects.filter(heure__lte=5)", non: "Le <em>e</em> veut dire « ou égal ». Voilà le boulanger au cachot, avec ses croissants." },
        { t: "Passage.objects.filter(heure__lt=5)", oui: true }
      ],
      preuve: { lang: "django", sortie: "un inconnu, Esbroufe", dans: ["# visite/models.py", "from django.db import models", "class Passage(models.Model):", "    qui = models.CharField(max_length=40)", "    heure = models.IntegerField()", "# console", "from visite.models import Passage", "for q, h in [(\"un inconnu\", 1), (\"le boulanger\", 5), (\"Esbroufe\", 3), (\"Aimé\", 9)]: Passage.objects.create(qui=q, heure=h)", "@"] },
      indices: [
        "Pour comparer, on colle au nom du champ un double tiret bas, et deux ou trois lettres.",
        "« Plus petit que », en anglais : <em>less than</em>.",
        "« Ou égal » ajouterait une lettre. On n'en veut pas."
      ],
      reussite: "Un inconnu, à une heure. Et Esbroufe, à trois heures. Tison serre les dents. « Je le savais ! — Attends, dis-tu. Il y a deux noms. »",
      trouve: "Le double tiret bas compare : <code>__lt</code> &lt;, <code>__lte</code> ≤, <code>__gt</code> &gt;, <code>__gte</code> ≥, <code>__icontains</code> contient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "En face de chaque passage, Loquet note ce qu'il entend derrière la porte. « Ronfle. » « Fredonne. » « A soufflé. » « SOUFFLE ENCORE. » Il n'a jamais su choisir entre les majuscules et les minuscules.",
      demande: "Trouve les passages dont la <code>note</code> contient <code>souffl</code>, en majuscules ou en minuscules.",
      montre: ["bruits = @", "for b in bruits:", "    print(b.qui, \":\", b.note)"],
      reponses: ["Passage.objects.filter(note__icontains=\"souffl\")"],
      faux: [
        { t: "Passage.objects.filter(note=\"souffl\")", non: "Une note qui dirait exactement « souffl », et rien d'autre ? Il n'y en a pas." },
        { t: "Passage.objects.filter(note__contains=\"SOUFFL\")", marche: true, non: "Avec cette base-ci, cela marcherait. Avec d'autres, non. Le mot qui ignore les majuscules commence par un <em>i</em>." },
        { t: "Passage.objects.filter(note.icontains(\"souffl\"))", non: "Le point ne marche pas ici : Python chercherait une <code>note</code>. On colle le mot au nom du champ, avec un double tiret bas." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "un inconnu : A soufflé\nun inconnu : SOUFFLE ENCORE", dans: ["# visite/models.py", "from django.db import models", "class Passage(models.Model):", "    qui = models.CharField(max_length=40)", "    note = models.CharField(max_length=40)", "# console", "from visite.models import Passage", "for q, n in [(\"un inconnu\", \"A soufflé\"), (\"Basile\", \"Ronfle\"), (\"Esbroufe\", \"Vérifie les serrures\"), (\"un inconnu\", \"SOUFFLE ENCORE\")]: Passage.objects.create(qui=q, note=n)", "@"] },
      indices: [
        "Le même genre de collage que pour l'heure : champ, double tiret bas, mot.",
        "« Contient », en anglais : <em>contains</em>.",
        "Une lettre devant, pour « ignore les majuscules »."
      ],
      reussite: "Deux fois le même inconnu. Et pas Esbroufe : en face de son nom, Loquet a écrit « Vérifie les serrures ». Tison relit trois fois. « Pourquoi il <em>vérifie</em> ? »",
      trouve: "<code>__contains</code> cherche un morceau de texte. Avec un <em>i</em> devant, il se moque des majuscules."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est minuit. Une bougie vient de s'éteindre, là, devant toi. Tu as droit à un voyage, alors tu commandes tout d'un coup. Dans le registre, <code>maison</code> dit si la personne est du château.",
      demande: "Passages d'<code>heure</code> inférieure à 5, sauf ceux où <code>maison</code> est vrai, du plus grand <code>jour</code> au plus petit, les trois premiers.",
      montre: ["passages = @", "for p in passages:", "    print(p.jour, p.qui)"],
      reponses: ["Passage.objects.filter(heure__lt=5).exclude(maison=True).order_by(\"-jour\")[:3]", "Passage.objects.exclude(maison=True).filter(heure__lt=5).order_by(\"-jour\")[:3]", "Passage.objects.filter(heure__lt=5, maison=False).order_by(\"-jour\")[:3]", "Passage.objects.filter(maison=False, heure__lt=5).order_by(\"-jour\")[:3]", "Passage.objects.filter(heure__lt=5).filter(maison=False).order_by(\"-jour\")[:3]", "Passage.objects.order_by(\"-jour\").filter(heure__lt=5).exclude(maison=True)[:3]"],
      faux: [
        { t: "Passage.objects.filter(heure__lt=5).exclude(maison=True).order_by(\"jour\")[:3]", non: "Du plus ancien au plus récent. Il manque un tout petit signe devant <code>jour</code>." },
        { t: "Passage.objects.filter(heure__lt=5).order_by(\"-jour\")[:3]", non: "Il y a du personnel, là-dedans : Basile est somnambule. Écarte la maison." },
        { t: "Passage.objects.filter(heure__lt=5).exclude(maison=True).order_by(\"-jour\")", non: "Tantôt remonte avec toute la pile, essoufflée. Trois suffisaient." },
        { t: "Passage.objects.filter(heure__lt=5).exclude(maison=True)[:3].order_by(\"-jour\")", non: "On coupe d'abord, puis on veut trier ? Django refuse. Le découpage vient en dernier." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "9 M. Bonnehaleine\n8 M. Bonnehaleine\n7 M. Bonnehaleine", dans: ["# visite/models.py", "from django.db import models", "class Passage(models.Model):", "    qui = models.CharField(max_length=40)", "    jour = models.IntegerField()", "    heure = models.IntegerField()", "    maison = models.BooleanField(default=False)", "# console", "from visite.models import Passage", "for q, j, h, m in [(\"M. Bonnehaleine\", 6, 2, 0), (\"M. Bonnehaleine\", 7, 1, 0), (\"M. Bonnehaleine\", 8, 1, 0), (\"M. Bonnehaleine\", 9, 1, 0), (\"Basile\", 9, 4, 1), (\"le boulanger\", 9, 5, 0)]: Passage.objects.create(qui=q, jour=j, heure=h, maison=m)", "@"] },
      indices: [
        "Quatre maillons, reliés par des points : garder, écarter, trier, couper.",
        "Écarter, c'est le contraire de <code>filter</code>. Pour trier à l'envers, un signe moins devant le nom, dans les guillemets.",
        "Couper, c'est comme avec une liste : des crochets, deux-points, un nombre. Et toujours à la fin."
      ],
      reussite: "Une seule descente. Tantôt remonte, pose trois lignes devant toi. Le même nom, trois fois. Ce n'est pas celui d'Esbroufe."
    }
  ],
  fin: "« M. Bonnehaleine, marchand de bougies. » Personne ne le connaît. Au bout du couloir, l'ombre rallume les bougies éteintes, une à une. Elle fait vite. Elle se croit seule. Et la flamme qu'elle souffle dessus est toute petite, à peine plus grande que celle d'une allumette.",
  acquis: "Tu sais composer une requête maillon par maillon, et ne l'envoyer qu'une fois.",
  suite: "Le matin, un ordre est affiché dans le hall. Papier gris, pas de signature. « <em>Supprimez la chambre douze. Elle ne sert plus.</em> » M. Ménage a déjà la main sur le levier. « Ce n'est qu'une ligne, monsieur. » Une ligne. Mais qu'est-ce qui tient à cette ligne ?"
};
