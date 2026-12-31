/* Leçon 20 — « Ne vous levez pas », épisode 20 : mvn clean package, les réglages de production, le profil, java -jar.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Un bocal sous le bras",
  decor: "bottes-bocal",
  decorFin: "bottes-grand-place",
  avant: "M. Assez sait tout. Demain, la nuit du 24, il veut acheter les douze mille quatre cents paires avant minuit.",
  debut: "Mercredi 23. Jusqu'ici, la maison marchait pour nous, de nuit, volets fermés. Demain soir, elle doit tenir debout devant toute la capitale. « Elle ne passera jamais dans les rues », dit Dame Alinéa. Mille sort un bocal vide de sa poche. « Un <em>jar</em>, murmure-t-il. C'est de l'anglais. »",
  but: "Emballer la maison, et la rouvrir sur la Grand-Place.",
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "On nettoie, on compile, on relance tous les tests, et l'on emballe tout dans un seul fichier, même le serveur. Une seule commande, trois mots, pour l'outil de construction du projet.",
      demande: "Écris la commande Maven.",
      montre: ["@"],
      reponses: ["mvn clean package", "./mvnw clean package"],
      faux: [
        { t: "mvn test", non: "Elle vérifie tout, et n'emballe rien. Le bocal reste vide." },
        { t: "mvn clean", non: "C'est très propre. Il n'y a plus rien du tout." },
        { t: "mvn compile", non: "Traduite, oui. Emballée, non. Elle ne passe toujours pas dans la rue." }
      ],
      preuve: { lang: "spring", dans: ["// pom.xml", "<project xmlns=\"http://maven.apache.org/POM/4.0.0\"><modelVersion>4.0.0</modelVersion>", "<parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>4.2.1</version><relativePath/></parent>", "<groupId>com.volontiers</groupId><artifactId>volontiers</artifactId><version>0.0.1</version>", "<dependencies><dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-web</artifactId></dependency></dependencies>", "<build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build></project>", "// Volontiers.java", "import org.springframework.boot.SpringApplication; import org.springframework.boot.autoconfigure.SpringBootApplication; import org.springframework.web.bind.annotation.*;", "@SpringBootApplication @RestController public class Volontiers { public static void main(String[] a) { SpringApplication.run(Volontiers.class, a); } @GetMapping(\"/ping\") String ping() { return \"pong\"; } }", "// terminal", "@", "ls target/*.jar"], sortie: "target/volontiers-0.0.1.jar" },
      indices: [
        "L'outil : <code>mvn</code>.",
        "Puis deux étapes : nettoyer, emballer. En anglais.",
        "<code>mvn cl… pack…</code>"
      ],
      reussite: "Pendant que ça compile, Mille parle, tout bas. « La paire n° 1 était pour un petit garçon, derrière une fenêtre. Il faisait toujours trop froid pour sortir. On ne l'a jamais laissé venir la chercher. »",
      trouve: "Un <code>jar</code> contient toute l'application, serveur compris."
    },
    {
      type: "toucher", code: true,
      recit: "Chez nous, elle raconte à voix haute tout ce qu'elle va chercher à la cave. C'est pratique pour apprendre. Sur la Grand-Place, demain, il y aura des oreilles. Et des moutons.",
      demande: "Que mets-tu dans les réglages de production ?",
      montre: ["# application-prod.properties", "@"],
      choix: [
        { t: "spring.jpa.show-sql=true", non: "« <em>select, from paire…</em> » à tue-tête, devant tout le monde. Il prendrait des notes." },
        { t: "spring.jpa.show-sql=false", oui: true },
        { t: "spring.jpa.hibernate.ddl-auto=create", non: "Une cave toute neuve, toute vide. Le 23 décembre. Mille s'évanouit par morceaux." }
      ],
      preuve: { lang: "spring", dans: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "spring.jpa.show-sql=true", "// terminal", "export SPRING_PROFILES_ACTIVE=prod", "java -jar target/volontiers-0.0.1.jar", "@", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}", "// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> { }", "// console", "System.out.println(bean(PaireRepository.class).count() + \" envies, et pas un mot de plus\");"], sortie: "11 envies, et pas un mot de plus" },
      indices: [
        "On veut qu'elle se taise.",
        "« Montrer le SQL » : oui, ou non ?",
        "<em>Faux</em>, en anglais."
      ],
      reussite: "Elle travaille toujours autant. Mais en silence, les lèvres serrées, comme Dame Alinéa le dimanche. Mille montre le bocal. « Maintenant », dit-il. Il parle de plus en plus.",
      trouve: "Chaque environnement a ses réglages : un fichier par profil."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Elle a donc deux tenues : celle de la maison, et celle de la ville, <code>prod</code>. Il faut lui dire laquelle mettre avant qu'elle se réveille. Une variable d'environnement, <code>SPRING_PROFILES_ACTIVE</code>.",
      demande: "Écris la commande qui définit cette variable.",
      montre: ["@"],
      reponses: ["export SPRING_PROFILES_ACTIVE=prod"],
      faux: [
        { t: "SPRING_PROFILES_ACTIVE=prod", non: "Toi, tu le sais. Elle, non : il faut <em>exporter</em> la variable, pour qu'elle la voie." },
        { t: "export SPRING_PROFILES_ACTIVE = prod", non: "Le terminal n'aime pas les espaces autour du signe égal. Il croit à trois choses différentes." },
        { t: "export SPRING_PROFILES_ACTIVE=dev", non: "Ça, c'est sa robe de chambre." }
      ],
      preuve: { lang: "bash", dans: ["@", "bash -c 'echo \"la maison lit : $SPRING_PROFILES_ACTIVE\"'"], sortie: "la maison lit : prod" },
      indices: [
        "Un mot anglais, presque français, qui veut dire « faire sortir ».",
        "Puis le nom de la variable, un signe égal, la valeur.",
        "Sans une seule espace autour du signe égal."
      ],
      reussite: "Les volets se lustrent, l'enseigne se redresse, les quatre bottes brillent. Puis tout rétrécit. <em>Ploc.</em> Une maison minuscule, une fenêtre allumée. Mille visse le couvercle.",
      trouve: "<code>SPRING_PROFILES_ACTIVE</code> choisit les réglages, sans rien recompiler."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Tu traverses la capitale endormie, un bocal sous le bras, en chaussettes. Trois heures du matin, Grand-Place. Tu poses <code>volontiers-0.0.1.jar</code> sur la neige. Il est toujours dans son dossier, <code>target</code>.",
      demande: "Ouvre-le : écris la commande qui lance l'application.",
      montre: ["@"],
      reponses: ["java -jar target/volontiers-0.0.1.jar", "java -jar ./target/volontiers-0.0.1.jar"],
      faux: [
        { t: "java target/volontiers-0.0.1.jar", non: "Java croit que c'est une classe. Dis-lui que c'est un <em>bocal</em>." },
        { t: "java -jar volontiers-0.0.1.jar", non: "Il n'est pas là. Il est dans son dossier." },
        { t: "mvn clean package", non: "On l'a déjà fait. Il est plein, il est fermé : il ne reste qu'à l'ouvrir." }
      ],
      preuve: { lang: "bash", dans: ["mkdir -p target b", "echo 'public class Maison { public static void main(String[] a) { System.out.println(\"PONG\"); } }' > b/Maison.java", "javac -d b b/Maison.java", "jar --create --file target/volontiers-0.0.1.jar --main-class Maison -C b Maison.class", "@"], sortie: "PONG" },
      indices: [
        "C'est un simple programme Java.",
        "Avec une option qui dit que c'est un <code>jar</code>.",
        "Puis le chemin complet : dossier, barre, fichier."
      ],
      reussite: "Le verre tinte. Une lumière, puis deux. Quelque chose d'énorme se déplie, et frappe les pavés de toutes ses forces. <em>PONG.</em> Dans toute la ville, un chien aboie."
    }
  ],
  fin: "La maison est debout au milieu de la Grand-Place, toutes lampes allumées, et pour de vrai. Dame Alinéa ajuste ses lunettes. Huis fait craquer son cou. Au poêle, Mme Volontiers sourit à rien. « Demain soir, dit Galoche, il ne faudra pas dormir. »",
  acquis: "Tu sais construire, configurer et lancer une application en production.",
  suite: "Le 24. La nuit tombe. À chaque étage, dans chaque rue, on délace, on aligne, on pose devant la cheminée. On éteint. Puis, sur les toits de la capitale, passe un mouton. Un. Puis un autre. Deux."
};
