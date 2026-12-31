/* Jour 20 — « Il ne manque rien », épisode 20 : quel diagramme pour quelle question, lire des durées, une contrainte qui ne tient pas, une contrainte qui tient.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Quatre cents tiroirs trop tard",
  decor: "voeux-pendule",
  decorFin: "voeux-merci",
  avant: "Il a été content un jour. Le lendemain, il s'est mis à chercher. Il en est aux tout derniers tiroirs.",
  debut: "Lundi. Mlle Pie a affiché ses comptes. Il ouvre un tiroir par minute. La dernière nuit sera celle du 26 mai. Il commencera à vingt heures, comme toujours, et il lui en restera six cent quarante. Et à minuit, ce soir-là, Maître Toujours scellera tout ce qui a soixante ans. À minuit pile.",
  but: "Mesurer si cela tient dans le temps qui reste.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Encore un plan ? » soupire Blindé. Oui, mais pas n'importe lequel. Chacun répond à sa question, et pour celle-ci, on n'en a pas encore.",
      demande: "Qui répond à quoi ? E : machine à états. S : séquence. T : diagramme de temps.",
      montre: ["# 1  qu'est-ce qui le fait", "#    changer d'état ?", "# 2  dans quel ordre", "#    se parlent-ils ?", "# 3  combien de temps", "#    reste-t-il dans un état ?", "# 4  le délai sera-t-il tenu ?"],
      reponses: ["ESTT", "E S T T", "E, S, T, T"],
      faux: [
        { t: "ESET", non: "La machine à états dit qu'il change. Elle ne dit pas au bout de combien de minutes." },
        { t: "ETST", non: "L'ordre des messages, c'est la séquence. Le temps y descend, mais il n'y est pas mesuré." }
      ],
      preuve: { lang: "python", dans: ["import re", "questions = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"T\" if re.search(\"combien de temps|délai\", q) else \"S\" if \"ordre\" in q else \"E\" for q in questions))"], sortie: "ESTT" },
      indices: [
        "Un ordre n'est pas une durée.",
        "Dès qu'il faut un chronomètre, il n'y a qu'un diagramme.",
        "Il répond à deux des quatre questions."
      ],
      reussite: "C'est le plus rare des quatorze. Le dernier mage ne l'avait jamais déroulé : il est encore attaché avec sa ficelle. Dedans, une autre écriture : <em>il compte les minutes, lui aussi.</em>",
      trouve: "Le diagramme de temps mesure : combien de temps dans chaque état, et le délai tient-il ?"
    },
    {
      type: "ecrire",
      recit: "On le trace de gauche à droite, en minutes, à partir de vingt heures. Au pied de la pendule, tous comptent sur leurs doigts : Norbert, un petit garçon, M. Dessous, qui n'en a que six, et Tison.",
      demande: "Un tiroir par minute. Combien en restera-t-il, quand tout sera scellé ?",
      montre: ["concise \"Désiré\" as D", "concise \"Vieux vœux\" as V", "@0", "D is Cherche", "V is Ouverts", "@240", "V is Scelles", "@640", "D is Repos"],
      reponses: ["400", "quatre cents"],
      faux: [
        { t: "240", non: "Ceux-là, il les aura ouverts avant minuit. On cherche les autres." },
        { t: "640", non: "C'est la nuit entière. Il en aura quand même ouvert une partie avant minuit." },
        { t: "0", non: "Il finira à 640. Les scellés tombent à 240. Regarde qui arrive le premier." }
      ],
      preuve: { lang: "python", dans: ["import re", "instant, quand = 0, {}", "for ligne in \"\"\"", "@", "\"\"\".strip().splitlines():", "    if ligne.startswith(\"@\"):", "        instant = int(ligne[1:])", "    elif \" is \" in ligne:", "        quand[ligne] = instant", "print(quand[\"D is Repos\"] - quand[\"V is Scelles\"])"], sortie: "400" },
      indices: [
        "Minuit, c'est quatre heures après vingt heures. Combien de minutes ?",
        "Il aura ouvert un tiroir pour chacune de ces minutes.",
        "Six cent quarante, moins ceux d'avant minuit."
      ],
      reussite: "Quatre cents tiroirs. Soixante ans, et il lui manquera six heures quarante. Personne ne parle. La pendule en profite.",
      trouve: "On lit de gauche à droite : <code>@240</code>, l'instant ; <code>V is Scelles</code>, l'état qui commence."
    },
    {
      type: "toucher", code: true,
      recit: "Il faut que ce soit écrit, noir sur blanc : sa recherche doit tenir avant les scellés. Un plan peut porter cela, entre accolades, sous une double flèche. Et si cela ne tient pas, il le dira.",
      demande: "Quelle contrainte pose-t-on ?",
      montre: ["concise \"Désiré\" as D", "@0", "D is Cherche", "@640", "D is Repos", "D@0 <-> @640 : @"],
      choix: [
        { t: "{640 minutes}", non: "C'est ce qu'il met. Le plan est d'accord, et il ne prévient de rien. Il faut écrire ce qu'on exige." },
        { t: "{0..240 minutes}", oui: true },
        { t: "{0..24 heures}", non: "Des heures, sur un plan en minutes ? Il lirait 640 heures. C'est presque un mois. La même unité partout." }
      ],
      preuve: { lang: "uml", sortie: "Désiré, de 0 à 640 | {0..240 minutes} | ⛔ 640 minutes", file: [{ contraintes: true, non: true }] },
      indices: [
        "Une contrainte dit ce qui doit être, pas ce qui est.",
        "De zéro au maximum permis, dans la même unité que le reste.",
        "Le maximum, c'est minuit. Tu l'as déjà compté."
      ],
      reussite: "Le plan refuse. C'est la première fois qu'on est content d'un refus : au moins, on le sait onze jours avant. « À l'analyse, dit Blindé. Pas en production. » Il a tout retenu.",
      trouve: "<code>D@0 &lt;-> @240 : {0..240 minutes}</code> : une exigence, entre accolades."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et si on l'aidait ? » dit la directrice. On ne lirait rien. On ouvrirait, on lui tendrait le papier, on refermerait. À trois, dit Mlle Pie, deux cent quatorze minutes suffisent.",
      demande: "Écris-le : <code>Cherche</code> à 0, <code>Repos</code> à 214, puis, entre les deux, la même exigence : pas plus de 240 minutes.",
      montre: ["concise \"Désiré\" as D", "@"],
      reponses: ["@0\nD is Cherche\n@214\nD is Repos\nD@0 <-> @214 : {0..240 minutes}"],
      faux: [
        { t: "@0\nD is Cherche\n@640\nD is Repos\nD@0 <-> @640 : {0..240 minutes}", non: "C'est la nuit où il est tout seul. On est trois, maintenant." },
        { t: "@0\nD is Cherche\n@214\nD is Repos", non: "Le dessin est juste, mais il n'exige rien. Il manque ce qui sonnerait, si l'on traînait." },
        { t: "@0\nD is Repos\n@214\nD is Cherche\nD@0 <-> @214 : {0..240 minutes}", non: "Il se repose, puis il se met à chercher. À l'heure où il aurait fini." }
      ],
      preuve: { lang: "uml", sortie: "Désiré | Cherche | de 0 à 214 : 214\nDésiré | Repos | à partir de 214\nDésiré, de 0 à 214 | {0..240 minutes} | ✓ 214 minutes", file: [{ durees: true, contraintes: true }] },
      indices: [
        "Un instant s'écrit seul sur sa ligne, avec une arobase. Dessous, l'état qui commence.",
        "Deux instants, deux états, et une ligne pour l'exigence.",
        "La double flèche va du premier instant au second, puis deux points, puis les accolades."
      ],
      reussite: "Vingt-six minutes d'avance. Blindé applaudit, ce qui fait un bruit de casserole. « On ouvrira avec lui », dit la directrice. C'est décidé. On n'a pas voté."
    }
  ],
  fin: "La question du soir : <em>voulez-vous de l'aide ?</em> Au matin, la réponse est là, pointillée : <em>oui</em>. Et en dessous, en plus petit, comme si l'on avait hésité : <em>merci pour le thé</em>. La directrice pose sa tasse. Ici, il n'y a qu'elle qui fait du thé.",
  acquis: "Tu sais mesurer un délai sur un plan, et y écrire ce qu'on exige.",
  suite: "Il faut maintenant tout mettre bout à bout : arriver, ouvrir, replier, goûter, partir. Et crier, si on le trouve. Six scènes qui se renvoient la balle. « Il existe un plan des plans », dit Tison. Il a encore de la ficelle autour, celui-là aussi."
};
