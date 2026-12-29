/* Leçon 27 — « Le Golem », épisode 27 : une String ne change pas, insert, reverse et deleteCharAt, append dans une boucle.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Ce qui ne change pas",
  decor: "coeur",
  avant: "La main n'est pas cruelle : la fin de sa phrase s'est cassée, et elle ne sait plus que serrer. Mais son ordre est gravé dans un cristal inaltérable.",
  debut: "Grès y casse un burin, puis un deuxième, puis un doigt, qu'il range dans sa poche. « On ne corrige pas un livre déjà imprimé, dit Éclat. On en imprime un autre. » Il a quinze jours. Il commence à faire un peu peur à tout le monde.",
  but: "Compose l'ordre complet, pour le mettre à la place de l'ancien.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "« Regardez », dit Éclat. Il essaie deux façons de changer un mot gravé. La première ne laisse aucune trace. La seconde, si.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["String ordre = \"serrez\";", "ordre.toUpperCase();", "System.out.println(ordre);", "ordre = ordre + \", puis ouvrez\";", "System.out.println(ordre);"],
      reponses: ["serrez\nserrez, puis ouvrez"],
      faux: [
        { t: "SERREZ\nSERREZ, puis ouvrez", non: "<code>toUpperCase</code> a fabriqué un nouveau texte, et personne ne l'a gardé." },
        { t: "serrez\nserrez", non: "La seconde fois, il y a un <code>=</code> : le nouveau texte est rangé dans <code>ordre</code>." },
        { t: "serrez\n, puis ouvrez", non: "On ajoute à la suite : le début est toujours là." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Une <code>String</code> ne change jamais. Ses méthodes en rendent une autre.",
        "Cherche le <code>=</code>. Sans lui, le nouveau texte est perdu.",
        "La première fois, rien n'a bougé. La seconde, la suite s'est ajoutée."
      ],
      reussite: "Le cristal n'a pas bougé. C'est l'étiquette qu'on a décrochée, pour l'accrocher à un cristal tout neuf. Grès récupère son doigt. « Fallait le dire », marmonne-t-il.",
      trouve: "On ne change pas une <code>String</code> : on en accroche une autre avec <code>=</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Pour composer, il faut de la matière molle. Ardoise apporte une plaque d'argile : on y ajoute, on y glisse, on y efface à volonté. Un mot y est déjà. Il manque ce qui vient devant.",
      demande: "Quelle ligne donne « SERREZ-LES BIEN » ?",
      montre: ["StringBuilder plaque = new StringBuilder(\"BIEN\");", "@", "System.out.println(plaque);"],
      choix: [
        { t: "plaque.append(\"SERREZ-LES \");", non: "« BIENSERREZ-LES » : <code>append</code> ajoute à la fin. Il faut entrer par le début." },
        { t: "plaque.insert(0, \"SERREZ-LES \");", oui: true },
        { t: "plaque.insert(\"SERREZ-LES \", 0);", non: "D'abord la place, ensuite le texte. Java les attend dans cet ordre." },
        { t: "plaque = \"SERREZ-LES \" + plaque;", non: "À droite, tu obtiens une <code>String</code>. Ça ne rentre pas dans une plaque d'argile." }
      ],
      preuve: { lang: "java", sortie: "SERREZ-LES BIEN" },
      indices: [
        "Ajouter à la fin, ou glisser quelque part : ce n'est pas la même méthode.",
        "« Insérer » a besoin d'un numéro de place.",
        "Le tout début porte le numéro 0."
      ],
      reussite: "L'argile s'écarte, et laisse passer les mots. Ardoise lisse la plaque du plat de la main. Elle a l'air presque contente.",
      trouve: "<code>append</code> ajoute à la fin, <code>insert(0, …)</code> au début."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La pierre des Sculpteurs se lit à l'envers : il faudra retourner la phrase. Quartz s'entraîne sur le dernier mot, en rate une lettre, et se rattrape comme il peut.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["StringBuilder mot = new StringBuilder(\"PARTIR\");", "mot.reverse();", "System.out.println(mot);", "mot.deleteCharAt(0).append(\"!\");", "System.out.println(mot);", "System.out.println(mot.length());"],
      reponses: ["RITRAP\nITRAP!\n6"],
      faux: [
        { t: "PARTIR\nARTIR!\n6", non: "Un <code>StringBuilder</code> n'est pas une <code>String</code> : <code>reverse()</code> le change sur place, sans <code>=</code>." },
        { t: "RITRAP\nRITRA!\n6", non: "La place 0, c'est la première lettre, pas la dernière." },
        { t: "RITRAP\nITRAP!\n7", non: "Une lettre en moins, un point d'exclamation en plus. Recompte." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Ici, tout se passe sur place : chaque méthode modifie <code>mot</code>.",
        "Retourne le mot, enlève sa première lettre, ajoute le point d'exclamation.",
        "Six lettres, moins une, plus un signe."
      ],
      reussite: "« RITRAP », lit Quartz, ravi. Tison le répète toute la soirée. C'est devenu un cri de guerre, et personne n'a le cœur de lui demander d'arrêter.",
      trouve: "Un <code>StringBuilder</code> change sur place."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Cinq mots, dans l'ordre, sur une seule plaque. Pas question d'en fabriquer une nouvelle à chaque mot : l'argile manque, et la lumière bat de plus en plus vite.",
      demande: "Parcours <code>mots</code> avec un for-each et <code>mot</code>. Ajoute chaque mot à <code>plaque</code>, puis une espace.",
      montre: ["// mots : SERREZ-LES, BIEN, PUIS, LAISSEZ-LES, PARTIR", "StringBuilder plaque = new StringBuilder();", "@", "String ordre = plaque.toString();"],
      reponses: ["for (String mot : mots) {\n    plaque.append(mot).append(\" \");\n}", "for (String mot : mots) plaque.append(mot).append(\" \");", "for (String mot : mots) {\n    plaque.append(mot);\n    plaque.append(\" \");\n}", "for (String mot : mots) {\n    plaque.append(mot + \" \");\n}"],
      faux: [
        { t: "for (String mot : mots) {\n    plaque.append(mot);\n}", non: "« SERREZ-LESBIENPUIS… » Les mots se marchent dessus. Il manque les espaces." },
        { t: "for (String mot : mots) {\n    plaque = plaque + mot + \" \";\n}", non: "Une <code>String</code> neuve à chaque tour, et elle ne rentre pas dans <code>plaque</code>. L'argile a sa propre méthode." },
        { t: "for (String mot : mots) {\n    plaque.insert(0, mot).append(\" \");\n}", non: "En entrant toujours par le début, le dernier mot se retrouve devant." },
        { t: "for (String mot : mots) {\n    plaque.append(\"mot\").append(\" \");\n}", non: "Entre guillemets, tu graves cinq fois le mot « mot »." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "SERREZ-LES BIEN PUIS LAISSEZ-LES PARTIR", dans: ["String[] mots = {\"SERREZ-LES\", \"BIEN\", \"PUIS\", \"LAISSEZ-LES\", \"PARTIR\"};", "@", "System.out.println(ordre);"] },
      indices: [
        "Une boucle sur les mots, et dans la boucle, on ajoute à la plaque.",
        "<code>append</code> rend la plaque : on peut en accrocher un second derrière.",
        "<code>for (String mot : mots) {</code>, puis <code>plaque.append(…).append(…);</code>"
      ],
      reussite: "La phrase est entière, pour la première fois depuis mille ans. Personne n'ose souffler dessus. L'argile durcit, devient transparente, et se met à battre, elle aussi."
    }
  ],
  fin: "Un cristal tout neuf, à peine plus gros que Tison. Il ne reste qu'à décrocher l'ancien : un seul signe, <code>=</code>. Basalte soulève le nouveau, le tient devant la lumière. Puis, très lentement, il le repose. « Et si on se trompait ? » dit-il.",
  acquis: "Tu sais pourquoi un texte ne change jamais, et comment en composer un long sans rien gâcher.",
  suite: "Une lettre de travers, et la main ne serre plus : elle broie. On n'essaie pas ça sur trois cent quarante vies. « Il nous faudrait une main plus petite », dit Éclat. Il regarde la sienne. Puis il regarde vers l'atelier, et ses moules. « Pour essayer. Pour de faux. »"
};
