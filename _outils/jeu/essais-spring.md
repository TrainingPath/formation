// 0 démarrage
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// console
tables(); System.out.println(bean(DragonRepository.class).count());
===
// 2 santé
// pom : web, actuator, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// console
visiter("GET /actuator/health", "GET /health", "GET /actuator", "GET /actuator/sante");
===
// 2b santé en yml
// pom : web, actuator
# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health
// console
visiter("GET /actuator/health", "GET /actuator/metrics");
===
// 19 santé derrière la connexion, chaîne de la leçon 9
// pom : web, security, actuator
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception {
http.authorizeHttpRequests(a -> a.requestMatchers("/", "/catalogue", "/api/dragons").permitAll().anyRequest().authenticated()).formLogin(Customizer.withDefaults()).logout(Customizer.withDefaults());
return http.build(); } }
// console
visiter("GET /actuator/health"); System.out.println(new ProcessBuilder("curl", "-fs", "http://localhost:" + contexte.getEnvironment().getProperty("local.server.port") + "/actuator/health").start().waitFor());
===
// 7 CI sans identifiant
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${SPRING_DATASOURCE_USERNAME}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD}
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
// console
System.out.println("debout");
===
// 15 sans graphe, cinq dragons
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
Page<Dragon> findByNomContainingIgnoreCase(String q, Pageable p);
}
// console
var f = bean(EntityManagerFactory.class).unwrap(org.hibernate.SessionFactory.class).getStatistics(); f.setStatisticsEnabled(true); f.clear();bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(Dragon::getSpecialite); System.out.println("getter seul : " + f.getPrepareStatementCount());
f.clear(); var tx = new org.springframework.transaction.support.TransactionTemplate(bean(org.springframework.transaction.PlatformTransactionManager.class)); tx.executeWithoutResult(x -> bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(d -> d.getSpecialite().getNom())); System.out.println("nom lu : " + f.getPrepareStatementCount());
===
// 15 sans graphe, dix-sept dragons
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__dix.sql
INSERT INTO dragon (nom, prix_achat, prix_location, specialite_id) VALUES ('d0', 1, 1, 1), ('d1', 1, 1, 2), ('d2', 1, 1, 3), ('d3', 1, 1, 4), ('d4', 1, 1, 5), ('d5', 1, 1, 1), ('d6', 1, 1, 2), ('d7', 1, 1, 3), ('d8', 1, 1, 4), ('d9', 1, 1, 5), ('d10', 1, 1, 1), ('d11', 1, 1, 2);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
Page<Dragon> findByNomContainingIgnoreCase(String q, Pageable p);
}
// console
var f = bean(EntityManagerFactory.class).unwrap(org.hibernate.SessionFactory.class).getStatistics(); f.setStatisticsEnabled(true); f.clear();bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(Dragon::getSpecialite); System.out.println("getter seul : " + f.getPrepareStatementCount());
f.clear(); var tx = new org.springframework.transaction.support.TransactionTemplate(bean(org.springframework.transaction.PlatformTransactionManager.class)); tx.executeWithoutResult(x -> bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(d -> d.getSpecialite().getNom())); System.out.println("nom lu : " + f.getPrepareStatementCount());
===
// 15 avec graphe, cinq dragons
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@EntityGraph(attributePaths = "specialite") Page<Dragon> findByNomContainingIgnoreCase(String q, Pageable p);
}
// console
var f = bean(EntityManagerFactory.class).unwrap(org.hibernate.SessionFactory.class).getStatistics(); f.setStatisticsEnabled(true); f.clear();bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(Dragon::getSpecialite); System.out.println("getter seul : " + f.getPrepareStatementCount());
f.clear(); var tx = new org.springframework.transaction.support.TransactionTemplate(bean(org.springframework.transaction.PlatformTransactionManager.class)); tx.executeWithoutResult(x -> bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(d -> d.getSpecialite().getNom())); System.out.println("nom lu : " + f.getPrepareStatementCount());
===
// 15 avec graphe, dix-sept dragons
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__dix.sql
INSERT INTO dragon (nom, prix_achat, prix_location, specialite_id) VALUES ('d0', 1, 1, 1), ('d1', 1, 1, 2), ('d2', 1, 1, 3), ('d3', 1, 1, 4), ('d4', 1, 1, 5), ('d5', 1, 1, 1), ('d6', 1, 1, 2), ('d7', 1, 1, 3), ('d8', 1, 1, 4), ('d9', 1, 1, 5), ('d10', 1, 1, 1), ('d11', 1, 1, 2);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@EntityGraph(attributePaths = "specialite") Page<Dragon> findByNomContainingIgnoreCase(String q, Pageable p);
}
// console
var f = bean(EntityManagerFactory.class).unwrap(org.hibernate.SessionFactory.class).getStatistics(); f.setStatisticsEnabled(true); f.clear();bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(Dragon::getSpecialite); System.out.println("getter seul : " + f.getPrepareStatementCount());
f.clear(); var tx = new org.springframework.transaction.support.TransactionTemplate(bean(org.springframework.transaction.PlatformTransactionManager.class)); tx.executeWithoutResult(x -> bean(DragonRepository.class).findByNomContainingIgnoreCase("", PageRequest.of(0, 10)).getContent().forEach(d -> d.getSpecialite().getNom())); System.out.println("nom lu : " + f.getPrepareStatementCount());
===
// 7 select d from Dragon d join fetch d.specialite order by d.nom
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=true
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Query("select d from Dragon d join fetch d.specialite order by d.nom")
List<Dragon> tous();
}
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + " : " + d.getSpecialite().getNom()).toList(); } }
// console
visiter("GET /api/dragons"); combien();
===
// 7 select d from Dragon d join d.specialite order by d.nom
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=true
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Query("select d from Dragon d join d.specialite order by d.nom")
List<Dragon> tous();
}
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + " : " + d.getSpecialite().getNom()).toList(); } }
// console
visiter("GET /api/dragons"); combien();
===
// 7 select d from Dragon d left join fetch d.specialite order by d.nom
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=true
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Query("select d from Dragon d left join fetch d.specialite order by d.nom")
List<Dragon> tous();
}
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + " : " + d.getSpecialite().getNom()).toList(); } }
// console
visiter("GET /api/dragons"); combien();
===
// 7 select d from Dragon d join fetch specialite order by d.nom
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=true
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Query("select d from Dragon d join fetch specialite order by d.nom")
List<Dragon> tous();
}
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + " : " + d.getSpecialite().getNom()).toList(); } }
// console
visiter("GET /api/dragons"); combien();
===
// 7 select d from Dragon d fetch d.specialite order by d.nom
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=true
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Query("select d from Dragon d fetch d.specialite order by d.nom")
List<Dragon> tous();
}
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + " : " + d.getSpecialite().getNom()).toList(); } }
// console
visiter("GET /api/dragons"); combien();
===
// 7 select d from Dragon d order by d.nom
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=true
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Query("select d from Dragon d order by d.nom")
List<Dragon> tous();
}
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<String> lister() { return repo.tous().stream().map(d -> d.getNom() + " : " + d.getSpecialite().getNom()).toList(); } }
// console
visiter("GET /api/dragons"); combien();
===
// 7 DTO
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// DragonDto.java
public record DragonDto(String nom, BigDecimal taille) { }
// Guichet.java
@RestController class Guichet { final DragonRepository repo; Guichet(DragonRepository repo) { this.repo = repo; } @GetMapping("/api/dragons") List<DragonDto> lister() { return repo.findAll().stream()
.map(d -> new DragonDto(d.getNom(), d.getTaille()))
.toList(); } }
// console
visiter("GET /api/dragons");
===
// 10 comme dans la leçon : Utilisateur simple entité
// pom : web, security, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Portier.java
@Configuration @EnableMethodSecurity public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }
@Bean UserDetailsService gens(UtilisateurRepository repo) { return email -> User.withUsername(email).password(repo.findByEmail(email).orElseThrow().getMotDePasseHache()).roles("CLIENT").build(); }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e, LocationRepository l, DragonRepository d) { return x -> { var a = u.save(new Utilisateur("a@relais.vb", e.encode("a"), "ROLE_CLIENT")); var b = u.save(new Utilisateur("b@relais.vb", e.encode("b"), "ROLE_CLIENT")); l.save(new Location(a, d.findById(1L).orElseThrow(), LocalDate.now(), 1)); l.save(new Location(b, d.findById(2L).orElseThrow(), LocalDate.now(), 1)); }; } }
// MesLocations.java
@RestController class MesLocations { final LocationRepository repo; MesLocations(LocationRepository repo) { this.repo = repo; }
@GetMapping("/mes-locations") String mes(@AuthenticationPrincipal Utilisateur u) { return (u == null ? "u est null, " : "") + repo.findByClient(u).size() + " location(s)"; }
@GetMapping("/locations/{id}") String une(@PathVariable Long id, @AuthenticationPrincipal Utilisateur u) { return repo.findByIdAndClient(id, u).orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(HttpStatus.NOT_FOUND)).getDragon().getNom(); } }
// console
comme("a@relais.vb", "a"); visiter("GET /mes-locations", "GET /locations/1", "GET /locations/2");
===
// 10b Utilisateur est un UserDetails
// pom : web, security, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// Utilisateur.java
@Entity public class Utilisateur implements UserDetails { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; } public String getUsername() { return email; } public String getPassword() { return motDePasseHache; } public Collection<? extends org.springframework.security.core.GrantedAuthority> getAuthorities() { return roles.stream().map(org.springframework.security.core.authority.SimpleGrantedAuthority::new).toList(); } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Portier.java
@Configuration @EnableMethodSecurity public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }
@Bean UserDetailsService gens(UtilisateurRepository repo) { return email -> repo.findByEmail(email).orElseThrow(); }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e, LocationRepository l, DragonRepository d) { return x -> { var a = u.save(new Utilisateur("a@relais.vb", e.encode("a"), "ROLE_CLIENT")); var b = u.save(new Utilisateur("b@relais.vb", e.encode("b"), "ROLE_CLIENT")); l.save(new Location(a, d.findById(1L).orElseThrow(), LocalDate.now(), 1)); l.save(new Location(b, d.findById(2L).orElseThrow(), LocalDate.now(), 1)); }; } }
// MesLocations.java
@RestController class MesLocations { final LocationRepository repo; MesLocations(LocationRepository repo) { this.repo = repo; }
@GetMapping("/mes-locations") String mes(@AuthenticationPrincipal Utilisateur u) { return (u == null ? "u est null, " : "") + repo.findByClient(u).size() + " location(s)"; }
@GetMapping("/locations/{id}") String une(@PathVariable Long id, @AuthenticationPrincipal Utilisateur u) { return repo.findByIdAndClient(id, u).orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(HttpStatus.NOT_FOUND)).getDragon().getNom(); } }
// console
comme("a@relais.vb", "a"); visiter("GET /mes-locations", "GET /locations/1", "GET /locations/2");
===
// 10c WithMockUser, simple entité
// pom : web, security, data-jpa, flyway, mysql(relais), test, security-test
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Portier.java
@Configuration @EnableMethodSecurity public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }
@Bean UserDetailsService gens(UtilisateurRepository repo) { return email -> User.withUsername(email).password(repo.findByEmail(email).orElseThrow().getMotDePasseHache()).roles("CLIENT").build(); }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e, LocationRepository l, DragonRepository d) { return x -> { var a = u.save(new Utilisateur("a@relais.vb", e.encode("a"), "ROLE_CLIENT")); var b = u.save(new Utilisateur("b@relais.vb", e.encode("b"), "ROLE_CLIENT")); l.save(new Location(a, d.findById(1L).orElseThrow(), LocalDate.now(), 1)); l.save(new Location(b, d.findById(2L).orElseThrow(), LocalDate.now(), 1)); }; } }
// MesLocations.java
@RestController class MesLocations { final LocationRepository repo; MesLocations(LocationRepository repo) { this.repo = repo; }
@GetMapping("/mes-locations") String mes(@AuthenticationPrincipal Utilisateur u) { return (u == null ? "u est null, " : "") + repo.findByClient(u).size() + " location(s)"; }
@GetMapping("/locations/{id}") String une(@PathVariable Long id, @AuthenticationPrincipal Utilisateur u) { return repo.findByIdAndClient(id, u).orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(HttpStatus.NOT_FOUND)).getDragon().getNom(); } }
// AccesTest.java
@SpringBootTest @AutoConfigureMockMvc class AccesTest { @Autowired MockMvc mockMvc; @Autowired UtilisateurRepository gens;
@Test @WithMockUser(username = "a@relais.vb") void aNeVoitPasB() throws Exception { mockMvc.perform(get("/locations/2")).andExpect(status().isNotFound()); }
@Test @WithMockUser(username = "a@relais.vb") void aVoitLaSienne() throws Exception { mockMvc.perform(get("/locations/1")).andExpect(status().isOk()); }
}
// console
essayer(AccesTest.class);
===
// 10c WithMockUser, UserDetails
// pom : web, security, data-jpa, flyway, mysql(relais), test, security-test
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> { }
// Utilisateur.java
@Entity public class Utilisateur implements UserDetails { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; } public String getUsername() { return email; } public String getPassword() { return motDePasseHache; } public Collection<? extends org.springframework.security.core.GrantedAuthority> getAuthorities() { return roles.stream().map(org.springframework.security.core.authority.SimpleGrantedAuthority::new).toList(); } }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Portier.java
@Configuration @EnableMethodSecurity public class Portier { @Bean PasswordEncoder encoder() { return new BCryptPasswordEncoder(4); }
@Bean UserDetailsService gens(UtilisateurRepository repo) { return email -> repo.findByEmail(email).orElseThrow(); }
@Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean CommandLineRunner inscrire(UtilisateurRepository u, PasswordEncoder e, LocationRepository l, DragonRepository d) { return x -> { var a = u.save(new Utilisateur("a@relais.vb", e.encode("a"), "ROLE_CLIENT")); var b = u.save(new Utilisateur("b@relais.vb", e.encode("b"), "ROLE_CLIENT")); l.save(new Location(a, d.findById(1L).orElseThrow(), LocalDate.now(), 1)); l.save(new Location(b, d.findById(2L).orElseThrow(), LocalDate.now(), 1)); }; } }
// MesLocations.java
@RestController class MesLocations { final LocationRepository repo; MesLocations(LocationRepository repo) { this.repo = repo; }
@GetMapping("/mes-locations") String mes(@AuthenticationPrincipal Utilisateur u) { return (u == null ? "u est null, " : "") + repo.findByClient(u).size() + " location(s)"; }
@GetMapping("/locations/{id}") String une(@PathVariable Long id, @AuthenticationPrincipal Utilisateur u) { return repo.findByIdAndClient(id, u).orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(HttpStatus.NOT_FOUND)).getDragon().getNom(); } }
// AccesTest.java
@SpringBootTest @AutoConfigureMockMvc class AccesTest { @Autowired MockMvc mockMvc; @Autowired UtilisateurRepository gens;
@Test @WithMockUser(username = "a@relais.vb") void aNeVoitPasB() throws Exception { mockMvc.perform(get("/locations/2")).andExpect(status().isNotFound()); }
@Test @WithMockUser(username = "a@relais.vb") void aVoitLaSienne() throws Exception { mockMvc.perform(get("/locations/1")).andExpect(status().isOk()); }
@Test void avecUser() throws Exception { mockMvc.perform(get("/locations/1").with(user(gens.findByEmail("a@relais.vb").orElseThrow()))).andExpect(status().isOk()); }
}
// console
essayer(AccesTest.class);
===
// 11 course, sans verrou
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {

@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 course, @Lock(LockModeType.PESSIMISTIC_WRITE)
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 course, @Lock(LockModeType.PESSIMISTIC_READ)
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Lock(LockModeType.PESSIMISTIC_READ)
@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 course, @Lock(LockModeType.READ)
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Lock(LockModeType.READ)
@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 course, @Lock(LockModeType.WRITE)
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Lock(LockModeType.WRITE)
@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 course, @Lock(LockModeType.OPTIMISTIC)
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Lock(LockModeType.OPTIMISTIC)
@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 course, @Transactional
// pom : web, data-jpa, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
-- V1__init.sql
CREATE TABLE specialite (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(100) NOT NULL UNIQUE);
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,
  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, taille DECIMAL(5,2) NULL, specialite_id BIGINT NOT NULL,
  CONSTRAINT fk_dragon_spe FOREIGN KEY (specialite_id) REFERENCES specialite(id), INDEX idx_dragon_nom (nom));
-- V2__dragons.sql
INSERT INTO specialite (nom) VALUES ('duel'), ('garde'), ('tout'), ('chauffage'), ('fête');
INSERT INTO dragon (nom, prix_achat, prix_location, stock_vente, stock_location, taille, specialite_id) VALUES
('Grandiose', 3, 8, 12, 1, 17.40, 1), ('Berceuse', 3, 5, 12, 1, 9.10, 2), ('Moyen', 3, 4.10, 12, 1, NULL, 3), ('Bouillon', 3, 5, 12, 0, 6.00, 4), ('Les Triplés', 3, 2.50, 12, 3, 1.05, 5);
-- V3__comptes.sql
CREATE TABLE utilisateur (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(120) NOT NULL UNIQUE, mot_de_passe_hache VARCHAR(100) NOT NULL);
CREATE TABLE utilisateur_roles (utilisateur_id BIGINT NOT NULL, roles VARCHAR(30) NOT NULL, FOREIGN KEY (utilisateur_id) REFERENCES utilisateur(id));
CREATE TABLE location (id BIGINT PRIMARY KEY AUTO_INCREMENT, client_id BIGINT NOT NULL, dragon_id BIGINT NOT NULL, date_location DATE NOT NULL, jours INT NOT NULL, FOREIGN KEY (client_id) REFERENCES utilisateur(id), FOREIGN KEY (dragon_id) REFERENCES dragon(id));
// Utilisateur.java
@Entity public class Utilisateur { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String email; private String motDePasseHache;
@ElementCollection(fetch = FetchType.EAGER) private Set<String> roles = new HashSet<>(); public Utilisateur() { } public Utilisateur(String email, String hache, String role) { this.email = email; motDePasseHache = hache; roles.add(role); }
public Long getId() { return id; } public String getEmail() { return email; } public String getMotDePasseHache() { return motDePasseHache; } public Set<String> getRoles() { return roles; }  }
// UtilisateurRepository.java
public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> { Optional<Utilisateur> findByEmail(String email); }
// Location.java
@Entity public class Location { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; @ManyToOne private Utilisateur client; @ManyToOne private Dragon dragon; private LocalDate dateLocation; private int jours;
public Location() { } public Location(Utilisateur client, Dragon dragon, LocalDate d, int jours) { this.client = client; this.dragon = dragon; dateLocation = d; this.jours = jours; } public Long getId() { return id; } public Dragon getDragon() { return dragon; } public Utilisateur getClient() { return client; } }
// LocationRepository.java
public interface LocationRepository extends JpaRepository<Location, Long> { List<Location> findByClient(Utilisateur u); Optional<Location> findByIdAndClient(Long id, Utilisateur u); }
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonRepository.java
public interface DragonRepository extends JpaRepository<Dragon, Long> {
@Transactional
@Query("select d from Dragon d where d.id = :id")
Optional<Dragon> findByIdForUpdate(@Param("id") Long id);
}
// StockInsuffisantException.java
public class StockInsuffisantException extends RuntimeException { public StockInsuffisantException(String m) { super(m); } }
// DragonService.java
@Service public class DragonService { final DragonRepository repo; final LocationRepository locationRepo; static java.util.concurrent.CountDownLatch tous = new java.util.concurrent.CountDownLatch(2); DragonService(DragonRepository repo, LocationRepository l) { this.repo = repo; locationRepo = l; }
@Transactional public Location louer(Utilisateur client, Long id, int jours) { Dragon d = repo.findByIdForUpdate(id).orElseThrow(); tous.countDown(); try { tous.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { }
if (d.getStockLocation() <= 0) throw new StockInsuffisantException("Plus de stock de location"); d.setStockLocation(d.getStockLocation() - 1); return locationRepo.save(new Location(client, d, LocalDate.now(), jours)); } }
// console
var g = bean(UtilisateurRepository.class); var u = g.save(new Utilisateur("a", "x", "ROLE_CLIENT")); var w = g.save(new Utilisateur("b", "x", "ROLE_CLIENT")); var s = bean(DragonService.class); var equipe = java.util.concurrent.Executors.newFixedThreadPool(2);
var l = List.of(equipe.submit(() -> s.louer(u, 1L, 1)), equipe.submit(() -> s.louer(w, 1L, 1))); for (var f : l) try { f.get(); System.out.println("loué"); } catch (java.util.concurrent.ExecutionException x) { System.out.println(x.getCause().getClass().getSimpleName() + " " + x.getCause().getMessage()); }
sql("SELECT COUNT(*) FROM location", "SELECT stock_location FROM dragon WHERE id = 1"); equipe.shutdown();
===
// 11 csrf .with(csrf())
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).formLogin(Customizer.withDefaults()); return http.build(); } }
// Guichet.java
@Controller public class Guichet { @PostMapping("/louer/{id}") public String louer(@PathVariable Long id) { return "redirect:/mes-locations"; } }
// LouerTest.java
@SpringBootTest @AutoConfigureMockMvc class LouerTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser void louer() throws Exception { mockMvc.perform(post("/louer/1").with(csrf())).andExpect(status().is3xxRedirection()); } }
// console
essayer(LouerTest.class);
===
// 11 csrf oublié
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).formLogin(Customizer.withDefaults()); return http.build(); } }
// Guichet.java
@Controller public class Guichet { @PostMapping("/louer/{id}") public String louer(@PathVariable Long id) { return "redirect:/mes-locations"; } }
// LouerTest.java
@SpringBootTest @AutoConfigureMockMvc class LouerTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser void louer() throws Exception { mockMvc.perform(post("/louer/1")).andExpect(status().is3xxRedirection()); } }
// console
essayer(LouerTest.class);
===
// 9 cookie secure: true
// pom : web, security
# application.yml
server:
  servlet:
    session:
      cookie:
        secure: true
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).formLogin(Customizer.withDefaults()); return http.build(); } }
// Guichet.java
@Controller public class Guichet { @PostMapping("/louer/{id}") public String louer(@PathVariable Long id) { return "redirect:/mes-locations"; } }
// console
System.out.println(demander("GET /login").headers().firstValue("Set-Cookie").orElse("aucun").replaceAll("JSESSIONID=\\w+", "JSESSIONID=…"));
===
// 9 cookie http-only: true
// pom : web, security
# application.yml
server:
  servlet:
    session:
      cookie:
        http-only: true
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).formLogin(Customizer.withDefaults()); return http.build(); } }
// Guichet.java
@Controller public class Guichet { @PostMapping("/louer/{id}") public String louer(@PathVariable Long id) { return "redirect:/mes-locations"; } }
// console
System.out.println(demander("GET /login").headers().firstValue("Set-Cookie").orElse("aucun").replaceAll("JSESSIONID=\\w+", "JSESSIONID=…"));
===
// 9 cookie same-site: lax
// pom : web, security
# application.yml
server:
  servlet:
    session:
      cookie:
        same-site: lax
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).formLogin(Customizer.withDefaults()); return http.build(); } }
// Guichet.java
@Controller public class Guichet { @PostMapping("/louer/{id}") public String louer(@PathVariable Long id) { return "redirect:/mes-locations"; } }
// console
System.out.println(demander("GET /login").headers().firstValue("Set-Cookie").orElse("aucun").replaceAll("JSESSIONID=\\w+", "JSESSIONID=…"));
===
// 9 empreintes
// pom : web, security
// console
var x = new BCryptPasswordEncoder(12); String a = x.encode("immense"), b = x.encode("immense"); System.out.println(a.substring(0, 7) + " " + a.length() + " " + a.equals(b) + " " + x.matches("immense", a) + " " + x.matches("immense", b)); long t = System.nanoTime(); x.matches("immense", a); System.out.println((System.nanoTime() - t) / 1000000 > 60);
===
// 13 cadre f.deny()
// pom : web, security
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.headers(h -> h
.contentSecurityPolicy(csp -> csp.policyDirectives("default-src 'self'"))
.frameOptions(f -> f.deny())
.contentTypeOptions(Customizer.withDefaults())); return http.build(); } }
// G.java
@RestController class G { @GetMapping("/") String a() { return "ok"; } }
// console
var h = demander("GET /").headers(); for (String n : List.of("X-Frame-Options", "Content-Security-Policy", "X-Content-Type-Options")) System.out.println(n + " : " + h.firstValue(n).orElse("rien"));
===
// 13 cadre f.sameOrigin()
// pom : web, security
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.headers(h -> h
.contentSecurityPolicy(csp -> csp.policyDirectives("default-src 'self'"))
.frameOptions(f -> f.sameOrigin())
.contentTypeOptions(Customizer.withDefaults())); return http.build(); } }
// G.java
@RestController class G { @GetMapping("/") String a() { return "ok"; } }
// console
var h = demander("GET /").headers(); for (String n : List.of("X-Frame-Options", "Content-Security-Policy", "X-Content-Type-Options")) System.out.println(n + " : " + h.firstValue(n).orElse("rien"));
===
// 13 cadre f.disable()
// pom : web, security
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.headers(h -> h
.contentSecurityPolicy(csp -> csp.policyDirectives("default-src 'self'"))
.frameOptions(f -> f.disable())
.contentTypeOptions(Customizer.withDefaults())); return http.build(); } }
// G.java
@RestController class G { @GetMapping("/") String a() { return "ok"; } }
// console
var h = demander("GET /").headers(); for (String n : List.of("X-Frame-Options", "Content-Security-Policy", "X-Content-Type-Options")) System.out.println(n + " : " + h.firstValue(n).orElse("rien"));
===
// 13 formulaire th:action
// pom : web, thymeleaf, security
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().permitAll()); return http.build(); } }
// G.java
@Controller class G { @GetMapping("/") String a() { return "catalogue"; } }
<!-- catalogue.html -->
<form th:action="@{/louer/{id}(id=3)}" method="post">
<button>Louer</button>
</form>
// console
String s = demander("GET /").body(); System.out.println(s.replaceAll("value=\"[^\"]+\"", "value=\"…\""));
===
// 13 formulaire action
// pom : web, thymeleaf, security
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().permitAll()); return http.build(); } }
// G.java
@Controller class G { @GetMapping("/") String a() { return "catalogue"; } }
<!-- catalogue.html -->
<form action="/louer/3" method="post">
<button>Louer</button>
</form>
// console
String s = demander("GET /").body(); System.out.println(s.replaceAll("value=\"[^\"]+\"", "value=\"…\""));
===
// 13 formulaire get
// pom : web, thymeleaf, security
// SecuriteConfig.java
@Configuration public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().permitAll()); return http.build(); } }
// G.java
@Controller class G { @GetMapping("/") String a() { return "catalogue"; } }
<!-- catalogue.html -->
<form th:action="@{/louer/{id}(id=3)}" method="get">
<button>Louer</button>
</form>
// console
String s = demander("GET /").body(); System.out.println(s.replaceAll("value=\"[^\"]+\"", "value=\"…\""));
===
// 13 th:text="${a.texte}"
// pom : web, thymeleaf
// Avis.java
public record Avis(String texte) { }
// G.java
@Controller class G { @GetMapping("/") String a(Model m) { m.addAttribute("a", new Avis("<h1>Tu as déjà été plus grand</h1>")); return "avis"; } }
<!-- avis.html -->
<td th:text="${a.texte}">—</td>
// console
visiter("GET /");
===
// 13 th:utext="${a.texte}"
// pom : web, thymeleaf
// Avis.java
public record Avis(String texte) { }
// G.java
@Controller class G { @GetMapping("/") String a(Model m) { m.addAttribute("a", new Avis("<h1>Tu as déjà été plus grand</h1>")); return "avis"; } }
<!-- avis.html -->
<td th:utext="${a.texte}">—</td>
// console
visiter("GET /");
===
// 13 th:html="${a.texte}"
// pom : web, thymeleaf
// Avis.java
public record Avis(String texte) { }
// G.java
@Controller class G { @GetMapping("/") String a(Model m) { m.addAttribute("a", new Avis("<h1>Tu as déjà été plus grand</h1>")); return "avis"; } }
<!-- avis.html -->
<td th:html="${a.texte}">—</td>
// console
visiter("GET /");
===
// 13 text="${a.texte}"
// pom : web, thymeleaf
// Avis.java
public record Avis(String texte) { }
// G.java
@Controller class G { @GetMapping("/") String a(Model m) { m.addAttribute("a", new Avis("<h1>Tu as déjà été plus grand</h1>")); return "avis"; } }
<!-- avis.html -->
<td text="${a.texte}">—</td>
// console
visiter("GET /");
===
// 16 promouvoir GetMapping
// pom : web, security
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } @Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withDefaultPasswordEncoder().username("bareme").password("31").roles("ADMIN").build()); } }
// Gestion.java
@RestController public class Gestion { static final Set<Long> VENDEURS = new TreeSet<>();
@PreAuthorize("hasRole('ADMIN')")
@GetMapping("/gestion/promouvoir/{id}")
public String promouvoir(@PathVariable Long id) { VENDEURS.add(id); return "promu"; } }
// console
comme("bareme", "31"); visiter("GET /gestion/promouvoir/43", "POST /gestion/promouvoir/43"); System.out.println(Gestion.VENDEURS);
===
// 16 promouvoir PostMapping
// pom : web, security
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); } @Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withDefaultPasswordEncoder().username("bareme").password("31").roles("ADMIN").build()); } }
// Gestion.java
@RestController public class Gestion { static final Set<Long> VENDEURS = new TreeSet<>();
@PreAuthorize("hasRole('ADMIN')")
@PostMapping("/gestion/promouvoir/{id}")
public String promouvoir(@PathVariable Long id) { VENDEURS.add(id); return "promu"; } }
// console
comme("bareme", "31"); visiter("GET /gestion/promouvoir/43", "POST /gestion/promouvoir/43"); System.out.println(Gestion.VENDEURS);
===
// 6 isEqualTo("6.5")
// pom : web, data-jpa, h2, test
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonService.java
@Service public class DragonService { public BigDecimal prixLocation(Dragon d, int nbJours) { BigDecimal base = d.getPrixLocation(); return nbJours <= 7 ? base : base.add(BigDecimal.valueOf(nbJours - 7).multiply(new BigDecimal("0.50"))); } }
// TarifTest.java
class TarifTest { DragonService service = new DragonService(); @Test void dixJours() { Dragon d = new Dragon(); d.setPrixLocation(new BigDecimal("5.00")); assertThat(service.prixLocation(d, 10)).isEqualTo("6.5"); } }
// console
essayer(TarifTest.class);
===
// 6 isEqualByComparingTo("6.5")
// pom : web, data-jpa, h2, test
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonService.java
@Service public class DragonService { public BigDecimal prixLocation(Dragon d, int nbJours) { BigDecimal base = d.getPrixLocation(); return nbJours <= 7 ? base : base.add(BigDecimal.valueOf(nbJours - 7).multiply(new BigDecimal("0.50"))); } }
// TarifTest.java
class TarifTest { DragonService service = new DragonService(); @Test void dixJours() { Dragon d = new Dragon(); d.setPrixLocation(new BigDecimal("5.00")); assertThat(service.prixLocation(d, 10)).isEqualByComparingTo("6.5"); } }
// console
essayer(TarifTest.class);
===
// 6 isEqualTo(new BigDecimal("6.5"))
// pom : web, data-jpa, h2, test
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonService.java
@Service public class DragonService { public BigDecimal prixLocation(Dragon d, int nbJours) { BigDecimal base = d.getPrixLocation(); return nbJours <= 7 ? base : base.add(BigDecimal.valueOf(nbJours - 7).multiply(new BigDecimal("0.50"))); } }
// TarifTest.java
class TarifTest { DragonService service = new DragonService(); @Test void dixJours() { Dragon d = new Dragon(); d.setPrixLocation(new BigDecimal("5.00")); assertThat(service.prixLocation(d, 10)).isEqualTo(new BigDecimal("6.5")); } }
// console
essayer(TarifTest.class);
===
// 6 isEqualTo(new BigDecimal("6.50"))
// pom : web, data-jpa, h2, test
// Specialite.java
@Entity public class Specialite { @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom;
public Long getId() { return id; } public String getNom() { return nom; } }
// Dragon.java
@Entity public class Dragon {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id; private String nom; private BigDecimal prixAchat = BigDecimal.ZERO; private BigDecimal prixLocation = BigDecimal.ZERO; private int stockVente; private int stockLocation; private BigDecimal taille;
@ManyToOne(fetch = FetchType.LAZY) private Specialite specialite;
public Long getId() { return id; } public String getNom() { return nom; } public void setNom(String n) { nom = n; } public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; }
public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; } public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; }
public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; } public BigDecimal getTaille() { return taille; } public Specialite getSpecialite() { return specialite; } public void setSpecialite(Specialite s) { specialite = s; }
public boolean estLouable() { return stockLocation > 0; } public boolean estAchetable() { return stockVente > 0; } }
// DragonService.java
@Service public class DragonService { public BigDecimal prixLocation(Dragon d, int nbJours) { BigDecimal base = d.getPrixLocation(); return nbJours <= 7 ? base : base.add(BigDecimal.valueOf(nbJours - 7).multiply(new BigDecimal("0.50"))); } }
// TarifTest.java
class TarifTest { DragonService service = new DragonService(); @Test void dixJours() { Dragon d = new Dragon(); d.setPrixLocation(new BigDecimal("5.00")); assertThat(service.prixLocation(d, 10)).isEqualTo(new BigDecimal("6.50")); } }
// console
essayer(TarifTest.class);
===
// 4 prix DECIMAL(6,2)
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL); INSERT INTO dragon (nom, prix_location) VALUES ('Moyen', 4.10), ('Grandiose', 8);
// console
sql("SELECT nom, prix_location FROM dragon WHERE prix_location = 4.10", "SELECT SUM(prix_location) FROM dragon", "SELECT nom, prix_location FROM dragon");
===
// 4 prix FLOAT
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location FLOAT NOT NULL); INSERT INTO dragon (nom, prix_location) VALUES ('Moyen', 4.10), ('Grandiose', 8);
// console
sql("SELECT nom, prix_location FROM dragon WHERE prix_location = 4.10", "SELECT SUM(prix_location) FROM dragon", "SELECT nom, prix_location FROM dragon");
===
// 4 prix DOUBLE
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DOUBLE NOT NULL); INSERT INTO dragon (nom, prix_location) VALUES ('Moyen', 4.10), ('Grandiose', 8);
// console
sql("SELECT nom, prix_location FROM dragon WHERE prix_location = 4.10", "SELECT SUM(prix_location) FROM dragon", "SELECT nom, prix_location FROM dragon");
===
// 4 prix INT
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location INT NOT NULL); INSERT INTO dragon (nom, prix_location) VALUES ('Moyen', 4.10), ('Grandiose', 8);
// console
sql("SELECT nom, prix_location FROM dragon WHERE prix_location = 4.10", "SELECT SUM(prix_location) FROM dragon", "SELECT nom, prix_location FROM dragon");
===
// 4 INDEX idx_dragon_nom (nom)
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL, INDEX idx_dragon_nom (nom)); INSERT INTO dragon (nom, prix_location) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x), 1 FROM n; INSERT INTO dragon (nom, prix_location) VALUES ('Flammèche', 2), ('Flammèche', 3), ('Moyen', 4.10);
// console
sql("ANALYZE TABLE dragon", "EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'");
===
// 4 INDEX idx_dragon_prix (prix_location)
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL, INDEX idx_dragon_prix (prix_location)); INSERT INTO dragon (nom, prix_location) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x), 1 FROM n; INSERT INTO dragon (nom, prix_location) VALUES ('Flammèche', 2), ('Flammèche', 3), ('Moyen', 4.10);
// console
sql("ANALYZE TABLE dragon", "EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'");
===
// 4 UNIQUE (nom)
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL, UNIQUE (nom)); INSERT INTO dragon (nom, prix_location) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x), 1 FROM n; INSERT INTO dragon (nom, prix_location) VALUES ('Flammèche', 2), ('Flammèche', 3), ('Moyen', 4.10);
// console
sql("ANALYZE TABLE dragon", "EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'");
===
// 4 PRIMARY KEY (nom)
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL, PRIMARY KEY (nom)); INSERT INTO dragon (nom, prix_location) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x), 1 FROM n; INSERT INTO dragon (nom, prix_location) VALUES ('Flammèche', 2), ('Flammèche', 3), ('Moyen', 4.10);
// console
sql("ANALYZE TABLE dragon", "EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'");
===
// 4 INDEX (idx_dragon_nom)
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL, INDEX (idx_dragon_nom)); INSERT INTO dragon (nom, prix_location) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x), 1 FROM n; INSERT INTO dragon (nom, prix_location) VALUES ('Flammèche', 2), ('Flammèche', 3), ('Moyen', 4.10);
// console
sql("ANALYZE TABLE dragon", "EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'");
===
// 4 INDEX nom
// pom : web, flyway, mysql(relais)
# application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/relais
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
-- V1__init.sql
CREATE TABLE dragon (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(200) NOT NULL, prix_location DECIMAL(6,2) NOT NULL, INDEX nom); INSERT INTO dragon (nom, prix_location) WITH RECURSIVE n AS (SELECT 1 x UNION ALL SELECT x + 1 FROM n WHERE x < 900) SELECT CONCAT('dragon ', x), 1 FROM n; INSERT INTO dragon (nom, prix_location) VALUES ('Flammèche', 2), ('Flammèche', 3), ('Moyen', 4.10);
// console
sql("ANALYZE TABLE dragon", "EXPLAIN SELECT * FROM dragon WHERE nom = 'Moyen'");
