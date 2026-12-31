/* Leçon 4 — « Séance tenante », épisode 4 : hbm2ddl.auto, create, update, validate, et l'entité qu'on corrige.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Repartir de zéro",
  decor: "manoir-paillasson",
  decorFin: "manoir-veste",
  avant: "Douze fantômes, tous à table, le soir où quelqu'un a éteint la lumière.",
  debut: "On sonne. M. Lambris est sur le paillasson, les deux pieds bien joints. Il ne va jamais plus loin. « Je ne fais que passer. Des bruits ? Des ombres ? C'est le registre. Il est si vieux. Croyez-moi, repartez de zéro. Un réglage, un mot : <code>create</code>. C'est tellement plus <em>propre</em>. »",
  but: "Choisir ce que Perséverin aura le droit de faire au registre.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02'), (2, 'Feu', 'Hortense', '1792-10-19'), (3, 'Feu', 'Gontran', '1801-01-06'), (4, 'Feu', 'Ernestine', '1803-07-14'), (5, 'Feu', 'Théodule', '1810-03-21'), (6, 'Feu', 'Mathurin', '1811-11-11'), (7, 'Feu', 'Léontine', '1820-02-29'), (8, 'Feu', 'Zélie', '1833-05-05'), (9, 'Feu', 'Zoé', '1833-05-05'), (10, 'Feu', 'Gaspard', '1840-09-30'), (11, 'Feu', 'Victorine', '1872-06-12'), (12, 'Feu', 'Achille', '1899-12-24');"],
  etapes: [
    {
      type: "toucher",
      recit: "On essaie d'abord sur une copie. Douze lignes, bien rangées. Perséverin lit le mot. Il devient plus pâle que les fantômes. Il descend quand même : un ordre est un ordre.",
      demande: "Il remonte. Combien de lignes reste-t-il dans la copie ?",
      montre: ["<property name=\"hibernate.hbm2ddl.auto\"", "          value=\"create\"/>"],
      choix: [
        { t: "12", non: "Il a reçu l'ordre de <em>créer</em> la table. Et pour la créer, il faut d'abord qu'il n'y en ait plus." },
        { t: "0", oui: true },
        { t: "13", non: "Il n'ajoute personne. C'est même tout le contraire." }
      ],
      preuve: { lang: "spring", dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/><property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "@", "</properties></persistence-unit>", "// console", "lire(\"SELECT COUNT(*) FROM occupant\");"], sortie: "0" },
      indices: [
        "« Create », en anglais : fabriquer du neuf.",
        "Et la table d'avant, il en fait quoi ?",
        "<code>DROP</code>, puis <code>CREATE</code>. À chaque démarrage."
      ],
      reussite: "Zéro. Une table toute neuve, et parfaitement vide. Dans le couloir, douze fantômes te regardent, les yeux ronds. « C'était une <em>copie</em> », répètes-tu, très vite.",
      trouve: "<code>create</code> efface tout et refait des tables vides, à chaque démarrage."
    },
    {
      type: "toucher", code: true,
      recit: "« Le registre a toujours raison, dit Perséverin. C'est votre classe qui doit lui ressembler, pas l'inverse. Je peux comparer les deux, si vous voulez. Je ne touche à rien. Je dis seulement ce qui cloche. »",
      demande: "Quel mot lui demande de comparer, et de ne jamais rien modifier ?",
      montre: ["<property name=\"hibernate.hbm2ddl.auto\"", "          @ />"],
      choix: [
        { t: "value=\"none\"", non: "Celui-là ne touche à rien, c'est vrai. Mais il ne compare rien non plus." },
        { t: "value=\"update\"", non: "Il n'efface pas, mais il ajoute des colonnes sans demander. On a dit : ne jamais rien modifier." },
        { t: "value=\"validate\"", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/><property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "@", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; @Column(name = \"prenoms\") private String prenom; protected Occupant() { } }", "// console", ";"], sortie: "", exception: "missing column [prenoms]" },
      indices: [
        "Il ne doit rien écrire. Il en reste deux.",
        "Il doit quand même faire quelque chose : vérifier.",
        "« Valider », en anglais."
      ],
      reussite: "Perséverin chausse ses lunettes. Il descend avec ta classe sous le bras, et une règle. On l'entend mesurer.",
      trouve: "<code>validate</code> compare les entités et les tables, sans jamais rien modifier."
    },
    {
      type: "toucher", code: true,
      recit: "Il remonte, essoufflé. « <em>Schema validation: missing column [prenoms] in table [occupant].</em> » Il n'est pas fâché. Il est précis. « Une lettre, dit-il. Une toute petite lettre. »",
      demande: "On corrige la classe, jamais le registre. Quelle ligne ?",
      montre: ["@Id", "@GeneratedValue(strategy = GenerationType.IDENTITY)", "private Long id;", "", "@Column(name = \"prenoms\")", "private String prenom;", "", "@Column(name = \"date_arrivee\")", "private LocalDate dateArrivee;"],
      choix: [
        { t: "@GeneratedValue(strategy = GenerationType.IDENTITY)", non: "Le numéro vient de la base. Il n'a rien dit là-dessus." },
        { t: "@Column(name = \"prenoms\")", oui: true },
        { t: "@Column(name = \"date_arrivee\")", non: "Celle-là existe bien, en bas. Relis ce qu'il a dit : il donne le nom de la colonne qu'il ne trouve pas." }
      ],
      preuve: { lang: "spring", dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/><property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "<property name=\"hibernate.hbm2ddl.auto\" value=\"validate\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@", "protected Occupant() { }", "public String getPrenom() { return prenom; }", "}", "// console", "System.out.println(em.find(Occupant.class, 2L).getPrenom());"], corrige: "@Column(name = \"prenom\")", sortie: "Hortense" },
      indices: [
        "Le message nomme la colonne, entre crochets.",
        "<em>missing</em> : elle manque, en bas.",
        "Un seul prénom par personne. Pas de <code>s</code>."
      ],
      reussite: "La lettre de trop s'en va. Hortense, qui avait perdu son prénom pendant deux minutes, le retrouve et le serre contre elle. « Ne refaites <em>jamais</em> ça », dit-elle.",
      trouve: "Quand ça ne colle pas, on corrige l'entité : la base est la référence."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« Écrivez-le noir sur blanc, dit Perséverin. Que plus personne, jamais, ne me demande de repartir de zéro. » Il a dit <em>jamais</em> comme on ferme un verrou.",
      demande: "Écris toute la ligne : la propriété, et le mot qui vérifie sans rien modifier.",
      montre: ["<properties>", "  @", "</properties>"],
      reponses: ["<property name=\"hibernate.hbm2ddl.auto\" value=\"validate\"/>"],
      faux: [
        { t: "<property name=\"hibernate.hbm2ddl.auto\" value=\"create\"/>", non: "C'est exactement ce que voulait M. Lambris. Douze fantômes font non de la tête." },
        { t: "<property name=\"hbm2ddl.auto\" value=\"validate\"/>", non: "Il manque à qui l'on parle : <code>hibernate.</code>, d'abord. Sinon, personne n'écoute." },
        { t: "hibernate.hbm2ddl.auto=validate", non: "Ça, c'est la façon d'un fichier <code>.properties</code>. Ici, il faut une balise <code>&lt;property … /></code>." }
      ],
      preuve: { lang: "spring", dans: ["// persistence.xml", "<persistence-unit name=\"revenezyPU\">", "@", "</persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; @Column(name = \"prenoms\") private String prenom; protected Occupant() { } }", "// console", "emf = Persistence.createEntityManagerFactory(\"revenezyPU\", Map.of(\"jakarta.persistence.jdbc.url\", jdbc().getMetaData().getURL(), \"jakarta.persistence.jdbc.user\", \"root\", \"jakarta.persistence.jdbc.password\", \"root\"));"], sortie: "", exception: "missing column [prenoms]" },
      indices: [
        "Une balise <code>property</code>, avec deux attributs : <code>name</code> et <code>value</code>.",
        "Le nom commence par <code>hibernate.</code>, et finit par <code>.auto</code>.",
        "<code>&lt;property name=\"hibernate.hbm…\" value=\"va…\"/></code>"
      ],
      reussite: "« Tout y est, dit-il. Pas une lettre de travers. » Il hésite. « Il y a même une colonne de trop, en bas. <em>nom</em>. Vous ne la lisez pas. — C'est grave ? — Non, dit-il. C'est dommage. »"
    }
  ],
  fin: "« Comme vous voudrez », dit M. Lambris. Il sourit toujours, mais seulement avec la bouche. « Une toute petite chose. Si vous trouvez un stylo, violet, prévenez-moi. J'y tiens <em>énormément</em>. » Derrière toi, sans un bruit, Perséverin reboutonne sa veste.",
  acquis: "Tu sais ce que chaque réglage fait aux tables, et garder la base comme référence.",
  suite: "« Vous dormez ici depuis trois nuits, toussote Perséverin. L'usage veut que tout occupant signe le registre. — On reçoit un numéro ? demande Tison. — On reçoit un numéro. — Je veux le treize. » Perséverin laisse tomber le sucrier."
};
