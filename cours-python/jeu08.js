/* Leçon 8 — « La Ville qui mue », épisode 8 : return et l'appel, la fonction qui rend None, la variable locale, def à écrire.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Ville qui mue",
  titre: "Elle parle en dormant",
  decor: "loge",
  avant: "Au sommet de Lovée, un clou haut comme un clocher tient la ville. Quand Tison s'y est appuyé, Vipérine a crié, vingt quartiers plus bas.",
  debut: "Minuit. Dans la loge, Vipérine ronfle, le lorgnon de travers. Et tout à coup, une voix immense, grave, sort de sa bouche minuscule. « def… étirer… » Les murs craquent en mesure. Tison se cache derrière toi. Ficelle a sorti son carnet, et elle écrit tout.",
  but: "Comprends les formules qu'elle dit en dormant.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première formule. Elle lui donne un nom, puis elle s'en sert deux fois. Chaque fois, dehors, une rue gémit.",
      demande: "Que vaut la rue, à la fin ?",
      montre: ["def etirer(rue):", "    return rue + 1", "", "a = etirer(2100)", "b = etirer(a)", "print(b)"],
      reponses: ["2102"],
      faux: [
        { t: "2101", non: "Ça, c'est <code>a</code>. Et <code>a</code> est repassé dans la formule." },
        { t: "2100", non: "La fonction rend un pas de plus que ce qu'on lui donne." },
        { t: "rue + 1", non: "<code>rue</code> prend la valeur qu'on donne à l'appel. On calcule, puis on rend le résultat." }
      ],
      preuve: { lang: "python" },
      indices: [
        "Une fonction reçoit une valeur, et en rend une autre.",
        "Au premier appel, <code>rue</code> vaut 2100.",
        "Ce que rend le premier appel sert au second."
      ],
      reussite: "Un pas, puis un autre. « C'est elle qui fait pousser la ville ? » souffle Tison. « Non, dit Ficelle. Elle répète. Comme quelqu'un qui rêve qu'il s'étire. »",
      trouve: "Une fonction rend un résultat, qu'on peut lui redonner."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième formule. Celle-là gratte quelque chose, longtemps, contre la pierre. Puis Vipérine demande ce que ça a rapporté.",
      demande: "Qu'est-ce qui s'affiche ?",
      montre: ["def gratter(n):", "    print(\"crr\" * n)", "", "gain = gratter(2)", "print(gain)"],
      reponses: ["crrcrr\nNone"],
      faux: [
        { t: "crrcrr", non: "Il y a un second <code>print</code>. Que contient <code>gain</code>, si la fonction ne rend rien ?" },
        { t: "crrcrr\ncrrcrr", non: "Afficher n'est pas rendre. Il n'y a aucun <code>return</code> dans cette fonction." },
        { t: "crrcrr\n2", non: "2, c'est ce qu'on lui a donné, pas ce qu'elle rend." },
        { t: "crr crr\nNone", non: "Répéter un texte le recolle à lui-même, sans espace." }
      ],
      preuve: { lang: "python" },
      indices: [
        "La fonction affiche. Est-ce qu'elle rend quelque chose ?",
        "Sans <code>return</code>, une fonction rend quand même une valeur, la même pour toutes.",
        "Python a un mot pour « rien », avec une majuscule."
      ],
      reussite: "<code>None</code>. Rien. « Ça gratte, et ça ne sert à rien », soupire la grande voix. On dirait quelqu'un qui n'arrive pas à atteindre son dos.",
      trouve: "Sans <code>return</code>, une fonction rend <code>None</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Troisième formule. Cette fois, la voix se met à trembler. Quelque chose est dit, à l'intérieur. Mais au moment de le répéter dehors, tout se bloque.",
      demande: "Touche la ligne qui arrête tout.",
      choix: [
        { t: "def rever():", non: "Donner un nom à une formule ne fait de mal à personne." },
        { t: "    secret = \"le clou\"", non: "Ici, dans la fonction, tout va bien. Le secret est bien rangé." },
        { t: "    return 3", non: "Elle rend 3, sans histoire. Et le reste s'efface." },
        { t: "rever()", non: "L'appel se passe bien. La fonction fait son travail, et se referme." },
        { t: "print(secret)", oui: true }
      ],
      preuve: { lang: "python", refuse: true },
      indices: [
        "Regarde où naît chaque variable.",
        "Ce qui est créé dans une fonction disparaît avec elle.",
        "Quelle ligne cherche, dehors, quelque chose qui n'existait que dedans ?"
      ],
      reussite: "Dehors, le secret n'existe pas. Vipérine se réveille en sursaut. « J'ai dit quelque chose ? » Elle ne s'en souvient pas. Ce qui se dit là-dedans reste là-dedans.",
      trouve: "Une variable née dans une fonction n'en sort pas. Seul <code>return</code> passe la porte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle se rendort, et ça recommence, plus fort. Un volet s'arrache. « Il faut une formule à nous, dit Ficelle. Une douce. »",
      demande: "Écris la fonction <code>bercer</code> : elle reçoit <code>nom</code>, et rend le texte <strong>Dors, </strong> suivi du nom.",
      reponses: ["def bercer(nom):\n    return f\"Dors, {nom}\"", "def bercer(nom):\n    return \"Dors, \" + nom"],
      faux: [
        { t: "def bercer(nom):\n    print(f\"Dors, {nom}\")", non: "Elle l'affiche, mais elle ne le rend pas. Et on récupère… rien du tout." },
        { t: "def bercer():\n    return f\"Dors, {nom}\"", non: "À qui parle-t-elle ? La fonction doit recevoir <code>nom</code>, entre les parenthèses." },
        { t: "def bercer(nom)\n    return f\"Dors, {nom}\"" },
        { t: "def bercer(nom):\n    return \"Dors, nom\"", non: "Tout le monde s'appellerait « nom ». Il faut sa valeur." }
      ],
      preuve: { lang: "python", dans: ["@", "", "print(bercer(\"Vipérine\"))", "print(bercer(\"Tison\"))"], sortie: "Dors, Vipérine\nDors, Tison" },
      indices: [
        "Deux lignes : la première annonce la fonction, la seconde rend le texte.",
        "<code>def</code>, le nom, les parenthèses, et deux points.",
        "La ligne décalée commence par <code>return</code>."
      ],
      reussite: "« Dors, Vipérine. » La grande voix descend, s'adoucit, s'éteint. Et dans toute la ville, d'un seul coup, les murs arrêtent de craquer. (Tison dort aussi.)"
    }
  ],
  fin: "Au matin, elle s'étire, toute fraîche. « Quelle bonne nuit ! J'ai rêvé que je portais un chandail trop petit. » Personne ne dit rien. Ficelle a rempli quatre pages. Mais les dernières phrases sont en morceaux, à l'envers, collées n'importe comment. Comme au dos des murs.",
  acquis: "Tu sais écrire une fonction, lui donner une valeur, et récupérer ce qu'elle rend.",
  suite: "Depuis le premier jour, la ville pèle, et chaque lambeau porte des lettres. Personne n'a jamais pensé à les recoller dans le bon sens."
};
