/* Leçon 9 — « La Langue fourchue », épisode 9 : le sens inverse, related_name, distinct.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "La question du trois mars",
  decor: "table-messages",
  decorFin: "table-soleil",
  avant: "Dans le coffre, il y a cent messages de Madame Un pour la reine. Un par an, le trois mars. Un seul mot : <code>NULL</code>. Ce sont des réponses. Personne n'a encore lu la question.",
  debut: "Un fil a deux bouts. Du message, on remonte à son auteur : tu sais faire. Mais il faut partir de la reine, et redescendre vers tout ce qu'elle a écrit. « On n'a jamais tiré dans ce sens-là », dit Truchement, dans le noir. « Moi si. Je n'aurais pas dû. »",
  but: "Lis la question que la reine pose depuis cent ans.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Deux fils relient un message aux délégués : celui qui l'envoie, celui qui le reçoit. Au retour, il faut deux noms différents, sinon on ne sait plus lequel on tire. Django refuse même de commencer.",
      demande: "Quelle ligne termine la fiche ?",
      montre: ["class Message(models.Model):", "    texte = models.TextField()", "    auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"envoyes\")", "    @"],
      choix: [
        { t: "destinataire = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"envoyes\")", non: "Deux fils, le même nom. Tu tires, et tout vient ensemble. Django préfère s'arrêter." },
        { t: "destinataire = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"recus\")", oui: true },
        { t: "destinataire = models.CharField(max_length=60, related_name=\"recus\")", non: "Un simple texte n'est attaché à personne : il n'y a pas de retour possible." }
      ],
      preuve: { lang: "django", sortie: "Cinabre : 1 envoyé, 2 reçus", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "@", "# console", "from paix.models import Delegue, Message", "un, reine = [Delegue.objects.create(nom=n) for n in (\"Madame Un\", \"Cinabre\")]", "for a, b in [(un, reine), (reine, un), (un, reine)]: Message.objects.create(texte=\"…\", auteur=a, destinataire=b)", "print(f\"{reine.nom} : {reine.envoyes.count()} envoyé, {reine.recus.count()} reçus\")"] },
      indices: [
        "<code>related_name</code> nomme le chemin du retour.",
        "Celui de l'auteur est déjà pris.",
        "Du point de vue de la reine, un message qui lui est destiné est un message…"
      ],
      reussite: "« <code>cinabre.envoyes</code>, <code>cinabre.recus</code>. » Tu lis la phrase à voix haute, et elle sonne juste. Monsieur Deux vérifie les nœuds, un par un, avec son ongle.",
      trouve: "<code>related_name</code> nomme le retour. Deux liens vers le même modèle : deux noms différents, obligatoirement."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Avant de tirer sur le grand paquet, tu essaies sur un petit. Tison a écrit deux fois à la cuisine, pour des crêpes. La cuisine lui a répondu une fois. Non.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["Message.objects.create(auteur=tison, destinataire=cuisine, texte=\"Des crêpes ?\")", "cuisine.envoyes.create(destinataire=tison, texte=\"Non.\")", "tison.envoyes.create(destinataire=cuisine, texte=\"Et maintenant ?\")", "print(tison.envoyes.count(), tison.recus.count())", "for m in tison.recus.all():", "    print(m.auteur.nom, \":\", m.texte)"],
      reponses: ["2 1\nla cuisine : Non."],
      faux: [
        { t: "1 1\nla cuisine : Non.", non: "<code>tison.envoyes.create(…)</code> compte aussi : l'auteur est rempli tout seul, c'est Tison." },
        { t: "2 1\nTison : Non.", non: "Il l'a <em>reçu</em>. L'auteur, c'est l'autre bout du fil." },
        { t: "3 0", non: "La cuisine a bien répondu. Brièvement." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Message(models.Model):", "    texte = models.TextField()", "    auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"envoyes\")", "    destinataire = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"recus\")", "# console", "from paix.models import Delegue, Message", "tison, cuisine = [Delegue.objects.create(nom=n) for n in (\"Tison\", \"la cuisine\")]", "@"] },
      indices: [
        "Créer à partir de <code>x.envoyes</code>, c'est créer un message dont <code>x</code> est l'auteur.",
        "Tison en a envoyé un de la première façon, un de la seconde.",
        "Il n'en a reçu qu'un, et il vient de la cuisine."
      ],
      reussite: "Deux envoyés, un reçu. « La question reste ouverte », dit Tison. Au moins, lui, il connaît la réponse. Il l'a écrite quelque part, avec la date, pour plus tard.",
      trouve: "Le retour est un vrai interprète : <code>x.envoyes.all()</code>, <code>.filter(…)</code>, <code>.count()</code>, <code>.create(…)</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une chose te gêne. Qui d'autre a posé des questions, en cent ans ? Tu cherches les délégués dont un message envoyé contient un point d'interrogation. « Cinabre, Cinabre, Cinabre… » Cent fois. Et une fois Tison.",
      demande: "Complète la phrase, pour que chacun ne sorte qu'une fois.",
      montre: ["curieux = Delegue.objects.filter(envoyes__texte__contains=\"?\")@", "print(\", \".join(d.nom for d in curieux))"],
      reponses: [".distinct()"],
      faux: [
        { t: ".unique()", non: "L'idée est bonne. Mais c'est le nom d'une option de champ, pas d'un filtre." },
        { t: ".first()", non: "Un seul nom, et tu perds Tison en route." },
        { t: ".count()", non: "Tu sais maintenant <em>combien</em>. Cent un. Tu voulais savoir qui." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Cinabre, Tison", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model):", "    nom = models.CharField(max_length=60)", "    class Meta: ordering = [\"nom\"]", "class Message(models.Model):", "    texte = models.TextField()", "    auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"envoyes\")", "# console", "from paix.models import Delegue, Message", "reine, tison = [Delegue.objects.create(nom=n) for n in (\"Cinabre\", \"Tison\")]", "for a, t in [(reine, \"… ?\"), (reine, \"… ?\"), (tison, \"Des crêpes ?\"), (reine, \"… ?\")]: Message.objects.create(texte=t, auteur=a)", "@"] },
      indices: [
        "En traversant vers plusieurs messages, chaque message ramène son auteur une fois.",
        "En SQL, le même mot se place juste après <code>SELECT</code>.",
        "C'est un adjectif, en français aussi : séparé, différent."
      ],
      reussite: "Cinabre. Tison. Deux personnes, en cent ans, ont osé poser une question. Tous les autres ont écrit des phrases qui finissaient par un point.",
      trouve: "Filtrer à travers un « plusieurs » donne des doublons. <code>.distinct()</code> les retire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il est tard. La veilleuse grésille. Monsieur Deux a posé sa plume, ce qui n'arrive jamais. Tu prends le fil de la reine, par le bon bout, et tu tires.",
      demande: "En deux lignes : pour chaque <code>m</code> parmi les messages envoyés par <code>cinabre</code> dont le <code>destinataire</code> a pour <code>nom</code> <code>\"Madame Un\"</code>, affiche son <code>texte</code>.",
      reponses: ["for m in cinabre.envoyes.filter(destinataire__nom=\"Madame Un\"):\n    print(m.texte)"],
      faux: [
        { t: "for m in cinabre.recus.filter(auteur__nom=\"Madame Un\"):\n    print(m.texte)", non: "Ça, ce sont les réponses. Tu les as déjà lues : un seul mot. Prends l'autre fil." },
        { t: "for m in cinabre.envoyes.all():\n    print(m.texte)", non: "Tout son courrier défile : les cuisines, les impôts, une réclamation. Ne garde qu'une adresse." },
        { t: "for m in cinabre.message_set.filter(destinataire__nom=\"Madame Un\"):\n    print(m.texte)", non: "Depuis que le fil a un vrai nom, l'ancien n'existe plus." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "Où est ma sœur ?\nOù est ma sœur ?\nOù est ma sœur ?", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Message(models.Model):", "    texte = models.TextField()", "    auteur = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"envoyes\")", "    destinataire = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"recus\")", "# console", "from paix.models import Delegue, Message", "cinabre, un, cuisine = [Delegue.objects.create(nom=n) for n in (\"Cinabre\", \"Madame Un\", \"la cuisine\")]", "for a, b, t in [(cinabre, un, \"Où est ma sœur ?\"), (un, cinabre, \"NULL\"), (cinabre, cuisine, \"Moins de sel.\"), (cinabre, un, \"Où est ma sœur ?\"), (cinabre, un, \"Où est ma sœur ?\")]: Message.objects.create(auteur=a, destinataire=b, texte=t)", "@"] },
      indices: [
        "Une boucle, puis un affichage décalé.",
        "On part de <code>cinabre</code>, et du fil qui porte ce qu'elle a écrit.",
        "Sur ce fil, <code>filter</code>, en traversant <code>destinataire</code> jusqu'à son nom."
      ],
      reussite: "Cent lignes montent sur le mur, l'une après l'autre. La même. Une écriture d'enfant, d'abord, avec des taches. Puis de plus en plus ferme. Puis de plus en plus lasse."
    }
  ],
  fin: "« <em>Où est ma sœur ?</em> » Cent ans. Et cent fois : <code>NULL</code>. Et cent fois, dans la marge, à l'encre rouge : « Rien. » Tu te retournes vers le noir. « C'est ce que vous lui avez traduit ? Qu'elle n'était <em>rien</em> ? » Truchement ne répond pas.",
  acquis: "Tu sais tirer un lien dans les deux sens, lui donner un nom, et retirer les doublons.",
  suite: "Au matin, la reine est assise au soleil, seule. Le dragon de bois est devant elle. « Elle avait six ans, dit-elle sans te regarder. J'en avais huit. C'est moi qui comptais. » Puis la porte claque : Maître Grabuge, et une pleine charrette de briques."
};
