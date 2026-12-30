/* Leçon 3 — « Le Bureau du printemps », épisode 3 : le scan des paquets, @Value, @Primary, @Qualifier.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Tous des haricots",
  decor: "bureau-pots",
  decorFin: "bureau-vitre",
  avant: "Au Bureau, on ne fabrique rien : on demande. Les employés sont des <em>beans</em>. Des haricots, en anglais.",
  debut: "« C'est affectueux », explique Narcisse, de la Communication, en vérifiant sa cravate dans une cuillère. Chaque matin, un mécanisme fait le tour des étagères, lit les étiquettes, et réveille tout le monde. Trois cent douze pots, trois cent douze étiquettes. Ce matin, Marguerite recompte. « Oui. Non. Oui. Non… »",
  but: "Trouve qui manque à l'appel.",
  etapes: [
    {
      type: "toucher",
      recit: "Le mécanisme part du paquet du Bureau, la racine, et il descend dans tous les sous-paquets. Il ne va jamais ailleurs. Or, dans les papiers, trois employées, trois <code>@Component</code>, sont rangées à des endroits différents.",
      demande: "Laquelle ne sera jamais réveillée ?",
      montre: ["// bureau", "//   Bureau, la classe principale", "// bureau.atelier", "//   Veronique", "// bureau.guichet", "//   Marguerite", "// dehors", "//   Galanthe"],
      choix: [
        { t: "Veronique", non: "<code>bureau.atelier</code> est un sous-paquet de <code>bureau</code>. Elle est debout depuis l'aube." },
        { t: "Marguerite", non: "<code>bureau.guichet</code> est sous la racine, lui aussi. Elle recompte derrière toi." },
        { t: "Galanthe", oui: true }
      ],
      preuve: { lang: "spring", dans: ["@", "// Bureau.java", "@SpringBootApplication public class Bureau { public static void main(String[] args) { SpringApplication.run(Bureau.class, args); } }", "// bureau/atelier/Veronique.java", "@Component public class Veronique { }", "// bureau/guichet/Marguerite.java", "@Component public class Marguerite { }", "// dehors/Galanthe.java", "@Component public class Galanthe { }", "// console", "for (String nom : List.of(\"Veronique\", \"Marguerite\", \"Galanthe\")) if (!contexte.containsBean(nom.toLowerCase())) System.out.println(nom);"], sortie: "Galanthe" },
      indices: [
        "Qui est rangé <em>sous</em> <code>bureau</code> ?",
        "Un sous-paquet commence par le même nom, suivi d'un point.",
        "<code>dehors</code> ne commence pas par <code>bureau</code>."
      ],
      reussite: "Son pot, le numéro 7, est bien sur l'étagère. Vide. Dans les papiers, on l'a rangée dans <em>dehors</em>. « Une faute de classement, dit Marguerite. Oui. Non. Oui. »",
      trouve: "Le scan réveille les beans du paquet principal et de ses sous-paquets. Rien d'autre."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Il fait bon, ici. Toujours. Personne n'a jamais touché au réglage : il est écrit dans un fichier, sous le grand radiateur. Le Chauffage le lit chaque matin.",
      demande: "Qu'est-ce qui s'affiche, quand on appelle <code>dire()</code> ?",
      montre: ["# application.properties", "bureau.degres=20", "", "// Chauffage.java", "@Service", "public class Chauffage {", "    @Value(\"${bureau.degres}\")", "    private int degres;", "", "    public void dire() {", "        System.out.println(degres + \" degrés\");", "    }", "}"],
      reponses: ["20 degrés"],
      faux: [
        { t: "${bureau.degres} degrés", non: "Spring remplace la clé par ce que le fichier dit d'elle." },
        { t: "0 degrés", non: "Zéro, ce serait avec un <code>new Chauffage()</code> : Spring ne remplit que les objets qu'il fabrique lui-même." }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "bean(Chauffage.class).dire();"] },
      indices: [
        "<code>@Value</code> va chercher une valeur dans le fichier de réglages.",
        "La clé, c'est <code>bureau.degres</code>. Le fichier est juste au-dessus.",
        "La valeur, une espace, puis le mot <code>degrés</code>."
      ],
      reussite: "Hiver comme été. À côté du réglage, un mot tapé à la machine : <em>NE PAS BAISSER. JAMAIS. — La Direction.</em> « On ne la voit pas, la Direction, dit Narcisse. Elle écrit. »",
      trouve: "<code>@Value(\"${clé}\")</code> remplit un champ avec une valeur du fichier <code>application.properties</code>."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Deux employés donnent la météo. Le premier a une boule de cristal, dans le hall. Le second a une fenêtre. La seule du Bureau, tout au bout du dernier étage.",
      demande: "Le hall demande une <code>Meteo</code>, sans préciser. Que lui répond-on ?",
      montre: ["@Service @Primary", "class Boule implements Meteo {", "    public String dehors() {", "        return \"Il gèle.\";", "    }", "}", "", "@Service(\"fenetre\")", "class Fenetre implements Meteo {", "    public String dehors() {", "        return \"On n'y voit rien.\";", "    }", "}"],
      reponses: ["Il gèle."],
      faux: [
        { t: "On n'y voit rien.", non: "Celle-là existe, mais il faut la demander par son nom. Par défaut, c'est l'autre." }
      ],
      preuve: { lang: "spring", dans: ["// Meteo.java", "public interface Meteo { String dehors(); }", "// Boule.java", "@", "// Hall.java", "@Service public class Hall { final Meteo meteo; public Hall(Meteo meteo) { this.meteo = meteo; } }", "// console", "System.out.println(bean(Hall.class).meteo.dehors());"] },
      indices: [
        "Deux classes tiennent la même promesse. Il faut un choix par défaut.",
        "Laquelle porte l'étiquette « la principale » ?",
        "<code>@Primary</code> est au-dessus de la boule."
      ],
      reussite: "C'est ce que tout le monde lit, chaque matin, dans le hall. Et l'autre météo ? « Quelle autre ? » dit Marguerite. En cent quinze ans, personne ne l'a jamais demandée.",
      trouve: "Deux beans pour une même interface : <code>@Primary</code> désigne celui qu'on reçoit par défaut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors, on va la demander. Ce bean-là porte un nom, <code>fenetre</code>. Il suffit de le dire, juste devant le paramètre.",
      demande: "Écris l'étiquette qui réclame la météo nommée <code>fenetre</code>.",
      montre: ["@Service", "public class Veille {", "    private final Meteo meteo;", "", "    public Veille(@ Meteo meteo) {", "        this.meteo = meteo;", "    }", "}"],
      reponses: ["@Qualifier(\"fenetre\")"],
      faux: [
        { t: "@Primary", non: "Ça, c'est pour désigner celui qu'on reçoit par défaut. Ici, on veut l'autre." },
        { t: "@Qualifier(fenetre)", non: "Un nom se met entre guillemets." },
        { t: "@Value(\"fenetre\")", non: "<code>@Value</code> apporte un réglage du fichier. Pas un bean." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Meteo.java", "public interface Meteo { String dehors(); }", "// Boule.java", "@Service @Primary class Boule implements Meteo { public String dehors() { return \"Il gèle.\"; } }", "@Service(\"fenetre\") class Fenetre implements Meteo { public String dehors() { return \"On n'y voit rien.\"; } }", "// Veille.java", "@", "// console", "System.out.println(((Meteo) champ(bean(Veille.class), \"meteo\")).dehors());"], sortie: "On n'y voit rien." },
      indices: [
        "En anglais, préciser se dit « to qualify ».",
        "L'étiquette, puis le nom, entre parenthèses et entre guillemets.",
        "Elle commence par <code>@Qual</code>."
      ],
      reussite: "<em>On n'y voit rien.</em> Drôle de météo ! Tu montes au dernier étage, jusqu'au bout. Il y a bien une fenêtre. Et si l'on n'y voit rien, c'est qu'on a dessiné dessus."
    }
  ],
  fin: "La vitre est couverte de dessins. De fines étoiles blanches, aux branches rondes, toutes différentes. Tu poses le doigt : c'est glacé. Et c'est de l'<em>autre</em> côté. « C'est joli, dit Tison. C'est quoi ? — C'est le froid », répond une petite voix, au-dessus de vous.",
  acquis: "Tu sais où Spring cherche ses beans, régler une valeur, et choisir entre deux beans qui se ressemblent.",
  suite: "C'est Capucine, la plus jeune. Elle est assise en haut d'une armoire. « Galanthe venait ici tous les soirs. Et le 2 février, son pot était vide. » Elle descend d'une étagère. « Ils disent que c'est une faute de classement. Moi, je crois qu'elle est vraiment <em>dehors</em>. »"
};
