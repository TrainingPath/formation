/* Leçon 18 — « Ne vous levez pas », épisode 18 : @SpringBootTest, MockMvc, une base H2 en mémoire, @WithMockUser, isForbidden.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "La maison de savon",
  decor: "bottes-bulle",
  decorFin: "bottes-pop",
  avant: "Une paire louée rentre chez le pied qui l'a usée. Le 24 à minuit, douze mille quatre cents rentreront donc chez elles. Si tout tient jusque-là.",
  debut: "Lundi, la nuit la plus longue de l'année. Mille trempe un anneau dans l'eau du bain, et souffle. Dans la bulle, il y a la maison : Huis, le comptoir, les règles, tout. En vrai, et en savon. « Cette nuit, dit Dame Alinéa, nous sommes M. Assez. Attaquez. »",
  but: "Attaquer la fausse maison, pour protéger la vraie.",
  projet: ["// pom : web, security, data-jpa, flyway, h2, mysql(volontiers), test, security-test", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "-- V3__utilisateurs.sql", "CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// PaireDTO.java", "public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }", "// Role.java", "public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }", "// Utilisateur.java", "@Entity @Table(name = \"utilisateur\") public class Utilisateur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur; private String email; private String motDePasse;", "@Enumerated(EnumType.STRING) private Role role;", "public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }", "public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public void setMotDePasse(String m) { motDePasse = m; } public Role getRole() { return role; } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }", "// Portier.java", "@Configuration public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }", "@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email)); return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }", "@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e) { return x -> { u.save(new Utilisateur(\"harpiste\", e.encode(\"la\"), Role.CLIENT)); u.save(new Utilisateur(\"assez\", e.encode(\"doux\"), Role.CLIENT)); u.save(new Utilisateur(\"tison\", e.encode(\"immense\"), Role.VENDEUR)); u.save(new Utilisateur(\"volontiers\", e.encode(\"fil\"), Role.ADMINISTRATEUR)); }; } }", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.requestMatchers(HttpMethod.GET, \"/api/paires/**\").permitAll().anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } }", "// VitrineApi.java", "@RestController public class VitrineApi { private final PaireRepository paires; public VitrineApi(PaireRepository paires) { this.paires = paires; } @GetMapping(\"/api/paires\") List<PaireDTO> lister() { return paires.findAll().stream().map(PaireDTO::from).toList(); }", "@PreAuthorize(\"hasAnyRole('VENDEUR','ADMINISTRATEUR')\") @PostMapping(\"/api/paires\") String ajouter() { return \"en rayon\"; } @PreAuthorize(\"hasRole('ADMINISTRATEUR')\") @DeleteMapping(\"/api/paires/{id}\") String retirer(@PathVariable Long id) { return \"retirée\"; } }", "// SecuriteConfig.java", "@Configuration @EnableMethodSecurity public class SecuriteConfig { }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Tout y est, sauf la cave. Laquelle lui donne-t-on ? Dame Alinéa a déjà retroussé ses manches. Elle a prévu quarante attaques, dont une avec un seau.",
      demande: "Quelle adresse écris-tu dans les réglages de test ?",
      montre: ["# application-test.properties", "spring.datasource.url=@"],
      choix: [
        { t: "jdbc:mysql://localhost:3306/volontiers", non: "C'est la vraie cave. Le seau aussi serait vrai." },
        { t: "jdbc:h2:mem:test", oui: true },
        { t: "jdbc:h2:mem", non: "En mémoire, oui. Mais une base a un nom, même en savon." }
      ],
      preuve: { lang: "spring", dans: ["@", "spring.datasource.username=sa", "spring.datasource.password=", "// CaveIT.java", "@SpringBootTest @ActiveProfiles(\"test\") class CaveIT { @Autowired javax.sql.DataSource cave; @Test void on_ne_touche_pas_a_la_vraie() throws Exception { try (var c = cave.getConnection()) { assertEquals(\"jdbc:h2:mem:test\", c.getMetaData().getURL()); } } }", "// console", "couleur(CaveIT.class);"], sortie: "vert" },
      indices: [
        "Une cave qui disparaît avec la bulle.",
        "Une base <em>en mémoire</em>.",
        "Trois lettres pour « mémoire », puis son nom."
      ],
      reussite: "Une cave de savon, avec des étagères de savon et des souliers de savon. Tison y passe un chiffon, elle brille davantage. La vraie, en bas, n'a rien senti.",
      trouve: "Les tests ont leur propre base, en mémoire. Jamais la vraie."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Première visite : une passante. Elle regarde la vitrine, c'est tout. Avant les attaques, il faut bien s'assurer que la maison sait dire bonjour.",
      demande: "Vérifie que le statut de la réponse est <em>OK</em>.",
      montre: ["mvc.perform(get(\"/api/paires\"))", "  .andExpect(@)", "  .andExpect(", "    jsonPath(\"$[0].envie\").exists());"],
      reponses: ["status().isOk()", "status().is(200)"],
      faux: [
        { t: "status(200)", non: "Demande d'abord le statut, puis affirme quelque chose à son sujet." },
        { t: "isOk()", non: "Qu'est-ce qui est OK ? Le statut. Dis-le." },
        { t: "status().isCreated()", non: "Elle regarde, elle ne crée rien. 200, pas 201." }
      ],
      preuve: { lang: "spring", dans: ["# application-test.properties", "spring.datasource.url=jdbc:h2:mem:test", "spring.datasource.username=sa", "spring.datasource.password=", "// PaireApiIT.java", "@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles(\"test\") class PaireApiIT { @Autowired MockMvc mvc; @Test void une_passante() throws Exception {", "@", "} }", "// console", "couleur(PaireApiIT.class);"], sortie: "vert" },
      indices: [
        "On parle du statut, « <em>status</em> », comme d'une question.",
        "Puis : « est OK », en anglais, collé.",
        "<code>status().is…()</code>"
      ],
      reussite: "Vert. De la passante jusqu'à la cave, et retour, tous les étages ont répondu. Pour de vrai, sans que la maison se lève. Mille de savon fait une révérence, et il lui manque trois pattes.",
      trouve: "Un test d'intégration traverse tous les étages, d'un bout à l'autre."
    },
    {
      type: "toucher", code: true,
      recit: "« À moi. » Dame Alinéa s'assied. Elle pose les mains sur ses genoux. Elle sourit. « Ne vous levez pas », dit-elle. C'est très ressemblant. Galoche se cache derrière Tison.",
      demande: "Comment faire croire à la maison que M. Assez, simple client, est connecté ?",
      montre: ["@Test", "@", "void il_ne_retire_rien() throws Exception {", "  mvc.perform(delete(\"/api/paires/3\"))", "    .andExpect(status().isForbidden());", "}"],
      choix: [
        { t: "@WithMockUser(roles = \"ADMINISTRATEUR\")", non: "Tu viens de lui donner toutes les clés. La paire est partie, et le test est rouge." },
        { t: "// personne : on verra bien", non: "Sans nom, la maison répond 401 : « qui êtes-vous ? » C'est une autre porte que tu essaies." },
        { t: "@WithMockUser(roles = \"CLIENT\")", oui: true }
      ],
      preuve: { lang: "spring", dans: ["# application-test.properties", "spring.datasource.url=jdbc:h2:mem:test", "spring.datasource.username=sa", "spring.datasource.password=", "// PaireApiIT.java", "@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles(\"test\") class PaireApiIT { @Autowired MockMvc mvc;", "@", "}", "// console", "couleur(PaireApiIT.class);"], sortie: "vert" },
      indices: [
        "Un faux utilisateur, avec un vrai rôle.",
        "« Avec un utilisateur simulé », en anglais, collé.",
        "Et le badge de M. Assez, pas un autre."
      ],
      reussite: "« Interdit », dit Huis de savon. Dame Alinéa insiste, minaude, soupire. « Interdit. » Elle se relève, ravie, et cesse aussitôt de sourire. Tout le monde respire.",
      trouve: "<code>@WithMockUser</code> fait entrer un faux utilisateur, avec le rôle qu'on veut."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Quarantième attaque, la plus sournoise. Toujours en client, il <em>ajoute</em> quelque chose au rayon : des pantoufles. On envoie un POST sur <code>/api/paires</code>, et la maison doit l'interdire.",
      demande: "Écris l'attaque, et ce qu'on attend, en une seule instruction.",
      montre: ["@Test @WithMockUser(roles = \"CLIENT\")", "void pas_de_pantoufles() throws Exception {", "  @", "}"],
      reponses: ["mvc.perform(post(\"/api/paires\")).andExpect(status().isForbidden());", "mvc.perform(post(\"/api/paires\")).andExpect(status().is(403));"],
      faux: [
        { t: "mvc.perform(post(\"/api/paires\")).andExpect(status().isOk());", non: "Tu attends qu'elles <em>entrent</em> ? Il en serait très touché." },
        { t: "mvc.perform(get(\"/api/paires\")).andExpect(status().isForbidden());", non: "Regarder, tout le monde a le droit. C'est ajouter qui est défendu." },
        { t: "mvc.perform(post(\"/api/paires\"));", non: "L'attaque part, et personne ne regarde la réponse. Dis ce que tu attends.", marche: true }
      ],
      preuve: { lang: "spring", dans: ["# application-test.properties", "spring.datasource.url=jdbc:h2:mem:test", "spring.datasource.username=sa", "spring.datasource.password=", "// PaireApiIT.java", "@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles(\"test\") class PaireApiIT { @Autowired MockMvc mvc;", "@", "}", "// console", "couleur(PaireApiIT.class);"], sortie: "vert" },
      indices: [
        "D'abord <code>mvc.perform(…)</code>, avec le bon verbe et l'adresse.",
        "Puis <code>.andExpect(…)</code>, sur le statut.",
        "« Est interdit », en anglais : <code>is…()</code>"
      ],
      reussite: "Quarante attaques, quarante refus, tout vert. On a même eu le seau. À l'aube, une bulle flotte encore au-dessus du comptoir, avec une petite maison dedans, qui bâille."
    }
  ],
  fin: "<em>Pop.</em> Plus de bulle, plus de cave de savon, plus rien : c'est fait pour. On s'embrasse. Sauf Huis. « Quelqu'un est entré, cette nuit. Dans la vraie. — Par où ? — Par la porte. Il avait le nom, et il avait le mot. »",
  acquis: "Tu sais éprouver toute l'application, de la requête à la base, sans jamais abîmer la vraie.",
  suite: "« Impossible, dit Dame Alinéa, les mots sont moulus ! — À la cave, oui. » Huis tend son carnet de bord, ouvert à la page d'hier. On y note tout, soigneusement, depuis des semaines. Vraiment tout. Même ce qu'il ne fallait pas."
};
