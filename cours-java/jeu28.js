/* Leçon 28 — « Le Golem », épisode 28 : une assertion qui échoue, préparer-agir-vérifier, @BeforeEach, écrire un test.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Pour de faux",
  decor: "atelier",
  avant: "Tu as composé l'ordre complet de la main géante. Mais une seule lettre fausse, et elle écrasera tout. Il faut l'essayer d'abord, sans danger.",
  debut: "Le moule craque, et une petite main de pierre en sort, haute comme une chaise. Elle se gratte la paume, salue, et attend. « Il nous faut un dragon d'essai », dit Basalte. Tout le monde regarde Tison. « Pour de faux ? demande-t-il. Vraiment, <strong>vraiment</strong> pour de faux ? »",
  but: "Vérifie chaque geste de la petite main avant de toucher à la grande.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "D'abord, la main elle-même est-elle bien faite ? Grès affirme quatre choses. Tant que c'est vrai, tout reste vert. À la première erreur, tout devient rouge.",
      demande: "Touche l'affirmation qui fait échouer le test.",
      choix: [
        { t: "int doigts = 5;", non: "Ce n'est pas une affirmation : c'est la préparation." },
        { t: "assertEquals(5, doigts);", non: "Attendu : 5. Obtenu : 5. Vert." },
        { t: "assertTrue(doigts > 4);", non: "Cinq est plus grand que quatre. C'est vrai, donc vert." },
        { t: "assertFalse(doigts == 6);", non: "<code>doigts == 6</code> est faux, et c'est bien ce que Grès affirme. Vert." },
        { t: "assertEquals(6, doigts + 2);", oui: true }
      ],
      preuve: { lang: "java", sortie: "", exception: "expected: <6> but was: <7>", dans: ["class MainTest extends Essais { public static void main(String[] args) {", "@", "} }"] },
      indices: [
        "Chaque affirmation dit ce qui doit être vrai. Calcule-les une par une.",
        "<code>assertFalse</code> est content quand la condition est fausse.",
        "Pour la dernière : attendu d'abord, obtenu ensuite. Combien font 5 et 2 ?"
      ],
      reussite: "Rouge. « Attendu : 6. Obtenu : 7. » Grès recompte sur les siens, il lui en manque un depuis hier, et tout s'explique. « Au moins, dit-il, on le sait tout de suite. »",
      trouve: "<code>assertEquals(attendu, obtenu)</code> : l'attendu d'abord."
    },
    {
      type: "ordonner", code: true,
      recit: "Tison s'assoit au creux de la petite main, les yeux fermés. Préparer, agir, vérifier : un vrai test se déroule toujours pareil. Et l'ordre compte plus que tu ne crois.",
      demande: "Remets le test en ordre, pour qu'il soit vert.",
      montre: ["@Test", "void laMainSOuvre() {", "    @", "}"],
      morceaux: ["PetiteMain main = new PetiteMain();", "main.serrer();", "main.entendre(\"ENVOL\");", "assertTrue(main.estOuverte());"],
      preuve: { lang: "java", sortie: "1 test vert", dans: ["class PetiteMain { private boolean serree, ouverte; void serrer() { serree = true; ouverte = false; } void entendre(String mot) { if (serree && mot.equals(\"ENVOL\")) { serree = false; ouverte = true; } } boolean estOuverte() { return ouverte; } }", "class MainTest extends Essais {", "@", "public static void main(String[] args) throws Exception { jouer(MainTest.class); } }"] },
      indices: [
        "D'abord fabriquer la main. Tout à la fin, vérifier.",
        "Une main ne s'ouvre que si elle était fermée.",
        "La fabriquer, serrer, dire le mot, vérifier."
      ],
      reussite: "La petite main serre Tison, tout doux, puis s'ouvre à plat. Et dit trop tôt, avant de serrer, le mot ne fait rien du tout. « Comme sur le pont, au premier jour », murmure Basalte.",
      trouve: "ENVOL n'ouvre la main que s'il est dit après « serrer »."
    },
    {
      type: "toucher", code: true,
      recit: "Deuxième essai, troisième essai. Mais la petite main se souvient du tour précédent, et ça fausse tout. Il en faudrait une neuve avant chaque test, sans avoir à y penser.",
      demande: "Quelle annotation manque au-dessus de <code>preparer</code> ?",
      montre: ["PetiteMain main;", "", "@", "void preparer() { main = new PetiteMain(); }", "", "@Test", "void neuveElleEstVide() { assertTrue(main.estVide()); }"],
      choix: [
        { t: "@Test", non: "JUnit croirait que c'est un essai de plus. Et la main ne serait jamais fabriquée pour les autres." },
        { t: "@Override", non: "Cette annotation-là remplace une méthode de la mère. Il n'y a rien à remplacer ici." },
        { t: "@BeforeEach", oui: true },
        { t: "@BeforeTest", non: "Celle-là n'existe pas chez JUnit. « Avant chacun », en anglais ?" }
      ],
      preuve: { lang: "java", sortie: "2 tests verts", dans: ["class PetiteMain { private boolean vide = true; void prendre() { vide = false; } boolean estVide() { return vide; } }", "class MainTest extends Essais {", "@", "@Test void ellePrend() { main.prendre(); assertFalse(main.estVide()); }", "public static void main(String[] args) throws Exception { jouer(MainTest.class); } }"] },
      indices: [
        "On cherche ce que JUnit lance avant les essais, tout seul.",
        "Avant chaque essai, pas une seule fois pour tous.",
        "« Avant » se dit <code>Before</code>, « chaque » se dit <code>Each</code>."
      ],
      reussite: "Une main neuve à chaque fois. Tison en est à son onzième essai. Il a fini par ouvrir un œil. Puis les deux. Au douzième, il demande à recommencer.",
      trouve: "<code>@BeforeEach</code> : un décor neuf avant chaque test."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste le plus difficile. « Au dernier jour, crie la chute » : Basalte essaie CHUTE. La petite main se ferme, hésite, et recommence. Rouge. Encore rouge. Alors Basalte relit son ordre.",
      demande: "Écris le test <code>laChute</code>, avec son annotation : on attend que <code>basalte.chute()</code> donne \"ENVOL\".",
      montre: ["Basalte basalte = new Basalte();", "", "@"],
      reponses: ["@Test\nvoid laChute() {\n    assertEquals(\"ENVOL\", basalte.chute());\n}", "@Test\npublic void laChute() {\n    assertEquals(\"ENVOL\", basalte.chute());\n}"],
      faux: [
        { t: "void laChute() {\n    assertEquals(\"ENVOL\", basalte.chute());\n}", non: "Sans annotation, JUnit passe devant sans la voir. Aucun test ne se lance." },
        { t: "@Test\nvoid laChute() {\n    assertEquals(basalte.chute(), \"ENVOL\");\n}", marche: true, non: "Il passe au vert. Mais le jour où il échouera, son message dira tout à l'envers. L'attendu d'abord." },
        { t: "@Test\nvoid laChute() {\n    assertTrue(basalte.chute() == \"ENVOL\");\n}", non: "Rouge, et à tort : <code>==</code> ne compare pas des textes. <code>assertEquals</code> sait le faire." },
        { t: "@Test\nvoid laChute() {\n    assertEquals(\"CHUTE\", basalte.chute());\n}", non: "C'est ce qu'il croyait, lui aussi. Relis ce qu'on attend." }
      ],
      preuve: { lang: "java", sortie: "1 test vert", dans: ["class Basalte { String chute() { return new String(\"ENVOL\"); } }", "class MainTest extends Essais {", "@", "public static void main(String[] args) throws Exception { jouer(MainTest.class); } }"] },
      indices: [
        "Une annotation, une méthode <code>void</code> sans paramètre, et une seule affirmation dedans.",
        "L'affirmation : ce qu'on attend, une virgule, ce que Basalte répond.",
        "<code>@Test</code>, puis <code>void laChute() {</code>, puis <code>assertEquals(…, …);</code>"
      ],
      reussite: "Vert. « La chute d'une phrase, dit Basalte, c'est sa fin. On ne me demandait pas de crier un mot. On me demandait de finir la phrase. »"
    }
  ],
  fin: "« Au dernier jour, crie la chute. » Mille ans, il a cru que c'était une menace. Et la fin de la phrase, le mot que tous les dragons attendent, il l'a depuis le début : ENVOL. Basalte se met à rire. Personne ne l'avait jamais entendu rire. Il pleut des petits cailloux.",
  acquis: "Tu sais vérifier ton code avant de lui confier quelque chose de précieux.",
  suite: "La petite main bat des doigts, comme des ailes. Dehors, un craquement lui répond, énorme : le dernier doigt se met à plier. « Il faudra tout faire en même temps, dit Ardoise. Le retenir, poser le cristal, guider les dragons, crier. » Basalte compte ses mains. Il recompte."
};
