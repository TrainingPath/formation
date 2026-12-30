/* Leçon 20 — « La Langue fourchue », épisode 20 : la synthèse : relations, comptes, F, atomic.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Une brique par signature",
  decor: "table-muree",
  decorFin: "table-breche",
  avant: "Madame Un a lu une lettre de la reine, dans la langue des dragons, sans interprète. Maître Grabuge a aussitôt posé la dernière brique. On n'entend plus rien de l'autre côté.",
  debut: "« Il y a une règle, dit Suie. Aucun mur ne tient devant un traité signé des deux côtés. Chaque signature fait tomber une brique. » Le registre, lui, traverse le mur : il est gravé dans la table. Alors, toute la nuit, on grave. Et l'on espère qu'en face, ils font pareil.",
  but: "Grave un traité que personne ne puisse abîmer.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un délégué signe plusieurs clauses, une clause est signée par plusieurs délégués. Et pour chaque signature, il faut noter l'heure. Et surtout : une signature ne doit jamais disparaître parce que quelqu'un efface la clause.",
      demande: "Quel lien, de la signature vers la clause ?",
      montre: ["class Signature(models.Model):", "    delegue = models.ForeignKey(Delegue, on_delete=models.PROTECT, related_name=\"signatures\")", "    @"],
      choix: [
        { t: "clause = models.ForeignKey(Clause, on_delete=models.CASCADE, related_name=\"signatures\")", non: "On efface la clause, et toutes ses signatures s'en vont avec. Maître Grabuge prend des notes." },
        { t: "clause = models.ForeignKey(Clause, on_delete=models.PROTECT, related_name=\"signatures\")", oui: true },
        { t: "clause = models.OneToOneField(Clause, on_delete=models.PROTECT, related_name=\"signatures\")", non: "Une seule signature par clause ? Suie signe, et tous les autres rangent leur plume." }
      ],
      preuve: { lang: "django", sortie: "signatures : 2\neffacer la clause : refusé", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Clause(models.Model): titre = models.CharField(max_length=80)", "@", "# console", "from django.db.models import ProtectedError", "from paix.models import Clause, Delegue, Signature", "c = Clause.objects.create(titre=\"La lumière est à tous.\")", "for n in (\"Suie\", \"Monsieur Deux\"): Signature.objects.create(delegue=Delegue.objects.create(nom=n), clause=c)", "print(\"signatures :\", c.signatures.count())", "try: c.delete(); print(\"effacer la clause : fait\")", "except ProtectedError: print(\"effacer la clause : refusé\")"] },
      indices: [
        "Une clause a <em>plusieurs</em> signatures.",
        "Que doit-il se passer si l'on essaie d'effacer la clause ?",
        "Refuser : c'est le nœud qui protège."
      ],
      reussite: "Suie signe la première clause : « La lumière est à tous. » Une brique tombe. <em>Une.</em> Derrière, à la même seconde, on entend une deuxième brique tomber. Ils signent, eux aussi.",
      trouve: "La relation se choisit d'après ce qui est vrai ; <code>on_delete</code>, d'après ce qu'on refuse de perdre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "On suit l'avancée au tableau, sans fatiguer personne. Il y a trois clauses. La lumière a deux signatures, le charbon une. Les murs, aucune : personne ne veut signer celle-là.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["clauses = Clause.objects.annotate(nb=Count(\"signatures\"))", "for c in clauses.filter(nb__gte=1).order_by(\"-nb\"):", "    print(c.titre, c.nb)", "print(clauses.filter(nb=0).count(), \"sans personne\")"],
      reponses: ["la lumière 2\nle charbon 1\n1 sans personne"],
      faux: [
        { t: "la lumière 2\nle charbon 1\nles murs 0\n1 sans personne", non: "La boucle ne garde que celles qui ont au moins une signature." },
        { t: "le charbon 1\nla lumière 2\n1 sans personne", non: "Le signe moins : la plus signée en haut." },
        { t: "la lumière 2\nle charbon 1\n0 sans personne", non: "Les murs sont toujours là, avec un compte à zéro. <code>annotate</code> n'oublie personne." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Clause(models.Model): titre = models.CharField(max_length=80)", "class Signature(models.Model): clause = models.ForeignKey(Clause, on_delete=models.PROTECT, related_name=\"signatures\")", "# console", "from django.db.models import Count", "from paix.models import Clause, Signature", "l, c, m = [Clause.objects.create(titre=t) for t in (\"la lumière\", \"le charbon\", \"les murs\")]", "for x in (l, l, c): Signature.objects.create(clause=x)", "@"] },
      indices: [
        "Chaque clause porte son compte de signatures.",
        "La boucle garde celles qui en ont au moins une, de la plus signée à la moins signée.",
        "La dernière ligne compte celles qui n'en ont aucune."
      ],
      reussite: "« Personne pour les murs, constate Suie. Nous pourrions… la rayer ? » On la raie. C'est la première décision que les deux camps prennent ensemble sans se voir, et sans se parler.",
      trouve: "<code>annotate</code>, puis <code>filter</code>, puis <code>order_by</code> : un tableau de bord en une seule requête."
    },
    {
      type: "toucher", code: true,
      recit: "Les briques tombent, mais le compteur du registre se trompe. Deux personnes signent en même temps, une de chaque côté du mur, et l'une des deux n'est pas comptée. Tu connais ce tour-là.",
      demande: "Touche la ligne fautive.",
      montre: ["def signer(delegue):", "    traite = Traite.objects.get(id=1)", "    Signature.objects.create(traite=traite, delegue=delegue)", "    Traite.objects.filter(id=1).update(briques=traite.briques - 1)"],
      choix: [
        { t: "traite = Traite.objects.get(id=1)", non: "Il faut bien aller chercher le traité. C'est ce qu'on fait ensuite de ce qu'on a lu qui compte." },
        { t: "Signature.objects.create(traite=traite, delegue=delegue)", non: "Chaque signature est bien gravée. C'est le compteur qui se trompe." },
        { t: "Traite.objects.filter(id=1).update(briques=traite.briques - 1)", oui: true }
      ],
      preuve: { lang: "django", corrige: "Traite.objects.filter(id=1).update(briques=F(\"briques\") - 1)", sortie: "briques : 98, signatures : 2", dans: ["# paix/models.py", "from django.db import models", "class Traite(models.Model): briques = models.IntegerField()", "class Signature(models.Model):", "    traite = models.ForeignKey(Traite, on_delete=models.PROTECT)", "    delegue = models.CharField(max_length=60)", "# console", "from django.db.models import F", "from paix.models import Signature, Traite", "Traite.objects.create(briques=100)", "@", "vrai = Signature.objects.create", "def en_meme_temps(**k):", "    Signature.objects.create = vrai; signer(\"Monsieur Deux\"); return vrai(**k)          # l'autre signe pendant ce temps", "Signature.objects.create = en_meme_temps", "signer(\"Suie\")", "print(f\"briques : {Traite.objects.get().briques}, signatures : {Signature.objects.count()}\")"] },
      indices: [
        "Où fait-on la soustraction : dans la base, ou dans Python ?",
        "<code>traite.briques</code> a été lu avant que l'autre ne signe.",
        "Il manque le petit mot d'une lettre qui dit « la valeur, là-bas, maintenant »."
      ],
      reussite: "Avec <code>F</code>, plus une ne se perd. Quatre-vingt-dix. Soixante. Trente. Au milieu du mur, on tape. « Laissez-moi sortir ! » C'est Maître Grabuge. Il a si bien travaillé qu'il s'est muré <em>dedans</em>.",
      trouve: "Un compteur se met à jour dans la base, avec <code>F</code>. Une copie lue avant est déjà périmée."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à protéger le tout. Une brique <em>et</em> une signature : si l'une échoue, l'autre n'a jamais eu lieu. Tu graves la dernière version, celle qui servira demain, et dans cent ans.",
      demande: "Dans un bloc tout ou rien : enlève 1 aux <code>briques</code> du <code>Traite</code> 1, dans la base, puis crée la <code>Signature</code> (<code>delegue</code>, <code>traite_id</code> 1).",
      montre: ["def signer(delegue):", "    @"],
      reponses: ["with transaction.atomic():\n    Traite.objects.filter(id=1).update(briques=F(\"briques\") - 1)\n    Signature.objects.create(delegue=delegue, traite_id=1)", "with transaction.atomic():\n    Traite.objects.filter(id=1).update(briques=F(\"briques\") - 1)\n    Signature.objects.create(traite_id=1, delegue=delegue)"],
      faux: [
        { t: "Traite.objects.filter(id=1).update(briques=F(\"briques\") - 1)\nSignature.objects.create(delegue=delegue, traite_id=1)", non: "Deux gestes, et rien pour les tenir ensemble : la brique tombe, même quand la signature échoue." },
        { t: "with transaction.atomic():\n    Traite.objects.update(briques=F(\"briques\") - 1)\n    Signature.objects.create(delegue=delegue, traite_id=1)", non: "Tous les traités perdent une brique, même ceux des voisins. Choisis le premier." },
        { t: "with transaction.atomic():\n    Traite.objects.filter(id=1).update(briques=-1)\n    Signature.objects.create(delegue=delegue, traite_id=1)", non: "Moins une brique ? Le mur n'a jamais eu cette valeur-là. Pars de celle de la colonne." },
        { t: "with transaction.atomic():\n    Traite.objects.filter(id=1).update(briques=F(\"briques\") - 1)\n    Signature(delegue=delegue, traite_id=1)", non: "Signé en l'air : la signature n'a pas été enregistrée. Une brique tombe pour rien." }
      ],
      preuve: { lang: "django", sortie: "Suie signe : 9 briques, 1 signature\npersonne ne signe : 9 briques, 1 signature\nle voisin garde ses 5 briques", dans: ["# paix/models.py", "from django.db import models", "class Traite(models.Model): briques = models.IntegerField()", "class Signature(models.Model):", "    traite = models.ForeignKey(Traite, on_delete=models.PROTECT)", "    delegue = models.CharField(max_length=60)", "# console", "from django.db import IntegrityError, transaction", "from django.db.models import F", "from paix.models import Signature, Traite", "Traite.objects.create(briques=10); Traite.objects.create(briques=5)", "@", "for nom, qui in [(\"Suie\", \"Suie\"), (\"personne ne\", None)]:", "    try: signer(qui)", "    except IntegrityError: pass", "    print(f\"{nom} signe : {Traite.objects.get(id=1).briques} briques, {Signature.objects.count()} signature\")", "print(f\"le voisin garde ses {Traite.objects.get(id=2).briques} briques\")"] },
      indices: [
        "Une ligne ouvre le bloc, deux lignes décalées.",
        "D'abord la brique : <code>filter</code> sur le traité 1, puis <code>update</code>, avec <code>F</code>.",
        "Ensuite <code>Signature.objects.create(…)</code>, avec ses deux valeurs."
      ],
      reussite: "On signe, on signe. Les cuisiniers, les mineurs, le chat, d'une patte. À l'aube, il ne reste que deux briques. Par le trou, on voit une petite main grise qui tient un dragon de bois."
    }
  ],
  fin: "On a sorti Maître Grabuge, blanc comme un plâtre. On l'a assis sur une chaise, face à ses factures. Il manque deux signatures. La reine prend la plume, et attend. Madame Un regarde la sienne. « Je ne sais pas signer, dit-elle. Quand j'appuie, ça brûle. »",
  acquis: "Tu sais assembler toute une couche de données : liens, comptes, compteurs sûrs, écritures groupées.",
  suite: "Elle l'a dit dans notre langue. Tison ouvre la bouche. Monsieur Deux ouvre la bouche. Suie, la bouche ouverte, regarde Truchement, qui n'a plus de voix. Il te regarde, lui. Il te tend sa cravate. Une toute petite cravate, taille douze ans."
};
