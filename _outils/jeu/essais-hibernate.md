// P01 version, scan sans <class>, find, dits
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
System.out.println(org.hibernate.Version.getVersionString());
Occupant o = em.find(Occupant.class, 2L); System.out.println(o.getPrenom() + " " + o.getDateArrivee()); dits(); tables();
===
// P02 show_sql
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.show_sql" value="true"/>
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
em.find(Occupant.class, 2L);
===
// P03 show_sql et format_sql
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.show_sql" value="true"/>
    <property name="hibernate.format_sql" value="true"/>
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
em.find(Occupant.class, 2L);
===
// P04 mauvais port
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3360/revenezy"/>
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

===
// P05 http
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="http://localhost:3306/revenezy"/>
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

===
// P06 autre base
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenez-y"/>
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

===
// P07 sans le nom de la base
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/"/>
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

===
// P08 autre unité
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
try { var f = Persistence.createEntityManagerFactory("revenezy"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P09 sans constructeur vide, au démarrage puis au find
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarre"); f.createEntityManager().find(Occupant.class, 2L); System.out.println("trouve"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P10 camelCase sans @Column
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
try { System.out.println(em.find(Occupant.class, 2L).getDateArrivee()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
dits();
===
// P11 camelCase, tables créées
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="create"/>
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
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// console
tables();
===
// P12 validate, colonne en plus
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="validate"/>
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
System.out.println("démarré");
===
// P13 validate, colonne mal nommée
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="validate"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "prenoms", nullable = false, length = 40)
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P14 validate, mauvais type Integer id
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="validate"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    @Column(nullable = false, length = 40)
    private String prenom;
    @Column(name = "date_arrivee")
    private LocalDate dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Integer getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public LocalDate getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(LocalDate d) { dateArrivee = d; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
// console
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P15 validate, String pour DATE
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="validate"/>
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
    private String dateArrivee;
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public String getDateArrivee() { return dateArrivee; }
    public void setDateArrivee(String d) { dateArrivee = d; }
}
// registre.sql
CREATE TABLE occupant (id BIGINT PRIMARY KEY AUTO_INCREMENT, nom VARCHAR(40), prenom VARCHAR(40) NOT NULL, date_arrivee DATE);
INSERT INTO occupant (nom, prenom, date_arrivee) VALUES ('Feu','Anatole','1790-04-02'), ('Feu','Hortense','1792-10-19'), ('Feu','Gontran','1801-01-06'), ('Feu','Ernestine','1803-07-14'), ('Feu','Théodule','1810-03-21'), ('Feu','Mathurin','1811-11-11'), ('Feu','Léontine','1820-02-29'), ('Feu','Zélie','1833-05-05'), ('Feu','Zoé','1833-05-05'), ('Feu','Gaspard','1840-09-30'), ('Feu','Victorine','1872-06-12'), ('Feu','Achille','1899-12-24');
// console
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P16 validate, longueur 10
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="validate"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupant")
public class Occupant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 10)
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P17 validate, table mal nommée
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="validate"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
@Table(name = "occupants")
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P18 create : combien restent
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="create"/>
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
lire("SELECT COUNT(*) FROM occupant"); tables();
===
// P19 update : une colonne de plus
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="update"/>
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
    private String humeur;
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
lire("SELECT COUNT(*) FROM occupant"); tables();
===
// P20 none / rien : table absente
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
// console
try { em.find(Occupant.class, 2L); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P21 sans @Id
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P22 sans @Entity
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); f.createEntityManager().find(Occupant.class, 2L); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P23 persist : quand part l'INSERT, quand vient l'id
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
Occupant t = new Occupant("Tison"); System.out.println(t.getId());
tx.begin(); em.persist(t); System.out.print("après persist : "); dits(); System.out.println(t.getId()); lire("SELECT COUNT(*) FROM occupant");
tx.commit(); System.out.print("après commit : "); dits(); System.out.println(); System.out.println(t.getId()); lire("SELECT COUNT(*) FROM occupant");
===
// P24 find absent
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
System.out.println(em.find(Occupant.class, 13L)); dits();
===
// P25 remove d'une détachée, persist d'une détachée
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
Occupant o = em.find(Occupant.class, 3L); em.close(); em = emf.createEntityManager(); em.getTransaction().begin();
try { em.remove(o); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
try { em.persist(o); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P26 remove puis commit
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
tx.begin(); Occupant o = em.find(Occupant.class, 3L); em.remove(o); System.out.println("avant :"); dits(); lire("SELECT COUNT(*) FROM occupant"); tx.commit(); System.out.println("après :"); dits(); lire("SELECT COUNT(*) FROM occupant");
===
// P27 persist avant begin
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
Occupant t = new Occupant("Tison"); em.persist(t); System.out.println(t.getId()); dits(); em.getTransaction().begin(); em.getTransaction().commit(); System.out.println(t.getId()); dits(); lire("SELECT COUNT(*) FROM occupant");
===
// P28 commit sans begin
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
try { em.persist(new Occupant("Tison")); em.getTransaction().commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
lire("SELECT COUNT(*) FROM occupant");
===
// P29 persist sans transaction, puis close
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
em.persist(new Occupant("Tison")); em.close(); lire("SELECT COUNT(*) FROM occupant");
===
// P30 flush sans transaction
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
try { em.persist(new Occupant("Tison")); em.flush(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P31 find avec un Integer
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
try { System.out.println(em.find(Occupant.class, 2).getPrenom()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P32 le numéro 13 : une séance non validée ailleurs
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
EntityManager vieille = emf.createEntityManager(); vieille.getTransaction().begin(); Occupant a = new Occupant("Allumette"); vieille.persist(a); System.out.println(a.getId());
tx.begin(); Occupant t = new Occupant("Tison"); em.persist(t); tx.commit(); System.out.println(t.getId()); System.out.println(em.find(Occupant.class, 13L)); lire("SELECT COUNT(*) FROM occupant");
===
// P33 1926 : commit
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
EntityManager vieille = emf.createEntityManager(); vieille.getTransaction().begin(); Occupant a = new Occupant("Allumette"); vieille.persist(a);
List<Occupant> tous = vieille.createQuery("SELECT o FROM Occupant o WHERE o.id < 13", Occupant.class).getResultList(); for (Occupant o : tous) vieille.remove(o);
tx.begin(); em.persist(new Occupant("Tison")); em.persist(new Occupant("Moi")); tx.commit();
System.out.println("vus d'ici : "); lire("SELECT COUNT(*) FROM occupant"); System.out.println(vieille.contains(tous.get(0)) + " " + vieille.contains(a)); PARTIS.clear();
vieille.getTransaction().commit(); lire("SELECT id, prenom FROM occupant"); dits();
===
// P34 1926 : rollback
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
EntityManager vieille = emf.createEntityManager(); vieille.getTransaction().begin(); Occupant a = new Occupant("Allumette"); vieille.persist(a);
List<Occupant> tous = vieille.createQuery("SELECT o FROM Occupant o WHERE o.id < 13", Occupant.class).getResultList(); for (Occupant o : tous) vieille.remove(o);
tx.begin(); em.persist(new Occupant("Tison")); em.persist(new Occupant("Moi")); tx.commit();
System.out.println("vus d'ici : "); lire("SELECT COUNT(*) FROM occupant"); System.out.println(vieille.contains(tous.get(0)) + " " + vieille.contains(a)); PARTIS.clear();
vieille.getTransaction().rollback(); lire("SELECT id, prenom FROM occupant"); dits();
===
// P35 1926 : persist de chacun, puis commit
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
EntityManager vieille = emf.createEntityManager(); vieille.getTransaction().begin(); Occupant a = new Occupant("Allumette"); vieille.persist(a);
List<Occupant> tous = vieille.createQuery("SELECT o FROM Occupant o WHERE o.id < 13", Occupant.class).getResultList(); for (Occupant o : tous) vieille.remove(o);
tx.begin(); em.persist(new Occupant("Tison")); em.persist(new Occupant("Moi")); tx.commit();
System.out.println("vus d'ici : "); lire("SELECT COUNT(*) FROM occupant"); System.out.println(vieille.contains(tous.get(0)) + " " + vieille.contains(a)); PARTIS.clear();
for (Occupant o : tous) vieille.persist(o); System.out.println(vieille.contains(tous.get(0))); vieille.getTransaction().commit(); lire("SELECT id, prenom FROM occupant"); dits(); vieille.close(); System.out.println("fermée");
===
// P36 1926 : clear, puis commit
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
EntityManager vieille = emf.createEntityManager(); vieille.getTransaction().begin(); Occupant a = new Occupant("Allumette"); vieille.persist(a);
List<Occupant> tous = vieille.createQuery("SELECT o FROM Occupant o WHERE o.id < 13", Occupant.class).getResultList(); for (Occupant o : tous) vieille.remove(o);
tx.begin(); em.persist(new Occupant("Tison")); em.persist(new Occupant("Moi")); tx.commit();
System.out.println("vus d'ici : "); lire("SELECT COUNT(*) FROM occupant"); System.out.println(vieille.contains(tous.get(0)) + " " + vieille.contains(a)); PARTIS.clear();
vieille.clear(); vieille.getTransaction().commit(); lire("SELECT id, prenom FROM occupant"); dits();
===
// P37 1926 : close sans commit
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
EntityManager vieille = emf.createEntityManager(); vieille.getTransaction().begin(); Occupant a = new Occupant("Allumette"); vieille.persist(a);
List<Occupant> tous = vieille.createQuery("SELECT o FROM Occupant o WHERE o.id < 13", Occupant.class).getResultList(); for (Occupant o : tous) vieille.remove(o);
tx.begin(); em.persist(new Occupant("Tison")); em.persist(new Occupant("Moi")); tx.commit();
System.out.println("vus d'ici : "); lire("SELECT COUNT(*) FROM occupant"); System.out.println(vieille.contains(tous.get(0)) + " " + vieille.contains(a)); PARTIS.clear();
vieille.close(); lire("SELECT id, prenom FROM occupant"); dits(); System.out.println(vieille.isOpen());
===
// P38 dirty checking : deux setters, puis la même valeur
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
tx.begin(); Occupant o = em.find(Occupant.class, 2L); o.setPrenom("Hortensia"); o.setDateArrivee(LocalDate.of(1800, 1, 1)); System.out.println("avant commit"); dits(); tx.commit(); System.out.println("commit"); dits();
tx.begin(); o.setPrenom("Hortensia"); tx.commit(); System.out.println("même valeur"); dits(); tx.begin(); o.setPrenom("X"); o.setPrenom("Hortensia"); tx.commit(); System.out.println("aller-retour"); dits();
===
// P39 merge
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
Occupant carte = em.find(Occupant.class, 2L); em.close(); em = emf.createEntityManager(); tx = em.getTransaction(); PARTIS.clear();
carte.setPrenom("Hortensia"); tx.begin(); Occupant o = em.merge(carte); dits(); System.out.println(o == carte); System.out.println(em.contains(o) + " " + em.contains(carte)); carte.setPrenom("Personne"); o.setDateArrivee(null); tx.commit(); dits(); lire("SELECT prenom, date_arrivee FROM occupant WHERE id = 2");
===
// P40 merge d'un neuf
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
tx.begin(); Occupant n = new Occupant("Tison"); Occupant o = em.merge(n); tx.commit(); System.out.println(n.getId() + " " + o.getId()); dits();
===
// P41 contains dans les quatre états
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
Occupant n = new Occupant("Tison"); System.out.println("neuf " + em.contains(n)); tx.begin(); em.persist(n); System.out.println("persist " + em.contains(n)); em.remove(n); System.out.println("remove " + em.contains(n)); em.persist(n); System.out.println("persist encore " + em.contains(n)); em.detach(n); System.out.println("detach " + em.contains(n)); tx.commit(); lire("SELECT COUNT(*) FROM occupant");
===
// P42 remove puis persist, puis commit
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
tx.begin(); Occupant g = em.find(Occupant.class, 3L); em.remove(g); em.persist(g); tx.commit(); dits(); lire("SELECT prenom FROM occupant WHERE id = 3");
===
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
// P50 sans mappedBy : les tables créées
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="create"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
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
// console
tables();
===
// P51 mappedBy avec le nom de la colonne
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
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 40) private String prenom;
    @OneToMany(mappedBy = "occupant_id") private List<Apparition> apparitions = new ArrayList<>();
    protected Occupant() { }
    public Occupant(String prenom) { this.prenom = prenom; }
    public Long getId() { return id; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String p) { prenom = p; }
    public List<Apparition> getApparitions() { return apparitions; }
}
// Apparition.java
@Entity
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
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
// P60 embarqué deux fois sans AttributeOverride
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
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Embedded private Plaque plaque; @Embedded private Plaque ancienne;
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
try { var f = Persistence.createEntityManagerFactory("revenezyPU"); System.out.println("démarré"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P61 embarqué deux fois avec AttributeOverride : tables
// pom : hibernate
// persistence.xml
<persistence-unit name="revenezyPU">
  <properties>
    <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/revenezy"/>
    <property name="jakarta.persistence.jdbc.user" value="root"/>
    <property name="jakarta.persistence.jdbc.password" value="secret"/>
    <property name="hibernate.hbm2ddl.auto" value="create"/>
  </properties>
</persistence-unit>
// Occupant.java
@Entity
public class Occupant {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Embedded private Plaque plaque; @Embedded @AttributeOverride(name = "nom", column = @Column(name = "ancien_nom")) @AttributeOverride(name = "prenom", column = @Column(name = "ancien_prenom")) private Plaque ancienne;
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
// console
tables();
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
// P69 JPQL : nom de table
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
try { em.createQuery("SELECT o FROM occupant o", Occupant.class).getResultList(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P70 JPQL : nom de colonne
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
try { em.createQuery("SELECT o FROM Occupant o WHERE o.date_arrivee IS NULL", Occupant.class).getResultList(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P71 JPQL : paramètre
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
var l = em.createQuery("SELECT o FROM Occupant o WHERE o.dateArrivee < :d", Occupant.class).setParameter("d", LocalDate.of(1800, 1, 1)).getResultList(); l.forEach(o -> System.out.println(o.getPrenom())); dits(); System.out.println(em.contains(l.get(0)));
===
// P72 JPQL : paramètre oublié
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
try { em.createQuery("SELECT o FROM Occupant o WHERE o.dateArrivee < :d", Occupant.class).getResultList(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P73 JPQL : injection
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
String saisie = "x' OR '1' = '1"; System.out.println(em.createQuery("SELECT o FROM Occupant o WHERE o.prenom = '" + saisie + "'", Occupant.class).getResultList().size()); System.out.println(em.createQuery("SELECT o FROM Occupant o WHERE o.prenom = :p", Occupant.class).setParameter("p", saisie).getResultList().size());
===
// P74 getSingleResult : zéro, un, deux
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
try { System.out.println(em.createQuery("SELECT o FROM Occupant o WHERE o.prenom = :p", Occupant.class).setParameter("p", "Zoé").getSingleResult().getId()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
try { em.createQuery("SELECT o FROM Occupant o WHERE o.prenom = :p", Occupant.class).setParameter("p", "Allumette").getSingleResult(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
try { em.createQuery("SELECT o FROM Occupant o WHERE o.dateArrivee = :d", Occupant.class).setParameter("d", LocalDate.of(1833, 5, 5)).getSingleResult(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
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
// P80 Criteria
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
CriteriaBuilder cb = em.getCriteriaBuilder(); CriteriaQuery<Occupant> cq = cb.createQuery(Occupant.class); Root<Occupant> o = cq.from(Occupant.class);
List<Predicate> conditions = new ArrayList<>(); conditions.add(cb.like(o.get("prenom"), "Z%")); conditions.add(cb.lessThan(o.get("dateArrivee"), LocalDate.of(1850, 1, 1)));
cq.where(conditions.toArray(new Predicate[0])).orderBy(cb.asc(o.get("prenom"))); em.createQuery(cq).getResultList().forEach(x -> System.out.println(x.getPrenom())); dits();
cq = cb.createQuery(Occupant.class); o = cq.from(Occupant.class); cq.where(new Predicate[0]); System.out.println(em.createQuery(cq).getResultList().size()); dits();
===
// P81 Criteria, attribut mal écrit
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
try { CriteriaBuilder cb = em.getCriteriaBuilder(); CriteriaQuery<Occupant> cq = cb.createQuery(Occupant.class); Root<Occupant> o = cq.from(Occupant.class); cq.where(cb.equal(o.get("prenoms"), "Zoé")); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P82 natif avec et sans classe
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
List<Occupant> l = em.createNativeQuery("SELECT * FROM occupant WHERE prenom LIKE 'Z%'", Occupant.class).getResultList(); System.out.println(l.size() + " " + l.get(0).getPrenom());
List<Object[]> b = em.createNativeQuery("SELECT nom, prenom FROM occupant WHERE id < 3").getResultList(); b.forEach(x -> System.out.println(Arrays.toString(x))); dits();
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
// P84 page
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
var l = em.createQuery("SELECT o FROM Occupant o ORDER BY o.prenom", Occupant.class).setFirstResult(5).setMaxResults(5).getResultList(); l.forEach(o -> System.out.println(o.getPrenom())); System.out.println(PARTIS); dits();
em.createQuery("SELECT o FROM Occupant o ORDER BY o.prenom", Occupant.class).setMaxResults(5).getResultList(); System.out.println(PARTIS); dits();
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
@Entity public class Article { @Id private Integer numero; @Column(length = 200) private String texte; protected Article() { } public String getTexte() { return texte; } public Integer getNumero() { return numero; } }
// registre.sql
CREATE TABLE article (numero INT PRIMARY KEY, texte VARCHAR(200));
INSERT INTO article WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 500) SELECT i, CONCAT('Article ', i) FROM n;
// console
System.out.println(em.createQuery("SELECT a FROM Article a ORDER BY a.numero", Article.class).setFirstResult(480).setMaxResults(20).getResultList().get(19).getTexte()); long total = em.createQuery("SELECT COUNT(a) FROM Article a", Long.class).getSingleResult(); System.out.println((int) Math.ceil((double) total / 20) + " " + total / 20);
===
// P86 try, catch, rollback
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
try { tx.begin(); em.persist(new Occupant("Tison")); if (true) throw new RuntimeException("la bougie"); tx.commit(); } catch (RuntimeException e) { System.out.println(tx.isActive()); if (tx.isActive()) tx.rollback(); System.out.println(e.getMessage() + " " + tx.isActive()); } finally { em.close(); }
lire("SELECT COUNT(*) FROM occupant");
===
// P87 commit refusé : prénom vide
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
try { tx.begin(); em.persist(new Occupant(null)); tx.commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
System.out.println(tx.isActive());
try { tx.rollback(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P88 begin deux fois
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
try { tx.begin(); tx.begin(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P89 après une erreur, sans rollback, la suite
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
try { tx.begin(); Occupant o = em.find(Occupant.class, 1L); o.setPrenom(null); em.flush(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
System.out.println(tx.isActive());
try { System.out.println(em.createQuery("SELECT COUNT(o) FROM Occupant o", Long.class).getSingleResult()); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
try { tx.commit(); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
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
public class Chambre {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private int numero;
    protected Chambre() { }
    public int getNumero() { return numero; }
}
// Apparition.java
@Entity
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
===
// P94 le même objet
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
Occupant a = em.find(Occupant.class, 2L); Occupant b = em.find(Occupant.class, 2L); System.out.println(a == b); combien(); EntityManager em2 = emf.createEntityManager(); Occupant c = em2.find(Occupant.class, 2L); System.out.println(a == c); combien(); Occupant d = em.createQuery("SELECT o FROM Occupant o WHERE o.id = 2", Occupant.class).getSingleResult(); System.out.println(a == d); combien();
===
// P95 le contexte vieillit, refresh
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
Occupant a = em.find(Occupant.class, 2L); EntityManager em2 = emf.createEntityManager(); em2.getTransaction().begin(); em2.find(Occupant.class, 2L).setPrenom("Hortensia"); em2.getTransaction().commit(); System.out.println(em.find(Occupant.class, 2L).getPrenom()); em.refresh(a); System.out.println(a.getPrenom());
===
// P96 flush, clear, detach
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
tx.begin(); Occupant a = em.find(Occupant.class, 2L); a.setPrenom("A"); em.flush(); System.out.print("flush : "); dits(); lire("SELECT prenom FROM occupant WHERE id = 2"); a.setPrenom("B"); em.detach(a); a.setPrenom("C"); tx.commit(); dits(); lire("SELECT prenom FROM occupant WHERE id = 2");
===
// P97 clear avant commit : rien ne part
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
tx.begin(); Occupant a = em.find(Occupant.class, 2L); a.setPrenom("A"); em.clear(); tx.commit(); lire("SELECT prenom FROM occupant WHERE id = 2"); System.out.println(em.contains(a));
===
// P98 séance fermée : find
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
try { em.close(); em.find(Occupant.class, 2L); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
===
// P99 persist, ordre : remove avant commit d'un sans id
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
try { tx.begin(); em.remove(new Occupant("Perséverin")); tx.commit(); System.out.println("rien"); } catch (Throwable e) { for (Throwable x = e; x != null; x = x.getCause()) System.out.println("  " + x.getClass().getName() + " : " + String.valueOf(x.getMessage()).lines().findFirst().orElse("")); }
lire("SELECT COUNT(*) FROM occupant");
