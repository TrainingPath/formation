/* Leçon 20 — « Le Golem », épisode 20 : la caisse sans étiquette, écrire une classe générique, l'utiliser, une méthode générique.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Golem",
  titre: "La caisse à tout",
  decor: "atelier",
  avant: "Réveiller les dragons un par un prendrait trop de temps. Dans l'atelier, Éclat a trouvé des caisses toutes pareilles, une par sorte de chose.",
  debut: "Une caisse à braises. Une caisse à mots. Une caisse à clés. Mêmes planches, mêmes clous, même couvercle : les Sculpteurs ont tout refait à chaque fois. Dans un coin, une quatrième, sans étiquette. Tison y plonge la patte pour prendre une braise, et en ressort une clé glacée. « Aïe », dit-il.",
  but: "Fabrique une seule caisse, capable de tout transporter sans jamais se tromper.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La caisse sans étiquette accepte tout. Java la regarde de travers, mais la laisse passer. L'accident arrive plus tard, quand le programme tourne déjà.",
      demande: "Tout compile. Touche la ligne qui fera tout sauter à l'exécution.",
      choix: [
        { t: "ArrayList sac = new ArrayList();", non: "C'est elle qui rend l'accident possible : une caisse sans étiquette. Mais elle, elle n'explose pas." },
        { t: "sac.add(\"braise\");", non: "Un texte dans une caisse qui prend tout. Rien ne bouge." },
        { t: "sac.add(340);", non: "Un nombre, maintenant. Personne ne l'arrête. C'est bien le problème, mais pas encore l'explosion." },
        { t: "String mot = (String) sac.get(1);", oui: true },
        { t: "System.out.println(mot);", non: "On n'arrive jamais jusqu'ici." }
      ],
      preuve: { lang: "java", sortie: "", exception: "ClassCastException" },
      indices: [
        "Qu'y a-t-il dans la caisse, à la place 1 ?",
        "Une ligne jure à Java : « fais-moi confiance, c'est du texte ».",
        "Le mensonge est entre parenthèses, devant <code>sac.get(1)</code>."
      ],
      reussite: "« Boum », résume Éclat. Java avait fait confiance au <code>(String)</code>, et il y avait un nombre. Si seulement la caisse l'avait refusé <strong>tout de suite</strong>.",
      trouve: "Sans étiquette, l'erreur n'éclate qu'à l'exécution."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une seule classe, avec un trou à la place du type. Celui qui s'en servira dira ce qu'il veut y mettre. Le trou s'appelle <code>T</code>.",
      demande: "Écris la première ligne de la classe <code>Caisse</code>, avec son type à trou, <code>T</code>.",
      montre: ["@", "    private T contenu;", "    public void ranger(T objet) { contenu = objet; }", "    public T prendre() { return contenu; }", "}"],
      reponses: ["public class Caisse<T> {", "class Caisse<T> {"],
      faux: [
        { t: "public class Caisse {", non: "Alors qui est <code>T</code> ? Java ne connaît personne de ce nom. Annonce-le." },
        { t: "public class <T> Caisse {", non: "L'étiquette se colle juste après le nom, pas devant." },
        { t: "public class Caisse(T) {", non: "Des parenthèses, c'est pour des valeurs. Un type se met entre chevrons." },
        { t: "public class Caisse<String> {", non: "Tu choisirais déjà à la place des autres. Laisse le trou : <code>T</code>." }
      ],
      preuve: { lang: "java", sortie: "envol 341", dans: ["@", "class Essai { public static void main(String[] args) { Caisse<String> a = new Caisse<>(); a.ranger(\"envol\"); Caisse<Integer> b = new Caisse<>(); b.ranger(340); System.out.println(a.prendre() + \" \" + (b.prendre() + 1)); } }"] },
      indices: [
        "La ligne commence comme pour n'importe quelle classe.",
        "Tu as déjà vu où se mettent les chevrons, avec <code>ArrayList</code>.",
        "Le nom de la classe, puis <code>&lt;T></code>, puis l'accolade."
      ],
      reussite: "Une planche, un couvercle, un trou à la place de l'étiquette. Grès la retourne dans tous les sens. « Et ça marche pour quoi ? » Pour tout, justement.",
      trouve: "<code>T</code> est un trou : le type sera choisi par celui qui s'en sert."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Première caisse à remplir : les feux des dragons. Des nombres entiers. Si quelqu'un essaie d'y glisser une clé, qu'on le lui dise tout de suite.",
      demande: "Crée <code>feux</code>, une <code>Caisse</code> pour des nombres entiers.",
      montre: ["@", "feux.ranger(45);", "System.out.println(feux.prendre() * 2);"],
      reponses: ["Caisse<Integer> feux = new Caisse<>();", "Caisse<Integer> feux = new Caisse<Integer>();"],
      faux: [
        { t: "Caisse<int> feux = new Caisse<>();", non: "Entre chevrons, pas de type primitif. Prends sa version emballée." },
        { t: "Caisse feux = new Caisse();", non: "Sans étiquette, <code>prendre()</code> te rend « quelque chose ». On ne multiplie pas quelque chose par deux." },
        { t: "Caisse<String> feux = new Caisse<>();", non: "Celle-là ne prend que du texte : elle refuse 45." },
        { t: "Caisse<Integer> feux = new Integer<>();", non: "C'est une caisse qu'on fabrique, pas un nombre." }
      ],
      preuve: { lang: "java", affiche: true, sortie: "90", dans: ["class Caisse<T> { private T contenu; public void ranger(T objet) { contenu = objet; } public T prendre() { return contenu; } }", "@"] },
      indices: [
        "Comme une <code>ArrayList</code> d'entiers, avec un autre nom devant.",
        "Le type à mettre entre chevrons s'écrit en entier, avec une majuscule.",
        "<code>Caisse&lt;Integer></code>, le nom, puis <code>new Caisse&lt;>()</code>."
      ],
      reussite: "45, multiplié par deux, sans demander à personne de faire confiance. Tison essaie d'y glisser une clé glacée. La caisse la lui recrache dessus.",
      trouve: "<code>Caisse&lt;Integer></code> refuse tout le reste, dès la compilation."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il manque un geste : prendre la <strong>dernière</strong> chose d'une rangée, quelle qu'elle soit. Un mot, un feu, une clé. Une seule méthode pour tout.",
      demande: "Écris la méthode statique générique <code>dernier</code> : elle reçoit <code>liste</code>, une <code>ArrayList</code> de <code>T</code>, et rend son dernier élément.",
      montre: ["// servira pour dernier(mots), puis dernier(feux)", "@"],
      reponses: ["public static <T> T dernier(ArrayList<T> liste) {\n    return liste.get(liste.size() - 1);\n}", "static <T> T dernier(ArrayList<T> liste) {\n    return liste.get(liste.size() - 1);\n}", "public static <T> T dernier(ArrayList<T> liste) {\n    return liste.getLast();\n}"],
      faux: [
        { t: "public static T dernier(ArrayList<T> liste) {\n    return liste.get(liste.size() - 1);\n}", non: "Qui est <code>T</code> ? Une méthode l'annonce entre chevrons, juste avant le type qu'elle rend." },
        { t: "public static <T> T dernier(ArrayList<T> liste) {\n    return liste.get(liste.size());\n}", non: "Un cran trop loin. La dernière place porte un numéro de moins que la taille." },
        { t: "public static String dernier(ArrayList<String> liste) {\n    return liste.get(liste.size() - 1);\n}", non: "Celle-là ne marche que pour du texte. Il faudrait la récrire pour les nombres, puis pour les clés…" },
        { t: "public static <T> T dernier(ArrayList<T> liste) {\n    return liste.get(0);\n}", non: "Ça, c'est le premier. Pars de l'autre bout." }
      ],
      preuve: { lang: "java", sortie: "envol\n720", dans: ["import java.util.*; public class Outils {", "@", "public static void main(String[] args) { System.out.println(dernier(new ArrayList<>(List.of(\"braise\", \"orage\", \"envol\")))); System.out.println(dernier(new ArrayList<>(List.of(45, 90, 720)))); } }"] },
      indices: [
        "Comme une méthode ordinaire, sauf qu'elle annonce son trou.",
        "Après <code>static</code> : le trou entre chevrons, puis le type rendu, qui est ce même trou.",
        "La dernière place d'une liste : <code>liste.size() - 1</code>."
      ],
      reussite: "Un mot, puis un nombre, avec la même méthode. Basalte regarde les trois vieilles caisses, celles qui avaient coûté trois fois le travail. « Mille ans, dit-il. Mille ans qu'on porte ça. »"
    }
  ],
  fin: "Une seule caisse, et tout y tient : les mots, les feux, les clés, étiquetés, jamais mélangés. Éclat s'assoit dedans, et l'étiquette change toute seule : <code>Caisse&lt;Golem></code>. Il est ravi. Dans la vallée, trente dragons de plus ont ouvert un œil.",
  acquis: "Tu sais écrire une classe et une méthode qui marchent pour tous les types, sans rien perdre en route.",
  suite: "« Et les gestes ? » demande Éclat, depuis sa caisse. Quels gestes ? « Pour réveiller. Suie, il faut lui souffler dessus. Ronfleur, il faut le chatouiller. Griselle, il faut lui chanter quelque chose. On peut mettre un geste dans une caisse ? » Basalte se gratte le front."
};
