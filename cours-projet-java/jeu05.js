/* Leçon 5 — « Ne vous levez pas », épisode 5 : requêtes dérivées du nom, countBy, suivre une relation, @Query en JPQL.
   Le format est décrit dans _regles-ajout.md, section « Ajouter un jeu à une leçon ». */
var JEU = {
  livre: "Ne vous levez pas",
  titre: "Mille pieds sous terre",
  decor: "bottes-mille",
  decorFin: "bottes-paire-une",
  avant: "Presque toutes nos paires viennent d'un certain « Bon Débarras ». En bas, quelqu'un sait.",
  debut: "Mardi. Trois cents marches. En bas, un mille-pattes en chaussettes, long comme un train, range sans lever la tête. « Mille, dit Dame Alinéa. S'il mettait des souliers, il aurait cinq cents envies à la fois. Il ne parle jamais. Dites-lui ce que vous cherchez, <em>en un seul mot</em>. »",
  but: "Compter les paires livrées par Bon Débarras.",
  projet: ["// pom : web, data-jpa, flyway, mysql(volontiers)", "# application.properties", "spring.datasource.url=jdbc:mysql://localhost:3306/volontiers", "spring.datasource.username=${DB_USER}", "spring.datasource.password=${DB_PASSWORD}", "spring.jpa.hibernate.ddl-auto=validate", "// V1__etageres.sql", "CREATE TABLE categorie (id_categorie BIGINT AUTO_INCREMENT PRIMARY KEY, libelle VARCHAR(60) NOT NULL);", "CREATE TABLE fournisseur (id_fournisseur BIGINT AUTO_INCREMENT PRIMARY KEY, nom VARCHAR(80) NOT NULL);", "CREATE TABLE paire (id_paire BIGINT AUTO_INCREMENT PRIMARY KEY, envie VARCHAR(120) NOT NULL, prix_achat DECIMAL(6,2) NOT NULL, prix_location DECIMAL(6,2) NOT NULL,", "  stock_vente INT NOT NULL DEFAULT 0, stock_location INT NOT NULL DEFAULT 0, id_categorie BIGINT NOT NULL, id_fournisseur BIGINT NULL,", "  CONSTRAINT fk_paire_cat FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie), CONSTRAINT fk_paire_four FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id_fournisseur));", "// V2__paires.sql", "INSERT INTO categorie (libelle) VALUES ('douces'), ('vives'), ('folles');", "INSERT INTO fournisseur (nom) VALUES ('Maison Volontiers'), ('Bon Débarras');", "INSERT INTO paire (envie, prix_achat, prix_location, stock_vente, stock_location, id_categorie, id_fournisseur) VALUES", "('Sortir jouer', 40, 1, 0, 1, 2, 1), ('Continuer', 40, 1, 0, 0, 1, 1), ('Danser', 40, 1, 0, 40, 2, 2), ('Voler plus vite que le vent', 90, 1, 0, 1, 3, 2),", "('Rire', 40, 1, 0, 3203, 2, 2), ('Chanter', 40, 1, 0, 1805, 2, 2), ('Partir', 40, 1, 0, 2977, 3, 2), ('Apprendre', 40, 1, 0, 1422, 1, 2),", "('Pardonner', 40, 1, 0, 873, 1, 2), ('Rentrer chez soi', 40, 1, 0, 1370, 1, 2), ('Dormir', 40, 1, 0, 700, 1, 2);", "// Categorie.java", "@Entity @Table(name = \"categorie\") public class Categorie {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idCategorie; private String libelle;", "public Long getIdCategorie() { return idCategorie; } public String getLibelle() { return libelle; } }", "// Fournisseur.java", "@Entity @Table(name = \"fournisseur\") public class Fournisseur {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idFournisseur; private String nom;", "public Long getIdFournisseur() { return idFournisseur; } public String getNom() { return nom; } }", "// Paire.java", "@Entity @Table(name = \"paire\") public class Paire {", "@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long idPaire;", "private String envie; private BigDecimal prixAchat; private BigDecimal prixLocation; private int stockVente; private int stockLocation;", "@ManyToOne @JoinColumn(name = \"id_categorie\") private Categorie categorie;", "@ManyToOne @JoinColumn(name = \"id_fournisseur\") private Fournisseur fournisseur;", "public Long getIdPaire() { return idPaire; } public void setIdPaire(Long id) { idPaire = id; } public String getEnvie() { return envie; } public void setEnvie(String e) { envie = e; }", "public BigDecimal getPrixAchat() { return prixAchat; } public void setPrixAchat(BigDecimal p) { prixAchat = p; } public BigDecimal getPrixLocation() { return prixLocation; } public void setPrixLocation(BigDecimal p) { prixLocation = p; }", "public int getStockVente() { return stockVente; } public void setStockVente(int n) { stockVente = n; } public int getStockLocation() { return stockLocation; } public void setStockLocation(int n) { stockLocation = n; }", "public Categorie getCategorie() { return categorie; } public void setCategorie(Categorie c) { categorie = c; } public Fournisseur getFournisseur() { return fournisseur; } public void setFournisseur(Fournisseur f) { fournisseur = f; }", "}"],
  etapes: [
    {
      type: "ecrire", comme: "code",
      recit: "Un seul mot, collé : « trouve par », le champ, la comparaison. Tu cherches les paires dont <code>stockLocation</code> est plus grand qu'un nombre. Mille attend, une chaussette en l'air.",
      demande: "Nomme la méthode.",
      montre: ["List<Paire> @(int n);"],
      reponses: ["findByStockLocationGreaterThan", "findAllByStockLocationGreaterThan", "getByStockLocationGreaterThan"],
      faux: [
        { t: "findByStockLocation", non: "Égal à ce nombre, exactement. Il te rapporte les étagères vides. Il manque la comparaison." },
        { t: "findByStockGreaterThan", non: "Il cherche un champ <code>stock</code>. Nous en avons deux, et aucun ne s'appelle comme ça." },
        { t: "findByStockLocationMoreThan", non: "Il connaît « plus grand que ». Pas « plus que ». Il se gratte la tête avec quarante pattes." }
      ],
      preuve: { lang: "spring", dans: ["// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> {", "@", "}", "// console", "for (var m : PaireRepository.class.getDeclaredMethods()) System.out.println(((List<?>) m.invoke(bean(PaireRepository.class), 0)).size() + \" étagères\");"], sortie: "10 étagères" },
      indices: [
        "Commence par <code>findBy</code>.",
        "Puis le champ, avec une majuscule pour coller les mots.",
        "Puis « plus grand que », en anglais, collé aussi."
      ],
      reussite: "Mille pieds partent, mille pieds reviennent. Dix étagères garnies, dans l'ordre, sans un mot. Il a fait la requête tout seul, rien qu'avec le nom.",
      trouve: "Spring lit le <em>nom</em> de la méthode et en fait la requête."
    },
    {
      type: "toucher", code: true,
      recit: "« Les envies <em>folles</em>, encore en rayon ? » demande Tison, l'air de rien. Le mot <em>folles</em> n'est pas écrit sur la paire. Il est sur sa catégorie, dans le champ <code>libelle</code>.",
      demande: "Quel nom Mille comprend-il ?",
      montre: ["List<Paire> @(", "    String libelle, int n);"],
      choix: [
        { t: "findByLibelleAndStockLocationGreaterThan", non: "Une paire n'a pas de libellé. Il retourne trois souliers pour vérifier. Non." },
        { t: "findByCategorieLibelleOrStockLocation", non: "« Ou » ? Il te rapporterait des folies qu'on n'a plus. Et il manque la comparaison." },
        { t: "findByCategorie_LibelleAndStockLocationGreaterThan", oui: true }
      ],
      preuve: { lang: "spring", dans: ["// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> {", "@", "}", "// console", "for (var m : PaireRepository.class.getDeclaredMethods()) ((List<Paire>) m.invoke(bean(PaireRepository.class), \"folles\", 0)).forEach(p -> System.out.println(p.getEnvie()));"], sortie: "Voler plus vite que le vent\nPartir" },
      indices: [
        "Il faut passer par la catégorie, puis par son libellé.",
        "Folles <em>et</em> encore en rayon.",
        "Le tiret bas dit : « suis le lien, puis lis ce champ »."
      ],
      reussite: "« <em>Partir</em>, lit Tison. <em>Voler plus vite que le vent</em>. » Il soupire. Les siennes, à lui, disent <em>Être immense</em>. Quatre petites bottes rouges. Il ne les enlève même pas pour dormir.",
      trouve: "On suit une relation dans le nom : <code>Categorie_Libelle</code>."
    },
    {
      type: "toucher", code: true,
      recit: "« Combien d'étagères viennent de Bon Débarras ? » Mille hoche la tête, descend, et remonte avec les étagères. Toutes. Sur le dos.",
      demande: "Tu ne voulais qu'un nombre. Quel nom fallait-il dire ?",
      montre: ["long @(String nom);"],
      choix: [
        { t: "findByFournisseur_Nom", non: "« Trouve » : il rapporte tout. Regarde-le, il transpire des chaussettes." },
        { t: "countByFournisseur_Nom", oui: true },
        { t: "countByNom", non: "Le nom de qui ? Une paire n'a pas de nom. Son fournisseur, si." }
      ],
      preuve: { lang: "spring", dans: ["// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> {", "@", "}", "// console", "for (var m : PaireRepository.class.getDeclaredMethods()) System.out.println(m.invoke(bean(PaireRepository.class), \"Bon Débarras\"));"], sortie: "9" },
      indices: [
        "Le premier mot dit ce qu'il doit faire.",
        "« Compter », en anglais.",
        "Et le nom est celui du fournisseur."
      ],
      reussite: "Neuf. Sur onze. Il repose tout, lentement, et s'éponge avec une chaussette. « Pardon », dis-tu. Il hausse cinq cents paires d'épaules.",
      trouve: "<code>countBy…</code> compte à la cave, sans rien remonter."
    },
    {
      type: "ecrire", comme: "code",
      recit: "Neuf étagères, d'accord. Mais combien de <em>paires</em> ? Aucun nom ne sait additionner. Il faut une vraie question, écrite à la main : du JPQL. On y parle de la classe, pas de la table.",
      demande: "Complète : d'où viennent ces paires, et sous quelle lettre ?",
      montre: ["@Query(\"SELECT SUM(p.stockLocation)\"", "  + \" FROM @\"", "  + \" WHERE p.fournisseur.nom = :nom\")", "long enCave(String nom);"],
      reponses: ["Paire p", "Paire AS p"],
      faux: [
        { t: "paire p", non: "Ça, c'est la table. Ici, on parle Java : la classe, avec sa majuscule." },
        { t: "Paire", non: "Et <code>p</code>, c'est qui ? Donne-lui sa lettre." },
        { t: "PaireRepository p", non: "Lui, c'est celui qui cherche. Pas ce qu'on cherche." }
      ],
      preuve: { lang: "spring", dans: ["// PaireRepository.java", "public interface PaireRepository extends JpaRepository<Paire, Long> {", "@", "}", "// console", "System.out.println(bean(PaireRepository.class).enCave(\"Bon Débarras\") + \" paires\");"], sortie: "12391 paires" },
      indices: [
        "En JPQL, on cite l'entité.",
        "Le reste de la question l'appelle déjà par une lettre.",
        "Un mot avec une majuscule, une espace, une lettre."
      ],
      reussite: "Mille compte sur ses pattes. Il lui en manque. Il recommence douze fois, et inscrit au crayon : <em>12 391</em>."
    }
  ],
  fin: "« Sur 12 392, dit Dame Alinéa. Et la dernière ? » Mille hésite. Puis il soulève un chiffon. Dessous, deux petits souliers bleus, d'enfant, gris de poussière. Jamais portés. <em>Paire n° 1. Sortir jouer.</em> Il remet le chiffon, tout doucement, comme on borde quelqu'un.",
  acquis: "Tu sais interroger la base sans écrire de SQL, rien qu'en nommant ce que tu cherches.",
  suite: "Il te tend son cahier. <em>Cette année : 312 paires louées. 4 rentrées.</em> Il en manque 308. Il baisse la tête, et mille chaussettes se tordent. « Ce n'est pas lui », dis-tu aussitôt. Dame Alinéa ne répond pas. Elle recompte."
};
