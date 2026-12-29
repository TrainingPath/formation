/* Leçon 8 — « Le Golem », épisode 8 : écrire une méthode, comprendre la copie des paramètres, ne pas oublier un return.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Un mot pour tout ça",
  decor: "vallee1",
  avant: "Une très vieille dragonne vous a prévenus : quand les pics se toucheront, il faudra être parti. En attendant, les pierres tombent.",
  debut: "Dix rangées, deux golems, et le ciel qui craque. À chaque pierre, tu cries : « Penche-toi ! Attrape ! Pose ! Souffle ! » À la troisième, Grès a tout mélangé : il a attrapé Tison, et posé une braise sur sa propre tête. « Donne un nom à tout ça, dit Basalte, et crie seulement le nom. »",
  but: "Apprends aux golems des gestes entiers, que tu appelles d'un seul mot.",
  etapes: [
    {
      type: "ordonner", code: true,
      recit: "Premier geste, le bouclier : deux plaques de roche pour chaque pierre qui tombe. Basalte connaît les morceaux du geste. Pas leur ordre.",
      demande: "Remets dans l'ordre les quatre lignes de la méthode <code>bouclier</code>.",
      morceaux: ["public static int bouclier(int pierres) {", "    int plaques = pierres * 2;", "    return plaques;", "}"],
      preuve: { lang: "java", sortie: "6", dans: ["public class Gestes { public static void main(String[] args) { System.out.println(bouclier(3)); }", "@", "}"] },
      indices: [
        "Une méthode commence par sa première ligne : ce qu'elle rend, son nom, ce qu'elle reçoit.",
        "On ne peut pas rendre un résultat avant de l'avoir calculé.",
        "Après <code>return</code>, il n'y a plus rien, sauf l'accolade."
      ],
      reussite: "« Bouclier, trois ! » Six plaques se dressent au-dessus des nids. Trois pierres rebondissent. La quatrième vise Tison, et le rate de peu.",
      trouve: "Une méthode reçoit des paramètres, et rend un résultat avec <code>return</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Grès a inventé deux gestes pour ranimer un feu. Il jure qu'ils font la même chose. Les dragons, eux, ne sont pas d'accord.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["public static void main(String[] args) {", "    int feu = 10;", "    souffler(feu);", "    System.out.println(\"Feu : \" + feu);", "    feu = attiser(feu);", "    System.out.println(\"Feu : \" + feu);", "}", "public static void souffler(int f) { f = f + 5; }", "public static int attiser(int f) { return f + 5; }"],
      reponses: ["Feu : 10\nFeu : 15"],
      faux: [
        { t: "Feu : 15\nFeu : 20", non: "<code>souffler</code> reçoit une <strong>copie</strong> du nombre. Elle réchauffe la copie, puis la jette." },
        { t: "Feu : 10\nFeu : 10", non: "<code>attiser</code> rend 15, et cette fois quelqu'un le range : <code>feu = attiser(feu)</code>." },
        { t: "Feu : 15\nFeu : 15", non: "Regarde <code>souffler</code> : elle change <code>f</code>, sa copie à elle. <code>feu</code> n'en sait rien." }
      ],
      preuve: { lang: "java", dans: ["public class Gestes {", "@", "}"] },
      indices: [
        "Une méthode travaille-t-elle sur ton casier, ou sur une copie de ce qu'il contient ?",
        "Après <code>souffler(feu)</code>, personne n'a rien rangé dans <code>feu</code>.",
        "Seule la ligne qui commence par <code>feu =</code> peut le changer."
      ],
      reussite: "Grès regarde ses mains, consterné. « Toute la nuit, dit-il, j'ai soufflé sur des copies. »",
      trouve: "Une méthode reçoit une copie des nombres. Son résultat, il faut le ranger."
    },
    {
      type: "toucher", code: true,
      recit: "Où abriter les dragons ? Grès grave un geste qui donne la réponse. Il l'essaie sur Suie, qui ne pèse presque rien, et reste la bouche ouverte, sans un mot.",
      demande: "Java refuse cette méthode. Touche l'endroit où elle peut finir sans rien rendre.",
      choix: [
        { t: "static String abri(int poids) {", non: "Elle promet de rendre du texte, et reçoit un poids. Cette promesse-là est bien écrite." },
        { t: "    if (poids > 50) {", non: "Une bonne question. Mais que se passe-t-il quand la réponse est non ?" },
        { t: "        return \"grotte\";", non: "Ici, elle rend bien quelque chose : pour les lourds, tout va bien." },
        { t: "    }", non: "Elle ferme le <code>if</code>. Une fois sortie de là, il reste encore une ligne à atteindre." },
        { t: "}", oui: true }
      ],
      preuve: { lang: "java", refuse: true, dans: ["public class Gestes { public static void main(String[] args) { System.out.println(abri(3)); }", "@", "}"] },
      indices: [
        "Suis Suie, qui pèse 3 : par où passe-t-elle ?",
        "Le <code>if</code> est faux, elle saute le bloc. Et ensuite ?",
        "Elle arrive tout en bas de la méthode, les mains vides."
      ],
      reussite: "Au-dessus de 50, « grotte ». En dessous ? Rien. Basalte ajoute <code>return \"poche\";</code> avant la dernière accolade, et glisse Suie contre lui, au chaud.",
      trouve: "Une méthode qui promet un résultat doit en rendre un sur tous les chemins."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Un grondement. La pointe du pic se détache. « Deux dragons par voyage ! » crie Grès. Combien de voyages ? Et s'il en reste un tout seul, il a droit au sien.",
      demande: "Écris la méthode <code>voyages</code> : elle reçoit <code>dragons</code>, un entier, et rend <code>(dragons + 1) / 2</code>.",
      montre: ["public static void main(String[] args) {", "    System.out.println(\"Dix : \" + voyages(10));", "    System.out.println(\"Sept : \" + voyages(7));", "}", "@"],
      reponses: ["public static int voyages(int dragons) {\n    return (dragons + 1) / 2;\n}", "static int voyages(int dragons) {\n    return (dragons + 1) / 2;\n}", "private static int voyages(int dragons) {\n    return (dragons + 1) / 2;\n}"],
      faux: [
        { t: "public static void voyages(int dragons) {\n    return (dragons + 1) / 2;\n}", non: "<code>void</code> promet de ne rien rendre, et ta méthode rend un nombre. Java refuse." },
        { t: "public static int voyages(int dragons) {\n    System.out.println((dragons + 1) / 2);\n}", non: "Elle crie le résultat, mais ne le rend pas : celui qui l'appelle garde les mains vides." },
        { t: "public static int voyages(dragons) {\n    return (dragons + 1) / 2;\n}", non: "Un paramètre a toujours un type. Qu'est-ce que <code>dragons</code> ?" },
        { t: "public static int voyages(int dragons) {\n    return dragons / 2;\n}", non: "Sept dragons, trois voyages : il en reste un, tout seul, sous le rocher." },
        { t: "public int voyages(int dragons) {\n    return (dragons + 1) / 2;\n}", non: "Il manque <code>static</code> : pour l'instant, toutes tes méthodes le portent, comme <code>main</code>." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Dix : 5\nSept : 4", dans: ["public class Gestes {", "@", "}"] },
      indices: [
        "Sers-toi de la première ligne de <code>bouclier</code> comme modèle.",
        "Le type rendu, le nom, puis le type et le nom de ce qu'elle reçoit.",
        "Dans le bloc, une seule ligne : <code>return</code>, et le calcul."
      ],
      reussite: "« Voyages, dix ? — Cinq ! » « Sept ? — Quatre ! » Les golems courent, la vallée tremble. Quand le rocher s'écrase enfin, il n'écrase que de la neige."
    }
  ],
  fin: "Personne ne manque. Grès s'appelle lui-même, pour le plaisir : « Bouclier ! Bouclier ! » La poussière retombe sur le rocher, grand comme une maison. Tison se pose dessus, fier comme s'il l'avait arrêté. Puis il se penche. « Venez voir. C'est écrit. »",
  acquis: "Tu sais écrire une méthode, lui donner des paramètres, et récupérer ce qu'elle rend.",
  suite: "Sur la face cassée, des lettres plus hautes que toi, lisses, très anciennes : NEIB SEL-ZERRES. Basalte les suit du doigt. « Je connaissais cette langue. » Elle a surtout l'air écrite à l'envers. Encore faudrait-il savoir retourner un mot."
};
