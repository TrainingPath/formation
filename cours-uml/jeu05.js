/* Jour 5 — « Il ne manque rien », épisode 5 : la garde [sinon], décision et fusion, les deux fins, une activité avec un choix.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Ni ouvert, ni fermé",
  decor: "voeux-statue",
  decorFin: "voeux-entrouvert",
  avant: "On sait ce que fait le visiteur : tout lire, tout ranger, et prendre un biscuit quand il en reste. Blindé a écrit une procédure.",
  debut: "Dimanche. Rangée 40, devant un tiroir, il y a une statue de tatou. Elle n'y était pas hier. « Blindé ? » Un œil bouge. Il est là depuis trois heures du matin, la procédure à la main. Il ne peut ni courir, ni marcher. Il l'a juré.",
  but: "Écrire une procédure où l'on ne reste jamais coincé.",
  etapes: [
    {
      type: "toucher",
      recit: "On s'attroupe. Deux gardiens, une infirmière, un petit garçon, un monsieur venu pour un vœu. Tu lis la feuille : <em>devant un tiroir, si [ouvert], courir ; si [fermé], marcher.</em> Le tiroir est entrouvert. De deux doigts.",
      demande: "Pourquoi Blindé ne bouge-t-il plus ?",
      choix: [
        { t: "Il attend un évènement qui n'arrive pas", non: "Dans une activité, on n'attend rien : une action finit, la suivante commence. Toute seule." },
        { t: "Aucune des deux gardes n'est vraie, et il n'y a pas de <code>[sinon]</code>", oui: true },
        { t: "Les deux gardes sont vraies à la fois", non: "Entrouvert, ce n'est ni ouvert, ni fermé. C'est bien ce qui le ronge." },
        { t: "Il manque une fusion après le losange", non: "Il n'est jamais sorti du losange. On verra la suite s'il y arrive." }
      ],
      indices: [
        "Le jeton est arrivé sur le losange. Il cherche une sortie.",
        "Lis chaque garde, et demande-toi si elle est vraie.",
        "Il manque la sortie de tous les cas qu'on n'a pas prévus."
      ],
      reussite: "Tu ajoutes un mot au crayon. Blindé le lit. Il expire. Il fait un pas, puis deux, et il va s'asseoir. « Merci », dit-il. C'est la première fois qu'on l'entend dire autre chose qu'un ordre.",
      trouve: "Sans <code>[sinon]</code>, un jeton peut rester bloqué sur le losange, pour toujours."
    },
    {
      type: "toucher", code: true,
      recit: "On recopie proprement. Et pour un tiroir entrouvert ? « On le pousse, dit Mlle Pie. Doucement. Il y a quelqu'un, dedans. Enfin, son vœu. »",
      demande: "Que met-on à la place du crayon ?",
      montre: ["start", ":Regarder le tiroir;", "if (ouvert ?) then (oui)", "  :Courir;", "elseif (fermé ?) then (oui)", "  :Marcher;", "@", "  :Pousser le tiroir;", "endif", ":Noter l'heure;", "stop"],
      choix: [
        { t: "elseif (ouvert ?) then (oui)", non: "On l'a déjà demandé, et c'était non. Entrouvert, il est toujours coincé." },
        { t: "else (sinon)", oui: true },
        { t: "endif", non: "Le choix serait fini trop tôt : on pousserait tous les tiroirs, et le second <code>endif</code> ne fermerait plus rien." }
      ],
      preuve: { lang: "uml", sortie: "un tiroir ouvert | Regarder le tiroir → Courir → Noter l'heure → ■\nun tiroir fermé | Regarder le tiroir → Marcher → Noter l'heure → ■\nun tiroir entrouvert | Regarder le tiroir → Pousser le tiroir → Noter l'heure → ■", file: [
        { dit: "un tiroir ouvert", joue: ["ouvert"] },
        { dit: "un tiroir fermé", joue: ["fermé"] },
        { dit: "un tiroir entrouvert", joue: [] }
      ] },
      indices: [
        "Il reste à couvrir tout ce qu'on n'a pas nommé.",
        "Ce mot-là ne pose aucune question.",
        "C'est le mot du crayon, avec, devant, celui que PlantUML attend."
      ],
      reussite: "Trois tiroirs, trois chemins, et ils se rejoignent pour noter l'heure. Blindé apprend la feuille par cœur. Il la récite au tiroir.",
      trouve: "<code>if (…) then (oui)</code>, <code>else (sinon)</code>, <code>endif</code> : un choix, puis une fusion."
    },
    {
      type: "ecrire",
      recit: "Au dos de la procédure, le dernier mage avait dessiné des formes, sans les nommer. « C'était un artiste », dit Mlle Pie. Ce n'est pas un compliment.",
      demande: "D : décision. F : fusion. T : fin de toute l'activité. L : fin de ce flot-là, et lui seul.",
      montre: ["# 1  un losange : une flèche", "#    entre, trois sortent", "# 2  un losange : trois flèches", "#    entrent, une sort", "# 3  un cercle barré d'une croix", "# 4  un disque noir, entouré"],
      reponses: ["DFLT", "D F L T", "D, F, L, T"],
      faux: [
        { t: "FDLT", non: "Compte ce qui entre. Une seule flèche entre, plusieurs sortent : on choisit." },
        { t: "DFTL", non: "La croix coupe une seule prise. L'œil de bœuf coupe le courant de tout le bâtiment." }
      ],
      preuve: { lang: "python", dans: ["import re", "formes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"L\" if \"croix\" in f else \"T\" if \"disque\" in f else \"D\" if \"sortent\" in f else \"F\" for f in formes))"], sortie: "DFLT" },
      indices: [
        "Le même losange sert à deux choses. On les distingue en comptant les flèches.",
        "Plusieurs sorties : il faut choisir. Une seule : on se retrouve.",
        "L'œil de bœuf arrête tout. Le cercle barré n'arrête que celui qui l'atteint."
      ],
      reussite: "Tu écris les noms dessous. En bas à droite, il reste un dessin sans nom : un rond, quatre traits. « Et celui-là ? — Je l'ai déjà vu quelque part », dit Mlle Pie, et elle repart compter.",
      trouve: "Losange : une entrée, décision ; une sortie, fusion. Rond barré : fin de flot."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et pour cette nuit ? On écoute. S'il y a un bruit, on court. Sinon, on bâille. Puis, dans tous les cas, on note l'heure. « Je peux bâiller ? » demande Blindé, ému. Il peut. C'est écrit.",
      demande: "Écris le choix, d'un bout à l'autre. La garde : <code>un bruit ?</code>. Les actions : <code>Courir</code>, <code>Bailler</code>.",
      montre: ["start", ":Ecouter;", "@", ":Noter l'heure;", "stop"],
      reponses: ["if (un bruit ?) then (oui)\n  :Courir;\nelse (sinon)\n  :Bailler;\nendif"],
      faux: [
        { t: "if (un bruit ?) then (oui)\n  :Courir;\nendif", non: "Et les nuits sans bruit ? Il ne se passe rien. Il se réjouissait tant de bâiller." },
        { t: "if (un bruit ?) then (oui)\n  :Bailler;\nelse (sinon)\n  :Courir;\nendif", non: "Il court quand tout est calme. On va l'entendre jusqu'à la gare." },
        { t: ":Courir;\n:Bailler;", non: "Sans losange, il fait les deux, l'un après l'autre. Toutes les nuits." }
      ],
      preuve: { lang: "uml", sortie: "une nuit avec un bruit | Ecouter → Courir → Noter l'heure → ■\nune nuit calme | Ecouter → Bailler → Noter l'heure → ■", file: [
        { dit: "une nuit avec un bruit", joue: ["un bruit"] },
        { dit: "une nuit calme", joue: [] }
      ] },
      indices: [
        "Cinq lignes : deux actions, et les trois mots qui font le choix.",
        "Chaque action commence par deux points, et finit par un point-virgule.",
        "La procédure que tu viens de corriger a la même forme, avec une sortie de moins."
      ],
      reussite: "Blindé lit, hoche la tête, et bâille à titre d'essai. C'est immense. Il faut refermer deux tiroirs."
    }
  ],
  fin: "« Mais qui l'avait laissé entrouvert, ce tiroir ? » demande Tison. Quelqu'un qu'on a interrompu. « Par qui ? — Par moi, dit Blindé. À trois heures. J'étais ici, à un mètre. » Il fronce les écailles. « Je n'ai vu personne. »",
  acquis: "Tu sais écrire une activité avec un choix, et sans impasse.",
  suite: "Demain, c'est le 1er mai. La banque est fermée, tout le monde dort, sauf ceux qui ferment les portes. Il faudra faire deux choses en même temps, et ne sortir que quand tout sera fini. Il y a une barre pour cela. Elle est en fonte. Elle sait compter."
};
