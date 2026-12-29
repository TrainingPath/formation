/* Leçon 12 — « Le Golem », épisode 12 : la classe et l'objet, des attributs à chacun, écrire une méthode, créer quelqu'un.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le moule",
  decor: "atelier",
  avant: "La vallée est la paume d'une main de pierre géante, et ses doigts se referment. Un escalier descend dessous, vers l'atelier des Sculpteurs.",
  debut: "En bas, une salle immense et froide. Des établis, de la poussière de mille ans. Tu ramasses un burin : il tombe dans ta main comme s'il la connaissait. Le long du mur, des moules de pierre, ouverts comme des coquilles. Basalte s'arrête devant le plus grand. Le creux a ses épaules, et son nez.",
  but: "Comprends d'où vient Basalte, et fabrique de l'aide avant que la main se ferme.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une page est gravée au-dessus du moule. Six lignes, usées par des doigts qui les ont beaucoup suivies.",
      demande: "Une seule de ces lignes fabrique quelqu'un. Touche-la.",
      choix: [
        { t: "class Golem {", non: "C'est le moule. Un moule ne marche pas, ne parle pas, et ne demande pas l'heure." },
        { t: "    String nom;", non: "Un creux dans le moule : chaque golem y mettra son nom à lui." },
        { t: "    void sePresenter() { System.out.println(\"Je suis \" + nom); }", non: "Un geste que tous sauront faire. Mais il n'y a encore personne pour le faire." },
        { t: "}", non: "Le moule se referme. Rien n'en est sorti." },
        { t: "Golem premier = new Golem();", oui: true },
        { t: "premier.nom = \"Basalte\";", non: "Il reçoit son nom. Il était donc déjà là." },
        { t: "premier.sePresenter();", non: "Il parle. Il existe donc depuis un moment." }
      ],
      preuve: { lang: "java", sortie: "Je suis Basalte" },
      indices: [
        "Décrire quelqu'un, ce n'est pas le fabriquer.",
        "Tu as déjà fabriqué une oreille, et une liste. Avec quel mot ?",
        "La ligne contient <code>new</code>."
      ],
      reussite: "<code>new</code>. Basalte touche le mot du bout du doigt. « Je suis né ici. » Il regarde le moule vide. « Je ne suis pas ça. Je suis ce qu'on en a sorti. »",
      trouve: "La classe est le moule. <code>new</code> en sort un objet."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« Alors, nous sommes frères ? » demande Grès, qui sort du même creux. Même forme, oui. Mais chacun son nom, chacun sa force. Et Grès a beaucoup porté.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Golem a = new Golem();", "Golem b = new Golem();", "a.nom = \"Basalte\";", "b.nom = \"Grès\";", "b.force = 90;", "a.force = b.force + 10;", "b.force = 5;", "System.out.println(a.nom + \" : \" + a.force);", "System.out.println(b.nom + \" : \" + b.force);"],
      reponses: ["Basalte : 100\nGrès : 5"],
      faux: [
        { t: "Basalte : 15\nGrès : 5", non: "La force de Basalte a été calculée une fois, quand Grès en avait 90. Elle ne se recalcule pas." },
        { t: "Basalte : 5\nGrès : 5", non: "Deux <code>new</code>, deux golems : fatiguer l'un ne fatigue pas l'autre." },
        { t: "Basalte : 100\nGrès : 90", non: "Une ligne, plus bas, change la force de Grès. Il a beaucoup porté." }
      ],
      preuve: { lang: "java", dans: ["class Golem { String nom; int force; }", "@"] },
      indices: [
        "Fais deux colonnes : une pour <code>a</code>, une pour <code>b</code>.",
        "Quand la force de <code>a</code> est calculée, celle de <code>b</code> vaut 90.",
        "La dernière affectation ne touche que <code>b</code>."
      ],
      reussite: "Cent pour l'un, cinq pour l'autre. « Assieds-toi, petit frère », dit Basalte. Grès s'assoit. L'établi ne s'en remettra pas.",
      trouve: "Chaque objet a ses propres valeurs, même sorti du même moule."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque un geste au moule : personne ne peut ranimer Grès. Ajoute-le ici, une seule fois, et tous les golems sauront le faire.",
      demande: "Dans la classe, écris la méthode <code>souffler</code> : elle ne rend rien, et ajoute 5 à l'attribut <code>feu</code>.",
      montre: ["public class Golem {", "    String nom;", "    int feu;", "    @", "}"],
      reponses: ["void souffler() {\n    feu += 5;\n}", "void souffler() {\n    feu = feu + 5;\n}", "public void souffler() {\n    feu += 5;\n}", "public void souffler() {\n    feu = feu + 5;\n}"],
      faux: [
        { t: "static void souffler() {\n    feu += 5;\n}", non: "<code>static</code> appartient au moule, pas au golem. De quel feu parlerait-elle ? Java refuse." },
        { t: "void souffler(int feu) {\n    feu += 5;\n}", non: "Ce <code>feu</code>-là serait un paramètre, une copie. L'attribut, lui, ne bougerait pas." },
        { t: "void souffler() {\n    int feu = 5;\n}", non: "Tu crées un petit <code>feu</code> tout neuf, dans la méthode, et il disparaît avec elle. Sers-toi de celui du golem." },
        { t: "int souffler() {\n    feu += 5;\n}", non: "<code>int</code> promet un nombre en retour, et la méthode n'en rend pas." }
      ],
      preuve: { lang: "java", sortie: "Grès : 10\nBasalte : 0", dans: ["@", "class Atelier { public static void main(String[] args) { Golem g = new Golem(); Golem b = new Golem(); g.feu = 5; g.souffler(); System.out.println(\"Grès : \" + g.feu); System.out.println(\"Basalte : \" + b.feu); } }"] },
      indices: [
        "Comme les méthodes de la vallée, mais sans <code>static</code>.",
        "Elle ne rend rien : quel mot le dit ?",
        "<code>void</code>, le nom, des parenthèses vides. Dans le bloc, <code>feu</code> augmente de 5."
      ],
      reussite: "Un souffle, et Grès passe de 5 à 10. Basalte, lui, n'a rien senti : le geste agit sur celui qui le reçoit, et sur lui seul.",
      trouve: "Une méthode d'objet travaille sur les attributs de celui qu'on appelle."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste un peu de pierre claire au fond d'un creuset. De quoi faire un golem ? « Un petit », dit Grès. Basalte ouvre le moule, très délicatement. « Alors un petit. »",
      demande: "Deux lignes : fabrique <code>eclat</code>, un <code>Golem</code>, puis donne à son <code>nom</code> la valeur \"Éclat\".",
      montre: ["@", "eclat.sePresenter();"],
      reponses: ["Golem eclat = new Golem();\neclat.nom = \"Éclat\";"],
      faux: [
        { t: "Golem eclat;\neclat.nom = \"Éclat\";", non: "Tu as un nom, et personne derrière. Rien n'est sorti du moule : il manque <code>new</code>." },
        { t: "Golem eclat = null;\neclat.nom = \"Éclat\";", non: "<code>null</code>, c'est personne. Lui donner un nom fait tout s'écrouler : NullPointerException." },
        { t: "Golem eclat = new Golem();\nnom = \"Éclat\";", non: "Le nom de qui ? Dis d'abord l'objet, puis un point." },
        { t: "Golem eclat = new Golem;\neclat.nom = \"Éclat\";", non: "Le moule s'actionne avec des parenthèses, même vides." },
        { t: "new Golem();\neclat.nom = \"Éclat\";", non: "Quelqu'un est né, et personne ne le tient. Range-le dans <code>eclat</code>." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Je suis Éclat", dans: ["class Golem { String nom; void sePresenter() { System.out.println(\"Je suis \" + nom); } }", "@"] },
      indices: [
        "La première ligne ressemble à celle qui a fait naître Basalte.",
        "Le type, le nom de la variable, <code>=</code>, <code>new</code>, et le moule avec ses parenthèses.",
        "La seconde ligne : l'objet, un point, son attribut, puis le texte entre guillemets."
      ],
      reussite: "Un craquement de coquille. Il est gros comme une théière, tout neuf, gris clair. Il ouvre un œil. « Je suis Éclat », dit-il. Puis : « Pourquoi ? »"
    }
  ],
  fin: "Éclat demande pourquoi pour tout. Pourquoi la neige. Pourquoi Tison. Il grimpe sur l'épaule de Basalte, toque à son crâne, et colle l'oreille. « Il y a un casier fermé, là-dedans. Et ça fait du bruit. » Basalte ne bouge plus. « Je sais », dit-il.",
  acquis: "Tu sais lire un moule, lui ajouter un geste, et en faire sortir quelqu'un.",
  suite: "Tu essaies de l'ouvrir. Impossible. Ce n'est pas une serrure, c'est un mot, gravé sur la porte : <code>private</code>. « Ça veut dire quoi ? » demande Éclat. « Qu'on ne l'ouvre que de l'intérieur », répond Basalte."
};
