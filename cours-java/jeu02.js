/* Leçon 2 — « Le Golem », épisode 2 : choisir un type, ranger une valeur, suivre une variable, verrouiller une constante.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Les casiers vides",
  decor: "vallee",
  avant: "Tu as rendu la voix à Basalte, le golem du pont. Mais on lui a aussi pris la mémoire : ses casiers sont vides.",
  debut: "Le pont franchi, la vallée s'ouvre : cinq pics gris, et au milieu, des centaines de dragons endormis. Basalte les regarde sans les reconnaître. « Qui sont-ils ? Qui suis-je ? » Sur sa tempe, une rangée de casiers. Chacun attend un type, un nom, une valeur. Le dernier fait un petit bruit : tic, tac.",
  but: "Remplis les casiers de Basalte, et découvre lequel fait tic, tac.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Cinq souvenirs traînent dans la poussière, au pied du pont. Quatre sont à lui. Le cinquième est mal taillé : Java le refusera, et toute sa mémoire avec.",
      demande: "Touche le souvenir qui ne compile pas.",
      choix: [
        { t: "int age = 1000;", non: "Un nombre entier dans un <code>int</code> : ce souvenir est vrai." },
        { t: "double poids = 812.5;", non: "Un nombre à virgule dans un <code>double</code> : ce souvenir est vrai." },
        { t: "boolean reveille = true;", non: "<code>true</code>, sans guillemets, dans un <code>boolean</code> : ce souvenir est vrai." },
        { t: "char initiale = \"B\";", oui: true },
        { t: "String nom = \"Basalte\";", non: "Du texte entre guillemets, et <code>String</code> avec sa majuscule : ce souvenir est vrai." }
      ],
      preuve: { lang: "java", refuse: true },
      indices: [
        "Compare chaque valeur avec le type écrit devant.",
        "Un des casiers n'accepte qu'un seul signe, et ce signe a sa façon à lui de s'écrire.",
        "Apostrophes pour un seul caractère, guillemets pour du texte."
      ],
      reussite: "Un <code>char</code> s'écrit <code>'B'</code>, entre apostrophes. Le faux tombe en poussière. Les vrais se rangent tout seuls. « Basalte. Mille ans. Huit cent douze tonnes et demie », récite le golem, émerveillé.",
      trouve: "Basalte a mille ans, et se souvient de son nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Je gardais des dragons. Combien ? » Tison part les compter en volant, se perd, recommence, et revient essoufflé. « Trois cent quarante ! » Il ajoute : « Tous plus petits que moi. »",
      demande: "Crée la variable <code>dragons</code>, un entier, et range 340 dedans.",
      montre: ["@", "System.out.println(\"Je garde \" + dragons + \" dragons.\");"],
      reponses: ["int dragons = 340;"],
      faux: [
        { t: "dragons = 340;", non: "Un casier sans étiquette ? Java veut savoir ce qu'il a le droit de contenir : le type vient d'abord." },
        { t: "int dragons = \"340\";", non: "Entre guillemets, 340 devient du texte. Il ne rentre pas dans un casier d'entiers." },
        { t: "double dragons = 340;", non: "« Je garde 340.0 dragons. » Tison cherche partout le dixième de dragon. On compte en entiers." },
        { t: "String dragons = \"340\";", non: "Il les dirait, mais il ne pourrait jamais les compter : c'est du texte.", marche: true },
        { t: "int dragons == 340;", non: "<code>==</code> compare. Pour ranger une valeur, un seul <code>=</code> suffit." }
      ],
      preuve: { lang: "java", sortie: "Je garde 340 dragons." },
      indices: [
        "Trois choses, dans l'ordre : le type, le nom, la valeur.",
        "Un nombre entier se range dans un <code>int</code>.",
        "Le type, le nom, un seul signe égal, le nombre, et le point-virgule."
      ],
      reussite: "« Trois cent quarante », répète Basalte. Il le dit doucement, comme on dit un prénom. Dans le casier, le nombre se met à luire.",
      trouve: "340 dragons dorment dans la vallée."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Tic, tac. Le dernier casier n'est pas un souvenir : c'est un compte à rebours. Quelqu'un l'a lancé il y a très longtemps, et il tourne encore.",
      demande: "Qu'affichera ce programme ? Écris les deux lignes.",
      montre: ["int jours = 30;", "int depart = jours;", "jours = jours - 1;", "System.out.println(\"Restent : \" + jours);", "System.out.println(\"Au départ : \" + depart);"],
      reponses: ["Restent : 29\nAu départ : 30"],
      faux: [
        { t: "Restent : 29\nAu départ : 29", non: "<code>depart</code> a reçu une copie de la valeur. Changer <code>jours</code> après coup ne le touche pas." },
        { t: "Restent : 30\nAu départ : 30", non: "La troisième ligne range 29 dans <code>jours</code> : l'ancienne valeur est écrasée." },
        { t: "Restent : jours\nAu départ : depart", non: "Sans guillemets, ce n'est pas le mot qui s'affiche, c'est ce qu'il y a dans le casier." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Suis les casiers un par un, ligne après ligne, et note leur contenu.",
        "<code>int depart = jours;</code> copie la valeur du moment. Rien de plus.",
        "Au moment de la copie, <code>jours</code> vaut encore 30. Il change juste après."
      ],
      reussite: "Sous tes yeux, le nombre passe à 29. Basalte pose une main sur sa tempe. « Quelque chose arrive au bout. Je l'ai su. Je ne le sais plus. »",
      trouve: "Un compte à rebours tourne : il reste 29 jours."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un frôlement. La main grise est revenue, tout près du casier des dragons. « Pas celui-là ! crie Tison. Ferme-le à clé ! »",
      demande: "Verrouille le nombre de dragons dans une constante entière, nommée <code>DRAGONS</code>.",
      montre: ["@", "System.out.println(DRAGONS + \" dragons, et personne n'y touche.\");"],
      reponses: ["final int DRAGONS = 340;"],
      faux: [
        { t: "int DRAGONS = 340;", non: "Rangé, oui. Verrouillé, non : la main grise peut encore changer le nombre. Il manque un mot devant.", marche: true },
        { t: "final DRAGONS = 340;", non: "Le verrou est là. Mais un casier a toujours besoin de son type." },
        { t: "const int DRAGONS = 340;", non: "<code>const</code> sert dans d'autres langages. En Java, le verrou porte un autre nom." },
        { t: "final int DRAGONS = 29;", non: "Ça, ce sont les jours qui restent. Relis ton carnet : combien de dragons ?" },
        { t: "final int dragons = 340;", non: "Une constante s'écrit en majuscules : <code>DRAGONS</code>. C'est ce nom que le programme cherche." }
      ],
      preuve: { lang: "java", sortie: "340 dragons, et personne n'y touche." },
      indices: [
        "Le nombre est dans ton carnet. Il te manque un verrou.",
        "En Java, ce verrou est un mot de cinq lettres, placé tout devant.",
        "<code>final</code>, puis le type, le nom en majuscules, et la valeur."
      ],
      reussite: "La main grise écrit <code>DRAGONS = 0;</code>… et Java refuse. Elle reste là une seconde, immobile, comme étonnée. Puis elle recule dans le noir."
    }
  ],
  fin: "Basalte sait son nom, son âge, et combien de vies il garde. Il s'assoit au bord de la vallée, et la montagne tremble. Tison s'installe sur son épaule comme s'il était chez lui. Autour de vous, les cinq pics montent vers la lune, gris et silencieux.",
  acquis: "Tu sais choisir un type, ranger une valeur, la suivre, et verrouiller une constante.",
  suite: "« Il faut les nourrir, dit Basalte. Une braise par nuit, pour chacun. À partager entre quarante nids. Donc… » Il lève un doigt. Puis un autre. Puis il les regarde tous, affolé. Il a les nombres. Il ne sait plus compter avec."
};
