/* Jour 25 — « Il ne manque rien », épisode 25 : stéréotype, valeur marquée, contrainte, étendre une métaclasse, changer un mot partout.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Il ne manque rien",
  titre: "Vingt-quatre fois le même mot",
  decor: "voeux-gomme",
  decorFin: "voeux-bonshommes",
  avant: "Tous les tiroirs ont été ouverts. Le sien n'y est pas. Et « Désiré, 7 », ce n'était pas un numéro : c'était son âge.",
  debut: "Samedi. Personne n'a dormi. Sur chaque plan, depuis le premier jour, il y a un mot entre chevrons, de la main de Blindé : <code>&lt;&lt;voleur>></code>. « Il n'a jamais rien volé, dit la directrice. — Et il avait sept ans », dit Tison. Blindé ne dit rien. Il cherche sa gomme.",
  but: "Donner un mot à ce que le langage ne savait pas dire.",
  etapes: [
    {
      type: "toucher",
      recit: "UML connaît des classes, des acteurs, des composants. Il ne connaît pas les enfants. « On n'avait pas de mot, dit Blindé tout bas. Alors j'ai mis celui que j'avais. »",
      demande: "Que fait-on, quand le langage n'a pas le mot ?",
      choix: [
        { t: "Une note en bas de page", non: "Personne ne lit les notes. Regarde la tienne, du premier jour : elle est sous une tasse." },
        { t: "On définit un stéréotype, qui spécialise un concept existant", oui: true },
        { t: "On invente un quinzième diagramme", non: "Et les autres banques ? Elles ne sauraient pas le lire. On ne change pas la langue, on la précise." },
        { t: "On prend le mot le plus proche", non: "C'est ce qu'on a fait. Vingt-quatre fois." }
      ],
      indices: [
        "On ne touche pas à UML : on l'étend.",
        "C'est le rôle d'un profil.",
        "Un mot nouveau, entre deux chevrons, accroché à quelque chose qui existe."
      ],
      reussite: "Un profil : on ne change pas la langue, on lui apprend un mot. Blindé taille son crayon. Il en taille un autre, à tout hasard.",
      trouve: "Un profil étend UML sans le modifier : stéréotypes, valeurs marquées, contraintes."
    },
    {
      type: "ecrire",
      recit: "On prépare le mot, au propre. Autour de la table : Mlle Pie, qui a les yeux rouges, Norbert, un petit garçon, le chien, la directrice. Chacun propose quelque chose.",
      demande: "S : un stéréotype. V : une valeur marquée. C : une contrainte. M : une métaclasse.",
      montre: ["# 1  <<enfant>>", "# 2  Class", "# 3  {age = 7}", "# 4  un enfant n'est jamais", "#    laissé tout seul"],
      reponses: ["SMVC", "S M V C", "S, M, V, C"],
      faux: [
        { t: "SMCV", non: "Entre accolades, avec un signe égal : une valeur, rangée sur un élément. L'autre est une règle, qui vaut pour tous." },
        { t: "MSVC", non: "<code>Class</code> était là avant nous : c'est le concept d'UML qu'on étend. Le mot nouveau est entre chevrons." }
      ],
      preuve: { lang: "python", dans: ["import re", "lignes = re.split(r\"# \\d  \", \"\"\"", "@", "\"\"\")[1:]", "print(\"\".join(\"S\" if l.startswith(\"<<\") else \"V\" if l.startswith(\"{\") else \"M\" if l.strip() == \"Class\" else \"C\" for l in lignes))"], sortie: "SMVC" },
      indices: [
        "Les chevrons annoncent un stéréotype.",
        "Les accolades portent une propriété et sa valeur.",
        "Une règle se reconnaît à « jamais », ou à « toujours »."
      ],
      reussite: "« Jamais laissé tout seul », relit la directrice. On a écrit la règle. Puis on regarde le hall, vide. Enfin, presque vide.",
      trouve: "<code>&lt;&lt;mot>></code>, <code>{propriété = valeur}</code>, et une règle à respecter."
    },
    {
      type: "toucher", code: true,
      recit: "Le mot nouveau doit s'accrocher à quelque chose de connu. Il étend <code>Class</code>, et il apporte sa propriété : un âge.",
      demande: "Dans quel sens va l'extension ?",
      montre: ["class Class <<metaclass>>", "class enfant <<stereotype>> {", "  age : Integer", "}", "@"],
      choix: [
        { t: "Class -up-|> enfant", non: "Toutes les classes du monde deviendraient des enfants. Tison trouve l'idée intéressante. Non." },
        { t: "enfant ..> Class", non: "Il en a besoin, c'est vrai. Mais ici, il l'étend : une pointe triangulaire." },
        { t: "enfant -up-|> Class", oui: true }
      ],
      preuve: { lang: "uml", file: [
        { dit: "un enfant étend Class", est: ["enfant", "Class"] },
        { dit: "Class étend enfant", est: ["Class", "enfant"], non: true },
        { dit: "un enfant a un âge", a: "enfant.age" }
      ] },
      indices: [
        "On part du mot nouveau.",
        "La pointe touche ce qui existait déjà.",
        "Même sens que « est un »."
      ],
      reussite: "Du stéréotype vers la métaclasse. Le mot existe, maintenant. On peut s'en servir partout. Blindé demande à être celui qui l'écrit.",
      trouve: "Extension : du stéréotype vers la métaclasse, pointe triangulaire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence à zéro, sur une feuille propre. Le mot, sa propriété, ce qu'il étend. Et lui, dessous, avec le bon mot devant, cette fois.",
      demande: "Écris le stéréotype <code>enfant</code>, avec <code>age</code>, un entier. Puis son extension. Puis la classe <code>Desire</code>, marquée <code>&lt;&lt;enfant>></code>.",
      montre: ["class Class <<metaclass>>", "@"],
      reponses: ["class enfant <<stereotype>> {\n  age : Integer\n}\nenfant -up-|> Class\nclass Desire <<enfant>>"],
      faux: [
        { t: "class enfant <<stereotype>> {\n  age : Integer\n}\nenfant -up-|> Class\nclass Desire <<voleur>>", non: "La main a glissé. Vingt-quatre jours d'habitude. Gomme, et recommence." },
        { t: "class enfant <<stereotype>> {\n  age : Integer\n}\nclass Desire <<enfant>>", non: "Le mot flotte : il ne s'accroche à rien de connu. Il manque l'extension." },
        { t: "class enfant <<stereotype>>\nenfant -up-|> Class\nclass Desire <<enfant>>", non: "Et son âge ? C'est ce qu'il avait écrit lui-même, à côté de son nom." },
        { t: "class enfant <<stereotype>> {\n  age : Integer\n}\nenfant -up-|> Class\nclass Desire", non: "Le mot existe, mais on ne le lui a pas donné." }
      ],
      preuve: { lang: "uml", sortie: "un enfant étend Class | ✓\nenfant, c'est un… | «stereotype»\nce qu'il apporte | age : Integer\net lui, qu'est-ce qu'il est ? | «enfant»", file: [
        { dit: "un enfant étend Class", est: ["enfant", "Class"] },
        { dit: "enfant, c'est un…", nature: "enfant" },
        { dit: "ce qu'il apporte", types: "enfant" },
        { dit: "et lui, qu'est-ce qu'il est ?", nature: "Desire" }
      ] },
      indices: [
        "Trois morceaux : le mot, sa flèche, puis lui.",
        "Le mot se déclare comme une classe, avec <code>&lt;&lt;stereotype>></code> et ses accolades.",
        "Pour lui, une seule ligne : son nom, puis le mot entre chevrons."
      ],
      reussite: "<em>Et lui, qu'est-ce qu'il est ?</em> Un enfant. Blindé lit la réponse à voix haute. Il se met en boule. Cette fois, on ne lui dit pas de se dépêcher."
    }
  ],
  fin: "L'après-midi, il gomme. Vingt-quatre feuilles, vingt-quatre fois. Il tire la langue. Il écrit <em>enfant</em> à la place, de sa plus belle écriture. Puis il recule, pour voir. « Il y a un petit bonhomme sur chacune, dit-il. — C'est de la notation. — Non, dit Blindé. Un par jour. »",
  acquis: "Tu sais étendre UML avec un mot à toi, sans rien casser.",
  suite: "« Sept ans, dit la directrice. Et il est ici toutes les nuits, et tous les jours, puisqu'il dessine. On l'aurait vu ! » Blindé relit ses rapports : rien à signaler. « Alors étalez tout par terre, dis-tu. Tous les plans, l'un sur l'autre. On va chercher ce qui ne colle pas. »"
};
