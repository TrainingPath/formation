/* Leçon 21 — « La Langue fourchue », épisode 21, le dernier : tout le cours, pour traduire un seul mot.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Langue fourchue",
  titre: "Cent",
  decor: "table-soeurs",
  decorFin: "table-trouvee",
  avant: "Le traité est gravé, le mur est presque tombé. Il manque deux signatures : celle de la reine Cinabre, et celle de Madame Un, qui brûle le papier. Truchement n'a plus de voix. L'interprète, maintenant, c'est toi.",
  debut: "Elles sont debout, de part et d'autre de la ligne, entre le soleil et le noir. Quatre mètres d'écailles rouges. Un mètre de laine grise. Il faut le dire, et bien le dire. Alors tu ne diras rien de toi-même. Tu montreras les registres, l'un après l'autre.",
  but: "Traduis, enfin, le mot de quatre lettres.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "D'abord, les sceaux. Une flamme ne laisse jamais la même marque, sauf dans une même famille. Tu cherches qui, à cette table, souffle « trois pointes ». Il y a aussi Suie, qui souffle un rond, et Tison, qui souffle un pâté.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# sceaux 1 à 4 : Suie, Cinabre, Tison, Madame Un", "# marques : « un rond », « trois pointes », « un pâté », « Trois Pointes »", "memes = Sceau.objects.select_related(\"delegue\").filter(marque__iexact=\"trois pointes\")", "for s in memes.order_by(\"id\"):", "    print(s.delegue.nom)"],
      reponses: ["Cinabre\nMadame Un"],
      faux: [
        { t: "Cinabre", non: "Regarde le <em>i</em> de <code>iexact</code> : il se moque des majuscules." },
        { t: "Suie\nCinabre\nTison\nMadame Un", non: "Le filtre ne garde que ceux qui soufflent trois pointes." },
        { t: "2\n4", non: "On affiche le nom du délégué, au bout du lien, pas le numéro du sceau." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Delegue(models.Model): nom = models.CharField(max_length=60)", "class Sceau(models.Model):", "    marque = models.CharField(max_length=60)", "    delegue = models.OneToOneField(Delegue, on_delete=models.CASCADE, related_name=\"sceau\")", "# console", "from paix.models import Delegue, Sceau", "for n, m in [(\"Suie\", \"un rond\"), (\"Cinabre\", \"trois pointes\"), (\"Tison\", \"un pâté\"), (\"Madame Un\", \"Trois Pointes\")]: Sceau.objects.create(delegue=Delegue.objects.create(nom=n), marque=m)", "@"] },
      indices: [
        "Deux sceaux portent la même marque, écrite un peu différemment.",
        "<code>iexact</code> : égal, sans regarder les majuscules.",
        "On les affiche dans l'ordre des numéros."
      ],
      reussite: "Deux feuilles, côte à côte, sur la pierre. Trois pointes. Trois pointes. La reine les superpose, à contre-jour. Elle ne tremble pas. C'est le papier qui tremble.",
      trouve: "Cinabre et Madame Un soufflent la même marque."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Ensuite, les dates. D'un côté, le registre de la porte : la seule personne qui n'est jamais ressortie. De l'autre, le registre du rang : la toute première arrivée. Deux peuples, deux livres, jamais ouverts ensemble.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["# porte (nom, jour, sortie) : (vermeille, 3 mars, NULL), (Violaine, 5 mai, 9)", "# rang (nom, jour, annee) : (Monsieur Deux, 9 juin, 12), (Madame Un, 3 mars, 1)", "entree = Passage.objects.get(sortie__isnull=True)", "premiere = Aligne.objects.order_by(\"annee\").first()", "print(entree.nom, entree.jour)", "print(premiere.nom, premiere.jour)"],
      reponses: ["vermeille 3 mars\nMadame Un 3 mars"],
      faux: [
        { t: "Violaine 5 mai\nMadame Un 3 mars", non: "Violaine est ressortie, l'an 9. On cherche la case vide." },
        { t: "vermeille 3 mars\nMonsieur Deux 9 juin", non: "Le tri part de la plus petite année : l'an 1." },
        { t: "vermeille NULL\nMadame Un 1", non: "On affiche le nom et le <code>jour</code>, pas l'année ni la sortie." }
      ],
      preuve: { lang: "django", dans: ["# paix/models.py", "from django.db import models", "class Passage(models.Model):", "    nom = models.CharField(max_length=60)", "    jour = models.CharField(max_length=20)", "    sortie = models.IntegerField(null=True)", "class Aligne(models.Model):", "    nom = models.CharField(max_length=60)", "    jour = models.CharField(max_length=20)", "    annee = models.IntegerField()", "# console", "from paix.models import Aligne, Passage", "for n, j, s in [(\"vermeille\", \"3 mars\", None), (\"Violaine\", \"5 mai\", 9)]: Passage.objects.create(nom=n, jour=j, sortie=s)", "for n, j, a in [(\"Monsieur Deux\", \"9 juin\", 12), (\"Madame Un\", \"3 mars\", 1)]: Aligne.objects.create(nom=n, jour=j, annee=a)", "@"] },
      indices: [
        "La première question cherche la case <code>sortie</code> vide.",
        "La seconde trie par année, et prend le premier.",
        "Deux lignes : à chaque fois, un nom et un jour."
      ],
      reussite: "Entrée le trois mars. Arrivée le trois mars. Personne n'avait jamais posé les deux livres sur la même table. Madame Un suit la ligne avec son doigt. Elle a pâli.",
      trouve: "Vermeille est entrée le jour où Madame Un est arrivée."
    },
    {
      type: "toucher",
      recit: "Il reste une case. Une seule. Tu la lui montres, à elle, la reine. <code>SORTIE : NULL</code>. Elle connaît ce mot. Elle le reçoit chaque année depuis cent ans. Derrière toi, Truchement ferme les yeux.",
      demande: "Traduis-le.",
      choix: [
        { t: "« Rien. »", non: "Non. Pas cette fois. Pas encore cent ans." },
        { t: "« Zéro. »", non: "Zéro serait une réponse. Eux n'en avaient pas, et ils l'ont dit, honnêtement." },
        { t: "« On ne sait pas encore. »", oui: true }
      ],
      indices: [
        "Ce n'est pas une valeur. C'est l'absence d'une valeur.",
        "Monsieur Deux te l'a dit, à voix basse, devant le registre de la porte.",
        "La case est vide. Mais elle attend."
      ],
      reussite: "« On ne sait pas encore », dis-tu. La reine ne bouge pas. « <em>Encore</em> », répète-t-elle. Et tu vois cent ans de lettres changer de sens, l'une après l'autre, derrière ses yeux.",
      trouve: "<code>NULL</code> : on ne sait pas encore. La case attend sa valeur."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Monsieur Deux ouvre le grand registre, à la première page, et te tend sa propre plume. Une case attend depuis cent ans. Nous sommes l'an 100. Et Madame Un, toute seule, vient de faire un pas vers le soleil.",
      demande: "En trois lignes : prends dans <code>p</code> le <code>Passage</code> de <code>nom</code> <code>\"vermeille\"</code>, mets sa <code>sortie</code> à 100, et enregistre.",
      reponses: ["p = Passage.objects.get(nom=\"vermeille\")\np.sortie = 100\np.save()", "p = Passage.objects.get(nom=\"vermeille\")\np.sortie = 100\np.save(update_fields=[\"sortie\"])"],
      faux: [
        { t: "p = Passage.objects.get(nom=\"vermeille\")\np.sortie = 100", non: "L'encre est sur la plume, pas sur la page. Il manque le dernier geste." },
        { t: "p = Passage.objects.filter(nom=\"vermeille\")\np.sortie = 100\np.save()", non: "Tu tiens une liste, pas une personne. Va la chercher, <em>elle</em>." },
        { t: "p = Passage.objects.create(nom=\"vermeille\")\np.sortie = 100\np.save()", non: "Une seconde Vermeille ? Il n'y en a qu'une. Elle est déjà dans le livre." },
        { t: "Passage.objects.update(sortie=100)", non: "Tout le registre, réécrit d'un coup, même l'éléphant. Doucement. Une seule ligne." }
      ],
      preuve: { lang: "django", affiche: true, sortie: "l'éléphant : entrée an 3, sortie an 3\nvermeille : entrée an 1, sortie an 100\ncases vides : 0", dans: ["# paix/models.py", "from django.db import models", "class Passage(models.Model):", "    nom = models.CharField(max_length=60)", "    entree = models.IntegerField()", "    sortie = models.IntegerField(null=True)", "# console", "from paix.models import Passage", "for n, e, s in [(\"l'éléphant\", 3, 3), (\"vermeille\", 1, None)]: Passage.objects.create(nom=n, entree=e, sortie=s)", "@", "for x in Passage.objects.order_by(\"id\"): print(f\"{x.nom} : entrée an {x.entree}, sortie an {x.sortie}\")", "print(\"cases vides :\", Passage.objects.filter(sortie__isnull=True).count())"] },
      indices: [
        "Lire, changer, enregistrer. Trois lignes, trois gestes.",
        "Pour la prendre, elle seule : <code>get</code>, avec son nom.",
        "Changer, c'est une simple affectation. Et sans le dernier verbe, rien n'est gravé."
      ],
      reussite: "Les dernières briques tombent toutes seules. Elle passe la ligne. Le soleil la touche. La laine grise glisse de ses épaules, et dessous, froissées, poussiéreuses, il y a deux ailes. Rouges."
    }
  ],
  fin: "« Tu avais dit de ne pas bouger, dit Vermeille. Que tu comptais jusqu'à cent. » La reine ouvre la bouche. Personne ne traduit. « …quatre-vingt-dix-neuf », dit-elle. Sa voix se casse. « Cent. » Elle avance une patte, énorme, et la pose tout doucement sur la tête de sa petite sœur. « Trouvée. »",
  acquis: "Tu sais tout ce qu'un ORM traduit, comment le vérifier, et ce que veut dire une case vide.",
  suite: "« Tu as triché, dit Vermeille. Tu as compté beaucoup trop lentement. » On les entend se disputer jusqu'au soir. Sur son coussin, à la limite du soleil et du noir, Truchement dort, dans ses belles pantoufles. Personne n'a besoin de lui. Sur l'ardoise, Tison a écrit : « 0 phrase. »"
};
