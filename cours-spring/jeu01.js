/* Leçon 1 — « Le Bureau du printemps », épisode 1 : le framework, le starter web, @SpringBootApplication, le port 8080, run.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Le Bureau du printemps",
  titre: "Un bon coup de botte",
  decor: "bureau-porte",
  decorFin: "bureau-reveil",
  debut: "Une annonce, clouée sur un arbre : <em>LE BUREAU DU PRINTEMPS RECRUTE. Urgent.</em> Au flanc d'une colline, une porte. Dessus, un seul mot : POUSSEZ. Derrière, il fait noir. Un gros chat roux est assis sur un comptoir. « Vous êtes en retard, dit-il. Le printemps aussi. »",
  but: "Allume le Bureau : tout doit être prêt le 20 mars.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« Je m'appelle Tomcat, dit le chat. <em>Matou</em>, en anglais. J'ouvre la porte, et je réponds aux visiteurs. Encore faut-il me commander ! » Il pousse vers toi un bon de livraison : <code>pom.xml</code>.",
      demande: "Quelle brique apporte le serveur web, donc le chat ?",
      montre: ["<dependency>", "    <groupId>org.springframework.boot</groupId>", "    <artifactId>@</artifactId>", "</dependency>"],
      choix: [
        { t: "spring-boot-starter-data-jpa", non: "Celle-là parle aux bases de données. Utile, un autre jour. Mais elle n'ouvre aucune porte." },
        { t: "spring-boot-starter-web", oui: true },
        { t: "spring-boot-starter-chat", non: "Elle n'existe pas. Le chat l'a cherchée." }
      ],
      preuve: { lang: "spring", dans: ["// pom.xml", "@", "// console", "porte();"], sortie: "8080" },
      indices: [
        "On ne commande pas un chat tout seul : on commande un paquet complet.",
        "Un <em>starter</em> réunit tout ce qu'il faut pour savoir faire une chose.",
        "Ici, la chose à savoir faire, c'est recevoir des visites sur le web."
      ],
      reussite: "Une ligne, et tout est livré : la porte, la sonnette, le chat. « Il était déjà assis là », remarque Tison. Le chat ne relève pas.",
      trouve: "Un <em>starter</em> : une ligne dans le <code>pom.xml</code>, et une capacité complète arrive."
    },
    {
      type: "ordonner",
      recit: "Au mur, un grand levier. La plaque qui l'explique est tombée en morceaux. « C'est par là que tout commence, dit le chat. Comme dans n'importe quel programme Java. »",
      demande: "Remets la plaque dans l'ordre.",
      morceaux: ["@SpringBootApplication", "public class Bureau {", "public static void main(String[] args) {", "SpringApplication.run(Bureau.class, args); } }"],
      preuve: { lang: "spring", dans: ["// Bureau.java", "@", "// console", "System.out.println(contexte.isRunning() ? \"Allumé.\" : \"Éteint.\");"], sortie: "Allumé." },
      indices: [
        "Une étiquette se colle <em>au-dessus</em> de ce qu'elle décrit.",
        "Une classe contient un <code>main</code>. Et le <code>main</code> contient ce qu'on fait.",
        "L'étiquette, la classe, l'entrée, et enfin la ligne qui lance."
      ],
      reussite: "Une étiquette, une classe, une entrée. Et une seule ligne qui fait quelque chose. « Après, dit le chat, vous n'appellerez plus grand-chose. C'est le Bureau qui <em>vous</em> appellera. »",
      trouve: "Le <code>main</code> ne fait que démarrer Spring. Ensuite, c'est le framework qui appelle ton code."
    },
    {
      type: "ecrire", comme: "sortie",
      recit: "Dehors, la porte a un numéro, mais la mousse l'a mangé. Tison gratte. Personne ne l'a réglé, dans le fichier. « Alors, c'est celui de toujours », dit le chat.",
      demande: "Quel est le numéro de la porte ?",
      montre: ["# application.properties", "bureau.nom=Le Bureau du printemps", "# et rien sur la porte"],
      reponses: ["8080"],
      faux: [
        { t: "80", non: "C'est la porte habituelle des sites web. Spring Boot, lui, en choisit une autre." },
        { t: "8081", non: "Celle d'à côté ! On la prend quand la première est déjà occupée." }
      ],
      preuve: { lang: "spring", dans: ["@", "// console", "porte();"] },
      indices: [
        "Le port est un numéro de porte. Celui de Tomcat a quatre chiffres.",
        "Deux fois le même nombre, à la suite.",
        "Quatre-vingts, quatre-vingts."
      ],
      reussite: "C'est bien celui-là. Juste en dessous, sous la mousse, il y a la règle de la maison : <em>N'APPELEZ PAS. ON VOUS APPELLERA.</em> C'est signé <em>la Direction</em>.",
      trouve: "Sans réglage, Tomcat ouvre le port par défaut. <code>server.port</code> en choisit un autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Le levier est rouillé. « <em>Boot</em>, dit le chat, ça veut dire démarrer. Ça veut dire aussi botte. » Il regarde le mur. À hauteur de pied, il y a une marque. Très usée.",
      demande: "Écris la ligne du <code>main</code> : <code>SpringApplication</code> lance <code>Bureau</code>, avec <code>args</code>.",
      montre: ["@SpringBootApplication", "public class Bureau {", "    public static void main(String[] args) {", "        @", "    }", "}"],
      reponses: ["SpringApplication.run(Bureau.class, args);"],
      faux: [
        { t: "SpringApplication.run(Bureau, args);", non: "Java veut la classe elle-même : son nom, puis <code>.class</code>." },
        { t: "Bureau.run(args);", non: "Le Bureau ne sait pas se lancer tout seul. C'est <code>SpringApplication</code> qui s'en charge." },
        { t: "new Bureau();", non: "Ici, on ne fabrique rien soi-même. On demande à Spring de démarrer." }
      ],
      preuve: { lang: "spring", dans: ["// Bureau.java", "@", "// console", "System.out.println(contexte.isRunning() ? \"BANG.\" : \"\");"], sortie: "BANG." },
      indices: [
        "La méthode s'appelle comme « courir », en anglais.",
        "Deux choses entre les parenthèses : quoi lancer, et <code>args</code>.",
        "<code>SpringApplication.run(…, args);</code> : il manque la classe, avec son <code>.class</code>."
      ],
      reussite: "Tu prends ton élan. <strong>BANG.</strong> Un tuyau siffle. Une ampoule s'allume, puis dix, puis cent. Quelque part dans la colline, une énorme horloge se remet à compter."
    }
  ],
  fin: "Le long des murs, il y a des étagères. Sur les étagères, des pots, des centaines de pots. Et dans chaque pot, quelque chose bouge. Une tête sort. Toute blanche, avec deux petites feuilles vertes sur le dessus. Elle bâille. Elle regarde l'horloge. « On est en <strong>RETARD</strong> ! »",
  acquis: "Tu sais commander une brique, démarrer une application Spring Boot, et trouver sa porte.",
  suite: "Trois cent douze employés courent en tous sens. Au milieu du hall, un bocal haut comme une maison. Dessus, une étiquette : <em>À terminer avant le 20 mars.</em> Un des mots est plus pâle que les autres. Le chat regarde ailleurs. Et Tison éternue."
};
