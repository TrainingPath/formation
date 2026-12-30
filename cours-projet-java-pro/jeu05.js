/* Leçon 5 — « Dragons à louer », épisode 5 : une règle dans l'entité, son test AssertJ, FetchType.LAZY.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Disponible",
  decor: "relais-moyen",
  decorFin: "relais-mirabelle",
  avant: "Maître Barème croit qu'Eulalie trichait : dans son registre, chaque dragon est loué chaque jour. Même Moyen.",
  debut: "Lundi. Moyen : taille moyenne, couleur moyenne, flamme moyenne. Onze ans de maison, et pas une sortie. Chaque fois qu'un client entre, il se redresse. Chaque fois, le client prend quelqu'un d'autre. « Disponible », dit-il doucement. C'est son mot à lui.",
  but: "Écrire une règle et son test, le même jour.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une dame a choisi Bouillon dans la vitrine. Or Bouillon est sorti depuis l'aube ! Au comptoir, on le savait. Sur l'affiche aussi. La même règle est écrite à trois endroits. Enfin… <em>presque</em> la même.",
      demande: "Touche la ligne qui montre un dragon parti.",
      choix: [
        { t: "if (d.getStockLocation() > 0) comptoir(d);", non: "Au comptoir, on avait raison : il en faut plus de zéro." },
        { t: "if (d.getStockLocation() >= 0) vitrine(d);", oui: true },
        { t: "if (d.getStockLocation() > 0) affiche(d);", non: "L'affiche ne s'est pas trompée. Elle est très fière." }
      ],
      preuve: { lang: "java", corrige: "if (d.estLouable()) vitrine(d);", dans: ["import java.util.*;", "public class Preuve {", "  record Dragon(String nom, int stock) { int getStockLocation() { return stock; } boolean estLouable() { return stock > 0; } }", "  static void comptoir(Dragon d) { System.out.println(\"comptoir : \" + d.nom()); }", "  static void vitrine(Dragon d) { System.out.println(\"vitrine : \" + d.nom()); }", "  static void affiche(Dragon d) { System.out.println(\"affiche : \" + d.nom()); }", "  public static void main(String[] args) {", "    for (Dragon d : List.of(new Dragon(\"Moyen\", 1), new Dragon(\"Bouillon\", 0))) {", "@", "    }", "  }", "}"], sortie: "comptoir : Moyen\nvitrine : Moyen\naffiche : Moyen" },
      indices: [
        "Ne lis pas les mots. Compare les signes.",
        "Que donne chaque ligne pour un stock à zéro ?",
        "Il y a un <code>=</code> de trop."
      ],
      reussite: "On remplace les trois par <code>d.estLouable()</code>. Une seule règle, dans la fiche du dragon. Le jour où elle change, elle change partout.",
      trouve: "Une règle, un seul endroit : <code>dragon.estLouable()</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Et comment sait-on qu'elle est juste ? — Ça marche chez m… » commence Tison. « COUAC ! » Avec la règle vient son test. Le même jour, dans le même envoi.",
      demande: "Un dragon est sorti : zéro en stock. Qu'exige-t-on ?",
      montre: ["Dragon d = new Dragon();", "d.setStockLocation(0);", "assertThat(d.estLouable()).@();"],
      choix: [
        { t: "isTrue", non: "Ce test-là <em>veut</em> qu'on loue un dragon absent. C'est un test de voyou." },
        { t: "isFalse", oui: true },
        { t: "isNull", non: "« Est-il louable ? — Rien. » Ce n'est pas une réponse. C'est oui, ou c'est non." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// DragonTest.java", "class DragonTest { @Test void nonLouableSiStockNul() {", "@", "} }", "// console", "couleur(DragonTest.class); Dragon.casse = true; couleur(DragonTest.class);"], sortie: "vert\nrouge" },
      indices: [
        "À zéro, peut-on le louer ?",
        "La réponse attendue est « non ».",
        "« C'est faux », en anglais."
      ],
      reussite: "Vert. Maître Barème abîme la règle, exprès : rouge. « Un test qui ne devient jamais rouge, dit-il, ce n'est pas un test. C'est une décoration. »",
      trouve: "Un test vaut par ce qui le fait devenir rouge."
    },
    {
      type: "toucher", code: true,
      recit: "Pour écrire cinq noms sur l'affiche, on descend six fois à la cave : une fois pour la liste, puis une fois par spécialité. Personne n'avait demandé les spécialités.",
      demande: "On ne veut aller les chercher que si l'on s'en sert. Quel réglage ?",
      montre: ["@ManyToOne(fetch = @)", "private Specialite specialite;"],
      choix: [
        { t: "FetchType.EAGER", non: "« Eager », c'est l'impatient. Il rapporte tout, surtout ce qu'on n'a pas demandé." },
        { t: "CascadeType.ALL", non: "Ça, c'est pour <em>enregistrer</em> deux choses ensemble. On parlait des voyages." },
        { t: "FetchType.LAZY", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "-- V1__init.sql", "CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);", "CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,", "  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));", "-- V2__dragons.sql", "INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');", "INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES", "('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);", "// Specialite.java", "@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;", "public Long getId() { return id; } public String getNom() { return nom; } }", "// Dragon.java", "@Entity public class Dragon {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;", "@", "public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }", "public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }", "public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }", "public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }", "// DragonRepository.java", "public interface DragonRepository extends JpaRepository<Dragon, Long> { }", "// console", "System.out.println(bean(DragonRepository.class).findAll().stream().map(Dragon::getNom).collect(Collectors.joining(\" \"))); combien();"], sortie: "Grandiose Berceuse Moyen Bouillon Les Triplés\n1" },
      indices: [
        "Deux tempéraments : l'impatient, et le paresseux.",
        "L'impatient fait six voyages.",
        "Paresseux, en anglais, en quatre lettres."
      ],
      reussite: "Un seul voyage. « Paresseux », c'est vraiment le nom du réglage. Tison demande si c'est aussi un métier.",
      trouve: "<code>LAZY</code> : on ne charge que ce dont on se sert."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste Moyen. Un en stock, depuis onze ans. Personne n'a jamais écrit de test pour lui. Il fait semblant de regarder ailleurs. Il regarde très fort ailleurs.",
      demande: "Exige que <code>moyen</code> soit louable.",
      montre: ["@Test void moyenEstDisponible() {", "  Dragon moyen = new Dragon();", "  moyen.setStockLocation(1);", "  @", "}"],
      reponses: ["assertThat(moyen.estLouable()).isTrue();"],
      faux: [
        { t: "assertThat(moyen.estLouable());", non: "Tu le regardes, et tu n'exiges rien. Ce test-là est vert quoi qu'il arrive." },
        { t: "moyen.estLouable();", non: "La question est posée. Personne n'écoute la réponse. Il a l'habitude." },
        { t: "assertThat(moyen).isTrue();", non: "Moyen n'est ni vrai ni faux. C'est un dragon. C'est de sa <em>disponibilité</em> qu'on parle." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// DragonTest.java", "class DragonTest {", "@", "}", "// console", "couleur(DragonTest.class); Dragon.casse = true; couleur(DragonTest.class);"], sortie: "vert\nrouge" },
      indices: [
        "Deux temps : ce qu'on regarde, puis ce qu'on exige.",
        "On regarde ce que répond la règle, et l'on exige que ce soit vrai.",
        "<code>assertThat(….…()).is…();</code>"
      ],
      reussite: "Vert. « Moyen est disponible », annonce Tison, très officiel. Moyen hoche la tête, comme si on venait de lui remettre une médaille."
    }
  ],
  fin: "À quatre heures, une petite fille pose son cartable devant le dernier box. Mirabelle, huit ans. Elle raconte sa journée à Moyen. « Toi, au moins, tu écoutes vraiment. — Tu le loues ? demande Tison. — J'ai pas de sous. Je viens le voir. » Moyen ne bouge plus, de peur que ça s'arrête.",
  acquis: "Tu sais loger une règle dans son entité, et écrire le test qui la surveille.",
  suite: "Ce soir, sur l'écran, une location de plus. <em>Dragon : Tison. Client : Tison. Un écu.</em> Tison traverse la cour avec des lunettes noires. « Quelqu'un m'a loué, dit-il à tout le monde. Je ne dirai pas qui. »"
};
