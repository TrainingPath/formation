/* Leçon 5 — « La Ville qui mue », épisode 5 : if, elif, else, l'ordre des seuils, le texte vide qui vaut faux.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Qu'est-ce qu'un monstre ?",
  decor: "loge",
  avant: "Sous Lovée, quelque chose de très grand et de très poli dit qu'il manque de place. Le bourgmestre a fait venir quelqu'un.",
  debut: "« Hallebarde. Douze monstres percés. » Sa lance s'appelle Pardon : c'est ce qu'elle dit en frappant. Elle déplie une page usée, tout en conditions. « Un monstre, c'est écrit là. Je vérifie. Si c'est vrai, je perce. » Vipérine a tiré son rideau. On ne voit plus qu'un bout de lorgnon.",
  but: "Lis la page de Hallebarde, et vois qui elle appelle un monstre.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Elle essaie sa page sur ce qui pousse sous la ville. Vipérine lit, d'une voix toute petite, une condition après l'autre.",
      demande: "Que dit la page ?",
      montre: ["taille = 2537", "if taille > 5:", "    print(\"gros\")", "elif taille > 100:", "    print(\"énorme\")", "else:", "    print(\"petit\")"],
      reponses: ["gros"],
      faux: [
        { t: "énorme", non: "2537 est déjà plus grand que 5. Dès qu'une condition est vraie, on s'arrête là." },
        { t: "gros\nénorme", non: "Une seule branche s'exécute : la première qui est vraie." },
        { t: "petit", non: "<code>else</code> ne sert que si aucune des conditions n'est vraie." }
      ],
      preuve: { lang: "python" },
      indices: [
        "On teste les conditions dans l'ordre, de haut en bas.",
        "La première qui est vraie gagne, et on saute toutes les autres.",
        "2537 est-il plus grand que 5 ?"
      ],
      reussite: "« Gros ? C'est tout ? » Hallebarde relit sa page. « Douze ans que je dis « gros », murmure-t-elle. Je n'ai jamais atteint la deuxième ligne. »",
      trouve: "La première condition vraie gagne. L'ordre des seuils compte."
    },
    {
      type: "ordonner", code: true,
      recit: "Elle secoue la page, et les lignes tombent par terre. « Remettez-les, dit-elle. Dans un ordre qui serve à quelque chose. »",
      demande: "Remets les lignes en place : au-dessus de 100, énorme ; au-dessus de 5, gros ; sinon, petit.",
      morceaux: ["if taille > 100:", "    print(\"énorme\")", "elif taille > 5:", "    print(\"gros\")", "else:", "    print(\"petit\")"],
      preuve: { lang: "python", dans: ["for taille in [2537, 40, 2]:", "    print(taille, \"pas\", end=\" : \")", "    @"], sortie: "2537 pas : énorme\n40 pas : gros\n2 pas : petit" },
      indices: [
        "Une cascade commence toujours par <code>if</code>, et finit par <code>else</code>.",
        "Du plus grand seuil au plus petit.",
        "Sous chaque condition, une ligne décalée : le mot qui va avec."
      ],
      reussite: "Énorme, gros, petit. « Et elle ? » demande Hallebarde en montrant le rideau. « Petite, dit Vipérine. Toute petite. Demandez à n'importe qui. »",
      trouve: "Une cascade va du plus grand seuil au plus petit."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "La dernière ligne de la page est soulignée trois fois. Hallebarde pose la question au tuyau. En bas, on ne répond rien. Pas un mot.",
      demande: "La réponse est vide. Qu'est-ce qui s'affiche ?",
      montre: ["nom = input(\"Ton nom ? \")", "if nom:", "    print(\"On ne perce pas\", nom)", "else:", "    print(\"Sans nom : on perce\")"],
      reponses: ["Sans nom : on perce"],
      faux: [
        { t: "On ne perce pas", non: "Un texte vide compte pour faux. On ne passe donc pas par la première branche." },
        { t: "On ne perce pas\nSans nom : on perce", non: "C'est l'un ou l'autre, jamais les deux." }
      ],
      preuve: { lang: "python", entree: "\n" },
      indices: [
        "Ici, <code>nom</code> contient un texte vide.",
        "Dans un <code>if</code>, un texte vide compte pour faux.",
        "Si c'est faux, on va dans la branche <code>else</code>."
      ],
      reussite: "« Pas de nom, dit Hallebarde. C'est la seule règle qui compte. On ne perce jamais quelqu'un qui a un nom. » Elle passe un chiffon sur Pardon.",
      trouve: "Hallebarde ne perce pas ce qui a un nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Votre page perce trop vite », dit Ficelle. Hallebarde réfléchit. Avec un casque, ça résonne. « Écrivez-m'en une autre. Trois réponses, pas deux. »",
      demande: "Si <code>danger</code> dépasse 10, affiche <strong>percer</strong>. Sinon, s'il dépasse 5, <strong>surveiller</strong>. Sinon, <strong>laisser dormir</strong>.",
      reponses: ["if danger > 10:\n    print(\"percer\")\nelif danger > 5:\n    print(\"surveiller\")\nelse:\n    print(\"laisser dormir\")"],
      faux: [
        { t: "if danger > 5:\n    print(\"surveiller\")\nelif danger > 10:\n    print(\"percer\")\nelse:\n    print(\"laisser dormir\")", non: "12 dépasse déjà 5 : on s'arrête à la première ligne. Commence par le plus grand seuil." },
        { t: "if danger > 10:\n    print(\"percer\")\nelse if danger > 5:\n    print(\"surveiller\")\nelse:\n    print(\"laisser dormir\")", non: "En Python, « sinon si » s'écrit en un seul mot, plus court." },
        { t: "if danger > 10\n    print(\"percer\")\nelif danger > 5\n    print(\"surveiller\")\nelse\n    print(\"laisser dormir\")" },
        { t: "if danger >= 10:\n    print(\"percer\")\nelif danger >= 5:\n    print(\"surveiller\")\nelse:\n    print(\"laisser dormir\")", non: "« Dépasse 10 » : 10 lui-même ne suffit pas." }
      ],
      preuve: { lang: "python", dans: ["for danger in [12, 10, 7, 5, 1]:", "    print(danger, end=\" : \")", "    @"], sortie: "12 : percer\n10 : surveiller\n7 : surveiller\n5 : laisser dormir\n1 : laisser dormir" },
      indices: [
        "Trois branches : <code>if</code>, <code>elif</code>, <code>else</code>.",
        "Chacune finit par deux points, et la ligne d'après est décalée.",
        "On commence par le seuil de 10, puis celui de 5. <code>else</code> n'a pas de condition."
      ],
      reussite: "« Laisser dormir », relit Hallebarde. Elle n'avait jamais pensé à cette réponse-là. Elle la souligne. Une fois, tout doucement."
    }
  ],
  fin: "« Et où dort-il ? » demande-t-elle. « Partout », dit le bourgmestre. Elle regarde les murs, les pavés, le ciel. Puis le rideau, qui tremble. « N'aie pas peur, petite. Je suis là pour te protéger. » « Merci », dit Vipérine. Et elle éternue. Au quartier 15, un balcon se décroche.",
  acquis: "Tu sais faire choisir un programme, avec autant de branches qu'il en faut.",
  suite: "« Je ferai la ronde, dit Hallebarde. Tous les quartiers, chaque nuit. » Il y en a vingt et un, numérotés à partir de zéro. Et elle déteste se répéter."
};
