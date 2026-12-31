/* Leçon 6 — « Pas l'ombre d'un dragon », épisode 6 : l'exception métier, le cercle services ↔ modèles, Decimal("0.1"), la règle du prix.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Pas l'ombre d'un dragon",
  titre: "Il pleut",
  decor: "cagnard-pluie",
  decorFin: "cagnard-calendrier",
  avant: "À quatre heures, dans l'ombre, des enfants ont ri, et une voix a dit : « Au suivant ! » Et maintenant, on entend la pluie.",
  debut: "Il pleut dans l'ombre, et nulle part ailleurs. Pas une goutte : seulement le bruit, large, régulier, sur des milliers de petites choses. Toute la ville est couchée dessous, la bouche ouverte, au cas où. Personne ne parle. Même le capitaine Arrosoir a posé son seau.",
  but: "Écrire les règles de la maison une seule fois, et au centime près.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Au matin, tout le monde veut une ombre à soi. Il ne reste plus une seule vache. Le service le dit à sa façon : il lève la main, et il s'arrête.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["class PlusDOmbre(Exception):", "    \"\"\"Levée quand le rayon est vide.\"\"\"", "", "def verifier(nom, stock):", "    if stock <= 0:", "        raise PlusDOmbre(f\"Plus d'ombre de {nom}\")", "    print(\"il en reste\")", "", "try:", "    verifier(\"vache\", 0)", "    print(\"la voici\")", "except PlusDOmbre as e:", "    print(e)"],
      reponses: ["Plus d'ombre de vache"],
      faux: [
        { t: "la voici", non: "On n'arrive jamais à cette ligne-là. L'exception a sauté par-dessus." },
        { t: "il en reste", non: "Zéro. La fonction s'est arrêtée avant de le dire." },
        { t: "Plus d'ombre de vache\nla voici", non: "Après une exception, on ne revient pas dans le <code>try</code>. La vache est partie, le « la voici » aussi." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Le stock est à zéro : quelle branche prend-on ?",
        "<code>raise</code> interrompt tout, jusqu'au <code>except</code> qui connaît ce nom-là.",
        "Afficher l'exception, c'est afficher son message."
      ],
      reussite: "C'est net, et c'est poli. Le site en fera une phrase, le guichet un panneau, la machine un numéro. Le service, lui, ne dit que ce qui ne va pas.",
      trouve: "Une exception de la maison porte un nom de la maison. Qui l'attrape en fait ce qu'il veut."
    },
    {
      type: "toucher", code: true,
      recit: "Tison a « rangé », cette nuit, pour se calmer. Depuis, plus rien ne démarre. Un serpent se mord la queue, quelque part : chacun des deux fichiers attend l'autre pour commencer.",
      demande: "Touche la ligne qui n'a rien à faire là.",
      montre: ["# boutique/services.py", "from boutique.models import Ombre", "def louables():", "    return Ombre.objects.order_by(\"nom\")", "", "# boutique/models.py", "from django.db import models", "from boutique import services", "class Ombre(models.Model):", "    nom = models.CharField(max_length=200)"],
      choix: [
        { t: "from boutique.models import Ombre", non: "Un service a besoin des modèles. Ce sens-là est le bon." },
        { t: "    return Ombre.objects.order_by(\"nom\")", non: "Il interroge le modèle, c'est son métier." },
        { t: "from django.db import models", non: "Sans elle, pas de modèle du tout." },
        { t: "from boutique import services", oui: true }
      ],
      preuve: { lang: "django", corrige: "# le modèle ne connaît personne", dans: ["@", "# console", "from boutique import services", "from boutique.models import Ombre", "for nom in (\"vache\", \"clocher\"): Ombre.objects.create(nom=nom)", "print(*services.louables().values_list(\"nom\", flat=True))"], sortie: "clocher vache" },
      indices: [
        "Les vues connaissent les services. Les services connaissent les modèles. Et ensuite ?",
        "La flèche ne va que dans un sens.",
        "Un modèle ne connaît personne au-dessus de lui."
      ],
      reussite: "Tu l'effaces. Tout repart. « Je pensais qu'ils seraient contents de se connaître », dit Tison. On lui repose le linge sur le front.",
      trouve: "Vues → services → modèles. Jamais l'inverse : un modèle ne connaît pas les services."
    },
    {
      type: "toucher", code: true,
      recit: "« Dix centimes de plus, pour le bruit de la pluie », décide la mairesse. Tison calcule. Le total a tout à coup beaucoup, beaucoup de chiffres.",
      demande: "Comment ajouter dix centimes, tout juste ?",
      montre: ["from decimal import Decimal", "", "print(Decimal(\"4.00\") + @)"],
      choix: [
        { t: "Decimal(0.1)", non: "<code>4.100000000000000005551115123</code>. Le nombre était déjà faux, avant d'entrer dans <code>Decimal</code>." },
        { t: "Decimal(\"0.1\")", oui: true },
        { t: "0.1", non: "<code>Decimal</code> refuse de se mélanger à un nombre à virgule ordinaire. Il a ses raisons." }
      ],
      preuve: { lang: "python", sortie: "4.10" },
      indices: [
        "L'ordinateur ne sait pas écrire 0,1 exactement. Il s'en approche.",
        "Si on lui donne le nombre, le mal est déjà fait.",
        "Il faut lui donner le texte : avec des guillemets."
      ],
      reussite: "Quatre écus dix. « Finalement, non, dit la mairesse. La pluie, ce sera gratuit. » Personne ne l'avait jamais entendue dire ce mot.",
      trouve: "L'argent : <code>Decimal(\"0.10\")</code>, avec les guillemets. Jamais le nombre à virgule."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et pour vingt et un jours, combien ? » demande-t-elle soudain, très bas. La règle est au mur : le prix de base jusqu'à sept jours, compris ; ensuite, cinquante centimes par jour de plus.",
      demande: "Écris la fonction : elle rend le prix, pour cette base et ce nombre de jours.",
      montre: ["from decimal import Decimal", "", "def prix(base, nb_jours=7):", "    @"],
      reponses: ["if nb_jours <= 7:\n    return base\nreturn base + (nb_jours - 7) * Decimal(\"0.50\")", "return base + max(0, nb_jours - 7) * Decimal(\"0.50\")", "supplement = max(nb_jours - 7, 0) * Decimal(\"0.50\")\nreturn base + supplement"],
      faux: [
        { t: "return base + nb_jours * Decimal(\"0.50\")", non: "Tu comptes un supplément dès le premier jour. Les sept premiers sont dans le prix de base." },
        { t: "return base + (nb_jours - 7) * Decimal(\"0.50\")", non: "Pour un seul jour, on rendrait trois écus au client. Il manque un cas." },
        { t: "if nb_jours < 7:\n    return base\nreturn base + (nb_jours - 6) * Decimal(\"0.50\")", non: "Le septième jour est compris dans le prix. Tu commences à compter un jour trop tôt." },
        { t: "if nb_jours <= 7:\n    return base\nreturn base + (nb_jours - 7) * 0.50", non: "<code>Decimal</code> refuse ce 0.50 tout nu. Il le veut bien habillé." }
      ],
      preuve: { lang: "python", affiche: true, dans: ["@", "for n in (1, 7, 8, 21): print(n, \"j :\", prix(Decimal(\"4.00\"), n))", "print(\"sans rien dire :\", prix(Decimal(\"4.00\")))"], sortie: "1 j : 4.00\n7 j : 4.00\n8 j : 4.50\n21 j : 11.00\nsans rien dire : 4.00" },
      indices: [
        "Deux cas : jusqu'à sept jours, et au-delà.",
        "Au-delà, on ne compte que les jours qui dépassent.",
        "La base, plus les jours en trop fois <code>Decimal(\"0.50\")</code>."
      ],
      reussite: "Onze écus. « Pour toute la ville ? — Pour toute la ville. » La mairesse replie son éventail. Elle a l'air de quelqu'un qui n'a pas dormi depuis longtemps."
    }
  ],
  fin: "« Cent ans que chaque été est un peu plus chaud, dit-elle. Et chaque année, il nous reste un peu moins d'ombre. Si celle-ci s'en va, nous partirons aussi. » Elle regarde le calendrier. « Le 23. À midi. Je fermerai la ville. » C'est dans quinze jours.",
  acquis: "Tu sais écrire une règle une seule fois, la faire respecter, et compter juste.",
  suite: "Il lui reste une idée. À trois jours de marche, il y a Tombe-des-Cordes, une ville où il pleut tous les matins. « Demandons-leur un nuage, contre une ombre. » Leur machine voudra le catalogue. Tison a une idée, lui aussi. Il n'en parle à personne."
};
