/* Leçon 15 — « Le Golem », épisode 15 : écrire une interface, tenir une promesse, extends et implements, boucler sur un contrat.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Le pacte",
  decor: "vallee2",
  avant: "Basalte a refusé l'ordre. Mais la main géante serre toujours. Pour retenir ses cinq doigts, il faut convaincre les golems des autres pics.",
  debut: "Ils descendent à l'aube. Ardoise, fine et coupante. Marbre, qui se trouve beau. Quartz, transparent. Schiste, en trois morceaux. Ils n'ont pas le même métier, ne s'aiment pas beaucoup, et aucun ne veut obéir à un autre. « Personne n'obéira à personne, dis-tu. Il suffit de promettre. »",
  but: "Fais signer le même pacte à des golems qui n'ont rien en commun.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un pacte dit <strong>ce qu'on fera</strong>, jamais comment. Ici, une seule promesse : retenir un doigt. À chacun de se débrouiller.",
      demande: "Écris l'interface <code>Protecteur</code>, avec une seule méthode : <code>retenir</code>, qui reçoit un entier <code>doigt</code> et ne rend rien.",
      montre: ["@"],
      reponses: ["public interface Protecteur {\n    void retenir(int doigt);\n}", "interface Protecteur {\n    void retenir(int doigt);\n}", "public interface Protecteur {\n    public void retenir(int doigt);\n}", "interface Protecteur {\n    public void retenir(int doigt);\n}"],
      faux: [
        { t: "public interface Protecteur {\n    void retenir(int doigt) { }\n}", non: "Un pacte ne dit pas comment faire : pas de bloc après la promesse, juste un point-virgule." },
        { t: "public class Protecteur {\n    void retenir(int doigt);\n}", non: "Une classe doit fournir le code de ses méthodes. Une promesse sans code, cela porte un autre nom." },
        { t: "public interface Protecteur {\n    int retenir(int doigt);\n}", non: "Celle-là promet un nombre en retour. On ne leur demande rien." }
      ],
      preuve: { lang: "java", sortie: "doigt 2", dans: ["@", "class Essai implements Protecteur { public void retenir(int doigt) { System.out.println(\"doigt \" + doigt); } public static void main(String[] args) { Protecteur p = new Essai(); p.retenir(2); } }"] },
      indices: [
        "Cela commence comme une classe, avec un autre mot à la place de <code>class</code>.",
        "Dans les accolades, la première ligne d'une méthode, et rien de plus.",
        "<code>void</code>, le nom, le paramètre avec son type, et un point-virgule à la place du bloc."
      ],
      reussite: "Trois lignes, gravées sur une plaque. Les quatre golems la lisent, cherchent le piège, ne le trouvent pas. « C'est tout ? » demande Ardoise.",
      trouve: "Une interface dit ce qu'on promet de faire, sans dire comment."
    },
    {
      type: "toucher", code: true,
      recit: "Marbre signe le premier, d'une écriture superbe. Java ne regarde pas l'écriture. Java siffle.",
      demande: "Touche la ligne qui promet quelque chose que la classe ne tient pas.",
      choix: [
        { t: "class Marbre implements Protecteur {", oui: true },
        { t: "    String reflet = \"magnifique\";", non: "C'est vaniteux, mais c'est du Java correct." },
        { t: "    public void poser() { System.out.println(\"Regardez-moi.\"); }", non: "Il a le droit de savoir faire autre chose. Le problème, c'est ce qui manque." },
        { t: "}", non: "La classe se ferme ici. Et il lui manque quelque chose, mais ce n'est pas l'accolade." }
      ],
      preuve: { lang: "java", refuse: true, dans: ["interface Protecteur { void retenir(int doigt); }", "@"] },
      indices: [
        "Quelle ligne engage Marbre auprès des autres ?",
        "Cherche <code>retenir</code> dans sa classe. Tu ne le trouveras pas.",
        "La signature du pacte se fait avec le mot <code>implements</code>."
      ],
      reussite: "Signer ne suffit pas : il faut écrire la méthode. Marbre ajoute <code>retenir</code>, du bout des doigts. « J'allais le faire », dit-il.",
      trouve: "Qui écrit <code>implements</code> doit fournir toutes les méthodes promises."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« J'ai déjà une mère, dit Ardoise. Je n'en veux pas une deuxième. » Elle a raison, on n'en a qu'une. Mais des pactes, on peut en signer autant qu'on veut.",
      demande: "Écris la première ligne de la classe <code>Ardoise</code> : fille de <code>Gardien</code>, et signataire de <code>Protecteur</code>.",
      montre: ["@", "    public void retenir(int doigt) { System.out.println(\"Je cale le doigt \" + doigt); }", "}"],
      reponses: ["public class Ardoise extends Gardien implements Protecteur {", "class Ardoise extends Gardien implements Protecteur {"],
      faux: [
        { t: "public class Ardoise implements Protecteur extends Gardien {", non: "Dans l'autre sens : d'abord la mère, ensuite les pactes." },
        { t: "public class Ardoise extends Gardien, Protecteur {", non: "Une seule mère. Et un pacte ne s'hérite pas, il se signe." },
        { t: "public class Ardoise extends Gardien {", non: "Elle a sa mère. Il manque sa signature au bas du pacte." },
        { t: "public class Ardoise extends Protecteur implements Gardien {", non: "Tu as échangé les deux : <code>Gardien</code> est une classe, <code>Protecteur</code> est le pacte." }
      ],
      preuve: { lang: "java", sortie: "Je cale le doigt 2\nJe veille", dans: ["@", "interface Protecteur { void retenir(int doigt); }", "class Gardien { public void veiller() { System.out.println(\"Je veille\"); } }", "class Essai { public static void main(String[] args) { Protecteur p = new Ardoise(); p.retenir(2); Gardien g = new Ardoise(); g.veiller(); } }"] },
      indices: [
        "Deux liens à écrire, avec deux mots différents.",
        "Le premier mot, tu l'as gravé pour Basalte. Le second est dans ton carnet.",
        "La classe, <code>extends</code> et la mère, puis <code>implements</code> et le pacte."
      ],
      reussite: "Ardoise relit la ligne, la trouve droite, et signe. Quartz signe aussi, mais on ne voit pas très bien où. Schiste signe trois fois.",
      trouve: "Une seule mère avec <code>extends</code>, autant de pactes qu'on veut avec <code>implements</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le majeur glisse ! Ils sont tous là, sur la même liste, sans rien de commun, sauf une promesse. Et c'est tout ce qu'il te faut.",
      demande: "Avec un for-each sur <code>pacte</code>, avec <code>p</code>, demande à chacun de retenir le doigt 3.",
      montre: ["ArrayList<Protecteur> pacte = new ArrayList<>();", "pacte.add(new Ardoise());", "pacte.add(new Marbre());", "pacte.add(new Schiste());", "@"],
      reponses: ["for (Protecteur p : pacte) {\n    p.retenir(3);\n}", "for (Protecteur p : pacte)\n    p.retenir(3);"],
      faux: [
        { t: "for (Gardien p : pacte) {\n    p.retenir(3);\n}", non: "La liste ne promet pas des gardiens. Elle promet des protecteurs, et rien d'autre." },
        { t: "for (Ardoise p : pacte) {\n    p.retenir(3);\n}", non: "Ils ne sont pas tous en ardoise. Leur seul point commun, c'est le pacte." },
        { t: "for (Protecteur p : pacte) {\n    pacte.retenir(3);\n}", non: "Une liste ne retient rien du tout. C'est à celui que tu tiens, <code>p</code>, qu'il faut le demander." },
        { t: "for (Protecteur p : pacte) {\n    retenir(3);\n}", non: "Qui doit retenir ? L'objet d'abord, puis un point." }
      ],
      preuve: {
        lang: "java", affiche: true, sortie: "Ardoise se glisse sous le doigt 3, et cale.\nMarbre prend la pose. Le doigt 3 s'arrête pour regarder.\nSchiste pousse, pousse, et pousse.",
        dans: ["interface Protecteur { void retenir(int doigt); }", "class Ardoise implements Protecteur { public void retenir(int d) { System.out.println(\"Ardoise se glisse sous le doigt \" + d + \", et cale.\"); } }", "class Marbre implements Protecteur { public void retenir(int d) { System.out.println(\"Marbre prend la pose. Le doigt \" + d + \" s'arrête pour regarder.\"); } }", "class Schiste implements Protecteur { public void retenir(int d) { System.out.println(\"Schiste pousse, pousse, et pousse.\"); } }", "@"]
      },
      indices: [
        "Quel type ont-ils tous en commun ? C'est celui de la liste.",
        "Dans la parenthèse : le type, <code>p</code>, deux-points, la liste.",
        "Dans le bloc, un seul appel, sur <code>p</code>, avec le numéro du doigt."
      ],
      reussite: "Un seul appel, trois façons de tenir parole. Là-haut, le doigt tremble, hésite, et s'immobilise."
    }
  ],
  fin: "Cinq golems, cinq pics. Chacun s'arc-boute à sa façon, et les pointes cessent de bouger. Ça tient. Schiste perd un morceau, le ramasse, et recommence. « Combien de temps ? » demandes-tu. Basalte écoute son casier. Tic, tac. « Pas assez. »",
  acquis: "Tu sais écrire un contrat, le faire signer, et compter sur des objets que tu ne connais pas.",
  suite: "Il faut parler à la main elle-même, à ce qui la commande, tout au fond du bras. Un couloir y descend, derrière l'atelier. Sur la première marche, une inscription, de ton écriture : « Essai 4 : la chute, ici. » Et trois marches plus bas : « Essai 7 : ici aussi. »"
};
