/* Leçon 21 — « Frapper avant d'entrer », épisode 21, le dernier : les nuits sans demande, tous les contrôles et un humain, PROTECT, répondre aux demandes en attente.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Frapper avant d'entrer",
  titre: "Un mot de plus",
  decor: "toc-murs",
  decorFin: "toc-entrez",
  avant: "C'est la porte qui frappe. Et plus aucune porte, dans toute la ville, ne s'ouvre.",
  debut: "Plus une porte, plus une fenêtre, dans tout Vent-Coulis : une fenêtre, c'est une porte qui n'a pas osé. Chacun est enfermé chez soi. Dans la boutique, vous êtes dix-neuf, autour de la soupe. Elle, elle est dehors, toute seule, sous la pluie. On est le 31. Et les encombrants passent ce soir.",
  but: "Tout ce que tu sais faire. Et un mot de plus.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Pourquoi à 22 h 14 ? » demande Tison. Mme Chambranle rougit. « C'est l'heure où je la poussais, le soir. Je lui disais bonne nuit. » Tu relis les demandes. Dix-sept, en vingt nuits. Il en manque.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# les nuits où l'on a frappé, du 11 au 30 octobre", "nuits = [11, 12, 13, 14, 15, 16, 17, 18,", "         22, 23, 24, 25, 26, 27, 28, 29, 30]", "", "print([n for n in range(11, 31) if n not in nuits])"],
      reponses: ["[19, 20, 21]"],
      faux: [
        { t: "[19, 20, 21, 31]", non: "<code>range(11, 31)</code> s'arrête juste avant 31. Cette nuit-là n'est pas encore venue." },
        { t: "19, 20, 21", non: "Les bonnes nuits. Mais c'est une liste : elle garde ses crochets." },
        { t: "[]", non: "Suis la liste du doigt. Après 18, on saute." }
      ],
      preuve: { lang: "python" },
      indices: [
        "On garde les nuits qui ne sont <em>pas</em> dans la liste.",
        "Va de 11 à 30, un par un.",
        "Entre la première ligne et la seconde, il y a un trou."
      ],
      reussite: "Celles de la cave. « Elle était <em>dedans</em>, dit Tison. Alors, elle ne frappait pas. » Et Loquet, qui apprend à lire : « C'est écrit sur elle. <em>Frapper avant d'entrer.</em> »",
      trouve: "Elle frappe quand elle est dehors. Elle veut rentrer. C'est tout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tout le monde se tourne vers le Portier. « Vert », dit-il. Depuis le premier soir, il ne parlait pas de la couleur. Ses contrôles sont bons. Il attend. Sa règle tient en une ligne, et vous ne l'aviez jamais lue.",
      demande: "Écris entre(controles, oui) : True si tous les contrôles de la liste sont bons, et si oui est vrai. False sinon.",
      montre: ["controles = [True, True, True]   # essais, qualité, sécurité", "", "@"],
      reponses: ["def entre(controles, oui):\n    return all(controles) and oui"],
      faux: [
        { t: "def entre(controles, oui):\n    return all(controles)", non: "Tout est vert, donc elle entre ? Alors elle serait là depuis vingt jours. Il manque quelqu'un." },
        { t: "def entre(controles, oui):\n    return all(controles) or oui", non: "L'un <em>ou</em> l'autre : un seul oui, et la mouette passe, sans contrôle." },
        { t: "def entre(controles, oui):\n    return oui", non: "Il suffirait d'être gentil. Le Portier a aussi son mot à dire." }
      ],
      preuve: { lang: "python", dans: ["@", "def le_portier(quoi, controles, oui):", "    r = entre(controles, oui)", "    print(quoi, \": elle entre\" if r is True else \": en attente\" if r is False else \": ?\")", "le_portier(\"tout est vert, et personne ne dit rien\", [True, True, True], False)", "le_portier(\"on dit oui, et il y a un ver\", [True, True, False], True)", "le_portier(\"tout est vert, et l'on dit oui\", [True, True, True], True)"], sortie: "tout est vert, et personne ne dit rien : en attente\non dit oui, et il y a un ver : en attente\ntout est vert, et l'on dit oui : elle entre" },
      indices: [
        "Tu as déjà écrit la moitié de cette règle, le premier jour.",
        "« Tous » s'écrit en trois lettres. Et il faut encore autre chose.",
        "Les deux ensemble : <code>and</code>."
      ],
      reussite: "Tout est vert, et personne ne dit rien. Voilà ce qu'il répétait, chaque soir. « Elle avait le droit, dit Mme Chambranle. Depuis le début. Et moi, je criais qu'on la ferme. »",
      trouve: "Tout est vert : elle peut. Quelqu'un dit oui : elle entre."
    },
    {
      type: "toucher", code: true,
      recit: "Dehors, des pas très lourds. « Une vieille porte verte. Quelqu'un y tient ? Une fois. » Vous criez. Les murs sont épais. « Deux fois. » Il consulte la base, c'est le règlement. Trois cents portes y ont pour modèle la même.",
      demande: "Quel réglage lui interdit de la prendre ?",
      montre: ["modele = models.ForeignKey(\"self\", null=True,", "                           on_delete=@)"],
      choix: [
        { t: "models.SET_NULL", non: "Il la mange. Les autres restent, et ne savent plus d'où elles viennent. C'est exactement ce qui leur arrive." },
        { t: "models.PROTECT", oui: true },
        { t: "models.CASCADE", non: "Il la mange. Et les trois cents autres avec, puisqu'elles sont parties d'elle." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Porte(models.Model):", "    nom = models.CharField(max_length=200)", "    @", "# console", "from django.db.models import ProtectedError", "from portes.models import Porte", "verte = Porte.objects.create(nom=\"Verte\")", "for n in range(1, 301): Porte.objects.create(nom=str(n), modele=verte)", "try: verte.delete(); print(\"mangée. Il reste\", Porte.objects.count(), \"portes, dont\", Porte.objects.filter(modele=None).count(), \"perdues\")", "except ProtectedError as e: print(\"refusé :\", len(e.protected_objects), \"portes y tiennent\")"], sortie: "refusé : 300 portes y tiennent" },
      indices: [
        "Trois façons de répondre à « peut-on la jeter ? ».",
        "L'une emporte tout, l'autre fait oublier, la dernière dit non.",
        "Tu l'as choisie au quatrième jour, pour les lieux et les portes."
      ],
      reussite: "« Trois cents, dit Ramasse-Miettes. Ah. On y tient. » Le sol tremble : il s'est assis. « Je peux attendre un peu. Pas longtemps. » Et tout contre le mur, plus bas que la pluie : toc, toc, toc.",
      trouve: "<code>PROTECT</code> : on ne jette pas ce à quoi quelqu'un tient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il suffit de lui… dire d'entrer ! » crie Tison. Paillasson remue la queue : c'était évident. Dix-sept demandes attendent. Une seule personne a le droit d'y répondre. Elle est debout devant le mur, et elle te fait signe.",
      demande: "Dans toutes les Demande dont le statut est \"en attente\", et celles-là seulement, écris le statut \"oui\".",
      reponses: ["Demande.objects.filter(statut=\"en attente\").update(statut=\"oui\")"],
      faux: [
        { t: "Demande.objects.update(statut=\"oui\")", non: "Toutes ? Il y en a une autre, refusée le 18. La mouette rentre, elle aussi, et elle a faim." },
        { t: "Demande.objects.filter(statut=\"en attente\").statut = \"oui\"", non: "Tu l'écris sur ta main. La base n'en sait rien : il lui faut un verbe." },
        { t: "Demande.objects.get(statut=\"en attente\").update(statut=\"oui\")", non: "<code>get</code> en veut une, et une seule. Elle a demandé dix-sept fois." },
        { t: "Demande.objects.filter(statut=\"en attente\").create(statut=\"oui\")", non: "Tu en ajoutes une de plus. Les dix-sept attendent toujours." }
      ],
      preuve: { lang: "django", dans: ["# portes/models.py", "from django.db import models", "class Demande(models.Model):", "    qui = models.CharField(max_length=50)", "    statut = models.CharField(max_length=20, default=\"en attente\")", "# console", "from portes.models import Demande", "Demande.objects.bulk_create([Demande(qui=\"Verte\") for _ in range(17)]); Demande.objects.create(qui=\"Mouette\", statut=\"refusée\")", "@", "print(\"Verte :\", Demande.objects.filter(qui=\"Verte\", statut=\"oui\").count(), \"oui | Mouette :\", Demande.objects.get(qui=\"Mouette\").statut)"], sortie: "Verte : 17 oui | Mouette : refusée" },
      indices: [
        "D'abord choisir lesquelles. Ensuite, changer ce qui est écrit.",
        "On filtre par statut. Puis un seul verbe les change toutes à la fois.",
        "<code>filter</code>, puis <code>update</code>."
      ],
      reussite: "Dix-sept oui. Rien ne bouge. « Il faut le <em>dire</em>, souffle Loquet. Comme quand on frappe. » Mme Chambranle lisse ses moulures. Elle ne l'avait jamais dit : c'était toujours ouvert. « Entrez. »"
    }
  ],
  fin: "Le mur s'ouvre. C'est elle, écaillée, ruisselante, à sa place. Et par elle, tous les lieux, l'un après l'autre : du sable, un quai, un homme qui siffle, sa valise à la main. Soixante et un. La dernière s'arrête sur le seuil. Elle lève son petit poing. Toc, toc, toc. « Entre, Clenche. »",
  acquis: "Tu sais mener un projet, de la première branche à la dernière porte. Et ce qu'une machine ne dira jamais à ta place.",
  suite: "Louer une porte, c'est promettre de rentrer. Ce soir, tout le monde est à table. Toi, tu es encore dehors, sous la pluie, pour mieux la voir. Tu lèves la main. Toc, toc, toc. Personne ne se lève. Et c'est elle, d'une voix toute rouillée, qui répond : « Entrez. »"
};
