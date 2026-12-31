/* Jour 30 — « Il ne manque rien », épisode 30 : quatre pièges reconnus, un trait nu, deux noms pour la même personne, un seul modèle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "La liste de nos erreurs",
  decor: "voeux-liste",
  decorFin: "voeux-porte-vide",
  avant: "Le papier a été ramassé, le jour même, par une toute petite fille. On sait comment son frère l'appelait. On ne sait rien d'autre.",
  debut: "Jeudi de l'Ascension. La banque est fermée. On a cherché partout une Pot-de-Colle d'une soixantaine d'années. Aucune cliente, aucune gardienne. La directrice est rentrée chez elle, un peu pâle. « On se trompe quelque part, dis-tu. Encore. » Alors on fait la liste de nos erreurs. Elle est longue.",
  but: "Retrouver l'erreur qu'on est encore en train de faire.",
  etapes: [
    {
      type: "ecrire",
      recit: "On reprend les plans depuis le premier jour. À chaque sottise, Blindé fait un trait sur le mur, avec la date. Il ne s'épargne pas. Il a même noté le jour où il a dormi debout.",
      demande: "M : multiplicité lue du mauvais côté. R : une personne au lieu d'un rôle. S : un <code>[sinon]</code> oublié. P : <code>par</code> au lieu de <code>alt</code>.",
      montre: ["# 1  une statue de tatou,", "#    devant un tiroir", "# 2  douze gardiens, une porte", "# 3  il crie de joie, et il", "#    replie, à la fois", "# 4  Abel, Aglaé, l'autre Aglaé"],
      reponses: ["SMPR", "S M P R", "S, M, P, R"],
      faux: [
        { t: "SMRP", non: "Abel n'est pas un fragment. C'est quelqu'un, et il a déménagé." },
        { t: "MSPR", non: "La statue avait très bien lu. Il lui manquait une sortie." }
      ],
      preuve: { lang: "python", dans: ["import re", "sottises = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"S\" if \"statue\" in s else \"M\" if \"porte\" in s else \"P\" if \"à la fois\" in s else \"R\" for s in sottises))"], sortie: "SMPR" },
      indices: [
        "Le tatou, c'était un dimanche. Le tiroir était entrouvert.",
        "Les deux branches jouées ensemble : c'est l'erreur du parallèle.",
        "Des prénoms, sur un plan : on aurait dû écrire un seul mot pour eux tous."
      ],
      reussite: "Quatre traits sur le mur. « Aucune ne se voyait sur le moment, dit Mlle Pie. C'est cela qui m'ennuie. » On refait du thé. Il a un goût bizarre. C'est Blindé qui l'a fait.",
      trouve: "Relire chaque plan avec une seule question : que permet-il de trancher ?"
    },
    {
      type: "toucher", code: true,
      recit: "Il y a aussi ce trait au crayon, entre elle et lui : celui du <em>bonsoir</em>. Personne n'y a mis de nombre. C'est un trait nu. Elle lui sert le thé, d'accord. Mais encore ?",
      demande: "Un enfant prend le thé chez une seule directrice. Elle peut en avoir plusieurs à sa table. Quel trait le dit ?",
      montre: ["class Directrice", "class Enfant", "@"],
      choix: [
        { t: "Directrice -- Enfant", non: "Un trait nu ne dit rien : une, mille, aucune ? On ne pourrait en faire ni du code, ni une table." },
        { t: "Directrice \"0..*\" -- \"1\" Enfant", non: "À l'envers. C'est l'enfant qui aurait une collection de directrices." },
        { t: "Directrice \"1\" -- \"0..*\" Enfant", oui: true }
      ],
      preuve: { lang: "uml", file: [
        { dit: "elle sert le thé à un enfant", relie: ["Directrice p", "Enfant d"] },
        { dit: "et à un autre", relie: ["Directrice p", "Enfant e"] },
        { dit: "une autre directrice sert le premier", relie: ["Directrice q", "Enfant d"], non: true }
      ] },
      indices: [
        "Aucun trait ne doit rester nu : un nombre à chaque bout.",
        "Le nombre compte la classe qu'il touche.",
        "Une seule directrice, des enfants : où va l'étoile ?"
      ],
      reussite: "La quatrième tasse, depuis le premier jour. <em>Une habitude.</em> « Pourquoi une habitude ? dit Tison. On ne prend pas l'habitude de quelqu'un qu'on n'a jamais vu. »",
      trouve: "Un trait sans multiplicité ne dit rien : les deux bouts en portent une."
    },
    {
      type: "ecrire",
      recit: "Le dernier piège de la liste : deux plans très beaux, et la même personne dessus, sous deux noms. Tison s'arrête. Il se tourne vers l'escalier. En haut, il y a la porte du bureau, et une plaque.",
      demande: "Lis la plaque à voix haute, très vite, sans le point. Qui est-ce ?",
      montre: ["# premier étage, porte de gauche", "#", "#    P. Decolle, directrice"],
      reponses: ["pot-de-colle", "pot de colle", "potdecolle", "c'est pot-de-colle"],
      faux: [
        { t: "la directrice", non: "Oui. Mais écoute son nom. Plus vite." },
        { t: "P. Decolle", non: "Sans le point. Et plus vite. Comme un petit garçon qui appelle dans un escalier." }
      ],
      preuve: { lang: "python", dans: ["import re", "plaque = re.search(r\"# +(.+), directrice\", \"\"\"", "@", "\"\"\").group(1)", "son = lambda nom: re.sub(\"[^a-z]\", \"\", nom.lower())", "print(*[s for s in [\"L'autre Aglaé\", \"Pot-de-Colle\", \"Norbert\"] if son(s).replace(\"pot\", \"p\") == son(plaque)])"], sortie: "Pot-de-Colle" },
      indices: [
        "Ne la lis pas avec les yeux. Avec la bouche.",
        "Un surnom, cela vient souvent du nom.",
        "Tison l'a lu, lundi, dans un coin de feuille, avant qu'une main ne se pose dessus."
      ],
      reussite: "Tison le dit tout haut. Deux fois. Mlle Pie a lâché sa tasse. « Trois ans en 1968, dit-elle. Soixante-trois aujourd'hui. Et un vieux papier plié, qu'elle n'a jamais lu. »",
      trouve: "Une même chose porte le même nom sur tous les plans."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On jette les deux plans, et l'on n'en fait qu'un. Il y a trente jours, on aurait écrit deux rectangles, chacun chez soi. Maintenant, on sait qui suit qui.",
      demande: "Un seul modèle : une <code>Directrice</code> est aussi une <code>Enfant</code> ; et un enfant en suit un autre, au plus un, avec les rôles <code>suivi</code> et <code>suiveur</code>.",
      montre: ["class Enfant", "class Directrice", "@"],
      reponses: ["Directrice --|> Enfant\nEnfant \"0..1 suivi\" -- \"0..* suiveur\" Enfant"],
      faux: [
        { t: "Enfant --|> Directrice\nEnfant \"0..1 suivi\" -- \"0..* suiveur\" Enfant", non: "Tous les enfants seraient des directrices. Il y aurait beaucoup de goûters, et peu de comptes." },
        { t: "Directrice -- Enfant\nEnfant \"0..1 suivi\" -- \"0..* suiveur\" Enfant", non: "Un trait dit qu'elles se connaissent. Mais c'est la même : il faut « est une »." },
        { t: "Directrice --|> Enfant\nEnfant \"0..* suivi\" -- \"0..1 suiveur\" Enfant", non: "Les nombres sont croisés. Elle n'en a jamais suivi qu'un." }
      ],
      preuve: { lang: "uml", sortie: "une directrice est une enfant | ✓\nelle suit Désiré | ✓\nelle en suit un autre | ⛔ pas plus de 0..1 Enfant par Enfant\nAbel suit Désiré, lui aussi | ✓\ncombien de suivis, au plus ? | 0..1\ncombien de suiveurs ? | 0..*", file: [
        { dit: "une directrice est une enfant", est: ["Directrice", "Enfant"] },
        { dit: "elle suit Désiré", relie: ["Enfant Désiré", "Directrice p"], par: "suiveur" },
        { dit: "elle en suit un autre", relie: ["Enfant Abel", "Directrice p"], par: "suiveur", non: true },
        { dit: "Abel suit Désiré, lui aussi", relie: ["Enfant Désiré", "Enfant Abel"], par: "suiveur" },
        { dit: "combien de suivis, au plus ?", combien: ["Enfant", "Enfant"], par: "suivi" },
        { dit: "combien de suiveurs ?", combien: ["Enfant", "Enfant"], par: "suiveur" }
      ] },
      indices: [
        "Deux lignes : une pointe creuse, puis un trait qui revient sur lui-même.",
        "La pointe va vers le plus général.",
        "La seconde ligne, tu l'as écrite mardi, pour deux enfants."
      ],
      reussite: "« <em>Une directrice est une enfant</em> », relit Blindé. Il attend la suite. « Le plan ne dit pas <em>était</em> », dit-il."
    }
  ],
  fin: "On monte en courant. Le bureau est vide. La tasse de trop est encore tiède. Sur la porte, un mot, d'une écriture ronde : <em>Demain, mon papier aura soixante ans, lui aussi. Je viendrai le déposer, enfin, avant minuit. P. D.</em>",
  acquis: "Tu sais relire un modèle, et reconnaître tes propres pièges.",
  suite: "« Si elle le glisse dans la fente, dit Mlle Pie, il descend dans un tiroir. — Et à minuit, dit Tison, tout est scellé. » On déroule la machine de Désiré, celle des deux états. Il y manque toujours une flèche. Il reste un jour."
};
