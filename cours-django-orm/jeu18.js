/* Leçon 18 — « La Langue fourchue », épisode 18 : le problème N+1, select_related, prefetch_related.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Quatre cent une phrases",
  decor: "table-foule",
  decorFin: "table-tisane",
  avant: "La lampe et le charbon ont changé de côté, au même instant. Et dans la lumière de la lampe, sur le mur, l'ombre de Madame Un avait des ailes.",
  debut: "Ils sont tous venus. On va lire deux cents messages de paix, et dire, pour chacun, qui l'a écrit, et pour qui. C'est l'usage. Truchement n'a presque plus de voix. Il boit du miel, il fait signe que ça ira. Il a ses belles pantoufles.",
  but: "Fais lire deux cents messages sans briser l'interprète.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "La première phrase ramène les deux cents messages. Puis, pour chaque message, on demande l'auteur. Puis le destinataire. « Ce sont de toutes petites phrases », dit Suie. Tison a préparé une très grande ardoise.",
      demande: "Que marque l'ardoise, à la fin ?",
      montre: ["# 200 messages", "for m in Message.objects.all():", "    annonce = f\"De {m.auteur.nom}, pour {m.destinataire.nom}\"", "print(len(connection.queries))"],
      reponses: ["401"],
      faux: [
        { t: "1", non: "La première phrase ne ramène que les messages. Les noms sont dans une autre table." },
        { t: "201", non: "Tu as compté les auteurs. Il y a aussi les destinataires." },
        { t: "400", non: "Presque : il y a aussi la toute première, celle qui ramène la liste." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Message(models.Model):", "    auteur = models.ForeignKey(Delegue, on_delete=models.CASCADE, related_name=\"envoyes\")", "    destinataire = models.ForeignKey(Delegue, on_delete=models.CASCADE, related_name=\"recus\")", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue, Message", "a, b = [Delegue.objects.create(nom=n) for n in \"ab\"]", "Message.objects.bulk_create(Message(auteur=a, destinataire=b) for i in range(200)); reset_queries()", "@"] },
      indices: [
        "Une phrase pour la liste.",
        "Puis deux petites phrases par message.",
        "Un, plus deux cents fois deux."
      ],
      reussite: "Au quatre-vingtième message, sa voix se casse en deux. Il reprend. Au centième, on n'entend plus que la pointe bleue. « ARRÊTEZ ! crie Madame Un. IL N'EN PEUT PLUS. »",
      trouve: "Lire une relation dans une boucle : une requête, plus une par ligne et par lien. C'est le N+1."
    },
    {
      type: "toucher", code: true,
      recit: "On lui donne une chaise. Toi, tu relis la question. Un message a <em>un</em> auteur, <em>un</em> destinataire. S'il savait dès le départ qu'on les voudrait, il rapporterait tout ensemble, en une seule fois.",
      demande: "Quelle question lui épargne le reste ?",
      montre: ["for m in @:", "    annonce = f\"De {m.auteur.nom}, pour {m.destinataire.nom}\"", "print(len(connection.queries))"],
      choix: [
        { t: "Message.objects.select_related(\"auteur\")", non: "Les auteurs viennent avec. Mais les destinataires, il retourne les chercher, un par un." },
        { t: "Message.objects.select_related(\"auteur\", \"destinataire\")", oui: true },
        { t: "Message.objects.order_by(\"auteur\", \"destinataire\")", non: "Bien rangés, et toujours quatre cent une phrases." }
      ],
      preuve: { lang: "django", sortie: "1", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Message(models.Model):", "    auteur = models.ForeignKey(Delegue, on_delete=models.CASCADE, related_name=\"envoyes\")", "    destinataire = models.ForeignKey(Delegue, on_delete=models.CASCADE, related_name=\"recus\")", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue, Message", "a, b = [Delegue.objects.create(nom=n) for n in \"ab\"]", "Message.objects.bulk_create(Message(auteur=a, destinataire=b) for i in range(20)); reset_queries()", "@"] },
      indices: [
        "Vers <em>un seul</em> objet, la base sait faire une jointure.",
        "« Sélectionner ce qui est relié », en anglais.",
        "Il y a deux liens à suivre : nomme les deux."
      ],
      reussite: "Une phrase. Une ! Il la dit d'un trait, les yeux fermés, et tout le monde a tout. Il fait un petit signe de tête à Madame Un. Elle le lui rend.",
      trouve: "<code>select_related(\"auteur\", \"destinataire\")</code> : pour un lien vers <em>un seul</em> objet. Une jointure, une requête."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut aussi présenter chaque délégué, avec toutes ses commissions. Là, au bout du fil, il n'y en a pas une, il y en a <em>plusieurs</em>. Le même tour ne marche plus.",
      demande: "Quelle question le fait en deux phrases, quel que soit le monde ?",
      montre: ["for d in @:", "    print(d.nom, len(d.commissions.all()))", "print(\"phrases :\", len(connection.queries))"],
      choix: [
        { t: "Delegue.objects.prefetch_related(\"commissions\")", oui: true },
        { t: "Delegue.objects.select_related(\"commissions\")", non: "Django s'arrête : ce lien-là mène à plusieurs objets. La jointure, c'est pour un seul." },
        { t: "Delegue.objects.all()", non: "Une phrase, puis une par délégué. Il repose déjà sa tasse." }
      ],
      preuve: { lang: "django", sortie: "Suie 2\nMonsieur Deux 1\nTison 1\nphrases : 2", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Commission(models.Model): nom = models.CharField(max_length=40)", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    commissions = models.ManyToManyField(Commission)", "# console", "from django.db import connection, reset_queries", "from paix.models import Commission, Delegue", "l, c = [Commission.objects.create(nom=n) for n in (\"la lumière\", \"le charbon\")]", "for n, x in [(\"Suie\", [l, c]), (\"Monsieur Deux\", [c]), (\"Tison\", [l])]: Delegue.objects.create(nom=n).commissions.set(x)", "reset_queries()", "@"] },
      indices: [
        "Une phrase pour les délégués, une pour toutes leurs commissions, et Python recolle.",
        "Le mot commence par « avant » : on va chercher <em>avant</em>.",
        "<em>Prefetch</em>, puis « relié »."
      ],
      reussite: "Deux phrases, que l'on soit trois ou trois cents. Tison se lève quand on dit son nom, salue la foule, et agite sa clochette. On avait oublié la clochette.",
      trouve: "<code>prefetch_related(…)</code> : pour un lien vers <em>plusieurs</em> objets. Deux requêtes, quel que soit le nombre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier tour : les deux cents messages, chacun avec son auteur, et les commissions de cet auteur. Un lien vers un seul, puis, de là, un lien vers plusieurs. Il ne lui reste de voix que pour deux phrases. Pas trois.",
      demande: "Les <code>Message</code>, avec leur <code>auteur</code> chargé d'avance, et les <code>commissions</code> de l'auteur aussi.",
      montre: ["messages = @", "for m in messages:", "    print(m.auteur.nom, \"·\", \", \".join(c.nom for c in m.auteur.commissions.all()))", "print(\"phrases :\", len(connection.queries))"],
      reponses: ["Message.objects.select_related(\"auteur\").prefetch_related(\"auteur__commissions\")", "Message.objects.prefetch_related(\"auteur__commissions\").select_related(\"auteur\")"],
      faux: [
        { t: "Message.objects.select_related(\"auteur\")", non: "L'auteur, oui. Mais pour chaque auteur, il retourne chercher les commissions." },
        { t: "Message.objects.select_related(\"auteur\", \"auteur__commissions\")", non: "Pour aller vers plusieurs, ce n'est pas le bon verbe. Django refuse." },
        { t: "Message.objects.prefetch_related(\"auteur__commissions\")", non: "Trois phrases : les messages, puis les auteurs, puis les commissions. Il n'en a plus que deux. Fais entrer l'auteur dans la première." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Suie · la lumière, le charbon\nTison · la lumière\nSuie · la lumière, le charbon\nphrases : 2", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Commission(models.Model): nom = models.CharField(max_length=40)", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    commissions = models.ManyToManyField(Commission)", "class Message(models.Model): auteur = models.ForeignKey(Delegue, on_delete=models.CASCADE)", "# console", "from django.db import connection, reset_queries", "from paix.models import Commission, Delegue, Message", "l, c = [Commission.objects.create(nom=n) for n in (\"la lumière\", \"le charbon\")]", "s, t = [Delegue.objects.create(nom=n) for n in (\"Suie\", \"Tison\")]; s.commissions.set([l, c]); t.commissions.set([l])", "for a in (s, t, s): Message.objects.create(auteur=a)", "reset_queries()", "@"] },
      indices: [
        "Deux maillons, un pour chaque sorte de lien.",
        "Vers l'auteur, un seul : <code>select_related</code>.",
        "Puis, à travers l'auteur, vers ses commissions : <code>prefetch_related</code>, avec un double tiret bas."
      ],
      reussite: "Deux phrases. Les dernières. Il les dit debout, en pantoufles, d'une voix qui porte jusqu'au fond des galeries. Et la salle entière, des deux côtés, tape sur la table. C'est leur façon d'applaudir. À <em>tous</em>."
    }
  ],
  fin: "On l'entoure, on le félicite. Quelqu'un, très prévenant, lui tend une tasse fumante. « Une tisane, pour la gorge. Recette de famille. » Truchement boit. Il ouvre la bouche pour remercier. Rien ne sort. Rien. Pour de vrai, cette fois. Maître Grabuge reprend la tasse vide.",
  acquis: "Tu sais voir un N+1, et le guérir : une jointure vers un seul, un préchargement vers plusieurs.",
  suite: "On signe demain. Il n'y a plus d'interprète. D'un bout à l'autre de la table, deux peuples se regardent par la dernière fente du mur. Suie se tourne vers toi. Monsieur Deux aussi. La reine aussi. Tout le monde, en fait."
};
