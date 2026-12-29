/* Leçon 11 — « Le Golem », épisode 11 : traduire du pseudocode en Java : chercher, couper en deux, trier, répéter.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le plan des Sculpteurs",
  decor: "vallee1",
  decorFin: "vallee2",
  avant: "Il manque un dragon à l'appel. Et dans son nid vide, quelqu'un a laissé un plan des Sculpteurs, écrit en pseudocode.",
  debut: "Tu déroules le plan sur la neige, et quatre têtes se penchent dessus. Des POUR, des SI, des flèches. « C'est une machine, dit Grès. — C'est une recette, dit Tison. — C'est un ordre », dit Basalte. Pour savoir qui a raison, il faut traduire, page après page, et faire tourner.",
  but: "Traduis le plan en Java, et découvre ce que les Sculpteurs ont construit.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Première page : retrouver un pic parmi les autres. « Regarde chaque case. Trouvé ? Rends son numéro. Arrivé au bout sans rien ? Rends moins un. »",
      demande: "Remets les quatre lignes dans l'ordre, à l'intérieur de la méthode.",
      montre: ["static int chercher(int[] t, int cible) {", "    @", "}"],
      morceaux: ["for (int i = 0; i < t.length; i++) {", "    if (t[i] == cible) { return i; }", "}", "return -1;"],
      preuve: { lang: "java", sortie: "2 -1", dans: ["public class Plan { public static void main(String[] args) { int[] pics = {108, 74, 128, 112, 82}; System.out.println(chercher(pics, 128) + \" \" + chercher(pics, 5)); }", "@", "}"] },
      indices: [
        "On regarde toutes les cases avant de dire « absent ».",
        "La question se pose à chaque case : elle va dans la boucle.",
        "<code>return -1</code> n'arrive que si la boucle s'est terminée sans rien trouver."
      ],
      reussite: "La méthode court d'une case à l'autre et s'arrête net : numéro 2, le pic le plus haut. Dans la marge du plan, une main a noté : « commence par la fin ».",
      trouve: "On cherche case par case, et <code>-1</code> veut dire « absent »."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deuxième page : retrouver une valeur sans tout lire, quand la rangée est déjà triée. « Regarde au milieu. Jette la moitié qui ne sert à rien. Recommence. »",
      demande: "Quelles cases sont regardées ? Écris ce qui s'affiche.",
      montre: ["int[] t = {10, 20, 30, 40, 50, 60, 70};", "int gauche = 0, droite = 6;", "while (gauche <= droite) {", "    int milieu = (gauche + droite) / 2;", "    System.out.println(\"case \" + milieu);", "    if (t[milieu] == 60) { break; }", "    else if (t[milieu] < 60) { gauche = milieu + 1; }", "    else { droite = milieu - 1; }", "}"],
      reponses: ["case 3\ncase 5"],
      faux: [
        { t: "case 3\ncase 4\ncase 5", non: "Il ne passe pas à la case voisine : il recoupe au milieu de ce qui reste, entre 4 et 6." },
        { t: "case 40\ncase 60", non: "Ce sont les valeurs. Le programme affiche <code>milieu</code>, un numéro de case." },
        { t: "case 3", non: "À la case 3, il y a 40 : ce n'est pas 60. Il continue à droite." },
        { t: "case 3\ncase 5\ncase 6", non: "La case 5 contient 60 : <code>break</code>, c'est fini." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Le premier milieu : (0 + 6) / 2.",
        "Case 3, on trouve 40. C'est trop petit : <code>gauche</code> passe à 4.",
        "Le milieu entre 4 et 6 : (4 + 6) / 2."
      ],
      reussite: "Deux regards au lieu de six. Grès, qui lisait tout depuis le début, repose sa pile de tablettes sans faire de bruit.",
      trouve: "Dans une rangée triée, on coupe en deux à chaque regard."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Troisième page : ranger les cinq pics, du plus petit au plus grand. Quand deux voisins sont mal placés, on les échange. Sans en perdre un en route.",
      demande: "En trois lignes, échange <code>t[i]</code> et <code>t[i + 1]</code>. Commence par mettre <code>t[i]</code> à l'abri dans <code>aux</code>.",
      montre: ["if (t[i] > t[i + 1]) {", "    @", "}"],
      reponses: ["int aux = t[i];\nt[i] = t[i + 1];\nt[i + 1] = aux;"],
      faux: [
        { t: "t[i] = t[i + 1];\nt[i + 1] = t[i];", non: "Dès la première ligne, l'ancien <code>t[i]</code> est écrasé. Il te reste deux fois le même pic." },
        { t: "int aux = t[i];\nt[i + 1] = aux;\nt[i] = t[i + 1];", non: "Tu écrases le voisin avant de l'avoir recopié. D'abord <code>t[i]</code>, ensuite <code>t[i + 1]</code>." },
        { t: "aux = t[i];\nt[i] = t[i + 1];\nt[i + 1] = aux;", non: "L'échange est parfait. Mais <code>aux</code> est un nouveau casier : donne-lui son type." },
        { t: "int aux = t[i];\nt[i] = t[i + 1];\nt[i + 1] = t[i];", non: "Ce que tu avais mis à l'abri n'a pas servi. La dernière ligne doit reprendre <code>aux</code>." }
      ],
      preuve: {
        lang: "java", sortie: "[74, 82, 108, 112, 128]",
        dans: ["int[] t = {108, 74, 128, 112, 82};", "for (int passage = 1; passage < t.length; passage++) { for (int i = 0; i < t.length - passage; i++) {", "@", "} }", "System.out.println(Arrays.toString(t));"]
      },
      indices: [
        "Comme deux verres à échanger : il en faut un troisième.",
        "On met le premier à l'abri, on copie le second à sa place, puis on ressort le premier.",
        "Trois lignes : <code>int aux = …</code>, puis <code>t[i] = …</code>, puis <code>t[i + 1] = aux;</code>"
      ],
      reussite: "Du plus petit au plus grand : 74, 82, 108, 112, 128. Basalte regarde les cinq tailles. Puis, sans un mot, il regarde sa propre main.",
      trouve: "Cinq pics, cinq tailles différentes : 74, 82, 108, 112, 128."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernière page. Elle ne tient qu'en trois lignes. Tison les lit à voix haute, et s'arrête au milieu d'un mot.",
      demande: "Traduis cette page en Java, avec un <code>for</code>.",
      montre: ["POUR doigt DE 1 A 5 FAIRE", "    plier(doigt)", "FINPOUR"],
      reponses: ["for (int doigt = 1; doigt <= 5; doigt++) {\n    plier(doigt);\n}", "for (int doigt = 1; doigt < 6; doigt++) {\n    plier(doigt);\n}", "for (int doigt = 1; doigt <= 5; doigt++)\n    plier(doigt);", "for (int doigt = 1; doigt <= 5; doigt += 1) {\n    plier(doigt);\n}"],
      faux: [
        { t: "for (int doigt = 0; doigt < 5; doigt++) {\n    plier(doigt);\n}", non: "Cinq tours, oui, mais de 0 à 4. Le plan dit bien : de 1 à 5." },
        { t: "for (int doigt = 1; doigt < 5; doigt++) {\n    plier(doigt);\n}", non: "Il en manque un. Le plan compte le 5 aussi." },
        { t: "for (int doigt = 1; doigt <= 5; doigt++) {\n    plier(doigt)\n}", non: "En Java, une instruction finit toujours par un point-virgule." },
        { t: "for (doigt = 1; doigt <= 5; doigt++) {\n    plier(doigt);\n}", non: "En pseudocode, <code>doigt</code> a été annoncé plus haut. Ici, crée-le avec son type." }
      ],
      preuve: { lang: "java", sortie: "1 2 3 4 5", dans: ["public class Plan { static void plier(int doigt) { System.out.print(doigt + \" \"); } public static void main(String[] args) {", "@", "} }"] },
      indices: [
        "Un POUR devient un <code>for</code>, avec ses trois parties.",
        "De 1 à 5 compris, de un en un. Puis une accolade à la place de FAIRE.",
        "Dans le bloc, l'appel de la méthode, avec son point-virgule. Et l'accolade à la place de FINPOUR."
      ],
      reussite: "Doigt. Basalte exécute le programme, tout doucement, sur lui-même. Un doigt se plie. Puis un autre. Cinq. Son poing est fermé. Alors il lève les yeux vers les pics."
    }
  ],
  fin: "Ce ne sont pas des montagnes. Ce sont des doigts. Et la vallée où dorment trois cent trente-neuf dragons est le creux d'une main. Une main de pierre, immense, sculptée il y a mille ans. Une main qui se referme.",
  acquis: "Tu sais traduire un algorithme : chercher, couper en deux, trier, répéter.",
  suite: "Un frisson, sous tes pieds. Le premier pic vient de bouger : le pouce. « Si c'est une main, dit Grès, elle est au bout d'un bras. Et si on l'a sculptée… » Basalte finit la phrase : « …on l'a sculptée quelque part. » Au creux de la paume, un escalier descend."
};
