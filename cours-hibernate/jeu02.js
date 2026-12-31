/* Leçon 2 — « Séance tenante », épisode 2 : persistence.xml, l'adresse de la base, show_sql, la fabrique d'EntityManager.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Voilà. Vous savez tout",
  decor: "manoir-the",
  decorFin: "manoir-brume",
  avant: "Tison a acheté Revenez-Y. Sur la treizième porte, une plaque toute neuve : FEU TISON.",
  debut: "« Je suis mort », dit Tison. Il se palpe. Il se pince. « C'est écrit. » Perséverin apporte le thé. « Je vais tout vous expliquer. C'est très important. Dans la chambre du fond, il y a… » Ses yeux se ferment. Une seconde. Deux. Trois. « … Voilà, dit-il. Vous savez tout. »",
  but: "Le faire parler autrement : qu'il dise à voix haute tout ce qu'il fait.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il travaille comme on le lui a dit, une fois pour toutes, dans un fichier : <code>persistence.xml</code>. La première ligne lui apprend où est la cave. Elle a une adresse, comme tout le monde.",
      demande: "Quelle adresse mène au registre de Revenez-Y ?",
      montre: ["<property name=\"jakarta.persistence.jdbc.url\"", "          @ />"],
      choix: [
        { t: "value=\"http://localhost:3306/revenezy\"", non: "<code>http</code>, c'est pour lire une page. Pour une base, on passe par JDBC." },
        { t: "value=\"jdbc:mysql://localhost:3306/revenezy\"", oui: true },
        { t: "value=\"jdbc:mysql://localhost:3360/revenezy\"", non: "3360 ? Personne n'écoute à cette porte. Celle de MySQL a les mêmes chiffres, dans un autre ordre." }
      ],
      preuve: { lang: "spring", dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "@", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// console", "System.out.println(em.find(Occupant.class, 2L).getPrenom());"], sortie: "Hortense" },
      indices: [
        "Quatre morceaux : comment on parle, à quelle maison, à quelle porte, et le nom de la base.",
        "On parle JDBC, et la base est une base MySQL.",
        "La porte de MySQL, c'est 3306."
      ],
      reussite: "Perséverin relit l'adresse à mi-voix. <em>Localhost</em>, c'est ici. 3306, c'est la petite porte sous l'escalier. « Je la connais, dit-il. J'y passe plus que chez moi. »",
      trouve: "L'adresse d'une base : <code>jdbc:mysql://hôte:port/base</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et s'il marmonnait tout ce qu'il descend chercher ? On l'entendrait travailler. On saurait enfin ce qu'il fait, en bas, à trois heures du matin. Il y a un réglage pour ça.",
      demande: "Écris le <code>name=\"…\"</code> du réglage qui affiche chaque requête SQL dans la console.",
      montre: ["<property @ value=\"true\"/>"],
      reponses: ["name=\"hibernate.show_sql\""],
      faux: [
        { t: "name=\"hibernate.format_sql\"", non: "Celui-là met joliment en forme ce qui s'affiche. Encore faut-il que ça s'affiche." },
        { t: "name=\"spring.jpa.show-sql\"", non: "Ça, c'est son nom dans Spring Boot. Ici, on s'adresse à Hibernate, en direct." },
        { t: "name=\"show_sql\"", non: "Il manque à qui l'on parle : <code>hibernate.</code>, d'abord." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/><property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "@", "</properties></persistence-unit>", "// console", "em.find(Occupant.class, 2L);"], sortie: "Hibernate: select o1_0.id,o1_0.date_arrivee,o1_0.prenom from occupant o1_0 where o1_0.id=?" },
      indices: [
        "Deux mots séparés par un point : à qui l'on parle, puis ce qu'on lui demande.",
        "« Montrer », en anglais, un tiret bas, et le nom du langage de la base.",
        "<code>name=\"hibernate.s…_…\"</code>"
      ],
      reussite: "Un murmure monte de la cave. « <em>Hibernate, select, from occupant…</em> » Tison se cache sous la nappe. « C'est lui, dis-tu. — Je <em>sais</em> que c'est lui, dit la nappe. »",
      trouve: "Avec <code>show_sql</code>, Hibernate dit à voix haute chaque requête qu'il envoie."
    },
    {
      type: "toucher",
      recit: "On lui demande de parler plus lentement. Il articule. <code>o1_0</code>, c'est le petit nom qu'il donne à la table, pour aller plus vite. Le point d'interrogation, c'est le numéro que tu as demandé.",
      demande: "Qu'est-il allé chercher, exactement ?",
      montre: ["Hibernate:", "    select", "        o1_0.id,", "        o1_0.date_arrivee,", "        o1_0.prenom", "    from", "        occupant o1_0", "    where", "        o1_0.id=?"],
      choix: [
        { t: "Toute la table, triée par date", non: "Il y a un <code>where</code> : il ne remonte pas toute la cave. Et personne n'a rien trié." },
        { t: "Une ligne, avec toutes ses colonnes", non: "Une ligne, oui. Mais compte bien : il ne prend que les colonnes que ta classe connaît." },
        { t: "Trois colonnes d'une seule ligne", oui: true }
      ],
      preuve: { lang: "spring", ecran: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/><property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "<property name=\"hibernate.show_sql\" value=\"true\"/><property name=\"hibernate.format_sql\" value=\"true\"/>", "</properties></persistence-unit>", "// console", "em.find(Occupant.class, 2L);"] },
      indices: [
        "Entre <code>select</code> et <code>from</code>, ce qu'il rapporte.",
        "Après <code>where</code>, les lignes qu'il garde.",
        "Un numéro ne désigne qu'une fiche."
      ],
      reussite: "Trois colonnes, une ligne, un seul voyage. « On m'a déjà demandé la table entière, dit Perséverin. En 1953. Pour lire un prénom. » Il n'a toujours pas digéré.",
      trouve: "Le SQL affiché dit ce qui est lu, dans quelle table, et combien de fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste à le mettre en route. Il faut une fabrique : une seule, lourde, pour toute la nuit. C'est <code>Persistence</code> qui la construit, à partir du nom de l'unité écrit dans le fichier.",
      demande: "L'unité s'appelle <code>revenezyPU</code>. Fabrique la fabrique.",
      montre: ["EntityManagerFactory emf =", "    @;"],
      reponses: ["Persistence.createEntityManagerFactory(\"revenezyPU\")"],
      faux: [
        { t: "new EntityManagerFactory(\"revenezyPU\")", non: "On ne la construit pas soi-même. On la demande à <code>Persistence</code>." },
        { t: "Persistence.createEntityManager(\"revenezyPU\")", non: "Pas si vite : ça, c'est ce que la fabrique fabriquera. Il te faut d'abord la fabrique." },
        { t: "Persistence.createEntityManagerFactory(\"revenezy\")", non: "<code>revenezy</code>, c'est la base. L'unité a un autre nom, juste au-dessus." },
        { t: "Persistence.createEntityManagerFactory(revenezyPU)", non: "C'est un texte : il lui faut ses guillemets." }
      ],
      preuve: { lang: "spring", dans: ["@", "EntityManager em = emf.createEntityManager();", "System.out.println(em.find(Occupant.class, 2L).getPrenom());", "em.close(); emf.close();"], sortie: "Hortense" },
      indices: [
        "C'est la classe <code>Persistence</code> qu'on appelle, directement.",
        "« Créer », en anglais, suivi du nom du type qu'on attend, à gauche.",
        "<code>Persistence.createEntity…Factory(\"…\")</code>"
      ],
      reussite: "Quelque chose de lourd se met à tourner, tout en bas. Les ampoules frémissent. Perséverin ajuste son col. « Je suis à vous, dit-il. Jusqu'à ce qu'on ferme. »"
    }
  ],
  fin: "« Hibernate, lit Tison sur le col. Ça veut dire quoi ? — Hiberner », dit Perséverin. Il ferme les yeux. Une seconde de trop. « Sept mois sur douze, sous une couette, sans bouger une oreille. Tous les loirs font ça. » Il rouvre les yeux. « J'aimerais bien. »",
  acquis: "Tu sais dire à Hibernate où est la base, le faire parler, et le mettre en route.",
  suite: "Minuit. Dans l'escalier, quelqu'un soupire : « <em>Enfin.</em> » Ce n'est ni toi, ni Tison, ni Perséverin. Au milieu des marches, il y a une forme pâle. On voit le papier peint à travers."
};
