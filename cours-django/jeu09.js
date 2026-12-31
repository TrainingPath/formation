/* Leçon 9 — « Un château avant ce soir », épisode 9 : créer, lire, modifier, supprimer avec l'ORM.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Un château avant ce soir",
  titre: "Ne bousculez pas Tantôt",
  decor: "bientot-tantot",
  decorFin: "bientot-lettres",
  avant: "La cave est creusée. Une seule malle est arrivée, au lieu de quarante. Et une très vieille tortue, Tantôt, tient le registre dans les tiroirs de sa carapace.",
  debut: "« Créer, lire, modifier, supprimer, récite-t-elle. Je ne sais faire que ces quatre choses. Je les fais bien. » Un œil se ferme, l'autre pas. « Mais je fais ce que vous dites. Pas ce que vous pensez. Une fois, on m'a dit \"tout\". J'ai fait tout. »",
  but: "Range la malle de Solfatare, sans rien perdre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il y a deux façons de lui confier une malle. La première, d'un seul geste. La seconde, en deux temps : on la prépare devant elle, puis on la lui donne. Beaucoup de gens s'arrêtent au milieu.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["Malle.objects.create(contenu=\"chapeaux\")", "malle = Malle(contenu=\"mystère\")", "print(Malle.objects.count())", "malle.save()", "print(Malle.objects.count())"],
      reponses: ["1\n2"],
      faux: [
        { t: "2\n2", non: "À la deuxième ligne, la malle est posée devant elle, et c'est tout. Tantôt ne range que ce qu'on lui donne." },
        { t: "0\n1", non: "La première est déjà rangée : <code>create</code> prépare et enregistre, d'un seul geste." },
        { t: "1\n1", non: "<code>save()</code>, c'est justement le moment où elle prend la malle." }
      ],
      preuve: { lang: "django", dans: ["# visite/models.py", "from django.db import models", "class Malle(models.Model): contenu = models.CharField(max_length=200)", "# console", "from visite.models import Malle", "@"] },
      indices: [
        "<code>create</code> fait tout d'un coup.",
        "<code>Malle(…)</code> ne fabrique qu'un objet, en mémoire.",
        "Entre les deux affichages, il y a un <code>save()</code>."
      ],
      reussite: "Un tiroir s'ouvre, un tiroir se ferme. Elle a une mémoire parfaite, et pas la moindre imagination. « C'est un compliment », dit-elle.",
      trouve: "<code>objects.create(…)</code> crée et enregistre. <code>Malle(…)</code> attend son <code>save()</code> : sans lui, rien n'est gardé."
    },
    {
      type: "toucher",
      recit: "« Pour les trente-neuf autres, dit M. Ménage, on peut toujours demander. La quarantième, par exemple. » Tantôt va jusqu'au bout de la cave, revient. Elle met longtemps. Il n'y a que deux malles.",
      demande: "Que répond-elle ?",
      montre: ["Malle.objects.get(id=40)"],
      choix: [
        { t: "Une liste vide", non: "Ce serait la réponse de <code>filter</code>, qui rapporte toujours une collection. <code>get</code> a promis <em>une</em> malle." },
        { t: "<code>None</code>, et elle retourne dormir", non: "Elle est plus fière que cela. On lui a demandé une malle précise, et elle n'existe pas." },
        { t: "Elle se fâche : <code>DoesNotExist</code>", oui: true }
      ],
      preuve: { lang: "django", sortie: "", exception: "DoesNotExist", dans: ["# visite/models.py", "from django.db import models", "class Malle(models.Model): contenu = models.CharField(max_length=200)", "# console", "from visite.models import Malle", "for c in [\"chapeaux\", \"mystère\"]: Malle.objects.create(contenu=c)", "@"] },
      indices: [
        "<code>get</code> veut un résultat, exactement un.",
        "Zéro, ce n'est pas un. Deux non plus.",
        "Elle lève une erreur, et son nom dit très bien ce qui se passe."
      ],
      reussite: "« <em>N'existe pas !</em> » Le mot roule d'un pilier à l'autre. M. Ménage note : pour une page, prendre plutôt <code>get_object_or_404</code>. Le visiteur aura un 404, et pas une tortue en colère.",
      trouve: "<code>get</code> rend un seul objet, ou lève une erreur. <code>filter</code> rend une collection, même vide."
    },
    {
      type: "toucher", code: true,
      recit: "Au mur, un papier d'Esbroufe : « Trop de malles vides. Supprimez-les. » Il a raison : il y en a deux, avec le contenu <code>\"\"</code>. Il y a aussi celle de Solfatare. Tantôt attend, la patte sur le grand levier.",
      demande: "Quel ordre jette les malles vides, et elles seules ?",
      montre: ["@", "print([m.contenu for m in Malle.objects.all()])"],
      choix: [
        { t: "Malle.objects.all().delete()", non: "« Tout », a-t-elle entendu. Tu rattrapes sa patte au vol." },
        { t: "Malle.objects.filter(contenu=\"\").delete()", oui: true },
        { t: "Malle.objects.get(contenu=\"\").delete()", non: "Elles sont deux ! <code>get</code> n'en supporte qu'une, et se fâche encore." }
      ],
      preuve: { lang: "django", sortie: "['chapeaux', 'mystère']", dans: ["# visite/models.py", "from django.db import models", "class Malle(models.Model): contenu = models.CharField(max_length=200)", "# console", "from visite.models import Malle", "for c in [\"chapeaux\", \"\", \"mystère\", \"\"]: Malle.objects.create(contenu=c)", "@"] },
      indices: [
        "On choisit d'abord, on jette ensuite.",
        "Il y en a deux : il faut une collection.",
        "<code>filter</code> garde celles qui répondent au critère."
      ],
      reussite: "Deux malles vides tombent dans le puits, <em>plouf, plouf</em>. Au même moment, une ficelle casse. La malle de Solfatare s'ouvre toute seule, sur le sol.",
      trouve: "<code>filter(…).delete()</code> supprime ce qu'on a choisi. <code>all().delete()</code> vide la table entière."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Vous n'auriez pas dû voir. Tantôt, très droite, a déjà écrit dans son registre : <code>ouverte = True</code>. Là-haut, on entend <em>toc, toc, toc</em>. Elle descend. Vite : on la referme, et on ne dit rien.",
      demande: "En trois lignes : prends dans <code>malle</code> celle dont l'<code>id</code> vaut 1, mets <code>ouverte</code> à faux, et enregistre.",
      reponses: ["malle = Malle.objects.get(id=1)\nmalle.ouverte = False\nmalle.save()", "malle = Malle.objects.get(pk=1)\nmalle.ouverte = False\nmalle.save()"],
      faux: [
        { t: "malle = Malle.objects.get(id=1)\nmalle.ouverte = False", non: "Sur le papier, elle est fermée. Dans le registre, toujours ouverte. Il manque le dernier geste." },
        { t: "malle = Malle.objects.filter(id=1)\nmalle.ouverte = False\nmalle.save()", non: "<code>filter</code> rapporte une collection, même pour une seule malle. Une collection ne s'enregistre pas." },
        { t: "malle = Malle.objects.get(id=1)\nmalle.ouverte == False\nmalle.save()", non: "Deux signes égal posent une question. Personne n'y répond, et rien ne change." }
      ],
      preuve: { lang: "django", sortie: "ouverte : False", dans: ["# visite/models.py", "from django.db import models", "class Malle(models.Model):", "    contenu = models.CharField(max_length=200)", "    ouverte = models.BooleanField(default=False)", "# console", "from visite.models import Malle", "Malle.objects.create(contenu=\"mystère\", ouverte=True)", "@", "print(\"ouverte :\", Malle.objects.get(id=1).ouverte)"] },
      indices: [
        "Lire, changer, enregistrer : une ligne pour chaque.",
        "Pour en lire <em>une</em> seule, c'est la méthode qui se fâche quand elle ne trouve pas.",
        "Changer, c'est une affectation sur l'objet. Et sans le dernier verbe, rien n'est gardé."
      ],
      reussite: "Clac. La ficelle, un nœud, la malle contre le mur. Quand l'ombre arrive en bas de l'escalier, vous êtes en train d'admirer le plafond. « Belle voûte », dit-elle."
    }
  ],
  fin: "C'étaient les lettres de Tison. Toutes. Deux cent douze, rangées par année, chaque paquet avec son ruban. Sur le dessus, la dernière : « <em>…et mon château a CENT CHAMBRES.</em> » En très grosses lettres. Elle l'a dépliée tellement de fois que le papier s'est troué au pli.",
  acquis: "Tu sais créer, lire, modifier et supprimer sans écrire une ligne de SQL.",
  suite: "Tison ne dit rien de toute la soirée. C'est Tantôt qui parle. « Autre chose. Cette nuit, la porte secrète s'est ouverte. » Tu remontes en courant. Dans le couloir de la chambre douze, il y avait dix bougies. Trois sont éteintes. Pas fondues. <em>Soufflées.</em>"
};
