/* Leçon 2 — « Ne vous levez pas », épisode 2 : application.properties, variables d'environnement, ddl-auto=validate, un premier endpoint.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Elle a le sommeil lourd",
  decor: "bottes-travers",
  decorFin: "bottes-champs",
  avant: "Chez Mme Volontiers, on loue des envies : on les chausse, sept jours. Et la maison a bougé.",
  debut: "Samedi matin. La cordonnerie est en travers de la route, toute penchée. « Elle a le sommeil lourd », dit Mme Volontiers. Elle te tend une feuille : les réglages du réveil. « Si elle ne trouve pas sa cave, elle ne se lève pas. — Qui, elle ? demande Tison. — La maison. »",
  but: "Réveiller la maison.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "La cave est sous la maison, donc sur cette machine-ci. MySQL y attend derrière la porte 3306. Elle porte le nom de la patronne : <code>volontiers</code>, sans majuscule.",
      demande: "Donne à la maison l'adresse de sa cave.",
      montre: ["spring.datasource.url=@"],
      reponses: ["jdbc:mysql://localhost:3306/volontiers"],
      faux: [
        { t: "http://localhost:3306/volontiers", non: "Ça, c'est l'adresse d'un site. Une base se cherche avec <code>jdbc:</code>, puis son nom de famille." },
        { t: "jdbc:mysql://localhost:8080/volontiers", non: "8080, c'est la porte de la rue. La cave est derrière une autre." },
        { t: "jdbc:mysql://localhost:3306", non: "Bonne porte. Mais quelle cave ? Il manque son nom, au bout." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(volontiers)", "# application.properties", "@", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "-- V1__etageres.sql", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY);", "// console", "tables();"], sortie: "paire : id_paire" },
      indices: [
        "Trois morceaux : la langue, la machine et sa porte, le nom de la base.",
        "« Cette machine-ci », en anglais, collé : <code>local…</code>",
        "<code>jdbc:mysql://</code>, puis <code>machine:porte/base</code>."
      ],
      reussite: "Très loin en dessous, une porte claque. Un courant d'air monte : cuir, cirage, poussière. « Elle l'a trouvée », dit Mme Volontiers.",
      trouve: "Une base a une adresse : <code>jdbc:mysql://machine:porte/base</code>."
    },
    {
      type: "toucher", code: true,
      recit: "La cave a un mot de passe. Tison veut l'écrire en grand sur la feuille. « Comme ça, on ne l'oublie pas ! » La feuille est punaisée dans la vitrine.",
      demande: "Que mets-tu après le signe égal ?",
      montre: ["spring.datasource.password=@"],
      choix: [
        { t: "cirage", non: "Tout le village vient de le lire. On l'a donc changé, et celui-ci n'ouvre plus rien." },
        { t: "DB_PASSWORD", non: "Là, le mot de passe serait « DB_PASSWORD ». Il faut dire : va <em>lire</em> ce qu'il y a dedans." },
        { t: "${DB_PASSWORD}", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "@", "-- V1__etageres.sql", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY);", "// console", "tables();"], sortie: "paire : id_paire" },
      indices: [
        "Un secret n'a rien à faire dans un fichier.",
        "On écrit où le trouver, pas ce qu'il est.",
        "Un dollar, et des accolades."
      ],
      reussite: "Le mot reste dans la poche de Mme Volontiers. La feuille dit seulement : « demande-le-lui ». Tison la décroche quand même. On ne sait jamais.",
      trouve: "Un secret se lit dans une variable d'environnement, avec <code>${…}</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Au réveil, elle compte ses étagères. S'il en manque une, elle le dit, et elle se recouche. Surtout, qu'elle ne range pas toute seule ! La dernière fois, elle a tout jeté. »",
      demande: "Quel réglage regarde tout, et ne touche à rien ?",
      montre: ["spring.jpa.hibernate.ddl-auto=@"],
      choix: [
        { t: "create", non: "Elle jette les étagères, avec ce qu'il y a dessus, et en remonte des neuves. C'est la fois dont on ne parle pas." },
        { t: "update", non: "Elle ajoute ce qui manque, à son idée, sans prévenir. C'est ranger toute seule." },
        { t: "none", non: "Elle ne regarde rien du tout. Elle se lève, et tout s'écroule au premier client." },
        { t: "validate", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "@", "-- registre.sql", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120));", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire; private String envie; private int stockLocation; }", "// console", "tables();"], sortie: "", exception: "missing column [stock_location] in table [paire]" },
      indices: [
        "Elle doit vérifier. C'est tout.",
        "« Valider », en anglais.",
        "Celui qui refuse de démarrer quand quelque chose cloche."
      ],
      reussite: "« Il me manque une étagère », grogne une voix de poutre. Et la maison se recouche. Mme Volontiers est ravie : « Vous voyez ? Elle le <em>dit</em>. » Elle cloue une planche. « On réessaie. »",
      trouve: "Avec <code>validate</code>, l'application vérifie le schéma et n'y touche jamais."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à l'appeler. Quand on lui crie <code>/ping</code>, elle doit répondre <em>pong</em>. La fiche est prête. Il manque l'étiquette qui relie le cri à la réponse.",
      demande: "Écris l'annotation qui répond aux demandes GET sur cette adresse.",
      montre: ["@RestController", "class PingController {", "  @", "  String ping() { return \"pong\"; }", "}"],
      reponses: ["@GetMapping(\"/ping\")", "@GetMapping(\"ping\")", "@GetMapping(value = \"/ping\")", "@GetMapping(path = \"/ping\")"],
      faux: [
        { t: "@PostMapping(\"/ping\")", non: "Ça, c'est pour déposer quelque chose. Toi, tu veux seulement l'entendre répondre." },
        { t: "@GetMapping(\"/pong\")", non: "On crie <em>ping</em>. C'est elle qui dit <em>pong</em>." },
        { t: "@GetMapping", non: "Quelle adresse ? Mets-la entre parenthèses, avec ses guillemets." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "// PingController.java", "@", "// console", "visiter(\"GET /ping\");"], sortie: "pong" },
      indices: [
        "Lire, c'est <code>GET</code>.",
        "« Relier », en anglais, se dit <em>mapping</em>.",
        "<code>@Get…(\"/…\")</code>"
      ],
      reussite: "« <em>Ping ?</em> » cries-tu. Un silence. Puis, sous le plancher, quelque chose d'énorme se déplie, et frappe le sol. <em>PONG.</em>"
    }
  ],
  fin: "Quatre bottes. Une à chaque coin de la maison, hautes comme des clochers. PONG, PONG, PONG : elle file dans la nuit, à travers champs, toutes lampes allumées. « Où va-t-elle ? cries-tu. — Là où plus personne n'a envie de rien ! Volontiers, un peu de thé ? »",
  acquis: "Tu sais donner sa base à un projet Spring Boot, protéger ses secrets, et vérifier qu'il répond.",
  suite: "À l'aube, elle s'arrête devant un village tout blanc. Une fumée à chaque cheminée, une lampe à chaque fenêtre. « C'est joli », dit Tison. Puis il colle son nez à la vitre. « Il neige depuis trois jours. Et il n'y a pas <em>une</em> trace de pas. »"
};
