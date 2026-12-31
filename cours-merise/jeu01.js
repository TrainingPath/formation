/* Leçon 1 — « Ça vient d'en haut », épisode 1 : décrire avant de créer, MCD → MLD → MPD, les cinq mots du modèle conceptuel.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ça vient d'en haut",
  titre: "Quatre cent douze",
  decor: "cases-tour",
  decorFin: "cases-appel",
  debut: "Mercredi 5 avril. Une tour, et autour de la tour, une file. Quatre cent douze créatures, un billet à la main. Elles attendent une case. Depuis trente ans. « Te voilà, dit Tison. Mage des modèles, poste n° 1, au rez-de-chaussée. Il était libre. » Ton bureau a un tiroir. Il est coincé.",
  but: "Décrire avant de créer, et descendre dans le bon ordre.",
  etapes: [
    {
      type: "toucher",
      recit: "Au mur, l'ordre n° 1 : <em>« Que personne ne reste sans case. »</em> Le 25 avril à minuit, cela fera trente ans : toute demande sans réponse sera classée « sans suite ». « Et après ? — Après ? Il n'y a pas d'après. »",
      demande: "Il reste vingt jours. Par quoi commence-t-on ?",
      choix: [
        { t: "Imprimer quatre cent douze formulaires de plus", non: "On fait cela depuis trente ans. Il y en a déjà jusqu'au plafond de la cave." },
        { t: "Regarder qui est là, et décrire sur le papier ce qu'il faut retenir", oui: true },
        { t: "Créer la base tout de suite, et corriger après", non: "Elle serait pleine de gens écrits deux fois, et de trous. On a déjà essayé, dit Tison." },
        { t: "Classer sans suite, pour faire de la place", non: "Quelqu'un, au treizième étage, vient de sourire. Ce n'est pas bon signe." }
      ],
      indices: [
        "Que sait-on de ces quatre cent douze créatures ? Pas grand-chose.",
        "Une base mal pensée se remplit très vite. De bêtises.",
        "Un crayon, une feuille, et des yeux."
      ],
      reussite: "Tu ouvres la fenêtre. Un troll, un nuage, trois sorcières, quelque chose de vert. Au premier rang, une vieille dame, avec un petit arbre en pot. Billet n° 1. Elle te fait bonjour.",
      trouve: "Modéliser : décrire sur le papier ce qu'on veut retenir, avant de créer la base."
    },
    {
      type: "ordonner",
      recit: "Dans un cadre, sous la poussière : <em>La Méthode</em>. Trois niveaux. Une armoire cache le bas du troisième. « On <em>descend</em> toujours dans le même ordre », dit la première ligne. C'est bizarre. Ici, tout le monde monte.",
      demande: "Range les trois niveaux, dans l'ordre où l'on descend.",
      morceaux: ["Conceptuel, MCD : ce que cela veut dire, sans aucune technique", "Logique, MLD : des tables, reliées par des clés", "Physique, MPD : un logiciel précis, avec ses types"],
      intrus: [
        { t: "Hiérarchique : on monte demander à son chef", non: "Ce niveau-là n'est pas dans le cadre. Il est partout ailleurs." }
      ],
      indices: [
        "On part de ce qu'on dirait à voix haute à quelqu'un qui n'a jamais vu d'ordinateur.",
        "Le nom du logiciel ne se choisit qu'à la fin.",
        "Entre les deux, il y a des tables et des clés."
      ],
      reussite: "Du sens, vers le concret. « Et nous, on en est où ? » demandes-tu. Tison regarde la cave, les formulaires, la file. « Au premier niveau, dit-il. Depuis trente ans. »",
      trouve: "On descend toujours dans cet ordre : MCD, MLD, MPD."
    },
    {
      type: "ecrire",
      recit: "Derrière l'armoire, des notes en vrac. Quelqu'un avait commencé, autrefois. Une belle écriture ronde. Certaines disent le sens, d'autres parlent de tables, une autre d'un logiciel.",
      demande: "Pour chaque note : C si elle est conceptuelle, L si elle est logique, P si elle est physique.",
      montre: ["# 1  un troll garde un pont", "# 2  numero : INT, en MySQL", "# 3  une table PONT, une clé", "# 4  un troll peut ne garder", "#    aucun pont"],
      reponses: ["CPLC", "C P L C", "C, P, L, C"],
      faux: [
        { t: "CPLL", non: "La quatrième ne parle ni de table, ni de clé. Elle dit une règle, avec des mots de tous les jours." },
        { t: "CLPC", non: "Un type et un nom de logiciel : la deuxième est déjà tout en bas." }
      ],
      preuve: { lang: "python", dans: ["import re", "notes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"P\" if \"MySQL\" in n else \"L\" if re.search(r\"table|clé\", n) else \"C\" for n in notes))"], sortie: "CPLC" },
      indices: [
        "Cherche d'abord celle qui nomme un logiciel.",
        "Des tables, des clés : ce n'est plus le premier niveau, et l'on n'a pas encore choisi de logiciel.",
        "Les deux qui restent, un troll les comprendrait."
      ],
      reussite: "Tison relit la dernière. « <em>Peut ne garder aucun pont.</em> Elle pensait à tout, cette personne. — Laquelle ? » Il hausse les ailes. C'est signé d'une petite flèche, qui montre le haut.",
      trouve: "Le MCD dit le sens. Le MLD range en tables. Le MPD choisit un logiciel et des types."
    },
    {
      type: "ecrire",
      recit: "Premier essai, depuis la fenêtre. Un troll, billet 7, barbe rousse, garde un pont. Un seul. « Et tout cela, demande Tison, ça porte des noms ? » Oui. Cinq.",
      demande: "Pour chaque ligne : E, entité ; P, propriété ; I, identifiant ; A, association ; C, cardinalité.",
      montre: ["# 1  il GARDE un pont", "# 2  CREATURE", "# 3  un seul pont, pas deux", "# 4  son numéro de billet", "# 5  la couleur de sa barbe"],
      reponses: ["AECIP", "A E C I P", "A, E, C, I, P"],
      faux: [
        { t: "AECPI", non: "Deux trolls peuvent avoir la barbe rousse. Le même billet, non." },
        { t: "EACIP", non: "« Garder » est un verbe : il relie deux choses. Ce n'est pas une chose." }
      ],
      preuve: { lang: "python", dans: ["import re", "sens = [(\"un seul|pas deux\", \"C\"), (\"numéro\", \"I\"), (r\"il [A-Z]+ \", \"A\"), (r\"^[A-Z]+$\", \"E\"), (\"\", \"P\")]", "lignes = re.findall(r\"# \\d  (.+)\", \"\"\"", "@", "\"\"\")", "print(\"\".join(next(lettre for motif, lettre in sens if re.search(motif, l)) for l in lignes))"], sortie: "AECIP" },
      indices: [
        "L'entité, c'est la chose elle-même, en majuscules.",
        "L'association est un verbe. La cardinalité répond à « combien ? ».",
        "Un identifiant ne se partage pas. Une couleur de barbe, si."
      ],
      reussite: "« Cinq mots, pour quatre cent douze personnes ? — Cinq mots suffisent, si l'on regarde bien. » En bas, la vieille dame a levé la tête. Comme si elle avait entendu."
    }
  ],
  fin: "Tu accroches ta première feuille au mur. Un rectangle, un ovale, deux traits. Elle est un peu de travers. À l'entrée, la gargouille fait l'appel : « Votre billet ? Votre chef ? » C'est ce qu'on demande ici, dans cet ordre, à tout le monde.",
  acquis: "Tu connais les trois niveaux, et l'ordre dans lequel on les descend.",
  suite: "« Et cet ordre, au mur, qui l'a donné ? » Tison montre le plafond. « Ça vient d'en haut. » Dans cette tour, l'escalier monte toujours de chez soi chez son chef. Le tien est au premier étage. C'est une licorne."
};
