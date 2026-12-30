/* Leçon 16 — « Dragons à louer », épisode 16 : GET ou POST, findByClient(u), isForbidden, @PreAuthorize.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Dragons à louer",
  titre: "Une si jolie carte",
  decor: "relais-carte",
  decorFin: "relais-plannings",
  avant: "Maître Barème a ouvert une jolie carte dont l'image ne s'affichait pas. Depuis, le docteur Pommade est administrateur.",
  debut: "« Mais je n'ai <em>rien</em> cliqué ! » Non. Il a regardé. L'image de la carte avait une drôle d'adresse : <code>/gestion/promouvoir/43</code>. Son navigateur est allé la chercher, poliment, avec son badge à lui. Et le compte n° 43, c'est celui du docteur.",
  but: "Trois espaces, trois badges, et plus une porte qui s'ouvre toute seule.",
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Une image, un lien, un aperçu : tout cela ne fait que <em>regarder</em>. Et regarder ne doit jamais rien changer. Promouvoir quelqu'un, c'est écrire.",
      demande: "Quelle étiquette ferme cette porte-là ?",
      montre: ["@PreAuthorize(\"hasRole('ADMIN')\")", "@(\"/gestion/promouvoir/{id}\")", "public String promouvoir(", "    @PathVariable Long id) {"],
      choix: [
        { t: "@GetMapping", non: "C'était celle d'hier. Une image a suffi à l'ouvrir." },
        { t: "@RequestMapping", non: "Toutes les façons d'entrer à la fois. L'image passe encore." },
        { t: "@PostMapping", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"bareme\").password(\"{noop}31\").roles(\"ADMIN\").build(), User.withUsername(\"vendeur\").password(\"{noop}v\").roles(\"VENDEUR\").build()); } }", "// Gestion.java", "@RestController public class Gestion { static final Set<Long> PROMUS = new TreeSet<>();", "@", "PROMUS.add(id); return \"promu\"; } }", "// console", "comme(\"bareme\", \"31\"); codes(\"GET /gestion/promouvoir/43\"); System.out.println(Gestion.PROMUS.isEmpty() ? \"personne n'est promu\" : \"promu !\");"], sortie: "405\npersonne n'est promu" },
      indices: [
        "Un navigateur qui va chercher une image envoie un <code>GET</code>.",
        "Il faut le verbe de ceux qui <em>déposent</em> quelque chose.",
        "Celui de nos formulaires, avec le jeton."
      ],
      reussite: "<code>405</code> : on ne promeut plus personne en regardant une carte. Maître Barème la range dans un tiroir. Il ferme le tiroir à clé. Il avale presque la clé.",
      trouve: "<code>GET</code> regarde, <code>POST</code> change. Jamais l'inverse."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Trois espaces, maintenant. Chez les clients : ses locations à soi. Esquive ouvre le sien, et tombe sur celles de tout le monde. Il en lit beaucoup avant de le signaler.",
      demande: "Dans cet espace, <code>u</code> ne voit que ses locations.",
      montre: ["m.addAttribute(\"locations\",", "    locationRepo.@);"],
      reponses: ["findByClient(u)"],
      faux: [
        { t: "findAll()", non: "Tout le monde, tous les dragons. C'est la lecture qu'il vient de faire." },
        { t: "findById(u)", non: "Elle attend un numéro de location. <code>u</code>, c'est quelqu'un." },
        { t: "findByClient()", non: "De <em>quel</em> client ?" }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security, data-jpa, flyway, mysql(relais)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/relais", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "-- V1__init.sql", "CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);", "CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,", "  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));", "-- V2__dragons.sql", "INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');", "INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES", "('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);", "-- V3__comptes.sql", "CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);", "CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL);", "CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL);", "// Specialite.java", "@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;", "public Long getId() { return id; } public String getNom() { return nom; } }", "// Dragon.java", "@Entity public class Dragon {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;", "@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;", "public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }", "public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }", "public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }", "public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }", "// DragonRepository.java", "public interface DragonRepository extends JpaRepository<Dragon, Long> { }", "// Utilisateur.java", "@Entity public class Utilisateur implements UserDetails { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;", "@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }", "public Long getId() { return id; } public String getEmail() { return email; } @Override public boolean equals(Object o) { return o instanceof Utilisateur u && Objects.equals(u.id, id); } @Override public int hashCode() { return 1; } public String getUsername() { return email; } public String getPassword() { return motDePasseHache; } public Collection<? extends org.springframework.security.core.GrantedAuthority> getAuthorities() { return roles.stream().map(org.springframework.security.core.authority.SimpleGrantedAuthority::new).toList(); } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }", "// Location.java", "@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon;", "public Location() { } public Location(Utilisateur client, Dragon dragon) { this.client = client; this.dragon = dragon; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }", "// StockInsuffisantException.java", "public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException() { } public StockInsuffisantException(String m) { super(m); } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); }", "// Portier.java", "@Configuration @EnableMethodSecurity public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }", "@Bean UserDetailsService gens(UtilisateurRepository repo) { return email -> repo.findByEmail(email).orElseThrow(); }", "@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }", "@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e, LocationRepository l, DragonRepository d) { return x -> { var a = u.save(new Utilisateur(\"esquive\", e.encode(\"a\"), \"ROLE_CLIENT\")); var b = u.save(new Utilisateur(\"capuche\", e.encode(\"b\"), \"ROLE_CLIENT\")); l.save(new Location(a, d.findById(1L).orElseThrow())); l.save(new Location(b, d.findById(2L).orElseThrow())); }; } }", "// Espace.java", "@RestController class Espace { static class Carnet { final Map<String, Object> m = new HashMap<>(); void addAttribute(String n, List<Location> l) { m.put(n, l.stream().map(x -> x.getDragon().getNom()).toList()); } Object getAttribute(String n) { return m.get(n); } }", "final LocationRepository locationRepo; Espace(LocationRepository r) { locationRepo = r; } @GetMapping(\"/client\") Object client(@AuthenticationPrincipal Utilisateur u) { Carnet m = new Carnet();", "@", "return m.getAttribute(\"locations\"); } }", "// console", "comme(\"esquive\", \"a\"); visiter(\"GET /client\");"], sortie: "[\"Grandiose\"]" },
      indices: [
        "Trouver, par client : le nom de la méthode dit tout.",
        "Et l'on précise lequel, entre parenthèses.",
        "<code>findBy…(…)</code>"
      ],
      reussite: "Une ligne : Grandiose, pour ses duels. Esquive a l'air déçu. Il suivait celles du boulanger depuis le début.",
      trouve: "Un espace client se filtre par la personne connectée."
    },
    {
      type: "toucher", code: true,
      recit: "Chez les vendeurs : les stocks et les retards. À la gestion : les comptes. Un vendeur ne promeut personne. Pas même lui. <em>Surtout</em> pas lui.",
      demande: "Un vendeur essaie quand même. Qu'exige le test ?",
      montre: ["@Test @WithMockUser(roles = \"VENDEUR\")", "void unVendeurNePromeutPas()", "    throws Exception {", "  mockMvc.perform(", "      post(\"/gestion/promouvoir/1\")", "        .with(csrf()))", "    .andExpect(status().@());", "}"],
      choix: [
        { t: "isForbidden", oui: true },
        { t: "isUnauthorized", non: "401, c'est « qui es-tu ? ». On le sait très bien : un vendeur." },
        { t: "isNotFound", non: "La porte existe, et il le sait. Elle est fermée, voilà tout." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security, test, security-test", "// SecuriteConfig.java", "@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"bareme\").password(\"{noop}31\").roles(\"ADMIN\").build(), User.withUsername(\"vendeur\").password(\"{noop}v\").roles(\"VENDEUR\").build()); } }", "// Gestion.java", "@RestController public class Gestion { @PreAuthorize(\"hasRole('ADMIN')\") @PostMapping(\"/gestion/promouvoir/{id}\") public String promouvoir(@PathVariable Long id) { return \"promu\"; } }", "// GestionTest.java", "@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;", "@", "}", "// console", "couleur(GestionTest.class);"], sortie: "vert" },
      indices: [
        "On sait qui il est. Il n'a pas le droit.",
        "C'est le code 403.",
        "« Interdit », en anglais."
      ],
      reussite: "Vert. Chaque espace a maintenant son test de refus. La grille « qui entre où » n'est plus un souhait. C'est l'oie qui la récite.",
      trouve: "403 : on sait qui tu es, et c'est non."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Et à l'entrée de la gestion, un videur. Il regarde le badge <em>avant</em> même d'ouvrir la porte. Le rôle qu'il attend s'appelle <code>ADMIN</code>.",
      demande: "Pose le videur, au-dessus de la méthode.",
      montre: ["@", "@PostMapping(\"/gestion/promouvoir/{id}\")", "public String promouvoir(", "    @PathVariable Long id) {"],
      reponses: ["@PreAuthorize(\"hasRole('ADMIN')\")"],
      faux: [
        { t: "@PreAuthorize(\"hasRole(ADMIN)\")", non: "ADMIN est un mot, pas une variable. Il lui faut ses apostrophes." },
        { t: "@PreAuthorize(\"hasRole('VENDEUR')\")", non: "Un vendeur promu par un vendeur, promu par un vendeur… Cela finit en pyramide." },
        { t: "@PreAuthorize(\"isAuthenticated()\")", non: "Il suffirait d'être connecté. Esquive serait directeur avant midi." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, security", "// SecuriteConfig.java", "@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }", "@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername(\"bareme\").password(\"{noop}31\").roles(\"ADMIN\").build(), User.withUsername(\"vendeur\").password(\"{noop}v\").roles(\"VENDEUR\").build()); } }", "// Gestion.java", "@RestController public class Gestion {", "@", "return \"promu\"; } }", "// console", "comme(\"vendeur\", \"v\"); codes(\"POST /gestion/promouvoir/1\"); comme(\"bareme\", \"31\"); codes(\"POST /gestion/promouvoir/1\");"], sortie: "403\n200" },
      indices: [
        "« Autoriser avant » : une étiquette, et une condition entre guillemets.",
        "La condition : « a le rôle », en anglais, puis le rôle entre apostrophes.",
        "<code>@PreAuth…(\"has…('…')\")</code>"
      ],
      reussite: "Le videur est là. Le vendeur repart. Maître Barème entre, et salue le videur. Le videur lui demande son badge. « Conforme », dit Maître Barème, ravi."
    }
  ],
  fin: "On reprend son badge au docteur. « Une étourderie de mon secrétaire. Mais quelle <em>rigueur</em>, cher maître ! » Maître Barème a déjà pardonné. Or le docteur a passé la nuit à la gestion, dans les plannings. Une vieille ligne lui a plu : chaque nuit, depuis quarante ans, le roi loue Grandiose, pour qu'il dorme sur son Trésor.",
  acquis: "Tu sais donner à chacun son espace, et prouver qu'il n'entre pas chez les autres.",
  suite: "Samedi matin, une rafale. Grandiose, soixante mètres, quitte le sol. D'un mètre, pas plus. Puis il redescend, tout doucement, comme une feuille. « Il est en pleine forme ! » dit Maître Barème. Tison, lui, regarde la vieille bascule à foin."
};
