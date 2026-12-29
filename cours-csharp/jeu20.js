/* Leçon 20 — « La Fausse Note », épisode 20 : utiliser une classe générique, la déclarer, échanger avec ref, une méthode générique.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "La Fausse Note",
  titre: "N'importe quoi",
  decor: "coulisses",
  avant: "Le concert est dans neuf jours. Le Maestro compte ses boîtes tous les matins : pour reprendre les voix, il faut mettre de fausses boîtes à leur place.",
  debut: "L'atelier du Souffleur : de la colle, des manivelles, des boîtes vides. Il faut les remplir, sinon elles ne pèsent rien, et il s'en rendrait compte. Mais une boîte est faite pour une seule sorte de chose. En voilà une pour les textes, une pour les nombres. « Et pour les miettes ? » demande Tison.",
  but: "Fabrique des boîtes qui acceptent n'importe quoi, et réussis l'échange.",
  etapes: [
    {
      type: "ecrire", comme: "sortie",
      recit: "Le Souffleur vous montre son modèle. Un seul moule, avec un trou à la place du type. On décide au moment de s'en servir. La sienne contient un sifflement, l'autre, un numéro.",
      demande: "Qu'affiche ce programme ? Écris les deux lignes.",
      montre: ["Boite<string> a = new Boite<string>(\"Tuiit\");", "Boite<int> b = new Boite<int>(11);", "Console.WriteLine(a.Ouvrir());", "Console.WriteLine(b.Ouvrir() + 1);", "", "class Boite<T>", "{", "    private T contenu;", "    public Boite(T valeur) { contenu = valeur; }", "    public T Ouvrir() { return contenu; }", "}"],
      reponses: ["Tuiit\n12"],
      faux: [
        { t: "Tuiit\n111", non: "La seconde boîte contient un vrai <code>int</code> : <code>+ 1</code> additionne." },
        { t: "T\n12", non: "<code>T</code> n'est pas un texte : c'est la place du type, choisi avec les chevrons." },
        { t: "Tuiit\n11", non: "Il y a <code>+ 1</code> derrière l'ouverture." }
      ],
      preuve: { lang: "csharp" },
      indices: [
        "Pour la première, remplace partout <code>T</code> par <code>string</code>.",
        "Pour la seconde, par <code>int</code> : on peut donc calculer avec ce qui sort.",
        "Un sifflement, puis onze et un."
      ],
      reussite: "Un même moule, deux boîtes, et chacune rend exactement ce qu'on y a mis. « <code>T</code>, dit le Souffleur, c'est comme moi. Un trou, avec une réplique dedans. »",
      trouve: "<code>T</code> est un trou : le type sera choisi au moment de s'en servir."
    },
    {
      type: "ecrire", comme: "code",
      recit: "À toi d'en faire une : un leurre, de la même taille, du même poids, prêt à avaler n'importe quoi. Tison est déjà debout devant l'établi, les joues pleines.",
      demande: "Écris la première ligne de la classe <code>Leurre</code>, pour n'importe quel type <code>T</code>.",
      montre: ["@", "{", "    public T Dedans;", "    public Leurre(T chose) { Dedans = chose; }", "}"],
      reponses: ["class Leurre<T>", "public class Leurre<T>"],
      faux: [
        { t: "class Leurre", non: "Alors qui est <code>T</code>, deux lignes plus bas ? Annonce-le." },
        { t: "class <T> Leurre", non: "Les chevrons se mettent après le nom." },
        { t: "class Leurre(T)", non: "Les parenthèses sont pour les valeurs. Un type se met entre chevrons." },
        { t: "class Leurre<string>", non: "Là, tu choisirais à la place des autres. Laisse le trou." }
      ],
      preuve: { lang: "csharp", sortie: "des miettes 4", dans: ["Console.WriteLine(new Leurre<string>(\"des miettes\").Dedans + \" \" + new Leurre<int>(4).Dedans);", "@"] },
      indices: [
        "Comme n'importe quelle classe, avec une étiquette en plus.",
        "Tu l'as déjà vue sur <code>List&lt;string></code> : c'est entre chevrons.",
        "<code>class</code>, le nom, et <code>&lt;T></code> collé derrière."
      ],
      reussite: "Quinze leurres. Dedans : des miettes, un soupir de Soupir, la réponse « jeudi », un bouton, un éternuement. Tison a rempli le sien lui-même, et refuse de dire avec quoi.",
      trouve: "<code>class Nom&lt;T></code> : une classe pour tous les types."
    },
    {
      type: "ordonner", code: true,
      recit: "L'échange, maintenant. Une main prend la vraie boîte, l'autre pose la fausse. Il faut une troisième main, un instant, sinon les deux finissent par terre. Soupir en a des grandes.",
      demande: "Remets le geste en ordre, pour qu'il échange <code>a</code> et <code>b</code>.",
      montre: ["static void Echanger<T>(ref T a, ref T b)", "{", "    @", "}"],
      morceaux: ["T main = a;", "a = b;", "b = main;"],
      preuve: { lang: "csharp", sortie: "leurre voix 2 1", dans: ["@", "string x = \"voix\", y = \"leurre\"; Echanger(ref x, ref y); int m = 1, n = 2; Echanger(ref m, ref n); Console.WriteLine($\"{x} {y} {m} {n}\");"] },
      indices: [
        "Avant d'écraser <code>a</code>, il faut en garder une copie.",
        "La copie est dans <code>main</code>. On la pose en dernier.",
        "Garder <code>a</code>, mettre <code>b</code> dans <code>a</code>, poser la copie dans <code>b</code>."
      ],
      reussite: "Un geste, et la fausse est à la place de la vraie. Le même pour les boîtes, les nombres, ou les chapeaux. Soupir s'exerce sur Contretemps et Croche. Ils protestent, un peu tard pour l'un.",
      trouve: "<code>ref</code> prête la variable elle-même, pas une copie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Dernier détail : il faudra attraper la première boîte d'une rangée, sans savoir ce que c'est. Un nom, un numéro, une boîte… Une seule méthode, pour tout ce qui s'aligne.",
      demande: "Écris <code>Premier</code>, statique et générique : elle reçoit <code>liste</code>, une <code>List</code> de <code>T</code>, et rend son premier élément.",
      montre: ["@", "// servira pour Premier(noms), puis Premier(numeros)"],
      reponses: ["static T Premier<T>(List<T> liste)\n{\n    return liste[0];\n}", "static T Premier<T>(List<T> liste) => liste[0];", "static T Premier<T>(List<T> liste)\n{\n    return liste.First();\n}", "static T Premier<T>(List<T> liste) => liste.First();"],
      faux: [
        { t: "static T Premier(List<T> liste)\n{\n    return liste[0];\n}", non: "Qui est <code>T</code> ? Une méthode l'annonce entre chevrons, juste après son nom." },
        { t: "static <T> T Premier(List<T> liste)\n{\n    return liste[0];\n}", non: "Les chevrons se collent au nom de la méthode, pas devant le type." },
        { t: "static string Premier(List<string> liste)\n{\n    return liste[0];\n}", non: "Celle-là ne marche qu'avec des textes. Il en faudrait une autre pour les nombres, puis une autre…" },
        { t: "static T Premier<T>(List<T> liste)\n{\n    return liste[1];\n}", non: "Le premier porte le numéro 0." }
      ],
      preuve: { lang: "csharp", sortie: "Aria 3", dans: ["@", "Console.WriteLine(Premier(new List<string> { \"Aria\", \"Grave\" }) + \" \" + Premier(new List<int> { 3, 11 }));"] },
      indices: [
        "Comme une méthode ordinaire, avec un trou annoncé après son nom.",
        "Ce qu'elle rend, c'est ce même <code>T</code>.",
        "<code>static T Premier&lt;T>(List&lt;T> liste)</code>, puis elle rend la case 0."
      ],
      reussite: "Une méthode pour les noms, les numéros, les boîtes, et tout ce qu'on inventera demain. Le Souffleur la relit deux fois. « Ça, dit-il, je l'aurais bien dit moi-même. »"
    }
  ],
  fin: "Quinze leurres, bien alignés, la manivelle à droite. On jurerait les vrais. Tison tourne celle qu'il a remplie. « COUAC », hurle la boîte, et elle se fend en deux. Un long silence. « Bon, dit Croche. Quatorze leurres. » Elle ramasse les morceaux, et les regarde longtemps.",
  acquis: "Tu sais écrire une classe et une méthode qui marchent pour tous les types, et prêter une variable.",
  suite: "« On ne pourra pas tout prendre en une nuit, dit Croche. Certaines boîtes sont près de la porte. D'autres, sous son oreiller. » Il faut choisir lesquelles, et dans quel ordre. Le Souffleur déroule une liste interminable. « J'ai noté deux ou trois choses », souffle-t-il."
};
