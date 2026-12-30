/* Leçon 21 — « Ne vous levez pas », épisode 21 : le récapitulatif, étage par étage : 409, le rôle, la règle, le chemin, la requête dérivée.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Volontiers",
  decor: "bottes-traineau",
  decorFin: "bottes-traces",
  avant: "La maison est ouverte sur la Grand-Place. C'est la Nuit des Souliers, et un mouton vient de passer sur les toits.",
  debut: "Vingt-trois heures. La capitale dort. Sur la place, un fauteuil, et derrière lui un traîneau, haut comme un clocher : douze mille quatre cents paires, prises devant les cheminées. « Cette nuit, on les prête à qui passe, dit M. Assez. À minuit, elles rentreront chez elles. Sauf si je les <em>achète</em>. »",
  but: "Tenir jusqu'à minuit.",
  projet: ["// pom : web, security, data-jpa, flyway, mysql(volontiers), test, security-test", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "-- V4__operations.sql", "CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "-- V5__la_nuit.sql", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES ('Être immense', 40, 1, 0, 0, 3, 2); UPDATE paire SET stock_location = 0;", "INSERT INTO location (id_client, id_paire, date_location, jours) VALUES (1, 3, '2026-12-15', 7), (2, 5, '2026-12-17', 7), (3, 6, '2026-12-17', 7), (4, 7, '2026-12-17', 7), (5, 9, '2026-12-17', 7), (6, 10, '2026-12-17', 7), (7, 4, '2026-12-17', 7), (8, 12, '2026-12-17', 7), (9, 2, '2026-12-17', 7), (10, 1, '2026-12-17', 7);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// Location.java", "@Entity @Table(name = \"location\") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;", "public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }", "public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }", "// StockInsuffisantException.java", "public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "« La paire n° 5, <em>Rire</em>, je vous prie. Je l'achète. » Il est connecté. Il a le droit d'acheter, comme tout client. Il pose quarante écus, très propres. Stock de vente : zéro.",
      demande: "Que répond la maison ?",
      montre: ["@Test @WithMockUser(roles = \"CLIENT\")", "void il_veut_acheter() throws Exception {", "  mvc.perform(post(\"/achats/5\"))", "    .andExpect(status().@);", "}"],
      choix: [
        { t: "isForbidden()", non: "Interdit ? Non : tout client peut acheter. C'est le rayon qui est vide." },
        { t: "isConflict()", oui: true },
        { t: "isNotFound()", non: "Elle existe. Il est même assis devant." }
      ],
      preuve: { lang: "spring", dans: ["// GestionErreurs.java", "@RestControllerAdvice class GestionErreurs { @ExceptionHandler(StockInsuffisantException.class) @ResponseStatus(HttpStatus.CONFLICT) Map<String, String> epuise(StockInsuffisantException e) { return Map.of(\"erreur\", e.getMessage()); } }", "// Achats.java", "@RestController public class Achats { private final PaireRepository paires; public Achats(PaireRepository paires) { this.paires = paires; } @PostMapping(\"/achats/{id}\") String acheter(@PathVariable Long id) { if (paires.findById(id).orElseThrow().getStockVente() <= 0) throw new StockInsuffisantException(\"Plus de stock de vente\"); return \"vendue\"; } }", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()); return http.build(); } }", "// MinuitIT.java", "@SpringBootTest @AutoConfigureMockMvc class MinuitIT { @Autowired MockMvc mvc;", "@", "}", "// console", "couleur(MinuitIT.class);"], sortie: "vert" },
      indices: [
        "Il a le droit. La paire existe. Qu'est-ce qui cloche ?",
        "Ce qu'il veut, et ce qu'il y a en rayon, se contredisent.",
        "409."
      ],
      reussite: "« Plus de stock de vente. » Il essaie la 6, la 7, la 8, toutes. Douze mille quatre cents fois <em>non</em>, avec le même calme. Il n'est que vingt-trois heures dix.",
      trouve: "Pour acheter, il lui faut du stock de vente."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Il se tourne vers le comptoir. « Petit, mettez-les donc en vente. — Comme vous voudrez », dit Tison. Il a des pantoufles, et le badge de vendeur. Il lève la patte.",
      demande: "Mettre en vente ne se décide pas au comptoir : exige le rôle de Mme Volontiers.",
      montre: ["@", "@PostMapping(\"/ventes/{id}\")", "public String mettreEnVente(", "    @PathVariable Long id) {", "  return \"en vente\";", "}"],
      reponses: ["@PreAuthorize(\"hasRole('ADMINISTRATEUR')\")"],
      faux: [
        { t: "@PreAuthorize(\"hasRole('VENDEUR')\")", non: "Tison est vendeur. Et Tison, ce soir, dit oui à tout." },
        { t: "@PreAuthorize(\"hasAnyRole('VENDEUR','ADMINISTRATEUR')\")", non: "L'un <em>ou</em> l'autre : la patte de Tison suffirait encore." },
        { t: "@PreAuthorize(\"isAuthenticated()\")", non: "M. Assez aussi est connecté. Il n'aurait même plus besoin de demander." }
      ],
      preuve: { lang: "spring", dans: ["// SecuriteConfig.java", "@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()); return http.build(); } }", "// Ventes.java", "@RestController public class Ventes {", "@", "}", "// MinuitIT.java", "@SpringBootTest @AutoConfigureMockMvc class MinuitIT { @Autowired MockMvc mvc; @Test @WithMockUser(roles = \"VENDEUR\") void tison() throws Exception { mvc.perform(post(\"/ventes/5\")).andExpect(status().isForbidden()); } @Test @WithMockUser(roles = \"CLIENT\") void assez() throws Exception { mvc.perform(post(\"/ventes/5\")).andExpect(status().isForbidden()); } @Test @WithMockUser(roles = \"ADMINISTRATEUR\") void volontiers() throws Exception { mvc.perform(post(\"/ventes/5\")).andExpect(status().isOk()); } }", "// console", "couleur(MinuitIT.class);"], sortie: "vert" },
      indices: [
        "« Autoriser avant », comme sur les portes de la maison.",
        "Un seul rôle, le troisième de la liste.",
        "<code>@Pre…(\"has…('…')\")</code>"
      ],
      reussite: "« Je suis désolé, monsieur, dit Tison. Je n'ai pas le droit. Voulez-vous une chaise ? » M. Assez en a déjà une. Pour la première fois, il s'agrippe aux accoudoirs.",
      trouve: "Seule l'administratrice peut mettre en vente."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Alors, il se tourne vers elle. « Chère madame… — Comme vous voudrez. » Elle a le badge. <em>Elle</em> a le droit. Sa main se lève. Entre eux deux, il ne reste que la règle.",
      demande: "On ne vend pas ce qui est loué. Refuse, s'il n'y a plus une paire en stock de location.",
      montre: ["public void mettreEnVente(Long idPaire) {", "  Paire p = paires.findById(idPaire)", "    .orElseThrow();", "  if (@)", "    throw new StockInsuffisantException(", "      \"Elle est louée\");", "  p.setStockVente(p.getStockVente() + 1);", "  paires.save(p);", "}"],
      reponses: ["p.getStockLocation() <= 0", "p.getStockLocation() == 0", "p.getStockLocation() < 1"],
      faux: [
        { t: "p.getStockVente() <= 0", non: "Le stock de vente est vide, justement : c'est lui qu'elle veut remplir. Regarde l'autre." },
        { t: "p.getStockLocation() > 0", non: "À l'envers : tu refuses quand il en reste, et tu cèdes quand tout est dehors. Ce soir, tout est dehors." },
        { t: "p.getStockLocation() < 0", non: "À zéro, ça passe. Et ce soir, partout, c'est zéro." }
      ],
      preuve: { lang: "spring", dans: ["// Regles.java", "@Service public class Regles { private final PaireRepository paires; public Regles(PaireRepository paires) { this.paires = paires; }", "@", "}", "// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()); return http.build(); } }", "// console", "sql(\"UPDATE paire SET stock_location = 1 WHERE id_paire = 11\"); for (long id : new long[] { 5, 11 }) try { bean(Regles.class).mettreEnVente(id); System.out.println(\"en vente\"); } catch (StockInsuffisantException e) { System.out.println(e.getMessage()); }"], sortie: "Elle est louée\nen vente" },
      indices: [
        "Une paire louée n'est plus sur son étagère.",
        "La même question que pour Escarpine : en reste-t-il ?",
        "<code>p.getStock…() <= …</code>"
      ],
      reussite: "« Elle est louée », répond la maison. Tison dort debout. Mme Volontiers sourit au vide. Et toi, tu ne fais rien. C'est ça, le plus beau : une règle écrite n'a pas besoin d'en avoir envie.",
      trouve: "Quand plus personne ne peut dire non, la règle, elle, le dit encore."
    },
    {
      type: "ordonner",
      recit: "Vingt-trois heures cinquante-cinq. Une dernière demande doit descendre tout en bas : <em>qui rentre ce soir ?</em> Un étage à la fois, sans sauter une marche. Comme le premier soir, sous la pluie.",
      demande: "Range-les, de la rue jusqu'à la cave.",
      morceaux: ["Huis, la chaîne de filtres", "Tison, le controller", "Dame Alinéa, le service", "Mille, le repository", "La cave, MySQL"],
      indices: [
        "Personne n'entre sans passer devant une certaine pierre.",
        "Ensuite, le comptoir. Il transmet, il ne fouille pas.",
        "Les règles avant le magasinier, le magasinier avant la cave."
      ],
      reussite: "Huis laisse passer. Tison transmet, sans fouiller. Dame Alinéa approuve. Et tout en bas, dans une cave vide, une chaussette se lève, la dernière sèche. Elle attend un mot. Un seul.",
      trouve: "Chaque étage ne connaît que le suivant. C'est pour ça que tout tient."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Les paires louées le 17 finissent leur semaine cette nuit. Mille n'a besoin que d'un nom, comme toujours : trouve par… Dans la location, le champ s'appelle <code>dateLocation</code>. Minuit moins une.",
      demande: "Appelle-les.",
      montre: ["List<Location> @(", "    LocalDate date);"],
      reponses: ["findByDateLocation", "findAllByDateLocation", "getByDateLocation"],
      faux: [
        { t: "findByDate", non: "Quelle date ? Le nom exact du champ, avec sa majuscule." },
        { t: "findDateLocation", non: "Il manque le petit mot anglais, au milieu : « par »." },
        { t: "countByDateLocation", non: "Les compter ? Ce soir, on ne les compte plus. On les appelle." }
      ],
      preuve: { lang: "spring", affiche: true, dans: ["// Verrous.java", "@Configuration public class Verrous { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()); return http.build(); } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> {", "@", "}", "// console", "for (var m : LocationRepository.class.getDeclaredMethods()) for (Location l : (List<Location>) m.invoke(bean(LocationRepository.class), LocalDate.of(2026, 12, 17))) System.out.println(bean(PaireRepository.class).findById(l.getIdPaire()).get().getEnvie());"], sortie: "Rire\nChanter\nPartir\nPardonner\nRentrer chez soi\nVoler plus vite que le vent\nÊtre immense\nContinuer\nSortir jouer" },
      indices: [
        "Trois morceaux, collés.",
        "« Trouve par », en anglais, puis le champ.",
        "<code>findBy…</code>, et une majuscule."
      ],
      reussite: "Minuit. Dans le traîneau, quelque chose frappe. <em>Toc.</em> Une paire descend, toute seule. Puis dix. Puis douze mille. Elles passent devant lui, sans se presser. Elles savent où elles vont."
    }
  ],
  fin: "« Attendez ! » crie M. Assez. Et il <em>se lève</em>. Devant lui, dans la neige, il reste deux souliers bleus, pointure 28. « C'est trop petit. — Il fallait venir les chercher, Constant », dit Mme Volontiers, qui a les siens aux pieds. Il regarde ses pantoufles trempées. « Vous… en faites encore ? — Volontiers. »",
  acquis: "Tu sais construire une application entière : ses étages, sa base, ses règles, ses gardes, et sa mise en ligne.",
  suite: "Il a neigé toute la nuit, et devant <em>chaque</em> porte, il y a des traces de pas. « Écartez-vous, dit Tison. Je suis immense. » Et pour toi, une boîte. Des souliers neufs. <em>Continuer. Fournisseur : toi.</em> « Ceux-là, je ne les ai pas faits », dit Mme Volontiers."
};
