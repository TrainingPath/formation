/* Leçon 21 — « Le Golem », épisode 21 : écrire une lambda, Predicate et Function, le corps entre accolades, forEach.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Des gestes en cadeau",
  decor: "atelier",
  decorFin: "vallee3",
  avant: "Trente dragons sont réveillés, trois cent huit dorment encore. Chacun a son geste à lui, et il n'y a pas assez de mains.",
  debut: "Ronfleur, il faut le chatouiller sous l'aile gauche. Griselle, lui fredonner une berceuse à l'envers. Vieux-Cuivre, lui parler d'argent. Il n'y a que toi pour savoir tout ça, et tu n'as que deux mains. « Donne-nous les gestes, dit Éclat. Pas l'explication. Le geste. Dans une boîte. »",
  but: "Mets tes gestes en boîte, et distribue-les à tout le monde.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Une boîte à geste, c'est une promesse : on y met un nom, il en sort ce qui se passe. Éclat a déjà cloué la boîte. Elle est vide.",
      demande: "Crée <code>souffler</code>, un <code>Geste</code> : une lambda qui, d'un <code>nom</code>, fait <code>nom + \" éternue\"</code>.",
      montre: ["interface Geste {", "    String faire(String nom);", "}", "@", "System.out.println(souffler.faire(\"Suie\"));"],
      reponses: ["Geste souffler = nom -> nom + \" éternue\";", "Geste souffler = (nom) -> nom + \" éternue\";", "Geste souffler = (String nom) -> nom + \" éternue\";"],
      faux: [
        { t: "Geste souffler = nom -> return nom + \" éternue\";", non: "Une expression toute seule se passe de <code>return</code>. Il ne revient qu'avec des accolades." },
        { t: "Geste souffler = nom + \" éternue\";", non: "Quel <code>nom</code> ? Sans la flèche, Java cherche une variable qui n'existe pas." },
        { t: "Geste souffler = nom => nom + \" éternue\";", non: "Presque la bonne flèche. En Java, elle a un corps mince : un tiret, un chevron." },
        { t: "souffler = nom -> nom + \" éternue\";", non: "Et le type ? Sans lui, <code>souffler</code> n'a jamais été déclaré." }
      ],
      preuve: { lang: "java", sortie: "Suie éternue" },
      indices: [
        "Le type, le nom, <code>=</code>, puis ce qui entre, une flèche, ce qui sort.",
        "Ce qui entre s'appelle <code>nom</code>. La flèche se dessine <code>-></code>.",
        "Pas d'accolades, pas de <code>return</code> : juste l'expression, et le point-virgule."
      ],
      reussite: "Éclat ouvre la boîte sous le nez de Suie, qui passait par là. Elle éternue, et repeint le mur en noir. « Ça marche », conclut Éclat.",
      trouve: "Une lambda : ce qui entre, une flèche, ce qui sort."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Sur une étagère, des boîtes toutes faites. Une qui teste, une qui transforme. Éclat les secoue contre son oreille pour deviner ce qu'il y a dedans.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["Predicate<String> court = nom -> nom.length() < 5;", "Function<String, Integer> taille = nom -> nom.length();", "System.out.println(court.test(\"Suie\"));", "System.out.println(court.test(\"Ronfleur\"));", "System.out.println(taille.apply(\"Griselle\"));"],
      reponses: ["true\nfalse\n8"],
      faux: [
        { t: "Suie\nRonfleur\n8", non: "Un <code>Predicate</code> ne rend pas ce qu'on lui donne : il répond vrai ou faux." },
        { t: "true\ntrue\n8", non: "Compte les lettres de Ronfleur. Il en a plus de cinq." },
        { t: "true\nfalse\n7", non: "Recompte les lettres de Griselle, une par une." },
        { t: "false\ntrue\n8", non: "À l'envers. Le test demande : a-t-il <strong>moins</strong> de cinq lettres ?" }
      ],
      preuve: { lang: "java" },
      indices: [
        "<code>test</code> pose une question. <code>apply</code> transforme.",
        "Suie a 4 lettres, Ronfleur en a 8.",
        "Deux réponses vrai ou faux, puis le nombre de lettres de Griselle."
      ],
      reussite: "« Celle-là dit toujours oui ou non, dit Éclat. Celle-là change les noms en nombres. » Il garde la deuxième pour lui.",
      trouve: "<code>Predicate</code> répond vrai ou faux, <code>Function</code> transforme."
    },
    {
      type: "toucher", code: true,
      recit: "Griselle est plus compliquée : il faut d'abord trouver l'air, et ensuite le fredonner. Deux choses à la suite. Une seule expression n'y suffit plus.",
      demande: "Quel geste entre dans la boîte ?",
      montre: ["// interface Geste { String faire(String nom); }", "Geste bercer = @;", "System.out.println(bercer.faire(\"Griselle\"));"],
      choix: [
        { t: "nom -> { String air = \"Mmm, \" + nom; air; }", non: "Entre accolades, il faut dire ce qu'on rend. <code>air;</code> tout seul ne veut rien dire." },
        { t: "nom -> String air = \"Mmm, \" + nom; return air", non: "Deux instructions, et rien pour les tenir ensemble. Il manque les accolades." },
        { t: "nom -> { String air = \"Mmm, \" + nom; return air; }", oui: true },
        { t: "{ nom -> \"Mmm, \" + nom }", non: "Les accolades entourent le corps, après la flèche. Pas le geste entier." }
      ],
      preuve: { lang: "java", sortie: "Mmm, Griselle", dans: ["interface Geste { String faire(String nom); }", "@"] },
      indices: [
        "Un corps de plusieurs instructions a besoin d'accolades.",
        "Et avec des accolades, un mot redevient obligatoire.",
        "Cherche la flèche, puis l'accolade, puis <code>return</code> à la fin."
      ],
      reussite: "« Mmm, Griselle », fredonne la boîte, à l'envers et un peu faux. Au loin, dans la vallée, une queue bat la mesure.",
      trouve: "Avec des accolades, <code>return</code> redevient obligatoire."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les boîtes passent de main en main, montent l'escalier, traversent la neige. Il en reste une à remplir, la plus simple : le geste qu'on fait à tous, sans en oublier un.",
      demande: "Avec <code>forEach</code> et une lambda, affiche chaque <code>nom</code> de <code>dormeurs</code>, suivi de <code>\" bâille\"</code>.",
      montre: ["// dormeurs : une liste de noms", "@"],
      reponses: ["dormeurs.forEach(nom -> System.out.println(nom + \" bâille\"));", "dormeurs.forEach((nom) -> System.out.println(nom + \" bâille\"));", "dormeurs.forEach(nom -> { System.out.println(nom + \" bâille\"); });", "dormeurs.forEach((String nom) -> System.out.println(nom + \" bâille\"));"],
      faux: [
        { t: "dormeurs.forEach(System.out::println);", non: "Le raccourci affiche le nom, et rien d'autre. Personne ne bâille." },
        { t: "dormeurs.forEach(nom -> nom + \" bâille\");", non: "Tu fabriques le texte, et tu n'en fais rien. Ce geste-là doit afficher." },
        { t: "dormeurs.forEach(System.out.println(nom + \" bâille\"));", non: "Sans flèche, Java voudrait afficher tout de suite, avec un <code>nom</code> qu'il ne connaît pas." },
        { t: "for (String nom : dormeurs) {\n    System.out.println(nom + \" bâille\");\n}", marche: true, non: "Ça marche ! Mais là, c'est toi qui fais le tour. Donne le geste à la liste, elle s'en chargera." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Ronfleur bâille\nGriselle bâille\nVieux-Cuivre bâille", dans: ["List<String> dormeurs = List.of(\"Ronfleur\", \"Griselle\", \"Vieux-Cuivre\");", "@"] },
      indices: [
        "C'est la liste qui fait le tour : <code>dormeurs</code>, un point, sa méthode.",
        "Entre les parenthèses, un geste : <code>nom</code>, la flèche, ce qu'on en fait.",
        "Après la flèche, l'affichage entier, sans point-virgule. Lui vient tout au bout."
      ],
      reussite: "Trois cent huit bâillements d'un coup. La neige tombe des pics, et Marbre perd son reflet. Partout, des paupières se lèvent."
    }
  ],
  fin: "Dix, cinquante, cent dragons ouvrent les yeux ! Tison fait la roue, et tombe. Puis Ronfleur cligne, sourit… et se rendort. Griselle aussi. L'un après l'autre, ils replongent, comme si on les tirait par-dessous. Seuls restent les trente que leur mot avait réveillés.",
  acquis: "Tu sais mettre un geste dans une variable, le donner à une méthode, et choisir la bonne forme.",
  suite: "« Ce ne sont pas leurs paupières, dit Basalte. C'est leur rêve qui les tient. » Quartz, qui entend les choses transparentes, se couche dans la neige, l'oreille au sol. « Ça coule, là-dessous », dit-il. Une rivière, sous la vallée. Mais ce n'est pas de l'eau."
};
