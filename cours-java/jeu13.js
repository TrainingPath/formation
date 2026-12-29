/* Leçon 13 — « Le Golem », épisode 13 : private, un getter, un constructeur avec this, toString.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "De l'intérieur",
  decor: "atelier",
  avant: "Éclat, un tout petit golem, est sorti du moule. Et dans la tête de Basalte, il a trouvé un casier fermé par un mot : <code>private</code>.",
  debut: "Vous avez tout essayé : le burin, la force, Tison. Le casier reste clos. Au mur de l'atelier, la classe des gardiens est gravée du sol au plafond. Quelqu'un l'a corrigée, il n'y a pas si longtemps : la poussière est plus fine autour des nouvelles lettres. « Pourquoi ? » demande Éclat.",
  but: "Ouvre le casier de Basalte, et découvre qui l'a démonté.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu graves quatre lignes sur une tablette, et tu la poses contre le front de Basalte. Java lit la première, la deuxième, et se met à siffler.",
      demande: "Touche la ligne que Java refuse.",
      choix: [
        { t: "Gardien g = new Gardien(\"Basalte\");", non: "Un constructeur qui reçoit un nom : le moule sait faire." },
        { t: "System.out.println(g.getNom());", non: "<code>getNom()</code> est une porte ouverte à tous : on a le droit de lire." },
        { t: "g.ordre = \"dormir\";", oui: true },
        { t: "System.out.println(\"C'est fait.\");", non: "Elle n'a rien fait de mal. On n'arrive jamais jusqu'à elle." }
      ],
      preuve: { lang: "java", refuse: true, dans: ["class Gardien { private String nom; private String ordre = \"?\"; public Gardien(String nom) { this.nom = nom; } public String getNom() { return nom; } }", "public class Atelier { public static void main(String[] args) {", "@", "} }"] },
      indices: [
        "Une de ces lignes essaie de toucher directement à un attribut.",
        "Les méthodes publiques sont des portes. Les attributs, eux, sont enfermés.",
        "Regarde ce qui est écrit sur la porte du casier : <code>ordre</code> est <code>private</code>."
      ],
      reussite: "Interdit. D'une autre classe, on n'y touche pas. Ni toi, ni un voleur. Éclat lève un doigt minuscule. « Alors celui qui l'a démonté a écrit <strong>dans la classe</strong>. »",
      trouve: "Un attribut <code>private</code> ne se touche que depuis l'intérieur de sa classe."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors il faut faire pareil : graver une petite porte, dans la classe elle-même. Juste pour lire. « Vas-y », dit Basalte, et il ferme les yeux.",
      demande: "Écris le getter <code>getOrdre</code> : il rend l'attribut <code>ordre</code>, un texte.",
      montre: ["public class Gardien {", "    private String ordre;", "    @", "}"],
      reponses: ["public String getOrdre() {\n    return ordre;\n}", "public String getOrdre() {\n    return this.ordre;\n}"],
      faux: [
        { t: "public void getOrdre() {\n    return ordre;\n}", non: "<code>void</code> ne rend rien. Or on veut lire un texte." },
        { t: "private String getOrdre() {\n    return ordre;\n}", non: "Une porte <code>private</code> ne s'ouvre que de l'intérieur : te voilà au même point." },
        { t: "public String getOrdre() {\n    System.out.println(ordre);\n}", non: "Un getter ne crie pas : il rend. Et Java attend un <code>return</code>." },
        { t: "public String getOrdre(String ordre) {\n    return ordre;\n}", non: "Il te rendrait ce que tu lui donnes, pas ce qu'il y a dans le casier. Un getter ne reçoit rien." },
        { t: "public String getOrdre {\n    return ordre;\n}", non: "Une méthode a toujours des parenthèses, même vides." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "Au dernier jour, crie la chute.", dans: ["@", "class Atelier { public static void main(String[] args) { Gardien g = new Gardien(); try { java.lang.reflect.Field f = Gardien.class.getDeclaredField(\"ordre\"); f.setAccessible(true); f.set(g, \"Au dernier jour, crie la chute.\"); } catch (Exception e) { } System.out.println(g.getOrdre()); } }"] },
      indices: [
        "Une méthode publique, qui rend un texte, et ne reçoit rien.",
        "Son nom commence par <code>get</code>. Elle n'a qu'une chose à faire.",
        "<code>public</code>, le type rendu, le nom, des parenthèses vides. Puis <code>return</code>."
      ],
      reussite: "« Au dernier jour, crie la chute. » Basalte s'assoit, et le sol tremble. « CHUTE. Voilà le mot que la main attend pour se fermer. Et c'est moi qui dois le dire. »",
      trouve: "L'ordre de Basalte : au dernier jour, crier la chute. Et la main se fermera."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« On lui a pris la voix pour qu'il ne le dise pas, murmure Tison. C'était… gentil ? » Plus bas sur le mur, un constructeur tout neuf garde deux noms. Le second est effacé.",
      demande: "Dans le constructeur, range les paramètres <code>nom</code> et <code>auteur</code> dans les attributs du même nom. Deux lignes.",
      montre: ["private String nom;", "private String auteur;", "public Gardien(String nom, String auteur) {", "    @", "}"],
      reponses: ["this.nom = nom;\nthis.auteur = auteur;", "this.auteur = auteur;\nthis.nom = nom;"],
      faux: [
        { t: "nom = nom;\nauteur = auteur;", non: "Le paramètre se range dans lui-même, et l'attribut reste vide. Dis « moi, l'objet » : il y a un mot pour ça." },
        { t: "nom = this.nom;\nauteur = this.auteur;", non: "À l'envers : tu verses des attributs vides dans les paramètres." },
        { t: "this.nom = nom;", non: "Et l'auteur ? Il faut les deux." },
        { t: "String this.nom = nom;\nString this.auteur = auteur;", non: "Les attributs existent déjà, avec leur type, tout en haut. Range, c'est tout." }
      ],
      preuve: { lang: "java", sortie: "null null\nBasalte et quelqu'un", dans: ["class Gardien {", "@", "Gardien() { } public String lire() { return nom + \" et \" + auteur; } String brut() { return nom + \" \" + auteur; } }", "public class Atelier { public static void main(String[] args) { System.out.println(new Gardien().brut()); System.out.println(new Gardien(\"Basalte\", \"quelqu'un\").lire()); } }"] },
      indices: [
        "Deux choses portent le même nom : le paramètre, et l'attribut de l'objet.",
        "Un mot de quatre lettres veut dire « moi, l'objet en cours ».",
        "<code>this.nom</code> est l'attribut. À droite du <code>=</code>, le paramètre."
      ],
      reussite: "Deux noms gravés à la naissance : celui du golem, et celui de la personne qui l'a démonté. Il ne reste plus qu'à les faire dire.",
      trouve: "<code>this.nom</code>, c'est l'attribut. <code>nom</code> tout seul, c'est le paramètre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quand on affiche un objet, Java appelle une méthode, toujours la même. Si elle n'existe pas, on obtient du charabia. Tu lèves le burin. Ta main tremble un peu.",
      demande: "Écris <code>toString</code> : elle rend <code>nom</code>, puis <code>\" a été démonté par \"</code>, puis <code>auteur</code>.",
      montre: ["// les attributs de la classe Gardien", "private String nom;", "private String auteur;", "// et, plus loin, dans main", "System.out.println(basalte);"],
      reponses: ["public String toString() {\n    return nom + \" a été démonté par \" + auteur;\n}", "public String toString() {\n    return this.nom + \" a été démonté par \" + this.auteur;\n}", "@Override\npublic String toString() {\n    return nom + \" a été démonté par \" + auteur;\n}"],
      faux: [
        { t: "public void toString() {\n    System.out.println(nom + \" a été démonté par \" + auteur);\n}", non: "Elle doit <strong>rendre</strong> le texte. C'est <code>println</code> qui l'affichera." },
        { t: "public String toString() {\n    return \"nom a été démonté par auteur\";\n}", non: "Entre guillemets, ce ne sont plus des attributs, ce sont des mots. Sors-les, et colle avec <code>+</code>." },
        { t: "String toString() {\n    return nom + \" a été démonté par \" + auteur;\n}", non: "Tout objet en a déjà une, et elle est <code>public</code>. La tienne ne peut pas être moins ouverte : Java refuse." },
        { t: "public String tostring() {\n    return nom + \" a été démonté par \" + auteur;\n}", non: "À une majuscule près, Java ne la reconnaît pas, et affiche du charabia. <code>toString</code>." },
        { t: "public String toString() {\n    return nom + \"a été démonté par\" + auteur;\n}", non: "<code>+</code> colle tout, sans espace. Laisse-les à l'intérieur des guillemets." }
      ],
      preuve: {
        lang: "java", affiche: true, sortie: "Basalte a été démonté par toi",
        dans: ["class Gardien { private String nom; private String auteur; Gardien(String nom, String auteur) { this.nom = nom; this.auteur = auteur; }", "@", "}", "public class Atelier { public static void main(String[] args) { System.out.println(new Gardien(\"Basalte\", \"toi\")); } }"]
      },
      indices: [
        "Une méthode publique qui rend un texte, comme un getter.",
        "Dans le bloc, un seul <code>return</code>, et trois morceaux collés.",
        "Les attributs sans guillemets. La phrase au milieu, avec ses espaces, entre guillemets."
      ],
      reussite: "« Basalte a été démonté par <strong>toi</strong>. » Tu relis. Les accolades un peu penchées, la forme des lettres. Basalte te regarde. « C'est ton écriture », dit-il."
    }
  ],
  fin: "Au fond de l'atelier, onze petits traits, gravés au burin. Un par essai. Onze fois, tu as traversé le pont. Onze fois, le compte à rebours est arrivé au bout, et tout a recommencé : la neige, les braises, Basalte sans voix. Et toi, sans souvenir.",
  acquis: "Tu sais protéger des attributs, ouvrir une porte pour les lire, et faire naître un objet complet.",
  suite: "« La main grise », dit Tison, très lentement. Tu regardes la tienne. La poussière de l'atelier l'a couverte jusqu'au poignet. Grise. Sous le onzième trait, tu as laissé un message, pour toi : « Ne l'efface plus. Change-le. »"
};
