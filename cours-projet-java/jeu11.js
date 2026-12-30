/* Leçon 11 — « Ne vous levez pas », épisode 11 : @EnableMethodSecurity, 401 et 403, @PreAuthorize, l'autorisation par ressource.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Quarante paires, quarante personnes",
  decor: "bottes-galoche",
  decorFin: "bottes-contrat",
  avant: "M. Assez n'a pas pu entrer. Au matin, une petite fille reconnaît une de nos paires : « ils sont à mamie ».",
  debut: "Lundi. Elle s'appelle Galoche. « Mamie dansait tous les soirs. Un monsieur lui a donné des pantoufles. Elle va <em>bien</em>, maintenant. » Elle dit « bien » comme on dit « malade ». Sur l'étagère, <em>Danser</em> : quarante paires. Tu les regardes autrement. Quarante paires. Quarante personnes.",
  but: "Que chacun ne touche qu'à ce qui est à lui.",
  projet: ["// pom : web, security, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "-- V3__utilisateurs.sql", "CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);", "-- V4__operations.sql", "CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "// Role.java", "public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }", "// Utilisateur.java", "@Entity @Table(name = \"utilisateur\") public class Utilisateur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur; private String email; private String motDePasse;", "@Enumerated(EnumType.STRING) private Role role;", "public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }", "public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public void setMotDePasse(String m) { motDePasse = m; } public Role getRole() { return role; } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }", "// Portier.java", "@Configuration public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }", "@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email)); return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }", "@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e) { return x -> { u.save(new Utilisateur(\"harpiste\", e.encode(\"la\"), Role.CLIENT)); u.save(new Utilisateur(\"assez\", e.encode(\"doux\"), Role.CLIENT)); u.save(new Utilisateur(\"tison\", e.encode(\"immense\"), Role.VENDEUR)); u.save(new Utilisateur(\"volontiers\", e.encode(\"fil\"), Role.ADMINISTRATEUR)); }; } }", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.requestMatchers(HttpMethod.GET, \"/api/paires/**\").permitAll().anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } }", "// Location.java", "@Entity @Table(name = \"location\") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;", "public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }", "public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }", "// StockInsuffisantException.java", "public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "À midi, un hibou : « Je reprends simplement mon dépôt. » M. Assez veut retirer les quarante paires. Sur cette porte, l'étiquette dit <em>administrateur seulement</em>. Il n'est que client. La porte s'ouvre quand même.",
      demande: "Les étiquettes sont posées, mais personne ne les lit. Qu'ajoutes-tu à la configuration ?",
      montre: ["@Configuration", "@", "public class SecuriteConfig { }"],
      choix: [
        { t: "@Service", non: "Un service de plus. Les étiquettes attendent toujours que quelqu'un les lise." },
        { t: "@EnableMethodSecurity", oui: true },
        { t: "@PreAuthorize(\"hasRole('ADMINISTRATEUR')\")", non: "Encore une étiquette ! On en a déjà. Il faut quelqu'un pour les lire." }
      ],
      preuve: { lang: "spring", dans: ["// SecuriteConfig.java", "@", "// Guichets.java", "@RestController public class Guichets { @PreAuthorize(\"hasRole('ADMINISTRATEUR')\") @DeleteMapping(\"/api/paires/{id}\") String retirer(@PathVariable Long id) { return \"retirée\"; } }", "// console", "comme(\"assez\", \"doux\"); codes(\"DELETE /api/paires/3\"); comme(\"volontiers\", \"fil\"); codes(\"DELETE /api/paires/3\");"], sortie: "403\n200" },
      indices: [
        "Il faut <em>allumer</em> quelque chose.",
        "« Activer », en anglais, commence par un <em>E</em>.",
        "La sécurité des <em>méthodes</em>."
      ],
      reussite: "La porte se referme sur la patte du mouton. Toutes les étiquettes de la maison se mettent à luire doucement, comme si on venait de leur donner des lunettes.",
      trouve: "Sans <code>@EnableMethodSecurity</code>, les étiquettes des méthodes ne servent à rien."
    },
    {
      type: "toucher",
      recit: "Il redemande, un peu plus doucement. Huis regarde : un nom connu, un mot juste. Il sait parfaitement qui c'est. Et c'est non.",
      demande: "Quelle réponse la maison doit-elle faire ?",
      choix: [
        { t: "401 : « je ne sais pas qui vous êtes »", non: "Oh si, il le sait. Bon nom, bon mot, et de très bonnes manières." },
        { t: "403 : « je sais qui vous êtes, et c'est non »", oui: true },
        { t: "404 : « cette paire n'existe pas »", non: "Elle est là, sur l'étagère, quarante fois. On refuse, on ne ment pas." }
      ],
      indices: [
        "Savoir qui, c'est une chose. Avoir le droit, c'en est une autre.",
        "Il est reconnu. Il n'est pas autorisé.",
        "« Interdit », en français."
      ],
      reussite: "« Interdit, dit Huis. — Comme c'est ferme », dit la voix douce, presque admirative. Elle note quelque chose.",
      trouve: "401 : on ne sait pas qui. 403 : on sait, et c'est non."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tous les clients portent le même badge, la harpiste comme M. Assez. Il a demandé <em>« mes locations »</em>. Il a reçu celles de tout le monde. Le badge ne suffit pas : à qui sont ces lignes ?",
      demande: "Ne rends que les locations de la personne connectée.",
      montre: ["public List<Location> mesLocations(", "    String emailConnecte) {", "  Utilisateur u = utilisateurs", "    .findByEmail(emailConnecte)", "    .orElseThrow();", "  return locations", "    .@;", "}"],
      reponses: ["findByIdClient(u.getIdUtilisateur())"],
      faux: [
        { t: "findAll()", non: "Toutes, avec les noms. C'est exactement ce qu'il vient de recevoir." },
        { t: "findById(u.getIdUtilisateur())", non: "Là, tu cherches la location numéro 12, pas celles du client numéro 12." },
        { t: "findByIdClient(emailConnecte)", non: "Le registre range par numéro de client. L'email a servi à le trouver, deux lignes plus haut." }
      ],
      preuve: { lang: "spring", dans: ["-- V5__quelques_locations.sql", "INSERT INTO location (id_client, id_paire, date_location, jours) VALUES (1, 6, '2026-12-14', 7), (2, 11, '2026-12-14', 7), (1, 8, '2026-12-14', 7);", "// LocationService.java", "@Service public class LocationService { private final UtilisateurRepository utilisateurs; private final LocationRepository locations; public LocationService(UtilisateurRepository utilisateurs, LocationRepository locations) { this.utilisateurs = utilisateurs; this.locations = locations; }", "@", "}", "// console", "for (String qui : List.of(\"harpiste\", \"assez\")) System.out.println(qui + \" : \" + bean(LocationService.class).mesLocations(qui).size());"], sortie: "harpiste : 2\nassez : 1" },
      indices: [
        "Demande à Mille, d'un seul mot : trouve par… quel champ ?",
        "Le champ de la location : <code>idClient</code>.",
        "Entre les parenthèses, le numéro de <code>u</code>."
      ],
      reussite: "Il en reçoit une. La sienne : <em>Dormir</em>. Il n'est même pas venu la chercher. « Il l'a louée pour voir », dit Dame Alinéa. « Pour voir quoi ? » Elle ne sait pas.",
      trouve: "Le rôle ne suffit pas : on vérifie aussi <em>à qui</em> est la ressource."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Une dernière porte : mettre une paire en rayon. Un vendeur peut l'ouvrir. L'administratrice aussi, bien sûr. Un client, jamais. Même exquis.",
      demande: "Écris l'étiquette qui accepte ces deux rôles, et eux seuls.",
      montre: ["@", "@PostMapping(\"/api/paires\")", "public String ajouter() {", "  return \"en rayon\";", "}"],
      reponses: ["@PreAuthorize(\"hasAnyRole('VENDEUR','ADMINISTRATEUR')\")", "@PreAuthorize(\"hasAnyRole('VENDEUR', 'ADMINISTRATEUR')\")", "@PreAuthorize(\"hasAnyRole('ADMINISTRATEUR','VENDEUR')\")", "@PreAuthorize(\"hasAnyRole('ADMINISTRATEUR', 'VENDEUR')\")", "@PreAuthorize(\"hasRole('VENDEUR') or hasRole('ADMINISTRATEUR')\")", "@PreAuthorize(\"hasRole('ADMINISTRATEUR') or hasRole('VENDEUR')\")"],
      faux: [
        { t: "@PreAuthorize(\"hasRole('VENDEUR')\")", non: "Et Mme Volontiers ? Elle est chez elle. Il faut accepter l'un <em>ou</em> l'autre." },
        { t: "@PreAuthorize(\"hasAnyRole('CLIENT','VENDEUR')\")", non: "« Client », c'est aussi lui. Il a déjà un pied dans la porte, sans bruit." },
        { t: "@PreAuthorize(\"hasAnyRole(VENDEUR, ADMINISTRATEUR)\")", non: "Entre les guillemets doubles, chaque rôle a les siens, tout simples." }
      ],
      preuve: { lang: "spring", dans: ["// SecuriteConfig.java", "@Configuration @EnableMethodSecurity public class SecuriteConfig { }", "// Guichets.java", "@RestController public class Guichets {", "@", "}", "// console", "comme(\"assez\", \"doux\"); codes(\"POST /api/paires\"); comme(\"tison\", \"immense\"); codes(\"POST /api/paires\"); comme(\"volontiers\", \"fil\"); codes(\"POST /api/paires\");"], sortie: "403\n200\n200" },
      indices: [
        "« Autoriser avant », en anglais, collé.",
        "Dedans : « a l'un de ces rôles ».",
        "<code>@Pre…(\"hasAny…('…','…')\")</code>"
      ],
      reussite: "Trois verrous, l'un derrière l'autre : la porte, l'étiquette, le nom sur la ligne. Galoche a tout regardé, le menton sur le comptoir. « Alors je peux reprendre ceux de mamie ? »"
    }
  ],
  fin: "Dame Alinéa ouvre un tiroir. Un vieux contrat. « Il allait les jeter au fond du lac. Elle les a prises chez elle, toutes, pour les sauver. Elle a signé. » Une seule clause, soulignée deux fois : <em>défense de rendre</em>. « C'est écrit, dit-elle tout bas. Et moi, je suis la règle. »",
  acquis: "Tu sais dire qui a le droit de faire quoi, et sur quelles lignes.",
  suite: "Personne ne parle. Galoche ne pleure pas, elle plie son écharpe. Alors, tout en bas, une petite voix rouillée, que personne n'a jamais entendue, monte les trois cents marches, une à une : « Et… <em>louer</em> ? »"
};
