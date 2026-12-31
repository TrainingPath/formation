/* Leçon 1 — « Dragon méchant », épisode 1 : confidentialité, intégrité, disponibilité ; le modèle de menace ; fermer ce qui ne sert plus ; gravité × chances.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragon méchant",
  titre: "Un zéro à garder",
  decor: "frousse-ecriteau",
  decorFin: "frousse-portevoix",
  debut: "Mercredi 15 mars. Deux villages, et une haie. En face, trois mille soldats. Ils ne viennent jamais : sur le portillon, il y a un écriteau, DRAGON MÉCHANT, TOUS LES SOIRS À HUIT HEURES. La régente Bravache t'engage comme mage de sûreté. Elle ferme la porte. Elle ferme les volets. « Voilà, souffle-t-elle. Il n'y en a pas. »",
  but: "Savoir ce qu'on protège, de qui, et par où commencer.",
  etapes: [
    {
      type: "ordonner",
      recit: "Pas de dragon. Depuis cent ans. « Alors, que garde-t-on ? — Un zéro. » Elle ouvre le Registre. On y lit : <em>Cataclysme, quarante mètres.</em> Et tout au fond, en secret : <em>Cataclysme, en vrai, zéro.</em>",
      demande: "Range ces trois soucis : la confidentialité, puis l'intégrité, puis la disponibilité.",
      morceaux: ["Que personne ne lise le zéro", "Que personne ne change le quarante", "Que ça rugisse tous les soirs, à huit heures"],
      intrus: [
        { t: "Que la tour soit jolie", non: "Elle l'est. Mais personne n'a jamais envahi un pays pour une tour moche." }
      ],
      indices: [
        "Confidentialité : qui a le droit de voir ?",
        "Intégrité : est-ce resté exact ?",
        "Disponibilité : est-ce là quand on en a besoin ?"
      ],
      reussite: "« Qu'un seul de ces trois-là lâche, dit la régente, et demain ils sont dans mon salon. » De l'autre côté de la haie, un tambour. Elle est déjà sous la table.",
      trouve: "Confidentialité : qui peut voir. Intégrité : est-ce exact. Disponibilité : est-ce là quand il faut."
    },
    {
      type: "ordonner",
      recit: "« Achetons un cadenas ! dit Maître Fumiste, magicien de la fumée. Un gros ! » Il tousse. C'est lui qui fait fumer la tour, pour qu'on y croie. Un cadenas, oui. Mais pour fermer quoi ?",
      demande: "Avant d'acheter quoi que ce soit, trois questions. Dans quel ordre ?",
      morceaux: ["Que protège-t-on ?", "Par où peut-on entrer ?", "Qui attaque, et pourquoi ?"],
      intrus: [
        { t: "Combien coûte le cadenas ?", non: "On ne choisit pas un cadenas avant de savoir où est la porte." }
      ],
      indices: [
        "On commence par ce qui a de la valeur.",
        "Ensuite, on fait le tour de la maison.",
        "Le portrait du voleur vient en dernier : il dépend de ce qu'il y a à voler."
      ],
      reussite: "« Le dragon, c'est lui qui a dicté l'écriteau, dit la régente. Il y tenait beaucoup. — Et le reste du temps ? — Le reste du temps, il paraît qu'il était charmant. »",
      trouve: "Modèle de menace : les biens, puis la surface, puis les profils."
    },
    {
      type: "toucher",
      recit: "On fait le tour, avec une lanterne. Tout ce par quoi quelque chose peut entrer. Un guichet, un livre d'or, un portillon. Et, derrière un rideau, un toboggan à charbon. On ne se chauffe plus au charbon depuis 1950.",
      demande: "Que ferme-t-on ce soir, et pour toujours ?",
      choix: [
        { t: "Le guichet des renseignements", non: "Et les gens qui ont une question ? Ils iront la poser ailleurs. Devant la haie, par exemple." },
        { t: "Le livre d'or", non: "On y écrit des gentillesses. On le surveillera. On ne le mure pas." },
        { t: "Le toboggan à charbon", oui: true },
        { t: "Le rugissement de huit heures", non: "Un seul soir de silence, et ils comprennent tout. Celui-là, il faut au contraire qu'il marche toujours." }
      ],
      indices: [
        "Laquelle de ces choses ne manquera à personne ?",
        "On ne ferme pas ce qui sert. On le garde.",
        "Il y a de la suie dessus, et des toiles d'araignées."
      ],
      reussite: "On le mure. Une porte de moins, et c'est la plus sûre de toutes : elle n'existe plus. Tison est un peu triste. Il aimait bien le toboggan.",
      trouve: "Surface d'attaque : tout ce qui reçoit quelque chose du dehors. Ce qui ne sert plus, on le ferme."
    },
    {
      type: "ecrire",
      recit: "Il reste quatre portes, et une seule nuit pour commencer. Pour chacune, tu notes deux choses, de un à cinq. Si ça casse, est-ce grave ? Et y a-t-il des chances que ça arrive ?",
      demande: "Écris les quatre lettres, de la porte la plus pressée à la moins pressée.",
      montre: ["# porte              grave  chances", "# A  la cheminée       5       1", "# B  le guichet        5       4", "# C  la cave à fromage 1       4", "# D  le livre d'or     3       3"],
      reponses: ["BDAC", "B D A C", "B, D, A, C"],
      faux: [
        { t: "BADC", non: "Tu n'as regardé que la gravité. La cheminée serait terrible, oui. Mais personne n'y est passé depuis cent ans." },
        { t: "BCDA", non: "Tu n'as regardé que les chances. Quelqu'un finira bien par entrer dans la cave. Et après ? C'est du fromage." },
        { t: "CADB", non: "À ce compte-là, on garde le guichet pour la fin. Il ouvre demain matin." }
      ],
      preuve: { lang: "python", dans: ["import re", "tableau = \"\"\"", "@", "\"\"\"", "portes = [(int(g) * int(c), lettre) for lettre, g, c in re.findall(r\"# ([A-D]) .*?(\\d) +(\\d)\", tableau)]", "print(\"\".join(lettre for _, lettre in sorted(portes, reverse=True)))"], sortie: "BDAC" },
      indices: [
        "Un risque, c'est la gravité <em>et</em> les chances. On multiplie.",
        "La cheminée : 5 × 1. Le guichet : 5 × 4.",
        "Vingt, puis neuf, puis cinq, puis quatre."
      ],
      reussite: "« Le guichet, dit la régente. Évidemment. » En bas, une voix très aimable répond : « Soit. » C'est M. Soit, le guichetier. Il est d'accord avec tout le monde."
    }
  ],
  fin: "Huit heures moins une. Tison grimpe à la tour, ajuste un porte-voix grand comme une baignoire, et déplie le mode d'emploi. C'est une vieille feuille : cinq fils, et des petites boules dessus. « On n'a jamais compris, dit la régente. On fait GRAOUH. » Il fait GRAOUH. Tout le village soupire, et va dormir tranquille.",
  acquis: "Tu sais nommer ce qu'on protège, faire le tour des portes, et commencer par la plus dangereuse.",
  suite: "En face, les tambours répondent. « Trois mille », compte la régente. « Et le 4 avril, à midi, le traité finit. Il a cent ans. Ce jour-là, chacun montre ce qu'il a. » Tu comptes, toi aussi : vingt jours. On frappe. C'est une dame, avec une échelle. « Pour les gouttières. »"
};
