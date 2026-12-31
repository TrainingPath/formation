/* Leçon 10 — « Ne vous levez pas », épisode 10 : BCrypt, encode et matches, la chaîne de filtres, permitAll et authenticated.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Six moutons sautent la barrière",
  decor: "bottes-huis",
  decorFin: "bottes-moutons",
  avant: "Derrière la porte, une voix douce dit : « C'est Mme Volontiers. » Mme Volontiers est assise à côté de Tison.",
  debut: "Au-dessus de la porte, il y a une gargouille : Huis. En pierre, donc jamais fatiguée. « Un visage, ça s'imite. Une voix aussi. Moi, je demande un nom, et un mot. » Dehors, la voix donne le bon nom. Et le bon mot. « Elle me l'a dit. Je le lui ai demandé. »",
  but: "Que personne n'entre avec le mot d'un autre.",
  projet: ["// pom : web, security, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "-- V3__utilisateurs.sql", "CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);", "// Role.java", "public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }", "// Utilisateur.java", "@Entity @Table(name = \"utilisateur\") public class Utilisateur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur; private String email; private String motDePasse;", "@Enumerated(EnumType.STRING) private Role role;", "public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }", "public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public void setMotDePasse(String m) { motDePasse = m; } public Role getRole() { return role; } }", "// UtilisateurRepository.java", "public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }", "// Portier.java", "@Configuration public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }", "@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email)); return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }", "@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e) { return x -> { u.save(new Utilisateur(\"harpiste\", e.encode(\"la\"), Role.CLIENT)); u.save(new Utilisateur(\"assez\", e.encode(\"doux\"), Role.CLIENT)); u.save(new Utilisateur(\"tison\", e.encode(\"immense\"), Role.VENDEUR)); u.save(new Utilisateur(\"volontiers\", e.encode(\"fil\"), Role.ADMINISTRATEUR)); }; } }", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.requestMatchers(HttpMethod.GET, \"/api/paires/**\").permitAll().anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } }", "// Guichets.java", "@RestController public class Guichets { @GetMapping(\"/api/paires\") String regarder() { return \"quarante paires\"; } @PostMapping(\"/api/paires\") String ajouter() { return \"en rayon\"; } @GetMapping(\"/cahier\") String cahier() { return \"le cahier de Mille\"; } }"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On change donc le mot. Et on ne l'écrit plus en toutes lettres dans la cave. Huis a un moulin de pierre, un <code>PasswordEncoder</code> : on y verse un mot, il en sort une empreinte. Personne ne sait moudre à l'envers.",
      demande: "Range l'empreinte du mot, pas le mot.",
      montre: ["void changer(Utilisateur u, String mot) {", "  u.setMotDePasse(@);", "}"],
      reponses: ["encoder.encode(mot)"],
      faux: [
        { t: "mot", non: "En toutes lettres, comme avant. Il suffit d'ouvrir le cahier." },
        { t: "encoder.encode(\"mot\")", non: "Là, tu mouds le mot « mot ». C'est le même pour tout le monde." },
        { t: "encoder.matches(mot)", non: "Ça, c'est pour comparer. D'abord, il faut moudre." }
      ],
      preuve: { lang: "spring", dans: ["// Moulin.java", "@Component public class Moulin { private final PasswordEncoder encoder; public Moulin(PasswordEncoder encoder) { this.encoder = encoder; }", "@", "}", "// console", "Utilisateur u = new Utilisateur(); bean(Moulin.class).changer(u, \"aiguille\"); System.out.println(u.getMotDePasse().length() + \" signes, on y lit le mot : \" + u.getMotDePasse().contains(\"aiguille\") + \", c'est le bon : \" + bean(PasswordEncoder.class).matches(\"aiguille\", u.getMotDePasse()));"], sortie: "60 signes, on y lit le mot : false, c'est le bon : true" },
      indices: [
        "Le moulin s'appelle <code>encoder</code>.",
        "Son verbe lui ressemble beaucoup.",
        "<code>encoder.en…(…)</code>"
      ],
      reussite: "<em>Crrr.</em> Il en sort soixante signes, illisibles. Même Huis ne sait plus ce que c'était. « C'est bien l'idée », dit-il, avec un accent de gravier.",
      trouve: "On garde un mot de passe <em>haché</em>, jamais en clair."
    },
    {
      type: "toucher", code: true,
      recit: "Mais comment vérifier, alors ? Le moulin ajoute chaque fois un grain de sel, au hasard. Deux fois le même mot, deux empreintes différentes. Tison a essayé avec « tison ». Il a eu très peur.",
      demande: "Comment Huis sait-il que c'est le bon mot ?",
      montre: ["// mot : ce qu'on vient de dire", "// hache : l'empreinte gardée", "boolean entre =", "  @;"],
      choix: [
        { t: "mot.equals(hache)", non: "Un mot et son empreinte ne se ressemblent jamais. C'est fait pour." },
        { t: "encoder.encode(mot).equals(hache)", non: "Autre grain de sel, autre empreinte. Même la vraie Mme Volontiers resterait dehors." },
        { t: "encoder.matches(mot, hache)", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// console", "var encoder = bean(PasswordEncoder.class); String mot = \"aiguille\", hache = encoder.encode(mot);", "@", "System.out.println(entre);"], sortie: "true" },
      indices: [
        "Le grain de sel est caché dans l'empreinte. Seul le moulin sait le retrouver.",
        "Laisse-le comparer lui-même.",
        "« Correspondre », en anglais."
      ],
      reussite: "Le moulin retrouve le grain de sel, remoud, compare. Oui. Pas une fois il n'a dit le mot à voix haute. Dehors, on pourrait tendre l'oreille toute la nuit.",
      trouve: "<code>matches(mot, haché)</code> compare, sans jamais déchiffrer."
    },
    {
      type: "toucher", code: true,
      recit: "« Et la vitrine ? s'inquiète Tison. Il faut dire son nom pour <em>regarder</em> ? » Regarder, non. Toucher, oui. Huis prend son marteau, et grave la première règle au-dessus de la porte.",
      demande: "Quelle règle laisse tout le monde regarder, et rien de plus ?",
      montre: ["http.authorizeHttpRequests(a -> a", "  @", "  .anyRequest().authenticated());"],
      choix: [
        { t: ".requestMatchers(\"/api/paires/**\").permitAll()", non: "Regarder, ajouter, effacer : tout est ouvert. Dehors, quelqu'un applaudit, sans faire de bruit." },
        { t: ".requestMatchers(HttpMethod.GET, \"/api/paires/**\").permitAll()", oui: true },
        { t: ".requestMatchers(HttpMethod.GET, \"/api/paires/**\").authenticated()", non: "Dire son nom pour regarder une vitrine ? La rue se vide." }
      ],
      preuve: { lang: "spring", dans: ["// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).httpBasic(Customizer.withDefaults());", "@", "return http.build(); } }", "// console", "codes(\"GET /api/paires\", \"POST /api/paires\");"], sortie: "200\n401" },
      indices: [
        "Regarder, c'est un verbe HTTP.",
        "La règle doit nommer ce verbe.",
        "Et permettre à <em>tous</em>."
      ],
      reussite: "Un passant s'arrête, regarde les paires, s'en va, sans que Huis lève un sourcil. Il essaie d'en glisser une dans son sac. « <em>Le nom</em> », dit la pierre.",
      trouve: "On ouvre le moins possible : ce verbe-là, à cette adresse-là."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Reste la dernière règle, celle qui ferme. Toutes les autres portes, même celles qu'on n'a pas encore percées. Huis lève son marteau. « Pour tout le reste, je veux savoir <em>qui</em>. »",
      demande: "Écris la ligne : toute autre demande exige une personne reconnue.",
      montre: ["http.authorizeHttpRequests(a -> a", "  .requestMatchers(HttpMethod.GET,", "    \"/api/paires/**\").permitAll()", "  @);"],
      reponses: [".anyRequest().authenticated()"],
      faux: [
        { t: ".anyRequest().permitAll()", non: "« Tout le reste, ouvert. » Autant enlever la porte, et moi avec, dit Huis." },
        { t: ".anyRequest().denyAll()", non: "Personne, jamais, même Tison avec le bon mot. C'est sûr. C'est surtout vide." },
        { t: ".authenticated()", non: "Reconnu, d'accord. Mais pour <em>quelles</em> demandes ? Commence par « n'importe laquelle »." }
      ],
      preuve: { lang: "spring", dans: ["// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).httpBasic(Customizer.withDefaults());", "@", "return http.build(); } }", "// console", "codes(\"GET /api/paires\", \"GET /cahier\"); comme(\"tison\", \"immense\"); codes(\"GET /cahier\"); comme(\"tison\", \"minuscule\"); codes(\"GET /cahier\");"], sortie: "200\n401\n200\n401" },
      indices: [
        "Deux morceaux : quelles demandes, puis ce qu'on exige.",
        "« N'importe quelle demande », en anglais, collé.",
        "<code>.any…().auth…()</code>"
      ],
      reussite: "Dernier coup de marteau. « <em>Le mot ?</em> » La voix douce donne l'ancien. « Non », dit Huis. Il y a un long silence. Puis, dans la neige, quelque chose bêle."
    }
  ],
  fin: "Un mouton saute la barrière. Un deuxième. Un troisième : Tison ronfle. Quatre : Dame Alinéa. Cinq : toi. Six. Le fauteuil avance. Mais une pierre ne compte pas les moutons. « Le mot ? » dit Huis. Toute la nuit. Au matin, le fauteuil n'est plus là.",
  acquis: "Tu sais protéger des mots de passe, et poser une garde devant tous les guichets.",
  suite: "Sur le paillasson, sous la neige, une petite fille dort. Sept ans, des galoches, une écharpe trop longue. Elle ouvre un œil, regarde la vitrine, et tend le doigt vers des souliers de bal. « Ceux-là, dit-elle, ils sont à mamie. »"
};
