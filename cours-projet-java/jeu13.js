/* Leçon 13 — « Ne vous levez pas », épisode 13 : le stock de vente, le montant d'un achat, une méthode partagée avec ToIntFunction.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Tout est à vendre",
  decor: "bottes-assise",
  decorFin: "bottes-debout",
  avant: "On peut louer aux gens leurs propres envies. Escarpine danse. Et quelqu'un a acheté les bottes de la maison.",
  debut: "Mercredi. C'était la seule chose à vendre, sur une étagère que personne ne regardait : <em>quatre bottes de maison, quarante écus</em>. M. Assez a payé le prix. « C'est parfaitement en règle », dit-il de son fauteuil. « Une tempête arrive ce soir. Mais vous êtes bien assis, là, non ? »",
  but: "Comprendre comment on perd ses bottes. Et ne plus rien perdre d'autre.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "-- V4__operations.sql", "CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));", "-- V5__bottes.sql", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES ('Avancer', 40, 1, 1, 0, 3, 1);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// Location.java", "@Entity @Table(name = \"location\") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;", "public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }", "public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }", "// LocationRepository.java", "public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }", "// StockInsuffisantException.java", "public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }", "// Achat.java", "@Entity @Table(name = \"achat\") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;", "public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }", "// AchatRepository.java", "public interface AchatRepository extends JpaRepository<Achat, Long> { }"],
  etapes: [
    {
      type: "toucher", code: true,
      recit: "Il a d'abord essayé avec nos paires. <em>Rire</em> : trois mille en rayon, pourtant. « À vendre ? » a-t-il insisté, en souriant. La maison a dit non.",
      demande: "Quel stock regarde-t-on, quand quelqu'un veut <em>acheter</em> ?",
      montre: ["if (p.@ <= 0)", "  throw new StockInsuffisantException(", "    \"Plus de stock de vente\");"],
      choix: [
        { t: "getStockLocation()", non: "Celui-là, c'est ce qu'on prête. Il en aurait emporté trois mille." },
        { t: "getStockVente()", oui: true },
        { t: "getPrixAchat()", non: "Ça, c'est combien elle coûte. Pas combien il en reste." }
      ],
      preuve: { lang: "spring", dans: ["// Regle.java", "@Service public class Regle { private final PaireRepository paires; public Regle(PaireRepository paires) { this.paires = paires; } public void verifier(Long id) { Paire p = paires.findById(id).orElseThrow();", "@", "} }", "// console", "for (long id : new long[] { 5, 12 }) try { bean(Regle.class).verifier(id); System.out.println(\"à vendre\"); } catch (StockInsuffisantException e) { System.out.println(e.getMessage()); }"], sortie: "Plus de stock de vente\nà vendre" },
      indices: [
        "Il y a deux stocks, sur deux étagères.",
        "L'un pour prêter, l'autre pour céder.",
        "<code>get</code>, puis le stock qui porte le bon nom."
      ],
      reussite: "Zéro, partout. En trente ans, Mme Volontiers n'a jamais mis <em>une</em> de ces paires à vendre. « Louée, une paire rentre, lit Dame Alinéa. Vendue, elle ne revient jamais. »",
      trouve: "Deux stocks, deux métiers : louer et vendre ne puisent pas au même endroit."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Sauf les bottes. Un soir de grande fatigue, elle les avait posées là, puis oubliées. Un exemplaire. Il n'y avait plus qu'à lire le prix sur l'étiquette. Il a payé en pièces très propres.",
      demande: "Quel montant enregistre-t-on ? Demande-le à la paire.",
      montre: ["BigDecimal montant =", "  @;", "achats.save(new Achat(idClient, idPaire,", "  LocalDate.now(), montant));"],
      reponses: ["p.getPrixAchat()"],
      faux: [
        { t: "p.getPrixLocation()", non: "Un écu ? C'est le prix de sept jours. Il en aurait pris deux." },
        { t: "prixAchat", non: "Le prix de quoi ? Il est rangé dans la paire <code>p</code>." },
        { t: "40", non: "Aujourd'hui, oui. Et le jour où l'étiquette change ? D'ailleurs, Java veut un <code>BigDecimal</code>." }
      ],
      preuve: { lang: "spring", dans: ["// Caisse.java", "@Service public class Caisse { private final PaireRepository paires; private final AchatRepository achats; public Caisse(PaireRepository paires, AchatRepository achats) { this.paires = paires; this.achats = achats; } @Transactional public void acheter(Long idClient, Long idPaire) { Paire p = paires.findById(idPaire).orElseThrow();", "@", "p.setStockVente(p.getStockVente() - 1); paires.save(p); } }", "// console", "bean(Caisse.class).acheter(2L, 12L); sql(\"SELECT id_client, id_paire, montant FROM achat\", \"SELECT envie, stock_vente FROM paire WHERE id_paire = 12\");"], sortie: "2 | 12 | 40.00\nAvancer | 0" },
      indices: [
        "Le prix est sur l'étiquette, donc dans la paire.",
        "Il y a deux prix. Celui d'un achat.",
        "<code>p.getPrix…()</code>"
      ],
      reussite: "Quarante écus, à la date du jour, dans le registre. C'est propre, c'est daté, c'est fini. La maison pousse un long soupir de charpente. Une vitre se fend.",
      trouve: "Un achat garde son montant : celui de l'étiquette, le jour où l'on paie."
    },
    {
      type: "toucher", code: true,
      recit: "« Reste-t-il du stock ? » La question est écrite deux fois : une pour louer, une pour vendre. « Un jour, on en corrigera une, et pas l'autre », dit Dame Alinéa. Une seule méthode, donc. On lui dit seulement quel stock lire.",
      demande: "Pour une vente, que lui donne-t-on ?",
      montre: ["Paire p = paireAvecStock(idPaire,", "  @,", "  \"Plus de stock de vente\");"],
      choix: [
        { t: "Paire::getStockLocation", non: "Elle lirait l'étagère des locations. Et lui repartirait avec trois mille éclats de rire." },
        { t: "p.getStockVente()", non: "On n'a pas encore <code>p</code> : c'est elle qui va nous le rendre. Donne-lui la <em>façon</em> de lire." },
        { t: "Paire::getStockVente", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// Caisse.java", "@Service public class Caisse { private final PaireRepository paires; public Caisse(PaireRepository paires) { this.paires = paires; } Paire paireAvecStock(Long idPaire, ToIntFunction<Paire> stock, String msg) { Paire p = paires.findById(idPaire).orElseThrow(); if (stock.applyAsInt(p) <= 0) throw new StockInsuffisantException(msg); return p; } public String vendre(Long idPaire) {", "@", "return p.getEnvie(); } }", "// console", "for (long id : new long[] { 5, 12 }) try { System.out.println(bean(Caisse.class).vendre(id)); } catch (StockInsuffisantException e) { System.out.println(e.getMessage()); }"], sortie: "Plus de stock de vente\nAvancer" },
      indices: [
        "Pas une valeur : une méthode, sans l'appeler.",
        "La classe, deux fois deux points, le nom de la méthode.",
        "Et le stock des ventes."
      ],
      reussite: "Une seule question, posée au bon endroit, pour les deux métiers. Dame Alinéa barre la copie avec une satisfaction visible. Dehors, le ciel est devenu jaune.",
      trouve: "Une règle qui sert deux fois s'écrit une fois."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Finissons-la avant la neige. Elle lit le stock qu'on lui a indiqué. S'il est vide, elle s'arrête net, avec le message qu'on lui a donné.",
      demande: "Écris le refus.",
      montre: ["Paire paireAvecStock(Long idPaire,", "    ToIntFunction<Paire> stock,", "    String msg) {", "  Paire p = paires.findById(idPaire)", "    .orElseThrow();", "  if (stock.applyAsInt(p) <= 0)", "    @", "  return p;", "}"],
      reponses: ["throw new StockInsuffisantException(msg);"],
      faux: [
        { t: "new StockInsuffisantException(msg);", non: "Tu l'as fabriquée, et tu la gardes dans la main. Il faut la <em>lancer</em>." },
        { t: "throw new StockInsuffisantException(\"Plus de stock de vente\");", non: "Et quand c'est une location ? Sers-toi du message qu'on t'a donné." },
        { t: "return null;", non: "Rien du tout ? On vendrait du vent, et tout tomberait plus loin, sans dire pourquoi." }
      ],
      preuve: { lang: "spring", dans: ["// Caisse.java", "@Service public class Caisse { private final PaireRepository paires; public Caisse(PaireRepository paires) { this.paires = paires; }", "@", "public void essayer(Long id) { try { paireAvecStock(id, Paire::getStockLocation, \"plus rien à louer\"); System.out.println(\"on peut louer\"); paireAvecStock(id, Paire::getStockVente, \"plus rien à vendre\"); System.out.println(\"on peut acheter\"); } catch (StockInsuffisantException e) { System.out.println(e.getMessage()); } } }", "// console", "bean(Caisse.class).essayer(5L); bean(Caisse.class).essayer(2L);"], sortie: "on peut louer\nplus rien à vendre\nplus rien à louer" },
      indices: [
        "On la fabrique, et on la lance, dans la même ligne.",
        "Notre exception à nous, celle du stock.",
        "<code>throw new Stock…(…);</code>"
      ],
      reussite: "Plus une paire ne sortira par erreur. Mais les bottes, elles, sont vendues, et une vente ne se défait pas. Le premier flocon tombe. Il est gros comme une assiette."
    }
  ],
  fin: "La nuit, la neige monte aux carreaux. Personne ne dort. La porte s'ouvre, se referme, tout doucement. Et à l'aube : PONG. PONG ! La maison est debout ! Les quatre bottes sont là ! On crie, on s'embrasse. Tison rentre, s'essuie les pieds, et dit : « Bonjour. »",
  acquis: "Tu sais écrire un achat, et partager une règle au lieu de la recopier.",
  suite: "Il a des pantoufles. Quatre, beiges. « Tison ? Où sont tes bottes ? — Échangées, contre celles de la maison. Ce monsieur est très correct. — Mais… tu es <em>immense</em>. — Oh, non, dit-il gentiment. Je suis tout petit. »"
};
