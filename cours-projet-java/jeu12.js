/* Leçon 12 — « Ne vous levez pas », épisode 12 : louer, une exception métier, 409, @Transactional, deux écritures ou aucune.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Et louer ?",
  decor: "bottes-lampe",
  decorFin: "bottes-danse",
  avant: "Nos paires sont celles des gens que M. Assez a mis en pantoufles. Un contrat interdit de les rendre. Mille a une idée.",
  debut: "Mardi. Rendre est interdit. Louer, non : c'est même notre métier. Galoche casse sa tirelire. Un écu, tout rond. Sa grand-mère, Escarpine, arrive en traîneau, en pantoufles, bien contente. « C'est gentil, mes petits. Mais vous savez… à quoi bon ? »",
  but: "Louer à Escarpine sa propre paire.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "-- V4__operations.sql", "CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// Location.java", "@Entity @Table(name = \"location\") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;", "public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }", "public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }", "// StockInsuffisantException.java", "public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Dame Alinéa pose toujours la même première question : en reste-t-il ? À zéro, on refuse. À un, on peut encore. Tison hésite entre trois signes. Il a déjà mordu le crayon.",
      demande: "Quand faut-il refuser ?",
      montre: ["if (p.getStockLocation() @)", "  throw new StockInsuffisantException(", "    \"Plus de stock de location\");"],
      choix: [
        { t: "< 0", non: "À zéro, ça passe : on louerait une paire qui n'est plus là. Bonjour les parapluies." },
        { t: "<= 0", oui: true },
        { t: "<= 1", non: "La dernière paire resterait seule sur son étagère. Pour toujours. C'est trop triste." }
      ],
      preuve: { lang: "spring", dans: ["// Regle.java", "@Service public class Regle { private final PaireRepository paires; public Regle(PaireRepository paires) { this.paires = paires; } public void verifier(Long id) { Paire p = paires.findById(id).orElseThrow();", "@", "} }", "// console", "for (long id : new long[] { 1, 2 }) try { bean(Regle.class).verifier(id); System.out.println(\"on peut\"); } catch (StockInsuffisantException e) { System.out.println(e.getMessage()); }"], sortie: "on peut\nPlus de stock de location" },
      indices: [
        "À zéro, il n'y a plus rien à louer.",
        "À un, il reste quelque chose.",
        "« Inférieur <em>ou égal</em>. »"
      ],
      reussite: "Une exception faite maison, avec un nom qui dit tout. Tison trouve « StockInsuffisant » très joli. Il voudrait appeler un chien comme ça.",
      trouve: "Une règle du métier a sa propre exception."
    },
    {
      type: "toucher", code: true,
      recit: "Un chevalier voulait la paire n° 2. Elle est sortie, personne ne sait où. La maison lui répond <em>500</em>, et il croit avoir cassé quelque chose. Il ramasse une vis, par politesse.",
      demande: "Sa demande est bonne ; c'est l'état du rayon qui s'y oppose. Quel statut ?",
      montre: ["@ExceptionHandler(", "  StockInsuffisantException.class)", "@ResponseStatus(@)", "Map<String, String> epuise() {", "  return Map.of(\"erreur\", \"épuisé\");", "}"],
      choix: [
        { t: "HttpStatus.NOT_FOUND", non: "La paire existe, elle est même très connue. Elle n'est simplement plus là." },
        { t: "HttpStatus.BAD_REQUEST", non: "Sa demande était parfaite. Il avait même enlevé son casque." },
        { t: "HttpStatus.CONFLICT", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// GestionErreurs.java", "@RestControllerAdvice class GestionErreurs {", "@", "}", "// Guichet.java", "@RestController class Guichet { @PostMapping(\"/louer/{id}\") String louer(@PathVariable Long id) { throw new StockInsuffisantException(\"Plus de stock de location\"); } }", "// console", "visiter(\"POST /louer/2\");"], sortie: "409 {\"erreur\":\"épuisé\"}" },
      indices: [
        "Ce n'est ni sa faute, ni une panne.",
        "Deux choses se contredisent : ce qu'il veut, et ce qu'il y a.",
        "Le mot est presque français."
      ],
      reussite: "409. Le chevalier repose la vis, soulagé. « Je repasserai », dit-il. Dame Alinéa regarde la case vide de la paire n° 2. Elle fronce les sourcils. Puis elle regarde tes chaussettes.",
      trouve: "Stock épuisé : 409, un conflit, ni 404 ni 500."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Au tour d'Escarpine. La location est écrite. Le stock, pas encore. À cet instant, la lampe s'éteint. « Oh, pardon », dit une voix douce, dehors. Quand elle se rallume : une location, et toujours quarante paires.",
      demande: "Écris, au-dessus de la méthode, ce qui empêche une moitié de location.",
      montre: ["@", "public void louer(Long idClient,", "    Long idPaire) {", "  ecrireLocation(idClient, idPaire);", "  lampe();       // et là, noir", "  retirerUnePaire(idPaire);", "}"],
      reponses: ["@Transactional"],
      faux: [
        { t: "@Service", non: "Cela dit quel étage. Pas ce qui se passe quand la lumière s'éteint au milieu." },
        { t: "@Transaction", non: "Presque. C'est un adjectif : la méthode <em>est</em> transactionnelle." },
        { t: "@Override", non: "On ne redéfinit rien. On veut que tout réussisse, ou que rien n'ait eu lieu." }
      ],
      preuve: { lang: "spring", dans: ["// Comptoir.java", "@Service public class Comptoir { private final PaireRepository paires; private final LocationRepository locations; public Comptoir(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; } void ecrireLocation(Long c, Long i) { locations.save(new Location(c, i, LocalDate.now(), 7)); } void lampe() { throw new IllegalStateException(\"noir\"); } void retirerUnePaire(Long i) { Paire p = paires.findById(i).orElseThrow(); p.setStockLocation(p.getStockLocation() - 1); paires.save(p); }", "@", "}", "// console", "try { bean(Comptoir.class).louer(1L, 3L); } catch (IllegalStateException e) { System.out.println(e.getMessage()); } sql(\"SELECT COUNT(*) FROM location\", \"SELECT envie, stock_location FROM paire WHERE id_paire = 3\");"], sortie: "noir\n0\nDanser | 40" },
      indices: [
        "Souviens-toi du lac, et des traces sur la glace.",
        "Tout est validé, ou tout est annulé.",
        "<code>@Trans…</code>"
      ],
      reussite: "Zéro location, quarante paires : comme si l'on n'avait rien commencé. « Oh, pardon », refait la voix. Clic, noir. Clic, lumière. Il peut jouer avec la lampe toute la journée.",
      trouve: "Louer, c'est deux écritures. Ensemble, ou pas du tout."
    },
    {
      type: "ecrire", comme: "code",
      recit: "On recommence. « Son numéro de cliente, le numéro de la paire, la date d'aujourd'hui, et sept jours », dicte Dame Alinéa. Escarpine demande si elle peut se rasseoir.",
      demande: "Enregistre la location.",
      montre: ["// Location(idClient, idPaire,", "//          date, jours)", "@", "p.setStockLocation(", "  p.getStockLocation() - 1);", "paires.save(p);"],
      reponses: ["locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));"],
      faux: [
        { t: "new Location(idClient, idPaire, LocalDate.now(), 7);", non: "Elle est écrite, oui. Sur un bout de papier. Il faut la donner à Mille." },
        { t: "locations.save(new Location(idPaire, idClient, LocalDate.now(), 7));", non: "À l'envers : là, c'est la paire qui loue Escarpine." },
        { t: "locations.save(idClient, idPaire, LocalDate.now(), 7);", non: "Mille range des fiches, pas des morceaux de fiche. Fabrique-la d'abord." }
      ],
      preuve: { lang: "spring", dans: ["// Comptoir.java", "@Service public class Comptoir { private final PaireRepository paires; private final LocationRepository locations; public Comptoir(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; } @Transactional public void louer(Long idClient, Long idPaire) { Paire p = paires.findById(idPaire).orElseThrow();", "@", "} }", "// console", "bean(Comptoir.class).louer(12L, 3L); sql(\"SELECT id_client, id_paire, jours, date_location = CURRENT_DATE FROM location\", \"SELECT envie, stock_location FROM paire WHERE id_paire = 3\");"], sortie: "12 | 3 | 7 | 1\nDanser | 39" },
      indices: [
        "On fabrique une fiche, et on la fait ranger.",
        "Le dépôt des locations s'appelle <code>locations</code>.",
        "<code>locations.save(new Location(…, …, LocalDate.…(), …));</code>"
      ],
      reussite: "Une location, trente-neuf paires. Tison annonce le compte, très officiel. On lace les souliers d'Escarpine. Elle dit : « Tiens. »"
    }
  ],
  fin: "Un pied bouge. Puis l'autre. Elle se lève, très étonnée de se voir debout. Elle danse sur le comptoir, avec Galoche, avec Tison, avec Mille, qui s'excuse cinq cents fois. « Sept jours, prévient Dame Alinéa. Le 22, la paire repartira. — Juste avant la Nuit des Souliers, dit Galoche. — Sept jours ? Mais c'est <em>énorme</em> ! »",
  acquis: "Tu sais écrire une opération complète : vérifier, enregistrer, compter, ou tout annuler.",
  suite: "Au matin, la maison ne fait pas PONG. Elle est assise dans la neige, toute basse, les fenêtres au ras du sol. Tison sort regarder dessous. Il revient à reculons. « Les bottes, dit-il. Quelqu'un a <em>acheté</em> nos bottes. »"
};
