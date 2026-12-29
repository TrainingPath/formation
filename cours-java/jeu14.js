/* Leçon 14 — « Le Golem », épisode 14 : extends, polymorphisme, @Override, redéfinir une méthode.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "Change-le",
  decor: "atelier",
  avant: "La main grise, c'était la tienne. Onze fois, tout a recommencé, et tu avais pris la voix de Basalte pour qu'il n'obéisse pas. Cette fois, ton message dit : « Change-le. »",
  debut: "L'ordre de Basalte ne vient pas de lui. Il l'a reçu à la naissance, avec ses épaules. Au mur, une flèche part de sa classe et remonte vers une autre, gravée tout en haut : <code>Gardien</code>. Tous les golems de la vallée en descendent. La main géante aussi. « C'est notre mère ? » demande Éclat.",
  but: "Réécris l'ordre que Basalte a reçu en héritage.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un héritage, c'est ce qu'on possède sans l'avoir demandé. Basalte est portier. Et un portier <strong>est un</strong> gardien : Java veut que ce soit gravé, noir sur blanc.",
      demande: "Écris la première ligne de la classe <code>Portier</code>, fille de <code>Gardien</code>.",
      montre: ["@", "    public Portier(String nom) { super(nom); }", "}"],
      reponses: ["public class Portier extends Gardien {", "class Portier extends Gardien {"],
      faux: [
        { t: "public class Portier implements Gardien {", non: "Ce mot-là sert à autre chose. Une fille <strong>étend</strong> sa mère : cherche le verbe anglais." },
        { t: "public class Gardien extends Portier {", non: "À l'envers : ce serait la mère qui hérite de sa fille." },
        { t: "public class Portier extends Gardien() {", non: "On hérite d'une classe, pas d'un objet déjà fabriqué. Pas de parenthèses." },
        { t: "public class Portier : Gardien {", non: "D'autres langages l'écrivent ainsi. Java préfère un mot." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Basalte : CHUTE.", dans: ["@", "class Gardien { protected String nom; public Gardien(String nom) { this.nom = nom; } public void obeir() { System.out.println(nom + \" : CHUTE.\"); } }", "class Essai { public static void main(String[] args) { new Portier(\"Basalte\").obeir(); } }"] },
      indices: [
        "La ligne ressemble à celle de n'importe quelle classe. Il s'y ajoute deux mots.",
        "D'abord la fille, puis le mot qui veut dire « étend », puis la mère.",
        "<code>public class Portier</code>, puis <code>extends</code>, puis la mère, et l'accolade."
      ],
      reussite: "« CHUTE. » Il l'a dit sans le vouloir, et sous vos pieds, la pierre a frémi. Voilà son héritage. « Je ne l'ai pas écrit, dit-il. Mais c'est en moi. »",
      trouve: "<code>extends</code> donne à la fille tout ce que possède la mère."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "« On est pareils, ou pas ? » demande Éclat. Trois golems, une seule question, posée à tous de la même façon. Écoute bien les réponses.",
      demande: "Qu'affiche ce programme ? Écris les trois lignes.",
      montre: ["class Gardien {", "    void metier() { System.out.println(\"je garde\"); }", "}", "class Portier extends Gardien {", "    void metier() { System.out.println(\"j'ouvre\"); }", "}", "class Forgeron extends Gardien { }", "", "Gardien[] tous = { new Portier(), new Forgeron(), new Gardien() };", "for (Gardien g : tous) { g.metier(); }"],
      reponses: ["j'ouvre\nje garde\nje garde"],
      faux: [
        { t: "je garde\nje garde\nje garde", non: "La variable dit <code>Gardien</code>, mais le premier objet est un <code>Portier</code>. C'est l'objet qui répond." },
        { t: "j'ouvre\nje garde", non: "Le forgeron répond aussi. Il n'a rien redéfini : il fait donc comme sa mère." },
        { t: "j'ouvre\nj'ouvre\nje garde", non: "Le forgeron n'est pas un portier. Sa mère, c'est <code>Gardien</code>." }
      ],
      preuve: { lang: "java" },
      indices: [
        "Pour chaque objet, regarde quel mot suit <code>new</code>.",
        "Sa classe a-t-elle sa propre version de <code>metier()</code> ? Si oui, c'est elle.",
        "Sinon, on remonte voir la mère."
      ],
      reussite: "« J'ouvre », dit Basalte. Et il s'arrête, surpris. Un portier n'est pas fait pour refermer. C'était écrit dans son métier, depuis le début.",
      trouve: "Java choisit la version de l'objet, pas celle de la variable."
    },
    {
      type: "toucher", code: true,
      recit: "Dans un coin, un vieil essai. Le tien : une fois déjà, tu as voulu changer l'ordre. Java avait refusé. Tu n'avais pas eu le temps de comprendre pourquoi.",
      demande: "La méthode à redéfinir s'appelle <code>obeir</code>. Touche la ligne que Java refuse.",
      choix: [
        { t: "class Portier extends Gardien {", non: "La fille et la mère sont bien reliées." },
        { t: "    Portier(String nom) { super(nom); }", non: "<code>super(nom)</code> laisse la mère ranger le nom. C'est ce qu'il faut." },
        { t: "    @Override public void obeire() {", oui: true },
        { t: "        System.out.println(\"Non.\");", non: "Ce mot-là est le bon. C'est plus haut que ça coince." },
        { t: "    }", non: "Elle ferme la méthode, à sa place." },
        { t: "}", non: "Elle ferme la classe, à sa place." }
      ],
      preuve: { lang: "java", refuse: true, dans: ["class Gardien { protected String nom; Gardien(String nom) { this.nom = nom; } public void obeir() { System.out.println(\"CHUTE.\"); } }", "@"] },
      indices: [
        "<code>@Override</code> promet de remplacer une méthode qui existe déjà plus haut.",
        "Compare les noms, lettre par lettre.",
        "Il y a une lettre de trop, à la fin d'un nom."
      ],
      reussite: "<code>obeire</code> n'existe pas chez la mère, et <code>@Override</code> l'avait vu. Tu passes le pouce sur la lettre en trop. Voilà à quoi tenait le troisième essai.",
      trouve: "<code>@Override</code> vérifie qu'on remplace bien une méthode de la mère."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Grave-le, dit Basalte. Pas à la place de ma voix, cette fois. À la place de l'ordre. » Il pose le front contre la pierre, tout près de ton burin.",
      demande: "Redéfinis <code>obeir</code> : publique, sans paramètre ni retour, elle affiche \"Non.\" sur une ligne.",
      montre: ["public class Portier extends Gardien {", "    // la mère possède : public void obeir()", "    @", "}"],
      reponses: ["@Override\npublic void obeir() {\n    System.out.println(\"Non.\");\n}", "public void obeir() {\n    System.out.println(\"Non.\");\n}"],
      faux: [
        { t: "@Override\nvoid obeir() {\n    System.out.println(\"Non.\");\n}", non: "Moins ouverte que celle de sa mère : Java refuse. Il manque un mot devant." },
        { t: "public void obeir(String mot) {\n    System.out.println(\"Non.\");\n}", non: "Avec un paramètre, c'est une <strong>autre</strong> méthode. L'ancienne est toujours là, et elle obéit." },
        { t: "@Override\npublic void obeir() {\n    super.obeir();\n}", non: "<code>super</code> rend la parole à la mère : « CHUTE. » C'est exactement ce qu'on ne veut plus." },
        { t: "@Override\npublic String obeir() {\n    return \"Non.\";\n}", non: "La mère ne rend rien. La fille ne peut pas changer cette promesse-là." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Non.", dans: ["@", "class Gardien { public void obeir() { System.out.println(\"CHUTE.\"); } }", "class Essai { public static void main(String[] args) { Gardien g = new Portier(); g.obeir(); } }"] },
      indices: [
        "Même première ligne que chez la mère, exactement.",
        "Au-dessus, tu peux ajouter l'étiquette notée dans ton carnet.",
        "<code>public void</code>, le nom, des parenthèses vides, et un bloc qui affiche le mot."
      ],
      reussite: "« Non. » C'est un tout petit mot. Il a mis mille ans à sortir. Basalte le répète, étonné, de plus en plus fort, jusqu'à faire trembler l'atelier."
    }
  ],
  fin: "Éclat applaudit. Grès pleure du sable. Pour la première fois, Basalte garde sa voix, et personne n'en a peur. Puis la voûte craque, et un filet de poussière tombe entre vous. « Lui, il a dit non, souffle Tison. Mais la main ? »",
  acquis: "Tu sais hériter d'une classe, prévoir quelle version répondra, et redéfinir une méthode.",
  suite: "La main aussi descend de <code>Gardien</code>. Elle serre, parce qu'on ne lui a rien appris d'autre. Il faudrait retenir ses doigts, le temps de lui parler. « Il reste des golems là-haut, dit Grès. Un par pic. Ils ne nous connaissent pas. Et ils ne s'aiment pas. »"
};
