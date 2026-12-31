/* Leçon 8 — « Séance tenante », épisode 8 : @ManyToOne, @JoinColumn, poser un objet et non un numéro, getReference.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Minuit, baignoire",
  decor: "manoir-carnet",
  decorFin: "manoir-petits-pas",
  avant: "Condamné, mais encore là : c'est la quatrième façon d'être. Et Tison fait le guet dans le couloir.",
  debut: "À l'aube, Tison n'a pas fermé l'œil, et son carnet est plein. <em>Minuit, baignoire, Ernestine : elle chantait. Une heure, cuisine, Gaspard : il goûtait une soupe qu'il ne peut pas goûter.</em> « Douze fantômes, dit-il fièrement, quarante et une apparitions ! » Hortense soupire. « Rangez-moi ça. »",
  but: "Relier chaque apparition à son fantôme.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String prenom;", "@Column(name = \"date_arrivee\") private LocalDate dateArrivee;", "protected Occupant() { }", "public Occupant(String prenom) { this.prenom = prenom; }", "public Long getId() { return id; }", "public String getPrenom() { return prenom; }", "public void setPrenom(String prenom) { this.prenom = prenom; }", "public LocalDate getDateArrivee() { return dateArrivee; }", "}", "// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String lieu;", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"occupant_id\", nullable = false) private Occupant occupant;", "protected Apparition() { }", "public Apparition(String lieu) { this.lieu = lieu; }", "public Long getId() { return id; }", "public String getLieu() { return lieu; }", "public Occupant getOccupant() { return occupant; }", "public void setOccupant(Occupant occupant) { this.occupant = occupant; }", "}", "// registre.sql", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, humeur VARCHAR(40));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 'distrait'), (2, 'Feu', 'Hortense', '1792-10-19', 'soupçonneuse'), (3, 'Feu', 'Gontran', '1801-01-06', 'nerveux'), (4, 'Feu', 'Ernestine', '1803-07-14', 'en voix'), (5, 'Feu', 'Théodule', '1810-03-21', 'ponctuel'), (6, 'Feu', 'Mathurin', '1811-11-11', 'boudeur'), (7, 'Feu', 'Léontine', '1820-02-29', 'glaciale'), (8, 'Feu', 'Zélie', '1833-05-05', 'joyeuse'), (9, 'Feu', 'Zoé', '1833-05-05', 'joyeuse'), (10, 'Feu', 'Gaspard', '1840-09-30', 'inquiet'), (11, 'Feu', 'Victorine', '1872-06-12', 'absente'), (12, 'Feu', 'Achille', '1899-12-24', 'absent'), (14, NULL, 'Tison', '2026-11-01', 'fier'), (15, NULL, 'Moi', '2026-11-01', 'fatigué');", "CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));", "INSERT INTO apparition (lieu, occupant_id) VALUES ('cuisine', 10), ('baignoire', 4), ('miroir', 2), ('escalier', 1), ('escalier', 2);"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Hortense peut apparaître dix fois dans la même nuit. Mais une apparition, c'est toujours <em>un seul</em> fantôme. Plusieurs apparitions, un occupant. C'est donc l'apparition qui garde le lien.",
      demande: "Dans la classe <code>Apparition</code>, quelle étiquette va sur ce champ ?",
      montre: ["@", "private Occupant occupant;"],
      choix: [
        { t: "@OneToMany", non: "Ça, c'est vu de l'autre bout : une Hortense, plusieurs apparitions. Ici, tu es dans l'apparition." },
        { t: "@Column", non: "Un occupant ne tient pas dans une colonne. C'est quelqu'un, avec sa propre ligne." },
        { t: "@ManyToOne(fetch = FetchType.LAZY)", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition { @Id private Long id; protected Apparition() { } public Occupant getOccupant() { return occupant; }", "@JoinColumn(name = \"occupant_id\")", "@", "}", "// console", "System.out.println(em.find(Apparition.class, 3L).getOccupant().getPrenom());"], sortie: "Hortense" },
      indices: [
        "Lis-la à voix haute : « plusieurs apparitions vers un occupant ».",
        "« Plusieurs vers un », en anglais.",
        "Et l'on ajoute <code>LAZY</code>, pour ne pas ramener l'occupant quand on n'en a pas besoin."
      ],
      reussite: "« Plusieurs vers un, répète Perséverin. Et <em>paresseux</em>, en plus ? — Paresseux : vous n'allez le chercher que si on le demande. » Il te serre la patte. Longtemps.",
      trouve: "Le côté « plusieurs » porte <code>@ManyToOne</code>, et la clé étrangère avec."
    },
    {
      type: "ecrire", comme: "code",
      recit: "En bas, dans la table <code>apparition</code>, une colonne garde le numéro du fantôme. Elle s'appelle <code>occupant_id</code>, et elle ne peut pas rester vide : une apparition sans personne, ça n'existe pas.",
      demande: "Écris l'étiquette qui nomme cette colonne de jonction, et la rend obligatoire.",
      montre: ["@ManyToOne(fetch = FetchType.LAZY)", "@", "private Occupant occupant;"],
      reponses: ["@JoinColumn(name = \"occupant_id\", nullable = false)", "@JoinColumn(nullable = false, name = \"occupant_id\")"],
      faux: [
        { t: "@Column(name = \"occupant_id\", nullable = false)", non: "Une colonne ordinaire garde une valeur. Celle-ci garde un lien : c'est une colonne de <em>jonction</em>." },
        { t: "@JoinColumn(name = \"occupant\", nullable = false)", non: "Ça, c'est le nom de l'attribut, en haut. La colonne, en bas, finit par <code>_id</code>." },
        { t: "@JoinColumn(name = \"occupant_id\")", non: "Le nom est juste. Dis aussi qu'elle ne peut pas rester vide.", marche: true }
      ],
      preuve: { lang: "spring", dans: ["// Apparition.java", "@Entity @Table(name = \"apparition\") public class Apparition { @Id private Long id; protected Apparition() { } public Occupant getOccupant() { return occupant; }", "@", "}", "// console", "System.out.println(em.find(Apparition.class, 3L).getOccupant().getPrenom());"], sortie: "Hortense" },
      indices: [
        "« Joindre » et « colonne », en anglais, collés.",
        "Deux réglages : son nom, puis le même mot que pour un prénom obligatoire.",
        "<code>@J…C…(name = \"occupant_id\", nullable = …)</code>"
      ],
      reussite: "Le lien tient. Chaque apparition du carnet a maintenant son fil, qui descend jusqu'au bon fantôme. Tison en est à la vingt-troisième, et il tire la langue.",
      trouve: "<code>@JoinColumn(name = \"…_id\")</code> nomme la clé étrangère, du côté qui la porte."
    },
    {
      type: "toucher", code: true,
      recit: "Vingt-quatrième : <em>cave à vin, Gaspard</em>. Il cherchait du sel. Tison veut écrire le numéro 10, comme en bas. « En haut, on ne parle pas en numéros », dit Perséverin.",
      demande: "Que met-on entre les parenthèses ?",
      montre: ["Occupant gaspard = em.find(Occupant.class, 10L);", "", "Apparition a = new Apparition(\"cave à vin\");", "a.setOccupant(@);", "em.persist(a);"],
      choix: [
        { t: "10L", non: "Un numéro n'est pas un occupant. Java refuse, et il a raison." },
        { t: "gaspard", oui: true },
        { t: "\"Gaspard\"", non: "Un prénom non plus n'est pas un occupant. Donne-lui l'objet entier." }
      ],
      preuve: { lang: "spring", dans: ["tx.begin();", "@", "tx.commit(); lire(\"SELECT lieu, occupant_id FROM apparition WHERE id = 6\");"], sortie: "cave à vin | 10" },
      indices: [
        "Regarde le type du champ : <code>Occupant</code>.",
        "Tu en as un sous la main, deux lignes plus haut.",
        "C'est une variable."
      ],
      reussite: "Tu poses un objet. Perséverin, lui, écrit 10 dans la bonne colonne. Chacun parle sa langue, et personne n'a eu à recopier un numéro.",
      trouve: "On pose un objet ; Hibernate en tire le numéro et remplit la clé étrangère."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il descend chercher Gaspard, tout entier, rien que pour lire son numéro. Un numéro que tu connais déjà. Puis il remonte. Puis il redescend écrire. Il en reste dix-sept.",
      demande: "Pose l'occupant 10 <em>sans</em> le faire chercher : demande une simple référence.",
      montre: ["Apparition a = new Apparition(\"cuisine, encore\");", "a.setOccupant(@);", "em.persist(a);"],
      reponses: ["em.getReference(Occupant.class, 10L)", "em.getReference(Occupant.class, 10)"],
      faux: [
        { t: "em.find(Occupant.class, 10L)", non: "Ça marche, mais il descend pour rien : un voyage de trop, dix-sept fois." },
        { t: "new Occupant(10L)", non: "Un occupant tout neuf ? Le registre ne le connaît pas, et il refuse." },
        { t: "Occupant.class", non: "Ça, c'est le moule. Il faut dire lequel." }
      ],
      preuve: { lang: "spring", dans: ["tx.begin();", "@", "tx.commit(); combien(); lire(\"SELECT lieu, occupant_id FROM apparition WHERE id = 6\");"], sortie: "1\ncuisine, encore | 10" },
      indices: [
        "Pas <code>find</code>. Son cousin, celui qui ne se déplace pas.",
        "« Obtenir une référence », en anglais.",
        "<code>em.get…(Occupant.class, …)</code>"
      ],
      reussite: "Un seul voyage. La référence est une doublure, toute creuse : elle ne sait que son numéro, et c'est assez. Perséverin te regarde comme si tu lui avais offert une chaise."
    }
  ],
  fin: "Quarante apparitions rangées. Il en reste une, tout en bas de la dernière page. <em>Trois heures, couloir du fond, petits pas, un rire.</em> « Et le fantôme ? » demande Hortense. Tison ne sait pas. <code>nullable = false</code> : le registre n'en veut pas. Une apparition a forcément quelqu'un.",
  acquis: "Tu sais relier deux entités, nommer la clé étrangère, et poser un lien sans un voyage de trop.",
  suite: "« Un courant d'air », dit Perséverin, et il efface la ligne. C'est la deuxième fois qu'il le dit. Il a mis du sucre dans le sel. Et dans le couloir du fond, sur la poussière, il y a des traces. Minuscules. Elles s'arrêtent devant la treizième porte."
};
