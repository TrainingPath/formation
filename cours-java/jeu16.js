/* Leçon 16 — « Le Golem », épisode 16 : try et catch, choisir le bon filet, throw, sécuriser une conversion.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le couloir des chutes",
  decor: "bras",
  avant: "Les golems retiennent les doigts de la main. Pour lui parler, il faut descendre dans son bras, par un couloir où plusieurs de tes essais se sont arrêtés.",
  debut: "Le couloir s'enfonce dans la pierre tiède. Au mur, tes propres notes, essai après essai, de plus en plus courtes. « Attention aux dalles. » « Attention au pont. » « Attention. » La montagne n'aime pas les visiteurs : quand quelque chose cloche, elle <strong>lance</strong> une exception. Grosse, en général. Et ronde.",
  but: "Traverse le couloir sans que la première erreur arrête tout.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Première dalle. Une voix demande un nombre, et Tison répond « douze », en toutes lettres. Le sol s'ouvre. Mais cette fois, Basalte a tendu un filet dessous.",
      demande: "Qu'affiche ce programme, du début à la fin ?",
      montre: ["try {", "    System.out.println(\"Un pas.\");", "    int n = Integer.parseInt(\"douze\");", "    System.out.println(\"Deux pas.\");", "} catch (NumberFormatException e) {", "    System.out.println(\"Rattrapé !\");", "}", "System.out.println(\"On continue.\");"],
      reponses: ["Un pas.\nRattrapé !\nOn continue."],
      faux: [
        { t: "Un pas.\nDeux pas.\nRattrapé !\nOn continue.", non: "Dès que l'exception part, le reste du <code>try</code> est abandonné. Le deuxième pas n'a jamais lieu." },
        { t: "Un pas.\nRattrapé !", non: "Une fois rattrapé, le programme reprend après le bloc. Il y a encore une ligne." },
        { t: "Rattrapé !\nOn continue.", non: "Le premier pas a bien eu lieu, avant la chute. Ce qui est fait est fait." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Suis les lignes une à une, jusqu'à celle qui échoue.",
        "« douze » n'est pas un nombre pour Java : l'exception part de là, et saute au <code>catch</code>.",
        "Après le <code>catch</code>, on continue en dessous, comme si de rien n'était."
      ],
      reussite: "Tison rebondit dans le filet, deux fois, et réclame un autre tour. Au mur, sous « Essai 4 », tu graves un petit filet.",
      trouve: "Quand une exception part, le reste du <code>try</code> est sauté."
    },
    {
      type: "toucher", code: true,
      recit: "« Essai 7 : ici aussi. » Trois dalles au-dessus du vide. Basalte cherche la quatrième du pied. Chaque filet ne retient qu'une sorte de chute.",
      demande: "Quelle ligne rattrape Basalte ?",
      montre: ["int[] dalles = {1, 1, 1};", "try {", "    System.out.println(dalles[3]);", "@", "    System.out.println(\"Rattrapé au bord du vide.\");", "}"],
      choix: [
        { t: "} catch (NumberFormatException e) {", non: "Ce filet ne retient que les nombres mal écrits. Basalte passe au travers." },
        { t: "} catch (NullPointerException e) {", non: "Celui-là attend quelqu'un qui n'existe pas. Basalte, lui, existe beaucoup." },
        { t: "} catch (ArrayIndexOutOfBoundsException e) {", oui: true },
        { t: "} finally {", non: "Le message s'affiche… et Basalte tombe quand même. <code>finally</code> ne rattrape rien." }
      ],
      preuve: { lang: "java", sortie: "Rattrapé au bord du vide." },
      indices: [
        "Trois dalles, numérotées 0, 1, 2. Il pose le pied sur la 3.",
        "Tu as déjà vu cette chute-là, dans une rangée de nids.",
        "Son nom dit : « numéro de case hors des limites »."
      ],
      reussite: "Le filet grince, s'étire, et tient. Huit cent douze tonnes, suspendues au-dessus du noir. « Le bon filet », dit Basalte, très calme, la tête en bas.",
      trouve: "Chaque <code>catch</code> ne rattrape que sa sorte d'exception."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un pont de corde. Basalte pose un pied dessus, et la corde dit ce que disent les cordes. « Il faudrait qu'il prévienne <strong>avant</strong> », remarque-t-il.",
      demande: "Au-dessus de 500, lance une <code>IllegalArgumentException</code> avec le message \"Trop lourd\".",
      montre: ["static void traverser(int poids) {", "    if (poids > 500) {", "        @", "    }", "    System.out.println(\"Passé : \" + poids);", "}"],
      reponses: ["throw new IllegalArgumentException(\"Trop lourd\");"],
      faux: [
        { t: "throw IllegalArgumentException(\"Trop lourd\");", non: "Une exception est un objet : il faut la fabriquer avant de la lancer." },
        { t: "throws new IllegalArgumentException(\"Trop lourd\");", non: "Avec un <code>s</code>, ce mot annonce qu'on pourrait lancer. Pour lancer, c'est sans." },
        { t: "System.out.println(\"Trop lourd\");", non: "Le pont le dit… et le laisse avancer. Un message n'arrête personne." },
        { t: "return \"Trop lourd\";", non: "<code>void</code> ne rend rien. Et on ne veut pas rendre : on veut arrêter net." },
        { t: "new IllegalArgumentException(\"Trop lourd\");", non: "Elle est fabriquée, puis oubliée par terre. Il faut la lancer." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Passé : 20\nRefusé : Trop lourd", dans: ["public class Pont {", "@", "public static void main(String[] args) { try { traverser(20); traverser(812); } catch (IllegalArgumentException e) { System.out.println(\"Refusé : \" + e.getMessage()); } } }"] },
      indices: [
        "La montagne te l'a fait assez souvent : maintenant, c'est toi qui lances.",
        "Un mot pour lancer, puis un objet tout neuf.",
        "<code>throw</code>, <code>new</code>, l'exception, et son message entre parenthèses."
      ],
      reussite: "« Trop lourd », dit le pont, poliment. Basalte redescend, passe par la paroi, et retrouve tout le monde de l'autre côté, un peu vexé.",
      trouve: "<code>throw new …</code> arrête tout avant l'accident."
    },
    {
      type: "ecrire", comme: "code",
      recit: "La dernière porte demande un nombre. Et la montagne hurle un mot par-dessus ta voix. Si un mot arrive à la place du nombre, il ne faut surtout pas que tout s'écroule.",
      demande: "Convertis <code>saisie</code> en entier, dans <code>code</code>. Si une <code>NumberFormatException</code> part, attrape-la dans <code>e</code>, et mets -1 dans <code>code</code>.",
      montre: ["static int ecouter(String saisie) {", "    int code;", "    @", "    return code;", "}"],
      reponses: ["try {\n    code = Integer.parseInt(saisie);\n} catch (NumberFormatException e) {\n    code = -1;\n}", "try {\n    code = Integer.parseInt(saisie);\n} catch (Exception e) {\n    code = -1;\n}"],
      faux: [
        { t: "code = Integer.parseInt(saisie);", non: "Au premier mot hurlé, tout s'écroule. Mets la conversion dans un filet." },
        { t: "try {\n    code = Integer.parseInt(saisie);\n} catch (NumberFormatException e) {\n}", non: "Un <code>catch</code> vide avale l'erreur en silence. Et <code>code</code> n'a rien reçu : Java refuse." },
        { t: "try {\n    code = Integer.parseInt(saisie);\n} finally {\n    code = -1;\n}", non: "<code>finally</code> passe dans tous les cas : même la bonne réponse deviendrait -1." },
        { t: "try {\n    code = saisie;\n} catch (NumberFormatException e) {\n    code = -1;\n}", non: "<code>saisie</code> est du texte. Il faut le convertir : <code>Integer.parseInt</code>." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "340\n-1", dans: ["public class Porte {", "@", "public static void main(String[] args) { System.out.println(ecouter(\"340\")); System.out.println(ecouter(\"CHUTE\")); } }"] },
      indices: [
        "Ce qui peut échouer va dans le premier bloc. La réaction, dans le second.",
        "La conversion s'écrit <code>Integer.parseInt(…)</code>.",
        "<code>try</code>, la conversion rangée dans <code>code</code>. Puis <code>catch</code>, l'exception et <code>e</code>, et <code>code = -1;</code>"
      ],
      reussite: "« 340 », dis-tu. « CHUTE ! » rugit la pierre. Ton filet rattrape le mot, le change en moins un, et le silence revient. La porte s'ouvre."
    }
  ],
  fin: "Douze essais, et c'est la première fois que quelqu'un arrive ici debout. Une salle ronde, des milliers de tablettes, et une lumière qui bat, lente, comme un cœur. « Les archives de la main, murmure Basalte. Tout ce qu'elle a vécu est écrit là. »",
  acquis: "Tu sais rattraper une erreur, choisir le bon filet, et lancer une exception avant l'accident.",
  suite: "Éclat a déjà sorti une tablette. Il la tient à l'envers. « Celle-ci parle de toi », dit-il. Tu la retournes. En haut, un nom de fichier : <code>essais.txt</code>. En dessous, onze lignes, et ton écriture."
};
