// P43 ManyToOne LAZY
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Apparition a = em.find(Apparition.class, 3L); dits(); System.out.println("--"); System.out.println(a.getOccupant().getId()); dits(); System.out.println("--"); System.out.println(a.getOccupant().getPrenom()); dits(); System.out.println(a.getOccupant().getClass().getSimpleName());
===
// P44 ManyToOne EAGER par défaut
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Apparition a = em.find(Apparition.class, 3L); dits(); System.out.println("--"); System.out.println(a.getOccupant().getPrenom()); dits(); em.clear(); em.createQuery("SELECT a FROM Apparition a", Apparition.class).getResultList(); System.out.println("-- liste"); dits();
===
// P45 getReference
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
tx.begin(); Occupant h = em.getReference(Occupant.class, 2L); dits(); Apparition a = new Apparition("grenier"); a.setOccupant(h); em.persist(a); tx.commit(); dits(); lire("SELECT lieu, occupant_id FROM apparition WHERE id = 6");
===
// P46 getReference qui n'existe pas
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
try { tx.begin(); Apparition a = new Apparition("grenier"); a.setOccupant(em.getReference(Occupant.class, 99L)); em.persist(a); tx.commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P47 occupant oublié (nullable = false)
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
try { tx.begin(); em.persist(new Apparition("grenier")); tx.commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P48 côté inverse seul
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
tx.begin(); Occupant h = em.find(Occupant.class, 2L); Apparition a = em.find(Apparition.class, 1L); h.getApparitions().add(a); PARTIS.clear(); tx.commit(); dits(); lire("SELECT occupant_id FROM apparition WHERE id = 1"); System.out.println(h.getApparitions().size());
===
// P49 côté propriétaire
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
tx.begin(); Occupant h = em.find(Occupant.class, 2L); Apparition a = em.find(Apparition.class, 1L); a.setOccupant(h); PARTIS.clear(); tx.commit(); dits(); lire("SELECT occupant_id FROM apparition WHERE id = 1");
===
// P52 cascade ALL et orphanRemoval
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant", cascade = CascadeType.ALL, orphanRemoval = true) private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
tx.begin(); Occupant h = em.find(Occupant.class, 2L); h.getApparitions().remove(0); tx.commit(); dits(); tx.begin(); em.remove(h); tx.commit(); dits(); lire("SELECT COUNT(*) FROM apparition");
===
// P53 remove sans cascade : la clé étrangère refuse
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
try { tx.begin(); em.remove(em.find(Occupant.class, 2L)); tx.commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
System.out.println(tx.isActive());
===
// P54 ManyToMany Set : ajouter, retirer
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// Indice.java
@Entity
@Table(name = "indice")
public class Indice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 60) private String texte;
    @ManyToMany
    @JoinTable(name = "indice_occupant", joinColumns = @JoinColumn(name = "indice_id"), inverseJoinColumns = @JoinColumn(name = "occupant_id"))
    private Set<Occupant> suspects = new HashSet<>();
    protected Indice() { }
    public Indice(String t) { texte = t; }
    public Long getId() { return id; }
    public String getTexte() { return texte; }
    public Set<Occupant> getSuspects() { return suspects; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE indice (id BIGINT PRIMARY KEY AUTO_INCREMENT, texte VARCHAR(60) NOT NULL);
CREATE TABLE indice_occupant (indice_id BIGINT NOT NULL, occupant_id BIGINT NOT NULL, PRIMARY KEY (indice_id, occupant_id), FOREIGN KEY (indice_id) REFERENCES indice(id), FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO indice (texte) VALUES ('une odeur de bougie soufflée'), ('une soupe tiède');
INSERT INTO indice_occupant VALUES (1,1),(1,2),(1,3),(2,10),(2,3);
// console
tx.begin(); Indice i = em.find(Indice.class, 1L); Occupant g = em.find(Occupant.class, 10L); i.getSuspects().add(g); PARTIS.clear(); tx.commit(); dits(); tx.begin(); i.getSuspects().remove(g); tx.commit(); dits(); lire("SELECT * FROM indice_occupant WHERE indice_id = 1");
===
// P55 ManyToMany List : retirer
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// Indice.java
@Entity
@Table(name = "indice")
public class Indice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 60) private String texte;
    @ManyToMany
    @JoinTable(name = "indice_occupant", joinColumns = @JoinColumn(name = "indice_id"), inverseJoinColumns = @JoinColumn(name = "occupant_id"))
    private List<Occupant> suspects = new ArrayList<>();
    protected Indice() { }
    public Indice(String t) { texte = t; }
    public Long getId() { return id; }
    public String getTexte() { return texte; }
    public List<Occupant> getSuspects() { return suspects; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE indice (id BIGINT PRIMARY KEY AUTO_INCREMENT, texte VARCHAR(60) NOT NULL);
CREATE TABLE indice_occupant (indice_id BIGINT NOT NULL, occupant_id BIGINT NOT NULL, PRIMARY KEY (indice_id, occupant_id), FOREIGN KEY (indice_id) REFERENCES indice(id), FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO indice (texte) VALUES ('une odeur de bougie soufflée'), ('une soupe tiède');
INSERT INTO indice_occupant VALUES (1,1),(1,2),(1,3),(2,10),(2,3);
// console
tx.begin(); Indice i = em.find(Indice.class, 1L); i.getSuspects().remove(0); PARTIS.clear(); tx.commit(); dits(); lire("SELECT COUNT(*) FROM indice_occupant WHERE indice_id = 1");
===
// P56 ManyToMany cascade ALL : effacer un indice
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// Indice.java
@Entity
@Table(name = "indice")
public class Indice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 60) private String texte;
    @ManyToMany(cascade = CascadeType.ALL)
    @JoinTable(name = "indice_occupant", joinColumns = @JoinColumn(name = "indice_id"), inverseJoinColumns = @JoinColumn(name = "occupant_id"))
    private Set<Occupant> suspects = new HashSet<>();
    protected Indice() { }
    public Indice(String t) { texte = t; }
    public Long getId() { return id; }
    public String getTexte() { return texte; }
    public Set<Occupant> getSuspects() { return suspects; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE indice (id BIGINT PRIMARY KEY AUTO_INCREMENT, texte VARCHAR(60) NOT NULL);
CREATE TABLE indice_occupant (indice_id BIGINT NOT NULL, occupant_id BIGINT NOT NULL, PRIMARY KEY (indice_id, occupant_id), FOREIGN KEY (indice_id) REFERENCES indice(id), FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO indice (texte) VALUES ('une odeur de bougie soufflée'), ('une soupe tiède');
INSERT INTO indice_occupant VALUES (1,1),(1,2),(1,3),(2,10);
// console
try { tx.begin(); em.remove(em.find(Indice.class, 1L)); tx.commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
dits(); lire("SELECT COUNT(*) FROM occupant");
===
// P57 ManyToMany : effacer un indice sans cascade
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// Indice.java
@Entity
@Table(name = "indice")
public class Indice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 60) private String texte;
    @ManyToMany
    @JoinTable(name = "indice_occupant", joinColumns = @JoinColumn(name = "indice_id"), inverseJoinColumns = @JoinColumn(name = "occupant_id"))
    private Set<Occupant> suspects = new HashSet<>();
    protected Indice() { }
    public Indice(String t) { texte = t; }
    public Long getId() { return id; }
    public String getTexte() { return texte; }
    public Set<Occupant> getSuspects() { return suspects; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE indice (id BIGINT PRIMARY KEY AUTO_INCREMENT, texte VARCHAR(60) NOT NULL);
CREATE TABLE indice_occupant (indice_id BIGINT NOT NULL, occupant_id BIGINT NOT NULL, PRIMARY KEY (indice_id, occupant_id), FOREIGN KEY (indice_id) REFERENCES indice(id), FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO indice (texte) VALUES ('une odeur de bougie soufflée'), ('une soupe tiède');
INSERT INTO indice_occupant VALUES (1,1),(1,2),(1,3),(2,10),(2,3);
// console
tx.begin(); em.remove(em.find(Indice.class, 1L)); tx.commit(); dits(); lire("SELECT COUNT(*) FROM occupant");
===
// P58 ManyToMany List avec doublon, Set sans
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// Indice.java
@Entity
@Table(name = "indice")
public class Indice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 60) private String texte;
    @ManyToMany
    @JoinTable(name = "indice_occupant", joinColumns = @JoinColumn(name = "indice_id"), inverseJoinColumns = @JoinColumn(name = "occupant_id"))
    private Set<Occupant> suspects = new HashSet<>();
    protected Indice() { }
    public Indice(String t) { texte = t; }
    public Long getId() { return id; }
    public String getTexte() { return texte; }
    public Set<Occupant> getSuspects() { return suspects; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE indice (id BIGINT PRIMARY KEY AUTO_INCREMENT, texte VARCHAR(60) NOT NULL);
CREATE TABLE indice_occupant (indice_id BIGINT NOT NULL, occupant_id BIGINT NOT NULL, PRIMARY KEY (indice_id, occupant_id), FOREIGN KEY (indice_id) REFERENCES indice(id), FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO indice (texte) VALUES ('une odeur de bougie soufflée'), ('une soupe tiède');
INSERT INTO indice_occupant VALUES (1,1),(1,2),(1,3),(2,10),(2,3);
// console
tx.begin(); Indice i = new Indice("x"); Occupant g = em.find(Occupant.class, 3L); i.getSuspects().add(g); i.getSuspects().add(g); System.out.println(i.getSuspects().size()); em.persist(i); tx.commit(); dits();
===
// P59 embarqué
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Embedded private Plaque plaque;
    protected Occupant() { }
    public Occupant(Plaque p) { plaque = p; }
    public Long getId() { return id; }
    public Plaque getPlaque() { return plaque; }
}
// Plaque.java
@Embeddable
public class Plaque {
    @Column(length = 40) private String nom;
    @Column(length = 40) private String prenom;
    protected Plaque() { }
    public Plaque(String nom, String prenom) { this.nom = nom; this.prenom = prenom; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
// console
Occupant o = em.find(Occupant.class, 2L); System.out.println(o.getPlaque().getNom() + " / " + o.getPlaque().getPrenom()); dits(); System.out.println(em.createQuery("SELECT o.plaque.prenom FROM Occupant o WHERE o.plaque.nom = :n ORDER BY o.id", String.class).setParameter("n", "Feu").getResultList()); dits();
===
// P62 @Embeddable oublié
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Embedded private Plaque plaque;
    protected Occupant() { }
    public Occupant(Plaque p) { plaque = p; }
    public Long getId() { return id; }
    public Plaque getPlaque() { return plaque; }
}
// Plaque.java
public class Plaque {
    @Column(length = 40) private String nom;
    @Column(length = 40) private String prenom;
    protected Plaque() { }
    public Plaque(String nom, String prenom) { this.nom = nom; this.prenom = prenom; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
// console
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); System.out.println(f.createEntityManager().find(Occupant.class, 2L).getPlaque().getNom()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P63 @Embedded oublié
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private Plaque plaque;
    protected Occupant() { }
    public Occupant(Plaque p) { plaque = p; }
    public Long getId() { return id; }
    public Plaque getPlaque() { return plaque; }
}
// Plaque.java
@Embeddable
public class Plaque {
    @Column(length = 40) private String nom;
    @Column(length = 40) private String prenom;
    protected Plaque() { }
    public Plaque(String nom, String prenom) { this.nom = nom; this.prenom = prenom; }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
// console
System.out.println(em.find(Occupant.class, 2L).getPlaque().getNom());
===
// P64 collection LAZY : combien d'ordres
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Occupant h = em.find(Occupant.class, 2L); combien(); List<Apparition> l = h.getApparitions(); combien(); System.out.println(l.size()); dits();
===
// P65 LazyInitializationException, collection
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Occupant h = em.find(Occupant.class, 2L); em.close(); System.out.println(h.getPrenom()); System.out.println(h.getApparitions().size());
===
// P66 LazyInitializationException, proxy
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Apparition a = em.find(Apparition.class, 3L); em.close(); System.out.println(a.getOccupant().getId()); System.out.println(a.getOccupant().getPrenom());
===
// P67 touchée avant close : plus d'erreur
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Occupant h = em.find(Occupant.class, 2L); h.getApparitions().size(); em.close(); System.out.println(h.getApparitions().size());
===
// P68 removed, session ouverte : la collection se charge encore
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
tx.begin(); Occupant h = em.find(Occupant.class, 2L); em.remove(h); System.out.println(h.getApparitions().size()); System.out.println(em.contains(h));
===
// P75 JOIN, LEFT JOIN, GROUP BY, projection
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// maison/Fiche.java
public record Fiche(String prenom, Long fois) { }
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
System.out.println(em.createQuery("SELECT a.lieu FROM Apparition a JOIN a.occupant o WHERE o.prenom = :p ORDER BY a.id", String.class).setParameter("p", "Hortense").getResultList()); dits();
em.createQuery("SELECT o.prenom, COUNT(a) FROM Occupant o LEFT JOIN o.apparitions a GROUP BY o.prenom ORDER BY o.prenom").getResultList().forEach(l -> System.out.println(Arrays.toString((Object[]) l))); dits();
em.createQuery("SELECT new maison.Fiche(o.prenom, COUNT(a)) FROM Apparition a JOIN a.occupant o GROUP BY o.prenom ORDER BY o.prenom", maison.Fiche.class).getResultList().forEach(System.out::println);
System.out.println(em.createQuery("SELECT o.prenom, COUNT(a) FROM Occupant o JOIN o.apparitions a GROUP BY o.prenom").getResultList().size());
===
// P76 JOIN de table à la SQL
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
try { em.createQuery("SELECT a FROM Apparition a JOIN occupant o ON a.occupant_id = o.id", Apparition.class).getResultList(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
try { System.out.println(em.createQuery("SELECT a FROM Apparition a JOIN Occupant o ON a.occupant.id = o.id", Apparition.class).getResultList().size()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P77 SELECT new sans le paquet
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// maison/Fiche.java
public record Fiche(String prenom, Long fois) { }
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
try { System.out.println(em.createQuery("SELECT new Fiche(o.prenom, COUNT(a)) FROM Apparition a JOIN a.occupant o GROUP BY o.prenom", maison.Fiche.class).getResultList().size()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P78 HAVING, AVG, COUNT seul
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
System.out.println(em.createQuery("SELECT COUNT(o) FROM Occupant o", Long.class).getSingleResult()); System.out.println(em.createQuery("SELECT o.prenom FROM Apparition a JOIN a.occupant o GROUP BY o.prenom HAVING COUNT(a) > :n", String.class).setParameter("n", 1).getResultList());
===
// P79 HAVING avec un Long
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
System.out.println(em.createQuery("SELECT o.prenom FROM Apparition a JOIN a.occupant o GROUP BY o.prenom HAVING COUNT(a) >= :n", String.class).setParameter("n", 2L).getResultList()); System.out.println(em.createQuery("SELECT AVG(a.id) FROM Apparition a", Double.class).getSingleResult());
===
// P83 natif avec le nom de l'entité
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
// console
try { em.createNativeQuery("SELECT o FROM Occupant o", Occupant.class).getResultList(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
try { System.out.println(em.createNativeQuery("SELECT * FROM Occupant WHERE dateArrivee IS NULL", Occupant.class).getResultList().size()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P85 500 articles
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// Article.java
@Entity @Table(name = "article") public class Article { @Id private Integer numero; @Column(length = 200) private String texte; protected Article() { } public String getTexte() { return texte; } public Integer getNumero() { return numero; } }
// registre.sql
CREATE TABLE article (numero INT PRIMARY KEY, texte VARCHAR(200));
INSERT INTO article WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 500) SELECT i, CONCAT('Article ', i) FROM n;
// console
System.out.println(em.createQuery("SELECT a FROM Article a ORDER BY a.numero", Article.class).setFirstResult(480).setMaxResults(20).getResultList().get(19).getTexte()); long total = em.createQuery("SELECT COUNT(a) FROM Article a", Long.class).getSingleResult(); System.out.println((int) Math.ceil((double) total / 20) + " " + total / 20);
===
// P90 N+1
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "chambre_id") private Chambre chambre;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public Chambre getChambre() { return chambre; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Chambre.java
@Entity
@Table(name = "chambre")
public class Chambre {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private int numero;
    protected Chambre() { }
    public int getNumero() { return numero; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE chambre (id BIGINT PRIMARY KEY AUTO_INCREMENT, numero INT NOT NULL);
INSERT INTO chambre (numero) VALUES (1),(2),(3),(4),(5),(6),(7),(8),(9),(10),(11),(12),(13);
ALTER TABLE occupant ADD chambre_id BIGINT, ADD FOREIGN KEY (chambre_id) REFERENCES chambre(id);
UPDATE occupant SET chambre_id = id;
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
for (Occupant o : em.createQuery("SELECT o FROM Occupant o ORDER BY o.id", Occupant.class).getResultList()) o.getChambre().getNumero(); combien(); em.clear();
for (Occupant o : em.createQuery("SELECT o FROM Occupant o JOIN FETCH o.chambre ORDER BY o.id", Occupant.class).getResultList()) o.getChambre().getNumero(); dits(); em.clear();
for (Occupant o : em.createQuery("SELECT o FROM Occupant o JOIN o.chambre ORDER BY o.id", Occupant.class).getResultList()) o.getChambre().getNumero(); combien();
===
// P91 JOIN FETCH d'une collection, avec et sans DISTINCT
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
System.out.println(em.createQuery("SELECT o FROM Occupant o JOIN FETCH o.apparitions", Occupant.class).getResultList().size()); em.clear(); System.out.println(em.createQuery("SELECT DISTINCT o FROM Occupant o JOIN FETCH o.apparitions", Occupant.class).getResultList().size()); dits(); System.out.println(em.createQuery("SELECT o FROM Occupant o JOIN o.apparitions a", Occupant.class).getResultList().size());
===
// P92 JOIN FETCH, puis close
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
Apparition a = em.createQuery("SELECT a FROM Apparition a JOIN FETCH a.occupant WHERE a.id = 3", Apparition.class).getSingleResult(); em.close(); System.out.println(a.getOccupant().getPrenom());
===
// P93 N+1 en EAGER
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
@Table(name = "apparition")
public class Apparition {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String lieu;
    @ManyToOne @JoinColumn(name = "occupant_id", nullable = false) private Occupant occupant;
    protected Apparition() { }
    public Apparition(String lieu) { this.lieu = lieu; }
    public Long getId() { return id; }
    public String getLieu() { return lieu; }
    public Occupant getOccupant() { return occupant; }
    public void setOccupant(Occupant o) { occupant = o; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
CREATE TABLE apparition (id BIGINT PRIMARY KEY AUTO_INCREMENT, lieu VARCHAR(40) NOT NULL, occupant_id BIGINT NOT NULL, FOREIGN KEY (occupant_id) REFERENCES occupant(id));
INSERT INTO apparition (lieu, occupant_id) VALUES ('escalier',1), ('cuisine',10), ('miroir',2), ('escalier',2), ('cave',5);
// console
em.createQuery("SELECT a FROM Apparition a", Apparition.class).getResultList(); dits();
