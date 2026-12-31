/* Leçon 7 — « Dragons à louer », épisode 7 : un DTO, join fetch, map vers une fiche, un test MockMvc.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Pas mal",
  decor: "relais-village",
  decorFin: "relais-vitrine",
  avant: "Les dragons rapetissent. Une règle d'Eulalie prévenait : « Un dragon qu'on ne loue plus rapetisse. » Barème veut donc les louer davantage.",
  debut: "Mercredi. Au pied de la colline, le village s'appelle Qu'en-Dira-t-On. On y parle de tout le monde, et jamais en bien. Le plus beau mot du pays, c'est « pas mal ». Aujourd'hui, ils vont tous pouvoir regarder nos dragons depuis leur cuisine. Grâce à toi.",
  but: "Ouvrir une vitrine : une API qui montre juste ce qu'il faut.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "La fiche de Berceuse dit tout : <em>ronfle, a peur des chats</em>. Envoyée telle quelle, elle nourrit le village pendant six mois. On prépare donc une fiche exprès pour la vitrine, plus courte.",
      demande: "Que met-on en dernier ?",
      montre: ["public record DragonDto(", "    String nom,", "    BigDecimal taille,", "    @) { }"],
      choix: [
        { t: "String noteInterne", non: "« Ronfle. A peur des chats. » Demain, il y aura trente chats devant la grille." },
        { t: "boolean louable", oui: true },
        { t: "LocalDate dernierBain", non: "Berceuse est devenue toute rouge. Ça ne regarde personne." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// DragonDto.java", "@", "// Vitrine.java", "@RestController class Vitrine { @GetMapping(\"/api/dragons/2\") DragonDto une() throws Exception { Dragon d = new Dragon(\"Berceuse\", \"9.10\"); var c = DragonDto.class.getRecordComponents(); Object[] v = new Object[c.length];", "for (int i = 0; i < v.length; i++) v[i] = switch (c[i].getName()) { case \"nom\" -> d.getNom(); case \"taille\" -> d.getTaille(); case \"louable\" -> d.estLouable(); case \"noteInterne\" -> \"ronfle, a peur des chats\"; default -> LocalDate.of(2026, 3, 2); };", "var k = DragonDto.class.getDeclaredConstructors()[0]; k.setAccessible(true); return (DragonDto) k.newInstance(v); } }", "// console", "visiter(\"GET /api/dragons/2\");"], sortie: "{\"nom\":\"Berceuse\",\"taille\":9.10,\"louable\":true}" },
      indices: [
        "Que doit savoir quelqu'un qui veut un dragon ?",
        "Deux de ces lignes se racontent. Une seule sert à choisir.",
        "« Est-ce qu'il est libre ? »"
      ],
      reussite: "Un nom, une taille, « libre » ou non. Le reste ne quitte pas la maison. Berceuse respire.",
      trouve: "Un <em>DTO</em> choisit ce qui sort. L'entité, elle, reste à la maison."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On affiche aussi la spécialité. Cinq dragons, six voyages à la cave. C'est Tison qui porte le panier. « Et si on remontait tout d'un seul coup ? »",
      demande: "Fais venir <code>d.specialite</code> avec chaque dragon, en un seul voyage.",
      montre: ["@Query(\"\"\"", "  select d from Dragon d", "  @", "  order by d.nom\"\"\")", "List<Dragon> tous();"],
      reponses: ["join fetch d.specialite", "left join fetch d.specialite", "JOIN FETCH d.specialite"],
      faux: [
        { t: "join d.specialite", non: "Les deux tables se donnent la main, mais on ne remonte que les dragons. Toujours six voyages." },
        { t: "fetch d.specialite", non: "Il manque la moitié : on rejoint l'autre table, <em>et</em> on rapporte." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "-- V1__init.sql", "CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);", "CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,", "  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));", "-- V2__dragons.sql", "INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');", "INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES", "('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);", "// Specialite.java", "@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;", "public Long getId() { return id; } public String getNom() { return nom; } }", "// Dragon.java", "@Entity public class Dragon {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;", "@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;", "public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }", "public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }", "public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }", "public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }", "// DragonRepository.java", "public interface DragonRepository extends JpaRepository<Dragon, Long> {", "@", "}", "// Guichet.java", "@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping(\"/api/dragons\") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + \" : \" + d.getSpecialite().getNom()).toList(); } }", "// console", "visiter(\"GET /api/dragons\"); combien();"], sortie: "[\"Berceuse : garde\",\"Bouillon : chauffage\",\"Grandiose : duel\",\"Les Triplés : fête\",\"Moyen : tout\"]" + "\n1" },
      indices: [
        "Deux mots : « rejoindre », et « rapporter ».",
        "Ce sont les deux mots que dit un chien bien élevé, en anglais, quand on lance un bâton. Enfin, le second.",
        "<code>jo… fe… d.specialite</code>"
      ],
      reussite: "Un seul voyage. Tison pose le panier, bombe le torse, et il attend. Personne ne dit rien. Il reprend le panier.",
      trouve: "<code>join fetch</code> : la liste et ses liens, en un seul voyage."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Chaque dragon doit devenir une fiche de vitrine. Ils passent sur un tapis roulant, un par un. Tison est monté dessus. Il fait des tours.",
      demande: "De chaque dragon <code>d</code>, fais une fiche : son nom, puis sa taille.",
      montre: ["// DragonDto(String nom,", "//           BigDecimal taille)", "return repo.tous().stream()", "  .map(@)", "  .toList();"],
      reponses: ["d -> new DragonDto(d.getNom(), d.getTaille())", "(d) -> new DragonDto(d.getNom(), d.getTaille())"],
      faux: [
        { t: "new DragonDto(d.getNom(), d.getTaille())", non: "Une fiche, oui. Mais pour qui ? Commence par dire « de chaque <code>d</code>, je fais… »." },
        { t: "d -> new DragonDto(d.getTaille(), d.getNom())", non: "« Bonjour, je m'appelle 17,40, et je mesure Grandiose. »" },
        { t: "d -> DragonDto(d.getNom(), d.getTaille())", non: "Il manque le mot qui fabrique." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// DragonRepository.java", "@Component public class DragonRepository { public List<Dragon> tous() { return List.of(new Dragon(\"Grandiose\", \"17.40\"), new Dragon(\"Bouillon\", \"6.00\")); } }", "// DragonDto.java", "public record DragonDto(String nom, BigDecimal taille) { }", "// DragonController.java", "@RestController public class DragonController { private final DragonRepository repo; public DragonController(DragonRepository repo) { this.repo = repo; }", "@GetMapping(\"/api/dragons\") public List<DragonDto> lister() {", "@", "} }", "// console", "visiter(\"GET /api/dragons\");"], sortie: "[{\"nom\":\"Grandiose\",\"taille\":17.40},{\"nom\":\"Bouillon\",\"taille\":6.00}]" },
      indices: [
        "À gauche de la flèche, celui qui arrive. À droite, ce qu'il devient.",
        "Ce qu'il devient, c'est une fiche toute neuve.",
        "<code>d -&gt; new …(d.…(), d.…())</code>"
      ],
      reussite: "Chaque dragon a sa fiche, avec sa taille de ce matin. On lit. On relit. Maître Barème enlève ses lunettes.",
      trouve: "<code>map</code> : chaque entité devient une fiche."
    },
    {
      type: "ecrire", comme: "code",
      recit: "« COUAC ! » Traduction : pas de vitrine sans test. Un faux navigateur ira donc frapper à la porte, comme un curieux du village.",
      demande: "Fais-lui <em>lire</em> l'adresse <code>/api/dragons</code>.",
      montre: ["mockMvc.perform(@)", "  .andExpect(status().isOk())", "  .andExpect(jsonPath(\"$[0].nom\")", "    .exists());"],
      reponses: ["get(\"/api/dragons\")"],
      faux: [
        { t: "post(\"/api/dragons\")", non: "« Post », c'est <em>déposer</em> quelque chose. Il veut seulement regarder." },
        { t: "\"/api/dragons\"", non: "Une adresse, oui. Mais pour y faire quoi ?" },
        { t: "get(\"/api/dragon\")", non: "Ils sont plusieurs, il en manque un bout. Relis l'adresse." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, test", "// Dragon.java", "public class Dragon { public static boolean casse; private String nom; private BigDecimal taille; private BigDecimal prixAchat = new BigDecimal(\"3.00\"); private BigDecimal prixLocation = new BigDecimal(\"5.00\"); private int stockVente = 12; private int stockLocation = 1;", "public Dragon() { } public Dragon(String nom) { this.nom = nom; } public Dragon(String nom, String taille) { this.nom = nom; this.taille = new BigDecimal(taille); } public String getNom() { return nom; } public BigDecimal getTaille() { return taille; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public boolean estLouable() { return casse ? stockLocation == 0 : stockLocation > 0; } }", "// DragonRepository.java", "@Component public class DragonRepository { public List<Dragon> tous() { return List.of(new Dragon(\"Grandiose\", \"17.40\"), new Dragon(\"Bouillon\", \"6.00\")); } }", "// DragonController.java", "@RestController public class DragonController { private final DragonRepository repo; public DragonController(DragonRepository repo) { this.repo = repo; } @GetMapping(\"/api/dragons\") public List<Dragon> lister() { return repo.tous(); } }", "// DragonApiTest.java", "@SpringBootTest @AutoConfigureMockMvc class DragonApiTest { @Autowired MockMvc mockMvc; @Test void listeLesDragons() throws Exception {", "@", "} }", "// console", "couleur(DragonApiTest.class);"], sortie: "vert" },
      indices: [
        "Lire, dans le langage du web, c'est un petit mot anglais de trois lettres.",
        "Le mot, puis l'adresse entre guillemets et entre parenthèses.",
        "<code>g…(\"/…/…\")</code>"
      ],
      reussite: "Vert. À midi pile, la vitrine s'allume dans tout le royaume."
    }
  ],
  fin: "Grandiose : dix-sept mètres quarante. Sur l'affiche : trente et un. À Qu'en-Dira-t-On, on se tient les côtes. « Pas mal… pour un lézard ! » Dans les écuries, tout le monde a entendu. Seul Moyen n'a pas de taille : on ne mesure que ceux qui rentrent de sortie. Personne n'y pense.",
  acquis: "Tu sais ouvrir une API : une fiche choisie, une seule requête, un test qui frappe à la porte.",
  suite: "Jeudi, au réveil : douze mètres quarante. « Il faut un spécialiste », dit Maître Barème, tout blanc. Justement, une voiture monte la colline, vernie, avec des miroirs sur toutes les faces. Elle sent très fort la violette."
};
