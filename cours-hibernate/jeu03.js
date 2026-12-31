/* Leçon 3 — « Séance tenante », épisode 3 : @Entity, @Id, @GeneratedValue, @Column, le constructeur sans argument.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Qui m'a tuée ?",
  decor: "manoir-chignon",
  decorFin: "manoir-douze",
  avant: "Perséverin marmonne tout ce qu'il fait. Et dans l'escalier, une forme pâle a dit : « Enfin. »",
  debut: "C'est une brume, en forme de dragon, avec un chignon. « Grand-tante Hortense, dit la brume. Je suis morte, et je veux savoir qui m'a tuée. » Elle sort un carnet. Le crayon passe au travers de sa patte. « Zut. Il me faudrait un peu plus de <em>consistance</em>. »",
  but: "Donner une forme à Hortense : une classe Java, fidèle à sa ligne du registre.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tu as sa classe : un numéro, un prénom, une date d'arrivée. Mais Perséverin passe devant sans la voir. « Une classe ? Quelle classe ? Il y en a des milliers. Dites-moi laquelle est au registre. »",
      demande: "Quelle étiquette fait de cette classe une entité ?",
      montre: ["@", "@Table(name = \"occupant\")", "public class Occupant {"],
      choix: [
        { t: "@Column", non: "Celle-là décrit une colonne. Elle se colle sur un attribut, pas sur la classe." },
        { t: "@Entity", oui: true },
        { t: "@Id", non: "Elle marque la clé. Ce n'est pas la classe qui est la clé, c'est un de ses attributs." }
      ],
      preuve: { lang: "spring", dans: ["// Occupant.java", "@", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "protected Occupant() { }", "public String getPrenom() { return prenom; }", "}", "// console", "System.out.println(em.find(Occupant.class, 2L).getPrenom());"], sortie: "Hortense" },
      indices: [
        "Une classe reliée à une table porte un nom, depuis la leçon 1.",
        "Le même mot, en anglais, avec une majuscule.",
        "On dit : une <em>entité</em>."
      ],
      reussite: "« Ah ! Celle-là. » Une lueur passe dans l'escalier. Un museau se dessine, puis un chignon, puis une paire de lunettes. « C'est mieux, dit Hortense. Continuez. »",
      trouve: "<code>@Entity</code> relie une classe à une table ; <code>@Table</code> en donne le nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et tout se déchire. « <em>No default constructor</em>, dit Perséverin, navré. Je fabrique d'abord une forme vide. Je la remplis après, colonne par colonne. Là, on m'oblige à donner un prénom tout de suite. »",
      demande: "Écris le constructeur qui manque : <code>protected</code>, sans argument, et vide.",
      montre: ["public class Occupant {", "    // id, prenom, dateArrivee", "", "    public Occupant(String prenom) {", "        this.prenom = prenom;", "    }", "", "    @"],
      reponses: ["protected Occupant() { }"],
      faux: [
        { t: "protected void Occupant() { }", non: "Avec <code>void</code>, c'est une méthode qui porte un drôle de nom. Un constructeur n'annonce rien." },
        { t: "protected Occupant(String prenom) { }", non: "Celui-là demande encore un prénom. On le veut les mains vides." },
        { t: "public Occupant() { }", non: "Ça marcherait. Mais garde-le <code>protected</code> : il n'est là que pour Perséverin.", marche: true },
        { t: "protected Occupant();", non: "Il lui faut un corps, même vide : une paire d'accolades." }
      ],
      preuve: { lang: "spring", dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\")", "@", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "public String getPrenom() { return prenom; }", "}", "// console", "System.out.println(em.find(Occupant.class, 2L).getPrenom());"], sortie: "Hortense" },
      indices: [
        "Un constructeur porte le nom de la classe, et rien devant, à part qui a le droit de s'en servir.",
        "Entre ses parenthèses : rien. Entre ses accolades : rien non plus.",
        "<code>protected …() { }</code>"
      ],
      reussite: "La forme se fabrique, vide, puis se remplit. Hortense tient debout. Elle attrape son crayon. Il ne tombe plus. « <em>Voilà</em> », dit-elle, et elle écrit : <em>Suspects</em>.",
      trouve: "Une entité a toujours un constructeur sans argument : Hibernate crée d'abord, et remplit ensuite."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Et ma date d'arrivée ? Elle est vide. Une dame a le droit de cacher son âge, mais pas de le perdre. » En bas, la colonne s'appelle <code>date_arrivee</code>. En haut, l'attribut s'appelle autrement.",
      demande: "Colle sur l'attribut l'étiquette qui donne le vrai nom de la colonne.",
      montre: ["@", "private LocalDate dateArrivee;"],
      reponses: ["@Column(name = \"date_arrivee\")"],
      faux: [
        { t: "@Column(\"date_arrivee\")", non: "Dis ce que c'est : <code>name = …</code>. Une étiquette <code>@Column</code> peut dire bien d'autres choses." },
        { t: "@Column(name = \"dateArrivee\")", non: "Ça, c'est le nom d'en haut. Il faut celui d'en bas, avec son tiret." },
        { t: "@Table(name = \"date_arrivee\")", non: "Ce n'est pas une table, c'est une colonne." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@", "protected Occupant() { }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// console", "System.out.println(em.find(Occupant.class, 2L).getDateArrivee());"], sortie: "1792-10-19" },
      indices: [
        "« Colonne », en anglais, avec une majuscule et un @.",
        "Entre les parenthèses : <code>name = </code>, puis le nom, entre guillemets.",
        "Recopie le nom d'en bas, lettre par lettre."
      ],
      reussite: "« 19 octobre 1792. » Hortense vérifie son reflet dans la théière. « Je ne les fais pas », dit-elle. Personne n'ose répondre. Tison ouvre la bouche. Tu la lui fermes.",
      trouve: "<code>@Column(name = \"…\")</code> relie un attribut à une colonne qui porte un autre nom."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Il lui faut son numéro, dit Perséverin. C'est le registre qui les distribue, un par un, sans jamais en resservir un seul. Un numéro donné est donné pour toujours. » Il a baissé la voix sur les derniers mots.",
      demande: "Deux étiquettes : l'attribut est la clé, et c'est l'<code>AUTO_INCREMENT</code> de MySQL qui la fournit.",
      montre: ["@", "private Long id;"],
      reponses: ["@Id\n@GeneratedValue(strategy = GenerationType.IDENTITY)", "@GeneratedValue(strategy = GenerationType.IDENTITY)\n@Id"],
      faux: [
        { t: "@Id", non: "C'est bien la clé. Mais sans la deuxième étiquette, il faudrait inventer le numéro toi-même." },
        { t: "@GeneratedValue(strategy = GenerationType.IDENTITY)", non: "La base fournit… quoi ? Rien ne dit que c'est la clé." },
        { t: "@Id\n@GeneratedValue(strategy = GenerationType.AUTO)", non: "Avec <code>AUTO</code>, il irait chercher les numéros ailleurs, dans une table qui n'existe pas. Avec MySQL, c'est l'autre." }
      ],
      preuve: { lang: "spring", dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@", "@Column(nullable = false, length = 40) private String prenom;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "}", "// console", "tx.begin(); Occupant essai = new Occupant(\"Essai\"); em.persist(essai); tx.commit(); System.out.println(essai.getId() != null);"], sortie: "true" },
      indices: [
        "La première tient en deux lettres.",
        "La seconde dit : « valeur générée ». Entre ses parenthèses, <code>strategy = …</code>",
        "<code>@…</code>, puis <code>@GeneratedValue(strategy = GenerationType.…)</code>"
      ],
      reussite: "Numéro 2. Hortense est complète. On voit encore un peu le mur à travers, mais elle a du caractère, et un regard qui ne lâche rien. « Bien, dit-elle. Au travail. »"
    }
  ],
  fin: "« Nous étions tous à table, dicte-t-elle en écrivant. C'était le soir. Tout à coup, <em>quelqu'un</em> a éteint la lumière. Et quand on l'a rallumée, nous étions… comme ça. » Elle passe la patte à travers la théière. « Celui qui a éteint la lumière est l'assassin. »",
  acquis: "Tu sais écrire une entité : la classe, sa clé, ses colonnes, et le constructeur vide.",
  suite: "« Vous dites <em>nous</em> », remarque Tison. Dans le couloir, les portes s'ouvrent. Une. Deux. Onze. Des formes pâles, des bonnets de nuit, un très grand-père plié en quatre pour passer. « Nous sommes douze, dit Hortense. Et l'assassin est parmi nous. »"
};
