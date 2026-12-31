/* Jour 31 — « Il ne manque rien », épisode 31, le dernier : quel plan pour quelle question, une séquence à remettre en ordre, une garde, la transition qui manquait.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Il ne manque personne",
  decor: "voeux-minuit",
  decorFin: "voeux-quatre",
  avant: "La directrice est la petite sœur. Elle a le papier dans sa poche, et elle croit que c'est le sien. Ce soir, elle va le déposer.",
  debut: "Vendredi 26 mai, onze heures et demie du soir. Elle est devant le comptoir, son manteau boutonné, le vieux papier à la main. Maître Toujours tient la bougie. « Vous faites bien, dit-il. C'est plus propre. » La fente est à sa hauteur, maintenant. On arrive en courant, avec les plans.",
  but: "Montrer, avant minuit, ce que personne ne voit.",
  etapes: [
    {
      type: "ecrire",
      recit: "« Quinze minutes, dit Maître Toujours. Quatre questions, pas une de plus. » Il y a trente rouleaux par terre. Il faut le bon, du premier coup.",
      demande: "Quel plan répond ? C : classes. D : déploiement. S : séquence. E : machine à états.",
      montre: ["# 1  où était ce papier ?", "# 2  qui est-il, pour elle ?", "# 3  qui a fait quoi, d'abord,", "#    et ensuite ?", "# 4  pourquoi ne peut-il pas", "#    en sortir ?"],
      reponses: ["DCSE", "D C S E", "D, C, S, E"],
      faux: [
        { t: "DCES", non: "« D'abord, ensuite » : ce sont des messages, dans l'ordre. L'autre raconte une seule vie, et ce qui la fait changer." },
        { t: "CDSE", non: "« Où » : un papier se trouve dans un lieu. « Qui est-il pour elle » : c'est un lien." }
      ],
      preuve: { lang: "python", dans: ["import re", "questions = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"D\" if q.startswith(\"où\") else \"S\" if \"ensuite\" in q else \"E\" if \"sortir\" in q else \"C\" for q in questions))"], sortie: "DCSE" },
      indices: [
        "Un lieu, un lien, un ordre, une vie.",
        "Les lieux et les fichiers : des cubes. Les liens : des rectangles et des traits.",
        "Celui qui n'a qu'un seul sujet, avec des flèches entre ses situations."
      ],
      reussite: "Tu les déroules un par un, sous la bougie. Le comptoir. Le lien. Le jour. Elle s'est penchée. « Un frère ? dit-elle. Je n'ai jamais eu de frère. » Elle l'a dit un peu trop lentement.",
      trouve: "On ne choisit pas un diagramme : on choisit la question."
    },
    {
      type: "ordonner", code: true,
      recit: "« Un vœu lu est un vœu perdu, dit Maître Toujours. Et vous n'en avez qu'un. » Onze heures quarante-cinq. Il faut lui montrer ce qui doit se passer. Pas ce qui s'est passé : ce qui manque.",
      demande: "Range la scène : ce qu'elle fait, ce qu'elle donne, ce qu'il fait.",
      montre: ["participant \"p : Directrice\" as P", "participant \"d : Enfant\" as D", "@"],
      morceaux: ["P -> P : deplier()", "P -> D : rendre(papier)", "D -> D : relire()"],
      intrus: [
        { t: "P -> P : deposer()", non: "La fente, le tube, le tiroir. Et dans un quart d'heure, le sceau. Surtout pas." }
      ],
      preuve: { lang: "uml", sortie: "1 | p : Directrice → p : Directrice | deplier() | pour soi\n2 | p : Directrice → d : Enfant | rendre(papier) | attend\n2.1 | d : Enfant → d : Enfant | relire() | pour soi", file: [{ messages: true }] },
      indices: [
        "On ne peut pas rendre ce qu'on n'a pas reconnu.",
        "Il ne peut pas relire ce qu'il n'a pas reçu.",
        "Elle, puis d'elle à lui, puis lui."
      ],
      reussite: "Elle regarde la feuille. Elle regarde sa main. Et elle déplie. Soixante ans de plis. « Ce n'est pas mon écriture », dit-elle. Tison répond, tout bas : « À trois ans, on ne sait pas écrire. »",
      trouve: "Une séquence peut dire ce qui s'est passé. Ou ce qui doit se passer."
    },
    {
      type: "toucher",
      recit: "Onze heures cinquante. En bas du papier, il y a un nom. Elle cherche un crayon, à tâtons. Elle fait un rond, quatre traits. Elle lève les yeux. Il est là. Il lui arrive au coude.",
      demande: "<code>relire() [auteur]</code> : qui doit le lire, à voix haute ?",
      choix: [
        { t: "Elle : c'est elle qui l'a gardé", non: "Soixante ans dans sa poche, c'est beaucoup. Mais la garde ne dit pas <code>[gardienne]</code>." },
        { t: "Lui : c'est lui qui l'a écrit", oui: true },
        { t: "Tout le monde ensemble", non: "C'est gentil. Mais la garde est fausse pour onze gardiens et un dragon." },
        { t: "Maître Toujours, puisqu'il a la bougie", non: "Il a reculé d'un pas. Lui, il n'a jamais rien écrit." }
      ],
      indices: [
        "Entre crochets, c'est la garde : l'évènement ne compte que si elle est vraie.",
        "Épargne l'a dit, un mercredi, quand on lui a enfin demandé.",
        "Qui a tenu le stylo, le jour de ses sept ans ?"
      ],
      reussite: "Elle s'accroupit. Elle lui tend le papier, à deux mains. Il le prend. Il connaît tous les papiers de cette banque, sauf celui-là. Ses lèvres bougent, et rien n'arrive encore jusqu'à nous.",
      trouve: "Une garde fausse, et l'évènement est perdu. Une garde vraie, et tout peut changer."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sa machine est par terre, entre vous. Deux états. Une seule flèche. Le premier coup de minuit part, là-haut, dans l'horloge de la gare. Il te regarde. Il te tend son crayon.",
      demande: "Dessine la flèche qui manque depuis soixante ans : quand il le relit, s'il en est l'<code>auteur</code>, il redevient <code>Suivi</code>, et se remet à <code>grandir()</code>.",
      montre: ["[*] --> Suivi", "Suivi --> Tranquille : deposer()", "@"],
      reponses: ["Tranquille --> Suivi : relire() [auteur] / grandir()"],
      faux: [
        { t: "Tranquille --> Suivi : relire() / grandir()", non: "Sans garde, n'importe qui aurait pu le lire à sa place. Personne ne l'a fait : cela ne marche pas. Il faut que ce soit l'auteur." },
        { t: "Suivi --> Tranquille : relire() [auteur] / grandir()", non: "Elle va dans l'autre sens. Celle-là existe déjà, et c'est elle qui l'a mis là." },
        { t: "Tranquille --> Suivi : relire() [auteur]", non: "Il en sort, oui. Mais il aurait sept ans pour toujours. Il manque l'effet, après la barre." },
        { t: "Tranquille --> Tranquille : relire() [auteur] / grandir()", non: "Il en sort, et il y rentre. Il a assez attendu." }
      ],
      preuve: { lang: "uml", sortie: "au départ | Suivi |\n26 mai 1968, seize heures | Tranquille |\nquelqu'un d'autre le lit | Tranquille | rien ne bouge\n26 mai 2028, minuit : il le lit | Suivi | grandir()", file: [
        { dit: "26 mai 1968, seize heures", arrive: "deposer()" },
        { dit: "quelqu'un d'autre le lit", arrive: "relire()" },
        { dit: "26 mai 2028, minuit : il le lit", arrive: "relire()", vrai: ["auteur"] }
      ] },
      indices: [
        "Une seule ligne. Elle part de l'état dont on ne sortait pas.",
        "Quand… si… alors… : un évènement, une garde, un effet.",
        "Les crochets au milieu, la barre penchée à la fin."
      ],
      reussite: "« Qu'on me laisse tranquille », lit une petite voix. C'est la première fois qu'on l'entend. Minuit finit de sonner. Elle a lâché son crayon, et elle le voit toujours. « Pot-de-Colle ? » dit-il."
    }
  ],
  fin: "Samedi matin. Tous les tiroirs sont fermés. « Il ne manque rien », dit Mlle Pie. Puis elle regarde la table : quatre tasses, et quelqu'un derrière chacune. Elle rouvre son grand livre. Elle barre le dernier mot, et elle écrit au-dessus. <em>Il ne manque personne.</em>",
  acquis: "Tu sais choisir, lire, écrire et relire les quatorze diagrammes d'UML.",
  suite: "Maître Toujours a scellé ses tiroirs, et il est reparti dans son gris. Blindé garde les plans. Le matin, il n'y a plus de bonhomme en trop. Désiré a pris deux centimètres. Sa petite sœur marche un mètre derrière lui. Depuis, elle ne l'a pas laissé tranquille une seule minute."
};
