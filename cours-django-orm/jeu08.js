/* Leçon 8 — « La Langue fourchue », épisode 8 : ForeignKey, on_delete, l'objet lié et son _id, traverser avec __.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Le coffre sous la table",
  decor: "table-coffre",
  decorFin: "table-messages",
  avant: "Dans son sommeil, Truchement répète le même mot dans les deux langues : « rien » d'un côté, <code>NULL</code> de l'autre. Il pleure. Sous son coussin, il y avait une clé.",
  debut: "Le coffre s'ouvre sans un bruit. Cent ans de messages, en vrac, sans signature. « Un message sans auteur, dit Monsieur Deux, qui ne dort jamais, CE N'EST QUE DU PAPIER. » Il s'assoit à côté de toi. Il a apporté deux tabourets.",
  but: "Rends à chaque message celui qui l'a écrit.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "On commence une fiche par message. Il y faut le texte, l'année, et l'auteur. Pas le nom de l'auteur, recopié de travers : <em>lui</em>, avec son camp, son rang, tout ce qu'on sait de lui.",
      demande: "Quelle ligne relie un message à son auteur ?",
      montre: ["class Message(models.Model):", "    texte = models.TextField()", "    @"],
      choix: [
        { t: "auteur = models.CharField(max_length=60)", non: "Un nom recopié. S'il est mal écrit, plus personne. Et son camp, où est-il ?" },
        { t: "auteur = models.ForeignKey(Delegue)", non: "Django s'arrête net : et si le délégué s'en va un jour ? Il veut le savoir <em>avant</em>." },
        { t: "auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT)", oui: true }
      ],
      preuve: { lang: "django", sortie: "Suie, du ciel", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "@", "# console", "from paix.models import Delegue, Message", "Message.objects.create(texte=\"Il fait froid.\", auteur=Delegue.objects.create(nom=\"Suie\", camp=\"ciel\"))", "m = Message.objects.get()", "print(f\"{m.auteur.nom}, du {m.auteur.camp}\")"] },
      indices: [
        "Un lien vers une autre fiche : une clé étrangère.",
        "Elle demande à quel modèle elle mène.",
        "Et, toujours, ce qui arrive si l'on supprime celui qui est au bout."
      ],
      reussite: "Un fil part du papier et file dans le noir, jusqu'à un fauteuil. « Il fait froid », avait écrit Suie, il y a trente ans. Truchement avait traduit : « Le climat de notre amitié se réchauffera. »",
      trouve: "<code>ForeignKey(Modele, on_delete=…)</code> relie à un objet entier. <code>on_delete</code> est obligatoire."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Truchement dort dans la pièce d'à côté. À chaque question inutile, il sursaute. Monsieur Deux compte les sursauts sur ses doigts. Le message numéro 1 est de Cinabre, qui porte le numéro 2.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["m = Message.objects.get(id=1)", "reset_queries()", "print(m.auteur_id, len(connection.queries))", "print(m.auteur.nom, len(connection.queries))"],
      reponses: ["2 0\nCinabre 1"],
      faux: [
        { t: "2 1\nCinabre 2", non: "Le numéro de l'auteur est écrit sur le message lui-même. Pas besoin de réveiller qui que ce soit." },
        { t: "2 0\nCinabre 0", non: "Pour connaître son <em>nom</em>, il faut aller chercher sa fiche. Un sursaut." },
        { t: "Cinabre 0\nCinabre 1", non: "<code>auteur_id</code>, c'est le numéro, tout nu." }
      ],
      preuve: { lang: "django", dans: ["# config/settings.py", "DEBUG = True", "# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Message(models.Model):", "    texte = models.TextField()", "    auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT)", "# console", "from django.db import connection, reset_queries", "from paix.models import Delegue, Message", "Delegue.objects.create(nom=\"Madame Un\"); Message.objects.create(texte=\"…\", auteur=Delegue.objects.create(nom=\"Cinabre\"))", "@"] },
      indices: [
        "Dans la table des messages, il y a une colonne <code>auteur_id</code>.",
        "Lire ce qui est déjà là ne coûte rien.",
        "Mais le nom est dans une autre table."
      ],
      reussite: "Un seul sursaut. « LE NUMÉRO SUFFIT SOUVENT », murmure Monsieur Deux. Pour lui, murmurer, c'est en capitales plus petites.",
      trouve: "<code>m.auteur_id</code> est sur la ligne : gratuit. <code>m.auteur</code> va chercher l'objet : une requête, la première fois."
    },
    {
      type: "toucher", code: true,
      recit: "Un papier vient d'un délégué parti il y a soixante ans. « Chez nous, dit Monsieur Deux, quand quelqu'un s'en va, on range sa fiche. MAIS ON GARDE CE QU'IL A DIT. » Tison trouve cela très beau.",
      demande: "Quel lien respecte cette coutume ?",
      montre: ["auteur = models.ForeignKey(Delegue, @)"],
      choix: [
        { t: "on_delete=models.CASCADE", non: "Sa fiche s'en va, et toutes ses paroles avec elle. Monsieur Deux pâlit, ce qui ne se voit presque pas." },
        { t: "on_delete=models.SET_NULL, null=True", oui: true },
        { t: "on_delete=models.PROTECT", non: "Impossible de ranger sa fiche tant qu'il reste un seul de ses mots. Il ne partira donc jamais." }
      ],
      preuve: { lang: "django", sortie: "fiches : 0, messages : 1, auteur : None", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Message(models.Model):", "    texte = models.TextField()", "    @", "# console", "from paix.models import Delegue, Message", "d = Delegue.objects.create(nom=\"Monsieur Six\"); Message.objects.create(texte=\"Bonjour.\", auteur=d)", "d.delete()", "print(f\"fiches : {Delegue.objects.count()}, messages : {Message.objects.count()}, auteur : {Message.objects.get().auteur}\")"] },
      indices: [
        "La fiche doit pouvoir partir. Le message doit rester.",
        "Il reste, mais il ne pointe plus vers personne.",
        "La case devient <code>NULL</code> : il faut donc qu'elle en ait le droit."
      ],
      reussite: "Le message reste, avec une case vide. « Auteur : <code>NULL</code> », lit Monsieur Deux. « Donc, personne ? demandes-tu. — Si. QUELQU'UN. ON NE SAIT PLUS QUI. » Il referme la fiche avec beaucoup de douceur.",
      trouve: "<code>SET_NULL</code> (avec <code>null=True</code>) : le parent peut partir, l'enfant reste, sans savoir de qui il était."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout au fond du coffre, un paquet, tenu par un ruban gris. Même papier, même encre. Le premier porte une adresse : « Cinabre ». Alors tu poses la question, en traversant les fils des deux côtés à la fois.",
      demande: "Les messages dont l'<code>auteur</code> est du camp <code>fond</code>, et dont le <code>destinataire</code> a pour <code>nom</code> <code>\"Cinabre\"</code>.",
      montre: ["paquet = @", "for m in paquet:", "    print(m.annee, m.texte)"],
      reponses: ["Message.objects.filter(auteur__camp=\"fond\", destinataire__nom=\"Cinabre\")", "Message.objects.filter(destinataire__nom=\"Cinabre\", auteur__camp=\"fond\")", "Message.objects.filter(auteur__camp=\"fond\").filter(destinataire__nom=\"Cinabre\")"],
      faux: [
        { t: "Message.objects.filter(auteur.camp=\"fond\", destinataire.nom=\"Cinabre\")", non: "Le point ne traverse pas, ici. Pour passer d'une table à l'autre, il faut le double tiret bas." },
        { t: "Message.objects.filter(auteur=\"fond\", destinataire=\"Cinabre\")", non: "<code>auteur</code> est une personne, pas un camp. Va lire le champ, <em>à travers</em> elle." },
        { t: "Message.objects.filter(auteur__camp=\"fond\")", non: "Il y a aussi les messages à Suie, à la cuisine, au chat. Ajoute l'adresse." },
        { t: "Message.objects.filter(auteur__camp=\"ciel\", destinataire__nom=\"Cinabre\")", non: "Ça, ce sont les mots que son propre camp lui a écrits. Des factures, surtout." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "1 NULL\n2 NULL\n3 NULL", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    camp = models.CharField(max_length=10)", "class Message(models.Model):", "    annee = models.IntegerField()", "    texte = models.TextField()", "    auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"envoyes\")", "    destinataire = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"recus\")", "# console", "from paix.models import Delegue, Message", "un, reine, suie = [Delegue.objects.create(nom=n, camp=c) for n, c in [(\"Madame Un\", \"fond\"), (\"Cinabre\", \"ciel\"), (\"Suie\", \"ciel\")]]", "for a, t, x, y in [(1, \"NULL\", un, reine), (1, \"Du charbon ?\", un, suie), (2, \"NULL\", un, reine), (2, \"Une facture.\", suie, reine), (3, \"NULL\", un, reine)]: Message.objects.create(annee=a, texte=t, auteur=x, destinataire=y)", "@"] },
      indices: [
        "Deux conditions, chacune à travers un lien.",
        "Traverser, c'est écrire le nom du lien, un double tiret bas, puis le champ au bout.",
        "<code>auteur__…</code> pour le camp, <code>destinataire__…</code> pour le nom."
      ],
      reussite: "Un. Deux. Trois… Tu déplies, tu déplies. Cent messages. Un par an, toujours le même jour, le trois mars. Toujours la même écriture, grise et droite. Et toujours le même mot."
    }
  ],
  fin: "<code>NULL</code>. Cent fois. Adressé à la reine Cinabre. Dans la marge, chaque année, d'une encre rouge qui tremble un peu plus : « <em>Traduction : Rien.</em> » Monsieur Deux reprend le premier papier. Il fronce les sourcils. « CE N'EST PAS… », commence-t-il. La porte s'ouvre.",
  acquis: "Tu sais relier deux modèles, choisir ce qu'une suppression emporte, et chercher à travers un lien.",
  suite: "C'est Truchement, en chemise de nuit. Il regarde le coffre, le ruban, ta main. Il ne se fâche pas. « C'étaient des réponses, dit-il. Vous n'avez pas lu la question. » Et il va s'asseoir dans le noir. Du côté bleu."
};
