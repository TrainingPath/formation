/* Leçon 11 — « Séance tenante », épisode 11 : @OneToOne, @Embeddable et @Embedded.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Séance tenante",
  titre: "Le nom sur la porte",
  decor: "manoir-portraits",
  decorFin: "manoir-feu",
  avant: "On a surpris Perséverin avec des chaînes, à trois heures du matin. Il n'a rien expliqué.",
  debut: "Hortense a convoqué tout le monde dans la galerie. Perséverin est assis au milieu, ficelé dans une écharpe. Il dort. « Il nie, dit Hortense. Passons aux preuves. Chaque occupant a un portrait au mur, et une plaque sur sa porte. Rien ne ment moins qu'une plaque. »",
  but: "Ranger les portraits et les plaques, chacun à sa manière.",
  projet: ["// pom : hibernate", "// persistence.xml", "<persistence-unit name=\"revenezyPU\"><properties>", "<property name=\"jakarta.persistence.jdbc.url\" value=\"jdbc:mysql://localhost:3306/revenezy\"/>", "<property name=\"jakarta.persistence.jdbc.user\" value=\"root\"/><property name=\"jakarta.persistence.jdbc.password\" value=\"secret\"/>", "</properties></persistence-unit>", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Embedded private Plaque plaque;", "@OneToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"portrait_id\", unique = true) private Portrait portrait;", "protected Occupant() { }", "public Occupant(Plaque plaque) { this.plaque = plaque; }", "public Long getId() { return id; }", "public Plaque getPlaque() { return plaque; }", "public Portrait getPortrait() { return portrait; }", "}", "// Portrait.java", "@Entity @Table(name = \"portrait\") public class Portrait {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;", "@Column(nullable = false, length = 40) private String cadre;", "protected Portrait() { }", "public Long getId() { return id; }", "public String getCadre() { return cadre; }", "}", "// Plaque.java", "@Embeddable public class Plaque {", "@Column(length = 40) private String nom;", "@Column(length = 40) private String prenom;", "protected Plaque() { }", "public Plaque(String nom, String prenom) { this.nom = nom; this.prenom = prenom; }", "public String getNom() { return nom; }", "public String getPrenom() { return prenom; }", "}", "// registre.sql", "CREATE TABLE portrait (id BIGINT PRIMARY KEY AUTO_INCREMENT, cadre VARCHAR(40) NOT NULL);", "INSERT INTO portrait (cadre) VALUES ('chêne'), ('argent'), ('bambou'), ('bronze'), ('acajou'), ('sapin'), ('laine'), ('rose'), ('rose'), ('cuivre'), ('tilleul'), ('tilleul');", "CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE, portrait_id BIGINT UNIQUE, FOREIGN KEY (portrait_id) REFERENCES portrait(id));", "INSERT INTO occupant VALUES (1, 'Feu', 'Anatole', '1790-04-02', 1), (2, 'Feu', 'Hortense', '1792-10-19', 2), (3, 'Feu', 'Gontran', '1801-01-06', 3), (4, 'Feu', 'Ernestine', '1803-07-14', 4), (5, 'Feu', 'Théodule', '1810-03-21', 5), (6, 'Feu', 'Mathurin', '1811-11-11', 6), (7, 'Feu', 'Léontine', '1820-02-29', 7), (8, 'Feu', 'Zélie', '1833-05-05', 8), (9, 'Feu', 'Zoé', '1833-05-05', 9), (10, 'Feu', 'Gaspard', '1840-09-30', 10), (11, 'Feu', 'Victorine', '1872-06-12', 11), (12, 'Feu', 'Achille', '1899-12-24', 12), (14, NULL, 'Tison', '2026-11-01', NULL), (15, NULL, 'Moi', '2026-11-01', NULL);"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Un portrait a un numéro au dos, un cadre, une vie à lui : on peut le décrocher, le restaurer, le prêter. Il a sa table. Chaque occupant n'en a qu'un, et chaque portrait n'a qu'un modèle.",
      demande: "Quelle étiquette relie un occupant à son portrait ?",
      montre: ["@", "@JoinColumn(name = \"portrait_id\", unique = true)", "private Portrait portrait;"],
      choix: [
        { t: "@OneToMany", non: "Une galerie entière d'Hortense ? Elle adorerait. Mais elle n'en a qu'un." },
        { t: "@Column", non: "Un tableau n'entre pas dans une case. Il a sa propre table." },
        { t: "@OneToOne(fetch = FetchType.LAZY)", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; protected Occupant() { } public Portrait getPortrait() { return portrait; }", "@", "}", "// console", "System.out.println(em.find(Occupant.class, 2L).getPortrait().getCadre());"], sortie: "argent" },
      indices: [
        "Un modèle, un tableau.",
        "« Un vers un », en anglais.",
        "Et <code>LAZY</code>, toujours : un tableau, c'est lourd à remonter."
      ],
      reussite: "Hortense, cadre d'argent. Le sourire est un peu forcé. « Le peintre était amoureux de Léontine », explique-t-elle. Les aiguilles s'arrêtent. Puis elles reprennent, plus vite.",
      trouve: "<code>@OneToOne</code>, pour deux entités qui vont par paire ; la clé étrangère est <code>unique</code>."
    },
    {
      type: "toucher", code: true,
      recit: "Une plaque, c'est autre chose. Pas de numéro, pas de vie à elle. Personne ne demande jamais « la plaque 12 ». Ce sont deux colonnes de la table <code>occupant</code>, qu'on voudrait tenir ensemble.",
      demande: "Quelle étiquette pour cette classe sans identité ?",
      montre: ["@", "public class Plaque {", "    private String nom;", "    private String prenom;"],
      choix: [
        { t: "@Entity", non: "Une entité a une clé. Une plaque n'en a pas, et n'en veut pas." },
        { t: "@Embeddable", oui: true },
        { t: "@Id", non: "Pas de numéro, justement. Elle vit et disparaît avec sa porte." }
      ],
      preuve: { lang: "spring", dans: ["// Plaque.java", "@", "protected Plaque() { } public String getPrenom() { return prenom; } }", "// Occupant.java", "@Entity @Table(name = \"occupant\") public class Occupant { @Id private Long id; private Plaque plaque; protected Occupant() { } public Plaque getPlaque() { return plaque; } }", "// console", "System.out.println(em.find(Occupant.class, 2L).getPlaque().getPrenom());"], sortie: "Hortense" },
      indices: [
        "Elle ne vit pas seule : elle monte à bord d'une autre classe.",
        "« Qu'on peut embarquer. »",
        "En anglais, ça commence comme <em>embed</em>."
      ],
      reussite: "Embarquable. Pas de table, pas de numéro : la classe tient deux colonnes par la main, et c'est tout. « Deux ? dit Tison. Je croyais qu'il n'y avait que le prénom. »",
      trouve: "<code>@Embeddable</code> : une classe sans clé, dont les colonnes vivent dans la table de l'autre."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il reste à la visser sur sa porte. Dans <code>Occupant</code>, un champ, et l'étiquette qui dit : elle est à bord. Perséverin ouvre un œil, voit le tournevis, et le referme.",
      demande: "Écris les deux lignes : l'étiquette, puis le champ privé <code>plaque</code>.",
      montre: ["public class Occupant {", "    // …", "    @"],
      reponses: ["@Embedded\nprivate Plaque plaque;"],
      faux: [
        { t: "@Embeddable\nprivate Plaque plaque;", non: "Celle-là se colle sur la classe : <em>on peut</em> l'embarquer. Ici, c'est fait : elle <em>est</em> embarquée." },
        { t: "@OneToOne\nprivate Plaque plaque;", non: "Pour ça, il faudrait que la plaque ait sa table et son numéro." },
        { t: "@Embedded\nprivate String plaque;", non: "Un texte n'a rien à embarquer. Le type, c'est la classe qu'on vient d'étiqueter." }
      ],
      preuve: { lang: "spring", dans: ["// Occupant.java", "@Entity @Table(name = \"occupant\")", "@", "@Id private Long id; protected Occupant() { } public Plaque getPlaque() { return plaque; } }", "// console", "System.out.println(em.find(Occupant.class, 2L).getPlaque().getPrenom());"], sortie: "Hortense" },
      indices: [
        "Le même mot que sur la classe, à la fin près.",
        "« Embarquable » devient « embarquée ».",
        "<code>@Embed…</code>, puis <code>private</code>, le type, le nom."
      ],
      reussite: "Vissée. Hortense caresse sa plaque du bout de la griffe. « Relisez-la-moi, dit-elle. En entier. Le prénom, tout le monde le lit. L'autre moitié, jamais. »",
      trouve: "<code>@Embedded</code> embarque l'objet : ses colonnes sont dans la table de celui qui le porte."
    },
    {
      type: "ecrire", comme: "code",
      recit: "L'autre moitié. La colonne que Perséverin avait trouvée <em>en trop</em>, le premier jour. Celle que personne ne lisait. Tison monte sur une chaise.",
      demande: "D'<code>o</code>, va chercher la plaque, puis son <code>nom</code>. En une seule expression.",
      montre: ["Occupant o = em.find(Occupant.class, 2L);", "System.out.println(@);"],
      reponses: ["o.getPlaque().getNom()"],
      faux: [
        { t: "o.getNom()", non: "L'occupant ne le sait pas lui-même. Demande à sa plaque." },
        { t: "o.plaque.nom", non: "Les champs sont privés. On frappe : on passe par les accesseurs." },
        { t: "o.getPlaque().getPrenom()", non: "Ça, c'est la moitié que tout le monde lit déjà." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["@"], sortie: "Feu" },
      indices: [
        "Deux accesseurs, l'un après l'autre.",
        "D'abord la plaque.",
        "<code>o.get…().get…()</code>"
      ],
      reussite: "<strong>Feu.</strong> « Eh bien oui, dit Hortense. Feu. C'est notre <em>nom</em>. Famille Feu. Des dragons, depuis six siècles. Pourquoi, vous pensiez quoi ? » Personne ne répond. Tison descend de sa chaise."
    }
  ],
  fin: "« <em>Feu Hortense</em>, dis-tu. Comme Durand Marcel. Vous… vous n'êtes pas morts ? » Les fantômes se regardent. « Qui vous a dit que vous étiez morts ? — Mais <em>vous</em>, dit Anatole. Tous. Depuis cent ans. Vous lisez nos portes, et vous hurlez. On a fini par vous croire. »",
  acquis: "Tu sais choisir entre une paire d'entités et un objet embarqué, et lire à travers lui.",
  suite: "Tison court dans le couloir, relit sa plaque, revient. « Alors moi non plus ! » Il danse. Il est le seul. « Et si nous ne sommes pas morts, dit Hortense d'une toute petite voix, qu'est-ce que nous sommes ? » On voit toujours le mur à travers."
};
