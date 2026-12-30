// A1 démarrage complet
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping"); tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank"); combien(); System.out.println(bean(PaireRepository.class).count()); dits();
===
// A2 sans nom de base
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A3 porte 8080
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:8080/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A4 http
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=http://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A4b mysql sans jdbc
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A4c barre oubliée
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql:localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A5 mot de passe en clair
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=pantoufle
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A6 sans les accolades
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=DB_PASSWORD
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A7 variable inconnue
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_MOT}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A7b dollar seul
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=$DB_PASSWORD
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A8 étagère manquante, ddl-auto=validate
// pom : web, data-jpa, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// registre.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
INSERT INTO categorie (libelle) VALUES ('douces'); INSERT INTO paire (envie, prix_achat, prix_location, id_categorie) VALUES ('Danser', 40, 1, 1), ('Rire', 40, 1, 1);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping"); sql("SELECT COUNT(*) FROM paire"); tables();
===
// A8 étagère manquante, ddl-auto=update
// pom : web, data-jpa, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
// registre.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
INSERT INTO categorie (libelle) VALUES ('douces'); INSERT INTO paire (envie, prix_achat, prix_location, id_categorie) VALUES ('Danser', 40, 1, 1), ('Rire', 40, 1, 1);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping"); sql("SELECT COUNT(*) FROM paire"); tables();
===
// A8 étagère manquante, ddl-auto=create
// pom : web, data-jpa, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=create
// registre.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
INSERT INTO categorie (libelle) VALUES ('douces'); INSERT INTO paire (envie, prix_achat, prix_location, id_categorie) VALUES ('Danser', 40, 1, 1), ('Rire', 40, 1, 1);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping"); sql("SELECT COUNT(*) FROM paire"); tables();
===
// A8 étagère manquante, ddl-auto=none
// pom : web, data-jpa, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=none
// registre.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
INSERT INTO categorie (libelle) VALUES ('douces'); INSERT INTO paire (envie, prix_achat, prix_location, id_categorie) VALUES ('Danser', 40, 1, 1), ('Rire', 40, 1, 1);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping"); sql("SELECT COUNT(*) FROM paire"); tables();
===
// A8 étagère manquante, ddl-auto=create-drop
// pom : web, data-jpa, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=create-drop
// registre.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
INSERT INTO categorie (libelle) VALUES ('douces'); INSERT INTO paire (envie, prix_achat, prix_location, id_categorie) VALUES ('Danser', 40, 1, 1), ('Rire', 40, 1, 1);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping"); sql("SELECT COUNT(*) FROM paire"); tables();
===
// A9 Controller au lieu de RestController
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@Controller class PingController { @GetMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A9b GetMapping sans barre
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @GetMapping("ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// A9c PostMapping
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PingController.java
@RestController class PingController { @PostMapping("/ping") String ping() { return "pong"; } }
// console
visiter("GET /ping");
===
// B1 nommé V2__pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// V2__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé V2_pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// V2_pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé V1__pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// V1__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé 2__pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// 2__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé v2__pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// v2__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé V__pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// V__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé V2__pointure.txt
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// V2__pointure.txt
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B1 nommé V3__pointure.sql
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL);
// V3__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B6 V1 déjà jouée, intacte ; V2 nouvelle
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// registre.sql
CREATE TABLE paire (
  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY,
  envie VARCHAR(120) NOT NULL
);
CREATE TABLE flyway_schema_history (installed_rank INT NOT NULL PRIMARY KEY, version VARCHAR(50), description VARCHAR(200) NOT NULL, type VARCHAR(20) NOT NULL, script VARCHAR(1000) NOT NULL, checksum INT, installed_by VARCHAR(100) NOT NULL, installed_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, execution_time INT NOT NULL, success BOOL NOT NULL);
INSERT INTO flyway_schema_history (installed_rank, version, description, type, script, checksum, installed_by, execution_time, success) VALUES (1, '1', 'etageres', 'SQL', 'V1__etageres.sql', -761468352, 'etai', 12, 1);
// V1__etageres.sql
CREATE TABLE paire (
  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY,
  envie VARCHAR(120) NOT NULL
);
// V2__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B7 V1 déjà jouée, retouchée
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// registre.sql
CREATE TABLE paire (
  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY,
  envie VARCHAR(120) NOT NULL
);
CREATE TABLE flyway_schema_history (installed_rank INT NOT NULL PRIMARY KEY, version VARCHAR(50), description VARCHAR(200) NOT NULL, type VARCHAR(20) NOT NULL, script VARCHAR(1000) NOT NULL, checksum INT, installed_by VARCHAR(100) NOT NULL, installed_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, execution_time INT NOT NULL, success BOOL NOT NULL);
INSERT INTO flyway_schema_history (installed_rank, version, description, type, script, checksum, installed_by, execution_time, success) VALUES (1, '1', 'etageres', 'SQL', 'V1__etageres.sql', -761468352, 'etai', 12, 1);
// V1__etageres.sql
CREATE TABLE paire (
  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY,
  envie VARCHAR(120) NOT NULL,
  pointure INT NOT NULL DEFAULT 0
);
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B7b V1 effacée
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// registre.sql
CREATE TABLE paire (
  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY,
  envie VARCHAR(120) NOT NULL
);
CREATE TABLE flyway_schema_history (installed_rank INT NOT NULL PRIMARY KEY, version VARCHAR(50), description VARCHAR(200) NOT NULL, type VARCHAR(20) NOT NULL, script VARCHAR(1000) NOT NULL, checksum INT, installed_by VARCHAR(100) NOT NULL, installed_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, execution_time INT NOT NULL, success BOOL NOT NULL);
INSERT INTO flyway_schema_history (installed_rank, version, description, type, script, checksum, installed_by, execution_time, success) VALUES (1, '1', 'etageres', 'SQL', 'V1__etageres.sql', -761468352, 'etai', 12, 1);
// V2__pointure.sql
ALTER TABLE paire ADD COLUMN pointure INT NOT NULL DEFAULT 0;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B10 faute dans V2
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (
  id_paire BIGINT AUTO_INCREMENT PRIMARY KEY,
  envie VARCHAR(120) NOT NULL
);
// V2__pointure.sql
ALTER TABLE paire ADD COLUMN pointure ENTIER;
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B11 clé étrangère vers rien
// pom : web, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
// V1__etageres.sql
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, id_fournisseur BIGINT, FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
// console
tables(); sql("SELECT version, description, success FROM flyway_schema_history ORDER BY installed_rank");
===
// B12 la leçon telle quelle
// pom : web, data-jpa, flyway, mysql(ludotheque)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/ludotheque
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__schema.sql
CREATE TABLE CATEGORIE (
  idCategorie INT AUTO_INCREMENT PRIMARY KEY,
  libelle     VARCHAR(60) NOT NULL
) ENGINE=InnoDB;
CREATE TABLE JEU (
  idJeu INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(120) NOT NULL,
  prixAchat DECIMAL(6,2) NOT NULL,
  prixLocation DECIMAL(6,2) NOT NULL,
  stockVente INT NOT NULL DEFAULT 0,
  stockLocation INT NOT NULL DEFAULT 0,
  idCategorie INT NOT NULL,
  CONSTRAINT fk_jeu_cat  FOREIGN KEY (idCategorie)  REFERENCES CATEGORIE(idCategorie)
) ENGINE=InnoDB;
// Categorie.java
@Entity @Table(name = "CATEGORIE") public class Categorie { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle; }
// Jeu.java
@Entity @Table(name = "JEU") public class Jeu { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idJeu; private String titre; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "idCategorie") private Categorie categorie; }
// JeuRepository.java
public interface JeuRepository extends JpaRepository<Jeu, Long> { }
// console
System.out.println(bean(JeuRepository.class).count());
===
// B12b la leçon, noms gardés tels quels
// pom : web, data-jpa, flyway, mysql(ludotheque)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/ludotheque
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl
// V1__schema.sql
CREATE TABLE CATEGORIE (
  idCategorie INT AUTO_INCREMENT PRIMARY KEY,
  libelle     VARCHAR(60) NOT NULL
) ENGINE=InnoDB;
CREATE TABLE JEU (
  idJeu INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(120) NOT NULL,
  prixAchat DECIMAL(6,2) NOT NULL,
  prixLocation DECIMAL(6,2) NOT NULL,
  stockVente INT NOT NULL DEFAULT 0,
  stockLocation INT NOT NULL DEFAULT 0,
  idCategorie INT NOT NULL,
  CONSTRAINT fk_jeu_cat  FOREIGN KEY (idCategorie)  REFERENCES CATEGORIE(idCategorie)
) ENGINE=InnoDB;
// Categorie.java
@Entity @Table(name = "CATEGORIE") public class Categorie { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle; }
// Jeu.java
@Entity @Table(name = "JEU") public class Jeu { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idJeu; private String titre; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "idCategorie") private Categorie categorie; }
// JeuRepository.java
public interface JeuRepository extends JpaRepository<Jeu, Long> { }
// console
System.out.println(bean(JeuRepository.class).count());
===
// B12c la leçon, noms gardés, BIGINT
// pom : web, data-jpa, flyway, mysql(ludotheque)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/ludotheque
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl
// V1__schema.sql
CREATE TABLE CATEGORIE (
  idCategorie BIGINT AUTO_INCREMENT PRIMARY KEY,
  libelle     VARCHAR(60) NOT NULL
) ENGINE=InnoDB;
CREATE TABLE JEU (
  idJeu BIGINT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(120) NOT NULL,
  prixAchat DECIMAL(6,2) NOT NULL,
  prixLocation DECIMAL(6,2) NOT NULL,
  stockVente INT NOT NULL DEFAULT 0,
  stockLocation INT NOT NULL DEFAULT 0,
  idCategorie BIGINT NOT NULL,
  CONSTRAINT fk_jeu_cat  FOREIGN KEY (idCategorie)  REFERENCES CATEGORIE(idCategorie)
) ENGINE=InnoDB;
// Categorie.java
@Entity @Table(name = "CATEGORIE") public class Categorie { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle; }
// Jeu.java
@Entity @Table(name = "JEU") public class Jeu { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idJeu; private String titre; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "idCategorie") private Categorie categorie; }
// JeuRepository.java
public interface JeuRepository extends JpaRepository<Jeu, Long> { }
// console
System.out.println(bean(JeuRepository.class).count());
===
// C1 prix en double
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private double prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public double getPrixLocation() { return prixLocation; } public void setPrixLocation(double p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C2 prix en int
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private int prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public int getPrixLocation() { return prixLocation; } public void setPrixLocation(int p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C4 champ mal nommé
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVentes; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVentes; } public void setStockVente(int n) { stockVentes = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C5 sans JoinColumn
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C5b JoinColumn en camelCase
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "idFournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C6 sans ManyToOne
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C6b Column au lieu de ManyToOne
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@Column(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C7 OneToOne
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@OneToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C7b OneToMany sur un objet
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@OneToMany @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C8 Table en majuscules
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "PAIRE") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C9 sans Id
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C10 sans Entity
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// C11 sans Table
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
bean(PaireRepository.class).findById(3L).ifPresent(p -> System.out.println(p.getEnvie() + " : " + p.getFournisseur().getNom()));
===
// D List<Paire> findByStockLocationGreaterThan(int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationGreaterThan(int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockLocationGreaterThan(0).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByEnvieContainingIgnoreCase(String q);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByEnvieContainingIgnoreCase(String q);
}
// console
var paires = bean(PaireRepository.class); paires.findByEnvieContainingIgnoreCase("VOL").forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByEnvieContaining(String q);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByEnvieContaining(String q);
}
// console
var paires = bean(PaireRepository.class); paires.findByEnvieContaining("VOL").forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByEnvie(String q);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByEnvie(String q);
}
// console
var paires = bean(PaireRepository.class); paires.findByEnvie("danser").forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByStockGreaterThan(int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockGreaterThan(int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockGreaterThan(0).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByStockLocationMoreThan(int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationMoreThan(int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockLocationMoreThan(0).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByStockLocation(int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocation(int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockLocation(0).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByStockLocationBetween(int a, int b);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationBetween(int a, int b);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockLocationBetween(1, 40).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByStockLocationLessThanOrderByEnvie(int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationLessThanOrderByEnvie(int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockLocationLessThanOrderByEnvie(41).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByStockLocationGreaterThanOrderByStockLocationDesc(int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationGreaterThanOrderByStockLocationDesc(int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByStockLocationGreaterThanOrderByStockLocationDesc(1000).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByFournisseur_Nom(String nom);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByFournisseur_Nom(String nom);
}
// console
var paires = bean(PaireRepository.class); paires.findByFournisseur_Nom("Maison Volontiers").forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByFournisseurNom(String nom);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByFournisseurNom(String nom);
}
// console
var paires = bean(PaireRepository.class); paires.findByFournisseurNom("Maison Volontiers").forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> findByCategorie_IdCategorieAndStockLocationGreaterThan(Long id, int n);
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByCategorie_IdCategorieAndStockLocationGreaterThan(Long id, int n);
}
// console
var paires = bean(PaireRepository.class); paires.findByCategorie_IdCategorieAndStockLocationGreaterThan(3L, 0).forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D List<Paire> toutesCellesDeLaMaison();
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> toutesCellesDeLaMaison();
}
// console
var paires = bean(PaireRepository.class); paires.toutesCellesDeLaMaison().forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D compter
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
long countByFournisseur_Nom(String nom);
long countByStockVenteGreaterThan(int n);
}
// console
var paires = bean(PaireRepository.class); System.out.println(paires.countByFournisseur_Nom("Bon Débarras") + " " + paires.countByStockVenteGreaterThan(0)); dits();
===
// D Query somme
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
@Query("SELECT SUM(p.stockLocation) FROM Paire p WHERE p.fournisseur.nom = :nom")
long enCave(String nom);
}
// console
System.out.println(bean(PaireRepository.class).enCave("Bon Débarras")); dits();
===
// D Query somme, table au lieu de classe
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
@Query("SELECT SUM(p.stock_location) FROM paire p")
long enCave();
}
// console
System.out.println(bean(PaireRepository.class).enCave());
===
// D Query moyenne
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
@Query("SELECT p FROM Paire p WHERE p.stockLocation > (SELECT AVG(x.stockLocation) FROM Paire x)")
List<Paire> plusQueLaMoyenne();
}
// console
bean(PaireRepository.class).plusQueLaMoyenne().forEach(p -> System.out.println(p.getEnvie())); dits();
===
// D page
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
Page<Paire> findByEnvieContainingIgnoreCase(String q, Pageable p);
}
// console
var r = bean(PaireRepository.class).findByEnvieContainingIgnoreCase("r", PageRequest.of(0, 3)); System.out.println(r.getContent().size() + " " + r.getTotalElements() + " " + r.getTotalPages() + " " + r.hasNext() + " " + r.hasPrevious() + " " + r.getNumber()); dits(); r = bean(PaireRepository.class).findByEnvieContainingIgnoreCase("r", PageRequest.of(1, 3, Sort.by("envie").descending())); dits();
===
// E1 introuvable
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// console
System.out.println(bean(PaireService.class).parId(3L).getEnvie()); bean(PaireService.class).parId(99L);
===
// E1b get au lieu de orElseThrow
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).get(); }
public List<Paire> toutes() { return paires.findAll(); }

}
// console
bean(PaireService.class).parId(99L);
===
// E2 crac au milieu, sans rien
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public void traverser(int n) { for (int i = 1; i <= n; i++) { Paire p = parId((long) i); p.setStockLocation(0); paires.save(p); if (i == 4) throw new IllegalStateException("crac"); } }
}
// console
try { bean(PaireService.class).traverser(5); } catch (IllegalStateException e) { System.out.println(e.getMessage()); } sql("SELECT SUM(stock_location) FROM paire"); sql("SELECT envie, stock_location FROM paire WHERE id_paire < 6");
===
// E2 crac au milieu, @Transactional 
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
@Transactional public void traverser(int n) { for (int i = 1; i <= n; i++) { Paire p = parId((long) i); p.setStockLocation(0); paires.save(p); if (i == 4) throw new IllegalStateException("crac"); } }
}
// console
try { bean(PaireService.class).traverser(5); } catch (IllegalStateException e) { System.out.println(e.getMessage()); } sql("SELECT SUM(stock_location) FROM paire"); sql("SELECT envie, stock_location FROM paire WHERE id_paire < 6");
===
// E2c Transactional appelée de l'intérieur
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
@Transactional public void traverser(int n) { for (int i = 1; i <= n; i++) { Paire p = parId((long) i); p.setStockLocation(0); paires.save(p); if (i == 4) throw new IllegalStateException("crac"); } }
public void tout() { traverser(5); }
}
// console
try { bean(PaireService.class).tout(); } catch (IllegalStateException e) { System.out.println(e.getMessage()); } sql("SELECT SUM(stock_location) FROM paire");
===
// E3 sans constructeur
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private PaireRepository paires;

public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// console
System.out.println(bean(PaireService.class).parId(3L).getEnvie());
===
// E3b service sans Service
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// console
System.out.println(bean(PaireService.class).parId(3L).getEnvie());
===
// E4 sans save, dans une transaction
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
@Transactional public void ajouter(Long id, int n) { Paire p = parId(id); p.setStockLocation(p.getStockLocation() + n); }
}
// console
bean(PaireService.class).ajouter(3L, 2); sql("SELECT stock_location FROM paire WHERE id_paire = 3");
===
// E4b sans save, sans transaction
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public void ajouter(Long id, int n) { Paire p = parId(id); p.setStockLocation(p.getStockLocation() + n); }
}
// console
bean(PaireService.class).ajouter(3L, 2); sql("SELECT stock_location FROM paire WHERE id_paire = 3");
===
// F1 entité brute
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping("/{id}") public Paire une(@PathVariable Long id) { return service.parId(id); }
}
// console
visiter("GET /api/paires/3", "GET /api/paires/99");
===
// F2 DTO
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("GET /api/paires/3", "GET /api/paires/2", "GET /api/paires"); dits();
===
// F3 sans PathVariable
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping("/{id}") public PaireDTO une(Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("GET /api/paires/3");
===
// F3b RequestParam
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping("/{id}") public PaireDTO une(@RequestParam Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("GET /api/paires/3");
===
// G1 validation sans conseil
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotBlank String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99");
===
// G2 validation avec conseil
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotBlank String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// GestionErreurs.java
@RestControllerAdvice class GestionErreurs {
@ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST) Map<String,String> invalides(MethodArgumentNotValidException e) { return Map.of("erreur", "données invalides"); }
@ExceptionHandler(NoSuchElementException.class) @ResponseStatus(HttpStatus.NOT_FOUND) Map<String,String> introuvable() { return Map.of("erreur", "ressource introuvable"); }
}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99");
===
// G3 sans Valid
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotBlank String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// GestionErreurs.java
@RestControllerAdvice class GestionErreurs {
@ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST) Map<String,String> invalides(MethodArgumentNotValidException e) { return Map.of("erreur", "données invalides"); }
@ExceptionHandler(NoSuchElementException.class) @ResponseStatus(HttpStatus.NOT_FOUND) Map<String,String> introuvable() { return Map.of("erreur", "ressource introuvable"); }
}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99"); sql("SELECT envie, stock_location FROM paire WHERE id_paire > 11");
===
// G4 NotNull sur l'envie
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotNull String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// GestionErreurs.java
@RestControllerAdvice class GestionErreurs {
@ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST) Map<String,String> invalides(MethodArgumentNotValidException e) { return Map.of("erreur", "données invalides"); }
@ExceptionHandler(NoSuchElementException.class) @ResponseStatus(HttpStatus.NOT_FOUND) Map<String,String> introuvable() { return Map.of("erreur", "ressource introuvable"); }
}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99");
===
// G5 PositiveOrZero sur le prix
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotBlank String envie, @PositiveOrZero BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// GestionErreurs.java
@RestControllerAdvice class GestionErreurs {
@ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST) Map<String,String> invalides(MethodArgumentNotValidException e) { return Map.of("erreur", "données invalides"); }
@ExceptionHandler(NoSuchElementException.class) @ResponseStatus(HttpStatus.NOT_FOUND) Map<String,String> introuvable() { return Map.of("erreur", "ressource introuvable"); }
}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99");
===
// G6 conseil sans ResponseStatus
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotBlank String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// GestionErreurs.java
@RestControllerAdvice class GestionErreurs {
@ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST) Map<String,String> invalides(MethodArgumentNotValidException e) { return Map.of("erreur", "données invalides"); }
@ExceptionHandler(NoSuchElementException.class) Map<String,String> introuvable() { return Map.of("erreur", "ressource introuvable"); }
}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99");
===
// G7 ControllerAdvice au lieu de Rest
// pom : web, data-jpa, validation, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// CategorieRepository.java
public interface CategorieRepository extends JpaRepository<Categorie, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
private final CategorieRepository categories; public PaireService(PaireRepository paires, CategorieRepository categories) { this.paires = paires; this.categories = categories; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }
public Paire creer(CreationPaireDTO d) { Paire p = new Paire(); p.setEnvie(d.envie()); p.setPrixAchat(BigDecimal.TEN); p.setPrixLocation(d.prixLocation()); p.setStockLocation(d.stockLocation()); p.setCategorie(categories.findById(d.idCategorie()).orElseThrow()); return paires.save(p); }
}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// CreationPaireDTO.java
public record CreationPaireDTO(@NotBlank String envie, @Positive BigDecimal prixLocation, @PositiveOrZero int stockLocation, @NotNull Long idCategorie) { }
// GestionErreurs.java
@org.springframework.web.bind.annotation.ControllerAdvice class GestionErreurs {
@ExceptionHandler(MethodArgumentNotValidException.class) @ResponseStatus(HttpStatus.BAD_REQUEST) Map<String,String> invalides(MethodArgumentNotValidException e) { return Map.of("erreur", "données invalides"); }
@ExceptionHandler(NoSuchElementException.class) @ResponseStatus(HttpStatus.NOT_FOUND) Map<String,String> introuvable() { return Map.of("erreur", "ressource introuvable"); }
}
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@PostMapping @ResponseStatus(HttpStatus.CREATED) public PaireDTO creer(@Valid @RequestBody CreationPaireDTO d) { return PaireDTO.from(service.creer(d)); }
@GetMapping("/{id}") public PaireDTO une(@PathVariable Long id) { return PaireDTO.from(service.parId(id)); }
}
// console
visiter("POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"   \",\"prixLocation\":1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":-1,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":0,\"stockLocation\":2,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":-12400,\"idCategorie\":2}", "POST /api/paires {\"envie\":\"Nager\",\"prixLocation\":1,\"stockLocation\":2}", "GET /api/paires/99");
===
// H1 deux fois le même email
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
var u = bean(UtilisateurRepository.class); u.save(new Utilisateur("assez@bon-debarras.vb", "x", Role.CLIENT)); System.out.println(u.existsByEmail("assez@bon-debarras.vb") + " " + u.existsByEmail("tison@volontiers.vb")); sql("SELECT email, role FROM utilisateur"); try { u.save(new Utilisateur("assez@bon-debarras.vb", "y", Role.CLIENT)); } catch (DataIntegrityViolationException e) { System.out.println(e.getMostSpecificCause().getMessage()); } System.out.println(u.count());
===
// H2 ORDINAL sur VARCHAR
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.ORDINAL) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
System.out.println(bean(UtilisateurRepository.class).count());
===
// H2b sans Enumerated sur VARCHAR
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
System.out.println(bean(UtilisateurRepository.class).count());
===
// H3 ORDINAL, un rôle glissé au début
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role TINYINT NOT NULL);
INSERT INTO utilisateur (email, mot_de_passe, role) VALUES ('escarpine', 'x', 0), ('tison', 'x', 1), ('volontiers', 'x', 2);
// Role.java
public enum Role { VISITEUR, CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.ORDINAL) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
bean(UtilisateurRepository.class).findAll().forEach(u -> System.out.println(u.getEmail() + " : " + u.getRole()));
===
// H3b STRING, un rôle glissé au début
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
INSERT INTO utilisateur (email, mot_de_passe, role) VALUES ('escarpine', 'x', 'CLIENT'), ('tison', 'x', 'VENDEUR'), ('volontiers', 'x', 'ADMINISTRATEUR');
// Role.java
public enum Role { VISITEUR, CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
bean(UtilisateurRepository.class).findAll().forEach(u -> System.out.println(u.getEmail() + " : " + u.getRole()));
===
// H4 un rôle qui n'existe pas
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
INSERT INTO utilisateur (email, mot_de_passe, role) VALUES ('escarpine', 'x', 'PATRON'), ('tison', 'x', 'VENDEUR'), ('volontiers', 'x', 'ADMINISTRATEUR');
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
bean(UtilisateurRepository.class).findAll().forEach(u -> System.out.println(u.getEmail() + " : " + u.getRole()));
===
// H5 findByEmail absent
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// console
System.out.println(bean(UtilisateurRepository.class).findByEmail("personne")); System.out.println(bean(UtilisateurRepository.class).findByEmail("personne").isPresent());
===
// I1 la chaîne de la leçon (avec csrf)
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http/*CSRF*/.authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I1b sans csrf
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I4 sans EnableMethodSecurity
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I5 hasRole('ROLE_…')
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ROLE_ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I6 anyRequest d'abord
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.anyRequest().authenticated()
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I7 requestMatchers sans GET
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers("/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I8 deny
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().permitAll())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I2 bcrypt
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
var e = bean(PasswordEncoder.class); String a = e.encode("fil"), b = e.encode("fil"); System.out.println(a.equals(b) + " " + e.matches("fil", a) + " " + e.matches("fil", b) + " " + a.equals(e.encode("fil")) + " " + a.length() + " " + a.substring(0, 7) + " " + e.matches("fil", "fil") + " " + e.matches("Fil", a)); sql("SELECT email, LEFT(mot_de_passe, 7), role FROM utilisateur");
===
// I3 mot de passe enregistré en clair
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", "fil", Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
comme("volontiers", "fil"); codes("DELETE /api/paires/3");
===
// I9 roles sans name
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// I9b authorities
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).authorities(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// console
codes("GET /api/paires", "POST /api/paires {}", "GET /autre"); comme("escarpine", "valse"); codes("POST /api/paires {}", "DELETE /api/paires/3", "GET /autre"); comme("tison", "immense"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("volontiers", "fil"); codes("POST /api/paires {}", "DELETE /api/paires/3"); comme("tison", "faux"); codes("GET /api/paires", "POST /api/paires {}"); comme("personne", "x"); codes("POST /api/paires {}");
===
// J1 louer
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V4__operations.sql
CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
/*NOIR*/
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// console
var s = bean(LocationService.class); for (long id : new long[] { 3, 2 }) try { s.louer(10L, id); System.out.println("louée"); } catch (RuntimeException e) { System.out.println(e.getClass().getSimpleName() + " : " + e.getMessage()); } sql("SELECT COUNT(*) FROM location", "SELECT envie, stock_location FROM paire WHERE id_paire IN (2, 3)");
===
// J1b noir au milieu, avec transaction
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V4__operations.sql
CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
if (true) throw new IllegalStateException("noir");
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// console
var s = bean(LocationService.class); for (long id : new long[] { 3, 2 }) try { s.louer(10L, id); System.out.println("louée"); } catch (RuntimeException e) { System.out.println(e.getClass().getSimpleName() + " : " + e.getMessage()); } sql("SELECT COUNT(*) FROM location", "SELECT envie, stock_location FROM paire WHERE id_paire IN (2, 3)");
===
// J1c noir au milieu, sans transaction
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V4__operations.sql
CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
if (true) throw new IllegalStateException("noir");
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// console
var s = bean(LocationService.class); for (long id : new long[] { 3, 2 }) try { s.louer(10L, id); System.out.println("louée"); } catch (RuntimeException e) { System.out.println(e.getClass().getSimpleName() + " : " + e.getMessage()); } sql("SELECT COUNT(*) FROM location", "SELECT envie, stock_location FROM paire WHERE id_paire IN (2, 3)");
===
// J1d exception contrôlée (Exception) et transaction
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V4__operations.sql
CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) throws Exception {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
if (true) throw new Exception("noir");
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// console
var s = bean(LocationService.class); for (long id : new long[] { 3, 2 }) try { s.louer(10L, id); System.out.println("louée"); } catch (Exception e) { System.out.println(e.getClass().getSimpleName() + " : " + e.getMessage()); } sql("SELECT COUNT(*) FROM location", "SELECT envie, stock_location FROM paire WHERE id_paire IN (2, 3)");
===
// J2 acheter
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V4__operations.sql
CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// AchatService.java
@Service public class AchatService { private final PaireRepository paires; private final AchatRepository achats;
public AchatService(PaireRepository paires, AchatRepository achats) { this.paires = paires; this.achats = achats; }
@Transactional public Achat acheter(Long idClient, Long idPaire) {
Paire p = paireAvecStock(idPaire, Paire::getStockVente, "Plus de stock de vente");
Achat a = achats.save(new Achat(idClient, idPaire, LocalDate.now(), p.getPrixAchat()));
p.setStockVente(p.getStockVente() - 1); paires.save(p); return a; }
private Paire paireAvecStock(Long idPaire, ToIntFunction<Paire> stock, String msg) { Paire p = paires.findById(idPaire).orElseThrow(); if (stock.applyAsInt(p) <= 0) throw new StockInsuffisantException(msg); return p; } }
// console
try { bean(AchatService.class).acheter(1L, 3L); } catch (StockInsuffisantException e) { System.out.println(e.getMessage()); } sql("UPDATE paire SET stock_vente = 1 WHERE id_paire = 4"); System.out.println(bean(AchatService.class).acheter(1L, 4L).getMontant()); sql("SELECT envie, stock_vente, stock_location FROM paire WHERE id_paire = 4", "SELECT COUNT(*) FROM achat");
===
// J3 deux clients en même temps, une seule paire
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V4__operations.sql
CREATE TABLE location (id_location BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
CREATE TABLE achat (id_achat BIGINT AUTO_INCREMENT PRIMARY KEY, id_client BIGINT NOT NULL, id_paire BIGINT NOT NULL, date_achat DATE NOT NULL, montant DECIMAL(6,2) NOT NULL, FOREIGN KEY (id_paire) REFERENCES paire(id_paire));
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
/*NOIR*/
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// console
var s = bean(LocationService.class); var fils = new ArrayList<Thread>(); var dits = Collections.synchronizedList(new ArrayList<String>()); for (int i = 0; i < 2; i++) { long c = i; var f = new Thread(() -> { try { s.louer(c, 1L); dits.add("louée"); } catch (Exception e) { dits.add(e.getMessage()); } }); fils.add(f); f.start(); } for (var f : fils) f.join(); Collections.sort(dits); System.out.println(dits); sql("SELECT stock_location FROM paire WHERE id_paire = 1", "SELECT COUNT(*) FROM location");
===
// K1 la vitrine
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paires", paires.findAll(PageRequest.of(0, 3)).getContent()); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table>
<tr th:each="paire : ${paires}">
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
visiter("GET /catalogue"); lire("GET /catalogue"); visiter("POST /louer idPaire=3");
===
// K2 RestController
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@RestController public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paires", paires.findAll(PageRequest.of(0, 3)).getContent()); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table>
<tr th:each="paire : ${paires}">
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
visiter("GET /catalogue");
===
// K2b page absente
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paires", paires.findAll(PageRequest.of(0, 3)).getContent()); return "vitrine"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table>
<tr th:each="paire : ${paires}">
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
visiter("GET /catalogue");
===
// K2c Model oublié (nom différent)
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paire", paires.findAll(PageRequest.of(0, 3)).getContent()); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table>
<tr th:each="paire : ${paires}">
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
visiter("GET /catalogue");
===
// K3 une étiquette piégée
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paires", paires.findAll(PageRequest.of(0, 3)).getContent()); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table>
<tr th:each="paire : ${paires}">
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
sql("UPDATE paire SET envie = '<b>Pantoufles</b><script>alert(1)</script>' WHERE id_paire = 1"); visiter("GET /catalogue");
===
// K4 each sur la table
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paires", paires.findAll(PageRequest.of(0, 3)).getContent()); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table th:each="paire : ${paires}">
<tr>
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
lire("GET /catalogue");
===
// K4b each sans dollar
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(Model model) { model.addAttribute("paires", paires.findAll(PageRequest.of(0, 3)).getContent()); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<table>
<tr th:each="paire : paires">
<td th:text="${paire.envie}">Envie</td>
<td th:text="${paire.prixLocation} + ' écu'">0 écu</td>
<td><a th:href="@{/louer/{id}(id=${paire.idPaire})}">Louer</a></td>
<td><form th:action="@{/louer}" method="post"><input type="hidden" name="idPaire" th:value="${paire.idPaire}"><button>Louer</button></form></td>
</tr>
</table>
// console
visiter("GET /catalogue");
===
// K5 pages
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
Page<Paire> findByEnvieContainingIgnoreCase(String q, Pageable p);
}
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(@RequestParam(defaultValue = "") String q, @RequestParam(defaultValue = "0") int page, Model model) {
Page<Paire> resultat = paires.findByEnvieContainingIgnoreCase(q, PageRequest.of(page, 3)); model.addAttribute("page", resultat); model.addAttribute("q", q); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<form method="get" th:action="@{/catalogue}"><input name="q" th:value="${q}" placeholder="Rechercher…"></form>
<p th:each="paire : ${page.content}" th:text="${paire.envie}"></p>
<a th:if="${page.hasPrevious()}" th:href="@{/catalogue(q=${q}, page=${page.number-1})}">Précédent</a>
<span th:text="${page.number+1} + ' / ' + ${page.totalPages}"></span>
<a th:if="${page.hasNext()}" th:href="@{/catalogue(q=${q}, page=${page.number+1})}">Suivant</a>
// console
visiter("GET /catalogue", "GET /catalogue?q=r&page=1", "GET /catalogue?page=3", "GET /catalogue?q=zzz", "GET /catalogue?page=-1", "GET /catalogue?page=abc"); dits();
===
// K6 sans defaultValue
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
Page<Paire> findByEnvieContainingIgnoreCase(String q, Pageable p);
}
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(@RequestParam String q, @RequestParam(defaultValue = "0") int page, Model model) {
Page<Paire> resultat = paires.findByEnvieContainingIgnoreCase(q, PageRequest.of(page, 3)); model.addAttribute("page", resultat); model.addAttribute("q", q); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<form method="get" th:action="@{/catalogue}"><input name="q" th:value="${q}" placeholder="Rechercher…"></form>
<p th:each="paire : ${page.content}" th:text="${paire.envie}"></p>
<a th:if="${page.hasPrevious()}" th:href="@{/catalogue(q=${q}, page=${page.number-1})}">Précédent</a>
<span th:text="${page.number+1} + ' / ' + ${page.totalPages}"></span>
<a th:if="${page.hasNext()}" th:href="@{/catalogue(q=${q}, page=${page.number+1})}">Suivant</a>
// console
visiter("GET /catalogue", "GET /catalogue?q=r");
===
// K6b sans RequestParam
// pom : web, data-jpa, thymeleaf, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
Page<Paire> findByEnvieContainingIgnoreCase(String q, Pageable p);
}
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// CatalogueWebController.java
@Controller public class CatalogueWebController { private final PaireRepository paires; private final PaireService service;
public CatalogueWebController(PaireRepository paires, PaireService service) { this.paires = paires; this.service = service; }
@GetMapping("/catalogue") public String catalogue(@RequestParam(defaultValue = "") String q, int page, Model model) {
Page<Paire> resultat = paires.findByEnvieContainingIgnoreCase(q, PageRequest.of(page, 3)); model.addAttribute("page", resultat); model.addAttribute("q", q); return "catalogue"; }
@PostMapping("/louer") public String louer(@RequestParam Long idPaire) { System.out.println("louée : " + idPaire); return "redirect:/catalogue"; } }
<!-- catalogue.html -->
<form method="get" th:action="@{/catalogue}"><input name="q" th:value="${q}" placeholder="Rechercher…"></form>
<p th:each="paire : ${page.content}" th:text="${paire.envie}"></p>
<a th:if="${page.hasPrevious()}" th:href="@{/catalogue(q=${q}, page=${page.number-1})}">Précédent</a>
<span th:text="${page.number+1} + ' / ' + ${page.totalPages}"></span>
<a th:if="${page.hasNext()}" th:href="@{/catalogue(q=${q}, page=${page.number+1})}">Suivant</a>
// console
visiter("GET /catalogue");
===
// L0 Authentication
// pom : web, data-jpa, security, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
// EspaceController.java
@RestController public class EspaceController { @GetMapping("/client") public String moi(Authentication auth) { return auth.getName() + " " + auth.getAuthorities(); } @GetMapping("/admin") public String admin() { return "admin"; } }
// console
comme("tison", "immense"); visiter("GET /client");
===
// M1 essais unitaires
// pom : web, data-jpa, test
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
/*NOIR*/
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// LocationServiceTest.java
@ExtendWith(MockitoExtension.class) class LocationServiceTest {
@Mock PaireRepository paires; @Mock LocationRepository locations; @InjectMocks LocationService service;
@Test void louer_decremente_le_stock() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(Optional.of(p)); service.louer(10L, 1L); assertEquals(1, p.getStockLocation()); }
@Test void louer_sans_stock_leve_exception() { Paire p = new Paire(); p.setStockLocation(0); when(paires.findById(1L)).thenReturn(Optional.of(p)); assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
@Test void faux() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(Optional.of(p)); service.louer(10L, 1L); assertEquals(2, p.getStockLocation()); }
@Test void sans_doublure() { service.louer(10L, 1L); }
@Test void doublure_pour_rien() { when(paires.findById(1L)).thenReturn(Optional.empty()); }
@Test void mauvaise_exception() { assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
}
// console
essayer(LocationServiceTest.class); couleur(LocationServiceTest.class);
===
// M1b sans ExtendWith
// pom : web, data-jpa, test
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
/*NOIR*/
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// LocationServiceTest.java
class LocationServiceTest {
@Mock PaireRepository paires; @Mock LocationRepository locations; @InjectMocks LocationService service;
@Test void louer_decremente_le_stock() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(Optional.of(p)); service.louer(10L, 1L); assertEquals(1, p.getStockLocation()); }
@Test void louer_sans_stock_leve_exception() { Paire p = new Paire(); p.setStockLocation(0); when(paires.findById(1L)).thenReturn(Optional.of(p)); assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
@Test void faux() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(Optional.of(p)); service.louer(10L, 1L); assertEquals(2, p.getStockLocation()); }
@Test void sans_doublure() { service.louer(10L, 1L); }
@Test void doublure_pour_rien() { when(paires.findById(1L)).thenReturn(Optional.empty()); }
@Test void mauvaise_exception() { assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
}
// console
essayer(LocationServiceTest.class);
===
// M1c sans InjectMocks
// pom : web, data-jpa, test
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
/*NOIR*/
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// LocationServiceTest.java
@ExtendWith(MockitoExtension.class) class LocationServiceTest {
@Mock PaireRepository paires; @Mock LocationRepository locations; LocationService service;
@Test void louer_decremente_le_stock() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(Optional.of(p)); service.louer(10L, 1L); assertEquals(1, p.getStockLocation()); }
@Test void louer_sans_stock_leve_exception() { Paire p = new Paire(); p.setStockLocation(0); when(paires.findById(1L)).thenReturn(Optional.of(p)); assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
@Test void faux() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(Optional.of(p)); service.louer(10L, 1L); assertEquals(2, p.getStockLocation()); }
@Test void sans_doublure() { service.louer(10L, 1L); }
@Test void doublure_pour_rien() { when(paires.findById(1L)).thenReturn(Optional.empty()); }
@Test void mauvaise_exception() { assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
}
// console
essayer(LocationServiceTest.class);
===
// M1d thenReturn sans Optional
// pom : web, data-jpa, test
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// Location.java
@Entity @Table(name = "location") public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idLocation; private Long idClient; private Long idPaire; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Long idClient, Long idPaire, LocalDate date, int jours) { this.idClient = idClient; this.idPaire = idPaire; dateLocation = date; this.jours = jours; }
public Long getIdClient() { return idClient; } public Long getIdPaire() { return idPaire; } public LocalDate getDateLocation() { return dateLocation; } public int getJours() { return jours; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByIdClient(Long id); List<Location> findByDateLocation(LocalDate date); }
// Achat.java
@Entity @Table(name = "achat") public class Achat { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idAchat; private Long idClient; private Long idPaire; private LocalDate dateAchat; private BigDecimal montant;
public Achat() { } public Achat(Long idClient, Long idPaire, LocalDate date, BigDecimal montant) { this.idClient = idClient; this.idPaire = idPaire; dateAchat = date; this.montant = montant; } public BigDecimal getMontant() { return montant; } }
// AchatRepository.java
public interface AchatRepository extends JpaRepository<Achat, Long> { }
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String message) { super(message); } }
// LocationService.java
@Service public class LocationService { private final PaireRepository paires; private final LocationRepository locations;
public LocationService(PaireRepository paires, LocationRepository locations) { this.paires = paires; this.locations = locations; }
@Transactional public void louer(Long idClient, Long idPaire) {
Paire p = paires.findById(idPaire).orElseThrow();
if (p.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location");
locations.save(new Location(idClient, idPaire, LocalDate.now(), 7));
/*NOIR*/
p.setStockLocation(p.getStockLocation() - 1);
paires.save(p);
} }
// LocationServiceTest.java
@ExtendWith(MockitoExtension.class) class LocationServiceTest {
@Mock PaireRepository paires; @Mock LocationRepository locations; @InjectMocks LocationService service;
@Test void louer_decremente_le_stock() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(p); service.louer(10L, 1L); assertEquals(1, p.getStockLocation()); }
@Test void louer_sans_stock_leve_exception() { Paire p = new Paire(); p.setStockLocation(0); when(paires.findById(1L)).thenReturn(p); assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
@Test void faux() { Paire p = new Paire(); p.setStockLocation(2); when(paires.findById(1L)).thenReturn(p); service.louer(10L, 1L); assertEquals(2, p.getStockLocation()); }
@Test void sans_doublure() { service.louer(10L, 1L); }
@Test void doublure_pour_rien() { when(paires.findById(1L)).thenReturn(Optional.empty()); }
@Test void mauvaise_exception() { assertThrows(StockInsuffisantException.class, () -> service.louer(10L, 1L)); }
}
// console
essayer(LocationServiceTest.class);
===
// N1 intégration, base H2
// pom : web, data-jpa, flyway, mysql(volontiers), security, security-test, test, h2
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
# application-test.properties
spring.datasource.url=jdbc:h2:mem:test
spring.datasource.username=sa
spring.datasource.password=
// PaireApiIT.java
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test") class PaireApiIT {
@Autowired MockMvc mvc; @Autowired javax.sql.DataSource base;
@Test void liste() throws Exception { mvc.perform(get("/api/paires")).andExpect(status().isOk()).andExpect(jsonPath("$[0].envie").exists()); }
@Test void premiere() throws Exception { mvc.perform(get("/api/paires")).andExpect(jsonPath("$[0].envie").value("Sortir jouer")); }
@Test void sans_nom() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isUnauthorized()); }
@Test @WithMockUser(roles = "CLIENT") void client() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isForbidden()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isOk()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur_ne_retire_pas() throws Exception { mvc.perform(delete("/api/paires/3")).andExpect(status().isForbidden()); }
@Test void quelle_base() throws Exception { try (var c = base.getConnection()) { assertEquals("jdbc:h2:mem:test", c.getMetaData().getURL()); } }
}
// console
essayer(PaireApiIT.class);
===
// N1b sans ActiveProfiles
// pom : web, data-jpa, flyway, mysql(volontiers), security, security-test, test, h2
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
# application-test.properties
spring.datasource.url=jdbc:h2:mem:test
spring.datasource.username=sa
spring.datasource.password=
// PaireApiIT.java
@SpringBootTest @AutoConfigureMockMvc class PaireApiIT {
@Autowired MockMvc mvc; @Autowired javax.sql.DataSource base;
@Test void liste() throws Exception { mvc.perform(get("/api/paires")).andExpect(status().isOk()).andExpect(jsonPath("$[0].envie").exists()); }
@Test void premiere() throws Exception { mvc.perform(get("/api/paires")).andExpect(jsonPath("$[0].envie").value("Sortir jouer")); }
@Test void sans_nom() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isUnauthorized()); }
@Test @WithMockUser(roles = "CLIENT") void client() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isForbidden()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isOk()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur_ne_retire_pas() throws Exception { mvc.perform(delete("/api/paires/3")).andExpect(status().isForbidden()); }
@Test void quelle_base() throws Exception { try (var c = base.getConnection()) { assertEquals("jdbc:h2:mem:test", c.getMetaData().getURL()); } }
}
// console
essayer(PaireApiIT.class);
===
// N1c sans AutoConfigureMockMvc
// pom : web, data-jpa, flyway, mysql(volontiers), security, security-test, test, h2
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
# application-test.properties
spring.datasource.url=jdbc:h2:mem:test
spring.datasource.username=sa
spring.datasource.password=
// PaireApiIT.java
@SpringBootTest @ActiveProfiles("test") class PaireApiIT {
@Autowired MockMvc mvc; @Autowired javax.sql.DataSource base;
@Test void liste() throws Exception { mvc.perform(get("/api/paires")).andExpect(status().isOk()).andExpect(jsonPath("$[0].envie").exists()); }
@Test void premiere() throws Exception { mvc.perform(get("/api/paires")).andExpect(jsonPath("$[0].envie").value("Sortir jouer")); }
@Test void sans_nom() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isUnauthorized()); }
@Test @WithMockUser(roles = "CLIENT") void client() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isForbidden()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isOk()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur_ne_retire_pas() throws Exception { mvc.perform(delete("/api/paires/3")).andExpect(status().isForbidden()); }
@Test void quelle_base() throws Exception { try (var c = base.getConnection()) { assertEquals("jdbc:h2:mem:test", c.getMetaData().getURL()); } }
}
// console
essayer(PaireApiIT.class);
===
// N1d avec csrf
// pom : web, data-jpa, flyway, mysql(volontiers), security, security-test, test, h2
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http/*CSRF*/.authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
# application-test.properties
spring.datasource.url=jdbc:h2:mem:test
spring.datasource.username=sa
spring.datasource.password=
// PaireApiIT.java
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test") class PaireApiIT {
@Autowired MockMvc mvc; @Autowired javax.sql.DataSource base;
@Test void liste() throws Exception { mvc.perform(get("/api/paires")).andExpect(status().isOk()).andExpect(jsonPath("$[0].envie").exists()); }
@Test void premiere() throws Exception { mvc.perform(get("/api/paires")).andExpect(jsonPath("$[0].envie").value("Sortir jouer")); }
@Test void sans_nom() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isUnauthorized()); }
@Test @WithMockUser(roles = "CLIENT") void client() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isForbidden()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isOk()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur_ne_retire_pas() throws Exception { mvc.perform(delete("/api/paires/3")).andExpect(status().isForbidden()); }
@Test void quelle_base() throws Exception { try (var c = base.getConnection()) { assertEquals("jdbc:h2:mem:test", c.getMetaData().getURL()); } }
}
// console
essayer(PaireApiIT.class);
===
// N2 Sql
// pom : web, data-jpa, flyway, mysql(volontiers), security, security-test, test, h2
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// V3__utilisateurs.sql
CREATE TABLE utilisateur (id_utilisateur BIGINT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe VARCHAR(100) NOT NULL, role VARCHAR(20) NOT NULL);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// PaireService.java
@Service public class PaireService {
private final PaireRepository paires;
public PaireService(PaireRepository paires) { this.paires = paires; }
public Paire parId(Long id) { return paires.findById(id).orElseThrow(() -> new NoSuchElementException("Paire introuvable")); }
public List<Paire> toutes() { return paires.findAll(); }

}
// PaireDTO.java
public record PaireDTO(Long id, String envie, BigDecimal prixLocation, boolean disponible) { static PaireDTO from(Paire p) { return new PaireDTO(p.getIdPaire(), p.getEnvie(), p.getPrixLocation(), p.getStockLocation() > 0); } }
// Role.java
public enum Role { CLIENT, VENDEUR, ADMINISTRATEUR }
// Utilisateur.java
@Entity @Table(name = "utilisateur") public class Utilisateur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idUtilisateur;
@Column(unique = true, nullable = false) private String email; private String motDePasse;
@Enumerated(EnumType.STRING) private Role role;
public Utilisateur() { } public Utilisateur(String email, String mot, Role role) { this.email = email; motDePasse = mot; this.role = role; }
public Long getIdUtilisateur() { return idUtilisateur; } public String getEmail() { return email; } public String getMotDePasse() { return motDePasse; } public Role getRole() { return role; } public void setRole(Role r) { role = r; } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); boolean existsByEmail(String email); }
// Gens.java
@Component public class Gens implements CommandLineRunner { private final UtilisateurRepository u; private final PasswordEncoder e; public Gens(UtilisateurRepository u, PasswordEncoder e) { this.u = u; this.e = e; }
public void run(String... a) { u.save(new Utilisateur("escarpine", e.encode("valse"), Role.CLIENT)); u.save(new Utilisateur("tison", e.encode("immense"), Role.VENDEUR)); u.save(new Utilisateur("volontiers", e.encode("fil"), Role.ADMINISTRATEUR)); } }
// PaireController.java
@RestController @RequestMapping("/api/paires") public class PaireController {
private final PaireService service;
public PaireController(PaireService service) { this.service = service; }
@GetMapping public List<PaireDTO> toutes() { return service.toutes().stream().map(PaireDTO::from).toList(); }
@PreAuthorize("hasAnyRole('VENDEUR','ADMINISTRATEUR')") @PostMapping public String creer(@RequestBody String x) { return "créée"; }
@PreAuthorize("hasRole('ADMINISTRATEUR')") @DeleteMapping("/{id}") public String retirer(@PathVariable Long id) { return "retirée"; }
}
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig {
@Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(); }
@Bean UserDetailsService utilisateurs(UtilisateurRepository repo) { return email -> { Utilisateur u = repo.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException(email));
return User.withUsername(u.getEmail()).password(u.getMotDePasse()).roles(u.getRole().name()).build(); }; }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a
.requestMatchers(HttpMethod.GET, "/api/paires/**").permitAll()
.anyRequest().authenticated())
.httpBasic(Customizer.withDefaults());
return http.build(); } }
# application-test.properties
spring.datasource.url=jdbc:h2:mem:test
spring.datasource.username=sa
spring.datasource.password=
// PaireApiIT.java
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test") class PaireApiIT {
@Autowired MockMvc mvc; @Autowired javax.sql.DataSource base;
@Test void liste() throws Exception { mvc.perform(get("/api/paires")).andExpect(status().isOk()).andExpect(jsonPath("$[0].envie").exists()); }
@Test @Sql("/data-test.sql") void premiere() throws Exception { mvc.perform(get("/api/paires")).andExpect(jsonPath("$[0].envie").value("Sauter dans une flaque")); }
@Test void sans_nom() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isUnauthorized()); }
@Test @WithMockUser(roles = "CLIENT") void client() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isForbidden()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur() throws Exception { mvc.perform(post("/api/paires").contentType(MediaType.APPLICATION_JSON).content("{}")).andExpect(status().isOk()); }
@Test @WithMockUser(roles = "VENDEUR") void vendeur_ne_retire_pas() throws Exception { mvc.perform(delete("/api/paires/3")).andExpect(status().isForbidden()); }
@Test void quelle_base() throws Exception { try (var c = base.getConnection()) { assertEquals("jdbc:h2:mem:test", c.getMetaData().getURL()); } }
}
// data-test.sql
UPDATE paire SET envie = 'Sauter dans une flaque' WHERE id_paire = 1;
// console
essayer(PaireApiIT.class);
===
// O1 journal
// pom : web
# application.properties
logging.level.root=info
logging.pattern.console=%level %msg%n%ex{0}
// Veilleur.java
@Component public class Veilleur { private static final Logger log = LoggerFactory.getLogger(Veilleur.class);
public void veille() { log.info("Location enregistrée paire={} client={}", 3, 10); log.warn("Stock épuisé pour la paire {}", 2); log.error("Échec du paiement", new IllegalStateException("noir")); log.debug("détail {}", 1); } }
// console
bean(Veilleur.class).veille();
===
// O1b journal, niveau warn
// pom : web
# application.properties
logging.level.bureau=warn
logging.pattern.console=%level %msg%n%ex{0}
// Veilleur.java
@Component public class Veilleur { private static final Logger log = LoggerFactory.getLogger(Veilleur.class);
public void veille() { log.info("Location enregistrée paire={} client={}", 3, 10); log.warn("Stock épuisé pour la paire {}", 2); log.error("Échec du paiement", new IllegalStateException("noir")); log.debug("détail {}", 1); } }
// console
bean(Veilleur.class).veille();
===
// O2 N+1, lazy
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationGreaterThan(int n);
}
// console
bean(org.springframework.transaction.support.TransactionTemplate.class).executeWithoutResult(x -> { for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); }); dits();
===
// O2b N+1, eager
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationGreaterThan(int n);
}
// console
bean(org.springframework.transaction.support.TransactionTemplate.class).executeWithoutResult(x -> { for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); }); dits();
===
// O2c EntityGraph, lazy
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
@EntityGraph(attributePaths = "categorie") List<Paire> findByStockLocationGreaterThan(int n);
}
// console
bean(org.springframework.transaction.support.TransactionTemplate.class).executeWithoutResult(x -> { for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); }); dits();
===
// O2d EntityGraph, eager
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
@EntityGraph(attributePaths = "categorie") List<Paire> findByStockLocationGreaterThan(int n);
}
// console
bean(org.springframework.transaction.support.TransactionTemplate.class).executeWithoutResult(x -> { for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); }); dits();
===
// O2e JOIN FETCH, lazy
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
@Query("SELECT p FROM Paire p JOIN FETCH p.categorie WHERE p.stockLocation > :n") List<Paire> findByStockLocationGreaterThan(int n);
}
// console
bean(org.springframework.transaction.support.TransactionTemplate.class).executeWithoutResult(x -> { for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); }); dits();
===
// O2f lazy, hors transaction
// pom : web, data-jpa, flyway, mysql(volontiers)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> {
List<Paire> findByStockLocationGreaterThan(int n);
}
// console
for (Paire p : bean(PaireRepository.class).findByStockLocationGreaterThan(0)) p.getCategorie().getLibelle(); dits();
===
// P1 secret absent
// pom : web
# application.properties
app.jwt.secret=${JWT_SECRET}
// Coffre.java
@Component public class Coffre { @Value("${app.jwt.secret}") String secret; public String dire() { return secret.length() + " signes"; } }
// console
System.out.println(bean(Coffre.class).dire());
===
// P1b secret exporté
// pom : web
// terminal
export JWT_SECRET=uneCleLongueEtAleatoire
java -jar target/volontiers-0.0.1.jar
# application.properties
app.jwt.secret=${JWT_SECRET}
// Coffre.java
@Component public class Coffre { @Value("${app.jwt.secret}") String secret; public String dire() { return secret.length() + " signes"; } }
// console
System.out.println(bean(Coffre.class).dire());
===
// P2 profil prod
// pom : web, data-jpa, flyway, mysql(volontiers)
// terminal
export SPRING_PROFILES_ACTIVE=prod
java -jar target/volontiers-0.0.1.jar
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
# application-prod.properties
spring.jpa.show-sql=false
spring.jpa.hibernate.ddl-auto=validate
spring.datasource.url=jdbc:mysql://db-prod:3306/volontiers
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
System.out.println(Arrays.toString(contexte.getEnvironment().getActiveProfiles()) + " " + contexte.getEnvironment().getProperty("spring.jpa.show-sql")); System.out.println(bean(PaireRepository.class).count());
===
// P2b sans profil
// pom : web, data-jpa, flyway, mysql(volontiers)
// terminal
java -jar target/volontiers-0.0.1.jar
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
# application-prod.properties
spring.jpa.show-sql=false
spring.jpa.hibernate.ddl-auto=validate
spring.datasource.url=jdbc:mysql://db-prod:3306/volontiers
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
System.out.println(Arrays.toString(contexte.getEnvironment().getActiveProfiles()) + " " + contexte.getEnvironment().getProperty("spring.jpa.show-sql")); System.out.println(bean(PaireRepository.class).count());
===
// P2c mauvaise variable
// pom : web, data-jpa, flyway, mysql(volontiers)
// terminal
export SPRING_PROFILE=prod
java -jar target/volontiers-0.0.1.jar
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/volontiers
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
# application-prod.properties
spring.jpa.show-sql=false
spring.jpa.hibernate.ddl-auto=validate
spring.datasource.url=jdbc:mysql://db-prod:3306/volontiers
// V1__etageres.sql
CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);
CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);
CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,
  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));
// V2__paires.sql
INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');
INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');
INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES
('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),
('Rire', 40, 1, 0, 3210, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),
('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);
// Categorie.java
@Entity @Table(name = "categorie") public class Categorie {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;
public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }
// Fournisseur.java
@Entity @Table(name = "fournisseur") public class Fournisseur {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;
public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }
// Paire.java
@Entity @Table(name = "paire") public class Paire {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;
private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;
@ManyToOne @JoinColumn(name = "id_categorie") private Categorie categorie;
@ManyToOne @JoinColumn(name = "id_fournisseur") private Fournisseur fournisseur;
public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }
public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }
public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }
public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }
}
// PaireRepository.java
public interface PaireRepository extends JpaRepository<Paire, Long> { }
// console
System.out.println(Arrays.toString(contexte.getEnvironment().getActiveProfiles()) + " " + contexte.getEnvironment().getProperty("spring.jpa.show-sql")); System.out.println(bean(PaireRepository.class).count());
