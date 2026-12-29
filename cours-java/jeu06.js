/* Leçon 6 — « Le Golem », épisode 6 : suivre un while, éviter la boucle sans fin, écrire un for puis un while.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Encore",
  decor: "vallee",
  avant: "Grès a ouvert la réserve : 860 braises, à porter jusqu'aux nids. Mais Basalte n'en porte qu'une, puis s'arrête.",
  debut: "« Encore », dis-tu. Basalte porte une braise, et s'arrête. « Encore. » Une autre. « Encore. » À la trentième, tu n'as plus de voix, et le tas n'a pas bougé. Au-dessus des pics, la neige se met à tomber. À gros flocons. La neige, ça éteint tout.",
  but: "Apprends à Basalte à recommencer tout seul, avant que la neige couvre les nids.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Il s'est fabriqué une boucle, et il en est très fier : quatre braises par voyage, tant qu'il en reste. Il essaie avec un tas de dix. Suis-le, tour après tour.",
      demande: "Que dira Basalte à la fin ? Écris les deux lignes.",
      montre: ["int braises = 10;", "int voyages = 0;", "while (braises > 0) {", "    braises = braises - 4;", "    voyages++;", "}", "System.out.println(\"Voyages : \" + voyages);", "System.out.println(\"Braises : \" + braises);"],
      reponses: ["Voyages : 3\nBraises : -2"],
      faux: [
        { t: "Voyages : 2\nBraises : 2", non: "Il en reste 2 : la condition est encore vraie, alors il repart." },
        { t: "Voyages : 3\nBraises : 0", non: "Au dernier voyage, il en restait 2, et il en retire 4 quand même." },
        { t: "Voyages : 2\nBraises : -2", non: "Compte aussi le dernier tour : 10, puis 6, puis 2, puis…" }
      ],
      preuve: { lang: "java" },
      indices: [
        "Note la valeur de <code>braises</code> après chaque tour.",
        "La question n'est posée qu'en haut de la boucle, jamais au milieu.",
        "10, 6, 2 : trois fois au-dessus de zéro, donc trois tours."
      ],
      reussite: "Moins deux. Basalte a pris deux braises qui n'existaient pas. Il ouvre la main, regarde dedans, et a l'air sincèrement déçu.",
      trouve: "Un <code>while</code> ne pose sa question qu'au début de chaque tour."
    },
    {
      type: "toucher", code: true,
      recit: "« Nid 1. Nid 1. Nid 1. » Basalte tourne sur place et creuse un trou dans la neige. Il en a déjà jusqu'aux genoux.",
      demande: "Quelle ligne le fera avancer jusqu'au dernier nid ?",
      montre: ["int nid = 1;", "while (nid <= 3) {", "    System.out.println(\"Nid \" + nid);", "    @", "}", "System.out.println(\"Fini.\");"],
      choix: [
        { t: "nid = 1;", non: "Il repart du premier à chaque tour. C'est exactement son problème." },
        { t: "nid--;", non: "Il recule : nid 0, nid −1, nid −2… et la condition reste vraie." },
        { t: "nid++;", oui: true },
        { t: "break;", non: "Il s'arrête, oui : juste après le premier nid. Les deux autres attendent toujours." }
      ],
      preuve: { lang: "java", sortie: "Nid 1\nNid 2\nNid 3\nFini." },
      indices: [
        "Pour que la boucle finisse, il faut que sa condition devienne fausse un jour.",
        "<code>nid</code> doit se rapprocher de 3, puis le dépasser.",
        "Il manque un pas en avant, à chaque tour."
      ],
      reussite: "« Nid 2. Nid 3. Fini. » Basalte sort de son trou. Tison demande si on ne pourrait pas en faire une piscine.",
      trouve: "Dans une boucle, quelque chose doit avancer. Sinon, elle ne finit jamais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les nids sont posés sur cinq terrasses, numérotées de 1 à 5. Cinq, pas une de plus : la sixième, c'est le vide.",
      demande: "Écris l'en-tête d'un <code>for</code> : <code>i</code> va de 1 à 5, de un en un.",
      montre: ["@", "    System.out.println(\"Terrasse \" + i);", "}"],
      reponses: ["for (int i = 1; i <= 5; i++) {", "for (int i = 1; i < 6; i++) {", "for (int i = 1; i <= 5; i += 1) {", "for (int i = 1; i <= 5; i = i + 1) {", "for (int i = 1; i <= 5; ++i) {"],
      faux: [
        { t: "for (int i = 1; i < 5; i++) {", non: "Il s'arrête à la quatrième. Sur la cinquième, on claque des dents." },
        { t: "for (int i = 0; i <= 5; i++) {", non: "Il commence à la terrasse 0, qui n'existe pas. Six tours au lieu de cinq." },
        { t: "for (int i = 1, i <= 5, i++) {", non: "Entre les trois parties d'un <code>for</code>, ce sont des points-virgules." },
        { t: "for (i = 1; i <= 5; i++) {", non: "Le casier <code>i</code> n'existe pas encore : dis son type en le créant." },
        { t: "for (int i = 1; i <= 5; i++);", non: "Ce point-virgule ferme la boucle avant qu'elle ait commencé. Il faut une accolade." }
      ],
      preuve: { lang: "java", sortie: "Terrasse 1\nTerrasse 2\nTerrasse 3\nTerrasse 4\nTerrasse 5" },
      indices: [
        "Trois parties dans la parenthèse : le départ, la condition, le pas.",
        "Le départ crée <code>i</code> avec son type. La condition dit jusqu'où aller.",
        "<code>int i = 1</code>, puis tant que <code>i</code> ne dépasse pas 5, puis <code>i++</code>. Et l'accolade."
      ],
      reussite: "Basalte et Grès se croisent d'une terrasse à l'autre, au même pas, sans un mot. On dirait deux horloges. Les braises tombent dans les nids comme des graines.",
      trouve: "Un <code>for</code> quand on connaît le nombre de tours, un <code>while</code> quand on ne sait pas."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Mais la neige va plus vite. Il faudrait un feu énorme, d'un seul coup. Tison se plante au milieu de la vallée. Chaleur : 45. « Reculez », dit-il.",
      demande: "Écris la boucle entière : tant que <code>chaleur</code> est sous 500, double-la.",
      montre: ["int chaleur = 45;", "@", "System.out.println(\"Chaleur : \" + chaleur);"],
      reponses: ["while (chaleur < 500) {\n    chaleur *= 2;\n}", "while (chaleur < 500) {\n    chaleur = chaleur * 2;\n}", "while (chaleur < 500) {\n    chaleur += chaleur;\n}", "while (chaleur < 500) {\n    chaleur = 2 * chaleur;\n}", "while (chaleur < 500) {\n    chaleur = chaleur + chaleur;\n}", "while (chaleur < 500)\n    chaleur *= 2;", "while (chaleur < 500)\n    chaleur = chaleur * 2;"],
      faux: [
        { t: "if (chaleur < 500) {\n    chaleur *= 2;\n}", non: "Un seul souffle : 90, et la neige gagne. Un <code>if</code> ne recommence pas." },
        { t: "while (chaleur > 500) {\n    chaleur *= 2;\n}", non: "45 n'est pas au-dessus de 500 : la boucle ne démarre même pas." },
        { t: "while (chaleur < 500) {\n    chaleur += 2;\n}", non: "Elle monte de deux en deux. Le temps d'arriver, il n'y a plus de vallée. Il faut la <strong>doubler</strong>." },
        { t: "while (chaleur < 500) {\n    chaleur * 2;\n}", non: "Le calcul est fait, puis jeté. Range le résultat dans <code>chaleur</code>." }
      ],
      preuve: { lang: "java", sortie: "Chaleur : 720" },
      indices: [
        "On ne sait pas combien de souffles il faudra : quelle boucle choisir ?",
        "La condition d'abord, puis, entre accolades, ce qui change à chaque tour.",
        "<code>while</code>, <code>chaleur &lt; 500</code> entre parenthèses, et dans le bloc, <code>chaleur</code> multipliée par 2."
      ],
      reussite: "90. 180. 360. 720 ! Basalte recule d'un pas. Aucun petit dragon ne fait ça. « Je vous l'avais dit », tousse Tison, à peine plus grand qu'une bouilloire."
    }
  ],
  fin: "La neige fond d'un coup, et la vallée fume comme une soupe. Trois cent quarante ventres brillent. Grès applaudit, ce qui déclenche une petite avalanche. Basalte, lui, ne regarde pas les nids. Il regarde en l'air.",
  acquis: "Tu sais répéter, un nombre de fois précis ou tant qu'il le faut, sans tourner en rond.",
  suite: "« Le troisième pic, dit-il. Hier, il était droit. » Tu lèves la tête. Tout là-haut, contre la lune, la pointe grise s'est penchée vers la vallée. À peine. Comme pour regarder de plus près."
};
