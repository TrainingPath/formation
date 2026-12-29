/* Leçon 24 — « Le Golem », épisode 24 : record, égalité, enum, switch à flèches, instanceof avec une variable.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Les sceaux",
  decor: "vallee3",
  decorFin: "vallee4",
  avant: "À la base de chaque doigt de pierre, Éclat a découvert un sceau. Celui de l'index est fendu.",
  debut: "« C'est ce qui les retient », dit Ardoise, à plat ventre devant le premier. Quand un sceau se brise, son doigt se ferme. Trois sont déjà en miettes. Il en reste deux. Grès veut tout noter, vite, et proprement. « Et qu'une main distraite ne change pas mes chiffres après coup », ajoute-t-il sans te regarder.",
  but: "Décris les sceaux, et comprends lequel va céder.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Une fiche par sceau : le doigt, et la force qui lui reste. Une fiche figée, qu'on remplit une fois et qu'on ne rature jamais. Grès a sorti ses plus belles plaques.",
      demande: "Déclare le record <code>Sceau</code>, avec deux champs : <code>doigt</code>, un texte, puis <code>force</code>, un entier.",
      montre: ["// servira ainsi : new Sceau(\"index\", 12)", "@"],
      reponses: ["record Sceau(String doigt, int force) { }", "public record Sceau(String doigt, int force) { }", "record Sceau(String doigt, int force) {}", "public record Sceau(String doigt, int force) {}"],
      faux: [
        { t: "record Sceau { String doigt; int force; }", non: "Ça, c'est la vieille façon des classes. Les champs d'un record vont entre parenthèses, juste après son nom." },
        { t: "class Sceau(String doigt, int force) { }", non: "Une classe ne sait pas faire ça toute seule. Il y a un mot pour les fiches figées." },
        { t: "record Sceau(doigt, force) { }", non: "Un texte ? Un entier ? Chaque champ annonce son type." },
        { t: "record Sceau(String doigt, int force);", non: "Il manque le corps. Même vide, il se met entre accolades." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Sceau[doigt=index, force=12]", dans: ["@", "class Essai { public static void main(String[] args) { System.out.println(new Sceau(\"index\", 12)); } }"] },
      indices: [
        "Un mot, un nom, des parenthèses, des accolades vides. Une seule ligne.",
        "Entre les parenthèses, comme pour un constructeur : un type, un nom, une virgule…",
        "<code>record Sceau(</code>, les deux champs, <code>) { }</code>"
      ],
      reussite: "Une seule ligne, et la fiche sait déjà se présenter toute seule. Grès, qui en avait prévu quarante, range ses plaques en silence.",
      trouve: "Un <code>record</code> : une fiche figée, en une ligne."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Éclat a rempli la même fiche que Grès, dans son coin, pour s'entraîner. Est-ce la même ? Et cet état, noté en grandes lettres, porte-t-il un numéro ?",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["record Sceau(String doigt, int force) { }", "enum Etat { INTACT, FENDU, BRISE }", "", "Sceau a = new Sceau(\"index\", 12);", "Sceau b = new Sceau(\"index\", 12);", "System.out.println(a.equals(b));", "System.out.println(b.force());", "System.out.println(Etat.FENDU.ordinal());"],
      reponses: ["true\n12\n1"],
      faux: [
        { t: "false\n12\n1", non: "Deux records aux mêmes valeurs sont égaux : <code>equals</code> compare ce qu'ils contiennent." },
        { t: "true\n12\n2", non: "Les positions se comptent à partir de 0. <code>INTACT</code> occupe la première." },
        { t: "true\n12\nFENDU", non: "Ça, c'est son nom. <code>ordinal()</code> donne sa place dans la liste." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Un record compare tout seul le contenu de ses champs.",
        "<code>force()</code> lit le champ <code>force</code>.",
        "<code>INTACT</code> porte le numéro 0. Et le suivant ?"
      ],
      reussite: "Même doigt, même force : même sceau. Éclat est très fier. Grès vérifie quand même, champ par champ. Il est comme ça.",
      trouve: "Deux records de mêmes valeurs sont égaux."
    },
    {
      type: "toucher", code: true,
      recit: "Intact, fendu, brisé : trois états, trois gestes. Ardoise a oublié le deuxième. Java compte les cas, en trouve deux, et refuse de continuer.",
      demande: "Quelle ligne manque à la place du crayon ?",
      montre: ["// enum Etat { INTACT, FENDU, BRISE }", "String geste = switch (etat) {", "    case INTACT -> \"laisser\";", "    @", "    case BRISE  -> \"reculer\";", "};"],
      choix: [
        { t: "case \"FENDU\" -> \"souffler\";", non: "Un état d'<code>enum</code> n'est pas un texte : pas de guillemets autour." },
        { t: "case FENDU -> \"souffler\";", oui: true },
        { t: "case FENDU: \"souffler\";", non: "Les flèches et les deux-points ne se mélangent pas dans un même <code>switch</code>." },
        { t: "case FENDU -> souffler;", non: "Sans guillemets, Java cherche une variable nommée <code>souffler</code>. Il n'y en a pas." }
      ],
      preuve: { lang: "java", sortie: "souffler", dans: ["enum Etat { INTACT, FENDU, BRISE }", "Etat etat = Etat.FENDU;", "@", "System.out.println(geste);"] },
      indices: [
        "Regarde les deux lignes voisines, et fais pareil.",
        "L'état s'écrit sans guillemets. Le geste, lui, est un texte.",
        "<code>case</code>, l'état, une flèche, le geste entre guillemets."
      ],
      reussite: "Souffler ! Tison gonfle les joues, et la fente rougit, se ressoude un peu. « Encore ! » crie Ardoise, qui n'avait jamais dit ça à personne.",
      trouve: "Un <code>switch</code> à flèches doit prévoir tous les cas de l'<code>enum</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au pied des doigts, un tas de débris : des mots, des nombres, et deux sceaux au milieu. Il faut les reconnaître, et lire leur force. Vite : quelque chose grince.",
      demande: "Si <code>o</code> est un <code>Sceau</code>, range-le tout de suite dans <code>s</code>, et affiche sa force.",
      montre: ["for (Object o : debris) {", "    @", "}"],
      reponses: ["if (o instanceof Sceau s) {\n    System.out.println(s.force());\n}", "if (o instanceof Sceau s) System.out.println(s.force());"],
      faux: [
        { t: "if (o instanceof Sceau) {\n    System.out.println(o.force());\n}", non: "Tu sais que c'est un sceau, mais pour Java, <code>o</code> reste un objet quelconque. Donne-lui un nouveau nom dans le test." },
        { t: "if (o == Sceau) {\n    System.out.println(o.force());\n}", non: "<code>==</code> compare deux objets. Pour demander « es-tu un… ? », il y a un mot." },
        { t: "if (o instanceof Sceau s) {\n    System.out.println(o.force());\n}", non: "<code>s</code> est prêt, et tu parles encore à <code>o</code>." },
        { t: "if (o instanceof Sceau s) {\n    System.out.println(s.getForce());\n}", non: "Un record ne met pas de <code>get</code> : son accesseur porte le nom du champ, tout simplement." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "3\n40", dans: ["record Sceau(String doigt, int force) { }", "List<Object> debris = List.of(\"mousse\", new Sceau(\"index\", 3), 340, new Sceau(\"auriculaire\", 40));", "@"] },
      indices: [
        "Le mot qui demande le type d'un objet : <code>instanceof</code>.",
        "Dans le même test, juste après le type, ajoute un nom : <code>s</code>.",
        "<code>if (o instanceof … s) {</code>, puis affiche <code>s.force()</code>."
      ],
      reussite: "Trois pour l'index. Quarante pour l'auriculaire. Trois, c'est presque zéro. Vous regardez le sceau. Le sceau vous regarde. Crac."
    }
  ],
  fin: "L'index s'abat dans un bruit de tonnerre. Marbre s'échappe de justesse, une oreille en moins. « C'était la plus belle », dit-il. Quatre doigts pliés. Au-dessus de la vallée, il ne reste qu'un mince ruban d'étoiles, entre l'auriculaire et la paume. « C'est par là qu'il faudra passer », dit Basalte.",
  acquis: "Tu sais décrire une chose en une ligne, limiter les choix, et reconnaître ce que tu as en main.",
  suite: "Un passage étroit. Un dragon à la fois, deux en rentrant le ventre. « Les plus forts d'abord ! » réclame Vieux-Cuivre dans son sommeil. « Les plus vieux ! » « Les plus beaux ! » dit Marbre, qui n'est pas un dragon. Il va falloir choisir un ordre."
};
