/* Leçon 4 — « Ne vous levez pas », épisode 4 : entités JPA, @Id, BigDecimal, @ManyToOne et @JoinColumn, validate.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Sous le pouce",
  decor: "bottes-blizzard",
  decorFin: "bottes-pouce",
  avant: "Les souliers de Douillet sont dans notre cave. Et Mme Volontiers cache le bas des étiquettes avec son pouce.",
  debut: "Lundi, blizzard. PONG… PONG… La maison avance, le nez baissé. « Recopions les étiquettes au propre, dit Dame Alinéa. Une classe pour une table, un champ pour une colonne. » Mme Volontiers s'est assise sur le tiroir des vraies. « Volontiers ! Enfin… pas la dernière ligne. »",
  but: "Recopier l'étiquette entière. Surtout la dernière ligne.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une paire à un écu dix, une autre à deux écus vingt. Tison compte avec un <code>double</code>, et réclame 3,3000000000000003 écus. Le client fouille ses poches. Il cherche la dernière pièce.",
      demande: "Quel type va sur un prix ?",
      montre: ["private @ prixLocation;"],
      choix: [
        { t: "double", non: "C'est lui, le coupable. Il compte en binaire, et les centimes tombent à côté." },
        { t: "int", non: "Plus de centimes du tout. Les clients adorent. La maison, moins." },
        { t: "BigDecimal", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Paire.java", "@Entity @Table(name = \"paire\") public class Paire { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire; private String envie;", "@", "public String toString() { return envie + \" : \" + prixLocation; } }", "// console", "System.out.println(bean(PaireRepository.class).findById(5L).get());"], sortie: "Rire : 1.00" },
      indices: [
        "Il faut des centimes <em>exacts</em>.",
        "Sa colonne, en bas, est un <code>DECIMAL</code>.",
        "Son nom veut dire « grand décimal »."
      ],
      reussite: "Trois écus trente. Le client respire. En bas, la colonne est un <code>DECIMAL</code> ; en haut, un <code>BigDecimal</code>. Ils se comprennent au centime près.",
      trouve: "De l'argent se compte en <code>BigDecimal</code>, jamais en <code>double</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque paire a un numéro, et c'est la cave qui le donne, un à la suite de l'autre. Tison voulait choisir le 7. « Personne ne choisit », dit Dame Alinéa.",
      demande: "Complète l'étiquette : la valeur est générée par la colonne <code>AUTO_INCREMENT</code> elle-même.",
      montre: ["@Entity @Table(name = \"paire\")", "public class Paire {", "  @Id", "  @GeneratedValue(@)", "  private Long idPaire;"],
      reponses: ["strategy = GenerationType.IDENTITY"],
      faux: [
        { t: "GenerationType.IDENTITY", non: "Bonne stratégie. Il manque <code>strategy =</code> devant : une étiquette veut savoir de quoi on parle." },
        { t: "strategy = GenerationType.AUTO", non: "Là, elle choisit toute seule, et elle cherche une table de compteurs qu'Étai n'a jamais bâtie." }
      ],
      preuve: { lang: "spring", dans: ["// Paire.java", "@", "private String envie; private BigDecimal prixAchat = BigDecimal.TEN; private BigDecimal prixLocation = BigDecimal.ONE; @Column(name = \"id_categorie\") private Long categorie = 1L; public Long getIdPaire() { return idPaire; } public void setEnvie(String e) { envie = e; } }", "// console", "Paire p = new Paire(); p.setEnvie(\"Siffloter\"); System.out.println(\"paire n° \" + bean(PaireRepository.class).save(p).getIdPaire());"], sortie: "paire n° 12" },
      indices: [
        "On précise la <em>stratégie</em>, en anglais.",
        "Puis une valeur de la liste <code>GenerationType</code>.",
        "Celle qui veut dire « identité »."
      ],
      reussite: "« Paire n° 12 », annonce la cave. Pas de trou, pas de doublon, pas de passe-droit. Tison demande si le 7 est pris. Il est pris.",
      trouve: "<code>IDENTITY</code> laisse MySQL numéroter."
    },
    {
      type: "toucher", code: true,
      recit: "On relance. La maison ouvre un œil : « <em>missing column [stock_ventes] in table [paire]</em> », et elle se recouche en plein blizzard. La neige monte déjà aux chevilles des bottes.",
      demande: "Touche le champ fautif.",
      choix: [
        { t: "private String envie;", non: "La colonne <code>envie</code> existe. Étai l'a montée hier." },
        { t: "private BigDecimal prixAchat;", non: "<code>prix_achat</code>, en bas : tout va bien." },
        { t: "private int stockVentes;", oui: true },
        { t: "private int stockLocation;", non: "<code>stock_location</code> est bien là. Relis ce qu'elle grogne, lettre par lettre." }
      ],
      preuve: { lang: "spring", dans: ["// Paire.java", "@Entity @Table(name = \"paire\") public class Paire { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "@", "public String getEnvie() { return envie; } }", "// console", "System.out.println(bean(PaireRepository.class).findById(5L).get().getEnvie());"], corrige: "private int stockVente;", sortie: "Rire" },
      indices: [
        "Elle cherche une colonne qui n'existe pas. Laquelle ?",
        "Une majuscule en haut devient un tiret bas en dessous.",
        "Il y a une lettre de trop."
      ],
      reussite: "Un <em>s</em>. Un seul. La maison se relève, PONG, et secoue la neige de ses bottes. « Elle a l'œil », dit Mme Volontiers avec fierté.",
      trouve: "Champ et colonne se répondent : <code>stockVente</code>, <code>stock_vente</code>."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la dernière ligne. Sous le pouce, il y a une colonne, <code>id_fournisseur</code> : plusieurs paires, un seul fournisseur. Mme Volontiers a envie d'éternuer. Elle résiste. Elle va lâcher.",
      demande: "Écris les deux annotations qui relient chaque paire à son fournisseur.",
      montre: ["@", "private Fournisseur fournisseur;"],
      reponses: ["@ManyToOne @JoinColumn(name = \"id_fournisseur\")", "@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = \"id_fournisseur\")", "@JoinColumn(name = \"id_fournisseur\") @ManyToOne"],
      faux: [
        { t: "@ManyToOne @JoinColumn(name = \"fournisseur\")", non: "Ça, c'est le nom du champ. La colonne, en bas, commence par <code>id_</code>." },
        { t: "@OneToMany @JoinColumn(name = \"id_fournisseur\")", non: "À l'envers : une paire n'a pas plusieurs fournisseurs. Ce sont les paires qui sont plusieurs." },
        { t: "@Column(name = \"id_fournisseur\")", non: "Un fournisseur n'est pas une simple valeur. C'est quelqu'un, avec sa propre ligne." }
      ],
      preuve: { lang: "spring", dans: ["// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom; public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire; private String envie;", "@", "public String toString() { return envie + \" : \" + fournisseur.getNom(); } }", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { @Query(\"SELECT p FROM Paire p JOIN FETCH p.fournisseur WHERE p.idPaire = 4\") Paire laQuatre(); }", "// console", "System.out.println(bean(PaireRepository.class).laQuatre());"], sortie: "Voler plus vite que le vent : Bon Débarras" },
      indices: [
        "« Plusieurs vers un », en anglais.",
        "Puis la colonne de jonction, avec son nom exact.",
        "<code>@Many… @Join…(name = \"id_…\")</code>"
      ],
      reussite: "Atchoum. Le pouce glisse. <em>Voler plus vite que le vent. Fournisseur : Bon Débarras.</em>"
    }
  ],
  fin: "« Bon Débarras », lit Tison. Il prend l'étiquette suivante. Bon Débarras. La suivante. Bon Débarras. Il en ouvre cent. « C'est qui ? » Mme Volontiers range sa tasse, la ressort, la range. « Un monsieur, dit-elle enfin. Un monsieur <em>très</em> poli. »",
  acquis: "Tu sais écrire une entité fidèle à sa table, et la relier à une autre.",
  suite: "« Quelqu'un les a toutes vues arriver, dit Dame Alinéa. Quelqu'un qui n'est pas remonté depuis trente ans. » Elle montre l'escalier. Tout en bas, dans le noir, on entend des pas. Beaucoup de pas. En chaussettes."
};
